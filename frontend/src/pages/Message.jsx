
import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  Send,
  User,
  Mail,
  MessageSquare,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:8000/api"}/contact/`;

function Message() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await axios.post(API_URL, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setSuccess(
        "Your message has been sent successfully! Thank you for reaching out."
      );

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("Message submission error:", err);

      if (err.response?.data?.detail) {
        setError(
          typeof err.response.data.detail === "string"
            ? err.response.data.detail
            : "Please check your details and try again."
        );
      } else {
        setError(
          "Unable to send your message. Please try again later."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050807] px-5 pb-24 pt-12 sm:px-8 lg:px-12">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-400/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-emerald-400/[0.05] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Back button */}
        <Link
          to="/contact"
          className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-gray-400 transition-all hover:border-emerald-400/40 hover:text-emerald-400"
        >
          <ArrowLeft size={16} />
          Back to Contact
        </Link>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-xs font-semibold tracking-[0.25em] text-emerald-400">
            <MessageSquare size={14} />
            SEND A MESSAGE
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Talk <span className="text-emerald-400">Together.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Have an opportunity, project idea, or question?
            Write me a message. I'd love to hear from you.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto max-w-3xl rounded-3xl border border-emerald-400/15 bg-[#0a110e]/90 p-6 shadow-[0_0_60px_rgba(0,255,157,0.04)] backdrop-blur-xl sm:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name and Email */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/70"
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-white/10 bg-[#050807] py-4 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400/70"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#050807] py-4 pl-12 pr-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
                  />
                </div>
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                required
                maxLength={200}
                className="w-full rounded-xl border border-white/10 bg-[#050807] px-4 py-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-gray-300"
              >
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={6}
                required
                maxLength={5000}
                className="w-full resize-y rounded-xl border border-white/10 bg-[#050807] px-4 py-4 text-sm leading-7 text-white outline-none transition-all placeholder:text-gray-600 focus:border-emerald-400/50 focus:ring-2 focus:ring-emerald-400/10"
              />

              <p className="mt-2 text-right text-xs text-gray-600">
                {formData.message.length}/5000
              </p>
            </div>

            {/* Success */}
            {success && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.07] p-4 text-sm leading-6 text-emerald-300"
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                {success}
              </div>
            )}

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/[0.07] p-4 text-sm leading-6 text-red-300"
              >
                <AlertCircle size={20} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-emerald-400 px-6 py-4 font-bold text-black shadow-[0_0_25px_rgba(0,255,157,0.12)] transition-all duration-300 hover:bg-emerald-300 hover:shadow-[0_0_35px_rgba(0,255,157,0.22)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={19} className="animate-spin" />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                  Send Message
                </>
              )}
            </button>

            <p className="text-center text-xs text-gray-600">
              Your message will be securely submitted through the NEXUS contact system.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

export default Message;
