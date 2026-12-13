
import { motion } from "framer-motion";
import { Phone, Mail, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const contactMethods = [
  {
    name: "WhatsApp",
    description: "Let's chat directly",
    link: "https://wa.me/919827282597",
    color: "#25D366",
    type: "whatsapp",
    external: true,
  },
  {
    name: "LinkedIn",
    description: "Connect and message me",
    link: "https://www.linkedin.com/in/kalakanhu-swain-5a2360361/",
    color: "#0A66C2",
    type: "linkedin",
    external: true,
  },
  {
    name: "Call Me",
    description: "Let's talk directly",
    link: "tel:+919827282597",
    color: "#00FF9D",
    type: "phone",
    external: false,
  },
  {
    name: "Email",
    description: "Send me a message",
    link: "/message",
    color: "#EA4335",
    type: "email",
    internal: true,
  },
];

function ContactIcon({ type }) {
  if (type === "whatsapp") {
    return (
      <svg viewBox="0 0 48 48" width="34" height="34" fill="none">
        <path
          fill="currentColor"
          d="M24 4C13 4 4 12.8 4 23.7c0 3.8 1.1 7.5 3.1 10.7L4 44l10-2.6A20.2 20.2 0 0 0 24 44c11 0 20-8.9 20-19.8C44 13 35 4 24 4Zm0 36.5c-3.2 0-6.4-.9-9.1-2.7l-.7-.4-5.9 1.5 1.6-5.7-.5-.8a16.3 16.3 0 0 1-2.5-8.7C6.9 14.6 14.6 7 24 7s17.1 7.5 17.1 16.8S33.4 40.5 24 40.5Z"
        />
        <path
          fill="currentColor"
          d="M34 28.2c-.5-.3-3-1.5-3.5-1.7-.5-.2-.8-.3-1.1.3-.4.5-1.3 1.7-1.6 2-.3.3-.6.4-1.1.1-.5-.2-2.1-.8-4-2.4-1.5-1.3-2.5-2.9-2.8-3.4-.3-.5 0-.8.2-1.1.2-.2.5-.6.8-.9.2-.3.3-.5.5-.9.2-.3.1-.6 0-.9-.1-.2-1.1-2.7-1.5-3.7-.4-1-.8-.9-1.1-.9h-1c-.4 0-.9.1-1.4.6-.5.5-1.8 1.7-1.8 4.2s1.8 4.9 2.1 5.2c.3.4 3.5 5.4 8.5 7.4 1.2.5 2.1.8 2.8 1 1.2.4 2.3.3 3.2.2 1-.2 3-1.2 3.4-2.4.4-1.2.4-2.2.3-2.4-.1-.2-.5-.4-1-.7Z"
        />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52C22 2.68 21.31 2 20.45 2ZM8.1 18.6H5.17V9.2H8.1v9.4ZM6.63 7.92a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM18.83 18.6H15.9v-4.57c0-1.09-.02-2.49-1.52-2.49-1.53 0-1.76 1.19-1.76 2.41v4.65H9.69V9.2h2.81v1.28h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.51 1.95 3.51 4.49v5.15Z" />
      </svg>
    );
  }

  if (type === "phone") {
    return <Phone size={34} strokeWidth={1.8} />;
  }

  return <Mail size={34} strokeWidth={1.8} />;
}

function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050807] py-28 sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00ff9d]/[0.06] blur-[120px]" />

      <div className="nexus-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00ff9d]/20 bg-[#00ff9d]/[0.06] px-4 py-2 text-xs font-semibold tracking-[0.25em] text-[#00ff9d]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff9d]" />
            GET IN TOUCH
          </span>

          <h2 className="mb-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's Start a{" "}
            <span className="text-[#00ff9d]">Conversation.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Have a project idea, opportunity, or just want to connect?
            Feel free to reach out through any of these platforms.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((item, index) => {
            const CardContent = (
              <>
                <div
                  className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:scale-110"
                  style={{ color: item.color }}
                >
                  <ContactIcon type={item.type} />
                </div>

                <h3 className="mb-2 text-lg font-semibold text-white">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.description}
                </p>

                <ArrowUpRight
                  size={18}
                  className="absolute right-5 top-5 text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#00ff9d]"
                />
              </>
            );

            const cardClass =
              "group relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a110e] p-6 text-center transition-all duration-300 hover:border-[#00ff9d]/40 hover:bg-[#0d1712] hover:shadow-[0_0_35px_rgba(0,255,157,0.08)]";

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
              >
                {item.internal ? (
                  <Link to={item.link} className={cardClass}>
                    {CardContent}
                  </Link>
                ) : (
                  <a
                    href={item.link}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={cardClass}
                  >
                    {CardContent}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        <p className="mt-14 text-center text-sm text-gray-500">
          Open to opportunities, collaborations, and meaningful conversations.
        </p>
      </div>
    </section>
  );
}

export default Contact;
