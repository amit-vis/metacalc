// app/sell-on/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/* ──────────────────────────────────────────────────────────
   Change these in one place to match your platform.
   ────────────────────────────────────────────────────────── */
export const PLATFORM_NAME = "metacalc";      // 👈 replace with your platform name
const FREE_LEADS = 3;                   // free unlocks for every new seller
const UNLOCK_AMOUNT = 250;              // ₹ per lead (testing phase)
const MAX_SELLERS = 3;                  // max sellers assigned to one lead

export default function SellOnPage() {
  const router = useRouter();
  const goToSignup = () => router.push("/signup");

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <span className="text-[15px] font-bold tracking-tight text-slate-100">
            {PLATFORM_NAME}
            <span className="text-orange-400"> for Sellers</span>
          </span>
          <button
            onClick={goToSignup}
            className="rounded-lg bg-orange-500 px-4 py-2 text-[13px] font-semibold text-slate-950 transition hover:bg-orange-400"
          >
            Register
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* ── Hero ── */}
        <section className="py-16 sm:py-24">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-[12px] font-medium text-orange-300">
            <GiftIcon /> First {FREE_LEADS} leads free for every new seller
          </p>

          <h1 className="max-w-2xl text-[32px] font-bold leading-[1.1] tracking-tight text-slate-50 sm:text-[44px]">
            Verified buyer leads, delivered straight to your dashboard.
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400">
            Register on {PLATFORM_NAME} and start receiving genuine, human-verified leads
            matched to your business. No commission, no hidden charges — you only pay for
            the leads you choose to unlock.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={goToSignup}
              className="rounded-lg bg-orange-500 px-6 py-3 text-[14px] font-semibold text-slate-950 transition hover:bg-orange-400"
            >
              Start selling for free
            </button>
            <span className="text-[13px] text-slate-500">
              Takes a few minutes · No upfront payment
            </span>
          </div>
        </section>

        {/* ── How it works ── */}
        <Section title="How it works" subtitle="From sign-up to closing a deal.">
          <ol className="relative space-y-6 border-l border-slate-800 pl-6">
            {STEPS.map((s, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full border border-orange-500/30 bg-slate-900 text-[12px] font-bold text-orange-400">
                  {i + 1}
                </span>
                <h3 className="text-[15px] font-semibold text-slate-100">{s.title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-slate-400">{s.body}</p>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── Verification highlight ── */}
        <Section title="Every lead is verified before it reaches you" subtitle="Quality over quantity.">
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
            <p className="text-[14px] leading-relaxed text-slate-300">
              We never assign unverified leads. Before a lead is shared with any seller, our
              team personally contacts the buyer to confirm they have a genuine, active
              requirement. Only buyers with real intent make it to your dashboard — so the
              time you spend following up goes toward people who actually want to buy.
            </p>
          </div>
        </Section>

        {/* ── Pricing ── */}
        <Section title="Simple, transparent pricing" subtitle="No commission. No hidden charges.">
          <div className="grid gap-4 sm:grid-cols-3">
            <PriceCard
              label="Free to start"
              value={`${FREE_LEADS} leads`}
              note="Your first leads are completely free — unlock and view full details at no cost."
            />
            <PriceCard
              highlight
              label="Per lead after that"
              value={`₹${UNLOCK_AMOUNT}`}
              note="Flat unlock price during our testing phase. You only pay for leads you choose to unlock."
            />
            <PriceCard
              label="Commission"
              value="₹0"
              note="We take no cut of your sales. The price you see is the only price — nothing else."
            />
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-slate-500">
            Pricing note: ₹{UNLOCK_AMOUNT} is our current testing-phase rate. Going forward, the
            unlock price may vary from lead to lead based on the buyer&apos;s requirement — the
            exact amount is always shown on the lead before you unlock it, so there are never
            any surprises.
          </p>
        </Section>

        {/* ── How assignment & competition work ── */}
        <Section title="How leads are assigned" subtitle="Fair for sellers, fair for buyers.">
          <div className="grid gap-4 sm:grid-cols-2">
            <InfoCard
              icon={<UsersIcon />}
              title={`Up to ${MAX_SELLERS} sellers per lead`}
              body={`A single lead is shared with a maximum of ${MAX_SELLERS} sellers — never more. This keeps the competition healthy for you and gives the buyer a fair choice between a few strong offers, instead of being flooded.`}
            />
            <InfoCard
              icon={<HandIcon />}
              title="Converting the lead is up to you"
              body="Once a lead is assigned to you, how you pitch and close is in your hands. We connect you to verified intent; turning it into a sale is your expertise. We don't guarantee conversions."
            />
            <InfoCard
              icon={<LockIcon />}
              title="Closed leads are frozen"
              body="If a buyer's requirement is fulfilled, the lead is marked closed and frozen — it can no longer be unlocked. If you'd already unlocked it, your access stays; if not, it's no longer available."
            />
            <InfoCard
              icon={<ShieldIcon />}
              title="Lead quality & fairness"
              body="Because every buyer is contacted and verified first, the leads you unlock are real and reachable. If you unlock a lead and the details turn out to be invalid or the buyer is genuinely uncontactable, reach out to our team and we'll review it."
            />
          </div>
          <p className="mt-3 text-[12px] text-slate-600">
            {/* ⚠️ CONFIRM: the "we'll review it" line above is a support commitment.
                If you don't offer any review/credit for bad leads, remove that sentence. */}
          </p>
        </Section>

        {/* ── Payment flow transparency ── */}
        <Section title="How payment works" subtitle="You always know exactly what you're paying.">
          <div className="space-y-3">
            <FlowStep
              n="1"
              title="Free unlocks are instant"
              body={`Your first ${FREE_LEADS} leads unlock immediately — no payment, no waiting.`}
            />
            <FlowStep
              n="2"
              title="Pay the shown amount to unlock"
              body={`Once your free unlocks are used, each lead shows its exact unlock price (₹${UNLOCK_AMOUNT} during testing). You pay that amount via UPI.`}
            />
            <FlowStep
              n="3"
              title="Confirm on WhatsApp"
              body="After paying, you share the payment confirmation with our team on WhatsApp — this is prefilled for you, so it's just one tap."
            />
            <FlowStep
              n="4"
              title="We verify & unlock"
              body="Our team verifies the payment and unlocks the lead on your dashboard. The full contact details become visible to you right away."
            />
          </div>
        </Section>

        {/* ── Privacy ── */}
        <Section title="Your data stays yours" subtitle="Privacy you can rely on.">
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
            <p className="text-[14px] leading-relaxed text-slate-300">
              The personal details you share with us are used only to run this platform and
              provide our service to you. We never sell your information, and we never share it
              with any third party.
            </p>
          </div>
        </Section>

        {/* ── FAQ ── */}
        <Section title="Frequently asked questions" subtitle="Everything sellers usually ask.">
          <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
            {FAQS.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </Section>

        {/* ── Final CTA ── */}
        <section className="my-20">
          <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-slate-900/40 p-8 text-center sm:p-12">
            <h2 className="text-[24px] font-bold tracking-tight text-slate-50 sm:text-[30px]">
              Ready to get your first verified leads?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-slate-400">
              Register now and unlock your first {FREE_LEADS} leads for free.
            </p>
            <button
              onClick={goToSignup}
              className="mt-7 rounded-lg bg-orange-500 px-7 py-3 text-[14px] font-semibold text-slate-950 transition hover:bg-orange-400"
            >
              Register as a seller
            </button>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/60 py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-[12px] text-slate-600 sm:px-6">
          © {new Date().getFullYear()} {PLATFORM_NAME}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Content
   ────────────────────────────────────────────────────────── */
const STEPS = [
  {
    title: "Register your business",
    body: "Create your seller account in a few minutes. There's no upfront cost to join.",
  },
  {
    title: "We verify every lead",
    body: "Our team personally contacts each buyer to confirm a genuine requirement before anything reaches you.",
  },
  {
    title: "Matched leads arrive on your dashboard",
    body: "Verified leads relevant to your business show up ready for you to review.",
  },
  {
    title: "Unlock to see full details",
    body: `The first ${FREE_LEADS} are free; after that each lead shows its unlock price. Unlock to reveal the buyer's full contact details.`,
  },
  {
    title: "Connect and close",
    body: "Reach out, make your offer, and win the deal. The conversation is yours from here.",
  },
];

export const FAQS = [
  {
    q: "How do I get started as a seller?",
    a: `Register your business on ${PLATFORM_NAME} — it only takes a few minutes and there's no upfront cost. Once you're in, verified leads matched to your business start appearing on your dashboard.`,
  },
  {
    q: "Are the leads verified?",
    a: "Yes. We never assign unverified leads. Before a lead is shared, our team personally contacts the buyer to confirm they have a genuine, active requirement. Only buyers with real intent are passed on to sellers.",
  },
  {
    q: "How many leads are free?",
    a: `Every new seller gets their first ${FREE_LEADS} leads completely free. You can unlock and view full details at no cost.`,
  },
  {
    q: "What does a lead cost after the free ones?",
    a: `During our testing phase, each lead unlocks for a flat ₹${UNLOCK_AMOUNT}. Going forward, the price may vary from lead to lead depending on the buyer's requirement. In every case, the exact amount is shown on the lead before you unlock it.`,
  },
  {
    q: "Are there any commissions or hidden charges?",
    a: "No. We don't take any commission on your sales, and there are no hidden charges. You only pay the unlock price shown on each lead — nothing more.",
  },
  {
    q: "How do I pay to unlock a lead?",
    a: `After your free unlocks are used, you pay the shown amount (₹${UNLOCK_AMOUNT} during testing) via UPI, then confirm it with our team on WhatsApp — the message is prefilled for one-tap sending. Once we verify the payment, the lead is unlocked on your dashboard.`,
  },
  {
    q: "How many sellers get the same lead?",
    a: `A single lead is assigned to a maximum of ${MAX_SELLERS} sellers — never more. This keeps competition healthy for sellers and gives the buyer a fair choice among a few strong offers.`,
  },
  {
    q: "What happens if a lead is marked closed?",
    a: "When a buyer's requirement is fulfilled, the lead is marked closed and frozen, which means it can no longer be unlocked. If you had already unlocked it, your access remains.",
  },
  {
    q: "Who is responsible for converting a lead into a sale?",
    a: "Once a lead is assigned, converting it is up to you. We connect you to verified buyer intent; how you pitch and close is your expertise. We don't guarantee that a lead will convert into a sale.",
  },
  {
    q: "What if an unlocked lead turns out to be invalid?",
    a: "Because every buyer is contacted and verified first, unlocked leads are real and reachable. If you do find the details are invalid or the buyer is genuinely uncontactable, reach out to our team and we'll review it.",
  },
  {
    q: "Is my personal data safe?",
    a: "Yes. The details you share are used only to run this platform and provide our service to you. We never sell your information or share it with any third party.",
  },
];

/* ──────────────────────────────────────────────────────────
   Small building blocks
   ────────────────────────────────────────────────────────── */
function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-slate-800/60 py-12 sm:py-16">
      <div className="mb-7">
        <h2 className="text-[22px] font-bold tracking-tight text-slate-50 sm:text-[26px]">
          {title}
        </h2>
        {subtitle && <p className="mt-1.5 text-[13px] text-slate-500">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function PriceCard({
  label,
  value,
  note,
  highlight,
}: {
  label: string;
  value: string;
  note: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-5 ${
        highlight
          ? "border-orange-500/30 bg-orange-500/[0.07]"
          : "border-slate-800 bg-slate-900/40"
      }`}
    >
      <p className="text-[12px] font-medium text-slate-500">{label}</p>
      <p
        className={`mt-1 text-[26px] font-bold tracking-tight ${
          highlight ? "text-orange-400" : "text-slate-50"
        }`}
      >
        {value}
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-slate-400">{note}</p>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400">
        {icon}
      </div>
      <h3 className="text-[14px] font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{body}</p>
    </div>
  );
}

function FlowStep({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="flex gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-500/10 text-[12px] font-bold text-orange-400">
        {n}
      </span>
      <div>
        <h3 className="text-[14px] font-semibold text-slate-100">{title}</h3>
        <p className="mt-0.5 text-[13px] leading-relaxed text-slate-400">{body}</p>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-800/30"
      >
        <span className="text-[14px] font-medium text-slate-100">{q}</span>
        <ChevronIcon open={open} />
      </button>
      <div
        className={`grid transition-all duration-200 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-[13px] leading-relaxed text-slate-400">{a}</p>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Inline icons (no external dependency)
   ────────────────────────────────────────────────────────── */
function GiftIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 12 20 22 4 22 4 12" />
      <rect x="2" y="7" width="20" height="5" />
      <line x1="12" y1="22" x2="12" y2="7" />
      <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
      <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function HandIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" />
      <path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" />
      <path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" />
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      className={`shrink-0 text-slate-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}