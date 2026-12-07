import { MAX_TENURE_YEARS } from '../constants/calculator'
import type { LoanInputErrors, LoanInputs } from '../types/calculator'
import { InputField } from './InputField'

interface LoanFormProps {
  inputs: LoanInputs
  errors: LoanInputErrors
  onChange: (field: keyof LoanInputs, value: string) => void
  onReset: () => void
}

export function LoanForm({ inputs, errors, onChange, onReset }: LoanFormProps) {
  return (
    <section className="form-panel" aria-labelledby="loan-details-title">
      <div className="panel-heading">
        <div>
          <p className="section-kicker">YOUR DETAILS</p>
          <h2 id="loan-details-title">Loan details</h2>
        </div>
        <button className="reset-button" type="button" onClick={onReset}>Reset</button>
      </div>
      <div className="fields">
        <InputField
          id="loan-amount"
          label="Loan amount"
          prefix="₹"
          value={inputs.amount}
          error={errors.amount}
          hint="Enter the amount you plan to borrow."
          onChange={(value) => onChange('amount', value)}
        />
        <InputField
          id="annual-rate"
          label="Annual interest rate"
          suffix="% p.a."
          value={inputs.annualRate}
          error={errors.annualRate}
          hint="Use the annual rate offered by your lender."
          onChange={(value) => onChange('annualRate', value)}
        />
        <InputField
          id="loan-tenure"
          label="Loan tenure"
          suffix="years"
          inputMode="numeric"
          value={inputs.tenureYears}
          error={errors.tenureYears}
          hint={`Choose 1 to ${MAX_TENURE_YEARS} whole years.`}
          onChange={(value) => onChange('tenureYears', value)}
        />
      </div>
      <p className="live-note"><span aria-hidden="true">↻</span> Results update as you edit</p>
    </section>
  )
}
