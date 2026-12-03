
'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Check } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const fieldVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease,
    },
  },
};

const projects = [
  { name: 'Harmony', location: 'Avinashi Road' },
  { name: 'Onelife', location: 'Vedapatti' },
  { name: 'Altitude', location: 'Ganapathy' },
  { name: 'Lotus Meadows', location: 'Saravanampatti' },
  { name: 'Central 16', location: 'Ramanathapuram' },
];

export default function ContactForm() {
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Validation
  const isNameValid =
    name.trim().length > 0 && /^[A-Za-z ]+$/.test(name.trim());

  const isPhoneValid = /^\d{10}$/.test(phone);

  const isEmailValid =
    email.trim() === '' ||
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const isProjectValid = project.trim().length > 0;

  const isFormValid =
    isNameValid &&
    isPhoneValid &&
    isEmailValid &&
    isProjectValid &&
    !isSubmitting;

  // Submit
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isFormValid || isSubmitting) return;

    setIsSubmitting(true);
    setSuccess(false);

    try {
      const finalMessage = `I am interested in ${project}${
        message.trim() ? `\n\n${message.trim()}` : ''
      }`;

      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone,
          message: finalMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || 'Something went wrong');
      }

      setName('');
      setEmail('');
      setPhone('');
      setProject('');
      setMessage('');
      setSuccess(true);
    } catch (error) {
      console.error('FORM SUBMIT ERROR:', error);
      alert('Unable to submit your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const motionSettings = shouldReduceMotion
    ? {}
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once: true, amount: 0.15 },
        variants: {
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.09 },
          },
        },
      };

  // Input styling - visible placeholders
  const inputClass =
    'peer h-[58px] w-full border-0 border-b border-[#d9d2cc] bg-transparent px-0 pt-6 text-[17px] font-normal text-[#49382d] outline-none transition-all duration-300 placeholder:text-[14px] placeholder:text-[#aaa19b] hover:border-[#b9854d] focus:border-[#b9854d] focus:bg-transparent sm:h-[62px] sm:text-[18px] sm:placeholder:text-[15px]';

  // Increased label typography
  const labelClass =
    'pointer-events-none absolute left-0 top-[5px] text-[14px] font-medium tracking-[0.01em] text-[#9f9690] transition-colors duration-300 peer-focus:text-[#b9854d] sm:text-[15px]';

  const [projectOpen, setProjectOpen] = useState(false);
  const projectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        projectRef.current &&
        !projectRef.current.contains(event.target as Node)
      ) {
        setProjectOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <motion.form
      onSubmit={handleSubmit}
      {...motionSettings}
      className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-6"
    >
      {/* Name */}
      <motion.div variants={fieldVariants} className="relative">
        <label htmlFor="name" className={labelClass}>
          Your Name *
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {
            const value = e.target.value;
            if (/^[A-Za-z ]*$/.test(value)) setName(value);
          }}
          className={inputClass}
        />
      </motion.div>

      {/* Email */}
      <motion.div variants={fieldVariants} className="relative">
        <label htmlFor="email" className={labelClass}>
          Email Address
        </label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </motion.div>

      {/* Phone */}
      <motion.div variants={fieldVariants} className="relative">
        <label
          htmlFor="phone"
          className="pointer-events-none absolute left-0 top-[5px] text-[14px] font-medium tracking-[0.01em] text-[#9f9690] sm:text-[15px]"
        >
          Phone *
        </label>

        <div className="flex h-[58px] items-end border-b border-[#d9d2cc] transition-colors duration-300 focus-within:border-[#b9854d] sm:h-[62px]">
          <span className="mb-0 flex h-[37px] items-center border-r border-[#ddd6d0] pr-3 text-[16px] font-normal text-[#7f756e]">
            +91
          </span>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="Enter phone number"
            value={phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '').slice(0, 10);
              setPhone(value);
            }}
            className="h-[37px] min-w-0 flex-1 border-0 bg-transparent px-3 text-[17px] font-normal text-[#49382d] outline-none placeholder:text-[14px] placeholder:text-[#aaa19b] sm:text-[18px] sm:placeholder:text-[15px]"
          />

          {phone.length === 10 && (
            <span className="mb-2 mr-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#bd8b55]/10 text-[#bd8b55]">
              <Check size={13} strokeWidth={2} />
            </span>
          )}
        </div>

        {phone.length > 0 && phone.length < 10 && (
          <p className="mt-1.5 text-[13px] text-[#b77e45]">
            {10 - phone.length} digits remaining
          </p>
        )}
      </motion.div>

      {/* Project */}
      <motion.div variants={fieldVariants} className="relative">
        <div className="relative z-30" ref={projectRef}>
          <label
            htmlFor="project"
            className="pointer-events-none absolute left-0 top-[5px] z-10 text-[14px] font-medium tracking-[0.01em] text-[#9f9690] sm:text-[15px]"
          >
            Interested Project *
          </label>

          <button
            id="project"
            type="button"
            aria-haspopup="listbox"
            aria-expanded={projectOpen}
            onClick={() => setProjectOpen((prev) => !prev)}
            className={`group flex h-[58px] w-full items-end justify-between border-0 border-b bg-transparent px-0 pb-2 pt-5 text-left text-[17px] font-normal outline-none transition-colors duration-300 sm:h-[62px] sm:text-[15px] ${
              projectOpen
                ? 'border-[#b9854d]'
                : 'border-[#d9d2cc] hover:border-[#b9854d]'
            }`}
          >
            <span
              className={`truncate ${
                project ? 'text-[#49382d]' : 'text-[#aaa19b]'
              }`}
            >
              {project || 'Select a project'}
            </span>

            <motion.span
              animate={{ rotate: projectOpen ? 180 : 0 }}
              transition={{ duration: 0.25 }}
              className="ml-3 shrink-0 text-[#9f9690]"
            >
              <ChevronDown size={19} strokeWidth={1.5} />
            </motion.span>
          </button>

          <AnimatePresence>
            {projectOpen && (
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: -8, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.22, ease }}
                role="listbox"
                aria-label="Select interested project"
                className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-lg border border-[#e4ddd7] bg-white p-2 shadow-[0_15px_40px_rgba(65,45,30,0.12)]"
              >
                <div className="max-h-65 overflow-y-auto">
                  {projects.map((item, index) => {
                    const projectName = `${item.name} – ${item.location}`;
                    const isSelected = project === projectName;

                    return (
                      <motion.button
                        key={item.name}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, x: -8 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: shouldReduceMotion ? 0 : index * 0.035,
                        }}
                        onClick={() => {
                          setProject(projectName);
                          setProjectOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-md px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#bd8b55]/10'
                            : 'hover:bg-[#f8f2ec]'
                        }`}
                      >
                        <span className="flex min-w-0 flex-col">
                          <span className="text-[16px] font-semibold text-[#49382d]">
                            {item.name}
                          </span>

                          <span className="mt-0.5 text-[14px] text-[#96877b]">
                            {item.location}
                          </span>
                        </span>

                        {isSelected && (
                          <Check
                            size={17}
                            className="shrink-0 text-[#bd8b55]"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Message */}
      <motion.div
        variants={fieldVariants}
        className="relative sm:col-span-2"
      >
        <label htmlFor="message" className={labelClass}>
          Your Message
        </label>

        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder="Type your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-[105px] w-full resize-none border-0 border-b border-[#d9d2cc] bg-transparent px-0 pt-7 pb-3 text-[17px] font-normal leading-relaxed text-[#49382d] outline-none transition-colors duration-300 placeholder:text-[14px] placeholder:text-[#aaa19b] hover:border-[#b9854d] focus:border-[#b9854d] focus:bg-transparent sm:min-h-[115px] sm:text-[18px] sm:placeholder:text-[15px]"
        />
      </motion.div>

      {/* Submit */}
      <motion.div
        variants={fieldVariants}
        className="flex justify-center sm:col-span-2"
      >
        <motion.button
          type="submit"
          disabled={!isFormValid}
          whileHover={
            shouldReduceMotion || !isFormValid
              ? undefined
              : { y: -2, scale: 1.02 }
          }
          whileTap={
            shouldReduceMotion || !isFormValid
              ? undefined
              : { scale: 0.97 }
          }
          className="group inline-flex h-12 min-w-[136px] items-center justify-between gap-4 rounded-full bg-[#bd8b55] py-1.5 pr-1.5 pl-5 text-[15px] font-medium tracking-wide text-white shadow-[0_8px_20px_rgba(189,139,85,0.18)] transition-all duration-300 hover:bg-[#a97642] hover:shadow-[0_12px_25px_rgba(189,139,85,0.25)] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
        >
          <span>
            {isSubmitting ? 'Submitting...' : 'Submit Now'}
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#bd8b55] transition-transform duration-300 group-hover:translate-x-0.5">
            <ArrowRight size={18} strokeWidth={1.8} />
          </span>
        </motion.button>
      </motion.div>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-[15px] font-medium text-green-800 sm:col-span-2"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={20} />
          Thank you! Your enquiry has been submitted successfully.
        </motion.div>
      )}
    </motion.form>
  );
}
