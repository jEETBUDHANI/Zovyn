import { useFinance } from '../context/FinanceContext';
import { TrendingUp, TrendingDown, DollarSign, Wallet } from 'lucide-react';
import './SummaryCards.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

export default function SummaryCards() {
  const { totalBalance, totalIncome, totalExpenses, insights } = useFinance();

  const cards = [
    {
      id: 'balance',
      label: 'Total Balance',
      value: fmt(totalBalance),
      icon: <Wallet size={22} />,
      type: 'balance',
      change: insights.savingsRate,
      changeLabel: 'savings rate',
      trend: insights.savingsRate >= 0 ? 'up' : 'down',
    },
    {
      id: 'income',
      label: 'Total Income',
      value: fmt(totalIncome),
      icon: <TrendingUp size={22} />,
      type: 'income',
      change: insights.incomeChange,
      changeLabel: 'vs last month',
      trend: insights.incomeChange >= 0 ? 'up' : 'down',
    },
    {
      id: 'expenses',
      label: 'Total Expenses',
      value: fmt(totalExpenses),
      icon: <TrendingDown size={22} />,
      type: 'expense',
      change: insights.expenseChange,
      changeLabel: 'vs last month',
      trend: insights.expenseChange <= 0 ? 'up' : 'down',
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card, i) => (
        <div
          key={card.id}
          className={`summary-card summary-card--${card.type} animate-fadeInUp stagger-${i + 1}`}
        >
          <div className="summary-card__top">
            <span className="summary-card__label">{card.label}</span>
            <div className={`summary-card__icon-wrap summary-card__icon-wrap--${card.type}`}>
              {card.icon}
            </div>
          </div>

          <div className="summary-card__value">{card.value}</div>

          <div className={`summary-card__change summary-card__change--${card.trend}`}>
            {card.trend === 'up' ? (
              <TrendingUp size={13} strokeWidth={2.5} />
            ) : (
              <TrendingDown size={13} strokeWidth={2.5} />
            )}
            <span>
              {Math.abs(card.change).toFixed(1)}% {card.changeLabel}
            </span>
          </div>

          <div className={`summary-card__glow summary-card__glow--${card.type}`} />
        </div>
      ))}
    </div>
  );
}
