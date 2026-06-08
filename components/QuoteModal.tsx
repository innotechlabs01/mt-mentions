"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, CalendarClock, Loader2, Mail, X } from "lucide-react";

const productTypes = [
  "Tablets",
  "Capsules",
  "Stick Packs",
  "Liquid Fill",
  "Powders / Blends",
  "Blister Packaging",
  "Clamshell Packaging",
  "POS / Retail Display"
];

const serviceTypes = [
  "Ingredient Development",
  "Global Ingredient Sourcing",
  "Supply Chain Management",
  "Custom Formulation",
  "Flavor Creation & Masking",
  "Manufacturing",
  "Retail-Ready Packaging",
  "Logistics Support"
];

type QuoteModalProps = {
  label: string;
  variant?: "primary" | "secondary" | "nav";
  intent?: RequestIntent;
};

type RequestIntent = "quote" | "consultation" | "packaging";

export default function QuoteModal({ label, variant = "primary", intent = "quote" }: QuoteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [requestType, setRequestType] = useState(intent);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const id = useId();

  function openDialog() {
    setRequestType(intent);
    setSubmitted(false);
    setError(false);
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(false);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      const res = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button className={variant === "nav" ? "nav-cta" : `button ${variant}`} type="button" onClick={openDialog}>
        {label}
        {variant !== "nav" && (variant === "primary" ? <ArrowRight size={17} /> : <CalendarClock size={17} />)}
      </button>

      <dialog className="quote-dialog" ref={dialogRef} aria-labelledby={`${id}-title`}>
        <div className="modal-shell">
          <div className="modal-intro">
            <p className="eyebrow">Request Details</p>
            <h2 id={`${id}-title`}>Tell Us About Your Product</h2>
            <p>
              Share the basics and MT Whitelabel LLC can respond with the right sourcing,
              formulation, manufacturing or packaging path.
            </p>
            <div className="modal-contact">
              <Mail size={17} />
              <span>Submits to hello@mtwhitelabelllc.com</span>
            </div>
          </div>

          {submitted ? (
            <div className="quote-form thank-you">
              <h3>Thank You!</h3>
              <p>Your request has been received. MT Whitelabel LLC will respond within 1-2 business days.</p>
              <div className="modal-actions">
                <button className="button primary" type="button" onClick={closeDialog}>
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form action="https://formsubmit.co/hello@mtwhitelabelllc.com" method="POST" onSubmit={handleSubmit} className="quote-form">
              <input type="hidden" name="_subject" value="New MT Whitelabel LLC Website Request" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="field-row">
                <label>
                  Name
                  <input name="name" type="text" placeholder="Full name" required />
                </label>
                <label>
                  Company
                  <input name="company" type="text" placeholder="Company / brand" />
                </label>
              </div>

              <div className="field-row">
                <label>
                  Email
                  <input name="email" type="email" placeholder="name@company.com" required />
                </label>
                <label>
                  Phone
                  <input name="phone" type="tel" placeholder="Phone number" />
                </label>
              </div>

              <label>
                Request Type
                <select name="request_type" value={requestType} onChange={(event) => setRequestType(event.target.value as RequestIntent)}>
                  <option value="quote">Request a Quote</option>
                  <option value="consultation">Schedule a Consultation</option>
                  <option value="packaging">Packaging Options</option>
                </select>
              </label>

              <fieldset>
                <legend>Products</legend>
                <div className="check-grid">
                  {productTypes.map((product) => (
                    <label key={product}>
                      <input name="products" type="checkbox" value={product} />
                      {product}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend>Services Needed</legend>
                <div className="check-grid">
                  {serviceTypes.map((service) => (
                    <label key={service}>
                      <input name="services_needed" type="checkbox" value={service} />
                      {service}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label>
                Project Details
                <textarea name="project_details" rows={4} placeholder="Tell us about formula, volume, packaging goals, timeline or market." />
              </label>

              {error && (
                <div className="form-feedback error">
                  Something went wrong. Please email us directly at hello@mtwhitelabelllc.com
                </div>
              )}

              <div className="modal-actions">
                <button className="button primary" type="submit" disabled={submitting}>
                  {submitting ? (
                    <><Loader2 size={17} className="spinner" /> Sending...</>
                  ) : (
                    <>Send Request <ArrowRight size={17} /></>
                  )}
                </button>
                <button className="button ghost" type="button" onClick={closeDialog} disabled={submitting}>
                  Close
                </button>
              </div>
            </form>
          )}

          <button className="modal-close" type="button" onClick={closeDialog} aria-label="Close request modal" disabled={submitting}>
            <X size={18} />
          </button>
        </div>
      </dialog>
    </>
  );
}
