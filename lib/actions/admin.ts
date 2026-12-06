'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { auth } from '@/lib/auth'

const fulfillSchema = z.object({
  requestId: z.coerce.number(),
})

export async function fulfillRequest(formData: FormData) {
  // 1. Get session and check role (Only IT_ADMIN can fulfill)
  const session = await auth()
  if (!session || session.user.role !== 'IT_ADMIN') {
    return { error: 'Unauthorized: Only IT Admins can fulfill requests.' }
  }

  const changedById = parseInt(session.user.id, 10)

  // 2. Validate form data
  const validatedData = fulfillSchema.safeParse({
    requestId: formData.get('requestId'),
  })

  if (!validatedData.success) {
    return { error: 'Invalid request data.' }
  }

  const { requestId } = validatedData.data

  // 3. Fetch the request and its item to check current state
  const request = await prisma.request.findUnique({
    where: { id: requestId },
    include: { item: true },
  })

  if (!request) {
    return { error: 'Request not found.' }
  }

  // STATE MACHINE RULE: Can only fulfill if it's currently APPROVED
  if (request.status !== 'APPROVED') {
    return { error: `Cannot fulfill. Status is ${request.status}, expected APPROVED.` }
  }

  // INVENTORY RULE: Cannot fulfill if stock is 0
  if (request.item.availableStock <= 0) {
    return { error: `Cannot fulfill. "${request.item.name}" is out of stock.` }
  }

  // 4. THE MAGIC: Prisma Transaction (Updating TWO different models)
  try {
    await prisma.$transaction(async (tx) => {
      // A. Update the request status to FULFILLED
      await tx.request.update({
        where: { id: requestId },
        data: { status: 'FULFILLED' },
      })

      // B. Decrement the available stock by 1
      await tx.inventoryItem.update({
        where: { id: request.itemId },
        data: { 
          availableStock: { decrement: 1 } // 🪄 Prisma's built-in atomic decrement!
        },
      })

      // C. Create the audit trail
      await tx.requestHistory.create({
        data: {
          requestId: requestId,
          changedById: changedById,
          oldStatus: request.status,
          newStatus: 'FULFILLED',
          comment: 'Request fulfilled by IT Admin.',
        },
      })
    })

    // 5. Revalidate paths
    revalidatePath('/admin/requests')
    revalidatePath('/fulfillments')
    revalidatePath('/dashboard') // So the employee sees it's fulfilled

    return { success: 'Request fulfilled and inventory updated!' }
  } catch (error) {
    console.error('Fulfillment transaction failed:', error)
    return { error: 'Failed to fulfill request. Please try again.' }
  }
}