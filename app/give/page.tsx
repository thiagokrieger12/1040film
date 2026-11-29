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
    description: "Canadian donors can give via Interac e-Transfer.",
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
      <section className="give-hero">
        <h1>Help stories reach the unreached</h1>
        <p>
          Your gift funds strategic films that open doors to gospel conversations
          in hard-to-reach places.
        </p>
      </section>

      {/* Content */}
      <section className="give-content">
        <div className="give-inner">
          {/* Project Selector */}
          <label htmlFor="project-select">Select a project to support</label>
          <select
            id="project-select"
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>

          {/* Payment Methods */}
          <h2
            style={{
              fontFamily: "var(--font-inter)",
              fontWeight: 600,
              fontSize: 22,
              color: "var(--color-text)",
              marginBottom: 20,
            }}
          >
            Payment Options
          </h2>

          {paymentMethods.map((method) => (
            <div key={method.title} className="payment-card">
              <h3>{method.title}</h3>
              <p>{method.description}</p>
              {method.action && (
                <Button
                  href={method.action.href}
                  external={method.action.external}
                  variant="primary"
                >
                  {method.action.label}
                </Button>
              )}
            </div>
          ))}

          {/* Give Now CTA */}
          <div style={{ marginTop: 40, textAlign: "center" }}>
            <Button
              href="https://thegc.org"
              external
              variant="primary"
              className="text-lg"
              // larger padding
            >
              Give Now
            </Button>
          </div>

          {/* Monthly note */}
          <div className="monthly-note">
            <p>
              Monthly supporters gain access to our{" "}
              <strong>Transparency Portal</strong>, where you can track the
              impact of your giving with real-time project updates, financial
              reports, and stories from the field.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
