"use client";

import { useState } from "react";
import Button from "@/components/Button";

const projects = [
  {
    id: "india-soccer",
    label: "India Soccer Film Evangelism Campaign (In Development)",
  },
  {
    id: "tetelestai-libras",
    label: "Tetelestai in Brazilian Sign Language (In Development)",
  },
];

const paymentMethods = [
  {
    title: "Credit Card",
    description: "Make a secure online donation via credit card.",
    action: {
      label: "Donate via Credit Card",
      href: "https://thegc.org",
      external: true,
    },
  },
  {
    title: "Pre-Authorized Debit (PAD)",
    description:
      "Available for Canadian donors. Set up a recurring or one-time pre-authorized debit. Project #1877.",
    action: {
      label: "Set Up PAD",
      href: "https://thegc.org/ca/preauthdebit",
      external: true,
    },
  },
  {
    title: "Cheque",
    description:
      'Mail a cheque to: The Great Commission Foundation, PO Box 14006, Abbotsford BC V2T 0B4. Please write "Project #1877" on the memo line.',
    action: null,
  },
  {
    title: "Interac e-Transfer",
    description:
      "Canadian donors can give via Interac e-Transfer.",
    action: {
      label: "Give via Interac",
      href: "https://thegc.org/ca/projects/1040-film-hub#interac",
      external: true,
    },
  },
];

export default function GivePage() {
  const [selectedProject, setSelectedProject] = useState(projects[0].id);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-navy to-navy-light py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Help stories reach the unreached
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Your gift funds strategic films that open doors to gospel
            conversations in hard-to-reach places.
          </p>
        </div>
      </section>

      {/* Project Selector + Payment Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          {/* Project Selector */}
          <div className="mb-12">
            <label
              htmlFor="project-select"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Select a project to support
            </label>
            <select
              id="project-select"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-dark-text bg-white focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Methods */}
          <h2 className="text-xl font-bold text-dark-text mb-6">
            Payment Options
          </h2>
          <div className="space-y-6">
            {paymentMethods.map((method) => (
              <div
                key={method.title}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-dark-text mb-2">
                  {method.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {method.description}
                </p>
                {method.action && (
                  <Button
                    href={method.action.href}
                    external={method.action.external}
                    variant="solid"
                    className="text-sm"
                  >
                    {method.action.label}
                  </Button>
                )}
              </div>
            ))}
          </div>

          {/* Give Now CTA */}
          <div className="mt-12 text-center">
            <Button href="https://thegc.org" external variant="solid" className="text-lg px-10 py-4">
              Give Now
            </Button>
          </div>

          {/* Monthly note */}
          <div className="mt-10 bg-gray-50 rounded-xl p-6 text-center">
            <p className="text-gray-600 text-sm leading-relaxed">
              Monthly supporters gain access to our{" "}
              <span className="font-semibold text-dark-text">
                Transparency Portal
              </span>
              , where you can track the impact of your giving with real-time
              project updates, financial reports, and stories from the field.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
