import React from 'react';

export default function OfflineIndicator() {
  return (
    <div className="fixed bottom-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center space-x-2 z-50">
      <i className="fas fa-wifi-slash"></i>
      <span>You are currently offline</span>
    </div>
  );
}