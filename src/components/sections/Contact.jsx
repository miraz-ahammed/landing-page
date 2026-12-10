"use client";
import { useState } from "react";
import { Mail, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";

const fields = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email address", type: "email", placeholder: "contact.mirazahammed@gmail.com" },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "01872249768" },
];

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email, like contact.mirazahammed@gmail.com.";
  }
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(values.phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Enter a valid Bangladeshi number, like 01872249768.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Write at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const found = validate(values);

    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }

    setSent(true);
    form.reset();
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-bg px-4 py-3 outline-none transition focus:border-brand ${
      hasError ? "border-red-500" : "border-line"
    }`;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHead title="Tell us about your project" desc="We reply within one working day." />

      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-brand"
          >
            <MessageCircle className="text-[#25D366]" />
            <span>
              <span className="block font-medium">WhatsApp</span>
              <span className="text-sm text-muted">{site.phone}</span>
            </span>
          </a>

          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-brand"
          >
            <Mail className="text-brand" />
            <span>
              <span className="block font-medium">Business email</span>
              <span className="text-sm text-muted">{site.email}</span>
            </span>
          </a>

          <a
            href={`tel:${site.phone.replace(/[\s-]/g, "")}`}
            className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 transition hover:border-brand"
          >
            <Phone className="text-brand" />
            <span>
              <span className="block font-medium">Call us</span>
              <span className="text-sm text-muted">Sat to Thu, 10am to 7pm</span>
            </span>
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-2xl border border-line bg-card p-6 md:col-span-3"
        >
          {sent && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-xl bg-brand/15 p-3 text-sm text-brand"
            >
              <CheckCircle2 size={18} /> Message sent. We will contact you soon.
            </p>
          )}

          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="mb-1.5 block text-sm font-medium">
                {field.label}
              </label>
              <input
                id={field.name}
                name={field.name}
                type={field.type}
                placeholder={field.placeholder}
                aria-invalid={Boolean(errors[field.name])}
                className={inputClass(errors[field.name])}
              />
              {errors[field.name] && (
                <p className="mt-1 text-sm text-red-500">{errors[field.name]}</p>
              )}
            </div>
          ))}

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="What do you want to build?"
              aria-invalid={Boolean(errors.message)}
              className={inputClass(errors.message)}
            />
            {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand py-3 font-medium text-white transition hover:opacity-90 dark:text-bg"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}