import type { Metadata } from "next";
import { LegalPage, type LegalSection } from "@/components/core/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | Victaman",
  description:
    "Terms governing use of the Victaman website and general information about our AI data-collection services.",
};

const sections: LegalSection[] = [
  {
    heading: "1. Acceptance of Terms, Eligibility, and Contract Precedence",
    body: [
      "These Terms of Use (\"Terms\") govern your access to and use of https://www.victaman.com/ (the \"Website\") operated by Victaman Services Private Limited (\"Victaman\", \"we\", \"us\", or \"our\"), based in Bengaluru, India. By accessing or using the Website, you agree to these Terms; if you do not agree, do not use the Website.",
      "Eligibility & Authority: You confirm that you are at least 18 years of age, possess full legal capacity to enter into binding agreements, and—where acting for a company or institution—are duly authorized to bind that organization.",
      "Separate commercial projects with Enterprise Buyers, Supply Partners, or individual Contributors are governed by executed written agreements (such as a Master Services Agreement, Work Order, Dataset License Agreement, Supply Partner Agreement, or Contributor Consent Agreement). In the event of any conflict between these Terms and an executed written contract, the executed written contract takes precedence.",
    ],
  },
  {
    heading: "2. Scope of Website Information and Inquiries",
    body: [
      "Information displayed on the Website describes Victaman's custom real-world AI data collection capabilities (including egocentric/exocentric video, Indian-language speech, images, desk/screen workflows, and robotics demonstrations) for general informational purposes only. It does not constitute a binding offer, quotation, or commitment to deliver specific datasets or allocate work. Capabilities, formats, locations, and processes may evolve without prior notice.",
      "When submitting an inquiry form, pilot request, or email, you warrant that the information provided is accurate and authorized. Submitting an inquiry or registering as a prospective collection partner does not create a contract, guarantee project invitations, or obligate Victaman to respond or pay compensation.",
    ],
  },
  {
    heading: "3. Portal Accounts and Verification",
    body: [
      "Where Victaman provides access to a Buyer, Supply Partner, or Contributor dashboard or portal, you must provide truthful KYC/KYB details, safeguard your login credentials, promptly report any unauthorized access to info@victaman.com, and remain responsible for all actions taken under your account. Victaman may reject, suspend, or revoke access if verification fails or security is compromised.",
    ],
  },
  {
    heading: "4. Specific Terms for Contributors and Supply Partners",
    body: [
      "Registering in Victaman's collection partner network does not guarantee work, project assignment, or earnings; project-specific briefs, consent forms, and payout rates apply per engagement.",
      {
        items: [
          "**Lawful and Consensual Capture:** All data collection must strictly follow project SOPs, applicable local laws, and Victaman's Consent & Data Rights policy (https://www.victaman.com/consent-data-rights). Covert recording, trespass onto private property without owner permission, capturing restricted/sensitive locations (such as restrooms, medical rooms, or secure zones), or recording individuals without required authorization is strictly prohibited.",
          "**Supply Partner Verification Duties:** Collection agencies deploying field workers must obtain and retain verifiable, DPDP-compliant informed consent from every worker before task commencement and furnish audit proof to Victaman upon request.",
          "**Hardware Facilitation & Device Custody:** Any smartphones, stereo camera rigs, mounts, chargers, or accessories provided or facilitated by Victaman or its clients (\"Equipment\") remain the property of Victaman or the designated owner unless transferred in writing. Recipients must maintain accurate serialized custody logs, follow check-in/check-out protocols, use Equipment solely for authorized projects, and return it in working condition. Loss, theft, unauthorized tampering, or negligent damage is subject to liability and recovery terms in the applicable Work Order.",
          "**Quality Assurance & Settlements:** Submitted captures undergo automated and manual QA validation. Payouts and monthly settlements apply exclusively to QA-accepted effective volumes. Victaman may reject submissions, withhold payment, or terminate participation for fabricated, synthetic, duplicated, low-integrity, or non-compliant captures.",
        ],
      },
    ],
  },
  {
    heading: "5. Specific Terms for Enterprise Clients and Sample Access",
    body: [
      "Authorized Scope: Any pilot clips, sample previews, manifests, or licensed datasets provided by Victaman may be used strictly within the evaluation or license scope defined in writing.",
      "No Re-Identification: Clients shall not attempt to re-identify any individual in a de-identified or anonymized dataset, nor combine Victaman datasets with external data to uncover individual identities.",
      "Prohibited AI Uses: Unless expressly licensed and lawful, Clients must not use Victaman datasets to build unlawful surveillance tools, non-consensual biometric profiling systems, or applications violating human rights or applicable data protection laws.",
    ],
  },
  {
    heading: "6. Intellectual Property Rights",
    body: [
      "All Website design, copy, branding, graphics, layouts, trademarks, and proprietary content are owned by Victaman or its licensors and protected under Indian and international intellectual property laws. You may not copy, modify, frame, or redistribute Website content without prior written permission.",
      "Platform & Dataset IP Boundaries: Victaman retains all rights in its proprietary taxonomy, QA pipelines, software tools, and portal interfaces. Intellectual property and licensing rights in contributed recordings and delivered AI datasets are governed strictly by the applicable Contributor Release, Supply Partner Agreement, and Enterprise Dataset License Agreement. Any voluntary feedback or feature suggestions submitted to Victaman may be used freely without compensation or restriction.",
    ],
  },
  {
    heading: "7. Acceptable Use and Prohibited Conduct",
    body: [
      "You may use the Website only for lawful browsing, legitimate business inquiries, and authorized partner applications. You must not attempt unauthorized access, disrupt site availability, scrape content at scale without permission, violate laws or third-party rights, harass others, upload malware or spam, or misrepresent your identity or affiliation.",
      "You additionally must not reverse engineer, decompile, or extract source code from Victaman portals, upload pipelines, or capture applications, nor falsify contributor consent records, location permissions, or business registration credentials.",
    ],
  },
  {
    heading: "8. Confidentiality",
    body: [
      "Non-public pricing, project briefs, pilot samples, data taxonomies, QA protocols, and commercial proposals shared by Victaman through the Website, portals, or correspondence constitute Confidential Information. Recipients must safeguard such information and use it solely to evaluate or perform an authorized business engagement with Victaman.",
    ],
  },
  {
    heading: "9. Third-Party Links",
    body: [
      "The Website may link to external third-party websites or cloud services. Victaman does not control and assumes no responsibility for their content, availability, or privacy practices; accessing external links is at your own risk.",
    ],
  },
  {
    heading: "10. Disclaimers",
    body: [
      "The Website and its general content are provided on an \"AS IS\" and \"AS AVAILABLE\" basis. To the fullest extent permitted by law, Victaman disclaims all express or implied warranties, including merchantability, fitness for a particular purpose, non-infringement, and uninterrupted or error-free operation.",
    ],
  },
  {
    heading: "11. Limitation of Liability",
    body: [
      "To the maximum extent permitted by law, Victaman and its directors, officers, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for loss of profits, revenue, data, goodwill, or business opportunities arising from Website use or reliance on Website content. Nothing in these Terms excludes or limits liability that cannot lawfully be excluded under Indian law.",
      "Aggregate Cap: Except as expressly agreed otherwise in an executed MSA, Work Order, or Dataset License Agreement, Victaman's total aggregate liability for any claim arising out of or relating to your use of the Website shall not exceed INR 10,000 (Indian Rupees Ten Thousand).",
    ],
  },
  {
    heading: "12. Indemnification",
    body: [
      "You agree to defend, indemnify, and hold harmless Victaman, its directors, officers, employees, and affiliates against any claims, damages, regulatory penalties, or legal expenses arising from: (a) your violation of these Terms; (b) unlawful or non-consensual data capture or misuse of licensed datasets; (c) infringement of any third party's privacy, publicity, property, or intellectual property rights; or (d) loss, theft, or unauthorized use of Victaman-facilitated Equipment.",
    ],
  },
  {
    heading: "13. Suspension, Termination, and Survival",
    body: [
      "Victaman may suspend or block access if we reasonably believe these Terms have been breached.",
      "Immediate termination may also occur for fraud, data security threats, or breaches of contributor consent integrity. Provisions governing Intellectual Property, Confidentiality, Disclaimers, Limitation of Liability, Indemnification, and Governing Law survive termination.",
    ],
  },
  {
    heading: "14. Governing Law and Jurisdiction",
    body: [
      "These Terms are governed by the laws of India, without regard to conflict-of-law rules. Subject to any mandatory statutory rights, the competent courts in Bengaluru, Karnataka, India shall have exclusive jurisdiction over all disputes arising from these Terms or use of the Website.",
    ],
  },
  {
    heading: "15. Updates and Contact Information",
    body: [
      "Victaman may revise these Terms periodically by updating the Effective Date on this page; continued use of the Website constitutes acceptance of the revised Terms.",
      "For legal notices or questions regarding these Terms, contact Victaman Services Private Limited at info@victaman.com or write to our office at 2nd Floor, Regent Insignia, Obeya Tulip, Mahakavi Vemana Rd, KHB Block, 4th Block, Koramangala, Bengaluru 560095.",
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      h1="Terms of Use"
      lead="Rules for using the Victaman website. Project work with buyers and partners is covered by separate agreements."
      effectiveDate="December 23, 2026"
      sections={sections}
    />
  );
}
