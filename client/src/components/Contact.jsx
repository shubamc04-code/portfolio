import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend, FiLoader } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Section from "./Section";
import { PROFILE } from "../data";

const API = import.meta.env.VITE_API_URL || "";
const empty = { name: "", email: "", subject: "", message: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
    e.email = "Enter a valid email address.";
  if (v.subject.trim().length < 3)
    e.subject = "Subject must be at least 3 characters.";
  if (v.message.trim().length < 10)
    e.message = "Message must be at least 10 characters.";
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const loading = status.type === "loading";

  const onChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus({ type: "loading", text: "" });
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok)
        throw new Error(data.message || "Could not send your message.");
      setStatus({
        type: "success",
        text: "Message sent. Shubham will get back to you soon.",
      });
      setValues(empty);
    } catch (err) {
      setStatus({
        type: "error",
        text: `${err.message} You can also email ${PROFILE.email} directly.`,
      });
    }
  }

  const field = (name, label, props = {}) => (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-white"
      >
        {label}
      </label>
      {props.as === "textarea" ? (
        <textarea
          id={name}
          name={name}
          rows={5}
          value={values[name]}
          onChange={onChange}
          aria-invalid={!!errors[name]}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-brand focus:outline-none"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={props.type || "text"}
          value={values[name]}
          onChange={onChange}
          aria-invalid={!!errors[name]}
          className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-slate-500 focus:border-brand focus:outline-none"
        />
      )}
      {errors[name] && (
        <p className="mt-1 text-sm text-red-400" role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  const info = [
    [FiMail, "Email", PROFILE.email, `mailto:${PROFILE.email}`],
    [
      FiPhone,
      "Phone",
      PROFILE.phone,
      `tel:${PROFILE.phone.replace(/\s/g, "")}`,
    ],
    [FiMapPin, "Location", PROFILE.location],
  ];

  return (
    <Section
      id="contact"
      title="Let's Work Together"
      subtitle="Have an exciting project, job opportunity or collaboration in mind? I'd love to hear from you. Let's connect and build something meaningful."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {info.map(([Icon, label, value, href]) => (
            <div key={label} data-tilt className="glass flex items-center gap-4 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                <Icon />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500">{label}</p>
                {href ? (
                  <a
                    href={href}
                    className="break-all text-white hover:text-brand"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-white">{value}</p>
                )}
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost"
            >
              <FaLinkedin /> LinkedIn
            </a>
          </div>
        </div>
        <form
          onSubmit={onSubmit}
          noValidate
          className="glass space-y-4 p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {field("name", "Full Name")}
            {field("email", "Email Address", { type: "email" })}
          </div>
          {field("subject", "Subject")}
          {field("message", "Message", { as: "textarea" })}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full sm:w-auto"
          >
            {loading ? (
              <>
                <FiLoader className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                <FiSend /> Send Message
              </>
            )}
          </button>
          {status.text && (
            <p
              role="status"
              className={`rounded-xl border px-4 py-3 text-sm ${status.type === "success" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-red-500/30 bg-red-500/10 text-red-300"}`}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
