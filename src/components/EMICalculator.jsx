import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const result = useMemo(() => {
    const P = loanAmount;
    const r = interestRate / 12 / 100;
    const n = tenure * 12;
    if (r === 0) {
      const emi = P / n;
      return { emi, totalInterest: 0, totalPayable: P };
    }
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayable = emi * n;
    const totalInterest = totalPayable - P;
    return { emi, totalInterest, totalPayable };
  }, [loanAmount, interestRate, tenure]);

  const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  const principalPct = Math.round((loanAmount / result.totalPayable) * 100);
  const interestPct = 100 - principalPct;

  return (
    <div className="emi-calculator">
      <div className="emi-form">
        <h3>Loan Parameters</h3>

        <div className="emi-slider-group">
          <div className="emi-slider-header">
            <label>Loan Amount</label>
            <span className="emi-slider-value">{fmt(loanAmount)}</span>
          </div>
          <input type="range" className="emi-range" min={100000} max={50000000} step={100000}
            value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} />
          <div className="emi-range-labels"><span>₹1L</span><span>₹5Cr</span></div>
        </div>

        <div className="emi-slider-group">
          <div className="emi-slider-header">
            <label>Interest Rate</label>
            <span className="emi-slider-value">{interestRate}%</span>
          </div>
          <input type="range" className="emi-range" min={5} max={20} step={0.1}
            value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} />
          <div className="emi-range-labels"><span>5%</span><span>20%</span></div>
        </div>

        <div className="emi-slider-group">
          <div className="emi-slider-header">
            <label>Loan Tenure</label>
            <span className="emi-slider-value">{tenure} Years</span>
          </div>
          <input type="range" className="emi-range" min={1} max={30} step={1}
            value={tenure} onChange={e => setTenure(Number(e.target.value))} />
          <div className="emi-range-labels"><span>1 Yr</span><span>30 Yrs</span></div>
        </div>
      </div>

      <div className="emi-results">
        <h3>EMI Breakdown</h3>

        <div className="emi-donut-wrap">
          <svg viewBox="0 0 100 100" className="emi-donut">
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--border-light)" strokeWidth="10" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--gold)" strokeWidth="10"
              strokeDasharray={`${principalPct * 2.39} 239`}
              strokeLinecap="round" transform="rotate(-90 50 50)" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="var(--navy)" strokeWidth="10"
              strokeDasharray={`${interestPct * 2.39} 239`}
              strokeDashoffset={`${-principalPct * 2.39}`}
              strokeLinecap="round" transform="rotate(-90 50 50)" />
          </svg>
          <div className="emi-donut-center">
            <span className="emi-donut-amount">{fmt(result.emi)}</span>
            <span className="emi-donut-label">Monthly EMI</span>
          </div>
        </div>

        <div className="emi-legend">
          <div className="emi-legend-item">
            <span className="emi-legend-dot" style={{ background: 'var(--gold)' }} />
            <div>
              <span className="emi-legend-label">Principal</span>
              <span className="emi-legend-value">{fmt(loanAmount)}</span>
            </div>
          </div>
          <div className="emi-legend-item">
            <span className="emi-legend-dot" style={{ background: 'var(--navy)' }} />
            <div>
              <span className="emi-legend-label">Total Interest</span>
              <span className="emi-legend-value">{fmt(result.totalInterest)}</span>
            </div>
          </div>
        </div>

        <div className="emi-total-row">
          <span>Total Payable</span>
          <strong>{fmt(result.totalPayable)}</strong>
        </div>
      </div>
    </div>
  );
}
