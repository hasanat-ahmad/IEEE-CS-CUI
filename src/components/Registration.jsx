import React from 'react';

const Registration = () => {
  return (
    <section id="registration" className="py-12 sm:py-20 bg-gradient-to-br from-orange-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">REGISTRATION FORM</h2>
        
        <div className="mb-16">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-6">JOIN IEEE CS SOCIETY AS A MEMBER</h3>
          <p className="text-gray-700 leading-relaxed mb-8 text-justify">
            By registering as a volunteer in the IEEE CS Society, you become part of an active and collaborative community that is committed to learning, innovation, and growth. As a volunteer, you gain the opportunity to work closely with seniors, mentors, and fellow students, allowing you to build strong connections and learn from their experience. You also stay updated with the latest announcements, upcoming sessions, and internal activities within the society. Volunteering not only helps you develop leadership, communication, and teamwork skills but also gives you a chance to contribute directly to the planning and execution of technical initiatives. It is an excellent way to grow both personally and academically while becoming an integral part of the IEEE CS community.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-gray-300 h-48 rounded-lg shadow-md"></div>
            ))}
          </div>
        </div>

        <div className="bg-orange-50 p-6 sm:p-8 rounded-lg">
          <h3 className="text-2xl sm:text-3xl font-bold text-center mb-6">JOIN OUR CORE TEAM</h3>
          <h4 className="text-xl sm:text-2xl font-bold text-center mb-6">JOIN IEEE CS SOCIETY AS A JOINT SECRETARY</h4>
          <p className="text-gray-700 leading-relaxed text-justify">
            Students who wish to become part of the IEEE Society's core team have the opportunity to take on greater responsibility and leadership within the organization. Joining as a core member, such as a Joint Secretary, allows you to actively contribute to the planning, coordination, and management of society activities. This role provides valuable experience in decision-making, event organization, communication, and team leadership. Core members work closely with the executive committee, collaborate with talented peers, and play a key role in shaping the direction of the society. Additional benefits include priority access to workshops, recognition on the society's official platforms, opportunities to lead major technical projects, and a stronger profile for internships and future career paths. Becoming a core member is a meaningful way to build confidence, expand your skill set, and make a lasting impact within the IEEE community.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Registration;