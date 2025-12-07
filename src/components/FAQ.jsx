import React, { useState } from 'react';

const FAQ = () => {
  const faqs = [
    {
      q: "What is the IEEE Computer Society?",
      a: "The IEEE Computer Society is a student-led technical society that aims to promote learning, innovation, and collaboration in the field of computer science and technology through workshops, events, and hands-on sessions."
    },
    {
      q: "Who can join the IEEE Computer Society?",
      a: "Any student with an interest in technology, coding, or innovation — regardless of their department or skill level — is welcome to join."
    },
    {
      q: "Do I need to be a Computer Science student to become a member?",
      a: "No, students from all disciplines who are passionate about technology are encouraged to join and participate."
    },
    {
      q: "How can I become a volunteer?",
      a: "Registrations open at the start of every semester. You can apply as a volunteer during that time."
    },
    {
      q: "What are the benefits of becoming a volunteer?",
      a: "As a volunteer, you'll receive guidance and mentorship from seniors and fellow members, participate in weekly learning sessions, and build valuable connections through networking opportunities."
    },
    {
      q: "What kind of events does the society organize?",
      a: "We host weekly technical sessions, coding competitions, seminars, project showcases, and skill-building workshops on various tech domains like AI, web development, and cybersecurity."
    },
    {
      q: "How can I stay updated about upcoming events?",
      a: "All updates are regularly posted on our website's Events page and official social media handles."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">FREQUENTLY ASKED QUESTIONS</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left py-4 flex justify-between items-center hover:text-orange-600 transition"
              >
                <span className="font-semibold">Q: {faq.q}</span>
                <span className="text-2xl">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="pb-4 text-gray-700">
                  <p><strong>A:</strong> {faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;