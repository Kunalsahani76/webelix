import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const env = import.meta.env as Record<string, string | undefined>;
      const serviceId = (env.VITE_EMAILJS_SERVICE_ID || "").trim();
      const templateId = (env.VITE_EMAILJS_TEMPLATE_ID || "").trim();
      const publicKey = (env.VITE_EMAILJS_PUBLIC_KEY || "").trim();

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS config missing. Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY in .env");
      }

      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            phone: formData.phone || "Not provided",
            message: formData.message,
            to_email: "kunalsahani76@gmail.com",
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        const normalizedError = errorText.toLowerCase();
        if (normalizedError.includes("template id not found")) {
          throw new Error(
            `EmailJS template not found. Check Template ID in EmailJS dashboard. Current: ${templateId}`,
          );
        }
        if (normalizedError.includes("service id not found")) {
          throw new Error(
            `EmailJS service not found. Check Service ID in EmailJS dashboard. Current: ${serviceId}`,
          );
        }
        if (normalizedError.includes("public key is invalid") || normalizedError.includes("user_id")) {
          throw new Error("EmailJS Public Key invalid. Please re-check VITE_EMAILJS_PUBLIC_KEY.");
        }
        throw new Error(errorText || "Unable to send message. Please try again.");
      }

      setSubmitStatus({ type: "success", message: "Message sent successfully. We will contact you soon." });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      setSubmitStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>

      {/* Decorative glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 text-center sm:mb-16"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-3xl font-bold text-transparent sm:mb-6 sm:text-5xl md:text-6xl">
            Let's Get Started
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-xl">
            Ready to transform your digital presence? Get in touch with us today
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full mt-6"></div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-6 scroll-mt-28">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Your Email"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all"
                  placeholder="Phone Number"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50 text-white placeholder-gray-500 focus:border-purple-500/50 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl font-semibold text-white text-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="w-5 h-5" />
              </motion.button>

              {submitStatus && (
                <p
                  className={`text-sm ${submitStatus.type === "success" ? "text-green-400" : "text-red-400"}`}
                  role="status"
                >
                  {submitStatus.message}
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 sm:space-y-8"
          >
            {/* WhatsApp CTA */}
            <div className="rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-600/20 to-green-700/20 p-6 backdrop-blur-sm sm:p-8">
              <MessageCircle className="w-12 h-12 text-green-400 mb-4" />
              <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">Chat on WhatsApp</h3>
              <p className="text-gray-300 mb-4">
                Get instant responses to your queries
              </p>
              <motion.a
                href="https://wa.me/6386051996"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-6 py-3 bg-green-600 hover:bg-green-700 rounded-xl font-semibold text-white transition-colors"
              >
                Start Chat
              </motion.a>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-700/50 bg-slate-900/50 p-5 backdrop-blur-sm transition-all hover:border-purple-500/30 sm:p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Email Us</h4>
                  <a href="mailto:kunalsahani76@gmail.com" className="text-gray-400 hover:text-purple-400 transition-colors">
                    kunalsahani76@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-700/50 bg-slate-900/50 p-5 backdrop-blur-sm transition-all hover:border-cyan-500/30 sm:p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-600 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Call Us</h4>
                  <a href="tel:+916386051996" className="text-gray-400 hover:text-cyan-400 transition-colors">
                    +91 6386051996
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-700/50 bg-slate-900/50 p-5 backdrop-blur-sm transition-all hover:border-purple-500/30 sm:p-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Visit Us</h4>
                  <p className="text-gray-400">
                    193/k, Shatabdipuram, Gorakhpur,<br />
                    Uttar Pradesh 273014
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
