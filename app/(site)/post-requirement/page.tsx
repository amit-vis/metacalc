import PostRequirementPage from "./postrequirement";

const faqItems = [
  { q: "Do you charge buyers anything?", a: "No. Posting a requirement and getting connected to sellers is completely free for buyers, at every stage." },
  { q: "How many sellers will contact me?", a: "A maximum of 3 verified sellers per requirement, so you get competing offers while it stays fair for sellers." },
  { q: "How soon will I hear from you?", a: "Our team usually calls to confirm your requirement within 2 business hours, then keeps you updated at every stage." },
  { q: "Who sees my contact details?", a: "Only the verified sellers we match you to (maximum 3). We never sell your data or share it with anyone else." },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PostRequirementPage />
    </>
  );
}