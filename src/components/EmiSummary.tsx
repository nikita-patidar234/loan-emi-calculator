import type { EmiResult } from '../types/calculator'
import { formatCurrency } from '../utils/formatCurrency'

interface EmiSummaryProps {
  result: EmiResult | null
}

export function EmiSummary({ result }: EmiSummaryProps) {
  return (
    <section className="summary-panel" aria-labelledby="summary-title" aria-live="polite">
      <div className="summary-heading">
        <p className="section-kicker">ESTIMATED REPAYMENT</p>
        <h2 id="summary-title">Your monthly EMI</h2>
      </div>
      {result ? (
        <>
          <p className="emi-value">{formatCurrency(result.monthlyEmi)}</p>
          <p className="summary-caption">per month</p>
          <div className="summary-divider" />
          <dl className="summary-breakdown">
            <div>
              <dt>Total interest</dt>
              <dd>{formatCurrency(result.totalInterest)}</dd>
            </div>
            <div className="total-row">
              <dt>Total payment</dt>
              <dd>{formatCurrency(result.totalPayment)}</dd>
            </div>
          </dl>
          <div className="summary-footnote">
            <span className="info-icon" aria-hidden="true">i</span>
            <p>Your actual repayment may vary based on lender terms and fees.</p>
          </div>
        </>
      ) : (
        <div className="empty-summary" role="status">
          <p>Enter valid loan details to see your estimated repayment.</p>
        </div>
      )}
    </section>
  )
}
