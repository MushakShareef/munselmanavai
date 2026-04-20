"use client";

import { useEffect, useState } from "react";


interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function Home() {
  const [cabType, setCabType] = useState("");

  const message = `Hi Munsel Manavai, I want to book a cab.%0A%0ACab Type: ${cabType} %0APickup:%20%0ADrop:%20%0APassengers%20count:%20%0ATime:%20`;
  const whatsappUrl = `https://wa.me/919865689156?text=${message}`;

  const cabs = [
    { label: "Mini",  img: "/mini.png"  },
    { label: "Sedan", img: "/sedan.png" },
    { label: "SUV",   img: "/suv.png"   },
  ];


  const [deferredPrompt, setDeferredPrompt] =
  useState<BeforeInstallPromptEvent | null>(null);

  

useEffect(() => {
  const handler = (e: BeforeInstallPromptEvent) => {
    e.preventDefault();
    setDeferredPrompt(e);
  };

  window.addEventListener("beforeinstallprompt", handler as EventListener);

  return () => window.removeEventListener("beforeinstallprompt", handler as EventListener);
}, []);


  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0f",
        color: "#f0ede8",
        fontFamily: "'Segoe UI', sans-serif",
        paddingBottom: 48,
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: "fixed",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(255,200,60,0.10) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Header */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "52px 24px 32px",
        }}
      >
        <div
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            border: "1.5px solid rgba(255,200,60,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 18,
            boxShadow: "0 0 32px rgba(255,200,60,0.12), inset 0 0 16px rgba(255,200,60,0.04)",
            background: "rgba(255,200,60,0.03)",
          }}
        >
          <img
            src="/logo.png"
            alt="Munsel Manavai Logo"
            style={{ width: 66, height: 66, borderRadius: "50%", objectFit: "cover" }}
          />
        </div>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: "-0.5px",
            color: "#f0ede8",
            margin: 0,
          }}
        >
          முன்செல் Manavai
        </h1>
        <p
          style={{
            fontSize: 11,
            fontWeight: 300,
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "rgba(240,237,232,0.4)",
            marginTop: 6,
          }}
        >
          Go Forward Manavai
        </p>
      </div>

      {/* Divider */}
      <div
        style={{
          width: "calc(100% - 48px)",
          maxWidth: 420,
          margin: "0 auto 24px",
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(255,200,60,0.18), transparent)",
        }}
      />

      {/* Cab Selection Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
          padding: 22,
          margin: "0 20px 16px",
        }}
      >
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "2.5px",
            textTransform: "uppercase",
            color: "rgba(255,200,60,0.7)",
            marginBottom: 14,
            textAlign: "center",
          }}
        >
          Choose Your Cab
        </p>

        <div style={{ display: "flex", gap: 10 }}>
          {cabs.map(({ label, img }) => {
            const isActive = cabType === label;
            return (
              <button
                key={label}
                onClick={() => setCabType(label)}
                style={{
                  flex: 1,
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "16px 8px",
                    borderRadius: 14,
                    border: isActive ? "1px solid rgba(255,200,60,0.6)" : "1px solid rgba(255,255,255,0.08)",
                    background: isActive ? "rgba(255,200,60,0.08)" : "rgba(255,255,255,0.04)",
                    boxShadow: isActive ? "0 0 20px rgba(255,200,60,0.10)" : "none",
                    gap: 8,
                    transition: "all 0.25s ease",
                  }}
                >
                  <img
                    src={img}
                    alt={label}
                    style={{
                      width: 56,
                      height: 36,
                      objectFit: "contain",
                      opacity: isActive ? 1 : 0.6,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: isActive ? "#ffc83c" : "rgba(240,237,232,0.85)",
                      letterSpacing: "0.3px",
                    }}
                  >
                    {label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20,
          padding: 22,
          margin: "0 20px 16px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <a
            href="tel:9865689156"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: 17,
              borderRadius: 14,
              background: "linear-gradient(135deg, #ffc83c 0%, #ff9f00 100%)",
              color: "#0a0a0f",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.3px",
              textDecoration: "none",
              boxShadow: "0 8px 24px rgba(255,160,0,0.22)",
            }}
          >
            <span>📞</span>
            <span>Call Now</span>
          </a>

          <a
            href={whatsappUrl}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: 17,
              borderRadius: 14,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.10)",
              color: "rgba(240,237,232,0.85)",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.3px",
              textDecoration: "none",
            }}
          >
            <span>💬</span>
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 16,
          marginTop: 28,
        }}
      >
        <span style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(240,237,232,0.22)", fontWeight: 300 }}>Fast</span>
        <span style={{ color: "rgba(255,200,60,0.28)", fontSize: 10 }}>✦</span>
        <span style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(240,237,232,0.22)", fontWeight: 300 }}>Safe</span>
        <span style={{ color: "rgba(255,200,60,0.28)", fontSize: 10 }}>✦</span>
        <span style={{ fontSize: 11, letterSpacing: "1.5px", textTransform: "uppercase", color: "rgba(240,237,232,0.22)", fontWeight: 300 }}>Local</span>
      




              <button
          onClick={async () => {
            if (!deferredPrompt) return;

            deferredPrompt.prompt();
            const choice = await deferredPrompt.userChoice;

            if (choice.outcome === "accepted") {
              console.log("App installed");
            }

            setDeferredPrompt(null);
          }}
        >
          📲 Install App
        </button>
      
      </div>


    </main>
  );
}