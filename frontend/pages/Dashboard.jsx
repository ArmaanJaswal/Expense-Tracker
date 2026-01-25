import React from "react";
import ExpenseChart from "../components/expenseChart";
import CategoryBreakdown from "../components/categoryBreakdown";

const Dashboard = () => {
  return (
    <div className="flex h-screen w-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      
      {/* Sidebar */}
      <div className="w-1/5 min-w-[220px] bg-amber-100/70 backdrop-blur-lg p-6 flex flex-col justify-between shadow-lg">
        <div className="space-y-6">
          <h1 className="font-bold text-2xl font-serif text-gray-800">
            Trackify
          </h1>

          <img
            className="h-24 w-24 rounded-full border object-cover"
            src="https://www.wallsnapy.com/img_gallery/cartoon-rabbit-dp-for-whatsapp-9342829.jpg"
            alt="profile"
          />

          <div className="flex flex-col space-y-3">
            <button className="text-left font-medium text-lg text-rose-600">
              Dashboard
            </button>
            <button className="text-left font-medium text-lg text-gray-700 hover:text-rose-500 transition">
              Transactions
            </button>
          </div>
        </div>

        <button className="font-medium text-lg text-left text-gray-700 hover:text-rose-600 transition">
          Log Out
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-hidden">
        <div className="flex gap-6 h-full">
          
          {/* Data Card */}
          <div className="bg-white rounded-xl p-6 flex-1 shadow-lg flex flex-col gap-6">
            <h1 className="font-bold text-2xl font-serif text-gray-800">
              Welcome Back 👋
            </h1>

            {/* Balance Card */}
            <div className="bg-gradient-to-r from-rose-400 to-orange-400 text-white rounded-xl p-5 flex justify-between items-center">
              <div>
                <h3 className="text-sm opacity-90">
                  Available Balance
                </h3>
                <h2 className="text-3xl font-bold mt-2">
                  ₹ 3,21,999
                </h2>
                <p className="text-xs opacity-80 mt-1">
                  Your Balance Card
                </p>
              </div>

              <div className="bg-white/20 px-4 py-2 rounded-lg text-sm font-semibold">
                Total Spent: ₹ 45,230
              </div>
            </div>

            {/* Recent Payments */}
            <div className="flex flex-col gap-4">
              <h2 className="font-bold text-xl text-gray-800">
                Recent Payments
              </h2>

              {["Groceries", "Electricity Bill", "Netflix"].map(
                (item, index) => (
                  <div
                    key={index}
                    className="bg-amber-50 rounded-lg p-4 flex justify-between items-center"
                  >
                    <div>
                      <h4 className="font-semibold">{item}</h4>
                      <p className="text-sm text-gray-500">
                        09-12-2009
                      </p>
                    </div>
                    <span className="font-bold text-rose-500">
                      - ₹ 2,300
                    </span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Analytics Card */}
          <div className="bg-white rounded-xl p-6 flex-1 shadow-lg overflow-y-auto no-scrollbar">
            <h2 className="text-xl font-bold font-serif text-gray-800 mb-4">
              Spending Analytics
            </h2>

            <ExpenseChart />
            <CategoryBreakdown />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
