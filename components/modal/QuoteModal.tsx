"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import SearchableSelect, { OptionGroup } from "./SearchableSelect";
import Script from "next/script";
import { sendOTPLead, verifyOtpLead } from "@/lib/api/lead"; // apne exact path se

export type ExistingUser = { name: string; phone: string };
export type QuoteFormData = {
    name: string; phoneNumber: string; requirement: string;
    pinCode: string; city: string; state: string;
    turnstileToken: string;
};

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: QuoteFormData) => Promise<void> | void;
    defaultRequirement?: string;                               // har page apna product pre-select kar sakta hai
    existingUser?: ExistingUser | null;                        // agar pehle se pata ho (logged-in user)
    onCheckUser?: (phone: string) => Promise<ExistingUser | null>; // optional: phone daalte hi check
}

const REQUIREMENT_GROUPS: OptionGroup[] = [
    {
        group: "Plates & Sheets",
        items: [
            "MS Plate (IS 2062)",
            "Boiler Quality Plate (SA 516 Gr 70)",
            "Chequered / Tread Plate",
            "HR Sheet / Coil",
            "CR Sheet / Coil",
            "GI Sheet / Coil",
            "SS 304 Plate / Sheet",
            "SS 316 Plate / Sheet",
            "Aluminium Sheet / Plate",
            "Copper Sheet / Plate",
            "Brass Sheet / Plate",
        ],
    },
    {
        group: "Circles, Discs & Flanges",
        items: [
            "Circle / Round Plate / Disc",
            "Flange Blank (Plate Flange)",
            "Ring Blank",
            "Pipe End Cap",
            "Dished End / Vessel Head",
            "Gasket Blank",
            "Column Base Plate",
        ],
    },
    {
        group: "Beams (I-Section)",
        items: [
            "ISMB — Medium Beam",
            "ISLB — Light Beam",
            "ISWB — Wide Flange Beam",
            "ISHB — H-Beam / Column",
            "Imported Beam (UB / UC / IPE / HEB)",
        ],
    },
    {
        group: "Channels",
        items: [
            "ISMC — Medium Channel",
            "ISLC — Light Channel",
            "MC Series (SAIL / JSPL)",
            "Imported Channel (UPN / PFC)",
        ],
    },
    {
        group: "Angles",
        items: [
            "MS Equal Angle (ISA)",
            "MS Unequal Angle",
            "SS Angle",
        ],
    },
    {
        group: "Bars — Round, Square, Flat",
        items: [
            "MS Round Bar / Rod",
            "MS Square Bar",
            "MS Flat Bar (Patti)",
            "Hexagonal Bar",
            "Bright Bar (EN8 / EN24)",
            "Shaft (EN8 / EN19 / EN24)",
            "SS Round Bar",
            "SS Flat Bar",
        ],
    },
    {
        group: "TMT & Reinforcement",
        items: [
            "TMT Bar / Rebar (Fe 500 / 550D)",
            "Binding Wire",
            "Weld Mesh",
        ],
    },
    {
        group: "Pipes & Tubes",
        items: [
            "MS Round Pipe (IS 1239)",
            "GI Pipe",
            "SS Pipe / Tube",
            "ERW Pipe",
            "Seamless Pipe",
            "Schedule Pipe (SCH 40 / 80)",
            "Large Dia Pipe (IS 3589)",
        ],
    },
    {
        group: "Hollow Sections",
        items: [
            "Square Hollow (SHS)",
            "Rectangular Hollow (RHS) / Box Pipe",
            "Circular Hollow (CHS)",
        ],
    },
    {
        group: "Fasteners",
        items: [
            "Hex Bolt & Nut",
            "Washer",
            "Stud / Threaded Rod",
            "Foundation / Anchor Bolt",
        ],
    },
    {
        group: "Non-Ferrous",
        items: [
            "Aluminium Products",
            "Copper Products",
            "Brass Products",
            "Lead / Zinc",
        ],
    },
    {
        group: "Other",
        items: ["Other / Custom Requirement"],
    },
];

