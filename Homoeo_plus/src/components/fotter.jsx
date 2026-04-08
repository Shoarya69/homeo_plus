import React from "react";

export default function Footer() {
  const footerConfig = {
    companyName: "System Polygon",
    year: new Date().getFullYear(),
  };

  return (
    <footer className="w-full bg-[#1A1A1A] text-gray-300 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Left Side */}
        <div className="text-sm tracking-wide">
          Made with ❤️ by{" "}
          <span className="text-white font-semibold">
            {footerConfig.companyName}
          </span>
        </div>

        {/* Right Side */}
        <div className="text-sm text-gray-400">
          © {footerConfig.year} {footerConfig.companyName}. All rights reserved.
        </div>

      </div>
    </footer>
  );
}