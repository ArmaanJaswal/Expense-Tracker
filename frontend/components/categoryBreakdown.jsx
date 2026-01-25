import React from "react";

const CategoryBreakdown = () => {
  // Demo category-wise spending data
  const categories = [
    { name: "Food", amount: 8200, color: "bg-blue-500" },
    { name: "Rent", amount: 15000, color: "bg-green-500" },
    { name: "Shopping", amount: 6200, color: "bg-red-500" },
    { name: "Travel", amount: 4100, color: "bg-purple-500" },
  ];

  const totalSpent = categories.reduce(
    (sum, category) => sum + category.amount,
    0
  );

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-4">
        Spending by Category
      </h3>

      <div className="space-y-4 max-h-60 overflow-y-auto hide-scrollbar pr-2">
        {categories.map((category, index) => {
          const percentage = (
            (category.amount / totalSpent) *
            100
          ).toFixed(1);

          return (
            <div
              key={index}
              className="bg-white rounded-lg p-4 shadow"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">
                  {category.name}
                </span>
                <span className="font-semibold">
                  ₹ {category.amount}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`${category.color} h-2 rounded-full transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              {/* Percentage */}
              <p className="text-xs text-gray-500 mt-1">
                {percentage}% of total spending
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryBreakdown;
