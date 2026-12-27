export function getGuestName(search: string, parameter = "guest", maxLength = 100) {
  try {
    const value = new URLSearchParams(search).get(parameter)?.replace(/\s+/g, " ").trim();
    return value ? value.slice(0, maxLength) : null;
  } catch {
    return null;
  }
}
