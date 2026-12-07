import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  PRICING_FEATURES,
  HOME_FAQS,
  PROMPT_CHIPS,
  PROMPT_EXAMPLES,
} from '../data/marrowData';
import { FadeUp, FaqAccordion } from './MotionPrimitives';

interface PricingFaqPromptProps {
  onNavigate: (hash: string) => void;
}

export function PricingFaqPrompt({ onNavigate }: PricingFaqPromptProps) {
  const [promptValue, setPromptValue] = useState('');
  const [placeholder, setPlaceholder] = useState('Describe the video you want');
  const [isFocused, setIsFocused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [droppedFileName, setDroppedFileName] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let ei = 0;
    let ci = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      if (cancelled) return;
      if (isFocused || promptValue.length > 0) {
        timer = window.setTimeout(tick, 600);
        return;
      }
      const word = PROMPT_EXAMPLES[ei];
      if (!deleting) {
        ci += 1;
        setPlaceholder(word.slice(0, ci));
        if (ci === word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1600);
          return;
        }
      } else {
        ci -= 1;
        setPlaceholder(word.slice(0, ci) || 'Describe the video you want');
        if (ci <= 0) {
          deleting = false;
          ei = (ei + 1) % PROMPT_EXAMPLES.length;
        }
      }
      timer = window.setTimeout(tick, deleting ? 25 : 55);
    };

    tick();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isFocused, promptValue]);

  const handleChipClick = (chip: string) => {
    setPromptValue(`${chip}: `);
    textareaRef.current?.focus();
  };

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onNavigate(hash);
  };

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              Pay once. <em>Keep it.</em>
            </h2>
            <p className="text-[#8c8c96] max-w-[620px] mx-auto mt-5 mb-0 text-center text-[18px]">
              No subscription and no credits. One price, before tax.
            </p>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="max-w-[480px] mx-auto mt-12 border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-[34px]">
              <div className="flex justify-between items-baseline text-[#8c8c96] text-[15px]">
                <span>Marrow Lifetime</span>
                <span>One time</span>
              </div>
              <div className="font-serif text-[72px] leading-none mt-3.5 mb-1 tracking-[-0.02em] text-[#f1f0ee] tabular-nums">
                $79
                <small className="font-sans text-[16px] text-[#8c8c96] tracking-normal ml-1.5 font-normal">
                  once
                </small>
              </div>
              <ul className="list-none p-0 mt-[22px] mb-[26px] grid gap-2.5">
                {PRICING_FEATURES.map((feat) => (
                  <li key={feat} className="marrow-check-item text-[#f1f0ee]">
                    {feat}
                  </li>
                ))}
              </ul>
              <motion.a
                href="#buy"
                onClick={(e) => handleLink(e, '#buy')}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="w-full inline-flex items-center justify-center h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter]"
              >
                Buy for $79
              </motion.a>
              <div className="flex gap-2.5 justify-center items-center mt-[18px] text-[#8c8c96] text-[14px]">
                <span className="border border-[#1d1d25] rounded-full px-3 py-[3px] text-[#f1f0ee]">
                  macOS
                </span>
                <span className="border border-[#1d1d25] rounded-full px-3 py-[3px] text-[#f1f0ee]">
                  Windows
                  <i className="not-italic text-[#e8d9b8] text-[12px] ml-1.5">beta</i>
                </span>
              </div>
            </div>
          </FadeUp>

          <p className="max-w-[560px] mx-auto mt-[22px] mb-0 text-center text-[#8c8c96] text-[13px]">
            Desktop app for macOS and Windows. Edits run on your own AI agent plan, within its
            limits. Local tax is added at checkout.
            <br />
            On a phone? Buy now and we’ll email the download link to open on your computer.
          </p>
          <p className="max-w-[560px] mx-auto mt-[22px] mb-0 text-center text-[#8c8c96] text-[13px]">
            <a href="#terms" onClick={(e) => handleLink(e, '#terms')} className="underline hover:text-[#f1f0ee]">
              Terms
            </a>{' '}
            ·{' '}
            <a href="#privacy" onClick={(e) => handleLink(e, '#privacy')} className="underline hover:text-[#f1f0ee]">
              Privacy
            </a>{' '}
            ·{' '}
            <a href="#refunds" onClick={(e) => handleLink(e, '#refunds')} className="underline hover:text-[#f1f0ee]">
              Refund policy
            </a>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              Marrow questions, <em>answered.</em>
            </h2>
          </FadeUp>

          <div className="max-w-[760px] mx-auto mt-12">
            <p className="text-center text-[#8c8c96] text-[13px] mt-0 mb-5">
              Updated December 2026
            </p>
            <FaqAccordion items={HOME_FAQS} variant="home" />
          </div>
        </div>
      </section>

      {/* Final Prompt CTA */}
      <section className="py-[68px] min-[861px]:py-24 text-center">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              Your next video is <em>one sentence away.</em>
            </h2>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="max-w-[720px] mx-auto mt-10 border border-[#2b2b36] bg-[#0d0d12] rounded-[20px] p-[18px] text-left">
              <textarea
                ref={textareaRef}
                id="pt"
                value={promptValue}
                onChange={(e) => setPromptValue(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    onNavigate('#buy');
                  }
                }}
                aria-label="Describe the video you want"
                placeholder={placeholder}
                className="w-full min-h-[84px] resize-none bg-transparent border-0 text-[#f1f0ee] placeholder:text-[#8c8c96]/80 text-[18px] leading-[1.5] focus:outline-none"
              />
              <div className="flex justify-between items-center gap-3 flex-wrap mt-2">
                <div className="flex gap-2 flex-wrap">
                  {PROMPT_CHIPS.map((chip) => (
                    <motion.button
                      key={chip}
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleChipClick(chip)}
                      className="border border-[#1d1d25] bg-transparent text-[#8c8c96] hover:text-[#f1f0ee] hover:border-[#3a3a46] rounded-full px-3.5 py-1.5 text-[13px] cursor-pointer transition-colors whitespace-nowrap"
                    >
                      {chip}
                    </motion.button>
                  ))}
                </div>
                <span className="text-[#8c8c96] text-[13px]">Attach footage · return ↵</span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="video/*,audio/*,image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setDroppedFileName(file.name);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) setDroppedFileName(file.name);
                }}
                className={`w-full mt-3.5 border border-dashed rounded-[14px] p-4 text-center text-[14px] cursor-pointer transition-colors ${
                  isDragging
                    ? 'border-[#e8d9b8] bg-[#e8d9b8]/5 text-[#f1f0ee]'
                    : 'border-[#2b2b36] bg-transparent text-[#8c8c96] hover:border-[#3a3a46] hover:text-[#f1f0ee]'
                }`}
              >
                {droppedFileName ? `Attached: ${droppedFileName}` : 'Drop footage here'}
              </button>
            </div>
          </FadeUp>

          <div className="flex gap-3 justify-center flex-wrap mt-[34px]">
            <motion.a
              href="#buy"
              onClick={(e) => handleLink(e, '#buy')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter]"
            >
              Buy for $79
            </motion.a>
          </div>
          <p className="text-[#8c8c96] text-[13px] mt-2.5 mb-0">
            Desktop software for macOS and Windows (beta). $79 once.
          </p>
        </div>
      </section>
    </>
  );
}
