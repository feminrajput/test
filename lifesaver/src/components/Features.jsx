import React from "react";


export default function Features() {
return (
<section id="features" className="py-20 bg-gray-50">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="text-center mb-16">
<h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose LifeSaver?</h2>
<p className="text-xl text-gray-600">Our platform makes blood donation management seamless and efficient</p>
</div>


<div className="grid md:grid-cols-3 gap-8">
<div className="bg-white p-8 rounded-xl shadow-md transition hover:shadow-lg">
<div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
<i className="fas fa-calendar-alt text-red-600 text-2xl"></i>
</div>
<h3 className="text-2xl font-semibold mb-4">Easy Scheduling</h3>
<p className="text-gray-600">Book appointments online with reminders and donation history.</p>
</div>


<div className="bg-white p-8 rounded-xl shadow-md transition hover:shadow-lg">
<div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
<i className="fas fa-chart-bar text-red-600 text-2xl"></i>
</div>
<h3 className="text-2xl font-semibold mb-4">Real-time Inventory</h3>
<p className="text-gray-600">Track blood inventory levels in real-time across all locations.</p>
</div>


<div className="bg-white p-8 rounded-xl shadow-md transition hover:shadow-lg">
<div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
<i className="fas fa-bell text-red-600 text-2xl"></i>
</div>
<h3 className="text-2xl font-semibold mb-4">Smart Alerts</h3>
<p className="text-gray-600">Get notified when your blood type is in high demand.</p>
</div>
</div>
</div>
</section>
);
}