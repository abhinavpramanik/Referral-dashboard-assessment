/**
 * Formats a number as USD currency string (no cents).
 *
 * @param amount - Numeric value to format
 * @returns Formatted currency string (e.g., "$12,345")
 */
export const formatCurrency = (amount: number): string => {
  return `$${amount.toLocaleString('en-US')}`
}
