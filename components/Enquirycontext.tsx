"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import QuoteModal, { QuoteFormData } from "./modal/QuoteModal"; // 👈 apne QuoteModal ka path adjust karo
// TODO: apna enquiry create API yahan import karo (Leads + LeadLogs me create karega)
import { leadForm } from "@/lib/api/form";

type EnquiryCtx = {
  // optional requirement -> calculator page apna product pre-select kar sake
  openEnquiry: (requirement?: string) => void;
};

const EnquiryContext = createContext<EnquiryCtx | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside <EnquiryProvider>");
  return ctx;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [requirement, setRequirement] = useState<string | undefined>(undefined);

  const openEnquiry = useCallback((req?: string) => {
    setRequirement(req);
    setOpen(true);
  }, []);

  const handleSubmit = async (data: QuoteFormData) => {
    // data me turnstileToken bhi aa raha hai -> backend pe verify karna
    await leadForm(data);
  };

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}

      {/* app me sirf ek hi modal, kahin se bhi khulega */}
      <QuoteModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
        defaultRequirement={requirement}
      />
    </EnquiryContext.Provider>
  );
}