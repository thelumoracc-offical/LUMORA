export function sanitizePhone(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 11);
}

export function validatePhone(phone) {
  const digits = sanitizePhone(phone);
  if (digits.length !== 11) return 'Phone number must be exactly 11 digits';
  if (!/^0[0-9]{10}$/.test(digits)) return 'Enter a valid Pakistani phone number (e.g. 03001234567)';
  return '';
}

export function sanitizePostalCode(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 5);
}

export function validateCheckoutForm(form) {
  const errors = {};

  if (!form.fullName?.trim()) errors.fullName = 'Full name is required';
  if (!form.email?.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email';

  const phoneError = validatePhone(form.phone);
  if (phoneError) errors.phone = phoneError;

  if (!form.address?.trim()) errors.address = 'Address is required';
  if (!form.province) errors.province = 'Select a province';
  if (!form.city) errors.city = 'Select a city';

  const postal = sanitizePostalCode(form.postalCode);
  if (!postal) errors.postalCode = 'Postal code is required';
  else if (postal.length < 5) errors.postalCode = 'Postal code must be 5 digits';

  return errors;
}
