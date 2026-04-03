import { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import {
  Search, Filter, SortAsc, SortDesc, Plus, Trash2,
  ArrowUpCircle, ArrowDownCircle, Calendar, ChevronDown,
  X, DollarSign, Tag, FileText, AlertCircle
} from 'lucide-react';
import './TransactionsList.css';

const fmt = (n) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);

// ── Add Transaction Modal ─────────────────────────────────────────────────
function AddTransactionModal({ onClose }) {
  const { addTransaction, CATEGORIES } = useFinance();
  const today = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    description: '',
    amount: '',
    type: 'expense',
    category: CATEGORIES.expense[0],
    date: today,
  });
  const [errors, setErrors] = useState({});

  const handleTypeChange = (type) => {
    setForm(f => ({
      ...f,
      type,
      category: CATEGORIES[type][0],
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addTransaction(form);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div className="modal-header">
          <h2 className="modal-title">Add Transaction</h2>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* Type Toggle */}
          <div className="form-group">
            <label className="form-label">Type</label>
            <div className="type-toggle">
              <button
                type="button"
                className={`type-toggle-btn ${form.type === 'income' ? 'active-income' : ''}`}
                onClick={() => handleTypeChange('income')}
              >
                <ArrowUpCircle size={15} /> Income
              </button>
              <button
                type="button"
                className={`type-toggle-btn ${form.type === 'expense' ? 'active-expense' : ''}`}
                onClick={() => handleTypeChange('expense')}
              >
                <ArrowDownCircle size={15} /> Expense
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <div className="input-icon-wrap">
              <FileText size={16} className="input-icon" />
              <input
                className={`input-field input-with-icon ${errors.description ? 'input-error' : ''}`}
                type="text"
                placeholder="e.g. Monthly Salary"
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              />
            </div>
            {errors.description && <p className="form-error"><AlertCircle size={12} />{errors.description}</p>}
          </div>

          <div className="form-row">
            {/* Amount */}
            <div className="form-group">
              <label className="form-label">Amount (USD)</label>
              <div className="input-icon-wrap">
                <DollarSign size={16} className="input-icon" />
                <input
                  className={`input-field input-with-icon ${errors.amount ? 'input-error' : ''}`}
                  type="number"
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                />
              </div>
              {errors.amount && <p className="form-error"><AlertCircle size={12} />{errors.amount}</p>}
            </div>

            {/* Date */}
            <div className="form-group">
              <label className="form-label">Date</label>
              <div className="input-icon-wrap">
                <Calendar size={16} className="input-icon" />
                <input
                  className={`input-field input-with-icon ${errors.date ? 'input-error' : ''}`}
                  type="date"
                  value={form.date}
                  max={today}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                />
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="form-group">
            <label className="form-label">Category</label>
            <div className="input-icon-wrap">
              <Tag size={16} className="input-icon" />
              <select
                className="input-field input-with-icon"
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              >
                {CATEGORIES[form.type].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} /> Add Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Transaction Row ───────────────────────────────────────────────────────
function TransactionRow({ txn, index }) {
  const { role, deleteTransaction, CATEGORY_COLORS } = useFinance();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = () => {
    setDeleting(true);
    setTimeout(() => deleteTransaction(txn.id), 350);
  };

  const color = CATEGORY_COLORS[txn.category] || 'var(--accent-primary)';

  return (
    <div className={`txn-row animate-fadeInUp ${deleting ? 'txn-row--deleting' : ''}`}
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      {/* Icon */}
      <div className="txn-row__icon" style={{ background: `${color}18`, color }}>
        {txn.type === 'income'
          ? <ArrowUpCircle size={18} />
          : <ArrowDownCircle size={18} />
        }
      </div>

      {/* Description & Category */}
      <div className="txn-row__info">
        <p className="txn-row__desc">{txn.description}</p>
        <span className="txn-row__category" style={{ background: `${color}18`, color }}>
          {txn.category}
        </span>
      </div>

      {/* Date */}
      <div className="txn-row__date">
        {new Date(txn.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
      </div>

      {/* Amount */}
      <div className={`txn-row__amount txn-row__amount--${txn.type}`}>
        {txn.type === 'income' ? '+' : '-'}{fmt(txn.amount)}
      </div>

      {/* Delete (Admin only) */}
      {role === 'admin' && (
        <button className="btn btn-danger btn-sm btn-icon txn-row__delete" onClick={handleDelete} title="Delete">
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────
export default function TransactionsList() {
  const { transactions, role } = useFinance();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [showModal, setShowModal] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const filtered = useMemo(() => {
    let result = [...transactions];
    if (typeFilter !== 'all') result = result.filter(t => t.type === typeFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }
    result.sort((a, b) => {
      let va = a[sortField], vb = b[sortField];
      if (sortField === 'date') { va = new Date(va); vb = new Date(vb); }
      if (sortField === 'amount') { va = Number(va); vb = Number(vb); }
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [transactions, search, typeFilter, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ChevronDown size={14} opacity={0.3} />;
    return sortDir === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />;
  };

  return (
    <div className="txn-list animate-fadeIn">
      {/* Toolbar */}
      <div className="txn-toolbar">
        <div className="txn-toolbar__left">
          <div className="search-wrap">
            <Search size={15} className="search-icon" />
            <input
              className="input-field search-field"
              type="text"
              placeholder="Search transactions…"
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              id="txn-search"
            />
          </div>

          <div className="filter-wrap">
            <Filter size={15} className="filter-icon" />
            <select
              className="input-field filter-select"
              value={typeFilter}
              onChange={e => { setTypeFilter(e.target.value); setPage(1); }}
              id="txn-type-filter"
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
        </div>

        <div className="txn-toolbar__right">
          <span className="txn-count">{filtered.length} transactions</span>
          {role === 'admin' && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setShowModal(true)}
              id="add-transaction-btn"
            >
              <Plus size={15} /> Add New
            </button>
          )}
        </div>
      </div>

      {/* Column Headers */}
      <div className="txn-header-row">
        <div className="txn-header-col" style={{ width: 36 }} />
        <div className="txn-header-col txn-header-info">Description</div>
        <button
          className="txn-header-col txn-header-sortable"
          onClick={() => toggleSort('date')}
        >
          <Calendar size={13} /> Date <SortIcon field="date" />
        </button>
        <button
          className="txn-header-col txn-header-sortable"
          onClick={() => toggleSort('amount')}
        >
          <DollarSign size={13} /> Amount <SortIcon field="amount" />
        </button>
        {role === 'admin' && <div className="txn-header-col" style={{ width: 44 }} />}
      </div>

      {/* Rows */}
      <div className="txn-rows">
        {paginated.length === 0 ? (
          <div className="empty-state">
            <Search size={40} />
            <p>No transactions found</p>
            <span>Try adjusting your search or filters</span>
          </div>
        ) : (
          paginated.map((txn, i) => (
            <TransactionRow key={txn.id} txn={txn} index={i} />
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="txn-pagination">
          <button
            className="btn btn-ghost btn-sm"
            disabled={page === 1}
            onClick={() => setPage(p => p - 1)}
          >
            ← Prev
          </button>
          <div className="txn-pagination__pages">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`txn-page-btn ${page === i + 1 ? 'active' : ''}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button
            className="btn btn-ghost btn-sm"
            disabled={page === totalPages}
            onClick={() => setPage(p => p + 1)}
          >
            Next →
          </button>
        </div>
      )}

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
