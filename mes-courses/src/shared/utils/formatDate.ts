/**
 * Formats a date as a long date string (e.g., "Samedi 18 mai")
 * @param date The date to format
 * @returns The formatted date string
 */
export function formatLongDate(date: Date = new Date()): string {
  const text = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  // "samedi 18 mai" → "Samedi 18 mai"
  return text.charAt(0).toUpperCase() + text.slice(1);
}