import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { SaveButton, FormField, Toast } from '../components/PageHeader'
import { COUNTRIES, GENDERS } from '../utils/constants'

export default function UserProfile() {
  const { data, updateSection } = useApp()
  const [form, setForm] = useState({ ...data.profile })
  const [toast, setToast] = useState(null)
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleRetypePassword = () => {
    const pwd = prompt('Retype your password:')
    if (pwd !== null) handleChange('password', pwd)
  }

  const validate = () => {
    const next = {}
    if (!form.firstName.trim()) next.firstName = 'First name is required'
    if (!form.gender) next.gender = 'Please select gender'
    if (!form.dateOfBirth) next.dateOfBirth = 'Date of birth is required'
    if (!form.country) next.country = 'Please select a country'
    if (!form.email.trim()) next.email = 'Email is required'
    if (!form.password) next.password = 'Password is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    updateSection('profile', form)
    setToast({ message: 'Profile saved successfully!', type: 'success' })
  }

  return (
    <div className="page">
      <PageHeader
        pageNum={1}
        title="User Profile"
        subtitle="Update your profile information"
      />
      <form className="page-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-row two-col">
          <FormField label="First Name" required error={errors.firstName}>
            <input
              type="text"
              placeholder="Enter name"
              value={form.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
            />
          </FormField>
          <FormField label="Last Name" optional>
            <input
              type="text"
              placeholder="Enter name"
              value={form.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
            />
          </FormField>
        </div>

        <div className="form-row two-col">
          <FormField label="Gender" required error={errors.gender}>
            <select
              value={form.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
            >
              <option value="">Select Gender</option>
              {GENDERS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </FormField>
          <FormField label="Date of Birth" required error={errors.dateOfBirth}>
            <input
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => handleChange('dateOfBirth', e.target.value)}
            />
          </FormField>
        </div>

        <FormField label="Country" required error={errors.country}>
          <select
            value={form.country}
            onChange={(e) => handleChange('country', e.target.value)}
          >
            <option value="">Select Country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </FormField>

        <FormField label="Email" required error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="user@example.com"
          />
        </FormField>

        <FormField label="Password" required error={errors.password}>
          <div className="input-with-btn">
            <input
              type="password"
              value={form.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="Enter password"
            />
            <button type="button" className="inline-btn" onClick={handleRetypePassword}>
              Retype
            </button>
          </div>
        </FormField>
      </form>
      <SaveButton onClick={handleSave} />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
