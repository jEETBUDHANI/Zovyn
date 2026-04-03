import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import './ExpenseBreakdown.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, color } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__row">
        <span className="chart-tooltip__dot" style={{ background: color }} />
        <span className="chart-tooltip__key">{name}:</span>
        <span className="chart-tooltip__val">{fmt(value)}</span>
      </div>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.55;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function ExpenseBreakdown() {
  const { expenseByCategory, totalExpenses } = useFinance();
  const top5 = expenseByCategory.slice(0, 6);

  return (
    <div className="expense-breakdown glass-card animate-fadeInUp stagger-5">
      <div className="expense-breakdown__header">
        <h3 className="section-title">Expense Breakdown</h3>
        <p className="expense-breakdown__sub">By category</p>
      </div>

      <div className="expense-breakdown__chart">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={top5}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
            >
              {top5.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="expense-breakdown__center">
          <span className="expense-breakdown__center-label">Total</span>
          <span className="expense-breakdown__center-value">
            {new Intl.NumberFormat('en-US', { notation: 'compact', style: 'currency', currency: 'USD' }).format(totalExpenses)}
          </span>
        </div>
      </div>

      <div className="expense-breakdown__legend">
        {top5.map((item, i) => (
          <div key={i} className="expense-breakdown__legend-item">
            <span className="expense-breakdown__legend-dot" style={{ background: item.color }} />
            <span className="expense-breakdown__legend-name">{item.name}</span>
            <span className="expense-breakdown__legend-val">{fmt(item.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
