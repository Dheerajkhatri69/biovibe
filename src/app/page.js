"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Home() {
  const { scrollY } = useScroll();

  // Parallax movement (limits the motion)
  const ySlow = useTransform(scrollY, [0, 300], [0, 80]);
  const yMedium = useTransform(scrollY, [0, 300], [0, 120]);
  const yFast = useTransform(scrollY, [0, 300], [0, 160]);

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const values = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      interestedIn: "Other",
      comments: formData.message,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.ok) {
        toast.success("Message sent successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        const errorData = await res.json();
        console.error("Submission failed:", errorData);
        toast.error(errorData.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Error sending message: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      <Toaster position="top-center" />

      {/* Decorative Circles */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute right-40 top-30 w-80 h-80 md:right-50 md:top-20 md:w-130 md:h-130 bg-primary/40 rounded-full"
      />

      <motion.div
        style={{ y: yMedium }}
        className="absolute right-0 top-40 w-32 h-32 md:-right-10 md:top-90 md:w-60 md:h-60 bg-primary/35 rounded-full opacity-70"
      >
        <div className="absolute top-4 right-5 w-10 h-10 md:top-8 md:right-10 md:w-20 md:h-20 bg-white rounded-full" />
      </motion.div>

      <motion.div
        style={{ y: yFast }}
        className="absolute -right-10 top-120 w-48 h-48 md:-right-5 md:top-150 md:w-100 md:h-100 bg-primary/70 rounded-full opacity-60"
      />

      {/* Header */}
      <header className="flex justify-center flex-col mt-6 md:mt-10 items-center text-center text-2xl md:text-3xl tracking-widest text-primary font-bold relative z-20">
        <span>BioVibe</span><span className="text-primary-foreground">PEPTIDES</span>
      </header>

      {/* Content */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[90vh] md:min-h-screen px-4 md:px-6 text-center py-12 md:py-0">
        <h1 className="max-w-5xl text-4xl md:text-8xl leading-none md:leading-tight font-serif text-[#0b2e27]">
          Supporting Providers <br />
          with Guidance on <br />
          Peptide Solutions
        </h1>

        <p className="mt-6 max-w-5xl text-base md:text-xl font-bold text-[#0b2e27]">
          Helping clinics and providers navigate the evolving peptide landscape
          with clarity, trusted insights, and reliable support.
        </p>

        <button
          onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="mt-8 md:mt-10 rounded-full border border-primary hover:text-primary font-bold bg-primary hover:bg-white px-6 py-3 md:px-8 md:py-4 text-white text-lg md:text-2xl tracking-wide transition"
        >
          Start a Consultation
        </button>
      </section>
      <section className="bg-white py-16 md:py-32 px-4 md:px-6">
        {/* Heading */}
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-6xl font-serif text-[#0b2e27] leading-tight">
            Why Providers Partner with BioVibe
          </h2>

          <p className="mt-6 max-w-5xl text-base md:text-xl font-bold text-[#0b2e27]">
            We don’t just provide access to information; we help providers make
            confident decisions. Our team focuses on:
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 md:mt-20 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {/* Card 1 */}
          <div className="bg-primary/20 rounded-3xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-serif text-[#009a79] mb-4">
              Clarity
            </h3>
            <p className="text-[#000000] font-serif text-lg leading-relaxed">
              Breaking down complex peptide information into practical insights.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-primary/20 rounded-3xl p-12 text-center">
            <h3 className="text-3xl font-serif text-[#009a79] mb-4">
              Compliance Awareness
            </h3>
            <p className="text-[#000000] font-serif text-lg leading-relaxed">
              Sharing best practices to help providers operate responsibly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-primary/20 rounded-3xl p-12 text-center">
            <h3 className="text-3xl font-serif text-[#009a79] mb-4">
              Provider Support
            </h3>
            <p className="text-[#000000] font-serif text-lg leading-relaxed">
              Resources and guidance explicitly designed for clinics and professionals.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-primary/20 rounded-3xl p-12 text-center">
            <h3 className="text-3xl font-serif text-[#009a79] mb-4">
              Transparency
            </h3>
            <p className="text-[#000000] font-serif text-lg leading-relaxed">
              Straightforward communication to help you understand options and opportunities.
            </p>
          </div>
        </div>
      </section>
      <section
        className="relative py-20 md:py-40 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: "url('/images/consultation-bg.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/80" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">

          {/* LEFT CONTENT */}
          <div className="flex justify-center flex-col">
            <h2 className="text-3xl md:text-6xl font-serif text-[#0b2e27] leading-tight">
              Areas of Consultation
            </h2>

            <p className="mt-6 text-base md:text-lg font-bold text-[#0b2e27] max-w-md">
              Our consulting covers a broad spectrum of peptide-related topics.
              We can help you understand:
            </p>
          </div>

          {/* RIGHT CONTENT */}
          <div className="space-y-12">
            {[
              {
                title: "General Peptides",
                desc: "Foundational compounds and their potential applications.",
              },
              {
                title: "Peptide Blends",
                desc: "How combinations are being explored in research and provider settings.",
              },
              {
                title: "Capsules & Alternative Formats",
                desc: "Delivery methods and considerations.",
              },
              {
                title: "Advanced Compounds",
                desc: "Updates on GLP-1 and other emerging areas.",
              },
            ].map((item, index) => (
              <div key={index}>
                <div className="border-t border-[#3b2a1a]/40 mb-6" />
                <h3 className="text-3xl font-serif text-[#009a79] mb-4">
                  {item.title}
                </h3>
                <p className="text-[#000000] font-serif text-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Compliance & Trust Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left: Image */}
        <div
          className="bg-cover bg-center min-h-100 lg:h-full w-full"
          style={{
            backgroundImage: "url('/images/compliance-bg.jpeg')",
          }}
        />

        {/* Right: Content */}
        <div className="bg-[#0b2e27] flex items-center justify-center px-8 lg:px-20 py-20">
          <div className="max-w-xl">
            <h2 className="text-5xl lg:text-6xl font-serif text-white leading-tight mb-8">
              Compliance & Trust
            </h2>

            <p className="text-white/90 text-lg leading-relaxed mb-6 font-serif">
              Our role is to provide information, context, and consulting services to
              support providers. All discussions are intended for professional use only.
              We do not sell or distribute products directly. Instead, we help you make
              informed decisions while keeping compliance and patient safety top of
              mind.
            </p>

            <p className="text-white/90 text-lg leading-relaxed font-serif">
              BioVibe provides access to high-quality peptides for research
              purposes only. These products are not intended for human consumption.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact-form"
        className="relative py-16 md:py-32 px-4 md:px-6 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage: "url('/images/consultation-bg.jpg')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/80" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-6xl font-serif text-[#0b2e27] leading-tight mb-4 md:mb-6">
              Let&apos;s Start the Conversation
            </h2>
            <p className="text-base md:text-lg text-[#0b2e27]">
              Connect with BioVibe to explore consulting support and resources tailored to your clinic.
            </p>
          </div>

          {/* Form */}
          <form className="space-y-8" onSubmit={handleSubmit}>
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#0b2e27] mb-2 text-sm font-semibold">
                  First Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[#0b2e27] mb-2 text-sm font-semibold">
                  Last Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-sm"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#0b2e27] mb-2 text-sm font-semibold">
                  Email Address <span className="text-primary">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[#0b2e27] mb-2 text-sm font-semibold">
                  Phone <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white text-gray-900 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition shadow-sm"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-[#0b2e27] mb-2 text-sm font-semibold">
                How can we help? <span className="text-primary">*</span>
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-white text-gray-900 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none shadow-sm"
              />
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-full transition text-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Start a Consultation"
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
      <footer className="bg-primary/30 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <div className="flex flex-col justify-center items-center text-center text-3xl tracking-widest text-primary font-bold">
            <span>BioVibe</span><span className="text-primary-foreground">PEPTIDES</span>
          </div>

          {/* Copyright */}
          <p className="text-[#0b2e27] text-sm">
            © 2026 BioVibe. All Rights Reserved. <a href="mailto:support@biovibepeptides.com" className="underline hover:text-primary">support@biovibepeptides.com</a>
          </p>
        </div>
      </footer>

    </main>
  );
}