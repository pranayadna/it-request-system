'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { auth } from '@/lib/auth'

const approveRejectSchema = z.object({
  requestId: z.coerce.number(),
  newStatus: z.enum(['APPROVED', 'REJECTED']),
  comment: z.string().min(1, 'A comment is required for approval/rejection'),
})

export async function updateRequestStatus(formData: FormData) {
  // 1. Get session and check role
  const session = await auth()
  if (!session || (session.user.role !== 'MANAGER' && session.user.role !== 'IT_ADMIN')) {
    return { error: 'Unauthorized: Only Managers or IT Admins can approve requests.' }
  }

  const changedById = parseInt(session.user.id, 10)

  // 2. Validate form data
  const validatedData = approveRejectSchema.safeParse({
    requestId: formData.get('requestId'),
    newStatus: formData.get('newStatus'),
    comment: formData.get('comment'),
  })

  if (!validatedData.success) {
    return { error: validatedData.error.flatten().fieldErrors }
  }

  const { requestId, newStatus, comment } = validatedData.data

  // 3. Fetch the current request to enforce the State Machine
  const request = await prisma.request.findUnique({
    where: { id: requestId },
    include: { item: true, employee: true },
  })

  if (!request) { // return null
    return { error: 'Request not found.' }
  }

  // STATE MACHINE RULE: Can only approve/reject if it's currently PENDING_MANAGER
  if (request.status !== 'PENDING_MANAGER') {
    return { error: `Cannot update request. Current status is ${request.status}, expected PENDING_MANAGER.` }
  }

  // 4. THE MAGIC: Prisma Transaction
  // We must update the request AND create a history record at the exact same time.
  // If one fails, the other rolls back. This prevents corrupted data.
  try {
    await prisma.$transaction(async (tx) => {
      // A. Update the request status
      await tx.request.update({
        where: { id: requestId },
        data: { status: newStatus },
      })

      // B. Create the audit trail
      await tx.requestHistory.create({
        data: {
          requestId: requestId,
          changedById: changedById,
          oldStatus: request.status,
          newStatus: newStatus,
          comment: comment,
        },
      })
    })

    // 5. Revalidate paths for both the manager and the employee
    revalidatePath('/dashboard/manager')
    // revalidatePath('/dashboard')

    return { success: `Request successfully ${newStatus.toLowerCase()}!` }
  } catch (error) {
    console.error('Transaction failed:', error)
    return { error: 'Failed to update request. Please try again.' }
  }
}