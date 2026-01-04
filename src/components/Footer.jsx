import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-md bg-teal-600 flex items-center justify-center text-white font-bold">
                A
              </div>
              <span className="font-semibold text-gray-900">
                Abundance Real Estate
              </span>
            </div>
            <p className="text-sm text-gray-600 max-w-sm">
              Creating abundance through strategic real estate investments.
              Professional portfolio management with innovative tenant
              management and analytics tools.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              © 2025 Abundance Real Estate. All rights reserved.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-teal-600 cursor-pointer">Tenant Management</li>
              <li className="hover:text-teal-600 cursor-pointer">Property Oversight</li>
              <li className="hover:text-teal-600 cursor-pointer">Investment Planning</li>
              <li className="hover:text-teal-600 cursor-pointer">Maintenance Services</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-teal-600 cursor-pointer">About Us</li>
              <li className="hover:text-teal-600 cursor-pointer">Portfolio</li>
              <li className="hover:text-teal-600 cursor-pointer">CRM Platform</li>
              <li className="hover:text-teal-600 cursor-pointer">Contact</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 text-center md:text-left">
            Creating abundance through strategic real estate
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span className="hover:text-teal-600 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-teal-600 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
