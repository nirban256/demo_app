import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRICING_FEATURES } from '../data/marrowData';
import {
  calculateOrderTotal,
  clampLicenses,
  validateCheckoutForm,
} from '../utils/marrowLogic';
import { EASE_SMOOTH } from './MotionPrimitives';

export function CheckoutPage() {
  const [buyerType, setBuyerType] = useState<'individual' | 'company'>('individual');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [platform, setPlatform] = useState<'macos' | 'windows'>('macos');
  const [licenses, setLicenses] = useState(1);
  const [statusMessage, setStatusMessage] = useState(
    'After payment, a download link arrives by email.'
  );
  const [isError, setIsError] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const companyRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  const order = calculateOrderTotal(licenses);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = validateCheckoutForm({ buyerType, fullName, companyName, email });
    setStatusMessage(res.message);
    setIsError(!res.valid);
    if (!res.valid) {
      if (res.errorField === 'fullName') nameRef.current?.focus();
      if (res.errorField === 'companyName') companyRef.current?.focus();
      if (res.errorField === 'email') emailRef.current?.focus();
    }
  };

  return (
    <section className="pt-[72px] pb-24">
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
        <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
          Pay once. <em>Keep it.</em>
        </h1>
        <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
          One price for the whole editor. No subscription, no credits, no watermark.
        </p>

        <div className="grid grid-cols-1 min-[861px]:grid-cols-[1.05fr_0.95fr] gap-8 items-start mt-10">
          <div>
            <div className="border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-[34px]">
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
              <ul className="list-none p-0 mt-[22px] mb-0 grid gap-2.5">
                {PRICING_FEATURES.map((feat) => (
                  <li key={feat} className="marrow-check-item text-[#f1f0ee]">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 min-[861px]:grid-cols-3 gap-3 mt-5">
              <div className="border border-[#1d1d25] rounded-[16px] p-4 text-[#8c8c96] text-[13px]">
                <b className="block text-[#f1f0ee] font-medium text-[15px] mb-1">30 day refund</b>
                Not for you? Get your money back.
              </div>
              <div className="border border-[#1d1d25] rounded-[16px] p-4 text-[#8c8c96] text-[13px]">
                <b className="block text-[#f1f0ee] font-medium text-[15px] mb-1">Runs locally</b>
                Your footage stays on your computer.
              </div>
              <div className="border border-[#1d1d25] rounded-[16px] p-4 text-[#8c8c96] text-[13px]">
                <b className="block text-[#f1f0ee] font-medium text-[15px] mb-1">Secure payment</b>
                Handled by our merchant of record.
              </div>
            </div>
          </div>

          <form
            id="checkout"
            noValidate
            onSubmit={handleSubmit}
            className="border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-[26px] min-[861px]:p-[34px]"
          >
            <h3 className="font-serif font-normal text-[30px] tracking-[-0.01em] m-0 text-[#f1f0ee]">
              Your order
            </h3>

            <div className="mt-[22px]">
              <span className="block text-[13px] text-[#8c8c96] mb-2">Buying as</span>
              <div className="flex gap-2 flex-wrap" role="group" aria-label="Buyer type">
                {(['individual', 'company'] as const).map((type) => {
                  const pressed = buyerType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setBuyerType(type)}
                      className={`h-10 px-[18px] rounded-full border text-[14px] font-medium cursor-pointer transition-colors ${
                        pressed
                          ? 'bg-[#f1f0ee] text-[#050507] border-[#f1f0ee]'
                          : 'bg-transparent text-[#8c8c96] border-[#1d1d25] hover:text-[#f1f0ee]'
                      }`}
                    >
                      {type === 'individual' ? 'Individual' : 'Company'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="bnm" className="block text-[13px] text-[#8c8c96] mb-2">
                Full name
              </label>
              <input
                ref={nameRef}
                id="bnm"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] placeholder:text-[#5d5d68] px-4 text-[16px]"
              />
            </div>

            <AnimatePresence initial={false}>
              {buyerType === 'company' && (
                <motion.div
                  key="company-field"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  className="overflow-hidden"
                >
                  <div className="mt-5">
                    <label htmlFor="bcn" className="block text-[13px] text-[#8c8c96] mb-2">
                      Company name
                    </label>
                    <input
                      ref={companyRef}
                      id="bcn"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Company name"
                      autoComplete="organization"
                      className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] placeholder:text-[#5d5d68] px-4 text-[16px]"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5">
              <label htmlFor="bem" className="block text-[13px] text-[#8c8c96] mb-2">
                Email for your download link
              </label>
              <input
                ref={emailRef}
                id="bem"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                inputMode="email"
                className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] placeholder:text-[#5d5d68] px-4 text-[16px]"
              />
            </div>

            <div className="mt-5">
              <span className="block text-[13px] text-[#8c8c96] mb-2">Platform</span>
              <div className="flex gap-2 flex-wrap" role="group" aria-label="Platform">
                <button
                  type="button"
                  aria-pressed={platform === 'macos'}
                  onClick={() => setPlatform('macos')}
                  className={`h-10 px-[18px] rounded-full border text-[14px] font-medium cursor-pointer transition-colors ${
                    platform === 'macos'
                      ? 'bg-[#f1f0ee] text-[#050507] border-[#f1f0ee]'
                      : 'bg-transparent text-[#8c8c96] border-[#1d1d25] hover:text-[#f1f0ee]'
                  }`}
                >
                  macOS
                </button>
                <button
                  type="button"
                  aria-pressed={platform === 'windows'}
                  onClick={() => setPlatform('windows')}
                  className={`h-10 px-[18px] rounded-full border text-[14px] font-medium cursor-pointer transition-colors ${
                    platform === 'windows'
                      ? 'bg-[#f1f0ee] text-[#050507] border-[#f1f0ee]'
                      : 'bg-transparent text-[#8c8c96] border-[#1d1d25] hover:text-[#f1f0ee]'
                  }`}
                >
                  Windows
                  <i className="not-italic text-[11px] opacity-70 ml-1.5">beta</i>
                </button>
              </div>
            </div>

            <div className="mt-5">
              <span className="block text-[13px] text-[#8c8c96] mb-2">Licenses</span>
              <div className="inline-flex items-center border border-[#2b2b36] rounded-full h-11">
                <button
                  type="button"
                  aria-label="Fewer licenses"
                  onClick={() => setLicenses((n) => clampLicenses(n, -1))}
                  className="w-11 h-11 bg-transparent border-0 text-[#f1f0ee] text-[20px] font-medium cursor-pointer rounded-full hover:bg-white/5 transition-colors"
                >
                  –
                </button>
                <output
                  aria-live="polite"
                  className="min-w-[34px] text-center font-medium text-[#f1f0ee] tabular-nums"
                >
                  {order.quantity}
                </output>
                <button
                  type="button"
                  aria-label="More licenses"
                  onClick={() => setLicenses((n) => clampLicenses(n, 1))}
                  className="w-11 h-11 bg-transparent border-0 text-[#f1f0ee] text-[20px] font-medium cursor-pointer rounded-full hover:bg-white/5 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-[26px] border-t border-[#1d1d25] pt-5 grid gap-2.5 text-[15px] text-[#8c8c96]">
              <div className="flex justify-between tabular-nums">
                <span>Marrow Lifetime × {order.quantity}</span>
                <span>{order.formattedTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-[#f1f0ee] text-[18px] font-medium pt-3 border-t border-[#1d1d25] tabular-nums">
                <span>Total</span>
                <span>{order.formattedTotal}</span>
              </div>
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full mt-[22px] h-[52px] rounded-full text-[16px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter] cursor-pointer"
            >
              Continue to payment
            </motion.button>

            <p
              role="status"
              className={`min-h-[20px] mt-3.5 mb-0 text-[13px] text-center ${
                isError ? 'text-[#e8a87c]' : 'text-[#8c8c96]'
              }`}
            >
              {statusMessage}
            </p>
          </form>
        </div>

        <p className="max-w-[560px] mt-8 mb-0 text-left text-[#8c8c96] text-[13px]">
          Desktop app for macOS and Windows. Edits run on your own AI agent plan, within its limits.
          Local tax is added at checkout.
          <br />
          On a phone? Buy now and we’ll email the download link to open on your computer.
        </p>
      </div>
    </section>
  );
}
