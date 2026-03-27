import { useEffect, useMemo, useState } from 'react'
import { addFeedback, deleteFeedback, getFeedback } from './db'

const initialForm = {
  name: '',
  employeeId: '',
  feedback: ''
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState('')
  const [activeView, setActiveView] = useState('form')
  const [list, setList] = useState([])

  useEffect(() => {
    setList(getFeedback())
  }, [])

  const isFormValid = useMemo(() => {
    return form.name.trim() && form.employeeId.trim() && form.feedback.trim()
  }, [form])

  const handleChange = (ev) => {
    const { name, value } = ev.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!isFormValid) {
      setMessage('All fields are required.')
      return
    }

    addFeedback({
      name: form.name.trim(),
      employeeId: form.employeeId.trim(),
      feedback: form.feedback.trim(),
      createdAt: new Date().toISOString()
    })

    setForm(initialForm)
    setList(getFeedback())
    setMessage('Feedback submitted successfully.')
  }

  const handleDelete = (id) => {
    deleteFeedback(id)
    setList(getFeedback())
    setMessage('Feedback entry deleted.')
  }

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        ReactJs Feedback Form
        {message || (
          <form onSubmit={handleSubmit} className="space-y-4 border border-black p-4">
            <div>
              <label className="block text-sm font-semibold" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full border border-black px-2 py-1"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold" htmlFor="employeeId">
                Employee ID
              </label>
              <input
                id="employeeId"
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                className="mt-1 w-full border border-black px-2 py-1"
                placeholder="Enter employee ID"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold" htmlFor="feedback">
                Feedback
              </label>
              <textarea
                id="feedback"
                name="feedback"
                value={form.feedback}
                onChange={handleChange}
                rows={4}
                className="mt-1 w-full border border-black px-2 py-1"
                placeholder="Enter feedback"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full rounded-sm border border-black bg-black px-3 py-2 font-semibold text-white"
              >
                Submit Feedback
              </button>
            </div>
          </form>
        
        )}
      </div>
    </div>
  )
}

export default App