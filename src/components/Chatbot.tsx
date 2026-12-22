import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { COMPANY } from '../data/company';
import { INDUSTRIES } from '../data/industries';
import { SERVICE_CATEGORIES, SERVICES } from '../data/services';
import { Link } from '../utils/router';

interface ChatLink {
  label: string;
  to: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  link?: ChatLink;
}

type QuoteStep = 'idle' | 'name' | 'company' | 'city' | 'service' | 'contact';

interface QuoteDraft {
  name?: string;
  company?: string;
  city?: string;
  service?: string;
  contact?: string;
}

interface StoredChatState {
  messages: ChatMessage[];
  quoteStep: QuoteStep;
  quoteDraft: QuoteDraft;
}

const STORAGE_KEY = 'usbg_assistant_chat_v1';
const QUICK_REPLIES = ['Services', 'Industries', 'Request a quote', 'Contact us'];
const OPENING_GREETING = 'Hello, how can we help? Choose a topic or type your question.';

const QUOTE_STEP_META: Record<Exclude<QuoteStep, 'idle'>, { index: number; label: string }> = {
  name: { index: 1, label: 'Full name' },
  company: { index: 2, label: 'Company name' },
  city: { index: 3, label: 'Project city' },
  service: { index: 4, label: 'Service required' },
  contact: { index: 5, label: 'Phone or email' },
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'greeting',
    sender: 'bot',
    text: OPENING_GREETING,
  },
];

function readStoredState(): StoredChatState | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredChatState>;
    if (!Array.isArray(parsed.messages) || parsed.messages.length === 0) return null;
    return {
      messages: parsed.messages,
      quoteStep: parsed.quoteStep || 'idle',
      quoteDraft: parsed.quoteDraft || {},
    };
  } catch {
    return null;
  }
}

function saveStoredState(state: StoredChatState) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore when sessionStorage is blocked
  }
}

