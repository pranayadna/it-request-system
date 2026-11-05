'use client'

import { useState, useEffect } from 'react'
import { createRequest } from '@/app/actions/request'
import { getAvailableItems } from '@/app/actions/inventory'
import { InventoryItem } from '../generated/prisma/client'

export function RequestForm() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Fetch available items on mount
  useEffect(() => {
    getAvailableItems().then(setItems)
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')
    setErrors(null)

    try {
      const formData = new FormData(e.currentTarget)
      const result = await createRequest(formData)

      if (result?.error) {
        setErrors(result.error)
      } else if (result?.success) {
        setMessage(result.success)
        e.currentTarget.reset()
      }
    } catch (err) {
      setMessage('An unexpected error occurred.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-md rounded-lg border border-gray-200 bg-white p-6">
      <h2 className="mb-4 text-xl font-semibold">Request an Item</h2>

      {message && (
        <div className="mb-4 rounded bg-green-100 p-3 text-green-700">{message}</div>
      )}

      {errors && (
        <div className="mb-4 rounded bg-red-100 p-3 text-red-700">
          {typeof errors === 'string' ? errors : JSON.stringify(errors)}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Select Item</label>
          <select name="itemId" className="w-full rounded border p-2" required>
            <option value="">Choose an item...</option>
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.category}) - {item.availableStock} available
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Justification</label>
          <textarea
            name="justification"
            rows={4}
            className="w-full rounded border p-2"
            placeholder="Explain why you need this item..."
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Submitting...' : 'Submit Request'}
        </button>
      </form>
    </div>
  )
}