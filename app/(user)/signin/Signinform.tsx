"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Field, PrimaryButton, inputClass } from "../component/Authshell";
import { errorMessage, parseIdentifier, savePending } from "../utils/AuthUtils";

export default function SignInForm() {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const parsed = parseIdentifier(value);
    if (!parsed) {
      setError("Enter a 10-digit mobile number or a valid email address.");
      return;
    }

    setLoading(true);
    try {
      // TODO: yahan apna "send OTP" API call lagao (parsed.value = phone ya email, parsed.type = "phone" | "email").
      // Fail hone pe throw new Error(message) karo, wo message input ke neeche dikhega.

      savePending({ identifier: parsed.value, type: parsed.type, flow: "signin" });
      router.push("/verify-otp");
    } catch (err) {
      setError(errorMessage(err, "Couldn't send the OTP. Try again in a moment."));
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <Field
        id="identifier"
        label="Mobile number or email"
        error={error ?? undefined}
        hint="Use the mobile number or email you registered with."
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

      <PrimaryButton type="submit" loading={loading} loadingText="Sending OTP…">
        Send OTP
      </PrimaryButton>
    </form>
  );
}