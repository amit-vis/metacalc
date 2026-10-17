"use client";

import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthShell, FormAlert, PrimaryButton, inputBase } from "../component/Authshell";
import { clearPending, errorMessage, maskIdentifier, readPending, type PendingOtp } from "../utils/AuthUtils";
import { sendOtp, verifyOtp } from "@/lib/api/auth";

const OTP_LENGTH = 6; // match your backend's sendOTP()
const RESEND_SECONDS = 30;
const emptyDigits = () => Array<string>(OTP_LENGTH).fill("");

export default function OtpForm() {
  const router = useRouter();
  const [pending, setPending] = useState<PendingOtp | null>(null);
  const [digits, setDigits] = useState<string[]>(emptyDigits);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(RESEND_SECONDS);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const submitting = useRef(false);
  const searchParams = useSearchParams();
  const phoneNUmber = searchParams.get("phone") as string

  // sessionStorage is only available in the browser
  useEffect(() => {
    const p = readPending();
    if (!p) {
      router.replace("/signin");
      return;
    }
    setPending(p);
  }, [router]);

  useEffect(() => {
    if (pending) inputs.current[0]?.focus();
  }, [pending]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  async function verify(code: string) {
    if (!pending || submitting.current) return;
    if (code.length !== OTP_LENGTH) {
      setError(`Enter all ${OTP_LENGTH} digits of the OTP.`);
      return;
    }

    submitting.current = true;
    setVerifying(true);
    setError(null);
    setNotice(null);

    try {
      // TODO: yahan apna "verify OTP" API call lagao (pending.identifier, code, pending.flow).
      // Galat OTP pe throw new Error(message) karo, wo message boxes ke neeche dikhega.
      await verifyOtp({phoneNumber: phoneNUmber, otp: code})

      clearPending();
      // TODO: success ke baad jahan bhejna ho
      // router.refresh();
       router.replace("/dashboard");
    } catch (err) {
      submitting.current = false;
      setVerifying(false);
      setError(errorMessage(err, "That OTP didn't work. Check the code and try again."));
      setDigits(emptyDigits());
      inputs.current[0]?.focus();
    }
  }

  function fillFrom(start: number, raw: string) {
    const chars = raw.replace(/\D/g, "").slice(0, OTP_LENGTH - start).split("");
    if (!chars.length) return;

    const next = [...digits];
    chars.forEach((c, k) => (next[start + k] = c));
    setDigits(next);
    setError(null);

    inputs.current[Math.min(start + chars.length, OTP_LENGTH - 1)]?.focus();
    if (next.every(Boolean)) verify(next.join(""));
  }

  function handleChange(i: number, value: string) {
    if (value === "") {
      setDigits((d) => d.map((x, k) => (k === i ? "" : x)));
      return;
    }
    fillFrom(i, value);
  }

  function handleKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      e.preventDefault();
      setDigits((d) => d.map((x, k) => (k === i - 1 ? "" : x)));
      inputs.current[i - 1]?.focus();
    } else if (e.key === "ArrowLeft" && i > 0) {
      e.preventDefault();
      inputs.current[i - 1]?.focus();
    } else if (e.key === "ArrowRight" && i < OTP_LENGTH - 1) {
      e.preventDefault();
      inputs.current[i + 1]?.focus();
    }
  }

  function handlePaste(i: number, e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    fillFrom(i, e.clipboardData.getData("text"));
  }

  async function resend() {
    if (!pending || cooldown > 0 || resending) return;
    setResending(true);
    setError(null);
    setNotice(null);

    try {
      // TODO: yahan apna "resend OTP" API call lagao (pending.identifier).
      await sendOtp({phoneNumber: phoneNUmber, isResend: true})
      setDigits(emptyDigits());
      setCooldown(RESEND_SECONDS);
      setNotice(`A new OTP has been sent to ${maskIdentifier(pending)}.`);
      inputs.current[0]?.focus();
    } catch (err) {
      setError(errorMessage(err, "Couldn't resend the OTP. Try again in a moment."));
    } finally {
      setResending(false);
    }
  }

  if (!pending) return null;

  const resendLabel =
    cooldown > 0 ? `Resend OTP in 0:${String(cooldown).padStart(2, "0")}` : resending ? "Sending…" : "Resend OTP";

  return (
    <AuthShell
      title={pending.flow === "signup" ? "Verify your mobile number" : "Enter OTP"}
      subtitle={
        <>
          We sent a {OTP_LENGTH}-digit code to{" "}
          <span style={{ color: "#e2e8f0", fontWeight: 600 }}>{maskIdentifier(pending)}</span>. It expires in 10 minutes.
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify(digits.join(""));
        }}
        noValidate
        className="space-y-5"
      >
        <fieldset>
          <legend className="sr-only">One-time password</legend>
          <div className="flex justify-between gap-2">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                value={d}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={(e) => handlePaste(i, e)}
                onFocus={(e) => e.target.select()}
                type="text"
                inputMode="numeric"
                autoComplete={i === 0 ? "one-time-code" : "off"}
                aria-label={`Digit ${i + 1} of ${OTP_LENGTH}`}
                aria-invalid={!!error}
                disabled={verifying}
                className={`${inputBase} h-12 w-full max-w-[52px] text-center text-xl font-bold sm:h-14`}
              />
            ))}
          </div>
        </fieldset>

        {error && <FormAlert tone="error">{error}</FormAlert>}
        {notice && <FormAlert tone="success">{notice}</FormAlert>}

        <PrimaryButton type="submit" loading={verifying} loadingText="Verifying…" disabled={digits.some((d) => !d)}>
          Verify OTP
        </PrimaryButton>

        <p className="text-center" style={{ color: "#94a3b8", fontSize: 14 }}>
          Didn&apos;t get the code?{" "}
          <button
            type="button"
            onClick={resend}
            disabled={cooldown > 0 || resending}
            className="rounded font-bold text-orange-500 hover:text-orange-400 hover:underline disabled:cursor-not-allowed disabled:text-[#64748b] disabled:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            {resendLabel}
          </button>
        </p>
      </form>
    </AuthShell>
  );
}