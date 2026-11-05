import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { FulfillButton } from './FulfillButton'

export default async function AdminRequestsPage() {
  const session = await auth()
  if (!session || session.user.role !== 'IT_ADMIN') {
    redirect('/unauthorized')
  }

  // Fetch only APPROVED requests waiting for fulfillment
  const approvedRequests = await prisma.request.findMany({
    where: { status: 'APPROVED' },
    include: {
      employee: true,
      item: true,
    },
    orderBy: { createdAt: 'asc' },
  })

  return (
    <div className="p-8">
      <h1 className="mb-6 text-2xl font-bold">IT Admin: Pending Fulfillments</h1>

      {approvedRequests.length === 0 ? (
        <p className="text-gray-500">No approved requests waiting for fulfillment.</p>
      ) : (
        <div className="space-y-4">
          {approvedRequests.map((req) => (
            <div key={req.id} className="flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
              <div>
                <h3 className="font-semibold">{req.item.name}</h3>
                <p className="text-sm text-gray-600">
                  For: <span className="font-medium">{req.employee.name}</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Approved by Manager. Current Stock: {req.item.availableStock}
                </p>
              </div>
              
              <FulfillButton requestId={req.id} itemName={req.item.name} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}