import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const FinanceContext = createContext(null);

// ── Mock Data ──────────────────────────────────────────────────────────────
const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Rental', 'Other Income'],
  expense: ['Housing', 'Food & Dining', 'Transport', 'Healthcare', 'Shopping', 'Entertainment', 'Utilities', 'Education', 'Travel', 'Other'],
};

const CATEGORY_COLORS = {
  Salary: '#6366f1',
  Freelance: '#8b5cf6',
  Investments: '#06b6d4',
  Rental: '#10d9a8',
  'Other Income': '#f59e0b',
  Housing: '#f43f5e',
  'Food & Dining': '#ec4899',
  Transport: '#f97316',
  Healthcare: '#ef4444',
  Shopping: '#a855f7',
  Entertainment: '#eab308',
  Utilities: '#64748b',
  Education: '#3b82f6',
  Travel: '#14b8a6',
  Other: '#6b7280',
};

function generateMockTransactions() {
  const today = new Date();
  const txns = [];
  let id = 1;

  const add = (daysAgo, type, category, desc, amount) => {
    const date = new Date(today);
    date.setDate(date.getDate() - daysAgo);
    txns.push({
      id: String(id++),
      date: date.toISOString().split('T')[0],
      type,
      category,
      description: desc,
      amount,
    });
  };

  // --- Month 0 (current) ---
  add(1, 'income', 'Salary', 'Monthly Salary - March', 5800);
  add(2, 'expense', 'Housing', 'Rent Payment', 1400);
  add(3, 'expense', 'Food & Dining', 'Grocery Store', 210);
  add(5, 'expense', 'Transport', 'Fuel & Parking', 95);
  add(6, 'income', 'Freelance', 'Logo Design Project', 650);
  add(7, 'expense', 'Entertainment', 'Netflix & Spotify', 28);
  add(9, 'expense', 'Shopping', 'Amazon - Electronics', 340);
  add(10, 'expense', 'Utilities', 'Electric & Internet', 145);
  add(12, 'income', 'Investments', 'Dividend Payout', 320);
  add(14, 'expense', 'Food & Dining', 'Restaurant Dinner', 85);
  add(15, 'expense', 'Healthcare', 'Pharmacy', 55);
  add(16, 'income', 'Freelance', 'Web Development', 900);
  add(18, 'expense', 'Education', 'Online Course', 199);
  add(20, 'expense', 'Transport', 'Uber Rides', 67);
  add(22, 'expense', 'Food & Dining', 'Coffee Shops', 42);
  add(24, 'expense', 'Shopping', 'Clothing Store', 175);
  add(25, 'income', 'Rental', 'Rental Income', 1200);
  add(27, 'expense', 'Travel', 'Flight Tickets', 480);
  add(29, 'expense', 'Entertainment', 'Cinema & Games', 62);

  // --- Month 1 (last month) ---
  add(32, 'income', 'Salary', 'Monthly Salary - February', 5800);
  add(34, 'expense', 'Housing', 'Rent Payment', 1400);
  add(36, 'expense', 'Food & Dining', 'Grocery Store', 195);
  add(38, 'income', 'Freelance', 'Mobile App UI', 1200);
  add(40, 'expense', 'Shopping', 'Online Shopping', 290);
  add(42, 'expense', 'Transport', 'Car Maintenance', 320);
  add(44, 'expense', 'Utilities', 'Phone & Internet', 130);
  add(46, 'income', 'Investments', 'Stock Returns', 540);
  add(48, 'expense', 'Healthcare', 'Doctor Visit', 120);
  add(50, 'expense', 'Entertainment', 'Streaming Services', 35);
  add(52, 'expense', 'Food & Dining', 'Dinners Out', 160);
  add(54, 'income', 'Rental', 'Rental Income', 1200);
  add(56, 'expense', 'Travel', 'Hotel Stay', 350);
  add(58, 'expense', 'Education', 'Books & Resources', 89);

  // --- Month 2 ---
  add(62, 'income', 'Salary', 'Monthly Salary - January', 5500);
  add(64, 'expense', 'Housing', 'Rent Payment', 1400);
  add(66, 'expense', 'Food & Dining', 'Grocery Store', 230);
  add(68, 'income', 'Freelance', 'Consulting Fee', 750);
  add(70, 'expense', 'Shopping', 'Winter Clothes', 420);
  add(72, 'expense', 'Utilities', 'Utilities Bill', 160);
  add(74, 'expense', 'Entertainment', 'Concert Tickets', 100);
  add(76, 'income', 'Other Income', 'Gift Received', 200);
  add(78, 'expense', 'Transport', 'Monthly Pass', 80);
  add(80, 'expense', 'Healthcare', 'Gym Membership', 45);

  // Sort by date desc
  return txns.sort((a, b) => new Date(b.date) - new Date(a.date));
}

