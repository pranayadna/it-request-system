'use client'

import { useState } from 'react'
import { updateRequestStatus } from '@/app/actions/manager'

interface ApprovalFormProps {
  requestId: number
}

export function ApprovalForm({ requestId }: ApprovalFormProps) {
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, status: 'APPROVED' | 'REJECTED') => {
    e.preventDefault()
    if (!comment.trim()) {
      setMessage('Please provide a comment before approving or rejecting.')
      return
    }

    setIsLoading(true)
    setMessage('')

    const formData = new FormData()
    formData.append('requestId', requestId.toString())
    formData.append('newStatus', status)
    formData.append('comment', comment)

    const result = await updateRequestStatus(formData)

    if (result.error) {
      setMessage(result.error)
    } else if (result.success) {
      setMessage(result.success)
      setComment('') // Clear form on success
    }
    
    setIsLoading(false)
  }

  return (
    <form className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700">Manager Comment (Required)</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={2}
          className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
          placeholder="e.g., Approved for new hire setup."
          required
        />
      </div>

      {message && (
        <p className={`text-sm ${message.includes('Failed') || message.includes('Unauthorized') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={(e) => handleSubmit(e, 'APPROVED')}
          disabled={isLoading}
          className="flex-1 rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Processing...' : 'Approve Request'}
        </button>
        <button
          type="button"
          onClick={(e) => handleSubmit(e, 'REJECTED')}
          disabled={isLoading}
          className="flex-1 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:bg-gray-400"
        >
          {isLoading ? 'Processing...' : 'Reject Request'}
        </button>
      </div>
    </form>
  )
}