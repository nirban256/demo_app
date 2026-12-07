import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH, FadeUp } from './MotionPrimitives';
import { LazyVideo } from './LazyVideo';

interface HeroAndFilmProps {
  onNavigate: (hash: string) => void;
}

function HeroEditorMockup() {
  return (
    <div
      role="img"
      aria-label="Illustration of the Marrow editor: media library, preview, agent chat and timeline"
      className="mt-14 border border-[#2b2b36] rounded-[18px] bg-[#09090e] overflow-hidden text-left text-[12px] text-[#8c8c96] shadow-[0_40px_120px_-40px_rgba(232,217,184,0.12)]"
    >
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[#1d1d25]">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
        </span>
        <span className="bg-[#16161d] rounded-[6px] px-3 py-1 text-[#f1f0ee]">
          Untitled project
        </span>
        <span className="flex-1" />
        <span>16:9</span>
        <span className="bg-[#f1f0ee] text-[#050507] rounded-[7px] px-3 py-1 font-medium">
          Export
        </span>
      </div>

      <div className="grid grid-cols-1 min-[861px]:grid-cols-[210px_1fr_290px] min-[861px]:h-[320px]">
        <div className="hidden min-[861px]:block p-3.5 border-r border-[#1d1d25] min-w-0">
          <h5 className="m-0 mb-2.5 font-medium text-[14px] text-[#f1f0ee]">Library</h5>
          <div className="border border-[#1d1d25] rounded-[8px] px-2.5 py-1.5 mb-3">
            Search project media
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="aspect-[4/3] rounded-[8px] bg-[linear-gradient(135deg,#3a2a2a,#161620)]" />
            <div className="aspect-[4/3] rounded-[8px] bg-[linear-gradient(135deg,#17352c,#0f1a17)]" />
          </div>
        </div>

        <div className="p-3.5 min-[861px]:border-r border-[#1d1d25] flex items-center justify-center min-w-0">
          <div className="relative w-full aspect-video rounded-[8px] bg-[linear-gradient(135deg,#4a3226,#1b1b26_60%,#10222a)] flex items-center justify-center">
            <b className="bg-black/55 text-[#f1f0ee] px-3.5 py-1 rounded-[6px] font-serif font-normal text-[16px] min-[861px]:text-[24px]">
              Your title here
            </b>
            <span className="absolute bottom-[10%] text-[#f1f0ee] text-[11px]">
              Captions appear here
            </span>
          </div>
        </div>

        <div className="hidden min-[861px]:block p-3.5 min-w-0">
          <div className="bg-[#1a1a22] rounded-[12px] px-3 py-2.5 text-[#f1f0ee] mb-3 leading-[1.45]">
            Cut the pauses, add captions and a title card, then export a 60 second vertical version.
          </div>
          <p className="m-0 mb-2 leading-[1.5]">
            <strong className="text-[#f1f0ee] font-medium">Marrow</strong> · 5 steps
          </p>
          <p className="m-0 leading-[1.5]">
            Removed 14 pauses and 3 repeated lines, added captions and a title card, and exported{' '}
            <span className="text-[#f1f0ee]">exports/short.mp4</span>.
          </p>
        </div>
      </div>

      <div className="border-t border-[#1d1d25] px-3.5 pt-2.5 pb-3.5">
        <div className="flex gap-4 mb-2.5 text-[#f1f0ee] tabular-nums">
          <span>0:42 / 1:00</span>
          <span>Video</span>
          <span>Audio</span>
          <span>Chapter</span>
        </div>
        <div className="relative grid grid-cols-[70px_1fr] gap-x-2.5 gap-y-1.5 items-center">
          <span>Text</span>
          <span className="h-[14px] rounded-[4px] bg-[#1c1c25] w-[40%] block" />
          <span>Captions</span>
          <span
            className="h-[14px] rounded-[4px] block"
            style={{
              background: 'repeating-linear-gradient(90deg, #6b5f46 0 3px, #4d4433 3px 5px)',
            }}
          />
          <span>Video 1</span>
          <span
            className="h-[14px] rounded-[4px] block"
            style={{
              background: 'repeating-linear-gradient(90deg, #3a3a46 0 38px, #2b2b34 38px 42px)',
            }}
          />
          <i
            aria-hidden="true"
            className="absolute top-[-4px] bottom-0 w-[2px] bg-[#f1f0ee]"
            style={{ left: 'calc(70px + 10px + (100% - 80px) * 0.46)' }}
          />
        </div>
      </div>
    </div>
  );
}

function FilmFallbackDemo() {
  const promptFull =
    'Cut the pauses, add captions and a title card, then export a vertical short.';
  const replyFull =
    'Removed 14 pauses, added captions and a title card. Exported short.mp4.';

  const [typedPrompt, setTypedPrompt] = useState(promptFull);
  const [reply, setReply] = useState(replyFull);
  const [status, setStatus] = useState('Exported');
  const [barProgress, setBarProgress] = useState([100, 100, 100]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let timer: number;

    const runLoop = () => {
      if (cancelled) return;
      setTypedPrompt('');
      setReply('');
      setStatus('Ready');
      setBarProgress([0, 0, 0]);
      let n = 0;

      const typeNext = () => {
        if (cancelled) return;
        n += 1;
        setTypedPrompt(promptFull.slice(0, n));
        if (n < promptFull.length) {
          timer = window.setTimeout(typeNext, 35);
        } else {
          setStatus('Editing');
          let k = 0;
          const fillNext = () => {
            if (cancelled) return;
            if (k < 3) {
              const current = k;
              setBarProgress((prev) => prev.map((v, idx) => (idx <= current ? 100 : v)));
              k += 1;
              timer = window.setTimeout(fillNext, 900);
            } else {
              setReply(replyFull);
              setStatus('Exported');
              timer = window.setTimeout(runLoop, 4200);
            }
          };
          fillNext();
        }
      };

      typeNext();
    };

    runLoop();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Animated demo: a prompt turns into a finished edit"
      className="mt-10 border border-[#2b2b36] rounded-[18px] bg-[#09090e] overflow-hidden text-left text-[12px] text-[#8c8c96] shadow-[0_40px_120px_-40px_rgba(232,217,184,0.12)]"
    >
      <div className="flex items-center gap-2.5 px-3.5 py-2.5 border-b border-[#1d1d25]">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
          <i className="w-[9px] h-[9px] rounded-full bg-[#2a2a33] block" />
        </span>
        <span className="bg-[#16161d] rounded-[6px] px-3 py-1 text-[#f1f0ee]">Podcast clip</span>
        <span className="flex-1" />
        <span>{status}</span>
      </div>
      <div className="grid grid-cols-1 min-[861px]:grid-cols-[1fr_1.2fr] min-h-[300px]">
        <div className="p-5 min-[861px]:border-r border-b min-[861px]:border-b-0 border-[#1d1d25]">
          <div className="bg-[#1a1a22] rounded-[12px] px-3 py-2.5 text-[#f1f0ee] mb-3 min-h-[62px] text-[13px] leading-[1.45]">
            {typedPrompt}
          </div>
          <p className="m-0 leading-[1.5] text-[13px] text-[#8c8c96]">{reply}</p>
        </div>
        <div className="p-5">
          <div className="marrow-scene">
            <span className="absolute left-1/2 bottom-[12%] -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-[8px] font-medium text-[clamp(11px,1.4vw,14px)] whitespace-nowrap">
              Captions follow the voice
            </span>
          </div>
          {['Video', 'Captions', 'Title'].map((track, idx) => (
            <div key={track} className="grid grid-cols-[70px_1fr] gap-2.5 items-center mt-2.5">
              <span>{track}</span>
              <div className="h-[14px] rounded-[4px] bg-[#1c1c25] overflow-hidden">
                <div
                  className="h-full bg-[#e8d9b8]/75 transition-[width] duration-700 ease-out"
                  style={{ width: `${barProgress[idx]}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroAndFilm({ onNavigate }: HeroAndFilmProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <>
      <div className="pt-14 sm:pt-[88px] pb-10 text-center">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
            className="font-serif font-normal text-[clamp(46px,8vw,92px)] tracking-[-0.02em] leading-[1.02] m-0 [text-wrap:balance]"
          >
            The last editor you’ll open.
            <br />
            <em>It can see.</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
            className="text-[#8c8c96] max-w-[640px] mx-auto mt-[26px] mb-0 text-[19px] leading-[1.55]"
          >
            Marrow is an AI video editor. Describe the edit, your own AI agent builds it on a real
            timeline, then Marrow watches the result and points out what doesn’t work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_SMOOTH }}
            className="flex gap-3 justify-center flex-wrap mt-[34px]"
          >
            <motion.a
              href="#buy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#buy');
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-[#e8d9b8] text-[#17140d] border border-[#e8d9b8] hover:brightness-110 transition-[filter] whitespace-nowrap"
            >
              Buy for $79
            </motion.a>
            <motion.a
              href="#film"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#film');
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 h-[46px] px-[22px] rounded-full text-[15px] font-medium bg-transparent text-[#f1f0ee] border border-[#1d1d25] hover:border-[#3a3a46] transition-colors whitespace-nowrap"
            >
              See it work
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-2.5 justify-center items-center mt-[22px] text-[#8c8c96] text-[14px]"
          >
            <span className="border border-[#1d1d25] rounded-full px-3 py-[3px] text-[#f1f0ee]">
              macOS
            </span>
            <span className="border border-[#1d1d25] rounded-full px-3 py-[3px] text-[#f1f0ee]">
              Windows
              <i className="not-italic text-[#e8d9b8] text-[12px] ml-1.5">beta</i>
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="text-[#8c8c96] text-[13px] mt-2.5"
          >
            One purchase covers both. Choose your download after checkout.
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EASE_SMOOTH }}
          >
            {!heroImgFailed ? (
              <img
                src="/media/hero.png"
                alt="Marrow editor"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="block w-full h-auto mt-14 rounded-[18px] border border-[#2b2b36] shadow-[0_40px_120px_-40px_rgba(232,217,184,0.12)]"
              />
            ) : (
              <HeroEditorMockup />
            )}
          </motion.div>
        </div>
      </div>

      <section id="film" className="pt-10 pb-[68px] min-[861px]:pb-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6 relative">
          <FadeUp>
            <h2 className="font-serif font-normal text-[clamp(34px,5vw,56px)] tracking-[-0.02em] leading-[1.02] text-center m-0 [text-wrap:balance]">
              See it work. <em>One prompt, one cut.</em>
            </h2>
            <p className="text-[#8c8c96] max-w-[620px] mx-auto mt-5 mb-0 text-center text-[18px]">
              Type what you want. Watch Marrow build it, step by step.
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <LazyVideo
              src="/media/film.mp4"
              ariaLabel="Demo film showing one prompt turning into a finished edit in Marrow"
              className="mt-10 rounded-[14px] border border-[#1d1d25]"
              aspectClassName="aspect-video"
              objectFit="cover"
              fallback={<FilmFallbackDemo />}
            />
          </FadeUp>
        </div>
      </section>
    </>
  );
}
