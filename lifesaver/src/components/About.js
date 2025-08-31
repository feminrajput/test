import React from "react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            //src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/8af28628-4072-45bb-b5be-480dacc618ae.png"
            src="/images/healthcare_facility.png"
            alt="Healthcare facility"
            className="rounded-xl shadow-xl"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About LifeSaver</h2>
          <p className="text-lg text-gray-600 mb-6">
            LifeSaver is a comprehensive blood donation management system designed to bridge the gap between donors and those in need.
          </p>
          <p className="text-lg text-gray-600 mb-8">
            With real-time tracking, automated notifications, and a user-friendly interface, we revolutionize the way blood banks and healthcare facilities manage their programs.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-shield-alt text-red-600"></i>
              </div>
              <div>
                <div className="font-semibold">Secure & Private</div>
                <div className="text-sm text-gray-600">HIPAA Compliant</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-mobile-alt text-red-600"></i>
              </div>
              <div>
                <div className="font-semibold">Mobile Friendly</div>
                <div className="text-sm text-gray-600">Responsive Design</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
