import React from 'react';

const MissionVision = () => {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="flex justify-center order-2 md:order-1">
            <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400" alt="Mission" className="rounded-lg shadow-lg max-w-full h-auto" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">OUR MISSION</h2>
            <p className="text-gray-700 leading-relaxed">
              Our mission is to inspire and empower students to explore, learn, and innovate in the field of computer science and technology. Through interactive sessions, technical workshops, and collaborative projects, we aim to cultivate a community of skilled, creative, and ethical individuals who contribute to technological advancement and societal growth.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">OUR VISION</h2>
            <p className="text-gray-700 leading-relaxed">
              To build a dynamic community of future technologists and innovators who lead with knowledge, creativity, and integrity. We envision a society where every member thrives, making meaningful contributions and creating meaningful impact — driving progress, innovation, and positive change in the world.
            </p>
          </div>
          <div className="flex justify-center">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400" alt="Vision" className="rounded-lg shadow-lg max-w-full h-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;