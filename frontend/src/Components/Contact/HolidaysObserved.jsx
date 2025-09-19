import React from "react";

const holidays = [
  { date: "Jan. 1st", name: "New Year" },
  { date: "May 29th", name: "Memorial Day" },
  { date: "July 4th", name: "Independence Day" },
  { date: "Sept. 4th", name: "Labor Day" },
  { date: "Nov. 23th", name: "Thanksgiving" },
  { date: "Dec. 24–25th", name: "Christmas" },
];

export default function HolidaysObserved() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h2 className="text-4xl font-bold mb-12 text-center">Holidays Observed</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl px-4">
        {holidays.map((holiday) => (
          <div
            key={holiday.name}
            className="bg-white rounded-xl shadow-md p-6 flex flex-col items-start"
          >
            <span className="text-gray-400 mb-2 text-lg">{holiday.date}</span>
            <span className="font-bold text-xl md:text-2xl">{holiday.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
