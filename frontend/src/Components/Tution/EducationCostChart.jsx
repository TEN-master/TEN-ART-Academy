import React from "react";

const EducationCostChart = () => {
  // School tuition data
  const schoolData = [
    { name: "Art Center College of Design", tuition: 39672, color: "bg-orange-700" },
    { name: "School of the Art Institute of Chicago", tuition: 38965, color: "bg-orange-700" },
    { name: "California Institute of the Arts", tuition: 43400, color: "bg-orange-700" },
    { name: "Gnomon School of Visual Effects", tuition: 30986, color: "bg-orange-700" },
    { name: "Ringling College of Art and Design", tuition: 33946, color: "bg-orange-700" },
    { name: "Pratt Institute", tuition: 33991, color: "bg-orange-700" }
  ];

  // 2019-2020 Estimates data
  const estimatesData = [
    { name: "Room & Board", amount: 10548, color: "bg-orange-700" },
    { name: "Books & Supplies", amount: 3548, color: "bg-orange-700" },
    { name: "Local Transportation", amount: 43400, color: "bg-orange-700" },
    { name: "Personal", amount: 30986, color: "bg-orange-700" },
    { name: "Health Services", amount: 33946, color: "bg-orange-700" },
    { name: "Other Expenses", amount: 33991, color: "bg-orange-700" },
    { name: "Academic/Activities", amount: 0, color: "bg-gray-300" },
    { name: "Estimate cost of...", amount: 41855, color: "bg-orange-700" }
  ];

  const maxTuition = Math.max(...schoolData.map((s) => s.tuition));
  const maxEstimate = Math.max(...estimatesData.map((i) => i.amount));

  const calculateWidth = (value, maxValue) =>
    Math.max((value / maxValue) * 100, 0);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 bg-white space-y-8">
      {/* First Chart */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
          Estimated Tuition per Year vs School
        </h2>

        <div className="space-y-6">
          {schoolData.map((school, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              {/* School name */}
              <div className="sm:w-1/3 text-sm text-gray-700">
                {school.name}
              </div>

              {/* Bar */}
              <div className="w-full sm:flex-1 bg-gray-200 rounded-sm h-3 relative">
                <div
                  className={`${school.color} h-3 rounded-sm transition-all duration-500 ease-out`}
                  style={{ width: `${calculateWidth(school.tuition, maxTuition)}%` }}
                ></div>
              </div>

              {/* Value */}
              <div className="sm:w-24 text-sm text-gray-700 sm:text-right">
                ${school.tuition.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Second Chart */}
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
          2019-2020 Estimates
        </h2>

        <div className="space-y-6">
          {estimatesData.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              {/* Item name */}
              <div className="sm:w-1/3 text-sm text-gray-700">
                {item.name}
              </div>

              {/* Bar */}
              <div className="w-full sm:flex-1 bg-gray-300 rounded-sm h-3 relative">
                <div
                  className={`${item.color} h-3 rounded-sm transition-all duration-500 ease-out`}
                  style={{ width: `${calculateWidth(item.amount, maxEstimate)}%` }}
                ></div>
              </div>

              {/* Value */}
              <div className="sm:w-24 text-sm text-gray-700 sm:text-right">
                {item.amount === 0 ? "$0.00" : `$${item.amount.toLocaleString()}`}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EducationCostChart;
