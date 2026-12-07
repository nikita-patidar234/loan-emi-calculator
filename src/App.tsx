import { useMemo, useState } from 'react'
import { EmiSummary } from './components/EmiSummary'
import { Header } from './components/Header'
import { LoanForm } from './components/LoanForm'
import { calculateEmi, validateLoanInputs } from './utils/emiCalculator'
import type { LoanInputs } from './types/calculator'
import './styles/calculator.css'

const initialInputs: LoanInputs = {
  amount: '2500000',
  annualRate: '8.5',
  tenureYears: '20',
}

function App() {
  const [inputs, setInputs] = useState(initialInputs)
  const errors = useMemo(() => validateLoanInputs(inputs), [inputs])
  const result = useMemo(() => {
    if (Object.keys(errors).length > 0) return null

    return calculateEmi(
      Number(inputs.amount),
      Number(inputs.annualRate),
      Number(inputs.tenureYears) * 12,
    )
  }, [errors, inputs])

  function updateInput(field: keyof LoanInputs, value: string) {
    setInputs((current) => ({ ...current, [field]: value }))
  }

  function resetCalculator() {
    setInputs(initialInputs)
  }

  return (
    <main className="app-shell">
      <Header />
      <section className="calculator-layout" aria-label="Loan EMI calculator">
        <div className="calculator-intro">
          <p className="eyebrow">PLAN WITH CONFIDENCE</p>
          <h1>Know your monthly commitment.</h1>
          <p className="intro-copy">
            Adjust your loan details to see an estimate of your monthly EMI and
            the total cost of borrowing.
          </p>
        </div>
        <div className="calculator-card">
          <LoanForm
            inputs={inputs}
            errors={errors}
            onChange={updateInput}
            onReset={resetCalculator}
          />
          <EmiSummary result={result} />
        </div>
      </section>
      <footer className="page-footer">
        Estimates are for planning purposes. Your lender may use different terms
        and rounding.
      </footer>
    </main>
  )
}

export default App
