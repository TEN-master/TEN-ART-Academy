import React, { useState } from "react";

const AdmissionGuidanceForm = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    term: "",
    phone: "",
    question: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit logic goes here (API call or alert)
    console.log(form);
  };

  return (
    <div className="w-full bg-neutral-900 py-12 px-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-neutral-800 rounded-lg shadow-lg p-8"
      >
        <h2 className="text-3xl font-bold text-white mb-2">
          Need guidance? We’re here to help.
        </h2>
        <p className="text-neutral-400 mb-6">
          From admission to payment plans to course recommendations, we’ll point you in the right direction.
        </p>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="w-full">
            <label className="text-neutral-200 block mb-1">First name</label>
            <input
              name="firstName"
              type="text"
              placeholder="What is your first name?"
              value={form.firstName}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>
          <div className="w-full">
            <label className="text-neutral-200 block mb-1">Last name</label>
            <input
              name="lastName"
              type="text"
              placeholder="What is your last name?"
              value={form.lastName}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="text-neutral-200 block mb-1">Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="We will contact you at this email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
            required
          />
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="w-full">
            <label className="text-neutral-200 block mb-1">Term Interested</label>
            <select
              name="term"
              value={form.term}
              onChange={handleChange}
              className="w-full px-5 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            >
              <option value="Fall 2025">2025 | Fall Term</option>
              <option value="Winter 2026">2026 | Winter Term</option>
              <option value="Spring 2026">2026 | Spring Term</option>
              <option value="Summer 2026">2026 | Summer Term</option>
            </select>
          </div>
          <div className="w-full">
            <label className="text-neutral-200 block mb-1">Phone number</label>
            <input
              name="phone"
              type="text"
              placeholder="Phone number"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="text-neutral-200 block mb-1">
            What question(s) can Admissions help you with?
          </label>
          <textarea
            name="question"
            placeholder="Share any additional notes."
            value={form.question}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 rounded bg-neutral-700 text-neutral-100 border border-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>
        <button
          type="submit"
          className="w-full py-3 mt-2 text-white bg-red-600 rounded-md hover:bg-red-700 font-semibold transition"
        >
          SUBMIT
        </button>
      </form>
    </div>
  );
};

export default AdmissionGuidanceForm;
