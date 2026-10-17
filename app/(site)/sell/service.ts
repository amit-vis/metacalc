export const PLATFORM_NAME = "metacalc";      // 👈 replace with your platform name
export const FREE_LEADS = 3;                   // free unlocks for every new seller
export const UNLOCK_AMOUNT = 250;              // ₹ per lead (testing phase)
export const MAX_SELLERS = 3; 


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