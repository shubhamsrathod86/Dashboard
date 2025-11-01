import React from 'react'

const Dashboard = () => {
    return (
        <div className="p-4 bg-gray-50 min-h-full">
            <div className="max-w-sm w-full bg-white rounded-lg shadow-sm p-4 md:p-6">
                {/* Profit Section */}
                <div className="flex justify-between border-gray-200 border-b pb-3">
                    <dl>
                        <dt className="text-base font-normal text-gray-600 pb-1">Profit</dt>
                        <dd className="leading-none text-3xl font-bold text-gray-900">$5,405</dd>
                    </dl>
                    <div>
                        <span className="bg-green-100 text-green-800 text-xs font-medium inline-flex items-center px-2.5 py-1 rounded-md">
                            <svg className="w-3 h-3 mr-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 14">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13V1m0 0L1 5m4-4 4 4"/>
                            </svg>
                            Profit rate 23.5%
                        </span>
                    </div>
                </div>

                {/* Income/Expense Grid */}
                <div className="grid grid-cols-2 py-3">
                    <dl>
                        <dt className="text-base font-normal text-gray-600 pb-1">Income</dt>
                        <dd className="leading-none text-xl font-bold text-green-600">$23,635</dd>
                    </dl>
                    <dl>
                        <dt className="text-base font-normal text-gray-600 pb-1">Expense</dt>
                        <dd className="leading-none text-xl font-bold text-red-600">-$18,230</dd>
                    </dl>
                </div>

                {/* Chart Section */}
                <div id="bar-chart" className="mt-2"></div>

                {/* Footer Section */}
                <div className="grid grid-cols-1 items-center border-gray-200 border-t justify-between">
                    <div className="flex justify-between items-center pt-5">
                        <button
                            id="dropdownDefaultButton"
                            data-dropdown-toggle="lastDaysdropdown"
                            data-dropdown-placement="bottom"
                            className="text-sm font-medium text-gray-600 hover:text-gray-900 inline-flex items-center"
                            type="button">
                            Last 6 months
                            <svg className="w-2.5 h-2.5 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m1 1 4 4 4-4"/>
                            </svg>
                        </button>

                        <a
                            href="#"
                            className="uppercase text-sm font-semibold inline-flex items-center rounded-lg text-blue-600 hover:text-blue-700 hover:bg-gray-100 px-3 py-2">
                            Revenue Report
                            <svg className="w-2.5 h-2.5 ml-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m1 9 4-4-4-4"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard