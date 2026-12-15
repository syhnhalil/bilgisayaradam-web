"use client";

import React, { useEffect, useState } from "react";

interface Snowflake {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  opacity: number;
  size: string;
  blur: string;
}

export default function NewYearTheme() {
  const [mounted, setMounted] = useState(false);
  const [isEnabled, setIsEnabled] = useState(true);
  const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

  useEffect(() => {
    setMounted(true);

    const savedPreference = localStorage.getItem("bilgisayaradam_newyear_theme");
    if (savedPreference !== null) {
      setIsEnabled(savedPreference === "true");
    }

    // 2 katmanlı (ön plan bulanık, arka plan keskin) 42 kar tanesi
    const flakes: Snowflake[] = Array.from({ length: 42 }).map((_, i) => {
      const isForeground = i % 4 === 0;
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        animationDuration: isForeground
          ? `${6 + Math.random() * 5}s`
          : `${10 + Math.random() * 10}s`,
        animationDelay: `${Math.random() * 6}s`,
        opacity: isForeground ? 0.75 : 0.3 + Math.random() * 0.4,
        size: isForeground
          ? `${7 + Math.random() * 5}px`
          : `${3 + Math.random() * 4}px`,
        blur: isForeground ? "blur(1.5px)" : "none",
      };
    });
    setSnowflakes(flakes);
  }, []);

  // Sayfa köküne data-newyear="true" ekleyerek kart ve menü CSS'lerini otomatik tetikle
  useEffect(() => {
    if (!mounted) return;
    if (isEnabled) {
      document.documentElement.setAttribute("data-newyear", "true");
    } else {
      document.documentElement.removeAttribute("data-newyear");
    }
  }, [isEnabled, mounted]);

  const toggleTheme = () => {
    const nextState = !isEnabled;
    setIsEnabled(nextState);
    localStorage.setItem("bilgisayaradam_newyear_theme", String(nextState));
  };

  if (!mounted) return null;

  return (
    <>
      <style jsx global>{`
        @keyframes snowfall {
          0% {
            transform: translateY(-10vh) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(18px) rotate(180deg);
          }
          100% {
            transform: translateY(110vh) translateX(-12px) rotate(360deg);
          }
        }

        @keyframes swing {
          0%, 100% {
            transform: rotate(-3deg);
          }
          50% {
            transform: rotate(3.5deg);
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.45;
            transform: scale(0.85);
          }
        }

        .animate-snowfall {
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .animate-swing-slow {
          transform-origin: top center;
          animation: swing 4.5s ease-in-out infinite;
        }

        .animate-swing-delayed {
          transform-origin: top center;
          animation: swing 5.2s ease-in-out 1.2s infinite;
        }

        /* =========================================================
           OTOMATİK MENÜ & KART KAR BİRİKİNTİSİ EFEKTLERİ
           (Sadece data-newyear="true" iken aktif olur)
           ========================================================= */

        /* Header / Menü zemininde kar birikintisi ve buz parıltısı */
        html[data-newyear="true"] header {
          border-bottom: 2px solid rgba(255, 255, 255, 0.75) !important;
          box-shadow:
            0 4px 20px -2px rgba(186, 230, 253, 0.25),
            inset 0 -3px 8px rgba(255, 255, 255, 0.35) !important;
        }

        /* Menü linklerinin üzerinde hafif kar tepesi dokunuşu */
        html[data-newyear="true"] header nav a,
        html[data-newyear="true"] header nav button {
          position: relative;
        }

        html[data-newyear="true"] header nav a:hover::after {
          content: "❄️";
          position: absolute;
          top: -10px;
          right: -6px;
          font-size: 10px;
          pointer-events: none;
        }

        /* Sayfadaki ana kartların (article ve border'lı kutuların) üstünde kar tabakası */
        html[data-newyear="true"] main article,
        html[data-newyear="true"] main [class*="border-white/"],
        html[data-newyear="true"] main [class*="bg-white/"] {
          position: relative;
          border-top: 2px solid rgba(255, 255, 255, 0.65) !important;
          box-shadow:
            0 -3px 14px -4px rgba(224, 242, 254, 0.28),
            inset 0 3px 6px -2px rgba(255, 255, 255, 0.45) !important;
        }

        /* Kartların sol üst köşesinde minik kar birikintisi kabartısı */
        html[data-newyear="true"] main article::before {
          content: "";
          position: absolute;
          top: -4px;
          left: 14px;
          width: 46px;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(
            180deg,
            #ffffff 0%,
            rgba(224, 242, 254, 0.75) 100%
          );
          box-shadow: 0 2px 8px rgba(255, 255, 255, 0.6);
          pointer-events: none;
          z-index: 20;
        }

        /* Footer üst kenarında kar tabakası */
        html[data-newyear="true"] footer {
          border-top: 2px solid rgba(255, 255, 255, 0.6) !important;
          box-shadow: inset 0 4px 12px -4px rgba(255, 255, 255, 0.35) !important;
        }
      `}</style>

      {isEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {/* 1. Ekran Kenarlarında Hafif Buz Mavisi Soğuk Çerçeve */}
          <div
            className="fixed inset-0"
            style={{
              boxShadow: "inset 0 0 70px rgba(186, 230, 253, 0.08)",
            }}
          />

          {/* 2. En Üstte Peri Işıkları (Fairy Lights) & Buz Sarkıtları SVG */}
          <div className="fixed top-0 left-0 right-0 z-50 w-full overflow-hidden">
            <svg
              viewBox="0 0 1440 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-9 w-full object-cover opacity-90"
              preserveAspectRatio="none"
            >
              {/* Kablo */}
              <path
                d="M0 4 Q 180 22, 360 6 T 720 6 T 1080 6 T 1440 6"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
                fill="none"
              />
              {/* Parlayan Mini Ampuller */}
              {[
                { cx: 90, cy: 11, color: "#ef4444", delay: "0s" },
                { cx: 180, cy: 14, color: "#fbbf24", delay: "0.6s" },
                { cx: 270, cy: 11, color: "#10b981", delay: "1.2s" },
                { cx: 450, cy: 11, color: "#38bdf8", delay: "0.3s" },
                { cx: 540, cy: 14, color: "#ef4444", delay: "0.9s" },
                { cx: 630, cy: 11, color: "#fbbf24", delay: "1.5s" },
                { cx: 810, cy: 11, color: "#10b981", delay: "0.4s" },
                { cx: 900, cy: 14, color: "#ef4444", delay: "1.1s" },
                { cx: 990, cy: 11, color: "#fbbf24", delay: "0.2s" },
                { cx: 1170, cy: 11, color: "#38bdf8", delay: "0.8s" },
                { cx: 1260, cy: 14, color: "#10b981", delay: "1.4s" },
                { cx: 1350, cy: 11, color: "#ef4444", delay: "0.5s" },
              ].map((bulb, idx) => (
                <g key={idx}>
                  <circle
                    cx={bulb.cx}
                    cy={bulb.cy}
                    r="7"
                    fill={bulb.color}
                    opacity="0.28"
                    style={{
                      animation: `twinkle 2.4s ease-in-out ${bulb.delay} infinite`,
                    }}
                  />
                  <circle
                    cx={bulb.cx}
                    cy={bulb.cy}
                    r="3.2"
                    fill={bulb.color}
                    style={{
                      animation: `twinkle 2.4s ease-in-out ${bulb.delay} infinite`,
                    }}
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* 3. Sol Üst Köşeden Sarkan Çam Dalı & Yılbaşı Süsleri (Mobil hariç masaüstünde) */}
          <div className="fixed top-0 left-3 z-40 hidden md:block">
            <svg width="130" height="125" viewBox="0 0 130 125" fill="none">
              {/* Çam Dalı */}
              <path
                d="M-5 8 C 35 12, 75 10, 115 2"
                stroke="#065f46"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M15 10 L 5 24 M 28 11 L 20 26 M 44 10 L 38 25 M 62 9 L 58 23 M 80 7 L 78 20 M 96 5 L 95 17"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Dal Üstü Kar */}
              <path
                d="M8 6 C 35 9, 70 7, 102 1"
                stroke="rgba(255,255,255,0.8)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Sarkan Kırmızı Top (Salınımlı) */}
              <g className="animate-swing-slow">
                <line x1="42" y1="10" x2="42" y2="54" stroke="#fbbf24" strokeWidth="1.2" />
                <rect x="38" y="52" width="8" height="4" rx="1" fill="#fbbf24" />
                <circle cx="42" cy="70" r="14" fill="url(#redBauble)" />
                <ellipse cx="37" cy="65" rx="3.5" ry="2" transform="rotate(-25 37 65)" fill="rgba(255,255,255,0.55)" />
              </g>

              {/* Sarkan Altın Top (Salınımlı) */}
              <g className="animate-swing-delayed">
                <line x1="82" y1="7" x2="82" y2="38" stroke="#fbbf24" strokeWidth="1.2" />
                <rect x="79" y="36" width="6" height="3.5" rx="1" fill="#fef08a" />
                <circle cx="82" cy="50" r="10.5" fill="url(#goldBauble)" />
                <ellipse cx="78" cy="46" rx="2.5" ry="1.5" transform="rotate(-25 78 46)" fill="rgba(255,255,255,0.65)" />
              </g>

              <defs>
                <radialGradient id="redBauble" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fca5a5" />
                  <stop offset="45%" stopColor="#dc2626" />
                  <stop offset="100%" stopColor="#7f1d1d" />
                </radialGradient>
                <radialGradient id="goldBauble" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#fef9c3" />
                  <stop offset="50%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#854d0e" />
                </radialGradient>
              </defs>
            </svg>
          </div>

          {/* 4. Kar Taneleri */}
          {snowflakes.map((flake) => (
            <span
              key={flake.id}
              className="animate-snowfall absolute top-[-12px] rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"
              style={{
                left: flake.left,
                width: flake.size,
                height: flake.size,
                opacity: flake.opacity,
                filter: flake.blur,
                animationDuration: flake.animationDuration,
                animationDelay: flake.animationDelay,
              }}
            />
          ))}
        </div>
      )}

      {/* Sağ Alt Yılbaşı Teması Aç/Kapat Butonu */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isEnabled}
        aria-label={isEnabled ? "Yılbaşı temasını kapat" : "Yılbaşı temasını aç"}
        title={isEnabled ? "Yılbaşı temasını kapat" : "Yılbaşı temasını aç"}
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium shadow-xl backdrop-blur-md transition-all duration-300 ${
          isEnabled
            ? "border-white/30 bg-slate-900/90 text-white shadow-sky-500/10 hover:border-white/50 hover:bg-slate-800"
            : "border-slate-700/70 bg-slate-900/75 text-slate-300 hover:bg-slate-800 hover:text-white"
        }`}
      >
        <span className="text-sm">{isEnabled ? "❄️" : "🎄"}</span>
        <span>Yılbaşı Teması</span>
        <span
          className={`ml-1 inline-block h-2 w-2 rounded-full transition-colors ${
            isEnabled
              ? "bg-emerald-400 shadow-[0_0_8px_#34d399]"
              : "bg-slate-500"
          }`}
        />
      </button>
    </>
  );
}