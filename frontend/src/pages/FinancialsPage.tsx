import React, { useEffect, useState } from 'react';
import { trainingBudgetsApi, trainingExpensesApi, vendorsApi } from '../services/api';
import { TrainingBudget, TrainingExpense, Vendor } from '../types';
import { Modal } from '../components/Modal';
import { DollarSign, Plus, Building2, CreditCard, PieChart } from 'lucide-react';

export const FinancialsPage: React.FC = () => {
  const [budgets, setBudgets] = useState<TrainingBudget[]>([]);
  const [expenses, setExpenses] = useState<TrainingExpense[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);

  // Modals
  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isVendorModalOpen, setIsVendorModalOpen] = useState(false);

  // Forms
  const [newBudget, setNewBudget] = useState({ amount: 50000, period: '2026-Q3' });
  const [newExpense, setNewExpense] = useState({ vendorId: 1, amount: 2500 });
  const [newVendor, setNewVendor] = useState({ companyName: '' });

  useEffect(() => {
    loadFinancialData();
  }, []);

  const loadFinancialData = async () => {
    try {
      const [bRes, eRes, vRes] = await Promise.all([
        trainingBudgetsApi.getAll(),
        trainingExpensesApi.getAll(),
        vendorsApi.getAll(),
      ]);

      setBudgets(bRes.data);
      setExpenses(eRes.data);
      setVendors(vRes.data);
      if (vRes.data.length > 0) setNewExpense((prev) => ({ ...prev, vendorId: vRes.data[0].id }));
    } catch (err) {
      console.error('Error loading financial data', err);
    }
  };

  const handleCreateBudget = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await trainingBudgetsApi.create(newBudget);
      setBudgets([...budgets, res.data]);
      setIsBudgetModalOpen(false);
    } catch (err) {
      console.error('Create budget error', err);
    }
  };

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await trainingExpensesApi.create({
        vendorId: Number(newExpense.vendorId),
        amount: Number(newExpense.amount),
      });
      setExpenses([...expenses, res.data]);
      setIsExpenseModalOpen(false);
    } catch (err) {
      console.error('Create expense error', err);
    }
  };

  const handleCreateVendor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVendor.companyName) return;
    try {
      const res = await vendorsApi.create(newVendor);
      setVendors([...vendors, res.data]);
      setNewVendor({ companyName: '' });
      setIsVendorModalOpen(false);
    } catch (err) {
      console.error('Create vendor error', err);
    }
  };

  const totalAllocated = budgets.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  const totalSpent = expenses.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  const remainingBudget = totalAllocated - totalSpent;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Budgets & Vendor Management</h1>
          <p className="page-subtitle">Track enterprise L&D financial allocations, vendor expenses, and procurement</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={() => setIsVendorModalOpen(true)} className="btn btn-secondary">
            <Building2 size={18} /> Add Training Vendor
          </button>
          <button onClick={() => setIsExpenseModalOpen(true)} className="btn btn-secondary">
            <CreditCard size={18} /> Record Expense
          </button>
          <button onClick={() => setIsBudgetModalOpen(true)} className="btn btn-primary">
            <Plus size={18} /> Allocate Budget
          </button>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Total Budget Allocated</div>
            <div className="stat-val">${totalAllocated.toLocaleString()}</div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>
            <DollarSign size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Total Expenses</div>
            <div className="stat-val" style={{ color: 'var(--rose)' }}>
              ${totalSpent.toLocaleString()}
            </div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--rose-light)', color: 'var(--rose)' }}>
            <CreditCard size={24} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-lbl">Remaining Available</div>
            <div className="stat-val" style={{ color: 'var(--emerald)' }}>
              ${remainingBudget.toLocaleString()}
            </div>
          </div>
          <div className="stat-icon" style={{ background: 'var(--emerald-light)', color: 'var(--emerald)' }}>
            <PieChart size={24} />
          </div>
        </div>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '2rem' }}>
        {/* Table 1: Budgets */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Budget Periods ({budgets.length})
          </h3>
          {budgets.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No budgets allocated yet.</p>
          ) : (
            <div className="table-container" style={{ maxHeight: '260px' }}>
              <table>
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {budgets.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <span className="badge badge-purple">{b.period}</span>
                      </td>
                      <td style={{ fontWeight: 700 }}>${(b.amount || 0).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Table 2: Expenses */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Expense Ledger ({expenses.length})
          </h3>
          {expenses.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No expenses recorded yet.</p>
          ) : (
            <div className="table-container" style={{ maxHeight: '260px' }}>
              <table>
                <thead>
                  <tr>
                    <th>Vendor</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((e) => {
                    const vendorObj = vendors.find((v) => v.id === e.vendorId);
                    return (
                      <tr key={e.id}>
                        <td>{vendorObj ? vendorObj.companyName : `Vendor #${e.vendorId}`}</td>
                        <td style={{ fontWeight: 700, color: 'var(--rose)' }}>${(e.amount || 0).toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Table 3: Vendors */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Training Vendors ({vendors.length})
          </h3>
          {vendors.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No training vendors added yet.</p>
          ) : (
            <div className="table-container" style={{ maxHeight: '260px' }}>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Vendor Name</th>
                  </tr>
                </thead>
                <tbody>
                  {vendors.map((v) => (
                    <tr key={v.id}>
                      <td>#{v.id}</td>
                      <td>
                        <strong>{v.companyName}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Modal 1: Add Budget */}
      <Modal isOpen={isBudgetModalOpen} onClose={() => setIsBudgetModalOpen(false)} title="Allocate Training Budget">
        <form onSubmit={handleCreateBudget}>
          <div className="form-group">
            <label className="form-label">Fiscal Period</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 2026-Q3, FY2026"
              value={newBudget.period}
              onChange={(e) => setNewBudget({ ...newBudget, period: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Amount ($)</label>
            <input
              type="number"
              className="form-control"
              value={newBudget.amount}
              onChange={(e) => setNewBudget({ ...newBudget, amount: Number(e.target.value) })}
              required
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsBudgetModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Allocate Funds
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 2: Record Expense */}
      <Modal isOpen={isExpenseModalOpen} onClose={() => setIsExpenseModalOpen(false)} title="Record Training Expense">
        <form onSubmit={handleCreateExpense}>
          <div className="form-group">
            <label className="form-label">Select Vendor</label>
            <select
              className="form-control"
              value={newExpense.vendorId}
              onChange={(e) => setNewExpense({ ...newExpense, vendorId: Number(e.target.value) })}
            >
              {vendors.length === 0 ? (
                <option value={1}>O'Reilly Enterprise (Demo)</option>
              ) : (
                vendors.map((v) => (
                  <option key={v.id} value={v.id} style={{ background: '#111827' }}>
                    {v.companyName}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Expense Amount ($)</label>
            <input
              type="number"
              className="form-control"
              value={newExpense.amount}
              onChange={(e) => setNewExpense({ ...newExpense, amount: Number(e.target.value) })}
              required
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsExpenseModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Record Expense
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal 3: Add Vendor */}
      <Modal isOpen={isVendorModalOpen} onClose={() => setIsVendorModalOpen(false)} title="Add Training Vendor">
        <form onSubmit={handleCreateVendor}>
          <div className="form-group">
            <label className="form-label">Company Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Coursera for Business, Pluralsight, Udemy Business"
              value={newVendor.companyName}
              onChange={(e) => setNewVendor({ ...newVendor, companyName: e.target.value })}
              required
            />
          </div>

          <div className="modal-footer" style={{ padding: 0, border: 'none' }}>
            <button type="button" onClick={() => setIsVendorModalOpen(false)} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Vendor
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
