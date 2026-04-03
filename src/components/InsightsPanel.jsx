import { useFinance } from '../context/FinanceContext';
import {
  TrendingUp, TrendingDown, AlertTriangle,
  PiggyBank, Target, BarChart2
} from 'lucide-react';
import './InsightsPanel.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function InsightsPanel() {
  const { insights } = useFinance();
  const { topExpenseCategory, expenseChange, incomeChange, savingsRate, thisM, lastM } = insights;

  const savingsStatus =
    savingsRate >= 30 ? 'great' :
    savingsRate >= 10 ? 'good' :
    savingsRate >= 0  ? 'low'  : 'negative';

  const savingsColors = {
    great: 'var(--color-income)',
    good: 'var(--accent-primary)',
    low: 'var(--color-warning)',
    negative: 'var(--color-expense)',
  };

  return (
    <div className="insights-panel animate-fadeInUp stagger-3">
      <div className="insights-panel__header">
        <h3 className="section-title">
          <BarChart2 size={18} />
          Smart Insights
        </h3>
        <span className="insights-badge">AI Powered</span>
      </div>

      <div className="insights-list">

        {/* Top Expense Category */}
        {topExpenseCategory && (
          <div className="insight-item insight-item--warning">
            <div className="insight-item__icon">
              <AlertTriangle size={16} />
            </div>
            <div className="insight-item__body">
              <p className="insight-item__title">Highest Spend Category</p>
              <p className="insight-item__value">
                {topExpenseCategory.name}
                <span className="insight-item__sub"> — {fmt(topExpenseCategory.value)}</span>
              </p>
            </div>
          </div>
        )}

        {/* Expense Month Comparison */}
        <div className={`insight-item ${expenseChange > 0 ? 'insight-item--negative' : 'insight-item--positive'}`}>
          <div className="insight-item__icon">
            {expenseChange > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          </div>
          <div className="insight-item__body">
            <p className="insight-item__title">Expenses vs Last Month</p>
            <p className="insight-item__value">
              {expenseChange > 0 ? '↑ Up' : '↓ Down'}{' '}
              {Math.abs(expenseChange).toFixed(1)}%
              <span className="insight-item__sub">
                {' '}({fmt(thisM.expenses)} vs {fmt(lastM.expenses)})
              </span>
            </p>
          </div>
        </div>

        {/* Income Month Comparison */}
        <div className={`insight-item ${incomeChange >= 0 ? 'insight-item--positive' : 'insight-item--negative'}`}>
          <div className="insight-item__icon">
            {incomeChange >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
          </div>
          <div className="insight-item__body">
            <p className="insight-item__title">Income vs Last Month</p>
            <p className="insight-item__value">
              {incomeChange >= 0 ? '↑ Up' : '↓ Down'}{' '}
              {Math.abs(incomeChange).toFixed(1)}%
              <span className="insight-item__sub">
                {' '}({fmt(thisM.income)} vs {fmt(lastM.income)})
              </span>
            </p>
          </div>
        </div>

        {/* Savings Rate */}
        <div className="insight-item insight-item--savings">
          <div className="insight-item__icon">
            <PiggyBank size={16} />
          </div>
          <div className="insight-item__body">
            <p className="insight-item__title">Monthly Savings Rate</p>
            <p className="insight-item__value" style={{ color: savingsColors[savingsStatus] }}>
              {savingsRate.toFixed(1)}%
              <span className="insight-item__sub"> — {savingsStatus === 'great' ? '🎯 Excellent!' : savingsStatus === 'good' ? '👍 Good' : savingsStatus === 'low' ? '⚠️ Low' : '❌ Overspending'}</span>
            </p>
            <div className="insight-progress-bar">
              <div
                className="insight-progress-fill"
                style={{
                  width: `${Math.min(Math.max(savingsRate, 0), 100)}%`,
                  background: savingsColors[savingsStatus],
                }}
              />
            </div>
          </div>
        </div>

        {/* Budget Tip */}
        <div className="insight-item insight-item--tip">
          <div className="insight-item__icon">
            <Target size={16} />
          </div>
          <div className="insight-item__body">
            <p className="insight-item__title">Budget Tip</p>
            <p className="insight-item__sub insight-item__tip-text">
              {savingsRate >= 30
                ? 'Great savings! Consider investing 15% in index funds for long-term growth.'
                : savingsRate >= 10
                ? 'You\'re saving well. Try to reduce discretionary spending to reach 30% savings.'
                : topExpenseCategory
                ? `Your biggest expense is "${topExpenseCategory.name}". Try setting a monthly cap to save more.`
                : 'Track your spending closely to identify areas where you can cut back.'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
