import { useRef, useState } from "react";
import { CONFIG, WHATSAPP_MESSAGE, waLink } from "../data";
import Placeholder from "./Placeholder";
import WhatsAppIcon from "./WhatsAppIcon";

const initialValues = {
  name: "",
  email: "",
  phone: "",
  goal: "",
  pref: "",
  message: "",
};

const fieldLabels = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  goal: "Fitness goal",
  pref: "Training preference",
  message: "Message",
};

const requiredFields = Object.keys(fieldLabels);

function validateField(name, value) {
  const cleanValue = value.trim();
  if (!cleanValue) return `${fieldLabels[name]} is required.`;
  if (name === "email") {
    const parts = cleanValue.split("@");
    const localPart = parts[0] || "";
    const domainLabels = parts[1]?.split(".") || [];
    const validLocalPart = /^[a-z\d._%+-]+$/i.test(localPart)
      && !localPart.startsWith(".")
      && !localPart.endsWith(".")
      && !localPart.includes("..");
    const validDomain = domainLabels.length >= 2
      && domainLabels.every((label) => /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label))
      && /^[a-z]{2,}$/i.test(domainLabels[domainLabels.length - 1]);
    if (parts.length !== 2 || !validLocalPart || !validDomain || cleanValue.length > 254) {
      return "Enter a valid email address.";
    }
  }
  if (name === "phone") {
    const digits = cleanValue.replace(/\D/g, "");
    if (!/^[+()\d.\-\s]+$/.test(cleanValue) || digits.length < 10 || digits.length > 15 || digits[0] === "0") {
      return "Enter a valid phone number, including country code if needed.";
    }
  }
  return "";
}

function Field({ name, label, error, children }) {
  return (
    <label htmlFor={name}>
      {label}
      {children}
      <span className="err" id={`${name}-error`} aria-live="polite">{error || ""}</span>
    </label>
  );
}

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  const submissionInFlight = useRef(false);
  const whatsappHref = waLink(WHATSAPP_MESSAGE);

  const onChange = (event) => {
    const { name, value } = event.currentTarget;
    setValues((current) => ({ ...current, [name]: value }));
    setStatus(null);
    setErrors((current) => {
      if (!current[name]) return current;
      const error = validateField(name, value);
      const next = { ...current };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submissionInFlight.current) return;

    const submittedValues = Object.fromEntries(
      Object.entries(values).map(([name, value]) => [name, value.trim()])
    );
    const nextErrors = {};
    requiredFields.forEach((name) => {
      const error = validateField(name, submittedValues[name]);
      if (error) nextErrors[name] = error;
    });
    setErrors(nextErrors);

    const firstInvalidField = requiredFields.find((name) => nextErrors[name]);
    if (firstInvalidField) {
      setStatus(null);
      formRef.current?.elements.namedItem(firstInvalidField)?.focus();
      return;
    }

    if (!CONFIG.FORM_ENDPOINT) {
      setStatus({
        kind: "notice",
        message: "Your details are valid, but this form is not connected to a submission service yet.",
        href: whatsappHref,
      });
      return;
    }

    submissionInFlight.current = true;
    setIsSubmitting(true);
    setStatus(null);
    try {
      const response = await fetch(CONFIG.FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submittedValues),
      });
      if (!response.ok) throw new Error(`Contact form request failed with status ${response.status}.`);
      setValues(initialValues);
      setErrors({});
      setStatus({ kind: "success", message: "Your request was sent successfully. I’ll be in touch soon." });
    } catch (error) {
      console.error("Contact form submission failed.", error);
      setStatus({
        kind: "error",
        message: "We couldn’t submit your request. Please try again or send it via WhatsApp.",
        href: whatsappHref,
      });
    } finally {
      submissionInFlight.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <div className="wrap grid2">
      <div>
        <span className="eyebrow">Contact &amp; booking</span>
        <h2>Let’s plan your first step.</h2>
        <p>{CONFIG.FORM_ENDPOINT
          ? "Send your details and I’ll reply to arrange a consultation."
          : "Use the form to check your enquiry, then message me on WhatsApp to arrange a consultation."}</p>
        <div className="cta-row">
          {whatsappHref && (
            <a className="btn whatsapp-contact" href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              <span>Chat with Surya</span>
            </a>
          )}
        </div>
        <Placeholder className="map" label="Replace: Google Maps embed" />
      </div>
      <form ref={formRef} onSubmit={onSubmit} noValidate>
        <Field name="name" label="Name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} required aria-invalid={Boolean(errors.name)} aria-describedby="name-error" />
        </Field>
        <div className="two">
          <Field name="email" label="Email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} required aria-invalid={Boolean(errors.email)} aria-describedby="email-error" />
          </Field>
          <Field name="phone" label="Phone" error={errors.phone}>
            <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={onChange} required aria-invalid={Boolean(errors.phone)} aria-describedby="phone-error" />
          </Field>
        </div>
        <div className="two">
          <Field name="goal" label="Fitness goal" error={errors.goal}>
            <select id="goal" name="goal" value={values.goal} onChange={onChange} required aria-invalid={Boolean(errors.goal)} aria-describedby="goal-error">
              <option value="">Select…</option>
              <option>Fat loss</option>
              <option>Muscle building</option>
              <option>Strength</option>
              <option>General fitness</option>
              <option>Body transformation</option>
            </select>
          </Field>
          <Field name="pref" label="Training preference" error={errors.pref}>
            <select id="pref" name="pref" value={values.pref} onChange={onChange} required aria-invalid={Boolean(errors.pref)} aria-describedby="pref-error">
              <option value="">Select…</option>
              <option>In-person</option>
              <option>Online</option>
              <option>Not sure yet</option>
            </select>
          </Field>
        </div>
        <Field name="message" label="Message" error={errors.message}>
          <textarea id="message" name="message" rows="4" value={values.message} onChange={onChange} required aria-invalid={Boolean(errors.message)} aria-describedby="message-error" />
        </Field>
        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : CONFIG.FORM_ENDPOINT ? "Send Request" : "Check Details"}
        </button>
        {status && (
          <div className={`form-status form-status-${status.kind}`} role={status.kind === "error" ? "alert" : "status"}>
            {status.message}
            {status.href && <> <a href={status.href} target="_blank" rel="noopener noreferrer">Chat with Surya on WhatsApp</a>.</>}
          </div>
        )}
      </form>
    </div>
  );
}
