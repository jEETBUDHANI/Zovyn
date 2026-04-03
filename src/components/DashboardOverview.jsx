import SummaryCards from './SummaryCards';
import BalanceChart from './BalanceChart';
import ExpenseBreakdown from './ExpenseBreakdown';
import InsightsPanel from './InsightsPanel';
import './DashboardOverview.css';

export default function DashboardOverview() {
  return (
    <div className="dashboard">
      {/* Summary Cards */}
      <SummaryCards />

      {/* Lower Grid */}
      <div className="dashboard__grid">
        {/* Main chart - wide */}
        <div className="dashboard__chart-col">
          <BalanceChart />
        </div>

        {/* Sidebar: Donut + Insights */}
        <div className="dashboard__side-col">
          <ExpenseBreakdown />
          <InsightsPanel />
        </div>
      </div>
    </div>
  );
}
