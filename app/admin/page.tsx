export default async function Admin() {
  return (
    <div>
      {/* Header */}
      <header className="flex justify-between p-6 flex-wrap bg-gray-900 border-b-2 border-b-stone-200">
        <div className="flex items-center gap-7">
          <div className="flex items-center gap-2.5">
            <div className="bg-white w-8 h-8 flex justify-center items-center rounded-lg">
              <svg
                height="18"
                width="18"
                viewBox="39.4 23 18 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="none"
                  stroke="#000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  transform="matrix(.75 0 0 .75 39.4 23)"
                >
                  <rect height="12" width="18" rx="2" x="3" y="4" />
                  <path d="M8 20h8m-4-4v4" />
                </g>
              </svg>
            </div>

            <h1 className="font-bold text-base text-white">Kit Desk</h1>

            <div className="bg-gray-800 text-stone-300 px-2 py-1 font-medium text-xs rounded-md">
              ADMIN
            </div>
          </div>

          <ul className="flex gap-5 text-sm font-medium">
            <li className="underline decoration-white decoration-2 underline-offset-8 text-white">
              Request
            </li>
            <li className="text-stone-400">Inventory</li>
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <a className="font-medium text-sm text-indigo-200 underline">
            Switch to employee view
          </a>
          <div className="bg-gray-800 w-9 h-9 rounded-full text-white font-semibold flex justify-center items-center text-sm">
            HW
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="h-full mb-16">
        <div className="flex justify-between mx-6 mt-8 mb-6">
          <div>
            <p className="font-medium text-xs tracking-wider uppercase text-gray-600">
              Approvals & fulfillment
            </p>
            <h1 className="font-bold text-3xl tracking-tight text-gray-900">
              Request queue
            </h1>
          </div>
          <p className="text-sm text-gray-600 max-w-105 self-end">
            Wed, Oct 7, 2026
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex gap-4 mx-6 mb-7">
          <div className="flex-1 bg-yellow-200 border border-stone-200 rounded-xl p-5">
            <p className="text-sm text-gray-600 font-medium mb-1.5">
              Awaiting Approval
            </p>
            <h1 className="text-4xl text-orange-900 font-bold">5</h1>
          </div>
          <div className="flex-1 bg-yellow-200 border border-stone-200 rounded-xl p-5">
            <p className="text-sm text-gray-600 font-medium mb-1.5">
              Approved, to fulfill
            </p>
            <h1 className="text-4xl text-orange-900 font-bold">2</h1>
          </div>
          <div className="flex-1 bg-yellow-200 border border-stone-200 rounded-xl p-5">
            <p className="text-sm text-gray-600 font-medium mb-1.5">
              Fulfilled this month
            </p>
            <h1 className="text-4xl text-orange-900 font-bold">18</h1>
          </div>
          <div className="flex-1 bg-yellow-200 border border-stone-200 rounded-xl p-5">
            <p className="text-sm text-gray-600 font-medium mb-1.5">
              Items low or out of stock
            </p>
            <h1 className="text-4xl text-orange-900 font-bold">3</h1>
          </div>
        </div>
      </main>
    </div>
  );
}
