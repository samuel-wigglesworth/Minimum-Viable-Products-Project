import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { SaveButton, FormField, Toast } from '../components/PageHeader'

const MAX_SYNOPSIS = 2000

export default function AddProject() {
  const { data, updateSection } = useApp()
  const [form, setForm] = useState({ ...data.project })
  const [toast, setToast] = useState(null)
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    if (field === 'synopsis' && value.length > MAX_SYNOPSIS) return
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Project name is required'
    if (!form.synopsis.trim()) next.synopsis = 'Project synopsis is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    updateSection('project', form)
    setToast({ message: 'Project saved successfully!', type: 'success' })
  }

  return (
    <div className="page">
      <PageHeader
        pageNum={2}
        title="Add Project"
        subtitle="Create a new project"
      />
      <form className="page-form" onSubmit={(e) => e.preventDefault()}>
        <FormField label="Project Name" required error={errors.name}>
          <input
            type="text"
            placeholder="Add name here"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </FormField>

        <FormField label="Project Synopsis" required error={errors.synopsis}>
          <div className="synopsis-box">
            <p className="synopsis-hint">
              Provide:
              <br />1. What problem your MVP is solving
              <br />2. Who are your targeted customer base?
              <br />3. Standout features
            </p>
            <textarea
              rows={8}
              placeholder="Type here as para"
              value={form.synopsis}
              onChange={(e) => handleChange('synopsis', e.target.value)}
            />
            <span className="char-count">{form.synopsis.length}/{MAX_SYNOPSIS}</span>
          </div>
        </FormField>
      </form>
      <SaveButton onClick={handleSave} />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
