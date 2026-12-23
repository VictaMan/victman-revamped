import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Consent and data rights | Victaman",
  description:
    "How Victaman obtains consent for AI training data collection and how you can exercise rights under India’s DPDP Act, 2023.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Our Consent-First Commitment",
    body: [
      "At Victaman Services Private Limited, trustworthy AI depends on transparent, verifiable human consent. Every physical-world, egocentric/exocentric video, Indian-language speech, image, desk-workflow, and robotics dataset produced through Victaman follows a Consent-First Framework aligned with India's Digital Personal Data Protection Act, 2023 (\"DPDP Act\"), the EU/UK GDPR, and US state privacy laws (including CCPA/CPRA). We do not scrape unauthorized personal media from the public web, and we strictly prohibit covert or non-consensual data capture across our entire supply network.",
    ],
  },
  {
    heading: "2. How Contributor Consent Works",
    body: [
      "Before any capture begins, Victaman requires free, specific, informed, and unambiguous consent explained in a language the contributor understands—clearly setting out what will be recorded, why it is collected, and how it will be used. We never rely on vague or bundled consent, and contributors are always given an opportunity to ask questions or decline before recording starts. Consent is documented in writing, digitally, or through another auditable method and retained as required by law.",
      "Enhanced Operational Safeguards:",
      {
        items: [
          "Granular Separation: Consent for AI capture and commercial dataset licensing is collected separately from website browsing, partner registration, or marketing communications.",
          "Provenance Linkage: Each capture session is systematically linked through pseudonymized identifiers (participant_id and consent_record_id) to a timestamped, auditable consent record that travels with dataset provenance metadata.",
          "Supply Partner Verification: Where field workers are engaged through a Supply Partner agency, the agency is contractually required to collect and verify individual informed consent prior to hardware dispatch and shift start, subject to Victaman audit.",
          "Strict 18+ Participation: Data collection is restricted strictly to consenting adults aged 18 years or older, verified during onboarding.",
        ],
      },
    ],
  },
  {
    heading: "3. Scope of Consented AI Use",
    body: [
      "Project-specific consent notices cover the purpose of the collection (building, evaluating, and improving AI and robotics models), the exact modalities involved (such as egocentric/exocentric video, speech, images, screen recordings with mouse/keyboard logs, robotics demonstrations, and metadata), and sharing with Enterprise Buyers as part of agreed datasets. If the purpose or sharing scope changes materially, Victaman obtains fresh consent where required.",
      "Where explicit project consent is granted, Victaman and vetted Enterprise Clients are authorized to curate, annotate, redact, license, and use the consented data globally for training, fine-tuning, validating, and deploying artificial intelligence, machine learning, computer vision, speech, and embodied AI systems strictly within the boundaries of the signed Consent Notice and our Privacy Policy (https://www.victaman.com/privacy-policy).",
    ],
  },
  {
    heading: "4. Bystanders, Property Owners, and Desk-Work Safeguards",
    body: [
      "Where real-world capture may involve other people or private locations (homes, shops, workshops, or workplaces), Victaman applies setting-appropriate protections: obtaining property-owner permissions (capture_location_permission), selecting controlled framing, briefing contributors on when to pause or flag sensitive moments, and blurring or redacting faces, identifiers, and sensitive details in accordance with project protocols.",
      "Desk & Digital Capture Safeguards: For screen, form, and document workflows, Victaman requires the use of dedicated test accounts, synthetic or sample documents, or protocol-enforced redaction so that personal customer records or confidential third-party data are excluded from delivered datasets. For operational details on redaction and encrypted transfer, see our Data Security & Privacy overview at https://www.victaman.com/data-security-privacy (note: signed project contracts and consent notices control each engagement).",
    ],
  },
  {
    heading: "5. Summary of Your Data Rights",
    body: [
      {
        columns: ["Jurisdiction / Law", "Your Core Data Rights"],
        rows: [
          {
            label: "India — DPDP Act, 2023 (Data Principals)",
            lines: [
              "Access: Request a summary of personal data processed, processing activities, and entities with whom it has been shared.",
              "Correction & Updating: Correct inaccurate or misleading details and complete incomplete records.",
              "Erasure: Request deletion of personal data no longer required or following consent withdrawal.",
              "Withdraw Consent: Withdraw consent as easily as it was given.",
              "Grievance Redressal: Obtain timely resolution via our Grievance Officer.",
              "Nomination: Nominate another individual to exercise your rights in case of death or incapacity.",
              "(All subject to statutory conditions and exceptions under the DPDP Act and Rules.)",
            ],
          },
          {
            label: "EU / UK — GDPR (Data Subjects)",
            lines: [
              "Right of access, rectification, erasure (\"right to be forgotten\"), restriction of processing, data portability, objection to processing, withdrawal of consent, and right to lodge a complaint with a supervisory authority.",
            ],
          },
          {
            label: "California & US States — CCPA / CPRA",
            lines: [
              "Right to know/access personal information collected or disclosed, right to delete, right to correct inaccurate personal information, right to opt out of \"sale\" or \"sharing\", right to limit use of sensitive personal information, and right to non-discrimination for exercising privacy rights.",
            ],
          },
        ],
      },
    ],
  },
  {
    heading: "6. Withdrawing Consent: How It Works for AI Datasets",
    body: [
      "Withdrawing consent is designed to be as straightforward as giving it. Contact us with your project or contribution details; withdrawal stops future consent-based processing without affecting the lawfulness of prior processing or mandatory statutory record retention.",
      "Step-by-Step Impact of Consent Withdrawal:",
      {
        ordered: true,
        items: [
          "Immediate Halt on Future Use: Upon verifying your request, we immediately stop collecting new data from you and exclude your identifiable raw recordings from any future dataset compilations or licenses.",
          "Erasure of Identifiable Active Records: We permanently delete your identifiable raw media files and contributor profile data from our active systems, retaining only minimal KYC, tax, invoice, and payout records required by Indian financial and audit statutes.",
          "Downstream Licensee Suppression Notice: Where identifiable raw recordings were previously delivered to an Enterprise Client under a contract supporting suppression propagation, Victaman will transmit a formal deletion/suppression notice to the applicable licensee.",
          "Technical & Legal Boundaries: Consent withdrawal does not retroactively apply to: (a) irreversibly anonymized datasets from which you can no longer be reasonably identified; or (b) machine-learning model weights and parameters already trained prior to withdrawal, because individual training examples cannot be technically isolated or extracted from trained neural weights.",
        ],
      },
    ],
  },
  {
    heading: "7. How to Exercise Your Rights & Response Timelines",
    body: [
      "Submit requests via email with the subject line \"Data Rights Request\" (specifying Access, Correction, Erasure, Nomination, or Consent Withdrawal) along with sufficient details to locate your records—such as your full name, registered email/phone, relationship to Victaman (Website Visitor, Contributor, Supply Partner Worker, or Enterprise Contact), and any Contributor ID, project name, or capture dates. We verify identity before acting on requests to prevent unauthorized disclosure.",
      "Submission Channel & SLAs:",
      {
        items: [
          "Email: privacy@victaman.com (CC: info@victaman.com)",
          "Acknowledgment SLA: Within 72 hours of receipt.",
          "Resolution SLA: Within 30 days of identity verification (or any shorter statutory timeline prescribed under the DPDP Act, 2023 or applicable law).",
          "No Fee: Exercising your rights is free of charge, except where requests are manifestly unfounded or excessive as permitted by law.",
        ],
      },
    ],
  },
  {
    heading: "8. Grievance Redressal and Escalation",
    body: [
      "If you have any concern regarding how Victaman handles your consent or personal data, please contact us first so we can investigate and resolve the issue promptly. If you remain unsatisfied with our response, you have the right to escalate your grievance to the Data Protection Board of India under the DPDP Act, 2023 or, if residing outside India, to your local data protection supervisory authority.",
      "Designated Grievance Officer:",
      {
        items: [
          `Grievance Officer: ${site.grievanceOfficer}`,
          "Entity: Victaman Services Private Limited",
          "Email: privacy@victaman.com / info@victaman.com",
          `Registered Office: ${site.registeredOffice}`,
        ],
      },
    ],
  },
];

export default function ConsentDataRightsPage() {
  return (
    <LegalPage
      eyebrow="DPDP Act"
      h1="Consent & Data Rights"
      lead="How contributors consent to capture, what that consent covers, and how to exercise rights under India’s DPDP Act."
      effectiveDate="December 23, 2026"
      sections={sections}
    />
  );
}
