import React, { useState } from "react";

const Transactions = () => {
  const [selectedMonth, setSelectedMonth] = useState("2024-12");

  // Demo data (replace with backend later)
  const transactions = [
    { title: "Groceries", amount: -2300, date: "2024-12-09" },
    { title: "Salary", amount: 50000, date: "2024-12-01" },
    { title: "Netflix", amount: -500, date: "2024-12-06" },
    { title: "Travel", amount: -4200, date: "2024-11-28" },
  ];

  // Filter month-wise
  const filteredTransactions = transactions.filter(
    (tx) => tx.date.startsWith(selectedMonth)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold font-serif text-gray-800">
            Transactions
          </h1>

          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>

        {/* Transactions List */}
        <div className="space-y-4 max-h-[65vh] overflow-y-auto no-scrollbar">
          {filteredTransactions.length === 0 ? (
            <p className="text-center text-gray-500">
              No transactions for this month
            </p>
          ) : (
            filteredTransactions.map((tx, index) => (
              <div
                key={index}
                className="flex justify-between items-center bg-amber-50 rounded-lg p-4"
              >
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {tx.title}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {new Date(tx.date).toDateString()}
                  </p>
                </div>

                <span
                  className={`font-bold ${
                    tx.amount < 0
                      ? "text-rose-500"
                      : "text-green-500"
                  }`}
                >
                  {tx.amount < 0 ? "-" : "+"} ₹{" "}
                  {Math.abs(tx.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Transactions;
