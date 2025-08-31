import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-xl text-gray-600">Get in touch with our team for any questions or support</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h3 className="text-2xl font-semibold mb-6">Send us a Message</h3>
            <form>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500" placeholder="Your name" />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500" placeholder="Your email" />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500" rows="4" placeholder="Your message" required></textarea>
              </div>
              <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition duration-200">Send Message</button>
            </form>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm space-y-4">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-map-marker-alt text-red-600"></i>
              </div>
              <div>
                <div className="font-semibold">Address</div>
                <div className="text-gray-600">123 Abc street, Surat</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-phone text-red-600"></i>
              </div>
              <div>
                <div className="font-semibold">Phone</div>
                <div className="text-gray-600">+91 1234567890</div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <i className="fas fa-envelope text-red-600"></i>
              </div>
              <div>
                <div className="font-semibold">Email</div>
                <div className="text-gray-600">info@lifesaver.org</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
