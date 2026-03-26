import React, { useState } from 'react';
import { CheckCircle2, Clock, Search } from 'lucide-react';

function TrackRequest() {
  const [requestId, setRequestId] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <form onSubmit={handleSearch} className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Request ID
            </label>
            <input
              type="text"
              value={requestId}
              onChange={(e) => setRequestId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter your request ID"
              required
            />
          </div>
          <button
            type="submit"
            className="self-end bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>
      </div>

      {searched && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="border-b border-gray-200 pb-4 mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Request Details
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Request ID: <span className="font-medium">{requestId}</span>
            </p>
          </div>

          <div className="space-y-8">
            {/* Status Timeline */}
            <div className="relative">
              <div className="absolute left-8 top-0 h-full w-0.5 bg-gray-200" />
              <div className="space-y-8">
                <div className="relative flex items-center">
                  <div className="absolute left-0 w-16 text-xs text-gray-500">
                    15 Mar
                  </div>
                  <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-green-100 ml-16">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="font-medium">Request Submitted</div>
                    <div className="text-sm text-gray-500">
                      Your request has been received and assigned to our team.
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center">
                  <div className="absolute left-0 w-16 text-xs text-gray-500">
                    16 Mar
                  </div>
                  <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100 ml-16">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="font-medium">In Progress</div>
                    <div className="text-sm text-gray-500">
                      Our team is currently working on your request.
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center opacity-50">
                  <div className="absolute left-0 w-16 text-xs text-gray-500">
                    Pending
                  </div>
                  <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 ml-16">
                    <CheckCircle2 className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="font-medium">Request Resolved</div>
                    <div className="text-sm text-gray-500">
                      Your request has been completed.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-gray-500">Request Type</div>
                <div className="mt-1">Water Supply</div>
              </div>
              <div>
                <div className="font-medium text-gray-500">Priority</div>
                <div className="mt-1">High</div>
              </div>
              <div>
                <div className="font-medium text-gray-500">Location</div>
                <div className="mt-1">123 Main Street</div>
              </div>
              <div>
                <div className="font-medium text-gray-500">Assigned To</div>
                <div className="mt-1">Water Department</div>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-6">
              <h3 className="font-medium text-gray-800 mb-4">Updates</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div className="font-medium">Maintenance Team</div>
                    <div className="text-xs text-gray-500">2 hours ago</div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Team has been dispatched to the location. Expected resolution
                    time: 2-3 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrackRequest