import type { Metadata } from "next";

// For travel professionals: a short introduction to working with Amara and
// the way into the Trade Portal (trade.amarafrica.com).

const PORTAL = "https://trade.amarafrica.com";

export const metadata: Metadata = {
  title: "For the Travel Trade — Amara Africa",
  description:
    "Partner agencies quote, book and manage private African journeys for their clients through the Amara Trade Portal.",
  alternates: { canonical: "/trade" },
};

const POINTS = [
  {
    title: "Quote and book",
    body: "Build tailor-made journeys for your clients, request quotes from our pricing desk, and track every file in one place.",
  },
  {
    title: "Your brand on the documents",
    body: "Itineraries and vouchers carry your agency's name and logo, so your client relationship stays yours.",
  },
  {
    title: "A personal login for every agent",
    body: "Each person at your agency signs in with their own work email, so we always know who is asking. Your admin invites colleagues.",
  },
];

export default function TradePage() {
  return (
    <>
      <section
        className="section-x pt-[144px] md:pt-[184px] pb-[60px] md:pb-[85px]"
        style={{ background: "var(--dd-white)" }}
      >
        <div className="max-w-container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-7">
              <p className="label mb-6">For the Travel Trade</p>
              <h1 className="h1-display">
                Private African journeys,{" "}
                <span className="gold-italic">written with our partners</span>.
              </h1>
            </div>
            <div className="md:col-span-5 flex flex-col justify-end gap-6">
              <p className="body-copy max-w-[460px]">
                Agencies and travel managers work with Amara through our Trade
                Portal — quoting, booking and managing journeys for their clients,
                with our pricing desk and ground team behind them.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href={`${PORTAL}/login`}
                  className="inline-block px-[22px] py-[12px] text-[11px] uppercase tracking-[0.28em] transition-opacity duration-300 hover:opacity-85"
                  style={{ background: "var(--dd-ink)", color: "var(--dd-linen)" }}
                >
                  Partner sign in
                </a>
                <a
                  href={`${PORTAL}/register`}
                  className="inline-block px-[22px] py-[12px] text-[11px] uppercase tracking-[0.28em] transition-colors duration-300 hover:text-[color:var(--dd-gold-antique)]"
                  style={{ border: "0.5px solid var(--dd-gold-antique)", color: "var(--dd-ink)" }}
                >
                  Apply for a trade account
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-x section-y-lg" style={{ background: "var(--dd-parchment)" }}>
        <div className="max-w-container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-9">
          {POINTS.map((p) => (
            <div key={p.title} className="pt-6" style={{ borderTop: "0.5px solid var(--dd-border-strong)" }}>
              <h2 className="font-serif italic text-[28px] leading-tight" style={{ color: "var(--dd-ink)" }}>
                {p.title}
              </h2>
              <p className="body-copy mt-4">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-x py-[60px] md:py-[80px]" style={{ background: "var(--dd-white)" }}>
        <div className="max-w-container mx-auto">
          <p className="body-copy max-w-[620px]">
            Access is by invitation. Forgotten your password? Ask your agency
            admin or your Amara contact for a reset link. To talk to us about a
            trade partnership, WhatsApp{" "}
            <a href="https://wa.me/971588585960" className="underline underline-offset-2" dir="ltr">
              +971 58 858 5960
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
