import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHeader, { SaveButton, Toast } from '../components/PageHeader'

const STAGES = [
  {
    key: 'empathize',
    num: 1,
    title: 'Empathize',
    color: 'purple',
    description:
      "This initial stage focuses on gaining a deep understanding of the users' needs, challenges, and experiences through observation and engagement",
  },
  {
    key: 'define',
    num: 2,
    title: 'Define',
    color: 'green',
    description:
      'The information gathered during the Empathize stage is used to articulate a clear, human-centered problem statement',
  },
  {
    key: 'idea',
    num: 3,
    title: 'Idea',
    color: 'yellow',
    description:
      'This stage involves brainstorming a wide range of potential solutions to the defined problem, encouraging creative and unconventional thinking',
  },
  {
    key: 'prototype',
    num: 4,
    title: 'Prototype',
    color: 'blue',
    description:
      'Selected ideas are transformed into tangible forms, such as models, sketches, or mock-ups, to allow for hands-on experimentation',
  },
  {
    key: 'test',
    num: 5,
    title: 'Test',
    color: 'red',
    description:
      'Prototypes are presented to target users to gather feedback, identify areas for improvement, and refine the solution',
  },
]

export default function DesignThinking() {
  const { data, updateSection } = useApp()
  const [form, setForm] = useState({ ...data.designThinking })
  const [toast, setToast] = useState(null)

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    updateSection('designThinking', form)
    setToast({ message: 'Design thinking data saved!', type: 'success' })
  }

  return (
    <div className="page">
      <PageHeader
        pageNum={3}
        title="Design Thinking"
        subtitle="Follow the design thinking process for your project"
      />
      <div className="design-stages">
        {STAGES.map((stage) => (
          <div key={stage.key} className="design-stage">
            <div className="stage-header">
              <span className={`stage-badge stage-${stage.color}`}>{stage.num}</span>
              <div>
                <h3 className="stage-title">{stage.title}</h3>
                <p className="stage-desc">{stage.description}</p>
              </div>
            </div>
            <textarea
              rows={3}
              placeholder="Enter data here..."
              value={form[stage.key]}
              onChange={(e) => handleChange(stage.key, e.target.value)}
            />
          </div>
        ))}
      </div>
      <SaveButton onClick={handleSave} />
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  )
}
