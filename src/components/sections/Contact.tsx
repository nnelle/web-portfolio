
"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

import {
  ArrowUpRight,
  GitBranch,
  Mail,
  X,
  Send,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

export default function Contact() {
  const reduceMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState("");

  const reveal = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const revealTransition = {
    duration: reduceMotion ? 0 : 0.7,
    ease: [0.22, 1, 0, 1] as const,
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsSending(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const templateParams = {
      reply_to: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("Email service is not configured yet.");
      }

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      setStatus("Your message has been sent successfully!");
      form.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus(
        "Sorry, your message could not be sent. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  const closeForm = () => {
    if (!isSending) {
      setIsOpen(false);
      setStatus("");
    }
  };

  return (
    <>
      <motion.section
        id="contact"
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={reveal}
        transition={revealTransition}
        className="section-divider container-custom scroll-mt-24 py-20 sm:py-28"
      >
        {/* Section Heading */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm">
          Contact
        </p>

        <div className="mt-7 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Have a project in mind?
              <br />
              <span className="text-gradient font-normal italic">
                Let's make it happen.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-muted sm:text-base">
              I'm open to opportunities where I can contribute,
              continue learning, and build meaningful software.
              Feel free to explore my work or connect with me.
            </p>
          </div>

          {/* Contact Actions */}
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <motion.a
              href="https://github.com/nnelle"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-primary/30 bg-linear-to-r from-[#687bb9] to-[#8275a9] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#687bb9]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#687bb9]/30"
            >
              <GitBranch size={17} />
              Visit my GitHub
              <ArrowUpRight size={16} />
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setIsOpen(true)}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="glass inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-primary/40"
            >
              <Mail size={17} />
              Send me an email
            </motion.button>
          </div>
        </div>
      </motion.section>

      {/* Contact Form Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
            onClick={closeForm}
            className="fixed inset-0 z-100 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-form-title"
              className="glass-card relative my-auto w-full max-w-lg rounded-3xl p-6 shadow-2xl sm:p-8"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeForm}
                disabled={isSending}
                aria-label="Close contact form"
                className="absolute right-5 top-5 rounded-full border border-white/10 p-2 text-muted transition hover:bg-white/10 hover:text-white disabled:opacity-50"
              >
                <X size={18} />
              </button>

              {/* Form Heading */}
              <div className="pr-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  Get in touch
                </p>

                <h2
                  id="contact-form-title"
                  className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
                >
                  Let's talk about your project.
                </h2>

                <p className="mt-3 text-sm leading-7 text-muted">
                  Have a question or an opportunity? Send me a message
                  and I'll get back to you.
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                    maxLength={150}
                    className="w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-primary/60 focus:bg-white/6"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message here..."
                    required
                    maxLength={5000}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted/60 focus:border-primary/60 focus:bg-white/6"
                  />
                </div>

                {/* Submission Status */}
                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
                      status.startsWith("Your message")
                        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                        : "border-red-500/20 bg-red-500/10 text-red-300"
                    }`}
                  >
                    {status.startsWith("Your message") && (
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    )}
                    <span>{status}</span>
                  </div>
                )}

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-primary/30 bg-linear-to-r from-[#687bb9] to-[#8275a9] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#687bb9]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#687bb9]/30 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSending ? (
                    <>
                      <LoaderCircle size={17} className="animate-spin" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send size={17} />
                      Send message
                    </>
                  )}
                </button>
              </form>

              <p className="mt-5 text-center text-xs text-muted">
                Your message will be sent directly to my email.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
