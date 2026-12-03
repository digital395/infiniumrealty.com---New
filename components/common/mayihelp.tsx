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
  const [showTeaser, setShowTeaser] = useState(true);
  const [isLarge, setIsLarge] = useState(true);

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

  // Keep mascot large for 1 minute.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLarge(false);
    }, 60_000);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  // Close chat with Escape.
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
            `Chat request failed with status ${response.status}`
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
    <div className="pointer-events-none fixed bottom-0 left-0 z-[60] flex flex-col items-start">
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
              ml-2
              flex
              h-[min(560px,calc(100svh-7rem))]
              w-[min(380px,calc(100vw-1.5rem))]
              flex-col
              overflow-hidden
              rounded-2xl
              bg-white
              shadow-2xl
              ring-1
              ring-black/5
            "
          >
            {/* Header */}
            <div className="relative shrink-0 overflow-hidden bg-[#182238] px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0">
                  <Image
                    src={mascot}
                    alt="Chat assistant mascot"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>

                <div className="leading-tight text-white">
                  <p className="text-sm font-semibold">{title}</p>

                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/75">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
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
                  right-3
                  top-3
                  grid
                  h-8
                  w-8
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
                space-y-3
                overflow-y-auto
                bg-[#f5f8fc]
                px-4
                py-4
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
                      max-w-[82%]
                      whitespace-pre-wrap
                      rounded-2xl
                      px-3.5
                      py-2
                      text-[13px]
                      leading-relaxed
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
                items-center
                gap-2
                border-t
                border-black/5
                bg-white
                p-3
              "
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type your message..."
                aria-label="Type your message"
                disabled={typing}
                className="
                  h-10
                  min-w-0
                  flex-1
                  rounded-full
                  bg-[#f5f8fc]
                  px-4
                  text-[13px]
                  text-[#182238]
                  outline-none
                  placeholder:text-[#182238]/45
                  focus:ring-2
                  focus:ring-[#182238]/20
                  disabled:opacity-60
                "
              />

              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="
                  grid
                  h-10
                  w-10
                  shrink-0
                  place-items-center
                  rounded-full
                  bg-[#182238]
                  text-white
                  transition
                  hover:bg-[#22304d]
                  active:scale-95
                  disabled:opacity-40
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
      <div className="pointer-events-auto flex items-end gap-3">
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
              className="order-2 relative mb-10"
            >
              <button
                type="button"
                onClick={handleOpen}
                className="
                  rounded-full
                  bg-white
                  px-4
                  py-2
                  text-[13px]
                  font-medium
                  whitespace-nowrap
                  text-[#182238]
                  shadow-lg
                  ring-1
                  ring-black/5
                  transition
                  hover:-translate-y-0.5
                "
              >
                {teaser}
              </button>

              <span
                aria-hidden
                className="
                  absolute
                  left-[-5px]
                  top-1/2
                  h-2.5
                  w-2.5
                  -translate-y-1/2
                  rotate-45
                  bg-white
                "
              />

              <button
                type="button"
                onClick={() => setShowTeaser(false)}
                aria-label="Dismiss"
                className="
                  absolute
                  -right-1
                  -top-2
                  grid
                  h-5
                  w-5
                  place-items-center
                  rounded-full
                  bg-[#182238]
                  text-[10px]
                  text-white
                  shadow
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
            width: isLarge ? 150 : 72,
            height: isLarge ? 170 : 72,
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
            order-1
            relative
            m-0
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
            className="object-contain object-bottom"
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
                  ? 'right-3 top-4 h-4 w-4'
                  : 'right-1 top-1 h-3 w-3'
              }
            `}
          />
        </motion.button>
      </div>
    </div>
  );
}
