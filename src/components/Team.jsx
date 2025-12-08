import React from "react";

const Team = () => {
  const coreTeam = [
    { role: "Chairperson", name: "Iman Fatima" },
    { role: "Vice Chairperson", name: "Syed Abbas Raza" },
    { role: "General Secretary", name: "Sahibzada Hasanat Ahmad" },
    { role: "Treasurer", name: "Hadiya Murad" },
    { role: "Graphic Designer", name: "Mahnoor Bilal" },
    { role: "Webmaster", name: "Zainab Tariq" },
    { role: "Operations Manager", name: "Muhammad Bilal Saleem" },
  ];

  // const webMasters = Array(4).fill({ role: "Web Master", name: "Iman Fatima" });
  // const jointSecretaries = Array(6).fill({ name: "Iman Fatima" });

  const jointSecretaries = [
    { name: "Hammad Khaliq" },
    { name: "Mahnoor Fatima" },
    { name: "Wadeea Imran" },
    { name: "Shaharyar Zia" },
    { name: "Fatima Azaz" },
    { name: "Uswa Fazal" },
  ];

  return (
    <section
      id="team"
      className="py-12 sm:py-20 bg-gradient-to-br from-orange-50 to-orange-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          OUR CORE TEAM
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {coreTeam.map((member, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-300 w-40 h-40 mx-auto rounded-lg shadow-md mb-4"></div>
              <h3 className="font-bold text-lg">{member.role}</h3>
              <p className="text-gray-600">{member.name}</p>
            </div>
  
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* {webMasters.map((member, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-300 w-32 h-32 mx-auto rounded-lg shadow-md mb-4"></div>
              <h3 className="font-bold">{member.role}</h3>
              <p className="text-gray-600">{member.name}</p>
            </div>
          ))} */}
        </div>

        <h3 className="text-2xl font-bold mb-8">Joint Secretaries</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {jointSecretaries.map((member, index) => (
            <div key={index} className="text-center">
              <div className="bg-gray-300 w-30 h-30 mx-auto rounded-lg shadow-md mb-2"></div>
              <p className="text-sm text-gray-600">{member.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
