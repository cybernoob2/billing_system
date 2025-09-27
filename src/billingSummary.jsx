function billingSummary() {
    return (
        <div className="Summary">
           <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Billing Summary
           </h2>
           <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Current Bill</p>
                <p className="text-3xl font-bold text-gray-900">$59.99</p>
              </div>
              <div className="mt-4 md:mt-0 flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-lg">
                <span className="text-sm font-medium">
                  Due in 8 days (May 25, 2023)
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Plan</p>
            <p className="font-medium text-gray-900">Fiber Ultra</p>
            <p className="text-xs text-gray-500 mt-1">300 Mbps</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Billing Period</p>
            <p className="font-medium text-gray-900">Apr 26 - May 25</p>
            <p className="text-xs text-gray-500 mt-1">Monthly billing</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Account Status</p>
            <div className="flex items-center">
              <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
              <p className="font-medium text-gray-900">Active</p>
            </div>
            <p className="text-xs text-gray-500 mt-1">Since Jan 15, 2023</p>
          </div>
        </div>
           
        </div>
    );
}
export default billingSummary;