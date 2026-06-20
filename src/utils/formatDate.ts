/**
 * Formats an ISO date string to YYYY/MM/DD format.
 *
 * @param dateString - ISO date string (e.g., "2026-05-20" or "2026-05-20T10:30:00Z")
 * @returns Formatted date string (e.g., "2026/05/20")
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)

  if (isNaN(date.getTime())) {
    return 'Invalid date'
  }

  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}/${month}/${day}`
}
