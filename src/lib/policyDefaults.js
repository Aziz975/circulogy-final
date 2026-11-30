// Standard text for the policy pages. Shown until an admin edits a page in Admin > Policies.
// Formatting: ## heading, ### small heading, - list, **bold**, [link](url).

const COMPANY = "Circulogy";
const EMAIL = "info@circulogy.com";
const ADDRESS = "307, Tower B, ATS Bouquet, Sector 132, Noida, Uttar Pradesh 201304, India";
const UPDATED = "2026-11-12";

export const POLICY_ORDER = ["privacy", "terms", "cookies", "disclaimer", "accessibility"];

export const DEFAULT_POLICIES = {
  privacy: {
    title: "Privacy Policy",
    updated: UPDATED,
    content: `This Privacy Policy explains how ${COMPANY} ("we", "us", "our") collects, uses, shares and protects personal data when you visit circulogy.com (the "Website") or contact us through it. We process personal data in line with the Information Technology Act, 2000, the rules made under it, and the Digital Personal Data Protection Act, 2023 ("DPDP Act").

By using the Website or submitting your information to us, you agree to this Policy. If you do not agree, please do not submit personal data through the Website.

## 1. Information we collect

### Information you give us
- **Contact and enquiry forms:** your name, email address, phone number, organisation and the details of your message or requirement.
- **Pledges:** the name, email address and other details you enter when you take a pledge.
- **Job applications:** your name, contact details, date of birth, the role you are applying for, work experience, LinkedIn profile, how you heard about us, your CV or résumé and any other information you choose to include.
- **Emails and other correspondence** you send us directly.

### Information collected automatically
When you visit the Website, our hosting and security providers automatically record technical information such as your IP address, browser type, device type, pages visited and the date and time of your visit. This is used to deliver the Website, keep it secure and diagnose problems. We do not use advertising or analytics trackers. See our [Cookie Policy](/policies/cookies) for details.

## 2. How we use your information
We use personal data only for the purposes for which it was provided, including to:
- respond to your enquiries and provide information about our services;
- record and acknowledge pledges;
- assess job applications and contact candidates about recruitment;
- operate, secure and improve the Website;
- comply with legal obligations and enforce our terms.

We do not sell your personal data, and we do not use it for automated decision-making.

## 3. Legal basis and consent
We process personal data on the basis of the consent you give when you submit a form or contact us, and, where applicable, for legitimate uses permitted under the DPDP Act (for example, to comply with the law). You may withdraw your consent at any time by writing to us at ${EMAIL}. Withdrawing consent does not affect processing carried out before you withdrew it, but we may no longer be able to respond to your enquiry or consider your application.

## 4. Sharing your information
We share personal data only where necessary, with:
- **Service providers** who process it on our behalf, such as our website hosting and security provider, and the email delivery service used to send form submissions and job applications to our team (EmailJS). They may only use it to provide their services to us.
- **Professional advisers** such as lawyers and auditors, where needed.
- **Authorities**, where required by law, court order or a lawful request from a government agency.

Some of our service providers may store or process data outside India. Where this happens, we take reasonable steps to ensure your data remains protected, in line with applicable law.

## 5. How long we keep your information
We keep personal data only for as long as needed for the purpose it was collected, or as required by law. As a general guide:
- enquiries and correspondence: up to 3 years after our last contact;
- job applications: up to 12 months after the recruitment process ends, unless you join us or ask us to keep your details for future roles;
- pledges: until you ask us to remove them.

After this, data is deleted or anonymised.

## 6. How we protect your information
We use reasonable security practices, including encrypted (HTTPS) connections, access controls and trusted service providers. No method of transmission or storage is completely secure, so we cannot guarantee absolute security, but we work to protect your data and will act promptly if a breach occurs, including notifying you and the authorities where required.

## 7. Your rights
Subject to applicable law, you have the right to:
- access a summary of the personal data we hold about you and how it is used;
- correct, complete or update inaccurate or incomplete data;
- request erasure of your data when it is no longer needed;
- withdraw your consent;
- nominate another person to exercise your rights in the event of your death or incapacity;
- raise a grievance with us, and, if not satisfied, with the Data Protection Board of India.

To exercise any of these rights, email ${EMAIL}. We will respond within the time required by law.

## 8. Children
The Website is not intended for children under 18. We do not knowingly collect personal data from children. If you believe a child has given us personal data, please contact us and we will delete it.

## 9. Links to other websites
The Website may link to other websites, such as LinkedIn or Instagram. We are not responsible for their privacy practices, and we encourage you to read their policies.

## 10. Changes to this Policy
We may update this Policy from time to time. The "Last updated" date at the top shows when it was last changed. Significant changes will be highlighted on the Website.

## 11. Contact and grievance officer
For any questions, requests or complaints about this Policy or your personal data, please contact our Grievance Officer:

**Grievance Officer, ${COMPANY}**
${ADDRESS}
Email: ${EMAIL}

We will acknowledge grievances promptly and aim to resolve them within 30 days.`,
  },

  terms: {
    title: "Terms & Conditions",
    updated: UPDATED,
    content: `These Terms & Conditions ("Terms") govern your use of circulogy.com (the "Website"), operated by ${COMPANY} ("we", "us", "our"). By accessing or using the Website, you agree to these Terms. If you do not agree, please do not use the Website.

## 1. Use of the Website
You may use the Website for lawful purposes only. You agree not to:
- use the Website in any way that breaks any applicable law or regulation;
- attempt to gain unauthorised access to the Website, its servers or any connected systems;
- introduce viruses, malware or other harmful code;
- copy, scrape or harvest content or data from the Website by automated means without our written permission;
- submit false, misleading or someone else's information through our forms.

## 2. Information on the Website
The content on the Website, including articles in our Journal, is provided for general information only. It does not constitute professional, technical, legal, financial or investment advice. Please read our [Disclaimer](/policies/disclaimer).

We may change, suspend or remove any part of the Website at any time without notice.

## 3. Intellectual property
All content on the Website, including text, articles, graphics, logos, images, videos, design and the "${COMPANY}" name and marks, is owned by or licensed to ${COMPANY} and is protected by intellectual property laws.

You may view and share links to our content and quote short extracts with clear attribution to ${COMPANY} and a link to the source. You may not otherwise reproduce, modify, distribute, republish or commercially use any content without our prior written permission.

## 4. Information you submit
When you submit an enquiry, pledge, job application or other information, you confirm that it is accurate and that you have the right to share it. We handle personal data as described in our [Privacy Policy](/policies/privacy).

Pledges, feedback or ideas you send us may be used by us without any obligation to you, except as set out in our Privacy Policy.

## 5. Job applications
Submitting an application through the Website does not guarantee an interview or employment. We will never ask candidates for any payment as part of our recruitment process. If anyone asks you for money in our name, please report it to ${EMAIL}.

## 6. Third-party links
The Website may contain links to third-party websites. These are provided for convenience only. We do not control and are not responsible for their content, products, services or privacy practices.

## 7. Limitation of liability
To the fullest extent permitted by law, the Website is provided "as is" and "as available", without warranties of any kind. ${COMPANY} will not be liable for any indirect, incidental, special or consequential loss, or any loss of data, profits or business, arising from your use of, or inability to use, the Website or reliance on its content.

Nothing in these Terms limits any liability that cannot be limited under applicable law.

## 8. Indemnity
You agree to indemnify ${COMPANY} against any claims, losses or expenses arising from your breach of these Terms or misuse of the Website.

## 9. Governing law and jurisdiction
These Terms are governed by the laws of India. Any dispute arising from them or from your use of the Website will be subject to the exclusive jurisdiction of the courts at Gautam Buddh Nagar (Noida), Uttar Pradesh.

## 10. Changes to these Terms
We may update these Terms from time to time. The "Last updated" date at the top shows when they were last changed. Continuing to use the Website after a change means you accept the updated Terms.

## 11. Contact
${COMPANY}
${ADDRESS}
Email: ${EMAIL}`,
  },

  cookies: {
    title: "Cookie Policy",
    updated: UPDATED,
    content: `This Cookie Policy explains how ${COMPANY} uses cookies and similar technologies on circulogy.com (the "Website").

## 1. What are cookies?
Cookies are small text files that a website stores on your device. They help websites work, remember your preferences and keep connections secure.

## 2. Cookies we use
We keep cookies to a minimum. **We do not use advertising, marketing or cross-site tracking cookies, and we do not use analytics tools that track you.**

### Strictly necessary cookies
These are needed for the Website to work and to keep it secure. They cannot be switched off.
- **Security and performance cookies** set by our hosting and network security provider (for example, Cloudflare) to protect the Website from malicious traffic and deliver it reliably. These do not identify you personally.
- **Admin session cookie** (circulogy_admin_token), used only when an authorised member of our team signs in to manage the Website. It is not set for ordinary visitors.

## 3. Third-party services
To display the Website correctly, we load fonts from Google Fonts. When your browser requests these fonts, Google receives your IP address and basic browser information. Google Fonts does not set cookies. You can read more in Google's privacy policy.

If you follow links to our social media pages, such as LinkedIn or Instagram, those websites may set their own cookies under their own policies.

## 4. Managing cookies
You can block or delete cookies through your browser settings. Most browsers let you:
- see which cookies are stored and delete them individually;
- block third-party cookies;
- block all cookies from specific websites, or all websites.

If you block strictly necessary cookies, parts of the Website may not work properly.

## 5. Changes to this Policy
If we start using other types of cookies, such as analytics cookies, we will update this Policy and, where required, ask for your consent first.

## 6. Contact
If you have any questions about our use of cookies, email ${EMAIL}. For more about how we handle personal data, see our [Privacy Policy](/policies/privacy).`,
  },

  disclaimer: {
    title: "Disclaimer",
    updated: UPDATED,
    content: `The information on circulogy.com (the "Website") is published by ${COMPANY} for general information purposes only.

## 1. No professional advice
Content on the Website, including articles in our Journal, reflects our views and research at the time of writing. It is not professional, technical, legal, regulatory, financial or investment advice, and should not be relied on as such. Please take independent professional advice before making decisions based on any information on the Website.

## 2. Accuracy of information
We make reasonable efforts to keep information accurate and up to date. However, figures, market data, policy details and projections, including those quoted from government, industry or third-party sources, may change or contain errors. We make no representation or warranty, express or implied, about the completeness, accuracy, reliability or suitability of the information on the Website.

## 3. Forward-looking statements
Some content describes our plans, targets and expectations, for example the timelines and capacity of planned facilities. These are forward-looking statements based on current information and assumptions. Actual results may differ materially because of regulatory, technical, commercial and other factors. We are under no obligation to update them.

## 4. Third-party content and links
The Website may reference or link to third-party reports, websites and data. We do not control and are not responsible for third-party content, and a reference or link does not imply endorsement.

## 5. Not an offer
Nothing on the Website is an offer or solicitation to buy or sell any securities, or an invitation to invest in ${COMPANY}.

## 6. Limitation of liability
To the fullest extent permitted by law, ${COMPANY} will not be liable for any loss or damage of any kind arising from the use of, or reliance on, information on the Website. See our [Terms & Conditions](/policies/terms) for more.

## 7. Contact
If you notice an error on the Website, please let us know at ${EMAIL}.`,
  },

  accessibility: {
    title: "Accessibility Statement",
    updated: UPDATED,
    content: `${COMPANY} is committed to making circulogy.com (the "Website") accessible to everyone, including people with disabilities.

## 1. Our approach
We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, in line with the principles of the Rights of Persons with Disabilities Act, 2016. Our work includes:
- using clear page structure with headings, so the Website can be navigated with screen readers and keyboards;
- providing text descriptions for meaningful images;
- maintaining readable text sizes and colour contrast;
- designing pages that work on phones, tablets and computers, and that can be zoomed to 200% without losing content;
- respecting the "reduce motion" setting on your device, which turns off most animations.

## 2. Known limitations
Accessibility is ongoing work, and some parts of the Website may not yet fully meet our standard. In particular:
- some decorative animations and images may not have full text alternatives;
- some older articles and documents may not be fully optimised for screen readers;
- content from third parties, such as embedded media and linked websites, is outside our control.

We review the Website regularly and fix issues as we find them.

## 3. Tips for using the Website
- Use your browser's zoom (Ctrl/Cmd and +) to make text larger.
- Turn on "reduce motion" in your device's accessibility settings to limit animations.
- Use the Tab key to move between links and buttons.

## 4. Feedback and help
If you have difficulty using any part of the Website, or need information in a different format, please contact us. Tell us the page address and the problem you found, and we will do our best to help and to provide the information in another way.

Email: ${EMAIL}
Address: ${ADDRESS}

We aim to respond to accessibility feedback within 5 working days.`,
  },
};
