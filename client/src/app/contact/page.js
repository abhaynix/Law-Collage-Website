import { Phone, MapPin, Mail, Clock, ExternalLink } from "lucide-react";
import AdmissionEnquiryForm from "@/components/Contact/AdmissionEnquiryForm";

const PHONE_CONTACTS = [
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
  {
    label: "College Office",
    number: "+91 94044 49696",
    role: "General & Admissions",
  },
];

export const metadata = {
  title: "Contact Us | Shri Shivajirao Nagawade Law College",
  description:
    "Get in touch with SSNLC — email, phone, office hours, and campus location at Balaji Nagar, Mandavgaon Road, Shrigonda, Ahilyanagar, Maharashtra.",
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: "Shri Shivajirao Nagawade Law College",
    url: "https://ssnlc.in",
    email: "snlawcollegeshrigonda@gmail.com",
    telephone: "+91 94044 49696",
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
    hasMap:
      "https://www.google.com/maps/place/SHRI.+SHIVAJIRAO+NAGAWADE+LAW+COLLEGE/@18.617426,74.7046267,21z/data=!4m12!1m5!3m4!2zMTjCsDM3JzAyLjYiTiA3NMKwNDInMTcuMSJF!8m2!3d18.61739!4d74.70476!3m5!1s0x3bc3430013fb6133:0x1e3583b91f87ce95!8m2!3d18.6173688!4d74.7047615!16s%2Fg%2F11xf3knvhs?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 18.6173688,
      longitude: 74.7047615,
    },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Institutional Header */}
      <header className="bg-navy-950 text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-navy-900">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold font-serif tracking-tight">
            Contact Us
          </h1>
          <p className="mt-2.5 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Reach out to the admissions and administrative office for programme guidance, document verification, or campus visits.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Enquiry Form */}
          <div className="lg:col-span-7 min-w-0">
            <AdmissionEnquiryForm />
          </div>

          {/* Right Column: Direct Contact Directory & Hours */}
          <div className="lg:col-span-5 space-y-5 min-w-0">
            {/* Phone Contacts */}
            <section
              aria-labelledby="phone-contacts-heading"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
                <Phone className="w-4 h-4 text-navy-800 shrink-0" aria-hidden="true" />
                <h2 id="phone-contacts-heading" className="text-base font-bold text-navy-950">
                  Phone Contacts
                </h2>
              </div>

              <ul className="divide-y divide-slate-100">
                {PHONE_CONTACTS.map((contact) => (
                  <li key={contact.number} className="py-3 first:pt-0 last:pb-0">
                    <a
                      href={`tel:${contact.number.replace(/\s+/g, "")}`}
                      className="t-focus group flex items-center justify-between gap-3 rounded-lg py-1 -mx-2 px-2 hover:bg-slate-50 transition-colors duration-fast ease-ui-out"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy-950 group-hover:text-navy-800">
                          {contact.label}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 break-words">
                          {contact.role}
                        </p>
                      </div>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-navy-800 shrink-0 tabular-nums">
                        {contact.number}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Email & Office Hours */}
            <section
              aria-labelledby="office-info-heading"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <h2 id="office-info-heading" className="text-base font-bold text-navy-950 pb-3 border-b border-slate-100">
                Email &amp; Office Hours
              </h2>

              <div className="flex items-start gap-3 min-w-0">
                <Mail className="w-4 h-4 text-navy-800 mt-1 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
                    Official Email
                  </p>
                  <a
                    href="mailto:snlawcollegeshrigonda@gmail.com"
                    className="t-focus text-sm font-medium text-navy-900 hover:text-navy-700 underline underline-offset-2 break-all"
                  >
                    snlawcollegeshrigonda@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-navy-800 mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
                    Office Hours
                  </p>
                  <p className="text-sm font-medium text-navy-950">
                    Monday – Saturday, 10:00 AM – 5:00 PM
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Closed on Sundays and Public Holidays
                  </p>
                </div>
              </div>
            </section>

            {/* Campus Address */}
            <section
              aria-labelledby="campus-address-heading"
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-brass-700 shrink-0" aria-hidden="true" />
                <h2 id="campus-address-heading" className="text-base font-bold text-navy-950">
                  Campus Address
                </h2>
              </div>
              <address className="not-italic text-sm text-slate-700 leading-relaxed">
                Shri Shivajirao Nagawade Law College<br />
                Balaji Nagar, Mandavgaon Road, MH SH 55<br />
                Shrigonda, Ahilyanagar, Maharashtra 413701
              </address>
              <a
                href="https://www.google.com/maps/place/SHRI.+SHIVAJIRAO+NAGAWADE+LAW+COLLEGE/@18.617426,74.7046267,21z/data=!4m12!1m5!3m4!2zMTjCsDM3JzAyLjYiTiA3NMKwNDInMTcuMSJF!8m2!3d18.61739!4d74.70476!3m5!1s0x3bc3430013fb6133:0x1e3583b91f87ce95!8m2!3d18.6173688!4d74.7047615!16s%2Fg%2F11xf3knvhs?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="t-press t-focus mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950 border border-slate-300 bg-slate-50 hover:bg-slate-100 px-3.5 py-2 rounded-lg"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </section>
          </div>
        </div>

        {/* Full-Width Campus Map */}
        <section
          aria-labelledby="map-heading"
          className="mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-navy-800 shrink-0" aria-hidden="true" />
              <h2 id="map-heading" className="text-sm font-bold text-navy-950">
                Campus Location Map
              </h2>
            </div>
            <span className="text-xs text-slate-500">Shrigonda, Ahilyanagar</span>
          </div>
          <div className="relative h-[320px] sm:h-[380px] w-full bg-slate-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2924.3960710016295!2d74.70476099999999!3d18.61739!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTjCsDM3JzAyLjYiTiA3NMKwNDInMTcuMSJF!5e1!3m2!1sen!2sin!4v1750003835201!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="SSNLC Location Map - Shri Shivajirao Nagawade Law College, Shrigonda"
              style={{ border: 0 }}
            />
          </div>
        </section>
      </div>
    </div>
  );
}
