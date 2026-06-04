export default function PageHeader({ pageNum, title, subtitle }) {
  return (
    <header className="page-header">
      <span className="page-label">PAGE {pageNum}</span>
      <h1 className="page-title">{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
    </header>
  )
}

export function SaveButton({ onClick, disabled, label = 'SAVE' }) {
  return (
    <div className="save-bar">
      <button type="button" className="save-btn" onClick={onClick} disabled={disabled}>
        {label}
      </button>
    </div>
  )
}

export function FormField({ label, required, optional, children, error }) {
  return (
    <div className="form-field">
      <label className="field-label">
        {label}
        {required && <span className="required"> *</span>}
        {optional && <span className="optional"> (Optional)</span>}
      </label>
      {children}
      {error && <span className="field-error">{error}</span>}
    </div>
  )
}

export function Toast({ message, type, onClose }) {
  if (!message) return null
  return (
    <div className={`toast toast-${type}`} role="alert">
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Close">&times;</button>
    </div>
  )
}
