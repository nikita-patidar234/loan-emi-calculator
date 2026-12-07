export interface LoanInputs {
  amount: string
  annualRate: string
  tenureYears: string
}

export interface LoanInputErrors {
  amount?: string
  annualRate?: string
  tenureYears?: string
}

export interface EmiResult {
  monthlyEmi: number
  totalPayment: number
  totalInterest: number
}
