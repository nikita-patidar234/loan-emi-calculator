import { CURRENCY_FORMATTER } from '../constants/calculator'

export function formatCurrency(amount: number): string {
  return CURRENCY_FORMATTER.format(amount)
}
