'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { FormEvent, useEffect, useRef, useState } from 'react';

type Message = {
  id: number;
  role: 'user' | 'bot';
  text: string;
};

type Props = {
  mascot?: string;
  teaser?: string;
  title?: string;
  welcome?: string;
  endpoint?: string;
};

type ApiResponse = {
  reply?: string;
};

export default function ChatbotWidget({
  mascot = '/images/home/faq/mascot.webp',
  teaser = 'May I help you?',
  title = 'Infinium Assistant',
  welcome = 'Hi! 👋 I can help you with our projects, pricing, site visits and more. What are you looking for?',
  endpoint,
}: Props) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'bot',
      text: welcome,
    },
  ]);

  const endRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);
  const widgetRef = useRef<HTMLDivElement>(null);

  const [showTeaser, setShowTeaser] = useState(true);
  const [isLarge, setIsLarge] = useState(true);

  // After 15 seconds:
  // mascot becomes small + teaser disappears permanently.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLarge(false);
      setShowTeaser(false);
    }, 15_000);

    return () => window.clearTimeout(timer);
  }, []);

  // Close with Escape.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  // Close when clicking outside widget.
  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (widgetRef.current && !widgetRef.current.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open]);

  // Scroll to latest message.
  useEffect(() => {
    if (!open) return;

    endRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    });
  }, [messages, typing, open]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = input.trim();

    if (!text || typing) return;

    const userMessage: Message = {
      id: idRef.current++,
      role: 'user',
      text,
    };

    const updatedHistory = [...messages, userMessage];

    setMessages(updatedHistory);
    setInput('');
    setTyping(true);

    let reply = 'Thanks! Our team will get back to you shortly.';

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: text,
            history: updatedHistory,
          }),
        });

        if (!response.ok) {
          throw new Error(
            `Chat request failed with status ${response.status}`,
          );
        }

        const data: ApiResponse = await response.json();

        if (typeof data.reply === 'string' && data.reply.trim()) {
          reply = data.reply;
        }
      }
    } catch (error) {
      console.error('Chatbot error:', error);
      reply = 'Sorry, something went wrong. Please try again.';
    } finally {
      setMessages((current) => [
        ...current,
        {
          id: idRef.current++,
          role: 'bot',
          text: reply,
        },
      ]);

      setTyping(false);
    }
  };

  const handleOpen = () => {
    setOpen((current) => !current);
    setShowTeaser(false);
    setIsLarge(false);
  };

  return (
    <div
      ref={widgetRef}
      className="
        pointer-events-none
        fixed
        inset-x-0
        bottom-0
        z-[9999]
        flex
        flex-col
        items-start
        px-2
        pb-[max(0.5rem,env(safe-area-inset-bottom))]
        sm:left-0
        sm:right-auto
        sm:inset-x-auto
        sm:px-0
        sm:pb-2
      "
    >
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={title}
            aria-modal="false"
            initial={{
              opacity: 0,
              y: 24,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 24,
              scale: 0.96,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              pointer-events-auto
              mb-2
              ml-0
              flex
              w-full
              flex-col
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-2xl
              ring-1
              ring-black/5

              h-[min(620px,calc(100svh-5.5rem))]

              sm:ml-2
              sm:h-[min(560px,calc(100svh-7rem))]
              sm:w-[min(380px,calc(100vw-1.5rem))]
            "
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-[#182238] px-3.5 py-3.5 sm:px-4 sm:py-4">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="relative h-10 w-10 shrink-0 sm:h-12 sm:w-12">
                  <Image
                    src={mascot}
                    alt="Chat assistant mascot"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>

                <div className="min-w-0 leading-tight text-white">
                  <p className="truncate text-sm font-semibold">
                    {title}
                  </p>

                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/75">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                    Online
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="
                  absolute
                  top-2.5
                  right-2.5
                  grid
                  h-9
                  w-9
                  place-items-center
                  rounded-full
                  bg-white/10
                  text-white
                  backdrop-blur
                  transition
                  hover:bg-white/20
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-white
                  active:scale-95
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div
              className="
                flex-1
                min-h-0
                space-y-3
                overflow-y-auto
                overscroll-contain
                bg-[#f5f8fc]
                px-3
                py-3.5
                sm:px-4
                sm:py-4
              "
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === 'user'
                      ? 'justify-end'
                      : 'justify-start'
                  }`}
                >
                  <p
                    className={`
                      max-w-[88%]
                      rounded-2xl
                      px-3.5
                      py-2.5
                      text-[13px]
                      leading-relaxed
                      whitespace-pre-wrap
                      sm:max-w-[82%]
                      ${
                        message.role === 'user'
                          ? 'rounded-br-sm bg-[#182238] text-white'
                          : 'rounded-bl-sm bg-white text-[#182238] shadow-sm'
                      }
                    `}
                  >
                    {message.text}
                  </p>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <span className="flex gap-1 rounded-2xl rounded-bl-sm bg-white px-3.5 py-3 shadow-sm">
                    {[0, 1, 2].map((index) => (
                      <span
                        key={index}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#182238]/50"
                        style={{
                          animationDelay: `${index * 0.15}s`,
                        }}
                      />
                    ))}
                  </span>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={submit}
              className="
                flex
                shrink-0
                items-center
                gap-2
                border-t
                border-black/5
                bg-white
                p-2.5
                pb-[max(0.625rem,env(safe-area-inset-bottom))]
                sm:p-3
              "
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your message..."
                aria-label="Type your message"
                disabled={typing}
                enterKeyHint="send"
                autoComplete="off"
                className="
                  h-11
                  min-w-0
                  flex-1
                  rounded-full
                  bg-[#f5f8fc]
                  px-4
                  text-[14px]
                  text-[#182238]
                  outline-none
                  placeholder:text-[#182238]/45
                  focus:ring-2
                  focus:ring-[#182238]/20
                  disabled:opacity-60
                  sm:h-10
                  sm:text-[13px]
                "
              />

              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="
                  grid
                  h-11
                  w-11
                  shrink-0
                  place-items-center
                  rounded-full
                  bg-[#182238]
                  text-white
                  transition
                  hover:bg-[#22304d]
                  active:scale-95
                  disabled:opacity-40
                  sm:h-10
                  sm:w-10
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <div className="pointer-events-auto flex w-full items-end justify-end gap-2 sm:w-auto sm:gap-3">
        {/* Teaser */}
        <AnimatePresence>
          {showTeaser && !open && (
            <motion.div
              initial={{
                opacity: 0,
                x: -12,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                x: -12,
                scale: 0.9,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative
                order-2
                mb-6
                max-w-[calc(100vw-110px)]
                sm:mb-10
                sm:max-w-none
              "
            >
              <button
                type="button"
                onClick={handleOpen}
                className="
                  rounded-full
                  bg-white
                  px-3.5
                  py-2
                  text-[12px]
                  font-medium
                  whitespace-nowrap
                  text-[#182238]
                  shadow-lg
                  ring-1
                  ring-black/5
                  transition
                  hover:-translate-y-0.5
                  active:scale-95
                  sm:px-4
                  sm:py-2
                  sm:text-[13px]
                "
              >
                {teaser}
              </button>

              <span
                aria-hidden
                className="absolute top-1/2 left-[-5px] h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-white"
              />

              <button
                type="button"
                onClick={() => {
                  setShowTeaser(false);
                  setIsLarge(false);
                }}
                aria-label="Dismiss"
                className="
                  absolute
                  -top-2
                  -right-1
                  grid
                  h-6
                  w-6
                  place-items-center
                  rounded-full
                  bg-[#182238]
                  text-[11px]
                  text-white
                  shadow
                  active:scale-90
                "
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mascot */}
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label={open ? 'Close chat' : 'Open chat'}
          aria-expanded={open}
          animate={{
            width: isLarge ? 150 : 100,
            height: isLarge ? 170 : 100,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            relative
            order-1
            m-0
            shrink-0
            border-0
            bg-transparent
            p-0
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#182238]
          "
        >
          {!open && isLarge && (
            <span
              aria-hidden
              className="
                absolute
                bottom-2
                left-1/2
                -z-10
                h-24
                w-24
                -translate-x-1/2
                animate-ping
                rounded-full
                bg-[#182238]/15
                [animation-duration:2.4s]
              "
            />
          )}

          <Image
            src={mascot}
            alt="Chat assistant mascot"
            fill
            sizes="170px"
            priority
            className={`object-contain object-bottom ${
              isLarge ? '' : 'scale-[1.18]'
            }`}
          />

          <span
            aria-hidden
            className={`
              absolute
              rounded-full
              border-2
              border-white
              bg-emerald-400
              shadow
              transition-all
              duration-500
              ${
                isLarge
                  ? 'top-4 right-3 h-4 w-4'
                  : 'top-1.5 right-1.5 h-3.5 w-3.5'
              }
            `}
          />
        </motion.button>
      </div>
    </div>
  );
}