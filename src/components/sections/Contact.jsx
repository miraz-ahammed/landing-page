"use client";
import { useState } from "react";
import { Button, TextField, Label, Input, TextArea, FieldError } from "@heroui/react";
import { Mail, MessageCircle, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { site } from "@/lib/data";
import { validateContact } from "@/lib/validate";
import SectionHead from "@/components/ui/SectionHead";

const fields = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { name: "email", label: "Email address", type: "email", placeholder: "name@example.com" },
  { name: "phone", label: "Phone number", type: "tel", placeholder: "01712345678" },
];

const emptyValues = { name: "", email: "", phone: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError("");

    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSent(false);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok) {
        setSent(false);
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || "Something went wrong. Please try again.");
        }
        return;
      }

      setSent(true);
      setValues(emptyValues);
    } catch {
      setSent(false);
      setServerError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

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

          {serverError && (
            <p
              role="alert"
              className="flex items-center gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"
            >
              <AlertCircle size={18} /> {serverError}
            </p>
          )}

          {fields.map((field) => (
            <TextField
              key={field.name}
              name={field.name}
              fullWidth
              isInvalid={Boolean(errors[field.name])}
            >
              <Label>{field.label}</Label>
              <Input
                type={field.type}
                placeholder={field.placeholder}
                value={values[field.name]}
                onChange={(event) => handleChange(field.name, event.target.value)}
                className="w-full"
              />
              <FieldError>{errors[field.name]}</FieldError>
            </TextField>
          ))}

          <TextField name="message" fullWidth isInvalid={Boolean(errors.message)}>
            <Label>Message</Label>
            <TextArea
              rows={4}
              placeholder="What do you want to build?"
              value={values.message}
              onChange={(event) => handleChange("message", event.target.value)}
              className="w-full"
            />
            <FieldError>{errors.message}</FieldError>
          </TextField>

          <Button type="submit" variant="primary" isPending={loading} className="w-full rounded-full">
            {loading ? "Sending..." : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}