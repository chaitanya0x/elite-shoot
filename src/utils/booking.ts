export interface BookingFormValues {
  fullName: string;
  phone: string;
  email: string;
  businessName: string;
  serviceRequired: string;
  projectDescription: string;
  preferredDate: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: BookingFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateBookingForm(values: BookingFormValues): ValidationResult {
  const errors: BookingFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const phoneDigits = values.phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.serviceRequired.trim()) {
    errors.serviceRequired = 'Please select the service you need.';
  }

  if (!values.projectDescription.trim() || values.projectDescription.trim().length < 10) {
    errors.projectDescription =
      'Please share a brief project description (at least 10 characters).';
  }

  if (!values.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred shoot date.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatWhatsAppMessage(values: BookingFormValues): string {
  const lines = [
    'Hello ELITE SHOOT! I would like to book a shoot.',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Business / Store: ${values.businessName.trim() || 'Individual / Personal'}`,
    `Service Required: ${values.serviceRequired.trim()}`,
    `Preferred Shoot Date: ${values.preferredDate.trim()}`,
    `Project Brief: ${values.projectDescription.trim()}`,
  ];

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  configuredNumber: string,
  message: string
): { url: string; hasConfiguredNumber: boolean } {
  const digits = configuredNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);

  if (digits.length >= 7) {
    return {
      url: `https://wa.me/${digits}?text=${encodedText}`,
      hasConfiguredNumber: true,
    };
  }

  return {
    url: `https://api.whatsapp.com/send?text=${encodedText}`,
    hasConfiguredNumber: false,
  };
}
