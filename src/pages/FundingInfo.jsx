import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { SaveButton, FormField, Toast } from '../components/PageHeader'

export default function FundingInfo() {
  const { data, updateSection } = useApp()
  const [form, setForm] = useState({ ...data.funding })
  const [toast, setToast] = useState(null)
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.mvpLink.trim()) next.mvpLink = 'MVP link is required'
    if (!form.founders.trim()) next.founders = 'Founders information is required'
    if (!form.fundingByFounders.trim()) next.fundingByFounders = 'Required'
    if (!form.fundingDeployed.trim()) next.fundingDeployed = 'Required'
    if (!form.fundingRequired.trim()) next.fundingRequired = 'Required'
    if (!form.purposeDescription.trim()) next.purposeDescription = 'Description is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    updateSection('funding', form)
    setToast({ message: 'Funding information saved!', type: 'success' })
  }

  return (
    <div className="page">
      <PageHeader
        pageNum={4}
        title="Funding Information"
        subtitle="Provide funding details for your project"
      />
      <form className="page-form" onSubmit={(e) => e.preventDefault()}>
        <FormField label="MVP Link" required error={errors.mvpLink}>
          <input
            type="url"
            placeholder="Type URL here"
            value={form.mvpLink}
            onChange={(e) => handleChange('mvpLink', e.target.value)}
          />
        </FormField>

        <FormField label="Founders" required error={errors.founders}>
          <textarea
            rows={4}
            placeholder="Add names, brief background"
            value={form.founders}
            onChange={(e) => handleChange('founders', e.target.value)}
          />
        </FormField>

        <div className="form-row two-col">
          <FormField label="Funding by Founders in USD" required error={errors.fundingByFounders}>
            <input
              type="number"
              min="0"
              placeholder="Type amount here"
              value={form.fundingByFounders}
              onChange={(e) => handleChange('fundingByFounders', e.target.value)}
            />
          </FormField>
          <FormField label="Funding by Investors in USD">
            <input
              type="number"
              min="0"
              placeholder="Type amount here"
              value={form.fundingByInvestors}
              onChange={(e) => handleChange('fundingByInvestors', e.target.value)}
            />
          </FormField>
        </div>

        <div className="form-row two-col">
          <FormField label="Funding Deployed in USD" required error={errors.fundingDeployed}>
            <input
              type="number"
              min="0"
              placeholder="Type amount here"
              value={form.fundingDeployed}
              onChange={(e) => handleChange('fundingDeployed', e.target.value)}
            />
          </FormField>
          <FormField label="Funding Required in USD" required error={errors.fundingRequired}>
            <input
              type="number"
              min="0"
              placeholder="Type amount here"
              value={form.fundingRequired}
              onChange={(e) => handleChange('fundingRequired', e.target.value)}
            />
          </FormField>
        </div>

        <FormField label="Funding Requirement Purpose Description" required error={errors.purposeDescription}>
          <textarea
            rows={5}
            placeholder="Type here as para"
            value={form.purposeDescription}
            onChange={(e) => handleChange('purposeDescription', e.target.value)}
          />
        </FormField>
      </form>
      <SaveButton onClick={handleSave} />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
