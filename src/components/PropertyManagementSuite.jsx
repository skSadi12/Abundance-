import React from "react";
import { Users, BarChart3, Shield, ClipboardList } from "lucide-react";

export default function PropertyManagementSuite() {
  const features = [
    {
      title: "Tenant Management Portal",
      status: "In Development",
      description:
        "Comprehensive web-based platform for managing tenant relationships, lease agreements, and secure authentication",
      icon: Users,
      statusStyle: "bg-yellow-100 text-yellow-700",
    },
    {
      title: "Analytics Dashboard",
      status: "Planned",
      description:
        "Advanced insights into portfolio performance, occupancy rates, and revenue optimization across all markets",
      icon: BarChart3,
      statusStyle: "bg-green-100 text-green-700",
    },
    {
      title: "Secure CRM System",
      status: "Planned",
      description:
        "Role-based access control for property managers with encrypted data storage and communication tools",
      icon: Shield,
      statusStyle: "bg-green-100 text-green-700",
    },
    {
      title: "Property Operations",
      status: "Planned",
      description:
        "Maintenance scheduling, payment tracking, and automated workflows for efficient property management",
      icon: ClipboardList,
      statusStyle: "bg-green-100 text-green-700",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-14">
        <span className="inline-block mb-4 px-3 py-1 text-sm rounded-full bg-teal-100 text-teal-700">
          Platform Development
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Comprehensive Property Management Suite
        </h1>
        <p className="max-w-3xl mx-auto text-gray-600">
          Building a complete digital ecosystem for global property portfolio
          management, tenant relationships, and operational analytics.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex gap-4 p-6 rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
          >
            <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-teal-50">
              <item.icon className="h-6 w-6 text-teal-600" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${item.statusStyle}`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
