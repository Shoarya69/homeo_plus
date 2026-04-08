import React, { useState } from "react";

const pageConfig = {
  backgroundImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  receiverEmail: "your@email.com",
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    const subject = `Contact Request from ${formData.firstName} ${formData.lastName}`;

    const body = `
Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}

Message:
${formData.message}
`;

    const mailtoLink = `mailto:${pageConfig.receiverEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <div id="contect"
      className="w-full min-h-screen bg-cover bg-center flex items-center
                 md:justify-start justify-center px-4 md:px-16"
      style={{
        backgroundImage: `url(${pageConfig.backgroundImage})`,
      }}
    >
      {/* Floating Card */}
      <div
        className="bg-[#EAE6DF]/95 backdrop-blur-md
                   w-full max-w-xl rounded-3xl shadow-2xl
                   p-8 md:p-12 m-10 md:m-20"
      >
        <h2 className="text-3xl font-semibold mb-8 text-gray-800">
          Contact Us
        </h2>

        <div className="space-y-6">
          {/* Name Row */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              name="firstName"
              placeholder="First name *"
              onChange={handleChange}
              className="px-5 py-3 rounded-full border outline-none"
            />

            <input
              name="lastName"
              placeholder="Last name *"
              onChange={handleChange}
              className="px-5 py-3 rounded-full border outline-none"
            />
          </div>

          {/* Email */}
          <input
            name="email"
            placeholder="Email *"
            onChange={handleChange}
            className="w-full px-5 py-3 rounded-full border outline-none"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            onChange={handleChange}
            className="w-full px-5 py-3 rounded-2xl border outline-none"
          />

          {/* Button */}
          <button
            onClick={handleSubmit}
            className="w-full py-3 rounded-full bg-black text-white hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </div>
      </div>
    </div>
  );
}