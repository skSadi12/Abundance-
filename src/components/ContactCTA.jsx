import React from "react";
import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      {/* Top badge */}
      <span className="inline-block mb-4 px-3 py-1 text-sm rounded-full bg-teal-100 text-teal-700">
        Get In Touch
      </span>

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Let's Create Abundance Together
      </h2>

      <p className="max-w-2xl mx-auto text-gray-600 mb-14">
        Ready to explore premium property investment opportunities or learn about
        our comprehensive management services? We're here to help you succeed.
      </p>

      {/* Contact Info */}
      <div className="mb-14">
        <h3 className="text-lg font-semibold text-gray-900 mb-8">
          Contact Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center gap-3">
            <Phone className="h-6 w-6 text-teal-600" />
            <h4 className="font-medium text-gray-900">Phone</h4>
            <p className="text-gray-600 text-sm">+447940749851</p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <MapPin className="h-6 w-6 text-teal-600" />
            <h4 className="font-medium text-gray-900">Headquarters</h4>
            <p className="text-gray-600 text-sm">
              Abu Dhabi, United Arab Emirates
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <Clock className="h-6 w-6 text-teal-600" />
            <h4 className="font-medium text-gray-900">Business Hours</h4>
            <p className="text-gray-600 text-sm">GMT Sunday to Thursday</p>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <div className="mb-14">
        <a
          href="#"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 text-white font-medium shadow hover:bg-green-600 transition"
        >
          <MessageCircle className="h-5 w-5" />
          Contact us on WhatsApp
        </a>
      </div>

      {/* Global Presence */}
      <div>
        <h4 className="text-sm font-semibold text-gray-900 mb-4">
          Global Presence
        </h4>
        <div className="flex flex-wrap justify-center gap-4 text-sm">
          <span className="text-teal-600">London</span>
          <span className="text-teal-600">Dubai</span>
          <span className="text-teal-600">Abu Dhabi</span>
          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
            Bali (Planned)
          </span>
        </div>
      </div>
    </section>
  );
}
