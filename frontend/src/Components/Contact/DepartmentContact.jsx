import React from "react";
import { Link } from "react-router-dom";
const departmentData = [
  {
    title: "Admissions Department",
    description: "Generally reserved for new students requiring course-specific information.",
    contact: "admissions@tenartacademy.com",
    isEmail: true
  },
  {
    title: "Finance Department", 
    description: "For all financial inquiries related to receipts/invoices or issues processing payments.",
    contact: "finance@tenartacademy.com",
    isEmail: true
  },
  {
    title: "Technical Support",
    description: "For any account creation/login issues.",
    contact: "tech.agent@tenartacademy.com", 
    isEmail: true
  },
  {
    title: "Support Ticket",
    description: "For any issues with the Virtual Classroom (i.e. issues with video playback, HW submission, etc.)",
    contact: "Fill out an application",
    isEmail: false
  }
];

export default function DepartmentContact() {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 ">
      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
        Email us directly with department-specific questions
      </h1>

      {/* Department Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {departmentData.map((dept, index) => (
          <div key={index} className="bg-white p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-3 text-gray-900">
              {dept.title}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {dept.description}
            </p>
            {dept.isEmail ? (
              <a 
                href={`mailto:${dept.contact}`}
                className="text-red-600 hover:text-red-700 transition-colors duration-200"
              >
                {dept.contact}
              </a>
            ) : (
              <span className="text-red-600">
                {dept.contact}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-gray-50 p-6 rounded-lg">
        <p className="text-gray-700 mb-4 md:mb-0">
          For quick answers to common questions, visit our FAQ page
        </p>
        <Link to="/faq" className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-md font-medium transition-colors duration-200">
          VIEW FAQ
        </Link>
      </div>
    </div>
  );
}
