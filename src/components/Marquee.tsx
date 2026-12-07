import React from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2, type MarqueeCategory } from '../data/marrowData';
import { computeMarqueeHue } from '../utils/marrowLogic';

const A = '#e8d9b8';
const DK = 'rgba(5,5,7,.55)';
const W = 'rgba(255,255,255,.9)';
const W3 = 'rgba(255,255,255,.35)';
const W1 = 'rgba(255,255,255,.16)';
const FF = 'Inter Tight,system-ui,sans-serif';

function Spark({ x, y, r, fill }: { x: number; y: number; r: number; fill: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${r})`}
      d="M0,-6 L1.6,-1.6 L6,0 L1.6,1.6 L0,6 L-1.6,1.6 L-6,0 L-1.6,-1.6Z"
      fill={fill}
    />
  );
}

function Heart({ x, y, k, fill }: { x: number; y: number; k: number; fill: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${k})`}
      d="M0,7 C-14,-5 -9,-17 0,-9 C9,-17 14,-5 0,7Z"
      fill={fill}
    />
  );
}

function MarqueeSvg({ category }: { category: MarqueeCategory }) {
  const renderArtwork = () => {
    switch (category) {
      case 'Launch video':
        return (
          <>
            <circle cx="40" cy="34" r="2" fill={W} />
            <circle cx="92" cy="62" r="1.5" fill={W3} />
            <circle cx="262" cy="30" r="2" fill={W} />
            <circle cx="290" cy="84" r="1.5" fill={W3} />
            <circle cx="196" cy="16" r="1.5" fill={W3} />
            <path
              d="M110 150 C150 130 165 112 186 92"
              fill="none"
              stroke={W3}
              strokeWidth="3"
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
            <g transform="translate(212 68) rotate(40)">
              <path d="M-10 12 L-26 34 L-10 30Z M10 12 L26 34 L10 30Z" fill={A} />
              <path d="M-8 30 Q0 66 8 30Z" fill={A} opacity="0.85" />
              <path d="M0 -50 C19 -30 19 10 11 30 L-11 30 C-19 10 -19 -30 0 -50Z" fill={W} />
              <circle cx="0" cy="-16" r="7" fill={DK} stroke={A} strokeWidth="2" />
            </g>
            <Spark x={260} y={120} r={1.2} fill={A} />
            <Spark x={60} y={100} r={1} fill={W} />
          </>
        );
      case 'Explainer':
        return (
          <>
            <rect x="62" y="20" width="196" height="108" rx="12" fill={DK} stroke={W3} />
            <circle cx="104" cy="66" r="18" fill={A} />
            <rect x="96" y="82" width="16" height="9" rx="3" fill={W} />
            <path
              d="M98 52 l-6 -6 M104 48 v-8 M110 52 l6 -6"
              stroke={A}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M130 66 H160 M190 66 H212 M176 78 L194 100"
              stroke={W3}
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="174" cy="66" r="12" fill={W} />
            <circle cx="224" cy="66" r="12" fill={W} />
            <circle cx="198" cy="106" r="12" fill={W} />
            <path d="M170 66 l3 3 l6 -7" stroke="#17140d" strokeWidth="2.5" fill="none" />
            <rect x="82" y="104" width="64" height="6" rx="3" fill={W3} />
            <rect x="82" y="114" width="40" height="6" rx="3" fill={W1} />
          </>
        );
      case 'Social post':
        return (
          <>
            <rect x="120" y="8" width="82" height="134" rx="16" fill={DK} stroke={W} strokeWidth="2" />
            <rect x="130" y="24" width="62" height="58" rx="8" fill={W1} />
            <circle cx="148" cy="42" r="7" fill={A} />
            <path d="M134 80 L152 58 L166 72 L174 64 L188 80Z" fill={W3} />
            <rect x="130" y="92" width="44" height="6" rx="3" fill={W3} />
            <rect x="130" y="104" width="30" height="6" rx="3" fill={W1} />
            <Heart x={176} y={122} k={0.8} fill={A} />
            <Heart x={92} y={58} k={1.1} fill={W} />
            <Heart x={80} y={96} k={0.7} fill={A} />
            <Heart x={244} y={40} k={0.9} fill={A} />
            <rect x="216" y="78" width="54" height="30" rx="12" fill={W} />
            <path d="M224 108 l-2 10 l12 -10Z" fill={W} />
            <circle cx="231" cy="93" r="3" fill="#17140d" />
            <circle cx="243" cy="93" r="3" fill="#17140d" />
            <circle cx="255" cy="93" r="3" fill="#17140d" />
          </>
        );
      case 'Tutorial':
        return (
          <>
            <rect x="46" y="18" width="228" height="116" rx="12" fill={DK} stroke={W3} />
            <circle cx="62" cy="31" r="3" fill={W3} />
            <circle cx="73" cy="31" r="3" fill={W3} />
            <circle cx="84" cy="31" r="3" fill={W3} />
            <g fontFamily={FF} fontSize="11" fontWeight="600" textAnchor="middle">
              <circle cx="72" cy="58" r="10" fill={A} />
              <text x="72" y="62" fill="#17140d">
                1
              </text>
              <circle cx="72" cy="86" r="10" fill={W} />
              <text x="72" y="90" fill="#17140d">
                2
              </text>
              <circle cx="72" cy="114" r="10" fill={W3} />
              <text x="72" y="118" fill="#fff">
                3
              </text>
            </g>
            <rect x="92" y="54" width="110" height="8" rx="4" fill={W} />
            <rect x="92" y="82" width="140" height="8" rx="4" fill={W3} />
            <rect x="92" y="110" width="90" height="8" rx="4" fill={W1} />
            <path
              transform="translate(228 92)"
              d="M0 0 L0 20 L5.5 15 L9.5 24 L13 22 L9 14 L16.5 14Z"
              fill="#fff"
              stroke={DK}
              strokeWidth="1.5"
            />
          </>
        );
      case 'Product demo':
        return (
          <>
            <rect x="64" y="16" width="192" height="104" rx="8" fill={DK} stroke={W} strokeWidth="2" />
            <path d="M42 126 H278 L268 134 H52Z" fill={W3} />
            <rect x="72" y="26" width="38" height="84" rx="4" fill={W1} />
            <rect x="78" y="34" width="26" height="5" rx="2.5" fill={W3} />
            <rect x="78" y="46" width="20" height="5" rx="2.5" fill={W1} />
            <rect x="120" y="28" width="126" height="34" rx="5" fill={W1} />
            <rect x="126" y="72" width="16" height="30" rx="3" fill={W3} />
            <rect x="150" y="60" width="16" height="42" rx="3" fill={A} />
            <rect x="174" y="80" width="16" height="22" rx="3" fill={W3} />
            <rect x="198" y="68" width="16" height="34" rx="3" fill={W3} />
            <circle
              cx="158"
              cy="62"
              r="16"
              fill="none"
              stroke={A}
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            <path
              transform="translate(168 70)"
              d="M0 0 L0 20 L5.5 15 L9.5 24 L13 22 L9 14 L16.5 14Z"
              fill="#fff"
              stroke={DK}
              strokeWidth="1.5"
            />
          </>
        );
      case 'Product ad':
        return (
          <>
            <path d="M146 0 H174 L236 132 H84Z" fill="rgba(255,255,255,.12)" />
            <ellipse cx="160" cy="134" rx="62" ry="10" fill={W3} />
            <rect x="98" y="130" width="124" height="6" fill={W1} />
            <rect x="152" y="46" width="16" height="16" rx="3" fill={A} />
            <rect x="140" y="60" width="40" height="70" rx="12" fill={W} />
            <rect x="146" y="82" width="28" height="28" rx="5" fill={DK} />
            <circle cx="160" cy="96" r="6" fill={A} />
            <circle cx="244" cy="40" r="22" fill={A} />
            <text
              x="244"
              y="44"
              textAnchor="middle"
              fontFamily={FF}
              fontSize="12"
              fontWeight="700"
              fill="#17140d"
            >
              NEW
            </text>
            <Spark x={110} y={50} r={1.4} fill={W} />
            <Spark x={212} y={100} r={1} fill={A} />
            <Spark x={84} y={100} r={0.9} fill={W3} />
          </>
        );
      case 'App demo':
        return (
          <>
            <g transform="rotate(-8 124 80)">
              <rect x="82" y="16" width="84" height="124" rx="14" fill={DK} stroke={W} strokeWidth="2" />
              <circle cx="98" cy="34" r="7" fill={A} />
              <rect x="110" y="30" width="40" height="6" rx="3" fill={W3} />
              <rect x="92" y="48" width="64" height="30" rx="7" fill={W1} />
              <rect x="92" y="84" width="64" height="12" rx="6" fill={W3} />
              <rect x="92" y="104" width="64" height="20" rx="10" fill={A} />
            </g>
            <g transform="rotate(8 196 74)">
              <rect
                x="152"
                y="6"
                width="84"
                height="124"
                rx="14"
                fill="rgba(12,12,18,.85)"
                stroke={W}
                strokeWidth="2"
              />
              <rect x="162" y="20" width="64" height="40" rx="7" fill={W3} />
              <path d="M170 56 L184 36 L196 48 L204 40 L218 56Z" fill={W1} />
              <rect x="162" y="68" width="48" height="6" rx="3" fill={W} />
              <rect x="162" y="80" width="34" height="6" rx="3" fill={W3} />
              <circle cx="214" cy="106" r="9" fill={A} />
            </g>
          </>
        );
      case 'Promo':
        return (
          <>
            <path d="M96 66 L150 44 V112 L96 90Z" fill={W} />
            <rect x="82" y="64" width="18" height="28" rx="5" fill={W} />
            <path d="M100 92 L108 122 H122 L116 96Z" fill={W3} />
            <path
              d="M164 66 Q184 78 164 90 M178 54 Q210 78 178 102 M192 42 Q238 78 192 114"
              fill="none"
              stroke={A}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="226" y="20" width="70" height="34" rx="17" fill={A} />
            <text
              x="261"
              y="42"
              textAnchor="middle"
              fontFamily={FF}
              fontSize="15"
              fontWeight="700"
              fill="#17140d"
            >
              −30%
            </text>
            <Spark x={70} y={40} r={1.3} fill={W} />
            <Spark x={250} y={112} r={1} fill={A} />
            <circle cx="60" cy="110" r="3" fill={W3} />
            <circle cx="284" cy="86" r="3" fill={W3} />
          </>
        );
      case 'Walkthrough':
        return (
          <>
            <path
              d="M40 112 C90 36 130 132 180 72 S268 62 284 34"
              fill="none"
              stroke={W3}
              strokeWidth="3"
              strokeDasharray="3 9"
              strokeLinecap="round"
            />
            <g fontFamily={FF} fontSize="11" fontWeight="700" textAnchor="middle">
              <circle cx="40" cy="112" r="12" fill={A} />
              <text x="40" y="116" fill="#17140d">
                1
              </text>
              <circle cx="180" cy="72" r="12" fill={W} />
              <text x="180" y="76" fill="#17140d">
                2
              </text>
            </g>
            <path d="M284 34 V6" stroke={W} strokeWidth="3" strokeLinecap="round" />
            <path d="M284 6 L306 14 L284 22Z" fill={A} />
            <circle cx="284" cy="34" r="5" fill={W} />
            <rect x="62" y="40" width="58" height="26" rx="8" fill={W1} />
            <rect x="70" y="48" width="36" height="5" rx="2.5" fill={W3} />
            <rect x="70" y="57" width="24" height="5" rx="2.5" fill={W1} />
            <rect x="196" y="104" width="66" height="26" rx="8" fill={W1} />
            <rect x="204" y="112" width="40" height="5" rx="2.5" fill={W3} />
            <rect x="204" y="121" width="26" height="5" rx="2.5" fill={W1} />
          </>
        );
      case 'Feature reel':
        return (
          <>
            <rect x="30" y="26" width="260" height="100" rx="10" fill={DK} stroke={W3} />
            <g fill={W3}>
              {[42, 62, 82, 102, 122, 142, 162, 182, 202, 222, 242, 262].map((x) => (
                <rect key={x} x={x} y="32" width="10" height="6" rx="2" />
              ))}
            </g>
            <rect x="44" y="46" width="64" height="62" rx="6" fill={W1} />
            <rect x="128" y="46" width="64" height="62" rx="6" fill={W1} />
            <rect x="212" y="46" width="64" height="62" rx="6" fill={W1} />
            <Spark x={76} y={77} r={3.2} fill={A} />
            <circle cx="160" cy="77" r="17" fill={W} />
            <path d="M155 68 L170 77 L155 86Z" fill="#17140d" />
            <circle cx="244" cy="77" r="17" fill={A} />
            <path
              d="M236 77 l6 6 l10 -12"
              fill="none"
              stroke="#17140d"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 w-full h-full"
    >
      {renderArtwork()}
    </svg>
  );
}

function MarqueeCard({ category }: { category: MarqueeCategory }) {
  const hue = computeMarqueeHue(category);
  return (
    <figure className="m-0 w-[300px] flex-none">
      <div
        className="relative aspect-video rounded-[14px] overflow-hidden flex items-end p-3"
        style={{
          background: `linear-gradient(135deg, hsl(${hue} 45% 32%), hsl(${hue + 50} 40% 12%))`,
        }}
      >
        <MarqueeSvg category={category} />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,transparent_52%,rgba(0,0,0,0.6))]"
        />
        <b className="relative z-[2] font-serif font-normal text-[20px] text-white">{category}</b>
      </div>
      <figcaption className="text-[#8c8c96] mt-2 italic font-serif text-[16px]">
        {category}
      </figcaption>
    </figure>
  );
}