const INITIAL_TRANSACTIONS = generateMockTransactions();

// ── Provider ───────────────────────────────────────────────────────────────
export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('finance_transactions');
      return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
    } catch {
      return INITIAL_TRANSACTIONS;
    }
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('finance_role') || 'admin';
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance_theme') || 'dark';
  });

  const [activeView, setActiveView] = useState('dashboard');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('finance_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(t => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleRole = useCallback(() => {
    setRole(r => (r === 'admin' ? 'viewer' : 'admin'));
  }, []);

  // ── CRUD ──────────────────────────────────────────────────────────────────
  const addTransaction = useCallback((txn) => {
    const newTxn = {
      ...txn,
      id: Date.now().toString(),
      amount: parseFloat(txn.amount),
    };
    setTransactions(prev => [newTxn, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date)));
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  // ── Derived Metrics ───────────────────────────────────────────────────────
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;

  // Monthly aggregation for charts (last 6 months)
  const monthlyData = (() => {
    const months = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString('default', { month: 'short', year: '2-digit' });
      months.push({ month: label, income: 0, expenses: 0, balance: 0 });
    }
    transactions.forEach(t => {
      const tDate = new Date(t.date);
      const tLabel = tDate.toLocaleString('default', { month: 'short', year: '2-digit' });
      const m = months.find(m => m.month === tLabel);
      if (m) {
        if (t.type === 'income') m.income += t.amount;
        else m.expenses += t.amount;
      }
    });
    months.forEach(m => { m.balance = m.income - m.expenses; });
    return months;
  })();

  // Expense breakdown by category
  const expenseByCategory = (() => {
    const map = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value, color: CATEGORY_COLORS[name] || '#6366f1' }))
      .sort((a, b) => b.value - a.value);
  })();

  // Insights
  const insights = (() => {
    const topExpenseCategory = expenseByCategory[0] || null;

    // This month vs last month
    const now = new Date();
    const thisMonthLabel = now.toLocaleString('default', { month: 'short', year: '2-digit' });
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthLabel = lastMonth.toLocaleString('default', { month: 'short', year: '2-digit' });

    const thisM = monthlyData.find(m => m.month === thisMonthLabel) || { income: 0, expenses: 0 };
    const lastM = monthlyData.find(m => m.month === lastMonthLabel) || { income: 0, expenses: 0 };

    const expenseChange = lastM.expenses > 0
      ? ((thisM.expenses - lastM.expenses) / lastM.expenses) * 100
      : 0;
    const incomeChange = lastM.income > 0
      ? ((thisM.income - lastM.income) / lastM.income) * 100
      : 0;

    const savingsRate = thisM.income > 0
      ? ((thisM.income - thisM.expenses) / thisM.income) * 100
      : 0;

    return { topExpenseCategory, expenseChange, incomeChange, savingsRate, thisM, lastM };
  })();

  return (
    <FinanceContext.Provider value={{
      transactions,
      role,
      theme,
      activeView,
      setActiveView,
      toggleTheme,
      toggleRole,
      addTransaction,
      deleteTransaction,
      totalIncome,
      totalExpenses,
      totalBalance,
      monthlyData,
      expenseByCategory,
      insights,
      CATEGORIES,
      CATEGORY_COLORS,
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
};
