// components/booking/CancellationPolicy.tsx
import React from 'react';

const CancellationPolicy = () => {
  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      {/* Cancellation Policy Section */}
      <h2 className="text-xl font-semibold mb-4">Cancellation policy</h2>
      <div className="mb-6">
        <p className="text-gray-700 mb-2">
          <span className="font-medium">Free cancellation before Aug 23.</span> Cancel before check-in on Aug 24 for a partial refund.
        </p>
        <p className="text-sm text-gray-500">
          Learn more about cancellation policies
        </p>
      </div>

      {/* Ground Rules Section */}
      <h2 className="text-xl font-semibold mb-4">Ground Rules</h2>
      <div className="space-y-3">
        <div className="flex items-start">
          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
          <p className="text-gray-700">Follow the house rules</p>
        </div>
        <div className="flex items-start">
          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
          <p className="text-gray-700">Treat your Host's home like your own</p>
        </div>
        <div className="flex items-start">
          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
          <p className="text-gray-700">Check-in time: 3:00 PM - 9:00 PM</p>
        </div>
        <div className="flex items-start">
          <div className="w-2 h-2 bg-gray-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
          <p className="text-gray-700">Check-out time: 11:00 AM</p>
        </div>
      </div>

      {/* Important Notice */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-yellow-600">⚠️</span>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Important to know
            </h3>
            <p className="text-sm text-yellow-700 mt-1">
              By selecting the button below, I agree to the Host's House Rules, 
              Ground rules for guests, and that Airbnb can charge my payment method 
              if I'm responsible for damage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CancellationPolicy;