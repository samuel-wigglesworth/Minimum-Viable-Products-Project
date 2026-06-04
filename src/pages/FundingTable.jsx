import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { Toast } from '../components/PageHeader'
import { calcRowTotal, formatUSD } from '../utils/constants'

const EMPTY_ROW = { expenseHead: '', spent: '', toBeSpent: '' }

function RowModal({ mode, row, onSave, onClose }) {
  const [form, setForm] = useState(
    row
      ? { expenseHead: row.expenseHead, spent: row.spent, toBeSpent: row.toBeSpent }
      : { ...EMPTY_ROW }
  )
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.expenseHead.trim()) next.expenseHead = 'Expense head is required'
    if (form.spent === '' || isNaN(form.spent)) next.spent = 'Enter a valid amount'
    if (form.toBeSpent === '' || isNaN(form.toBeSpent)) next.toBeSpent = 'Enter a valid amount'
    setErrors(next)
    if (Object.keys(next).length) return

    onSave({
      expenseHead: form.expenseHead.trim(),
      spent: parseFloat(form.spent),
      toBeSpent: parseFloat(form.toBeSpent),
      total: calcRowTotal(form.spent, form.toBeSpent),
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{mode === 'create' ? 'Add Row' : 'Edit Row'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="field-label">Expense Head <span className="required">*</span></label>
            <input
              type="text"
              value={form.expenseHead}
              onChange={(e) => setForm((p) => ({ ...p, expenseHead: e.target.value }))}
              placeholder="e.g. Development"
            />
            {errors.expenseHead && <span className="field-error">{errors.expenseHead}</span>}
          </div>
          <div className="form-field">
            <label className="field-label">Spent in USD <span className="required">*</span></label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.spent}
              onChange={(e) => setForm((p) => ({ ...p, spent: e.target.value }))}
            />
            {errors.spent && <span className="field-error">{errors.spent}</span>}
          </div>
          <div className="form-field">
            <label className="field-label">To Be Spent in USD <span className="required">*</span></label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.toBeSpent}
              onChange={(e) => setForm((p) => ({ ...p, toBeSpent: e.target.value }))}
            />
            {errors.toBeSpent && <span className="field-error">{errors.toBeSpent}</span>}
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{mode === 'create' ? 'Add' : 'Update'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function FundingTable() {
  const { data, addFundingRow, updateFundingRow, deleteFundingRow } = useApp()
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState(null)

  const rows = data.fundingTable

  const totals = rows.reduce(
    (acc, row) => ({
      spent: acc.spent + (parseFloat(row.spent) || 0),
      toBeSpent: acc.toBeSpent + (parseFloat(row.toBeSpent) || 0),
      total: acc.total + (parseFloat(row.total) || calcRowTotal(row.spent, row.toBeSpent)),
    }),
    { spent: 0, toBeSpent: 0, total: 0 }
  )

  const handleCreate = (values) => {
    addFundingRow({ id: crypto.randomUUID(), ...values })
    setModal(null)
    setToast({ message: 'Row added successfully!', type: 'success' })
  }

  const handleUpdate = (values) => {
    updateFundingRow(modal.row.id, values)
    setModal(null)
    setToast({ message: 'Row updated successfully!', type: 'success' })
  }

  const handleDelete = (row) => {
    if (window.confirm(`Delete "${row.expenseHead}"?`)) {
      deleteFundingRow(row.id)
      setToast({ message: 'Row deleted.', type: 'success' })
    }
  }

  return (
    <div className="page">
      <div className="table-page-header">
        <PageHeader
          pageNum={5}
          title="Funding Table"
          subtitle="Manage project expenses"
        />
        <button
          type="button"
          className="add-row-btn"
          onClick={() => setModal({ mode: 'create' })}
        >
          + Add Row
        </button>
      </div>

      <div className="table-wrapper">
        <table className="funding-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Expense Head</th>
              <th>Spent in USD</th>
              <th>To Be Spent in USD</th>
              <th>Total in USD</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-row">No expenses yet. Click "+ Add Row" to begin.</td>
              </tr>
            ) : (
              rows.map((row, idx) => (
                <tr key={row.id}>
                  <td>{idx + 1}</td>
                  <td>{row.expenseHead}</td>
                  <td>{formatUSD(row.spent)}</td>
                  <td>{formatUSD(row.toBeSpent)}</td>
                  <td>{formatUSD(row.total ?? calcRowTotal(row.spent, row.toBeSpent))}</td>
                  <td className="actions-cell">
                    <button
                      type="button"
                      className="icon-btn edit"
                      title="Edit"
                      onClick={() => setModal({ mode: 'edit', row })}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="icon-btn delete"
                      title="Delete"
                      onClick={() => handleDelete(row)}
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                        <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="total-row">
                <td colSpan={2}><strong>Total</strong></td>
                <td><span className="total-badge">{formatUSD(totals.spent)}</span></td>
                <td><span className="total-badge">{formatUSD(totals.toBeSpent)}</span></td>
                <td><span className="total-badge">{formatUSD(totals.total)}</span></td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {modal && (
        <RowModal
          mode={modal.mode}
          row={modal.row}
          onSave={modal.mode === 'create' ? handleCreate : handleUpdate}
          onClose={() => setModal(null)}
        />
      )}
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
