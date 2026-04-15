import React from 'react';

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 gap-10">

      <div className="flex flex-col gap-4">

        <div className="flex justify-between p-4 rounded-xl shadow-md w-[350px] bg-green-100 text-green-700">
          <div>
            <h4 className="font-semibold">✅Payment processed</h4>
            <p className="text-sm opacity-80">Transaction ID: #14402</p>
          </div>
          <span className="font-bold cursor-pointer opacity-60 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl shadow-md w-[350px] bg-yellow-100 text-yellow-700">
          <div>
            <h4 className="font-semibold">⚠️Connection failed</h4>
            <p className="text-sm opacity-80">Check your Internet connection</p>
          </div>
          <span className="font-bold cursor-pointer opacity-60 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl shadow-md w-[350px] bg-blue-100 text-blue-700">
          <div>
            <h4 className="font-semibold">⬆️Update available</h4>
            <p className="text-sm opacity-80">Version 21.0 ready to install</p>
          </div>
          <span className="font-bold cursor-pointer opacity-60 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl shadow-md w-[350px] bg-red-100 text-red-700">
          <div>
            <h4 className="font-semibold">🛑Something went wrong</h4>
            <p className="text-sm opacity-80">Please try again later</p>
          </div>
          <span className="font-bold cursor-pointer opacity-60 hover:opacity-100">×</span>
        </div>

      </div>

      <div className="flex flex-col gap-4">

        <div className="flex justify-between p-4 rounded-xl border w-[350px] bg-white text-gray-700 border-green-300">
          <div>
            <h4 className="font-semibold">✅Payment processed</h4>
            <p className="text-sm text-gray-500">Transaction ID: #14402</p>
          </div>
          <span className="font-bold cursor-pointer opacity-50 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl border w-[350px] bg-white text-gray-700 border-yellow-300">
          <div>
            <h4 className="font-semibold">⚠️Connection failed</h4>
            <p className="text-sm text-gray-500">Check your Internet connection</p>
          </div>
          <span className="font-bold cursor-pointer opacity-50 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl border w-[350px] bg-white text-gray-700 border-blue-300">
          <div>
            <h4 className="font-semibold">⬆️Update available</h4>
            <p className="text-sm text-gray-500">Version 21.0 ready to install</p>
          </div>
          <span className="font-bold cursor-pointer opacity-50 hover:opacity-100">×</span>
        </div>

        <div className="flex justify-between p-4 rounded-xl border w-[350px] bg-white text-gray-700 border-red-300">
          <div>
            <h4 className="font-semibold">🛑Something went wrong</h4>
            <p className="text-sm text-gray-500">Please try again later</p>
          </div>
          <span className="font-bold cursor-pointer opacity-50 hover:opacity-100">×</span>
        </div>

      </div>

    </div>
  );
}
export default App;