"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field, PrimaryButton, inputClass } from "../component/Authshell";
import { errorMessage, parseIdentifier, savePending } from "../utils/AuthUtils";
import { sendOtp } from "@/lib/api/auth";
import Script from "next/script";

export default function SignInForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
    const [turnstileToken, setTurnstileToken] = useState("");
    const turnstileRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);

      useEffect(() => {
        const timer = setInterval(() => {
          if (window.turnstile && turnstileRef.current && !widgetIdRef.current) {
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
          if (window.turnstile && widgetIdRef.current) {
            window.turnstile.remove(widgetIdRef.current);
          }
          widgetIdRef.current = null;
          setTurnstileToken("");
        };
      }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    
    if (!turnstileToken) {
      setError("Please complete the verification.");
      return;
    }

    const parsed = parseIdentifier(value);
    if (!parsed) {
      setError("Enter a 10-digit mobile number or a valid email address.");
      return;
    }

    setLoading(true);
    try {
      // TODO: yahan apna "send OTP" API call lagao (parsed.value = phone ya email, parsed.type = "phone" | "email").
      // Fail hone pe throw new Error(message) karo, wo message input ke neeche dikhega.
      await sendOtp({phoneNumber: parsed.value, turnstileToken: turnstileToken, isResend: false});
      savePending({ identifier: parsed.value, type: parsed.type, flow: "signin" });
      router.push(`/verify-otp?phone=${parsed.value}`);
    } catch (err) {
      setError(errorMessage(err, "Couldn't send the OTP. Try again in a moment."));
      setLoading(false);
    }
  }

  return (
    <div>
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />

    <form onSubmit={handleSubmit} noValidate className="space-y-5" >
      <Field
        id="identifier"
        label="Mobile number or email"
        error={error ?? undefined}
        hint="Use the mobile number"
      >
        <input
          id="identifier"
          name="identifier"
          type="text"
          autoComplete="username"
          autoFocus
          placeholder="98765 43210 or you@company.com"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError(null);
          }}
          aria-invalid={!!error}
          aria-describedby={error ? "identifier-error" : "identifier-hint"}
          className={inputClass}
        />
      </Field>
       <div ref={turnstileRef} className="mt-4 flex justify-center min-h-[65px]" />

      <PrimaryButton type="submit" loading={loading} loadingText="Sending OTP…" disabled={!turnstileToken}>
        Send OTP
      </PrimaryButton>
    </form>
    </div>
  );
}