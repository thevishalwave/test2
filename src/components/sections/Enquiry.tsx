import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { BRAND, CONTACTS, INDIAN_STATES, WHATSAPP_NUMBER } from "../../data/content";
import { isValidIndianMobile } from "../../utils/validators";
import Reveal from "../common/Reveal";
import { WhatsAppIcon } from "../common/Icons";

type FormValues = {
  name: string;
  mobile: string;
  city: string;
  state: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY: FormValues = { name: "", mobile: "", city: "", state: "", message: "" };

function validate(v: FormValues): FormErrors {
  const e: FormErrors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  else if (v.name.trim().length < 2) e.name = "Name must be at least 2 characters.";

  if (!v.mobile.trim()) e.mobile = "Please enter your mobile number.";
  else if (!isValidIndianMobile(v.mobile)) e.mobile = "Enter a valid 10-digit Indian mobile number (starts with 6–9).";

  if (!v.city.trim()) e.city = "Please enter your city.";
  if (!v.state) e.state = "Please select your state.";

  if (!v.message.trim()) e.message = "Please tell us a little about your plans.";
  else if (v.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

const FIELD_ORDER: (keyof FormValues)[] = ["name", "mobile", "city", "state", "message"];

export default function Enquiry() {
  const [values, setValues] = useState<FormValues>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<{ name: string; link: string } | null>(null);

  const update = (key: keyof FormValues) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setSubmitted(null);

    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(`enq-${firstInvalid}`)?.focus();
      return;
    }

    const text = [
      "Hello Keshar Amruttulya team, I would like to enquire about the franchise.",
      "",
      `Name: ${values.name.trim()}`,
      `Mobile: ${values.mobile.trim()}`,
      `City: ${values.city.trim()}`,
      `State: ${values.state}`,
      `Message: ${values.message.trim()}`,
    ].join("\n");
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    window.open(link, "_blank", "noopener,noreferrer");
    setSubmitted({ name: values.name.trim(), link });
    setValues(EMPTY);
  };

  const errorId = (k: keyof FormValues) => `enq-${k}-error`;

  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="bg-cream py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
        {/* Intro */}
        <Reveal className="space-y-6 lg:col-span-5">
          <span className="eyebrow">Franchise Enquiry</span>
          <h2 id="enquiry-title" className="section-title">
            Start your Keshar franchise journey
          </h2>
          <p className="lead">
            Share your details and our team will reach out. Your enquiry opens in WhatsApp, so you can talk to us directly.
          </p>

          <ul className="space-y-3 text-brown/85">
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              Investment: {BRAND.investment}
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              Complete package and kitchen material included
            </li>
            <li className="flex gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
              Guided seven-step booking process
            </li>
          </ul>

          <div className="rounded-3xl border border-gold/25 bg-ivory p-6 shadow-card">
            <p className="text-sm font-bold uppercase tracking-wider text-gold">Franchise contacts</p>
            <ul className="mt-3 space-y-2">
              {CONTACTS.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brown hover:text-gold">
                    <Phone className="h-4 w-4 text-gold" aria-hidden="true" /> {p.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="flex items-start gap-2 text-sm text-brown/65">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            This form does not store your details. It opens your enquiry in WhatsApp for our team to respond.
          </p>
        </Reveal>

        {/* Form */}
        <Reveal className="lg:col-span-7" delay={100}>
          <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 sm:p-9" aria-describedby="enq-form-note">
            <div>
              <h3 className="font-display text-2xl font-bold">Franchise enquiry form</h3>
              <p id="enq-form-note" className="mt-1 text-sm text-brown/65">
                Fields marked <span className="text-gold" aria-hidden="true">*</span>
                <span className="sr-only">with an asterisk</span> are required.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" id="enq-name" error={errors.name} errorId={errorId("name")} required>
                <input
                  id="enq-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="field"
                  value={values.name}
                  onChange={update("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? errorId("name") : undefined}
                  placeholder="As per your ID"
                />
              </Field>

              <Field label="Mobile Number" id="enq-mobile" error={errors.mobile} errorId={errorId("mobile")} required>
                <input
                  id="enq-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  className="field"
                  value={values.mobile}
                  onChange={update("mobile")}
                  aria-invalid={!!errors.mobile}
                  aria-describedby={errors.mobile ? errorId("mobile") : undefined}
                  placeholder="10-digit mobile number"
                  maxLength={16}
                />
              </Field>

              <Field label="City" id="enq-city" error={errors.city} errorId={errorId("city")} required>
                <input
                  id="enq-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  className="field"
                  value={values.city}
                  onChange={update("city")}
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? errorId("city") : undefined}
                  placeholder="Your city"
                />
              </Field>

              <Field label="State" id="enq-state" error={errors.state} errorId={errorId("state")} required>
                <select
                  id="enq-state"
                  name="state"
                  className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23C98B24%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:1.25rem] bg-[right_0.9rem_center] bg-no-repeat pr-11"
                  value={values.state}
                  onChange={update("state")}
                  aria-invalid={!!errors.state}
                  aria-describedby={errors.state ? errorId("state") : undefined}
                >
                  <option value="">Select your state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="Message" id="enq-message" error={errors.message} errorId={errorId("message")} required>
              <textarea
                id="enq-message"
                name="message"
                rows={4}
                className="field resize-y"
                value={values.message}
                onChange={update("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? errorId("message") : undefined}
                placeholder="Tell us about your preferred city, timeline or questions"
              />
            </Field>

            <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="btn-primary w-full sm:w-auto">
                <WhatsAppIcon className="h-5 w-5" />
                Send Enquiry on WhatsApp
              </button>
              <p className="text-xs text-brown/60 sm:max-w-[14rem] sm:text-right">
                By submitting, you agree to be contacted about the franchise on WhatsApp.
              </p>
            </div>

            {/* Submission feedback */}
            <div role="status" aria-live="polite" className="min-h-0">
              {submitted && (
                <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-gold/40 bg-cream p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden="true" />
                    <p className="text-brown">
                      <strong className="font-bold">Thank you, {submitted.name}!</strong> Your enquiry is ready in WhatsApp. If it did not open,
                      tap the button to send it.
                    </p>
                  </div>
                  <a href={submitted.link} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0 !min-h-11 !py-2">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" /> Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  id: string;
  error?: string;
  errorId: string;
  required?: boolean;
  children: ReactNode;
};

function Field({ label, id, error, errorId, required, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold text-brown">
        {label}
        {required && (
          <span className="text-gold" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={errorId} role="alert" className="text-sm font-medium text-[#b42318]">
          {error}
        </p>
      )}
    </div>
  );
}
