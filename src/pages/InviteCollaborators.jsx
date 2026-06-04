import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { SaveButton, FormField, Toast } from '../components/PageHeader'
import { parseEmails } from '../utils/constants'

const INVITE_FIELDS = [
  { key: 'thinkers', label: 'Invite Thinkers' },
  { key: 'mentors', label: 'Invite Mentors' },
  { key: 'projectPlanners', label: 'Invite Project Planners' },
  { key: 'potentialInvestors', label: 'Invite Potential Investors' },
]

function EnvelopeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  )
}

export default function InviteCollaborators() {
  const { data, updateSection } = useApp()
  const [form, setForm] = useState({ ...data.collaborators })
  const [toast, setToast] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSave = () => {
    updateSection('collaborators', form)

    const allEmails = INVITE_FIELDS.flatMap(({ key }) => parseEmails(form[key]))
    const unique = [...new Set(allEmails)]

    if (unique.length > 0) {
      setToast({
        message: `Saved! Invitation emails would be sent to ${unique.length} recipient(s): ${unique.join(', ')}`,
        type: 'success',
      })
    } else {
      setToast({ message: 'Collaborator invites saved!', type: 'success' })
    }
  }

  return (
    <div className="page">
      <PageHeader
        pageNum={6}
        title="Invite Collaborators"
        subtitle="Invite team members and stakeholders to collaborate"
      />
      <form className="page-form" onSubmit={(e) => e.preventDefault()}>
        {INVITE_FIELDS.map(({ key, label }) => (
          <FormField key={key} label={label}>
            <div className="input-with-icon">
              <input
                type="text"
                placeholder="Add email ids (comma-separated)"
                value={form[key]}
                onChange={(e) => handleChange(key, e.target.value)}
              />
              <span className="field-icon"><EnvelopeIcon /></span>
            </div>
          </FormField>
        ))}
      </form>

      <div className="info-banner">
        Once saved, email will go to the respective persons to view your project and collaborate with the user.
      </div>

      <SaveButton onClick={handleSave} />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
