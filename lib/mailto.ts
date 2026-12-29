export const CONTACT_EMAIL = "contact@ymrf.org"

/** Builds a mailto link to YMRF with the subject and a fill-in-the-blanks body. */
export function mailto(subject: string, lines: string[] = []) {
  const params = [`subject=${encodeURIComponent(subject)}`]
  if (lines.length > 0) params.push(`body=${encodeURIComponent(lines.join("\r\n"))}`)
  return `mailto:${CONTACT_EMAIL}?${params.join("&")}`
}
