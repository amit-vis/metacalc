"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field, FormAlert, PrimaryButton, inputClass } from "../component/Authshell";
import { EMAIL_RE, PINCODE_RE, errorMessage, lookupPincode, normalizePhone, savePending } from "../utils/AuthUtils";
import { createUser, sendOtp } from "@/lib/api/auth";
import Script from "next/script";

type FormState = {
  name: string;
  phone: string;
  email: string;
  organization: string;
  pincode: string;
  city: string;
  state: string;
};
type Errors = Partial<Record<keyof FormState, string>>;
type PinStatus = "idle" | "loading" | "found" | "not-found" | "failed";

const EMPTY: FormState = { name: "", phone: "", email: "", organization: "", pincode: "", city: "", state: "" };
const FIELD_ORDER: (keyof FormState)[] = ["name", "phone", "email", "organization", "pincode"];

export default function SignUpForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [pinStatus, setPinStatus] = useState<PinStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const pinRequest = useRef<AbortController | null>(null);
   const [pinError, setPinError] = useState<string >("");
    const [pinLoading, setPinLoading] = useState(false);
       const [turnstileToken, setTurnstileToken] = useState("");
      const turnstileRef = useRef<HTMLDivElement>(null);
      const widgetIdRef = useRef<string | null>(null);

  // ─── NEW: terms consent (mandatory) ───
  const [termsChecked, setTermsChecked] = useState(false);
  const [termsError, setTermsError] = useState<string | null>(null);

  function update(key: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function handlePincode(raw: string) {
    const pin = raw.replace(/\D/g, "").slice(0, 6);
    setForm((f) => ({ ...f, pincode: pin, city: "", state: "" }));
    setErrors((e) => ({ ...e, pincode: undefined }));

    pinRequest.current?.abort();
    if (!PINCODE_RE.test(pin)) {
      setPinStatus("idle");
      return;
    }

    const ctrl = new AbortController();
    pinRequest.current = ctrl;
    setPinStatus("loading");

    try {
      const result = await lookupPincode(pin, ctrl.signal);
      if (ctrl.signal.aborted) return;
      if (!result) {
        setPinStatus("not-found");
        return;
      }
      setForm((f) => ({ ...f, city: result.city, state: result.state }));
      setPinStatus("found");
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      setPinStatus("failed");
    }
  }

  function validate(): Errors {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name.";
    if (!normalizePhone(form.phone)) e.phone = "Enter a 10-digit mobile number.";
    if (!EMAIL_RE.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (!PINCODE_RE.test(form.pincode)) e.pincode = "Enter a 6-digit pincode.";
    else if (!form.city || !form.state) e.pincode = "Enter a pincode we can find so city and state fill in.";
    return e;
  }

      useEffect(() => {
   
      const timer = setInterval(() => {
        // @ts-ignore
        if (window.turnstile && turnstileRef.current && !widgetIdRef.current) {
          // @ts-ignore
          widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
            sitekey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
            theme: "dark",
            callback: (token: string) => setTurnstileToken(token),
            "error-callback": () => setTurnstileToken(""),
            "expired-callback": () => setTurnstileToken(""),
          });
          clearInterval(timer);
        }
      }, 150);
  
      return () => {
        clearInterval(timer);
        // @ts-ignore
        if (window.turnstile && widgetIdRef.current) {
          // @ts-ignore
          window.turnstile.remove(widgetIdRef.current);
        }
        widgetIdRef.current = null;
        setTurnstileToken("");
      };
    }, []);

    useEffect(() => {
          const clean = form.pincode.replace(/\D/g, "");
          if (clean.length !== 6) { setForm((f) => ({ ...f, city: "", state: "" })); setPinError(""); return; }
          let cancelled = false;
          setPinLoading(true); setPinError("");
          fetch(`https://api.postalpincode.in/pincode/${clean}`)
              .then(r => r.json())
              .then(data => {
                  if (cancelled) return;
                  if (data?.[0]?.Status === "Success" && data[0].PostOffice?.length) {
                      const po = data[0].PostOffice[0];
                      setForm((f) => ({ ...f, city: po.District || po.Block || "", state: po.State || "" }));
                      setPinError("");
                  } else { setForm((f) => ({ ...f, city: "", state: "" })); setPinError("Invalid pincode"); }
              })
              .catch(() => { if (!cancelled) setPinError("Could not fetch location"); })
              .finally(() => { if (!cancelled) setPinLoading(false); });
          return () => { cancelled = true; };
      }, [form.pincode]);

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitError(null);
      if (!turnstileToken) return; 

    const e = validate();
    setErrors(e);
    const firstInvalid = FIELD_ORDER.find((k) => e[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // ─── NEW: block submit until terms accepted ───
    if (!termsChecked) {
      setTermsError("Please accept the Terms, Privacy Policy and Refund Policy to continue.");
      document.getElementById("terms")?.focus();
      return;
    }

    const payload = {
      userName: form.name.trim(),
      userMobileNumber: normalizePhone(form.phone)!,
      userEmail: form.email.trim().toLowerCase(),
      organizationName: form.organization.trim(),
      addresses: [
        {
          pincode: form.pincode,
          city: form.city,
          state: form.state,
        }
      ],
      isMetcalc: true,
      isTermChecked: termsChecked, // ─── NEW ─── (always true here, since submit is blocked otherwise)
      turnstileToken: turnstileToken,
    };

    setLoading(true);
    try {
      // TODO: yahan apna signup API call lagao, `payload` mein saara form data hai.
   
      await createUser(payload);
      await sendOtp({ phoneNumber: payload.userMobileNumber, turnstileToken: payload.turnstileToken, isResend: false });

      savePending({ identifier: payload.userMobileNumber, type: "phone", flow: "signup" });
      router.push(`/verify-otp?phone=${payload.userMobileNumber}`);
    } catch (err) {
      setSubmitError(errorMessage(err, "Couldn't create your account. Try again in a moment."));
      setLoading(false);
    }
  }

  // const pinError =
  //   errors.pincode ??
  //   (pinStatus === "not-found"
  //     ? "No area found for this pincode. Check the number."
  //     : pinStatus === "failed"
  //       ? "Couldn't look up this pincode. Check your connection and retype it."
  //       : undefined);

  const describedBy = (key: keyof FormState, hasHint = false) =>
    errors[key] ? `${key}-error` : hasHint ? `${key}-hint` : undefined;

  return (
    <div>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          autoFocus
          placeholder="Rahul Sharma"
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
      </Field>

         <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Mobile number" error={errors.phone} hint="Enter your WhatsApp number — OTP comes on WhatsApp (may be from a +1 number during testing).">
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98765 43210"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone", true)}
            className={inputClass}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={inputClass}
          />
        </Field>
      </div>

      {/* +1 international number notice — grid ke bahar, full width */}
      <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2">
        <span className="text-amber-400 text-[13px] mt-0.5">ℹ️</span>
        <div className="text-amber-200/90 text-[13px] leading-relaxed">
          <p>
            Your OTP arrives on WhatsApp, and may come from an{" "}
            <strong>international (+1) number</strong>. Don&apos;t worry — this is{" "}
            <strong>Metacalc&apos;s official testing number</strong>, not a scam.
          </p>
          <p className="mt-1">
            Aapka OTP WhatsApp par aayega, aur ek <strong>international (+1) number</strong>{" "}
            se aa sakta hai. Ghabraayein nahi — yeh{" "}
            <strong>Metacalc ka official testing number</strong> hai, koi scam nahi.
          </p>
        </div>
      </div>

      <Field id="organization" label="Organization name" optional>
        <input
          id="organization"
          name="organization"
          type="text"
          autoComplete="organization"
          placeholder="Company, firm or college"
          value={form.organization}
          onChange={(e) => update("organization", e.target.value)}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field
          id="pincode"
          label="Pincode"
          error={pinError}
          hint={pinStatus === "loading" ? "Finding city and state…" : "City and state fill in automatically."}
        >
          <input
            id="pincode"
            name="pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            placeholder="411001"
            value={form.pincode}
            onChange={(e) => handlePincode(e.target.value)}
            aria-invalid={!!pinError}
            aria-describedby={pinError ? "pincode-error" : "pincode-hint"}
            className={inputClass}
          />
        </Field>

        <Field id="city" label="City">
          <input id="city" name="city" type="text" value={form.city} placeholder="—" disabled className={inputClass} />
        </Field>

        <Field id="state" label="State">
          <input id="state" name="state" type="text" value={form.state} placeholder="—" disabled className={inputClass} />
        </Field>
      </div>

      {/* ─── NEW: mandatory terms consent ─── */}
      <div>
        <label htmlFor="terms" className="flex items-start gap-2.5 text-[12px] leading-relaxed text-slate-400 cursor-pointer">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            checked={termsChecked}
            onChange={(e) => { setTermsChecked(e.target.checked); setTermsError(null); }}
            aria-invalid={!!termsError}
            aria-describedby={termsError ? "terms-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-orange-500"
          />
          <span>
            I agree to the{" "}
            <a href="/disclaimer" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">Terms of Use</a>,{" "}
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">Privacy Policy</a>, and{" "}
            <a href="/refund-policy" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline">Return &amp; Refund Policy</a>.
          </span>
        </label>
        {termsError && (
          <p id="terms-error" className="mt-1.5 text-[12px] text-rose-400">{termsError}</p>
        )}
      </div>

      {submitError && <FormAlert tone="error">{submitError}</FormAlert>}
      <div ref={turnstileRef} className="mt-4 flex justify-center min-h-[65px]" />

      <PrimaryButton
        type="submit"
        loading={loading}
        loadingText="Creating account…"
        disabled={pinStatus === "loading" || !turnstileToken || !termsChecked}
      >
        Sign up
      </PrimaryButton>
    </form>
    </div>
  );
}