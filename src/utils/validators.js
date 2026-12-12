
// ==========================================
// AURA WELLNESS STUDIO
// REUSABLE FORM VALIDATION
// ==========================================

// Name: English, Tamil, Sinhala letters
// Allows spaces, apostrophes and hyphens
const namePattern = /^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u;

// Email validation
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Sri Lankan mobile number
const phonePattern = /^(?:07\d{8}|\+947\d{8})$/;

// Postcode (Track B requirement)
const postcodePattern = /^\d{5}$/;

// ==========================================
// VALIDATORS
// ==========================================

export const validators = {

  name(value = "") {
    const name = String(value).trim();

    if (!name) return "Full name is required.";

    if (name.length < 2 || name.length > 50) {
      return "Name must contain 2–50 characters.";
    }

    return namePattern.test(name)
      ? ""
      : "Use letters, spaces, apostrophes or hyphens only.";
  },

  email(value = "") {
    const email = String(value).trim();

    if (!email) return "Email address is required.";

    return emailPattern.test(email)
      ? ""
      : "Enter a valid email address.";
  },

  phone(value = "") {
    const phone = String(value).trim();

    if (!phone) return "Phone number is required.";

    return phonePattern.test(phone)
      ? ""
      : "Use 0771234567 or +94771234567.";
  },

  message(value = "") {
    const message = String(value).trim();

    if (message.length < 10) {
      return "Message must contain at least 10 characters.";
    }

    if (message.length > 500) {
      return "Message cannot exceed 500 characters.";
    }

    return "";
  },

  // Optional booking notes
  notes(value = "") {
    const notes = String(value).trim();

    if (!notes) return "";

    if (notes.length < 10) {
      return "Notes must contain at least 10 characters.";
    }

    if (notes.length > 500) {
      return "Notes cannot exceed 500 characters.";
    }

    return "";
  },

  postcode(value = "") {
    const postcode = String(value).trim();

    if (!postcode) return "Postcode is required.";

    return postcodePattern.test(postcode)
      ? ""
      : "Enter a valid 5-digit postcode.";
  },

  required(value, label = "This field") {
    return String(value ?? "").trim()
      ? ""
      : `${label} is required.`;
  }
};

// ==========================================
// CONTACT FORM VALIDATION
// ==========================================

export function validateContact(values) {
  return {
    name: validators.name(values.name),
    email: validators.email(values.email),
    phone: validators.phone(values.phone),
    message: validators.message(values.message)
  };
}

// ==========================================
// BOOKING CUSTOMER VALIDATION
// ==========================================

export function validateCustomer(values) {
  return {
    name: validators.name(values.name),
    email: validators.email(values.email),
    phone: validators.phone(values.phone),
    notes: validators.notes(values.notes)
  };
}
