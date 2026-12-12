export function isValidEmail(email) {
  if (typeof email !== "string") return false;

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidUsername(username) {
  if (typeof username !== "string") return false;

  return username.length >= 3 && username.length <= 20;
}

export function isValidAge(age) {
  return Number.isInteger(age) && age >= 18 && age <= 120;
}

export function normalizeUsername(username) {
  return username.trim().toLowerCase();
}
