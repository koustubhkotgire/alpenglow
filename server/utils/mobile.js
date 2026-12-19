// Strips spaces/dashes and a leading +91 / 91 / 0 so "+91 98765-43210" and "9876543210" are the same number.
export const normalizeMobile = (v) =>
  String(v ?? '').trim().replace(/[\s-]/g, '').replace(/^(\+91|91|0)(?=\d{10}$)/, '');
