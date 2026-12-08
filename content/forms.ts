// FORM QUESTIONS — edit labels, options and hints here.
// All forms send to the single Formspree endpoint set in content/site.ts.
// Each submission includes an "audience" and "source_page" field so you can
// tell them apart in your inbox.

export type FieldType = "text" | "email" | "tel" | "textarea" | "select" | "radio";

export type FormField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  hint?: string;
  autoComplete?: string;
  half?: boolean; // sits beside the next half-width field on wide screens
};

export type FormConfig = {
  id: "farmer" | "organisation" | "investor" | "contact";
  subject: string;
  submitLabel: string;
  successTitle: string;
  successBody: string;
  fields: FormField[];
  /** At least one of these fields must be filled in. */
  oneOf?: { fields: string[]; message: string };
};

export const farmerForm: FormConfig = {
  id: "farmer",
  subject: "Pilot interest: farmer",
  submitLabel: "Register pilot interest",
  successTitle: "Pilot interest registered",
  successBody:
    "Thank you. We'll contact you using your preferred method to talk about your farm and whether it suits the next round of pilot sites.",
  oneOf: { fields: ["phone", "email"], message: "Give a phone number or an email address so we can reach you." },
  fields: [
    { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "farm_location", label: "Farm name and location", type: "text", required: true, hint: "Town or area is enough.", half: true },
    { name: "crops", label: "What do you grow?", type: "text", required: true, half: true },
    { name: "area", label: "Approximate cultivated area", type: "text", hint: "For example: 2 hectares, or 30 beds.", half: true },
    {
      name: "current_monitoring",
      label: "How do you check soil and crop conditions now?",
      type: "textarea",
      hint: "For example: by hand, by eye, a soil probe, or not at all.",
    },
    {
      name: "connectivity",
      label: "Mobile signal at your farm",
      type: "select",
      options: ["Good signal", "Patchy signal", "Little or no signal", "Not sure"],
    },
    { name: "challenge", label: "Your biggest farming challenge right now", type: "textarea", required: true },
    {
      name: "contact_method",
      label: "How should we contact you?",
      type: "radio",
      required: true,
      options: ["Phone call", "WhatsApp", "SMS", "Email"],
    },
    { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", half: true },
    { name: "email", label: "Email address", type: "email", autoComplete: "email", half: true },
  ],
};

export const organisationForm: FormConfig = {
  id: "organisation",
  subject: "Partnership enquiry: organisation",
  submitLabel: "Send partnership enquiry",
  successTitle: "Partnership enquiry sent",
  successBody: "Thank you. A member of the team will reply to arrange a conversation.",
  fields: [
    { name: "organisation", label: "Organisation", type: "text", required: true, autoComplete: "organization", half: true },
    { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "role", label: "Your role", type: "text", required: true, autoComplete: "organization-title", half: true },
    { name: "geography", label: "Where you work", type: "text", required: true, hint: "Province, district or region.", half: true },
    { name: "farmer_network", label: "Farmer network you serve", type: "text", hint: "Roughly how many farmers, and what kind." },
    { name: "collaboration", label: "What collaboration do you have in mind?", type: "textarea", required: true },
    {
      name: "potential_sites",
      label: "Number of potential sites",
      type: "select",
      options: ["1–2", "3–5", "6–15", "More than 15", "Not sure yet"],
      half: true,
    },
    {
      name: "timing",
      label: "Timing",
      type: "select",
      options: ["Within 3 months", "3–6 months", "6–12 months", "Exploring for now"],
      half: true,
    },
    {
      name: "funding_status",
      label: "Budget or funding status",
      type: "select",
      options: ["Budget available", "Applying for funding", "Looking for co-funding", "Not yet defined"],
    },
    { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", half: true },
  ],
};

export const investorForm: FormConfig = {
  id: "investor",
  subject: "Investor or funder enquiry",
  submitLabel: "Send enquiry",
  successTitle: "Enquiry sent",
  successBody: "Thank you. The founders will reply personally, and can share more detail in a meeting.",
  fields: [
    { name: "organisation", label: "Organisation or fund", type: "text", required: true, autoComplete: "organization", half: true },
    { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "role", label: "Your role", type: "text", required: true, autoComplete: "organization-title", half: true },
    { name: "focus", label: "Investment or funding focus", type: "text", required: true, half: true },
    { name: "ticket_or_programme", label: "Typical ticket size or programme type", type: "text" },
    { name: "reason", label: "What interests you about AgriSentry?", type: "textarea", required: true },
    { name: "meeting", label: "Would you like a meeting?", type: "radio", options: ["Yes, please", "Not yet"] },
    { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", half: true },
    { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", half: true },
  ],
};

export const contactForm: FormConfig = {
  id: "contact",
  subject: "Website message",
  submitLabel: "Send message",
  successTitle: "Message sent",
  successBody: "Thank you. We'll reply to the email address you gave.",
  fields: [
    { name: "name", label: "Your name", type: "text", required: true, autoComplete: "name", half: true },
    { name: "email", label: "Email address", type: "email", required: true, autoComplete: "email", half: true },
    { name: "organisation", label: "Organisation", type: "text", autoComplete: "organization", half: true },
    {
      name: "topic",
      label: "What is it about?",
      type: "select",
      required: true,
      options: ["General question", "Media enquiry", "Partnership", "Joining the team", "Something else"],
      half: true,
    },
    { name: "message", label: "Message", type: "textarea", required: true },
  ],
};
