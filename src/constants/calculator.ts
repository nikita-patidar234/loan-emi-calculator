export const MAX_ANNUAL_RATE = 100
export const MAX_TENURE_YEARS = 50

export const CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
})
