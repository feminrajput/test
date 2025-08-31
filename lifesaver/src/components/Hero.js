import React from "react";

export default function Hero({ setRegisterOpen }) {
  const showScheduleModal = () => {
    alert("Scheduling functionality will connect to MongoDB backend in production.");
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-red-600 to-red-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-bold mb-6">Save Lives Through Blood Donation</h1>
          <p className="text-xl mb-8">
            Join our community of blood donors and help save lives in your community. Every donation makes a difference.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setRegisterOpen(true)}
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-red-50 transition duration-200"
            >
              Become a Donor
            </button>
            <button
              onClick={showScheduleModal}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition duration-200"
            >
              Schedule Donation
            </button>
          </div>
        </div>
        <div className="relative">
          <img
            //src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bf45b693-f816-42fe-a62a-3f0ab576db87.png"
            src="/images/healthcare_professionals.png"
            alt="Healthcare professionals"
            className="rounded-xl shadow-2xl"
          />
          <div className="absolute -top-4 -right-4 bg-white text-red-600 p-4 rounded-lg shadow-lg text-center">
            <div className="text-3xl font-bold">2,487</div>
            <div className="text-sm">Lives Saved Today</div>
          </div>
        </div>
      </div>
    </section>
  );
}
