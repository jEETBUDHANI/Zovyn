import { useFinance } from '../context/FinanceContext';
import {
  LayoutDashboard, ArrowLeftRight, Moon, Sun,
  Shield, Eye, TrendingUp, Zap
} from 'lucide-react';
import './Header.css';

export default function Header() {
  const { role, theme, toggleTheme, toggleRole, activeView, setActiveView } = useFinance();

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="header-logo">
          <Zap size={20} strokeWidth={2.5} />
        </div>
        <span className="header-logo-text">
          <span className="gradient-text">Zovyn</span>
          <span className="header-logo-sub">Finance</span>
        </span>
      </div>

      <nav className="header-nav">
        <button
          className={`header-nav-btn ${activeView === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveView('dashboard')}
        >
          <LayoutDashboard size={16} />
          Dashboard
        </button>
        <button
          className={`header-nav-btn ${activeView === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveView('transactions')}
        >
          <ArrowLeftRight size={16} />
          Transactions
        </button>
      </nav>

      <div className="header-actions">
        {/* Role Switcher */}
        <button
          className={`role-badge ${role}`}
          onClick={toggleRole}
          title={`Switch to ${role === 'admin' ? 'Viewer' : 'Admin'}`}
        >
          {role === 'admin' ? (
            <><Shield size={14} /> Admin</>
          ) : (
            <><Eye size={14} /> Viewer</>
          )}
          <span className="role-switch-hint">Switch</span>
        </button>

        {/* Theme Toggle */}
        <button className="btn btn-ghost btn-icon theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
