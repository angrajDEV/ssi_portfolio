import { useState, type FormEvent } from "react";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import {
  CONTACT_INFO,
  SERVICE_OPTIONS,
  type ServiceCategory,
} from "@/data/ssiContent";
import { useToast } from "@/hooks/use-toast";

interface ContactSectionProps {
  selectedService: ServiceCategory;
  onServiceChange: (service: ServiceCategory) => void;
}

/** Section 03: Enquiry form with validation and toast feedback. */
export function ContactSection({
  selectedService,
  onServiceChange,
}: ContactSectionProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDetails) {
      toast({
        variant: "destructive",
        title: "Missing required fields",
        description:
          "Please fill in your name, work email, and project details.",
      });
      return;
    }

    const messageLines = [
      "Hello SSI Technology Solutions,",
      "",
      `Name: ${trimmedName}`,
      `Work Email: ${trimmedEmail}`,
      `Service Interest: ${selectedService}`,
      `Project Details: ${trimmedDetails}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(messageLines)}`;
    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!popup) {
      window.location.assign(whatsappUrl);
    }

    toast({
      title: "Opening WhatsApp",
      description: `Your enquiry for ${selectedService} is ready to send to ${CONTACT_INFO.phone}.`,
    });

    setName("");
    setEmail("");
    setDetails("");
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#0B1426] py-20 md:py-24"
    >
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12 md:items-start">
        {/* Left intro */}
        <div className="space-y-4 md:col-span-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
            GET IN TOUCH
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Let&apos;s discuss your
            <br />
            project<span className="text-sky-300">.</span>
          </h2>
          <p className="max-w-sm pt-1 text-sm leading-relaxed text-slate-400">
            Tell us what you&apos;re working on. We&apos;ll review your enquiry
            and get back to you to discuss your needs.
          </p>

          <div className="space-y-4 pt-4">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="group flex items-center gap-3.5 text-sm text-slate-300 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121A2A] text-sky-300 transition-colors group-hover:border-sky-300/40">
                <Mail className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Email
                </span>
                <span className="font-medium text-white group-hover:text-sky-300">
                  {CONTACT_INFO.email}
                </span>
              </span>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="group flex items-center gap-3.5 text-sm text-slate-300 transition-colors hover:text-white"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121A2A] text-sky-300 transition-colors group-hover:border-sky-300/40">
                <Phone className="h-4 w-4" />
              </span>
              <span>
                <span className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Phone
                </span>
                <span className="font-medium text-white group-hover:text-sky-300">
                  {CONTACT_INFO.phone}
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Right enquiry form card */}
        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 rounded-xl border border-white/10 bg-[#121A2A]/95 p-6 shadow-2xl sm:p-8"
          >
            <p className="text-xs text-slate-400">
              Fields marked <span className="text-sky-300">*</span> are required.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-slate-200"
                >
                  Name <span className="text-sky-300">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/10 bg-[#080D17] px-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300/60 focus:outline-none focus:ring-1 focus:ring-sky-300/40"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-slate-200"
                >
                  Work email <span className="text-sky-300">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 w-full rounded-lg border border-white/10 bg-[#080D17] px-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300/60 focus:outline-none focus:ring-1 focus:ring-sky-300/40"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-service"
                className="block text-xs font-medium text-slate-200"
              >
                Service interest
              </label>
              <div className="relative">
                <select
                  id="contact-service"
                  value={selectedService}
                  onChange={(e) =>
                    onServiceChange(e.target.value as ServiceCategory)
                  }
                  className="h-10 w-full appearance-none rounded-lg border border-white/10 bg-[#080D17] px-3 pr-9 text-sm text-white focus:border-sky-300/60 focus:outline-none focus:ring-1 focus:ring-sky-300/40"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-details"
                className="block text-xs font-medium text-slate-200"
              >
                Project details <span className="text-sky-300">*</span>
              </label>
              <textarea
                id="contact-details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                className="w-full resize-y rounded-lg border border-white/10 bg-[#080D17] p-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-300/60 focus:outline-none focus:ring-1 focus:ring-sky-300/40"
              />
            </div>

            <p className="text-[11px] text-slate-400">
              Submitting opens WhatsApp with your enquiry details ready to send.
            </p>

            <div>
              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#0F489A] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-950/50 transition-colors hover:bg-[#1559BA] focus:outline-none focus:ring-2 focus:ring-sky-300/60"
              >
                <span>Send via WhatsApp</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