function generateBotReply(
  input: string,
  quoteStep: QuoteStep,
  quoteDraft: QuoteDraft
): { reply: string; nextStep: QuoteStep; nextDraft: QuoteDraft; showChips?: boolean; link?: ChatLink } {
  const clean = input.trim();
  const q = clean.toLowerCase();

  // Multi-turn quote flow
  if (quoteStep === 'name') {
    return {
      reply: `Thank you, ${clean}. What is your company or plant name?`,
      nextStep: 'company',
      nextDraft: { ...quoteDraft, name: clean },
    };
  }
  if (quoteStep === 'company') {
    return {
      reply: 'Which city or industrial area is the project located in?',
      nextStep: 'city',
      nextDraft: { ...quoteDraft, company: clean },
    };
  }
  if (quoteStep === 'city') {
    return {
      reply: 'Which service do you need for this project?',
      nextStep: 'service',
      nextDraft: { ...quoteDraft, city: clean },
    };
  }
  if (quoteStep === 'service') {
    return {
      reply: 'Please share your phone number or work email so our team can reach you.',
      nextStep: 'contact',
      nextDraft: { ...quoteDraft, service: clean },
    };
  }
  if (quoteStep === 'contact') {
    const updated = { ...quoteDraft, contact: clean };
    return {
      reply: `Thank you, ${updated.name || 'there'}. We noted your enquiry for ${updated.service || 'your project'} in ${updated.city || 'your location'}, and our team will respond shortly. You can also reach us on WhatsApp at ${COMPANY.phonePrimary} or email ${COMPANY.email}.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'Open Quote Form', to: '/request-quote/' },
    };
  }

  // Trigger guided quote flow
  if (
    q.includes('quote') ||
    q.includes('enquiry') ||
    q.includes('inquiry') ||
    q.includes('project') ||
    q.includes('rfq') ||
    q.includes('estimate') ||
    q.includes('tender')
  ) {
    return {
      reply: 'I would be happy to note your project enquiry. First, what is your full name?',
      nextStep: 'name',
      nextDraft: {},
    };
  }

  // Guardrails: never quote prices, promise timelines, guarantee performance, or invent facts
  if (
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('rate') ||
    q.includes('budget') ||
    q.includes('how much') ||
    q.includes('charge') ||
    q.includes('timeline') ||
    q.includes('how long') ||
    q.includes('duration') ||
    q.includes('days') ||
    q.includes('delivery') ||
    q.includes('guarantee') ||
    q.includes('warranty') ||
    q.includes('100%') ||
    q.includes('certif') ||
    q.includes('iso') ||
    q.includes('astm') ||
    q.includes('client') ||
    q.includes('testimonial')
  ) {
    const isCertQuery = q.includes('certif') || q.includes('iso') || q.includes('astm');
    return {
      reply: `I cannot quote prices, promise timelines, guarantee performance, or confirm pending certification details here. Please contact our team on WhatsApp at ${COMPANY.phonePrimary} or email ${COMPANY.email}.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: isCertQuery ? { label: 'View Certifications', to: '/certifications/' } : undefined,
    };
  }

  // Services query — one-line answer using exact group names from the Services page + link
  if (
    q.includes('service') ||
    q.includes('frp') ||
    q.includes('grp') ||
    q.includes('hdpe') ||
    q.includes('pph') ||
    q.includes('pvc') ||
    q.includes('cpvc') ||
    q.includes('piping') ||
    q.includes('pipeline') ||
    q.includes('lining') ||
    q.includes('brick') ||
    q.includes('rubber') ||
    q.includes('tank') ||
    q.includes('grating') ||
    q.includes('handrail') ||
    q.includes('walkway') ||
    q.includes('fencing') ||
    q.includes('shutdown') ||
    q.includes('maintenance')
  ) {
    const names = SERVICE_CATEGORIES.map((c) => c.name);
    const exactGroups =
      names.length > 1
        ? `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
        : names.join(', ');
    return {
      reply: `We offer ${SERVICES.length} services in four groups: ${exactGroups}.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'Explore Services', to: '/services/' },
    };
  }

  // Industries query — one-line answer + link to Industries page
  if (
    q.includes('industr') ||
    q.includes('sector') ||
    q.includes('chemical') ||
    q.includes('power') ||
    q.includes('oil') ||
    q.includes('etp') ||
    q.includes('stp') ||
    q.includes('pharma') ||
    q.includes('steel') ||
    q.includes('cement') ||
    q.includes('mining')
  ) {
    return {
      reply: `We serve ${INDUSTRIES.length} industrial sectors across India, from chemicals and power to water treatment and mining.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'View Industries', to: '/industries/' },
    };
  }

  // Locations query — one-line answer + link to Corporate Offices page
  if (
    q.includes('location') ||
    q.includes('office') ||
    q.includes('city') ||
    q.includes('address') ||
    q.includes('where') ||
    q.includes('mumbai') ||
    q.includes('bhiwandi') ||
    q.includes('pune') ||
    q.includes('surat') ||
    q.includes('vadodara') ||
    q.includes('bharuch') ||
    q.includes('chennai') ||
    q.includes('jaipur')
  ) {
    return {
      reply: 'Our head office is in Bhiwandi, Mumbai, with 14 corporate office cities across India.',
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'View Corporate Offices', to: '/locations/' },
    };
  }

  // Contact query (business WhatsApp and email only — no personal names or secondary phone)
  if (
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('call') ||
    q.includes('whatsapp') ||
    q.includes('email') ||
    q.includes('number')
  ) {
    return {
      reply: `You can reach USBG Composite Solutions on WhatsApp at ${COMPANY.phonePrimary} or by email at ${COMPANY.email}. Our head office is in Bhiwandi, Mumbai.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'Contact Page', to: '/contact/' },
    };
  }

  // About / company basics
  if (
    q.includes('about') ||
    q.includes('who') ||
    q.includes('company') ||
    q.includes('founder') ||
    q.includes('team') ||
    q.includes('gst') ||
    q.includes('pan')
  ) {
    return {
      reply: `USBG Composite Solutions is an industrial composite engineering and corrosion-protection company established in ${COMPANY.established}. Our team of ${COMPANY.teamStrength} executes PAN India projects from Bhiwandi, Mumbai.`,
      nextStep: 'idle',
      nextDraft: {},
      showChips: true,
      link: { label: 'About USBG', to: '/about/' },
    };
  }

  // Fallback — never invent facts
  return {
    reply: `I do not have verified information for that question. Please contact our team on WhatsApp at ${COMPANY.phonePrimary} or email ${COMPANY.email}.`,
    nextStep: 'idle',
    nextDraft: {},
    showChips: true,
  };
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const saved = readStoredState();
    return saved ? saved.messages : INITIAL_MESSAGES;
  });
  const [quoteStep, setQuoteStep] = useState<QuoteStep>(() => {
    const saved = readStoredState();
    return saved ? saved.quoteStep : 'idle';
  });
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft>(() => {
    const saved = readStoredState();
    return saved ? saved.quoteDraft : {};
  });
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickChips, setShowQuickChips] = useState(true);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Persist conversation strictly in sessionStorage inside try/catch
  useEffect(() => {
    saveStoredState({ messages, quoteStep, quoteDraft });
  }, [messages, quoteStep, quoteDraft]);

  // Focus management & Escape handler
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 40);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else if (wasOpenRef.current) {
      launcherRef.current?.focus();
    }
  }, [isOpen]);

  // Scroll to bottom when messages or typing state changes
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [messages, isTyping, isOpen]);

  const handleReset = () => {
    setMessages(INITIAL_MESSAGES);
    setQuoteStep('idle');
    setQuoteDraft({});
    setShowQuickChips(true);
    setInputValue('');
    inputRef.current?.focus();
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setShowQuickChips(false);
    setIsTyping(true);

    const { reply, nextStep, nextDraft, showChips, link } = generateBotReply(
      trimmed,
      quoteStep,
      quoteDraft
    );

    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 480;

    window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: reply,
        ...(link ? { link } : {}),
      };
      setMessages((prev) => [...prev, botMsg]);
      setQuoteStep(nextStep);
      setQuoteDraft(nextDraft);
      if (showChips) setShowQuickChips(true);
      setIsTyping(false);
    }, delay);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const activeQuoteMeta = quoteStep !== 'idle' ? QUOTE_STEP_META[quoteStep] : null;

  return (
    <>
      {/* Launcher Button */}
      {!isOpen && (
        <button
          ref={launcherRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open AI Assistant chat"
          className="chatbot-launcher inline-flex items-center justify-center gap-2.5 bg-[#0B2545] hover:bg-[#071A33] text-white font-semibold text-sm rounded-full shadow-[0_10px_28px_rgba(7,26,51,0.28)] border border-white/10 transition-colors cursor-pointer w-[52px] h-[52px] min-[480px]:w-auto min-[480px]:h-auto min-[480px]:px-5 min-[480px]:py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F5B700] focus-visible:outline-offset-2"
        >
          <MessageSquare className="w-[18px] h-[18px] shrink-0 text-[#F5B700]" aria-hidden="true" />
          <span className="hidden min-[480px]:inline whitespace-nowrap tracking-[0.01em]">
            Ask USBG
          </span>
        </button>
      )}

      {/* Chat Panel: Bottom-right corner on >=1024px, bottom sheet <=70dvh on <1024px (no dark overlay) */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="AI Assistant"
          className="chatbot-window chatbot-panel-sheet lg:chatbot-panel-desktop bg-white flex flex-col overflow-hidden"
        >
          {/* Drag handle shown on phones & tablets */}
          <div className="lg:hidden bg-[#0B2545] pt-2.5 pb-1 flex justify-center shrink-0" aria-hidden="true">
            <span className="w-10 h-1 rounded-full bg-white/30" />
          </div>

          {/* Executive Navy Header (clean text only: AI Assistant) */}
          <header className="bg-[#0B2545] text-white px-5 py-3.5 border-b border-[#071A33] flex items-center justify-between gap-2 shrink-0">
            <p className="font-display font-bold text-[17px] tracking-tight leading-none text-white truncate">
              AI Assistant
            </p>

            <div className="flex items-center gap-0.5 shrink-0">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Start new conversation"
                  title="New conversation"
                  className="w-10 h-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                className="w-10 h-10 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-md text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Subtle Enquiry Step Progress Strip (visible only during guided quote flow) */}
          {activeQuoteMeta && (
            <div className="bg-[#F5F7FA] border-b border-[#DFE5EE] px-4 py-2 flex items-center justify-between gap-3 shrink-0">
              <span className="text-[11px] font-semibold text-[#0B2545] tabular-nums">
                Project Enquiry · Step {activeQuoteMeta.index} of 5
              </span>
              <span className="text-[11px] text-[#5B6777]">{activeQuoteMeta.label}</span>
            </div>
          )}

          {/* Messages Area */}
          <div
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#F5F7FA]/75 min-h-[200px]"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start items-start gap-2'}`}
              >
                {msg.sender === 'bot' && (
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 mt-0.5 rounded bg-[#0B2545] text-white font-display font-bold text-[12px] tracking-[0.04em] leading-none inline-flex items-center justify-center shrink-0 select-none"
                  >
                    AI
                  </span>
                )}
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-[15px] leading-[1.5] break-words select-text ${
                    msg.sender === 'user'
                      ? 'bg-[#0B2545] text-white rounded-lg rounded-br-sm'
                      : 'bg-white text-[#1D2733] border border-[#DFE5EE] rounded-lg rounded-tl-sm shadow-[0_1px_2px_rgba(11,37,69,0.04)]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.sender === 'bot' && msg.link && (
                    <Link
                      to={msg.link.to}
                      onClick={() => {
                        if (window.innerWidth < 1024) setIsOpen(false);
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#C8102E] hover:text-[#0B2545] transition-colors"
                    >
                      <span>{msg.link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            ))}

            {/* Quick-reply structured buttons */}
            {showQuickChips && !isTyping && quoteStep === 'idle' && (
              <div className="pl-8 grid grid-cols-2 gap-2 pt-1">
                {QUICK_REPLIES.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendMessage(chip)}
                    className="group px-3 py-2 text-left text-xs font-semibold rounded-md border border-[#DFE5EE] bg-white text-[#0B2545] hover:border-[#0B2545] hover:bg-[#0B2545] hover:text-white transition-colors cursor-pointer flex items-center justify-between gap-1.5"
                  >
                    <span className="truncate">{chip}</span>
                    <ArrowRight
                      className="w-3 h-3 text-[#C8102E] group-hover:text-[#F5B700] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start items-start gap-2" aria-label="AI Assistant is typing">
                <span
                  aria-hidden="true"
                  className="w-8 h-8 mt-0.5 rounded bg-[#0B2545] text-white font-display font-bold text-[12px] tracking-[0.04em] leading-none inline-flex items-center justify-center shrink-0 select-none"
                >
                  AI
                </span>
                <div className="bg-white border border-[#DFE5EE] rounded-lg rounded-tl-sm px-4 py-3 inline-flex items-center gap-1.5 shadow-[0_1px_2px_rgba(11,37,69,0.04)]">
                  <span className="chatbot-dot w-1.5 h-1.5 rounded-full bg-[#0B2545]/55" />
                  <span className="chatbot-dot w-1.5 h-1.5 rounded-full bg-[#0B2545]/55" />
                  <span className="chatbot-dot w-1.5 h-1.5 rounded-full bg-[#0B2545]/55" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Row + Quiet Direct Desk Line */}
          <div className="border-t border-[#DFE5EE] bg-white shrink-0">
            <form onSubmit={handleSubmit} className="p-3 pb-2 flex items-center gap-2">
              <label htmlFor="usbg-chat-input" className="sr-only">
                Type your question
              </label>
              <input
                ref={inputRef}
                id="usbg-chat-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={activeQuoteMeta ? `Enter ${activeQuoteMeta.label.toLowerCase()}...` : 'Ask about services, offices, or quotes...'}
                autoComplete="off"
                className="flex-1 min-w-0 min-h-[44px] h-[44px] px-3.5 text-[16px] text-[#1D2733] bg-[#F5F7FA] border border-[#DFE5EE] rounded-md focus:border-[#0B2545] focus:bg-white placeholder:text-[#5B6777]/80 placeholder:text-[13px]"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!inputValue.trim() || isTyping}
                className={`min-h-[44px] h-[44px] px-3.5 inline-flex items-center justify-center gap-1.5 rounded-md text-white font-semibold text-sm transition-colors shrink-0 ${
                  inputValue.trim() && !isTyping
                    ? 'bg-[#C8102E] hover:bg-[#B80F2A] cursor-pointer'
                    : 'bg-[#C8102E]/45 opacity-70 cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span className="hidden min-[380px]:inline">Send</span>
              </button>
            </form>
            <p className="px-3.5 pb-2.5 text-[11px] text-[#5B6777] text-center select-text tabular-nums">
              {COMPANY.phonePrimary} · {COMPANY.email}
            </p>
          </div>
        </section>
      )}
    </>
  );
};
