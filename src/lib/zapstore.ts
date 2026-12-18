"use client";

import { useEffect, useState } from "react";

// Apps are read live from the Zapstore relay: a new app published there shows up here without a rebuild.
const RELAY = "wss://relay.zapstore.dev";
const PUBKEY = "57994fb4ff57257acbc174ae754669ee64a31dd4b1ad902755635ca16faad4cd";
export const ZAPSTORE_PROFILE =
    "https://zapstore.dev/profile/npub127v5ld8l2ujh4j7pwjh823nfaej2x8w5kxkeqf64vdw2zma26nxswlfcwn";

export type ZapstoreApp = { id: string; name: string; desc: string; icon: string; href: string; updated: number };

type NostrEvent = { pubkey: string; created_at: number; tags: string[][] };

const tag = (ev: NostrEvent, name: string) => ev.tags.find((t) => t[0] === name)?.[1] ?? "";

let cached: Promise<ZapstoreApp[]> | null = null;

const fetchApps = () =>
    new Promise<ZapstoreApp[]>((resolve, reject) => {
        const latest = new Map<string, NostrEvent>();
        const ws = new WebSocket(RELAY);
        const done = (ok: boolean) => {
            clearTimeout(timer);
            ws.close();
            const apps = Array.from(latest.values())
                .sort((a, b) => b.created_at - a.created_at)
                .map((ev) => {
                    const id = tag(ev, "d");
                    const icon = tag(ev, "icon");
                    return {
                        id,
                        name: tag(ev, "name") || id,
                        desc: tag(ev, "summary"),
                        icon: icon.startsWith("https://") ? icon : "",
                        href: `https://zapstore.dev/apps/${encodeURIComponent(id)}`,
                        updated: ev.created_at,
                    };
                });
            if (ok || apps.length) resolve(apps);
            else reject(new Error("Zapstore relay unreachable"));
        };
        const timer = setTimeout(() => done(false), 10000);
        ws.onopen = () => ws.send(JSON.stringify(["REQ", "apps", { kinds: [32267], authors: [PUBKEY] }]));
        ws.onmessage = (m) => {
            let msg: unknown[];
            try {
                msg = JSON.parse(m.data);
            } catch {
                return;
            }
            if (msg[0] === "EVENT") {
                const ev = msg[2] as NostrEvent;
                const d = ev?.pubkey === PUBKEY ? tag(ev, "d") : "";
                if (d && (latest.get(d)?.created_at ?? 0) < ev.created_at) latest.set(d, ev);
            } else if (msg[0] === "EOSE") done(true);
        };
        ws.onerror = () => done(false);
    });

/** null while loading, [] on error or when there are no apps. */
export const useZapstoreApps = () => {
    const [apps, setApps] = useState<ZapstoreApp[] | null>(null);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        let alive = true;
        cached ??= fetchApps().catch((e) => {
            cached = null; // retry on the next mount
            throw e;
        });
        cached.then(
            (a) => alive && setApps(a),
            () => alive && (setApps([]), setFailed(true)),
        );
        return () => {
            alive = false;
        };
    }, []);
    return { apps, failed };
};
