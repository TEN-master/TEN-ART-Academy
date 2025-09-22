// src/components/faq/faqData.js
// Sample FAQ data organized by sections. Replace or extend this data as needed.

const faqData = [
  {
    title: "Registration Policies",
    questions: [
      {
        question: "How do I become a CGMA student?",
        answer:
          "To become a CGMA student:\n\n" +
          "- Visit the course catalog on our website.\n" +
          "- Choose a course and click 'Enroll'.\n" +
          "- Complete the registration form and payment.\n\n" +
          "After successful registration you'll receive an email with login details and course start information."
      },
      {
        question: "What are the application requirements?",
        answer:
          "Most introductory courses have no strict prerequisites and are open to anyone with an interest in the subject. " +
          "Advanced courses may require prior experience or a portfolio — check the specific course page for prerequisites."
      },
      {
        question: "Are discounts available?",
        answer:
          "- Seasonal promotions and discounts may be offered periodically.\n" +
          "- Returning students and referrals may be eligible for loyalty discounts.\n" +
          "- For group or corporate discounts, contact admissions@cgma.com."
      },
      {
        question: "How long do courses typically last?",
        answer:
          "Course durations vary by subject. Typical course lengths range from 4 to 12 weeks. See each course's page for exact dates and schedules."
      }
    ]
  },
  {
    title: "Tuition / Payment Policies",
    questions: [
      {
        question: "What payment methods are accepted?",
        answer:
          "- Credit/Debit cards (Visa, MasterCard, Amex)\n" +
          "- PayPal\n" +
          "- Bank transfer (where supported)\n\n" +
          "If you need an alternate payment method, please contact billing@cgma.com."
      },
      {
        question: "What should I do if my payment fails?",
        answer:
          "If a payment fails:\n\n" +
          "- Verify card details and available funds.\n" +
          "- Try a different payment method or browser.\n" +
          "- Contact your bank if the issue persists.\n\n" +
          "If problems continue, contact support with the error message and transaction details."
      },
      {
        question: "Do you offer financial assistance or payment plans?",
        answer:
          "Limited financial assistance and installment plans may be available for qualifying students. " +
          "Email admissions@cgma.com to discuss options and eligibility."
      }
    ]
  },
  {
    title: "Refund Policy",
    questions: [
      {
        question: "Am I eligible for a refund if I withdraw?",
        answer:
          "Refund eligibility depends on timing:\n\n" +
          "- Full refund if you withdraw before the course start date.\n" +
          "- Partial refund if you withdraw within the first week (pro-rated).\n" +
          "- No refunds after the second week of the course.\n\n" +
          "Specific courses may have different refund windows; check the course terms at enrollment."
      },
      {
        question: "How do I request a refund?",
        answer:
          "To request a refund:\n\n" +
          "1. Email billing@cgma.com with your enrollment details.\n" +
          "2. Our team will confirm your eligibility.\n" +
          "3. Approved refunds are processed within 7–10 business days."
      }
    ]
  },
  {
    title: "Class Requirements",
    questions: [
      {
        question: "What are the system requirements to participate?",
        answer:
          "General system requirements:\n\n" +
          "- Desktop or laptop with at least 8GB RAM (16GB recommended for advanced software).\n" +
          "- Stable internet connection (broadband recommended).\n" +
          "- Recommended browsers: latest Chrome, Firefox, Edge.\n" +
          "- Graphics tablet recommended for digital art courses.\n\n" +
          "Check the specific course page for any required software (e.g., Photoshop, Maya)."
      },
      {
        question: "Do I need to buy software before the course starts?",
        answer:
          "Many courses require access to specific software. Some vendors offer free/student versions. " +
          "Check the course page for exact software requirements and suggested alternatives."
      },
      {
        question: "Is language support available for non-English speakers?",
        answer:
          "Courses are primarily delivered in English. Instructors provide clear written materials where possible. " +
          "If you need additional language support, contact support@cgma.com and we'll advise on available options."
      }
    ]
  },
  {
    title: "Certificate of Completion",
    questions: [
      {
        question: "Do I receive a certificate after finishing a course?",
        answer:
          "Yes — after successfully completing course requirements you'll receive a digital Certificate of Completion that you can download and share."
      },
      {
        question: "What is the certificate used for?",
        answer:
          "Certificates validate your participation and can be added to portfolios or LinkedIn to showcase continued learning and skills."
      }
    ]
  },
  {
    title: "Loyalty Points",
    questions: [
      {
        question: "How do I earn loyalty points?",
        answer:
          "You can earn points by:\n\n" +
          "- Enrolling in eligible courses\n" +
          "- Referring friends who enroll\n" +
          "- Participating in promotions\n\n" +
          "Points accrual rules are shown in your account dashboard."
      },
      {
        question: "How do I redeem loyalty points?",
        answer:
          "Points can be redeemed at checkout for discounts. The redemption value will appear during the payment step."
      },
      {
        question: "Can points be transferred to someone else?",
        answer:
          "No. Loyalty points are non-transferable and may only be used by the account holder."
      }
    ]
  },
  {
    title: "CGMA+ Refunds Policy",
    questions: [
      {
        question: "What is CGMA+ and what does it include?",
        answer:
          "CGMA+ is a subscription that provides access to exclusive recordings, resources, and additional learning materials."
      },
      {
        question: "Can I get a refund for my CGMA+ subscription?",
        answer:
          "- Refunds are available within 7 days of subscription if benefits have not been used extensively.\n" +
          "- After 7 days, subscriptions are non-refundable but can be canceled to prevent future billing."
      },
      {
        question: "How do I cancel my CGMA+ subscription?",
        answer:
          "To cancel: log into your account, go to 'Subscriptions', and click 'Cancel'. Access continues until the end of the current billing period."
      }
    ]
  }
];

export default faqData;
