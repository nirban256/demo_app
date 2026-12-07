import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  CHANGELOG_RELEASES,
  COMPARE_ROWS,
  CONTACT_TOPICS,
  PRIVACY_SECTIONS,
  REFUND_SECTIONS,
  TEAMS_FAQS,
  TERMS_SECTIONS,
} from '../data/marrowData';
import { validateContactForm, type SubPageId } from '../utils/marrowLogic';
import { FaqAccordion } from './MotionPrimitives';
import { CheckoutPage } from './CheckoutPage';

interface SubPageViewProps {
  pageId: SubPageId;
  onNavigate: (hash: string) => void;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block border border-[#1d1d25] rounded-full px-3.5 py-1 text-[#e8d9b8] text-[12px] tracking-[0.08em] uppercase mb-[22px]">
      {children}
    </span>
  );
}

function CtaBanner({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-[72px] border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-8 flex justify-between items-center gap-6 flex-wrap">
      <div>
        <h3 className="font-serif font-normal text-[30px] text-[#f1f0ee] tracking-[-0.01em] m-0">
          {title}
        </h3>
        <p className="mt-1.5 mb-0 text-[#8c8c96]">{subtitle}</p>
      </div>
      <div className="flex gap-3 flex-wrap">{children}</div>
    </div>
  );
}

function PrimaryBtn({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: (hash: string) => void;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center justify-center h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter] whitespace-nowrap"
    >
      {children}
    </motion.a>
  );
}

function SecondaryBtn({
  href,
  onNavigate,
  children,
}: {
  href: string;
  onNavigate: (hash: string) => void;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="inline-flex items-center justify-center h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-transparent text-[#f1f0ee] border border-[#1d1d25] hover:border-[#3a3a46] transition-colors whitespace-nowrap"
    >
      {children}
    </motion.a>
  );
}

