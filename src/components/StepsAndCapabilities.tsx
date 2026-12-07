import React from 'react';
import { motion } from 'motion/react';
import {
  WORKFLOW_STEPS,
  CAPABILITIES,
  INTEGRATIONS,
  STATEMENT_PILLS,
  REVIEWS,
  type WorkflowStep,
} from '../data/marrowData';
import { EASE_SMOOTH, FadeUp } from './MotionPrimitives';
import { LazyVideo } from './LazyVideo';

function StepUiCard({ id }: { id: WorkflowStep['id'] }) {
  switch (id) {
    case 'import':
      return (
        <div className="aspect-[4/3] border border-[#1d1d25] bg-[#09090e] rounded-[14px] p-3.5 flex flex-col gap-2 text-[12px] text-[#8c8c96] justify-center">
          <div className="flex gap-1.5">
            <i className="flex-1 aspect-[4/3] rounded-[6px] block bg-[linear-gradient(135deg,#3a2a2a,#161620)]" />
            <i className="flex-1 aspect-[4/3] rounded-[6px] block bg-[linear-gradient(135deg,#17352c,#0f1a17)]" />
            <i className="flex-1 aspect-[4/3] rounded-[6px] block bg-[linear-gradient(135deg,#3a2a2a,#161620)]" />
          </div>
          <div>Drop clips here</div>
        </div>
      );
    case 'describe':
      return (
        <div className="aspect-[4/3] border border-[#1d1d25] bg-[#09090e] rounded-[14px] p-3.5 flex flex-col gap-2 text-[12px] text-[#8c8c96] justify-center">
          <div className="bg-[#1a1a22] rounded-[12px] px-2.5 py-2 text-[#f1f0ee]">
            Cut the pauses and add captions
          </div>
          <div>Marrow is editing…</div>
        </div>
      );
    case 'review':
      return (
        <div className="aspect-[4/3] border border-[#1d1d25] bg-[#09090e] rounded-[14px] p-3.5 flex flex-col gap-2 text-[12px] text-[#8c8c96] justify-center">
          <div
            className="h-[30px] rounded-[8px]"
            style={{
              background: 'repeating-linear-gradient(90deg, #3a3a46 0 40px, #2b2b34 40px 44px)',
            }}
          />
          <div>Flag: slow pacing at 0:42</div>
        </div>
      );
    case 'export':
      return (
        <div className="aspect-[4/3] border border-[#1d1d25] bg-[#09090e] rounded-[14px] p-3.5 flex flex-col gap-2 text-[12px] text-[#8c8c96] justify-center">
          <div className="tabular-nums">Exporting 72%</div>
          <div className="h-2 rounded-[8px] bg-[#1c1c25] overflow-hidden">
            <motion.i
              initial={{ width: '0%' }}
              whileInView={{ width: '72%' }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE_SMOOTH }}
              className="block h-full bg-[#e8d9b8]"
            />
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {['MP4', '9:16', 'SRT'].map((fmt) => (
              <span key={fmt} className="border border-[#1d1d25] rounded-full px-2.5 py-[2px]">
                {fmt}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export function StepsAndCapabilities() {
  return (
    <>
      {/* 4-Step Workflow */}
      <section className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              You describe it. <em>It cuts, checks and shows you.</em>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-6 mt-14">
            {WORKFLOW_STEPS.map((step, idx) => (
              <FadeUp key={step.id} delay={idx * 0.06}>
                <StepUiCard id={step.id} />
                <h3 className="text-[18px] font-medium mt-3.5 mb-0 text-[#f1f0ee]">{step.title}</h3>
                <p className="mt-1 mb-0 text-[#8c8c96] text-[15px]">{step.description}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section id="capabilities" className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              Everything a real editor does. <em>You just say it.</em>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-6 mt-14">
            {CAPABILITIES.map((cap, idx) => (
              <FadeUp key={cap.id} delay={(idx % 3) * 0.06}>
                <LazyVideo
                  src={cap.videoSrc}
                  ariaLabel={cap.title}
                  aspectClassName="aspect-video"
                  objectFit={cap.objectFit}
                  className="rounded-[14px]"
                  fallback={<div className="marrow-scene" />}
                />
                <h3 className="text-[19px] font-medium mt-3.5 mb-0 text-[#f1f0ee]">{cap.title}</h3>
                <p className="mt-1 mb-0 text-[#8c8c96] text-[15px]">{cap.description}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <div className="grid grid-cols-1 min-[561px]:grid-cols-2 min-[861px]:grid-cols-3 gap-5">
            {INTEGRATIONS.map((col, idx) => (
              <FadeUp
                key={col.heading}
                delay={idx * 0.06}
                className="border border-[#1d1d25] bg-[#0d0d12] rounded-[16px] p-[26px]"
              >
                <h3 className="text-[14px] text-[#8c8c96] font-medium mt-0 mb-3.5">
                  {col.heading}
                </h3>
                <ul className="list-none m-0 p-0 grid gap-2 text-[#f1f0ee]">
                  {col.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Statement */}
      <section className="py-[68px] min-[861px]:py-24 text-center">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              Runs on the AI agent <em>you already pay for.</em>
            </h2>
            <ul className="list-none p-0 mt-[30px] mb-0 flex gap-3 justify-center flex-wrap">
              {STATEMENT_PILLS.map((pill) => (
                <li
                  key={pill}
                  className="border border-[#1d1d25] rounded-full px-[18px] py-2 text-[#8c8c96] text-[15px]"
                >
                  {pill}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-[68px] min-[861px]:py-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              What people say <em>after a few edits.</em>
            </h2>
            <div className="flex justify-center mt-[30px]">
              <div className="border border-dashed border-[#2b2b36] rounded-[14px] px-[22px] py-3.5 text-[#8c8c96] text-[14px] text-center">
                <strong className="text-[#f1f0ee] font-semibold">4.X</strong> out of 5 · Sample
                rating badge
              </div>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 min-[861px]:grid-cols-2 gap-5 mt-7">
            {REVIEWS.map((review, idx) => (
              <FadeUp key={review.cite} delay={(idx % 2) * 0.06}>
                <blockquote className="m-0 h-full border border-dashed border-[#2b2b36] rounded-[16px] p-7 text-[#8c8c96] font-serif text-[22px] leading-[1.3]">
                  {review.quote}
                  <cite className="block mt-4 font-sans text-[13px] not-italic">
                    {review.cite}
                  </cite>
                </blockquote>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
