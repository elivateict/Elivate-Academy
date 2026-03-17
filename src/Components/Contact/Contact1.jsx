import { useState } from "react";

function Contact1() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setMessage({
        type: "error",
        text: "Please fill in all required fields",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Message sent successfully! We will get back to you soon.",
        });
        // Reset form
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setMessage({
          type: "error",
          text: data.message || "Failed to send message. Please try again.",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0b1220] via-[#0f1b2d] to-[#050914] px-4 py-16">
      <div className="w-full max-w-lg bg-[#0f1b2d]/90 backdrop-blur-xl border border-[#1f2b45] rounded-2xl shadow-2xl p-8">
        {/* Title */}
        <h1 className="text-2xl font-bold text-indigo-400 mb-1">
          Contact Us
        </h1>
        <p className="text-gray-400 text-sm mb-6">
          Have a question? Send us a message.
        </p>

        {/* Success/Error Message */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-500/20 border border-green-500/50 text-green-300"
                : "bg-red-500/20 border border-red-500/50 text-red-300"
            }`}
          >
            <p className="text-sm">{message.text}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="text-gray-300 text-sm block mb-1">
              Full Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full bg-[#0b1220] border border-[#1f2b45] text-gray-200 px-4 py-2.5 rounded-lg focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm block mb-1">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full bg-[#0b1220] border border-[#1f2b45] text-gray-200 px-4 py-2.5 rounded-lg focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <label className="text-gray-300 text-sm block mb-1">
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+25261xxxxxxx"
              className="w-full bg-[#0b1220] border border-[#1f2b45] text-gray-200 px-4 py-2.5 rounded-lg focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="text-gray-300 text-sm block mb-1">
              Subject *
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What is this about?"
              className="w-full bg-[#0b1220] border border-[#1f2b45] text-gray-200 px-4 py-2.5 rounded-lg focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-gray-300 text-sm block mb-1">
              Message *
            </label>
            <textarea
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full bg-[#0b1220] border border-[#1f2b45] text-gray-200 px-4 py-2.5 rounded-lg resize-none focus:outline-none focus:border-indigo-500"
              required
            ></textarea>
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full mt-4 bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white py-3 rounded-xl font-semibold transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact1;
  