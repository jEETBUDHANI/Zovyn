import { FinanceProvider, useFinance } from './context/FinanceContext';
import Header from './components/Header';
import DashboardOverview from './components/DashboardOverview';
import TransactionsList from './components/TransactionsList';
import AnimatedBackground from './components/AnimatedBackground';
import './App.css';

function AppContent() {
  const { activeView } = useFinance();

  return (
    <div className="app-layout">
      <AnimatedBackground />
      <Header />
      <main className="app-main">
        <div className="app-container">
          {activeView === 'dashboard' ? (
            <div className="view-wrapper">
              <div className="page-header">
                <h1 className="page-title">Financial Overview</h1>
                <p className="page-subtitle">Track your money, grow your wealth</p>
              </div>
              <DashboardOverview />
            </div>
          ) : (
            <div className="view-wrapper">
              <div className="page-header">
                <h1 className="page-title">Transactions</h1>
                <p className="page-subtitle">All your financial activities in one place</p>
              </div>
              <TransactionsList />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}
