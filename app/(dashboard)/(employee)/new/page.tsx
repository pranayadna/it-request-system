import PageTitle from "@/components/layout/PageTitle";

export default function Employee() {
  return (
    <div className="">
      {/* Header */}
      <header className="flex justify-between p-6 flex-wrap bg-white border-b-2 border-b-stone-200">
        <div className="flex items-center gap-7">
          <div className="flex items-center gap-2.5">
            <div className="bg-gray-900 w-8 h-8 flex justify-center items-center rounded-lg">
              <svg
                height="18"
                width="18"
                viewBox="39.4 23 18 18"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g
                  fill="none"
                  stroke="#FFF"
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

            <h1 className="font-bold text-base text-gray-900">Kit Desk</h1>
          </div>

          <ul className="flex gap-5 text-sm font-medium">
            <li className="underline decoration-gray-900 decoration-2 underline-offset-8 text-gray-900">
              Catalog
            </li>
            <li className="text-gray-600">My Request</li>
          </ul>
        </div>

        <div className="flex items-center gap-3">
          <a className="font-medium text-sm text-blue-600 underline">
            Switch to admin view
          </a>
          <div className="bg-blue-100 w-9 h-9 rounded-full text-blue-900 font-semibold flex justify-center items-center text-sm">
            AR
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="h-full mb-16">
        {/* <div className="flex justify-between mx-6 mt-8 mb-6">
          <div>
            <p className="font-medium text-xs tracking-wider uppercase text-gray-600">
              Equipment Catalog
            </p>
            <h1 className="font-bold text-3xl tracking-tight text-gray-900">
              What do you need?
            </h1>
          </div>
          <p className="text-sm text-gray-600 max-w-105 self-end">
            Requests go to your manager first, then IT prepares the device.
            Stock updates as items are handed out.
          </p>
        </div> */}
        <PageTitle
          eyebrow="EQUIPMENT CATALOG"
          title="What do you need?"
          description="Requests go to your manager first, then IT prepares the device. Stock updates as items are handed out."
        />

        {/* Notification */}
        <div className="flex items-center text-sm text-white gap-2.5 bg-gray-900 px-4 py-3 mb-5 mx-6 rounded-xl ">
          <svg
            height="18"
            width="18"
            viewBox="40 195.8 18 18"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g mask="url(#a)">
              <mask id="a">
                <path d="M40 195.8h18v18H40z" fill="#fff" />
              </mask>
              <path
                d="M43.75 204.8l3.75 3.75 7.5-7.5"
                fill="none"
                stroke="#8FE0AE"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7999999999999998"
              />
            </g>
          </svg>
          <p>REQ-1049 submitted. Your manager has been notified.</p>
        </div>

        <div className="flex">
          <div>
            <div className="flex gap-2 flex-wrap mx-6 mt-6">
              <button className="max-w-full h-11 bg-gray-900 text-white rounded-lg px-4 font-medium text-xs">
                All <span className="opacity-70 font-medium text-xs">7</span>
              </button>
              <button className="max-w-full h-11 bg-white text-gray-900 border-2 border-stone-200 rounded-lg px-4 font-medium text-xs">
                Laptops{" "}
                <span className="opacity-70 font-medium text-xs">3</span>
              </button>
              <button className="max-w-full h-11 bg-white text-gray-900 border-2 border-stone-200 rounded-lg px-4 font-medium text-xs">
                Monitors{" "}
                <span className="opacity-70 font-medium text-xs">2</span>
              </button>
              <button className="max-w-full h-11 bg-white text-gray-900 border-2 border-stone-200 rounded-lg px-4 font-medium text-xs">
                Phones <span className="opacity-70 font-medium text-xs">2</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-3.5 ml-6 mt-5">
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    height="64"
                    width="64"
                    viewBox="125.925 296.4 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      fill="none"
                      stroke="#4A4D55"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                      transform="translate(125.925 296.4) scale(2.66667)"
                    >
                      <rect height="11" width="16" rx="1.5" x="4" y="5" />
                      <path d="M2 19h20" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    height="64"
                    width="64"
                    viewBox="125.925 296.4 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      fill="none"
                      stroke="#4A4D55"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                      transform="translate(125.925 296.4) scale(2.66667)"
                    >
                      <rect height="11" width="16" rx="1.5" x="4" y="5" />
                      <path d="M2 19h20" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-stone-200 w-full h-11 rounded-lg text-gray-500 mt-4">
                  Unavailable
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    height="64"
                    width="64"
                    viewBox="125.925 296.4 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      fill="none"
                      stroke="#4A4D55"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                      transform="translate(125.925 296.4) scale(2.66667)"
                    >
                      <rect height="11" width="16" rx="1.5" x="4" y="5" />
                      <path d="M2 19h20" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    viewBox="977.375 296.4 64 64"
                  >
                    <g
                      transform="matrix(2.66667 0 0 2.66667 977.375 296.4)"
                      fill="none"
                      stroke="rgb(74, 77, 85)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                    >
                      <rect x="2" y="3" width="20" height="13" rx="1.5" />
                      <path d="M8 21h8M12 16v5" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    height="64"
                    width="64"
                    viewBox="125.925 296.4 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      fill="none"
                      stroke="#4A4D55"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                      transform="translate(125.925 296.4) scale(2.66667)"
                    >
                      <rect height="11" width="16" rx="1.5" x="4" y="5" />
                      <path d="M2 19h20" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    viewBox="409.65 625.6 64 64"
                  >
                    <g
                      transform="matrix(2.66667 0 0 2.66667 409.65 625.6)"
                      fill="none"
                      stroke="rgb(74, 77, 85)"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                    >
                      <rect x="7" y="2" width="10" height="20" rx="2" />
                      <path d="M11 18h2" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
              <div className="max-w-full bg-white border border-stone-200 rounded-lg p-5">
                <div className="w-56.5 h-30 bg-stone-100 rounded-lg flex justify-center items-center">
                  <svg
                    height="64"
                    width="64"
                    viewBox="125.925 296.4 64 64"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g
                      fill="none"
                      stroke="#4A4D55"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.3"
                      transform="translate(125.925 296.4) scale(2.66667)"
                    >
                      <rect height="11" width="16" rx="1.5" x="4" y="5" />
                      <path d="M2 19h20" />
                    </g>
                  </svg>
                </div>
                <p className="font-semibold text-base text-gray-900 mt-3.5">
                  MacBook Pro 14″ (M4)
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  16 GB RAM · 512 GB SSD
                </p>
                <div className="bg-green-100 max-w-fit px-2 py-1 rounded-md mt-4">
                  <p className="text-xs text-green-900">6 in stock</p>
                </div>
                <button className="bg-blue-700 w-full h-11 rounded-lg text-white mt-4">
                  Request
                </button>
              </div>
            </div>
          </div>

          <aside className="w-85 shrink-0 h-fit mt-6 mr-6">
            <div className="bg-white rounded-xl border border-stone-200 p-5 mb-5">
              <h2 className="font-semibold text-lg text-gray-900">
                New Request
              </h2>

              <form className="mt-4 space-y-4">
                <div>
                  <p>Dell UltraSharp 27 4K</p>
                  <p>27″ · USB-C hub · 3840×2160</p>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="reason"
                    className="block text-sm font-medium text-gray-900 mb-1.5"
                  >
                    Why do you need it?
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    rows={4}
                    required
                    placeholder="e.g. My current monitor is failing and I work with design files daily"
                    className="w-full resize-none rounded-lg border border-stone-200 px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="needed-by"
                    className="block text-sm font-medium text-gray-900 mb-1.5"
                  >
                    Needed by
                  </label>
                  <input
                    type="date"
                    id="needed-by"
                    name="neededBy"
                    required
                    className="..."
                  />
                </div>

                <button
                  type="submit"
                  className="bg-blue-700 w-full h-11 rounded-lg text-white"
                >
                  Submit request
                </button>
              </form>

              {/* When no request */}
              <p className="text-sm text-gray-600 mt-3.5">
                Pick an item from the catalog to start a request.
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-xl p-5.5">
              <div className="flex justify-between items-center mb-3.5">
                <h2 className="text-lg text-gray-900 font-semibold">
                  My active requests
                </h2>
                <p className="text-xs text-gray-600 font-medium">3 open</p>
              </div>

              <div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="flex justify-between">
                    <div className="">
                      <h3 className="font-semibold text-sm text-gray-900">
                        Pixel 9
                      </h3>
                      <p className="text-xs text-gray-600 font-medium">
                        REQ-1049 . Oct 7, 2026
                      </p>
                    </div>
                    <div className="bg-orange-100 text-xs font-semibold text-orange-900 rounded-full px-2.5 py-1 flex items-center">
                      Pending
                    </div>
                  </div>

                  <div className="flex items-center gap-2 my-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-700"></div>
                      <p className="text-xs font-medium text-gray-900">
                        Submitted
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Approved
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Fullfilled
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Waiting for manager approval.
                  </p>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="flex justify-between">
                    <div className="">
                      <h3 className="font-semibold text-sm text-gray-900">
                        Pixel 9
                      </h3>
                      <p className="text-xs text-gray-600 font-medium">
                        REQ-1049 . Oct 7, 2026
                      </p>
                    </div>
                    <div className="bg-orange-100 text-xs font-semibold text-orange-900 rounded-full px-2.5 py-1 flex items-center">
                      Pending
                    </div>
                  </div>

                  <div className="flex items-center gap-2 my-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-700"></div>
                      <p className="text-xs font-medium text-gray-900">
                        Submitted
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Approved
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Fullfilled
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Waiting for manager approval.
                  </p>
                </div>
                <div className="border border-stone-200 rounded-xl p-4">
                  <div className="flex justify-between">
                    <div className="">
                      <h3 className="font-semibold text-sm text-gray-900">
                        Pixel 9
                      </h3>
                      <p className="text-xs text-gray-600 font-medium">
                        REQ-1049 . Oct 7, 2026
                      </p>
                    </div>
                    <div className="bg-orange-100 text-xs font-semibold text-orange-900 rounded-full px-2.5 py-1 flex items-center">
                      Pending
                    </div>
                  </div>

                  <div className="flex items-center gap-2 my-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-700"></div>
                      <p className="text-xs font-medium text-gray-900">
                        Submitted
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Approved
                      </p>
                    </div>
                    <div className="bg-stone-800 w-2 h-0.5"></div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-700"></div>
                      <p className="text-xs font-medium text-gray-600">
                        Fullfilled
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    Waiting for manager approval.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
