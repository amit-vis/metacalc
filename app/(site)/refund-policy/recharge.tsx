// app/refund-policy/page.tsx
"use client";

import { useRouter } from "next/navigation";
// Reuse the same constants as the sell-on page so numbers never drift.
// If your constants live elsewhere, just fix this import path.
import { PLATFORM_NAME, FREE_LEADS, UNLOCK_AMOUNT } from "../sell/service";

/* ⚠️ CONFIRM / FILL BEFORE GOING LIVE:
   - LEGAL_ENTITY  : the registered name that actually collects the money
   - JURISDICTION  : the city whose courts govern disputes (where you operate)
   - SUPPORT_HOURS : the window in which you process reviews (e.g. "48 working hours")
   - REVIEW_WINDOW : how long a seller has to raise a bad-lead review (e.g. "72 hours")
   - WHATSAPP_URL  : your support WhatsApp link
   - EFFECTIVE_DATE: the date this policy goes live
*/
const LEGAL_ENTITY = "metacalc";
const JURISDICTION = "rohtas";
const SUPPORT_HOURS = "2 working days";
const REVIEW_WINDOW = "72 hours";
const WHATSAPP_URL = "https://wa.me/9174128063";
const EFFECTIVE_DATE = "12/10/2026";

export default function RefundPolicyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 sm:px-6">
          <button
            onClick={() => router.push("/sell-on")}
            className="flex items-center gap-2 text-[14px] font-bold tracking-tight text-slate-100 transition hover:text-orange-300"
          >
            <ArrowLeftIcon /> {PLATFORM_NAME}
          </button>
          <button
            onClick={() => router.push("/signup")}
            className="rounded-lg bg-orange-500 px-4 py-2 text-[13px] font-semibold text-slate-950 transition hover:bg-orange-400"
          >
            Register
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* ── Title ── */}
        <section className="pt-14 pb-8">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1 text-[12px] font-medium text-slate-400">
            Legal · Sellers
          </p>
          <h1 className="text-[30px] font-bold leading-tight tracking-tight text-slate-50 sm:text-[38px]">
            Return &amp; Refund Policy
          </h1>
          <p className="mt-3 text-[13px] text-slate-400">
            Last updated: {EFFECTIVE_DATE}
          </p>
        </section>

        {/* ── The one clause that matters most ── */}
        <div className="rounded-2xl border border-orange-500/25 bg-gradient-to-br from-orange-500/10 to-slate-900/40 p-6 sm:p-7">
          <p className="text-[12px] font-semibold uppercase tracking-wide text-orange-300">
            Please read before you unlock
          </p>
          <p className="mt-3 text-[15px] font-semibold leading-relaxed text-slate-100">
            When you unlock a lead, you are paying for access to the verified contact
            details of a genuinely interested buyer &mdash; not for a guaranteed sale.
            Once a lead is unlocked while it is open, the unlock fee is non-refundable,
            except in the specific situations listed in Section&nbsp;4 below.
          </p>
        </div>

        {/* ── 1 ── */}
        <Clause n="1" title="What you are actually paying for">
          <p>
            {PLATFORM_NAME} is a lead-access service. Before any lead reaches a seller, our
            team personally contacts the buyer to confirm a genuine, active requirement. When
            you choose to unlock a lead, the unlock fee pays for <strong className="text-slate-200">
            immediate access to that verified buyer&apos;s full contact details</strong> at the
            moment of unlock.
          </p>
          <p>
            What the fee does <strong className="text-slate-200">not</strong> buy is a sale, a
            response from the buyer, or any guarantee that the buyer is still actively buying at
            the exact moment you call. Whether the lead turns into business depends on how, and
            how quickly, you follow up. We do not guarantee conversions.
          </p>
        </Clause>

        {/* ── 2 ── (verification) ── */}
        <Clause n="2" title="How we verify leads">
          <p>
            No lead is assigned to a seller until we have confirmed, directly with the buyer, that
            they have a <strong className="text-slate-200">genuine and active requirement</strong>.
            How we confirm this depends on volume:
          </p>
          <ul className="mt-2 space-y-2">
            <Bullet>
              <strong className="text-slate-200">By phone, personally</strong> &mdash; while volumes
              are low, our team calls each buyer and speaks with them before the lead goes live.
            </Bullet>
            <Bullet>
              <strong className="text-slate-200">Via our WhatsApp verification assistant</strong>{" "}
              &mdash; as volumes grow, buyers confirm their requirement and rough timeline through an
              automated WhatsApp check from their own number. A lead is only assigned once that
              confirmation is received.
            </Bullet>
          </ul>
          <p className="mt-3">
            We keep a <strong className="text-slate-200">record of each verification</strong> &mdash;
            what the buyer confirmed and when. This record is exactly what we check when a seller
            raises a dispute, which is why decisions under Section&nbsp;4 are based on evidence rather
            than guesswork.
          </p>
          <p className="text-[12px] leading-relaxed text-slate-400">
            Verification confirms real intent at the time it is done. It cannot guarantee that the
            buyer will still be buying at the exact moment you, specifically, reach them.
          </p>
        </Clause>

        {/* ── 3 ── */}
        <Clause n="3" title="Unlock fees are non-refundable">
          <p>
            Once you unlock a lead while it is open, the unlock fee is{" "}
            <strong className="text-slate-200">final and non-refundable</strong>. This includes,
            without limitation, situations where:
          </p>
          <ul className="mt-2 space-y-2">
            <Bullet>You could not convert the lead into a sale.</Bullet>
            <Bullet>Another seller closed the deal before you did.</Bullet>
            <Bullet>The buyer stopped responding, changed their mind, or chose someone else.</Bullet>
            <Bullet>
              The buyer&apos;s requirement was fulfilled after you unlocked but before you managed
              to reach them (see Section&nbsp;5).
            </Bullet>
            <Bullet>You unlocked the lead by mistake or changed your mind after unlocking.</Bullet>
          </ul>
          <p className="mt-3">
            In every case above, the service you paid for &mdash; access to a real, verified,
            reachable buyer at the time of unlock &mdash; was delivered in full.
          </p>
        </Clause>

        {/* ── 4 ── */}
        <Clause n="4" title="When we do return your money">
          <p>
            We stand behind the quality of what we deliver. In the following limited cases, you
            will get your money back &mdash; as a <strong className="text-slate-200">wallet
            credit</strong> by default, or a refund to your original payment method where a credit
            is not suitable:
          </p>

          <SubCard title="a) The lead was already closed when you paid">
            If your payment was processed for a lead that had already been marked closed/frozen,
            you were charged for something that was no longer available. We will fully reverse that
            charge.
          </SubCard>

          <SubCard title="b) The lead details were invalid or the buyer is genuinely uncontactable">
            If, after unlocking, the contact details turn out to be fake or incorrect, or the buyer
            genuinely denies ever having a requirement / cannot be reached at all, raise a review
            within {REVIEW_WINDOW} of unlocking (see Section&nbsp;7). After we verify against our
            verification record, we will issue a replacement lead or an equivalent wallet credit.
          </SubCard>

          <p className="mt-4 text-[12px] leading-relaxed text-slate-400">
            &ldquo;Buyer did not buy from me&rdquo; and &ldquo;buyer is uncontactable&rdquo; are
            different things. A buyer who picks up your call but has already purchased elsewhere is a
            <em> valid, reachable</em> lead &mdash; that is covered by Section&nbsp;3, not this section.
          </p>
        </Clause>

        {/* ── 5 ── (the edge case, spelled out) ── */}
        <Clause n="5" title="If the buyer&rsquo;s requirement ends before you reach them">
          <p>
            Each lead is shared with a small number of sellers so the buyer has a fair choice.
            Because of this, a buyer whose requirement was genuine and active when the lead was
            verified &mdash; and still active when you unlocked &mdash; may have their need fulfilled
            by someone else before you get a chance to connect.
          </p>
          <p>
            This is part of how a competitive lead marketplace works, and the unlock fee in this
            situation is <strong className="text-slate-200">non-refundable</strong>: you received a
            genuine, verified, reachable buyer, which is exactly what you paid for.
          </p>
          <p>
            That said, we freeze a lead as soon as we learn its requirement is fulfilled, so that
            sellers who have not yet unlocked are protected automatically. And in exceptional cases
            &mdash; for example, where a buyer&apos;s requirement ends very shortly after your unlock
            and you reached out promptly &mdash; we may, at our <strong className="text-slate-200">
            sole discretion</strong>, offer a goodwill wallet credit. This is a gesture, not a right,
            and should not be expected as a matter of course.
          </p>
        </Clause>

        {/* ── 6 ── */}
        <Clause n="6" title={`Your first ${FREE_LEADS} leads are free`}>
          <p>
            Your first {FREE_LEADS} unlocks are completely free. Since no payment is made for them,
            there is nothing to refund. Normal lead-quality support (Section&nbsp;4b) still applies
            &mdash; if a free lead is invalid, we&apos;ll make it right with a replacement.
          </p>
        </Clause>

        {/* ── 7 ── */}
        <Clause n="7" title="How to raise a refund or review request">
          <p>If you believe your case falls under Section&nbsp;4, contact us with:</p>
          <ul className="mt-2 space-y-2">
            <Bullet>The lead reference / ID shown on your dashboard.</Bullet>
            <Bullet>Your UPI payment reference.</Bullet>
            <Bullet>A short note on what went wrong (e.g. wrong number, lead was already closed).</Bullet>
          </ul>
          <p className="mt-3">
            Raise it within <strong className="text-slate-200">{REVIEW_WINDOW}</strong> of unlocking,
            on WhatsApp:
          </p>
          <a
            href={WHATSAPP_URL}
            className="mt-3 inline-flex items-center gap-2 rounded-lg border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-[13px] font-semibold text-orange-300 transition hover:bg-orange-500/20"
          >
            Contact support on WhatsApp
          </a>
          <p className="mt-4">
            We review each request manually and respond within {SUPPORT_HOURS}. Our decision after a
            genuine review is final.
          </p>
        </Clause>

        {/* ── 8 ── */}
        <Clause n="8" title="How and when approved refunds are paid">
          <p>
            Approved amounts are issued as a <strong className="text-slate-200">wallet credit</strong>{" "}
            by default, usable on future unlocks. Where a credit is not appropriate, the amount is
            returned to your original UPI/payment method within a reasonable period, typically 5&ndash;7
            working days after approval, subject to your bank&apos;s processing time.
          </p>
        </Clause>

        {/* ── 9 ── */}
        <Clause n="9" title="Changes to this policy">
          <p>
            We may update this policy as the service evolves (for example, when unlock pricing moves
            from the current testing-phase rate of &#8377;{UNLOCK_AMOUNT} to variable per-lead pricing).
            The version shown on this page at the time you unlock a lead is the one that applies to that
            unlock. Material changes will be reflected in the &ldquo;Last updated&rdquo; date above.
          </p>
        </Clause>

        {/* ── 10 ── */}
        <Clause n="10" title="Governing law & contact">
          <p>
            This policy is operated by {LEGAL_ENTITY} and is governed by the laws of India. Nothing in
            this policy limits any right you have under the Consumer Protection Act, 2019. Disputes are
            subject to the courts of {JURISDICTION}.
          </p>
          <p>
            Questions about this policy? Reach us on{" "}
            <a href={WHATSAPP_URL} className="text-orange-300 underline-offset-2 hover:underline">
              WhatsApp
            </a>
            .
          </p>
        </Clause>

        <div className="h-16" />
      </main>

         <footer className="border-t border-slate-800/60 py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-[12px] text-slate-400 sm:px-6">
          © {new Date().getFullYear()} {PLATFORM_NAME}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   Small building blocks (same visual language as sell-on)
   ────────────────────────────────────────────────────────── */
function Clause({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-slate-800/60 py-9">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-orange-500/30 bg-slate-900 text-[12px] font-bold text-orange-400">
          {n}
        </span>
        <h2
          className="text-[18px] font-bold tracking-tight text-slate-50 sm:text-[20px]"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
      <div className="space-y-3 pl-10 text-[14px] leading-relaxed text-slate-400 [&_strong]:font-semibold">
        {children}
      </div>
    </section>
  );
}

function SubCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
      <h3 className="text-[13px] font-semibold text-slate-100">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-slate-400">{children}</p>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/70" />
      <span>{children}</span>
    </li>
  );
}

function ArrowLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}