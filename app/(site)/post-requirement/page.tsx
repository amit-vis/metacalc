// app/post-requirement/page.tsx   (adjust folder to this page's real route)
import type { Metadata } from "next";
import PostRequirementPage from "./postrequirement";

const SITE_URL = "https://www.metacalc.in"; // ⚠️ CONFIRM your real domain
const PAGE_PATH = "post-requirement";        // ⚠️ set to this page's real route path

export const metadata: Metadata = {
  title: "Post Your Requirement — Get Quotes from Verified Sellers",
  description:
    "Tell us what you need to buy and we'll connect you with up to 3 genuine, verified sellers. Free for buyers — pan-India delivery across plates, beams, channels, TMT, pipes, fasteners and non-ferrous metals.",
  alternates: { canonical: `${SITE_URL}/${PAGE_PATH}` },
  openGraph: {
    title: "Post Your Requirement — Get Seller Quotes",
    description: "Connect with up to 3 verified sellers. Free for buyers, pan-India delivery.",
    url: `${SITE_URL}/${PAGE_PATH}`,
    type: "website",
  },
};

// Keep this in sync with the FAQs shown on the page (all 8).
// Cleaner option: `export` the FAQS array from ./postrequirement and import it here
// instead of duplicating, exactly like the /sell page does.
const faqItems = [
  { q: "Do you charge buyers anything?", a: "No. Posting a requirement and getting connected to sellers is completely free for buyers, at every stage." },
  { q: "Do you sell steel or metal yourself?", a: "No. We are only a connector. We connect genuine buyers with trusted, verified sellers." },
  { q: "How many sellers will contact me?", a: "A maximum of 3 verified sellers per requirement, so you get competing offers while it stays fair for sellers." },
  { q: "How soon will I hear from you?", a: "We call between 10 AM and 7 PM, any day. If you post during these hours we usually call within 2 hours to confirm; if you post later in the evening or at night, you'll get a call the next morning." },
  { q: "How long does it take to find a seller?", a: "In these early days, sourcing the right seller for your exact requirement can take up to 48 hours. We prioritise the right match over a quick random one." },
  { q: "Can I fill the form just to check the price?", a: "Please don't. The form is for genuine buying requirements only. For current rates, use our calculators and reference charts." },
  { q: "Who sees my contact details?", a: "Only the verified sellers we match you to (maximum 3). We never sell your data or share it with anyone else." },
  { q: "Which products and locations do you cover?", a: "We cover the full range — plates & sheets, beams, channels, angles, bars, TMT, pipes & tubes, hollow sections, fasteners and non-ferrous metals (aluminium, copper, brass). Delivery is available across India; your matched sellers confirm serviceability for your exact pincode." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PostRequirementPage />
    </>
  );
}