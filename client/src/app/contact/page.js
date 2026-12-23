import { Phone, MapPin } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionEnquiryForm from "@/components/Contact/AdmissionEnquiryForm";

// Move to a shared config/constants file if reused elsewhere (footer, faculty page, etc.)
const phoneContacts = [
  {
    label: "Fate Sir",
    number: "+91 92707 09696",
    role: "Faculty — Business Law",
  },
  {
    label: "Kshitij Shitole",
    number: "+91 90691 69696",
    role: "Admin — Non-Teaching Staff",
  },
];

export const metadata = {
  title: "Contact Us | Shri Shivajirao Nagawade Law College",
  description:
    "Get in touch with SSNLC — email, phone, and campus location at Balaji Nagar, Mandavgaon Road, Shrigonda, Ahilyanagar, Maharashtra.",
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: "Shri Shivajirao Nagawade Law College",
    url: "https://ssnlc.in",
    email: "hello@ssnlc.in",
    telephone: "+91 92707 09696",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Balaji Nagar, Mandavgaon Road, MH SH 55",
      addressLocality: "Shrigonda",
      addressRegion: "Maharashtra",
      postalCode: "413701",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "17:00",
      },
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.61739,
      longitude: 74.70476,
    },
  };

  return (
    <div className="min-h-screen">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHeader title="Contact Us">
        Call, visit or send an admission enquiry. Office hours: Monday to Saturday, 10:00 AM to 5:00 PM. Closed on Sundays and public holidays.
      </PageHeader>

      <div className="shell section grid gap-8 lg:grid-cols-2">
        <div className="order-2 min-w-0 lg:order-1">
          <AdmissionEnquiryForm />
        </div>

        <div className="order-1 flex min-w-0 flex-col gap-4 lg:order-2">
          {phoneContacts.map((contact) => (
            <a key={contact.number} href={`tel:${contact.number.replace(/\s+/g, "")}`} className="card card-link flex items-center gap-4 p-4">
              <Phone className="h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-bold">{contact.label}</span>
                <span className="block text-sm text-slate-600">{contact.role}</span>
              </span>
              <span className="ml-auto whitespace-nowrap text-sm font-semibold tabular-nums">{contact.number}</span>
            </a>
          ))}

          <a href="https://www.google.com/maps?q=18.61739,74.70476" target="_blank" rel="noopener noreferrer" className="card card-link flex items-start gap-4 p-4">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span className="min-w-0">
              <span className="block font-bold">Visit us (opens Google Maps)</span>
              <address className="text-sm not-italic leading-6 text-slate-600">
                Balaji Nagar, Mandavgaon Road, MH SH 55, Shrigonda, Ahilyanagar, Maharashtra 413701
              </address>
            </span>
          </a>

          <div className="card h-80 overflow-hidden bg-slate-100 lg:h-[28rem]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2924.3960710016295!2d74.70476099999999!3d18.61739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDM3JzAyLjYiTiA3NMKwNDInMTcuMSJF!5e1!3m2!1sen!2sin!4v1750003835201!5m2!1sen!2sin"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="SSNLC location map"
              style={{ border: 0 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
