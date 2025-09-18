import React from 'react';

const GiftCertificatesText = () => {
  const features = [
    {
      title: 'Versatile:',
      description: 'Perfect for beginners or advanced learners in digital art.',
    },
    {
      title: 'Flexible:',
      description: 'Available in denominations from $50 to $500, fitting any budget.',
    },
    {
      title: 'Convenient:',
      description: 'Purchase now, use anytime. Expires in 18 months.',
    },
    {
      title: 'Inspirational:',
      description: 'Encourages creative exploration and skill development.',
    },
    {
      title: 'Easy Transfer:',
      description: 'A thoughtful gift for a loved one or a future investment for yourself.',
    },
  ];

  return (
    <div className="bg-white ">
      <div className="container mx-auto max-w-4xl py-12 px-6">
        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-5xl text-center md:text-5xl font-bold text-gray-900 mb-6">
            Gift Certificates: Your Ticket to Artistic Mastery
          </h1>
          <p className=" text-xl  max-w-5xl mx-auto mb-12">
            Introducing a new way to inspire and support aspiring digital artists – our Gift Certificates for online courses! Whether you're gifting a budding artist or treating yourself to future learning, our certificates are the perfect stepping stone to a career in digital art, gaming, and VFX.
          </p>
          <p className="text-xl text-center max-w-5xl mx-auto mt-8">
            Our certificates provide the freedom to choose from a range of courses, each designed to unleash creative potential and enhance skills. They are ideal for anyone at the start of their artistic journey or looking to advance their expertise.
          </p>
        </div>

        {/* Key Features Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">Key Features:</h2>
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start text-xl">
                <span className="text-gray-900 mr-4">&bull;</span>
                <span className="text-black">
                  {feature.title} {feature.description}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GiftCertificatesText;