export function Marquee() {
  const row1Items = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2Items = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <>
      <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
        <div
          className="overflow-hidden mt-12 marrow-marquee-mask"
          aria-label="Sample videos made with Marrow"
        >
          <div className="marrow-track">
            {row1Items.map((cat, idx) => (
              <MarqueeCard key={`r1-${idx}-${cat}`} category={cat} />
            ))}
          </div>
        </div>
        <div className="overflow-hidden mt-4 marrow-marquee-mask" aria-hidden="true">
          <div className="marrow-track marrow-track-reverse">
            {row2Items.map((cat, idx) => (
              <MarqueeCard key={`r2-${idx}-${cat}`} category={cat} />
            ))}
          </div>
        </div>
      </div>

      <section className="pt-14 pb-[68px] min-[861px]:pb-24">
        <div className="max-w-[1160px] mx-auto px-[18px] sm:px-6">
          <div className="flex flex-wrap gap-x-9 gap-y-3 justify-center items-center text-[#8c8c96] py-9 border-y border-[#1d1d25] text-[15px]">
            <span>
              <strong className="text-[#f1f0ee] font-medium">Runs on</strong>
            </span>
            <span>macOS</span>
            <span className="inline-flex items-center gap-1.5">
              Windows{' '}
              <span className="border border-[#1d1d25] rounded-full px-2.5 py-[1px] text-[#f1f0ee] text-[13px]">
                beta
              </span>
            </span>
            <span>
              <strong className="text-[#f1f0ee] font-medium">with</strong>
            </span>
            <span>Your AI agent</span>
          </div>
        </div>
      </section>
    </>
  );
}
