"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field, FormAlert, PrimaryButton, inputClass } from "../component/Authshell";
import { EMAIL_RE, PINCODE_RE, errorMessage, lookupPincode, normalizePhone, savePending } from "../utils/AuthUtils";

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

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitError(null);

    const e = validate();
    setErrors(e);
    const firstInvalid = FIELD_ORDER.find((k) => e[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    const payload = {
      name: form.name.trim(),
      phoneNumber: normalizePhone(form.phone)!,
      email: form.email.trim().toLowerCase(),
      organizationName: form.organization.trim(),
      pincode: form.pincode,
      city: form.city,
      state: form.state,
    };

    setLoading(true);
    try {
      // TODO: yahan apna signup API call lagao, `payload` mein saara form data hai.
      // Fail hone pe throw new Error(message) karo, wo message button ke upar dikhega.

      savePending({ identifier: payload.phoneNumber, type: "phone", flow: "signup" });
      router.push("/verify-otp");
    } catch (err) {
      setSubmitError(errorMessage(err, "Couldn't create your account. Try again in a moment."));
      setLoading(false);
    }
  }

  const pinError =
    errors.pincode ??
    (pinStatus === "not-found"
      ? "No area found for this pincode. Check the number."
      : pinStatus === "failed"
        ? "Couldn't look up this pincode. Check your connection and retype it."
        : undefined);

  const describedBy = (key: keyof FormState, hasHint = false) =>
    errors[key] ? `${key}-error` : hasHint ? `${key}-hint` : undefined;

  return (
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
        <Field id="phone" label="Mobile number" error={errors.phone} hint="OTP will be sent here.">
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

      {submitError && <FormAlert tone="error">{submitError}</FormAlert>}

      <PrimaryButton type="submit" loading={loading} loadingText="Creating account…" disabled={pinStatus === "loading"}>
        Sign up
      </PrimaryButton>
    </form>
  );
}