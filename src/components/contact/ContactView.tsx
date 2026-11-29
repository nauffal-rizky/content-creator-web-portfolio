import React, { useState } from "react";
import {
  Mail,
  MapPin,
  Download,
  Send,
  CheckCircle2,
  ArrowUpRight,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import { profileData } from "../../data/profile";
import { buildContactMailtoUrl, formatInquiryText } from "../../utils/contact";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Commercial Video Production",
    details: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "draft-ready" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const hasFormspreeBackend = Boolean(
    FORMSPREE_ID && FORMSPREE_ID.trim().length > 0,
  );
  const mailtoUrl = buildContactMailtoUrl(profileData.email, formData);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.details.trim()
    )
      return;

    if (hasFormspreeBackend) {
      setStatus("submitting");
      setErrorMessage("");
      try {
        const response = await fetch(
          `https://formspree.io/f/${FORMSPREE_ID!.trim()}`,
          {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: formData.name.trim(),
              email: formData.email.trim(),
              inquiryType: formData.inquiryType,
              message: formData.details.trim(),
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Could not transmit inquiry right now.");
        }

        setStatus("sent");
      } catch {
        setStatus("error");
        setErrorMessage(
          "Delivery failed. You can still open your inquiry directly in your email app below.",
        );
      }
      return;
    }

    // Zero-backend static mode: prepare an honest draft and open mailto client
    setStatus("draft-ready");
  };

  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(formatInquiryText(formData));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="py-12 md:py-20 max-w-7xl mx-auto px-6 space-y-16">
      {/* Header */}
      <div className="space-y-4 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
          Let’s Build Something Memorable.
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
          Whether you are looking to hire a full-time content creator, contract
          an agency shoot director, or produce high-retention short-form video
          reels, I'd love to connect.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Verified Contact & Channels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="p-8 rounded-2xl glass-card space-y-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 border-b border-white/[0.08] pb-3">
              Direct Contact & Channels
            </h3>

            <div className="space-y-5">
              <a
                href={`mailto:${profileData.email}`}
                className="flex items-start gap-3.5 group p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition-colors"
              >
                <div className="p-2 rounded-lg bg-amber-400/10 text-amber-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">
                    Direct Email
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {profileData.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <div className="p-2 rounded-lg bg-white/[0.05] text-slate-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">
                    Location
                  </span>
                  <span className="text-sm text-slate-200">
                    North Bogor, West Java, Indonesia · 16152
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-white/[0.06]">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-semibold">
                Active Channels
              </span>
              <div className="space-y-2">
                <a
                  href="https://www.tiktok.com/@2econd.code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] transition-colors group"
                >
                  <span className="text-xs text-slate-300 font-medium">
                    TikTok Channel
                  </span>
                  <span className="text-xs font-mono text-amber-400 group-hover:underline">
                    @2econd.code
                  </span>
                </a>
                <a
                  href="https://www.instagram.com/2econd.code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.06] transition-colors group"
                >
                  <span className="text-xs text-slate-300 font-medium">
                    Instagram Profile
                  </span>
                  <span className="text-xs font-mono text-amber-400 group-hover:underline">
                    @2econd.code
                  </span>
                </a>
              </div>
            </div>

            {/* Official CV Download Action */}
            <div className="pt-2">
              <a
                href={profileData.cvPath}
                download="CV_Naufal_Nur_Rizky_Content_Creator.pdf"
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Official CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Collaboration Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-2xl glass-card space-y-6">
            <div className="space-y-2 border-b border-white/[0.08] pb-5">
              <h2 className="text-2xl font-display font-bold text-white">
                Send an Inquiry
              </h2>
              <p className="text-xs text-slate-400">
                {hasFormspreeBackend
                  ? `Submit your brief directly or email ${profileData.email}.`
                  : `Prepare your project brief below to open in your email app or copy to send directly to ${profileData.email}.`}
              </p>
            </div>

            {status === "sent" ? (
              <div className="p-8 rounded-xl bg-emerald-500/10 border border-emerald-400/30 space-y-4 animate-in fade-in">
                <div className="flex items-center gap-3 text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                  <h3 className="font-display font-bold text-lg text-white">
                    Inquiry Sent Successfully!
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Thank you,{" "}
                  <strong className="text-white">{formData.name}</strong>. Your
                  inquiry regarding{" "}
                  <strong className="text-amber-400">
                    {formData.inquiryType}
                  </strong>{" "}
                  has been received and I will reply to{" "}
                  <strong className="text-white">{formData.email}</strong>{" "}
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({
                      name: "",
                      email: "",
                      inquiryType: "Commercial Video Production",
                      details: "",
                    });
                    setStatus("idle");
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/[0.08] hover:bg-white/[0.12] text-white text-xs font-medium transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : status === "draft-ready" ? (
              <div className="p-8 rounded-xl bg-amber-400/10 border border-amber-400/30 space-y-4 animate-in fade-in">
                <div className="flex items-center gap-3 text-amber-400">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-display font-bold text-lg text-white">
                    Email Draft Prepared — Final Step Required
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Your inquiry has <strong className="text-white">not</strong>{" "}
                  been sent automatically from this browser. Click{" "}
                  <strong className="text-amber-300">Open Email App</strong> to
                  send it to{" "}
                  <span className="font-mono text-white">
                    {profileData.email}
                  </span>
                  , or copy the formatted brief below.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-semibold hover:bg-amber-300 transition-colors shadow"
                  >
                    <span>Open Email App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.12] border border-white/[0.12] text-white text-xs font-medium transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-amber-400" />
                    )}
                    <span>
                      {copied ? "Copied to Clipboard" : "Copy Inquiry Text"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="text-xs text-slate-400 hover:text-white transition-colors px-2 py-2"
                  >
                    Edit Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {status === "error" && errorMessage && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-400/30 text-xs text-red-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </span>
                    <a
                      href={mailtoUrl}
                      className="font-semibold text-amber-300 hover:underline whitespace-nowrap"
                    >
                      Open Email App ↗
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-medium text-slate-300"
                    >
                      Your Name / Company *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins or Studio Media"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-amber-400 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="text-xs font-medium text-slate-300"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-amber-400 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiryType"
                    className="text-xs font-medium text-slate-300"
                  >
                    Project / Inquiry Type
                  </label>
                  <select
                    id="inquiryType"
                    value={formData.inquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, inquiryType: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#141724] border border-white/[0.08] focus:border-amber-400 focus:outline-none text-xs text-white transition-colors"
                  >
                    <option value="Commercial Video Production">
                      Commercial Video Production & Shoot Direction
                    </option>
                    <option value="Short-Form Reel Series">
                      Short-Form Reel Series & TikTok/IG Growth
                    </option>
                    <option value="Documentary & Live Event">
                      Documentary & Live Event Capture
                    </option>
                    <option value="Motion Graphics & Packaging">
                      Motion Graphics & Social Carousels
                    </option>
                    <option value="Full-Time / Agency Employment">
                      Full-Time Career / Agency Role
                    </option>
                    <option value="Other Inquiries">
                      General Inquiries / Consulting
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="details"
                    className="text-xs font-medium text-slate-300"
                  >
                    Project Brief & Timeline *
                  </label>
                  <textarea
                    id="details"
                    rows={5}
                    required
                    placeholder="Tell me about your objectives, estimated timeline, deliverable formats, and any relevant references..."
                    value={formData.details}
                    onChange={(e) =>
                      setFormData({ ...formData, details: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] focus:border-amber-400 focus:outline-none text-xs text-white placeholder:text-slate-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs transition-colors shadow-lg shadow-amber-400/10 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {status === "submitting"
                      ? "Sending..."
                      : hasFormspreeBackend
                        ? "Send Inquiry"
                        : "Prepare Email Inquiry"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
