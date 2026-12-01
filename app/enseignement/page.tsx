"use server";

import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function EnseignementPage() {
  const supabase = await createClient();
  if (!supabase) redirect("/setup");

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) redirect("/login");

  return (
    <main style={{ minHeight: "100vh", background: "#080b20", color: "#f8fafc" }}>
      <header
        style={{
          minHeight: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "12px clamp(16px, 3vw, 32px)",
          borderBottom: "1px solid rgba(148, 163, 184, .18)",
          background: "linear-gradient(110deg, #080b20, #111b3c)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <Link
            href="/workspace"
            style={{
              color: "#c7d2fe",
              textDecoration: "none",
              border: "1px solid rgba(165, 180, 252, .35)",
              borderRadius: 12,
              padding: "9px 13px",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            ← Retour à OMNIA
          </Link>
          <div>
            <div style={{ fontSize: 11, letterSpacing: ".16em", color: "#a5b4fc", fontWeight: 800 }}>
              OMNIA · ENSEIGNEMENT
            </div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>Smart Akademia School</div>
          </div>
        </div>
        <a
          href="/smart-akademia/index.html"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "#111827",
            background: "linear-gradient(100deg, #fbbf24, #fde68a)",
            textDecoration: "none",
            borderRadius: 12,
            padding: "10px 14px",
            fontSize: 12,
            fontWeight: 900,
            whiteSpace: "nowrap",
          }}
        >
          Ouvrir en plein écran ↗
        </a>
      </header>

      <section
        aria-label="Plateforme Smart Akademia School"
        style={{
          height: "calc(100vh - 68px)",
          minHeight: "560px",
          padding: 0,
          background: "#f8f6f0",
        }}
      >
        <iframe
          title="Smart Akademia School — plateforme éducative"
          src="/smart-akademia/index.html"
          allow="clipboard-read; clipboard-write"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            border: 0,
            background: "#f8f6f0",
          }}
        />
      </section>
    </main>
  );
}
