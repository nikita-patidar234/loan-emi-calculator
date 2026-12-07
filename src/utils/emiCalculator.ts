import { MAX_ANNUAL_RATE, MAX_TENURE_YEARS } from '../constants/calculator'
import type { EmiResult, LoanInputErrors, LoanInputs } from '../types/calculator'

function parseInput(value: string): number | null {
  const trimmedValue = value.trim()
  if (!trimmedValue || !/^(\d+(\.\d*)?|\.\d+)$/.test(trimmedValue)) return null

  const parsedValue = Number(trimmedValue)
  return Number.isFinite(parsedValue) ? parsedValue : null
}

export function validateLoanInputs(inputs: LoanInputs): LoanInputErrors {
  const errors: LoanInputErrors = {}
  const amount = parseInput(inputs.amount)
  const annualRate = parseInput(inputs.annualRate)
  const tenureYears = parseInput(inputs.tenureYears)

  if (amount === null || amount <= 0 || amount > Number.MAX_SAFE_INTEGER) {
    errors.amount = 'Enter a valid loan amount greater than zero within the supported range.'
  }
  if (annualRate === null || annualRate < 0 || annualRate > MAX_ANNUAL_RATE) {
    errors.annualRate = `Enter an interest rate between 0% and ${MAX_ANNUAL_RATE}%.`
  }
  if (
    tenureYears === null ||
    !Number.isInteger(tenureYears) ||
    tenureYears < 1 ||
    tenureYears > MAX_TENURE_YEARS
  ) {
    errors.tenureYears = `Enter a whole number of years from 1 to ${MAX_TENURE_YEARS}.`
  }

  return errors
}

export function calculateEmi(
  principal: number,
  annualRate: number,
  numberOfMonths: number,
): EmiResult {
  const monthlyRate = annualRate / 12 / 100
  const monthlyEmi =
    monthlyRate === 0
      ? principal / numberOfMonths
      : (principal * monthlyRate * (1 + monthlyRate) ** numberOfMonths) /
        ((1 + monthlyRate) ** numberOfMonths - 1)
  const totalPayment = monthlyEmi * numberOfMonths

  return {
    monthlyEmi,
    totalPayment,
    totalInterest: totalPayment - principal,
  }
}
