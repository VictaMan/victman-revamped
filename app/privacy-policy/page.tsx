import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Victaman",
  description:
    "How Victaman Services Pvt. Ltd. collects, uses and protects personal data under India’s DPDP Act, 2023.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Introduction, Scope, and Legal Roles",
    body: [
      "Victaman Services Private Limited (\"Victaman\", \"we\", \"us\", or \"our\"), based in Bengaluru, India, operates https://www.victaman.com/ and conducts custom, consented real-world AI training data collection across India—spanning egocentric and exocentric video, Indian-language speech, images, desk and screen workflows, and robotics demonstrations—for AI and robotics organizations.",
      "This Privacy Policy governs personal data processed in connection with our website, inquiry and partner registration portals, hardware-facilitated capture operations, quality assurance workflows, and enterprise dataset delivery (collectively, the \"Services\"). It applies to Website Visitors, individual Contributors, Supply Partners (collection agencies and staffing partners), and Enterprise Clients (buyers and business contacts).",
      "Under India's Digital Personal Data Protection Act, 2023 (\"DPDP Act\"), Victaman acts as a Data Fiduciary (and as a Data Controller under international frameworks such as the EU/UK GDPR) when determining the purposes and means of processing personal data. Where we collect or process personal data strictly under an Enterprise Client's documented instructions pursuant to a Data Processing Addendum, we act as a Data Processor.",
    ],
  },
  {
    heading: "2. Categories of Personal Data We Collect",
    body: [
      "We collect only data proportionate to the relevant purpose across our user groups:",
      {
        items: [
          "**Website Visitors:** Technical and browsing data including IP address, browser and device type, operating system, pages viewed, referral URLs, and approximate IP-derived location. We also log essential security telemetry and optional analytics preferences as described in Section 11.",
          "**Enterprise Buyers and Business Enquirers:** Contact and project scoping information submitted via forms or email, including name, company, job title, business email, phone number, and dataset specifications.",
          "**Collection Partners and Contributors:** Identity, contact, and payout banking details, alongside contributed recordings and project metadata. Specifically, this includes: (a) KYC/KYB onboarding documentation (government ID, date of birth for 18+ age verification, tax/GST and business registration records, signed agreements, and verifiable consent records); (b) serialized hardware custody and operational logs (assigned smartphones, stereo cameras, mounts, daily check-in/check-out records, QA scores, and task verification timestamps); and (c) consented AI capture modalities—including egocentric/exocentric video, audio/speech, images, screen recordings with mouse/keyboard event logs, handwriting/document samples, robotics demonstrations, and non-personal sensor/IMU telemetry.",
        ],
      },
    ],
  },
  {
    heading: "3. How We Use Personal Data and Lawful Bases",
    body: [
      "We use personal data to operate and improve our website, respond to buyer and partner inquiries, onboard and communicate with collection partners, execute consented data-collection projects, perform quality assurance and redaction, process payouts, deliver agreed datasets to Enterprise Clients, fulfill legal and contractual obligations, and protect system security.",
      "We additionally process operational data to verify contributor eligibility (18+), track serialized field equipment custody, audit verified QA data volumes for monthly settlements, prevent fraudulent or duplicate submissions, and maintain tamper-evident consent provenance records.",
      "Lawful Bases: Under the DPDP Act, 2023, we rely on explicit, informed consent—particularly before capturing any contributor media—and statutorily permitted legitimate uses (such as voluntary service requests, statutory compliance, and applicable engagement contexts). Where international laws (such as GDPR) apply, our lawful bases additionally include performance of a contract, compliance with legal obligations, and legitimate business interests that do not override individual rights.",
    ],
  },
  {
    heading: "4. Privacy-by-Design, Redaction, and Desk-Work Safeguards",
    body: [
      "The following technical and organizational measures apply across all capture workflows:",
      {
        items: [
          "**Separation of Identity and Training Data:** Contributor KYC, tax, and payout records are segregated from AI training datasets and linked solely via pseudonymized internal identifiers (such as participant_id and consent_record_id).",
          "**Bystander & Property-Owner Protections:** Field capture protocols require appropriate location permissions (capture_location_permission) for homes, shops, workshops, and workplaces. Where project specifications or privacy rules require it, our QA pipeline applies automated and human-in-the-loop blurring or redaction of incidental bystander faces, license plates, identity documents, and sensitive screens.",
          "**Desk & Screen Workflow Safeguards:** For computer, form, and document capture tasks, Victaman mandates the use of dedicated test accounts, synthetic or sample documents, or protocol-level redaction so that real third-party customer or confidential personal data is not captured.",
          "**Prohibition on Re-Identification:** Enterprise Clients receiving de-identified or anonymized datasets are contractually barred from attempting to re-identify any individual.",
        ],
      },
    ],
  },
  {
    heading: "5. How We Share Personal Data",
    body: [
      "We share personal data only within defined safeguards: with Enterprise Buyers strictly in accordance with project briefs, consent notices, and dataset agreements; with contracted service providers (cloud hosting, encrypted storage, communications, QA tooling, payments) bound by confidentiality and data-processing obligations; and with courts or regulators where legally required or to defend legal claims.",
      "Clarified Commercial & Operational Disclosures: Victaman never sells website visitor or business contact information to data brokers or advertising networks. Consented AI training datasets are licensed and delivered exclusively to vetted Enterprise Clients within the scope of explicit contributor consent and binding data protection agreements. Where a Contributor works through an authorized Supply Partner agency, shift status, QA acceptance, and settlement metadata may be shared with that agency to coordinate operations and payouts. Data may also be transferred in connection with a corporate merger, acquisition, or asset sale subject to equivalent privacy protections.",
    ],
  },
  {
    heading: "6. Cross-Border Data Transfers",
    body: [
      "Victaman operates from India and delivers consented datasets to global AI and robotics teams (including in the United States, the European Union, the United Kingdom, and APAC). International transfers of personal data and consented datasets comply with all applicable laws, including any central government transfer restrictions notified under the DPDP Act, 2023, encrypted transfer protocols, and appropriate contractual safeguards such as EU Standard Contractual Clauses (SCCs) where applicable.",
    ],
  },
  {
    heading: "7. Data Retention",
    body: [
      "We retain personal data only as long as necessary to fulfill its documented purpose and legal obligations, deleting or anonymizing it thereafter where reasonably practicable.",
      "**Category-Specific Retention Schedule:**",
      {
        items: [
          "**Website & Business Inquiries:** Retained for up to 24 months after the last meaningful interaction unless an ongoing business relationship is established.",
          "**KYC/KYB, Financial, Tax & Device Custody Records:** Retained for the duration of the engagement and for statutory audit/tax periods under Indian law (typically 7 to 8 years).",
          "**Consented AI Datasets & Provenance Records:** Retained in accordance with project-specific retention terms (retention_until metadata), active enterprise license obligations, and de-identification status. Rules governing consent withdrawal are detailed in our Consent & Data Rights policy (https://www.victaman.com/consent-data-rights).",
        ],
      },
    ],
  },
  {
    heading: "8. Data Storage and Security",
    body: [
      "We implement administrative, technical, and physical safeguards appropriate to the sensitivity of the data, restricting access strictly to authorized personnel on a need-to-know basis, and maintaining incident response readiness while recognizing that no system is completely immune to risk.",
      "Specific controls aligned with Section 43A of India's Information Technology Act, 2000 and industry best practices include TLS encryption in transit, encryption at rest, role-based access control (RBAC), encrypted batch transfers to buyer or Victaman cloud buckets, serialized hardware access tracking, and audit logging.",
    ],
  },
  {
    heading: "9. Children's Privacy (18+ Strict Policy)",
    body: [
      "Our website, collection partner programs, and Services are strictly limited to individuals aged 18 years or older. We do not knowingly collect personal data or capture media from minors. If we discover that data from an individual under 18 has been collected without valid legal authorization, we will immediately quarantine and permanently delete it.",
    ],
  },
  {
    heading: "10. Your Privacy Rights",
    body: [
      "Depending on your jurisdiction—including India (DPDP Act, 2023), the EU/UK (GDPR), and California/US states (CCPA/CPRA)—you have rights to access, correct, update, or erase your personal data, withdraw consent, nominate a representative (under Indian law), and seek grievance redressal. Detailed procedures, timelines, and dataset withdrawal boundaries are published at https://www.victaman.com/consent-data-rights.",
    ],
  },
  {
    heading: "11. Cookies and Analytics",
    body: [
      "We use strictly necessary cookies to support core website navigation, form security, and session integrity, as well as optional analytics cookies to measure site performance. You can control or disable non-essential cookies via your browser settings or our website cookie banner preferences.",
    ],
  },
  {
    heading: "12. Grievance Officer and Contact Details",
    body: [
      "Pursuant to the DPDP Act, 2023 and the Information Technology Act, 2000, please direct privacy inquiries, rights requests, or grievances to:",
      {
        items: [
          "**Legal Entity:** Victaman Services Private Limited",
          `**Grievance Officer:** ${site.grievanceOfficer}`,
          "**Privacy Email:** privacy@victaman.com (CC: info@victaman.com)",
          `**Registered Office:** ${site.registeredOffice}`,
        ],
      },
    ],
  },
  {
    heading: "13. Changes to This Privacy Policy",
    body: [
      "We may update this Privacy Policy periodically to reflect operational, technical, or legal developments. The \"Effective Date\" above reflects the latest revision, and material changes will be highlighted on our website or communicated directly where required by law.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      h1="Privacy Policy"
      lead="How we collect, use and protect personal data when you visit our site, enquire as a buyer, or contribute as a collection partner."
      effectiveDate="December 23, 2026"
      sections={sections}
    />
  );
}
