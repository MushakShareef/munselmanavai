"use client";
import { useState } from "react";



export default function Home() {
  const [cabType, setCabType] = useState("");


  const message = `Hi Munsel Manavai, I want to book a cab.%0A%0ACab Type: ${cabType} %0APickup:%20%0ADrop:%20%0APassengers%20count:%20%0ATime:%20`;

  const whatsappUrl = `https://wa.me/919865689156?text=${message}`;



  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4">

      {/* Header */}
      <div className="flex flex-col items-center mt-6">
        <img src="/logo.png" alt="Munsel Manavai Logo" className="w-20 h-20 mb-2" />
        
        <h1 className="text-2xl font-semibold text-gray-900">
          Munsel Manavai
        </h1>

        <p className="text-sm text-gray-500">
          Go Forward Manavai
        </p>
      </div>

      {/* Cab Selection Card */}
      <div className="bg-white rounded-2xl shadow-md p-4 mt-6">
        <p className="font-semibold text-gray-700 mb-3 text-center">
          Choose Your Cab
        </p>

        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-blue-100">
            Mini
          </button>
          <button className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-blue-100">
            Sedan
          </button>
          <button className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-blue-100">
            SUV
          </button>
        </div>
      </div>

      {/* Contact Card */}
      <div className="bg-white rounded-2xl shadow-md p-4 mt-6">

        <a
          href="tel:9865689156"
          className="block bg-black text-white text-center py-4 rounded-xl text-base font-medium"
        >
          📞 Call Now
        </a>

        <a
          href="https://wa.me/919865689156?text=Hi%20Munsel%20Manavai,%20I%20want%20to%20book%20a%20cab.%0A%0ACab%20Type:%20%0APickup:%20%0ADrop:%20%0APassengers:%20%0ATime:%20"
          className="block border border-gray-300 text-gray-800 text-center py-4 rounded-xl text-base font-medium mt-3"
        >
          💬 WhatsApp Booking
        </a>

      </div>

      {/* Footer */}
      <p className="text-center text-gray-400 text-sm mt-6">
        Fast • Safe • Local Service
      </p>

    </main>
  );
}