function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = validateContactForm({ name, email, topic, message });
    setStatus(res.message);
    setIsError(!res.valid);
    if (!res.valid) {
      if (res.errorField === 'fullName') nameRef.current?.focus();
      if (res.errorField === 'email') emailRef.current?.focus();
      if (res.errorField === 'message') messageRef.current?.focus();
    }
  };

  return (
    <section className="pt-[72px] pb-24">
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
          Contact
        </h1>
        <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
          Questions, sales or support. We read every message.
        </p>

        <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-8 mt-11 items-start">
          <div className="grid gap-4">
            {[
              ['Support', 'Help with installing or using Marrow.'],
              ['Sales and teams', 'Seats, company purchases and anything about pricing.'],
              ['Refund requests', 'Use the topic menu and include the email you bought with.'],
              ['Press', 'Interviews, reviews and review copies.'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
              >
                <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
              </div>
            ))}
          </div>

          <form
            id="cform"
            noValidate
            onSubmit={handleSubmit}
            className="border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-[26px] min-[861px]:p-[34px]"
          >
            <div>
              <label htmlFor="cnm" className="block text-[13px] text-[#8c8c96] mb-2">
                Name
              </label>
              <input
                ref={nameRef}
                id="cnm"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] px-4 text-[16px]"
              />
            </div>
            <div className="mt-5">
              <label htmlFor="cem" className="block text-[13px] text-[#8c8c96] mb-2">
                Email
              </label>
              <input
                ref={emailRef}
                id="cem"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                inputMode="email"
                className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] px-4 text-[16px]"
              />
            </div>
            <div className="mt-5">
              <label htmlFor="ctp" className="block text-[13px] text-[#8c8c96] mb-2">
                Topic
              </label>
              <select
                id="ctp"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-12 rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] px-4 text-[16px]"
              >
                {CONTACT_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-5">
              <label htmlFor="cms" className="block text-[13px] text-[#8c8c96] mb-2">
                Message
              </label>
              <textarea
                ref={messageRef}
                id="cms"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-[14px] border border-[#2b2b36] bg-[#050507] text-[#f1f0ee] px-4 py-3 text-[16px]"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full mt-[22px] h-[52px] rounded-full text-[16px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter] cursor-pointer"
            >
              Send message
            </motion.button>

            <p
              role="status"
              className={`min-h-[20px] mt-3.5 mb-0 text-[13px] text-center ${
                isError ? 'text-[#e8a87c]' : 'text-[#8c8c96]'
              }`}
            >
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export function SubPageView({ pageId, onNavigate }: SubPageViewProps) {
  switch (pageId) {
    case 'buy':
      return <CheckoutPage />;

    case 'teams':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>For teams</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Marrow for teams
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              One editor for your whole studio, agency or newsroom. Every editor gets their own
              lifetime license, and client footage stays on their own computer.
            </p>

            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-4 mt-10">
              {[
                [
                  'One license per seat',
                  'Each person who edits with Marrow has their own lifetime license. Choose the number of seats on the Buy page.',
                ],
                [
                  'Footage stays local',
                  'Client footage is edited on each person’s computer, so there is no shared upload to manage or secure.',
                ],
                [
                  'No usage fees',
                  'Edits run on each person’s own AI agent plan. Marrow has no credits and no per-edit charges.',
                ],
              ].map(([title, body]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{body}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              How teams get started
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
              {[
                [
                  '1',
                  'Buy your seats',
                  'Choose the number of licenses and buy as a company so the order carries your company name.',
                ],
                [
                  '2',
                  'Install on each computer',
                  'Each editor downloads Marrow for macOS or Windows (beta) from the link in their email.',
                ],
                [
                  '3',
                  'Edit on your own agent plan',
                  'Everyone briefs their editor in plain words, using the AI agent account they already have.',
                ],
              ].map(([num, title, body]) => (
                <div key={num} className="border-t border-[#1d1d25] pt-[18px]">
                  <i className="not-italic inline-grid place-items-center w-[30px] h-[30px] rounded-full bg-[#e8d9b8] text-[#17140d] font-semibold text-[14px]">
                    {num}
                  </i>
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] mt-3.5 mb-1.5">{title}</h3>
                  <p className="m-0 text-[15px] text-[#8c8c96]">{body}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Questions from teams
            </h2>
            <div className="mt-7">
              <FaqAccordion items={TEAMS_FAQS} variant="subpage" />
            </div>

            <CtaBanner
              title="Need help choosing seats?"
              subtitle="Tell us about your team and we will point you in the right direction."
            >
              <PrimaryBtn href="#buy" onNavigate={onNavigate}>
                Buy for $79
              </PrimaryBtn>
              <SecondaryBtn href="#contact" onNavigate={onNavigate}>
                Contact us
              </SecondaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'changelog':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[760px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Release notes</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Changelog
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              What’s new in Marrow. Your lifetime license includes every update.
            </p>

            <div className="mt-11 grid">
              {CHANGELOG_RELEASES.map((rel) => (
                <div
                  key={rel.label}
                  className="grid grid-cols-1 min-[861px]:grid-cols-[150px_1fr] gap-3 min-[861px]:gap-6 py-7 border-t border-[#1d1d25]"
                >
                  <div className="grid gap-2 content-start justify-items-start">
                    <b className="text-[#f1f0ee] font-medium">{rel.label}</b>
                    <span className="inline-block border border-[#1d1d25] rounded-full px-2.5 py-[2px] text-[#8c8c96] text-[12px]">
                      {rel.tag}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-[20px] font-medium text-[#f1f0ee] m-0">{rel.title}</h3>
                    <ul className="list-none p-0 mt-3 mb-0 grid gap-2.5 text-[#8c8c96]">
                      {rel.items.map((item) => (
                        <li key={item}>
                          <span className="inline-block border border-[#1d1d25] rounded-full px-2.5 py-[2px] text-[#e8d9b8] text-[12px] mr-2.5">
                            New
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'blog':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Blog</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Blog
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              Notes on editing video with an AI agent, from briefing to export.
            </p>

            <div className="mt-10 border border-[#2b2b36] bg-[#0d0d12] rounded-[22px] p-[34px]">
              <span className="inline-block border border-[#1d1d25] rounded-full px-2.5 py-[2px] text-[#8c8c96] text-[12px]">
                Featured · Coming soon
              </span>
              <h3 className="font-serif font-normal text-[36px] text-[#f1f0ee] mt-4 mb-2 tracking-[-0.01em]">
                How to brief an AI editor
              </h3>
              <p className="m-0 max-w-[620px] text-[#8c8c96]">
                Plain words beat jargon. A practical guide to describing a cut so you get what you
                pictured the first time, with examples for pacing, titles and captions.
              </p>
            </div>

            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-4 mt-4">
              {[
                [
                  'From long episode to five shorts',
                  'A walkthrough of turning one long recording into a week of vertical posts.',
                ],
                [
                  'Why your footage stays on your computer',
                  'What local editing means for speed, privacy and cost.',
                ],
                [
                  'Reading a review: pacing, jumps and dead air',
                  'How to use the flags Marrow raises on your cut.',
                ],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <CtaBanner
              title="Get new posts by email"
              subtitle="Posts are on the way. Tell us you’re interested and we will let you know."
            >
              <SecondaryBtn href="#contact" onNavigate={onNavigate}>
                Get in touch
              </SecondaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'features':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Features</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Features
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              Everything in Marrow comes with one license. No add-ons, no tiers.
            </p>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Edit
            </h2>
            <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-4 mt-7">
              {[
                ['Shorts from long episodes', 'Cut a long recording into short, shareable clips.'],
                ['Speaker layouts', 'Split screens and layouts that suit a conversation.'],
                ['Punch-in zooms', 'Timed zooms that add emphasis.'],
                ['Vertical reframe', 'Turn wide footage into 9:16 and keep the subject in frame.'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Style
            </h2>
            <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-4 mt-7">
              {[
                ['Motion titles', 'Title cards and part titles that animate in.'],
                ['Text behind the subject', 'Place words behind a person, the way big channels do.'],
                ['Film looks', 'Pick a look and apply it across the whole cut.'],
                ['Moving captions', 'Captions that move with the speech.'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Sound
            </h2>
            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-4 mt-7">
              <div className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6">
                <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">Transitions with sound</h3>
                <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">
                  Cuts and wipes with matching sound.
                </p>
              </div>
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              How it works
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 min-[861px]:grid-cols-4 gap-4 mt-7">
              {[
                ['1', 'Import', 'Drop in clips. Marrow transcribes and indexes them on your computer.'],
                ['2', 'Describe', 'Brief it in plain words, the way you would brief a human editor.'],
                ['3', 'Review', 'Marrow watches the cut and flags weak pacing, jumps and dead air.'],
                ['4', 'Export', 'Send it out in any size, or finish it in your usual editor.'],
              ].map(([num, title, desc]) => (
                <div key={num} className="border-t border-[#1d1d25] pt-[18px]">
                  <i className="not-italic inline-grid place-items-center w-[30px] h-[30px] rounded-full bg-[#e8d9b8] text-[#17140d] font-semibold text-[14px]">
                    {num}
                  </i>
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] mt-3.5 mb-1.5">{title}</h3>
                  <p className="m-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <CtaBanner title="Every feature, one price" subtitle="$79 once. Lifetime license, updates included.">
              <PrimaryBtn href="#buy" onNavigate={onNavigate}>
                Buy for $79
              </PrimaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'compare':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Compare</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Compare editors
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              How Marrow sits next to the other ways to edit video. Comparisons are general, and
              individual products vary.
            </p>

            <div className="overflow-x-auto mt-9 border border-[#1d1d25] rounded-[18px]">
              <table className="border-collapse w-full min-w-[560px] text-[15px]">
                <thead>
                  <tr>
                    <th className="text-left px-[18px] py-3.5 border-b border-[#1d1d25] font-medium text-[#8c8c96]" />
                    <th className="text-left px-[18px] py-3.5 border-b border-[#1d1d25] font-medium text-[#e8d9b8]">
                      Marrow
                    </th>
                    <th className="text-left px-[18px] py-3.5 border-b border-[#1d1d25] font-medium text-[#8c8c96]">
                      Timeline editors
                    </th>
                    <th className="text-left px-[18px] py-3.5 border-b border-[#1d1d25] font-medium text-[#8c8c96]">
                      Prompt-only AI tools
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row, rIdx) => {
                    const isLast = rIdx === COMPARE_ROWS.length - 1;
                    return (
                      <tr key={row[0]}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`text-left px-[18px] py-3.5 ${
                              isLast ? '' : 'border-b border-[#1d1d25]'
                            } ${cIdx === 1 ? 'text-[#e8d9b8]' : 'text-[#f1f0ee]'}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Which one fits you?
            </h2>
            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-4 mt-7">
              {[
                [
                  'Choose Marrow if',
                  'You want to describe the edit, then fine-tune it on a real timeline, and pay once.',
                ],
                [
                  'Choose a timeline editor if',
                  'You want to place every cut by hand and already know the tool well.',
                ],
                [
                  'Choose a prompt-only tool if',
                  'You want a quick result and don’t need to adjust the cut yourself.',
                ],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <CtaBanner
              title="See it on your own footage"
              subtitle="Buy once and keep it, with 30 days to ask for a refund."
            >
              <PrimaryBtn href="#buy" onNavigate={onNavigate}>
                Buy for $79
              </PrimaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'audience':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Use cases</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Who it’s for
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              People who make a lot of video and would rather talk than click.
            </p>

            <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-4 mt-10">
              {[
                [
                  'Creators',
                  'Turn raw takes into clean videos with titles and captions, without learning a timeline.',
                ],
                ['Marketers', 'Cut product videos and ads quickly, in any size for any channel.'],
                [
                  'Educators',
                  'Tidy lectures and tutorials, and add titles and captions for every part.',
                ],
                ['Podcasters', 'Turn a long episode into short vertical clips.'],
                ['Agencies', 'Keep client footage on your own computers and deliver faster.'],
                ['Founders', 'Make demos and launch videos yourself, without hiring an editor.'],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <CtaBanner
              title="Not sure it fits?"
              subtitle="Tell us what you make and we will tell you honestly."
            >
              <SecondaryBtn href="#contact" onNavigate={onNavigate}>
                Contact us
              </SecondaryBtn>
              <PrimaryBtn href="#buy" onNavigate={onNavigate}>
                Buy for $79
              </PrimaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'about':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[760px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>About</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              About Marrow
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              We build the editor you talk to.
            </p>
            <p className="text-[#8c8c96] mt-7 mb-0">
              Marrow is a desktop video editor with an AI agent built in. You describe the edit, the
              agent cuts it on a real timeline, and Marrow reviews the result.
            </p>
            <p className="text-[#8c8c96] mt-4 mb-0">
              We think editing tools should work the way you would brief a human editor: in plain
              words, with your footage staying on your own computer, and with a price you pay once.
            </p>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              What we believe
            </h2>
            <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-4 mt-7">
              {[
                ['Talk, don’t click', 'Describing an edit should be enough to get a first cut.'],
                ['Your footage is yours', 'It stays on your computer, from import to export.'],
                ['Pay once', 'One price, no subscription and no credits.'],
                [
                  'Check the work',
                  'Every cut is reviewed so weak pacing and dead air get flagged.',
                ],
              ].map(([title, desc]) => (
                <div
                  key={title}
                  className="border border-[#1d1d25] bg-[#0d0d12] rounded-[18px] p-6"
                >
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] m-0">{title}</h3>
                  <p className="mt-2 mb-0 text-[15px] text-[#8c8c96]">{desc}</p>
                </div>
              ))}
            </div>

            <h2 className="font-serif font-normal text-[clamp(28px,3.6vw,40px)] tracking-[-0.02em] leading-[1.02] text-left mt-14 min-[861px]:mt-[72px] mb-0">
              Where we are
            </h2>
            <p className="text-[#8c8c96] mt-3 mb-0 max-w-[620px]">
              Marrow is in beta for macOS and Windows. We ship updates and every one is included in
              your license.
            </p>

            <CtaBanner title="Say hello" subtitle="Questions, feedback or ideas are welcome.">
              <SecondaryBtn href="#contact" onNavigate={onNavigate}>
                Contact us
              </SecondaryBtn>
            </CtaBanner>
          </div>
        </section>
      );

    case 'contact':
      return <ContactPage />;

    case 'privacy':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[760px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Privacy Policy
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              Last updated December 3, 2026. How Marrow handles your information.
            </p>

            <div className="mt-8 border border-[#2b2b36] bg-[#0d0d12] rounded-[18px] px-[26px] py-[22px]">
              <b className="text-[#f1f0ee] font-medium">The short version</b>
              <ul className="mt-2.5 mb-0 pl-[18px] text-[#8c8c96] grid gap-1.5 list-disc">
                <li>Your footage stays on your computer.</li>
                <li>
                  We collect only what we need to sell you a license and send your download link.
                </li>
                <li>Payments are handled by our merchant of record, not by us.</li>
              </ul>
            </div>

            <div className="mt-6">
              {PRIVACY_SECTIONS.map((s) => (
                <div key={s.num} className="py-[22px] border-t border-[#1d1d25]">
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] flex items-center gap-3.5 m-0">
                    <i className="not-italic text-[#e8d9b8] text-[14px] min-w-[22px] tabular-nums">
                      {s.num}
                    </i>
                    {s.title}
                  </h3>
                  <p className="mt-2 mb-0 min-[861px]:ml-9 text-[15px] text-[#8c8c96]">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'terms':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[760px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Terms of Service
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              Last updated December 3, 2026. Please read these before you buy or use Marrow.
            </p>

            <div className="mt-6">
              {TERMS_SECTIONS.map((s) => (
                <div key={s.num} className="py-[22px] border-t border-[#1d1d25]">
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] flex items-center gap-3.5 m-0">
                    <i className="not-italic text-[#e8d9b8] text-[14px] min-w-[22px] tabular-nums">
                      {s.num}
                    </i>
                    {s.title}
                  </h3>
                  <p className="mt-2 mb-0 min-[861px]:ml-9 text-[15px] text-[#8c8c96]">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );

    case 'refunds':
      return (
        <section className="pt-[72px] pb-24">
          <div className="max-w-[760px] mx-auto px-[18px] sm:px-6">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-serif font-normal text-[clamp(40px,6vw,68px)] tracking-[-0.02em] leading-[1.02] m-0">
              Refund Policy
            </h1>
            <p className="text-[#8c8c96] text-[18px] max-w-[620px] mt-4 mb-0">
              Last updated December 3, 2026. You have 30 days to decide if Marrow is right for you.
            </p>

            <div className="mt-8 border border-[#2b2b36] bg-[#0d0d12] rounded-[18px] px-[26px] py-[22px]">
              <b className="text-[#f1f0ee] font-medium">At a glance</b>
              <ul className="mt-2.5 mb-0 pl-[18px] text-[#8c8c96] grid gap-1.5 list-disc">
                <li>30 days from the date of purchase.</li>
                <li>Refunds go back to your original payment method.</li>
                <li>Ask through the contact page with the email you bought with.</li>
              </ul>
            </div>

            <div className="mt-6">
              {REFUND_SECTIONS.map((s) => (
                <div key={s.num} className="py-[22px] border-t border-[#1d1d25]">
                  <h3 className="text-[18px] font-medium text-[#f1f0ee] flex items-center gap-3.5 m-0">
                    <i className="not-italic text-[#e8d9b8] text-[14px] min-w-[22px] tabular-nums">
                      {s.num}
                    </i>
                    {s.title}
                  </h3>
                  <p className="mt-2 mb-0 min-[861px]:ml-9 text-[15px] text-[#8c8c96]">{s.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <SecondaryBtn href="#contact" onNavigate={onNavigate}>
                Request a refund
              </SecondaryBtn>
            </div>
          </div>
        </section>
      );
  }
}
