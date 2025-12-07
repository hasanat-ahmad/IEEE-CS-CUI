import React from "react";

const Achievements = () => {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-br from-orange-50 to-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6">
          ACHIEVEMENTS
        </h2>
        <p className="text-center text-gray-700 mb-12 max-w-4xl mx-auto">
          The IEEE Computer Society takes pride in its continuous record of
          excellence and innovation. Our members have actively participated in
          national and university-level hackathons, coding competitions, and
          technical exhibitions, earning recognition for their skills and
          teamwork. The society has successfully organized multiple workshops
          and tech events that have impacted hundreds of students. Through
          collaboration and commitment, our members continue to uphold the
          society's standard of excellence in technology and leadership.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-gray-300 h-48 sm:h-64 rounded-lg shadow-md"
            >
              <ul>
                <li>
                  <img
                    src="/src/assets/IMG-20250612-WA0001 (2) (1) (1).jpg"
                    alt="pictures of achievements"
                  />
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
