import React from 'react';

const EducationCostComponent = () => {
  const schoolData = [
    { name: "Art Center College of Design", tuition: "$39,672" },
    { name: "School of the Art Institute of Chicago", tuition: "$38,965" },
    { name: "California Institute of the Arts", tuition: "$43,400" },
    { name: "Gnomon School of Visual Effects", tuition: "$30,986" },
    { name: "Ringling College of Art and Design", tuition: "$33,946" },
    { name: "Pratt Institute", tuition: "$33,991" }
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white">
      {/* Main Heading */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-4">
          You're taking the first steps towards advancing your education – you've got 
          the drive, the determination and the end goal in mind.
        </h1>
        
        <p className="text-gray-700 text-lg leading-relaxed">
          If art education seems extremely expensive and inaccessible, that's because it often is. The estimated 
          tuition cost of a BFA at premiere Art Schools ranges between $33,000-$39,000 per year (according to the US 
          Department of Education). On top of tuition, the estimated cost of attendance for these programs (rooms, 
          boarding, transportation and academic fees) can cost up to $40,000.
        </p>
      </div>

      {/* Pricing Table Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900 text-sm uppercase tracking-wider">
                  School
                </th>
                <th className="text-right py-4 px-6 font-semibold text-gray-900 text-sm uppercase tracking-wider">
                  Estimated tuition per year
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {schoolData.map((school, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                  <td className="py-4 px-6 text-gray-900 font-medium">
                    {school.name}
                  </td>
                  <td className="py-4 px-6 text-right text-gray-900 font-semibold">
                    {school.tuition}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-100 font-semibold border-t-2 border-gray-300">
                <td className="py-4 px-6 text-gray-900">
                  Estimate cost of attendance
                </td>
                <td className="py-4 px-6 text-right text-gray-900">
                  $41,875
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        {/* Table Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200">
          <p className="text-xs text-gray-500 italic">
            Chart Source: US Department of Education
          </p>
        </div>
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed">
            CGMA believes these costs are nothing but a barrier that discourages artists from reaching their full 
            potential. In most, if not all, Art & Design industries, you do not need a college degree to land a solid job in 
            well-known studios. Instead, employers look for developed portfolios and valued skillsets, NOT college 
            degrees.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed">
            As an alternative to a college degree, CGMA's courses are competitively priced and range between $499 – 
            $998 per course, while tracks range between $6000 – $10,000. This educational experience builds out your 
            portfolio and gives you real skills needed by employers so you're prepared for the jobs you want.
          </p>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed">
            Our courses are offered in an online learning environment with personalized feedback from industry 
            professionals, along with live Q&A sessions, one-year extended access to course content, and individual 
            course Certificates of Completion. Our dedicated Admissions and Academic Advising teams offer 
            complimentary portfolio reviews and ongoing support to help you reach your goals. For more information 
            on how you can finance your education, please reach out to us or take a look at our{" "}
            <a href="#" className="text-blue-600 hover:text-blue-800 underline font-medium">
              tuition and aid page
            </a>{" "}
            for additional resources.
          </p>
        </div>
      </div>
    </div>
  );
};

export default EducationCostComponent;