export default function QuoteModal({
    open, onClose, onSubmit, defaultRequirement, existingUser, onCheckUser,
}: Props) {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [requirement, setRequirement] = useState(defaultRequirement || "");
    const [pincode, setPincode] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");

    const [locked, setLocked] = useState(false);     // name + phone locked (existing user)
    const [pinLoading, setPinLoading] = useState(false);
    const [pinError, setPinError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [touched, setTouched] = useState(false);
    const [turnstileToken, setTurnstileToken] = useState("");
    const turnstileRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    // ─── OTP flow ───
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [phoneVerified, setPhoneVerified] = useState(false);
    const [otpSending, setOtpSending] = useState(false);
    const [otpVerifying, setOtpVerifying] = useState(false);
    const [otpError, setOtpError] = useState("");

    // known existing user → prefill + lock
    useEffect(() => {
        if (existingUser) {
            setName(existingUser.name);
            setPhone(existingUser.phone);
            setLocked(true);
            setPhoneVerified(true);   // 🔑 existing user ka phone already verified
        }
    }, [existingUser]);

    useEffect(() => {
        if (open && defaultRequirement) setRequirement(defaultRequirement);
    }, [open, defaultRequirement]);

    useEffect(() => {
        if (!open) return;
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
    }, [open]);

    function handlePhoneChange(val: string) {
        const clean = val.replace(/\D/g, "").slice(0, 10);
        setPhone(clean);
        // phone badla → sab reset
        if (phoneVerified || otpSent) {
            setPhoneVerified(false);
            setOtpSent(false);
            setOtp("");
            setOtpError("");
        }
    }

    const cleanPhoneNow = phone.replace(/\D/g, "");

    async function handleSendOtp() {
        if (cleanPhoneNow.length !== 10) return;
        setOtpSending(true);
        setOtpError("");
        try {
            const res = await sendOTPLead(cleanPhoneNow);
            if (res?.data?.success ?? res?.status === 200) {
                setOtpSent(true);
            } else {
                setOtpError(res?.data?.message ?? "Failed to send OTP");
            }
        } catch (e: any) {
            setOtpError(e?.response?.data?.message ?? "Failed to send OTP");
        } finally {
            setOtpSending(false);
        }
    }

    async function handleVerifyOtp() {
        if (otp.length !== 6) return;
        setOtpVerifying(true);
        setOtpError("");
        try {
            const res = await verifyOtpLead({ phone: cleanPhoneNow, otp });
            if (res?.data?.success ?? res?.status === 200) {
                setPhoneVerified(true);
                setOtpSent(false); // input hata do, ab verified
            } else {
                setOtpError(res?.data?.message ?? "Wrong OTP");
            }
        } catch (e: any) {
            setOtpError(e?.response?.data?.message ?? "Wrong OTP");
        } finally {
            setOtpVerifying(false);
        }
    }

    // pincode → city/state auto-fill (non-editable)
    useEffect(() => {
        const clean = pincode.replace(/\D/g, "");
        if (clean.length !== 6) { setCity(""); setState(""); setPinError(""); return; }
        let cancelled = false;
        setPinLoading(true); setPinError("");
        fetch(`https://api.postalpincode.in/pincode/${clean}`)
            .then(r => r.json())
            .then(data => {
                if (cancelled) return;
                if (data?.[0]?.Status === "Success" && data[0].PostOffice?.length) {
                    const po = data[0].PostOffice[0];
                    setCity(po.District || po.Block || "");
                    setState(po.State || "");
                } else { setCity(""); setState(""); setPinError("Invalid pincode"); }
            })
            .catch(() => { if (!cancelled) setPinError("Could not fetch location"); })
            .finally(() => { if (!cancelled) setPinLoading(false); });
        return () => { cancelled = true; };
    }, [pincode]);

    if (!open) return null;

    const cleanPhone = phone.replace(/\D/g, "");
    const errs = {
        name: !name.trim(),
        phone: cleanPhone.length !== 10,
        requirement: !requirement,
        pincode: pincode.replace(/\D/g, "").length !== 6 || !city,
    };
    const isValid = !errs.name && !errs.phone && !errs.requirement && !errs.pincode;

    const handleSubmit = async () => {
        setTouched(true);
        if (!isValid) return;
        if (!phoneVerified) return;      // 🔑 verified bina submit nahi
        if (!turnstileToken) return;
        setSubmitting(true);
        setSubmitting(true);
        try {
            await onSubmit({ name: name.trim(), phoneNumber: cleanPhone, requirement, pinCode: pincode.replace(/\D/g, ""), city, state, turnstileToken });
            setSubmitted(true);
        } finally { setSubmitting(false); }
    };

    const close = () => {
        onClose();
        setTimeout(() => {
            setSubmitted(false);
            setTouched(false);
            if (!existingUser) {
                setName("");
                setPhone("");
                setLocked(false);
                setPhoneVerified(false);   // 🔑
            }
            // OTP reset
            setOtpSent(false);
            setOtp("");
            setOtpError("");
            setRequirement(defaultRequirement || "");
            setPincode("");
            setCity("");
            setState("");
            setPinError("");
        }, 200);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />

            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} />

            <div className="relative w-full max-w-md rounded-2xl bg-slate-950 border border-slate-800 shadow-2xl shadow-black/50 max-h-[90vh] overflow-y-auto">
                <div className="flex items-start justify-between px-5 pt-5 pb-3 border-b border-slate-800">
                    <div>
                        <h3 className="text-slate-100 text-[17px] font-extrabold">Get Seller Quotes</h3>
                        <p className="text-slate-400 text-[12px] mt-0.5">Tell us what you need — verified sellers will send you quotes.</p>
                    </div>
                    <button onClick={close} className="text-slate-400 hover:text-slate-300 text-xl leading-none p-1">✕</button>
                </div>

                {submitted ? (
                    <div className="px-5 py-10 text-center">
                        <div className="text-4xl mb-3">✅</div>
                        <h4 className="text-slate-100 font-bold text-[16px] mb-1">Request Submitted!</h4>
                        <p className="text-slate-400 text-[13px]">
                            Our team will call you within 2 hours (we call between 10 AM and 7 PM, any day) to confirm your requirement and connect you with verified sellers.
                        </p>
                        <div className="mt-4 mx-auto max-w-[320px] rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-left">
    <p className="text-amber-200/90 text-[13px] leading-relaxed">
        📩 A confirmation is being sent on WhatsApp from an{" "}
        <strong>international (+1) number</strong> — it&apos;s{" "}
        <strong>Metacalc&apos;s official testing number</strong>, not a scam.
    </p>
    <p className="text-amber-200/90 text-[13px] leading-relaxed mt-1">
        📩 WhatsApp par confirmation ek <strong>international (+1) number</strong> se
        bheja ja raha hai — yeh <strong>Metacalc ka official testing number</strong>{" "}
        hai, koi scam nahi.
    </p>
</div>
                        <button onClick={close} className="mt-5 px-5 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[13px] font-bold">Done</button>
                    </div>
                ) : (
                    <div className="px-5 py-4">
                        {/* trust microcopy + genuine-requirement note */}
                        <div className="flex gap-2 p-3 mb-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                            <span className="text-orange-400 text-[14px]">📋</span>
                            <div className="text-orange-200/80 text-[12px] leading-relaxed">
                                <p className="mb-1 font-semibold text-orange-200">
                                    ✓ Free for buyers · ✓ Up to 3 verified sellers · ✓ We call within 2 hrs (10 AM–7 PM)
                                </p>
                                <p>
                                    Please submit <strong>only if you have a genuine requirement.</strong> This isn't for
                                    price-checking — kindly avoid test or fake entries.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <Field label="Name" locked={locked}>
                                <input value={name} onChange={e => setName(e.target.value)} readOnly={locked}
                                    placeholder="Your full name" className={inputCls(touched && errs.name, locked)} />
                                {touched && errs.name && <Err>Name is required</Err>}
                            </Field>

                            <Field label="Phone Number" locked={locked}>
                                <div className="flex gap-2">
                                    <input
                                        value={phone}
                                        inputMode="numeric"
                                        readOnly={locked || phoneVerified}
                                        onChange={(e) => handlePhoneChange(e.target.value)}
                                        placeholder="WhatsApp number (10-digit)"
                                        className={inputCls(touched && errs.phone, locked || phoneVerified)}
                                    />
                                    {!locked && !phoneVerified && (
                                        <button
                                            type="button"
                                            onClick={handleSendOtp}
                                            disabled={cleanPhoneNow.length !== 10 || otpSending}
                                            className="shrink-0 px-3 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[12px] font-semibold transition whitespace-nowrap"
                                        >
                                            {otpSending ? "Sending…" : otpSent ? "Resend" : "Send OTP"}
                                        </button>
                                    )}
                                    {phoneVerified && (
                                        <span className="shrink-0 flex items-center gap-1 px-2 text-emerald-400 text-[12px] font-semibold">
                                            ✓ Verified
                                        </span>
                                    )}
                                </div>
                                   {!phoneVerified && (
        <p className="mt-1 flex items-center gap-1 text-emerald-400 text-[13px]">
            <span>💬</span> Enter your WhatsApp number — OTP will be sent on WhatsApp only.
        </p>
    )}
                                {touched && errs.phone && <Err>Enter a valid 10-digit number</Err>}

                                {/* OTP input — tab dikhega jab OTP bheja ho aur verified na ho */}
                                {otpSent && !phoneVerified && (
                                    <div className="mt-2 flex gap-2">
                                        <input
                                            value={otp}
                                            inputMode="numeric"
                                            onChange={(e) => {
                                                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                                                setOtpError("");
                                            }}
                                            placeholder="Enter 6-digit OTP"
                                            className={inputCls(false, false)}
                                        />
                                        <button
                                            type="button"
                                            onClick={handleVerifyOtp}
                                            disabled={otp.length !== 6 || otpVerifying}
                                            className="shrink-0 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-[12px] font-semibold transition whitespace-nowrap"
                                        >
                                            {otpVerifying ? "Verifying…" : "Verify"}
                                        </button>
                                    </div>
                                )}
                                
                                {otpError && <Err>{otpError}</Err>}
                                {otpSent && !phoneVerified && !otpError && (
                                    <p className="text-slate-400 text-[13px] mt-1">OTP sent to {cleanPhoneNow}</p>
                                )}
                                {/* +1 international number notice — OTP bhejne ke baad dikhega */}
{otpSent && !phoneVerified && (
    <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2">
        <span className="text-amber-400 text-[13px] mt-0.5">ℹ️</span>
        <div className="text-amber-200/90 text-[13px] leading-relaxed">
            <p>
                Your OTP may arrive from an <strong>international (+1) number</strong> on
                WhatsApp. Don&apos;t worry — this is <strong>Metacalc&apos;s official
                testing number</strong>, not a scam.
            </p>
            <p className="mt-1">
                Aapka OTP WhatsApp par ek <strong>international (+1) number</strong> se aa
                sakta hai. Ghabraayein nahi — yeh <strong>Metacalc ka official testing
                number</strong> hai, koi scam nahi.
            </p>
        </div>
    </div>
)}
                            </Field>

                            <SearchableSelect
                                label="Requirement"
                                value={requirement}
                                onChange={setRequirement}
                                options={REQUIREMENT_GROUPS}
                                placeholder="Select your product requirement"
                                error={touched && errs.requirement}
                                errorMessage="Please select a requirement"
                            />

                            <Field label="Pincode">
                                <div className="relative">
                                    <input value={pincode} inputMode="numeric"
                                        onChange={e => setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                        placeholder="6-digit area pincode" className={inputCls(touched && errs.pincode, false)} />
                                    {pinLoading && <span className="absolute right-3 top-2.5 text-[13px] text-slate-400">loading…</span>}
                                </div>
                                {pinError && <Err>{pinError}</Err>}
                                {touched && errs.pincode && !pinError && <Err>Enter a valid pincode</Err>}
                            </Field>

                            <div className="grid grid-cols-2 gap-3">
                                <Field label="City" locked>
                                    <input value={city} readOnly placeholder="Auto-filled" className={inputCls(false, true)} />
                                </Field>
                                <Field label="State" locked>
                                    <input value={state} readOnly placeholder="Auto-filled" className={inputCls(false, true)} />
                                </Field>
                            </div>
                        </div>

                        <div ref={turnstileRef} className="mt-4 flex justify-center min-h-[65px]" />

                        <button
                            onClick={handleSubmit}
                            disabled={submitting || !turnstileToken || !phoneVerified}
                            className="w-full mt-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white text-[14px] font-bold transition"
                        >
                            {submitting ? "Submitting…" : !phoneVerified ? "Verify phone to submit" : "Submit Requirement →"}
                        </button>
                        <p className="text-center text-slate-400 text-[13px] mt-2">🔒 Your details are shared only with the verified sellers we match you to.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ---- helpers (same file) ---- */
function Field({ label, locked, children }: { label: string; locked?: boolean; children: React.ReactNode }) {
    return (
        <div>
            <label className="block text-slate-400 text-[12px] mb-1">
                {label}{locked && <span className="ml-1 text-[10px] text-slate-400">(locked)</span>}
            </label>
            {children}
        </div>
    );
}
function Err({ children }: { children: React.ReactNode }) {
    return <p className="text-red-400 text-[13px] mt-1">{children}</p>;
}
function inputCls(error?: boolean, locked?: boolean) {
    const base = "w-full px-3 py-2 rounded-lg text-[13px] outline-none transition border";
    if (locked) return `${base} bg-slate-900/60 text-slate-400 cursor-not-allowed border-slate-800`;
    const border = error ? "border-red-500/60" : "border-slate-700 focus:border-orange-500/60";
    return `${base} bg-gray-900 text-slate-100 placeholder:text-slate-400 ${border}`;
}