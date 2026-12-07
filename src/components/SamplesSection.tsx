import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_TABS } from '../data/marrowData';
import { EASE_SMOOTH, FadeUp } from './MotionPrimitives';
import { LazyVideo } from './LazyVideo';

export function SamplesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'before' | 'after'>('before');

  const currentTab = SAMPLE_TABS[activeIndex];
  const hueDeg = activeIndex * 37;

  return (
    <section id="samples" className="pt-5 pb-[68px] min-[861px]:pb-24">
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
        <FadeUp>
          <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
            Raw footage in. <em>Finished video out.</em>
          </h2>
          <p className="text-[#8c8c96] max-w-[620px] mx-auto mt-5 mb-0 text-center text-[18px]">
            Real edits made in Marrow, shown beside the footage they started from.
          </p>
        </FadeUp>

        <div
          role="tablist"
          aria-label="Sample edit categories"
          className="flex gap-2 overflow-x-auto pt-1 pb-2.5 mt-10 justify-center flex-wrap"
        >
          {SAMPLE_TABS.map((tab, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`relative h-[38px] px-4 rounded-full text-[14px] font-medium cursor-pointer whitespace-nowrap border transition-colors duration-150 ${
                  selected
                    ? 'text-[#050507] border-[#f1f0ee]'
                    : 'text-[#8c8c96] border-[#1d1d25] hover:text-[#f1f0ee] hover:border-[#2b2b36]'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="sample-tab-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-[#f1f0ee] -z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={currentTab.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
            className="text-center text-[#f1f0ee] mt-[26px] mb-0 text-[18px]"
          >
            {currentTab.lead}
          </motion.p>
        </AnimatePresence>

        <div role="group" aria-label="Clip length" className="flex gap-1.5 justify-center mt-7">
          {(['before', 'after'] as const).map((mode) => {
            const pressed = viewMode === mode;
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={pressed}
                onClick={() => setViewMode(mode)}
                className={`relative h-[42px] px-[18px] rounded-full text-[14px] font-medium cursor-pointer border transition-colors whitespace-nowrap ${
                  pressed
                    ? 'text-[#050507] border-[#f1f0ee]'
                    : 'text-[#8c8c96] border-[#1d1d25] hover:text-[#f1f0ee]'
                }`}
              >
                {pressed && (
                  <motion.span
                    layoutId="before-after-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-[#f1f0ee] -z-0"
                  />
                )}
                <span className="relative z-10">
                  {mode === 'before' ? 'Before' : 'After'}
                  <small className="hidden min-[861px]:inline opacity-70 font-normal ml-1.5">
                    {mode === 'before' ? 'Long · 16:9' : 'Short · 9:16'}
                  </small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="max-w-[1000px] mx-auto mt-4">
          <AnimatePresence mode="wait">
            {viewMode === 'before' ? (
              <motion.figure
                key={`before-${currentTab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="relative m-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 z-10 pointer-events-none bg-[#050507]/72 backdrop-blur-[8px] border border-white/18 text-[#f1f0ee] font-semibold text-[12px] leading-none tracking-[0.08em] uppercase px-3 py-[7px] rounded-full"
                >
                  Before
                </span>
                <div className="aspect-video bg-black rounded-[14px] overflow-hidden flex items-center justify-center">
                  {currentTab.beforeVideo ? (
                    <LazyVideo
                      src={currentTab.beforeVideo}
                      active={viewMode === 'before'}
                      ariaLabel={`${currentTab.label} source footage`}
                      aspectClassName="h-full w-full"
                      objectFit="contain"
                      fallback={
                        <div
                          className="marrow-scene !h-full !w-full !rounded-none"
                          style={{ filter: `hue-rotate(${hueDeg}deg)` }}
                        >
                          <span className="absolute left-1/2 bottom-[12%] -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-[8px] font-medium text-[clamp(11px,1.4vw,14px)] whitespace-nowrap">
                            Raw take
                          </span>
                        </div>
                      }
                    />
                  ) : (
                    <div
                      className="marrow-scene !h-full !w-full !rounded-none !aspect-auto"
                      style={{ filter: `hue-rotate(${hueDeg}deg)` }}
                    >
                      <span className="absolute left-1/2 bottom-[12%] -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-[8px] font-medium text-[clamp(11px,1.4vw,14px)] whitespace-nowrap">
                        Raw take
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="text-[#8c8c96] text-[14px] mt-2.5 text-center">
                  {currentTab.beforeCaption}
                </figcaption>
              </motion.figure>
            ) : (
              <motion.figure
                key={`after-${currentTab.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EASE_SMOOTH }}
                className="relative m-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-3 z-10 pointer-events-none bg-[#e8d9b8] border border-[#e8d9b8] text-[#17140d] font-semibold text-[12px] leading-none tracking-[0.08em] uppercase px-3 py-[7px] rounded-full"
                >
                  After
                </span>
                <div className="aspect-[9/16] max-w-[340px] mx-auto min-[861px]:max-w-none min-[861px]:aspect-video bg-black rounded-[14px] overflow-hidden flex items-center justify-center">
                  {currentTab.afterVideo ? (
                    <LazyVideo
                      src={currentTab.afterVideo}
                      active={viewMode === 'after'}
                      ariaLabel={`${currentTab.label} edited in Marrow`}
                      aspectClassName="h-full w-full"
                      objectFit="contain"
                      fallback={
                        <div
                          className="marrow-scene marrow-scene-vertical !h-full !w-auto !rounded-none"
                          style={{ filter: `hue-rotate(${hueDeg}deg)` }}
                        >
                          <span className="absolute left-1/2 bottom-[18%] -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-[8px] font-medium text-[clamp(11px,1.4vw,14px)] text-center w-[84%]">
                            Captions <span className="text-[#e8d9b8]">follow</span> the voice
                          </span>
                        </div>
                      }
                    />
                  ) : (
                    <div
                      className="marrow-scene marrow-scene-vertical !h-full !w-auto !rounded-none"
                      style={{ filter: `hue-rotate(${hueDeg}deg)` }}
                    >
                      <span className="absolute left-1/2 bottom-[18%] -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-[8px] font-medium text-[clamp(11px,1.4vw,14px)] text-center w-[84%]">
                        Captions <span className="text-[#e8d9b8]">follow</span> the voice
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="text-[#8c8c96] text-[14px] mt-2.5 text-center">
                  <strong className="text-[#f1f0ee] font-medium">After.</strong> Edited in Marrow
                </figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
