import { MessageSquare } from 'lucide-react';
import { useI18n } from '../../i18n/I18nContext';

import igIcon    from '../../assets/icons/instagram.svg';
import msgIcon   from '../../assets/icons/messenger.svg';
import waIcon    from '../../assets/icons/whatsapp.svg';
import gmailIcon from '../../assets/icons/gmail.svg';
import viberIcon from '../../assets/icons/viber.svg';

// ── Hub layout ────────────────────────────────────────────────────────────────
// Pure SVG coordinate system. viewBox: 0 0 500 440
// Center node at (250, 210). Five channel nodes spread around it.
const W = 500, H = 460;
const CX = 250, CY = 210;
const NODE_R = 32;

const NODES = [
  { id: 'whatsapp',  label: 'WhatsApp',  x:  68, y: 110, src: waIcon    },
  { id: 'instagram', label: 'Instagram', x: 432, y: 100, src: igIcon    },
  { id: 'messenger', label: 'Messenger', x:  60, y: 320, src: msgIcon   },
  { id: 'gmail',     label: 'Gmail',     x: 432, y: 320, src: gmailIcon },
  { id: 'viber',     label: 'Viber',     x: 250, y: 400, src: viberIcon },
];

const DELAYS = [0, 0.6, 1.2, 1.8, 2.4];
const DUR = '3s';

export function ChannelsSection() {
  const { t } = useI18n();
  const sec = t.landing.channels;

  return (
    <section className="bg-brand-sage py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* ── Left: heading + subtitle ──────────────────────────── */}
          <div>
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-tight text-brand-text sm:text-[48px]">
              {sec.heading}
            </h2>
            <p className="mt-4 text-base text-brand-muted leading-relaxed max-w-md">
              {sec.subtitle}
            </p>

            <ul className="mt-8 space-y-5">
              {[
                { n: '01', title: 'Connect',        desc: 'Link Instagram and Facebook. Every buyer DM lands in one unified inbox.' },
                { n: '02', title: 'Auto-reply',     desc: 'AI answers price, size, and delivery questions in Romanized Nepali instantly.' },
                { n: '03', title: 'Confirm & ship', desc: 'Review payment screenshots, check your bank app, then dispatch with confidence.' },
              ].map((s) => (
                <li key={s.n} className="flex gap-4 items-start">
                  <span className="mt-0.5 shrink-0 w-8 h-8 rounded-full bg-brand-mint border border-brand-border flex items-center justify-center text-[11px] font-bold text-brand-chat tabular-nums">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-brand-text">{s.title}</p>
                    <p className="text-sm text-brand-muted mt-0.5 leading-snug">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-brand-text hover:bg-brand-green-hover transition-colors"
            >
              Book a demo
            </a>
          </div>

          {/* ── Right: hub SVG diagram ───────────────────────────── */}
          <div className="w-full rounded-2xl border border-brand-border bg-white shadow-[0_4px_32px_rgba(11,43,32,0.07)] overflow-hidden">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              width="100%"
              className="block"
              aria-label="NepaliLingo connects Instagram, WhatsApp, Messenger, Gmail and Viber"
            >
              {/* Soft radial glow behind center */}
              <defs>
                <radialGradient id="hub-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%"   stopColor="#86E45A" stopOpacity="0.15"/>
                  <stop offset="100%" stopColor="#86E45A" stopOpacity="0"/>
                </radialGradient>
              </defs>
              <ellipse cx={CX} cy={CY} rx="130" ry="130" fill="url(#hub-glow)"/>

              {/* Lines + pulses */}
              {NODES.map((n, i) => {
                const len = Math.hypot(n.x - CX, n.y - CY);
                const glow = len * 0.22;
                return (
                  <g key={n.id}>
                    {/* Dashed track */}
                    <line
                      x1={CX} y1={CY} x2={n.x} y2={n.y}
                      stroke="#0B7A2E" strokeOpacity="0.18"
                      strokeWidth="1.5" strokeDasharray="6 5"
                    />
                    {/* Travelling glow segment */}
                    <line
                      x1={CX} y1={CY} x2={n.x} y2={n.y}
                      stroke="#0B7A2E" strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray={`${glow} ${len + glow}`}
                      opacity="0.75"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from={`${len + glow}`} to={`${-glow}`}
                        dur={DUR} repeatCount="indefinite"
                        begin={`${DELAYS[i]}s`}
                      />
                    </line>
                    {/* Pulse dot */}
                    <path id={`np-${n.id}`} d={`M${n.x},${n.y} L${CX},${CY}`}/>
                    <circle r="4.5" fill="#0B7A2E">
                      <animateMotion dur={DUR} repeatCount="indefinite" begin={`${DELAYS[i]}s`}>
                        <mpath xlinkHref={`#np-${n.id}`}/>
                      </animateMotion>
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0" keyTimes="0;0.07;0.88;1"
                        dur={DUR} repeatCount="indefinite"
                        begin={`${DELAYS[i]}s`}
                      />
                    </circle>
                  </g>
                );
              })}

              {/* Channel icon nodes */}
              {NODES.map((n) => (
                <g key={n.id}>
                  {/* White card */}
                  <rect
                    x={n.x - NODE_R} y={n.y - NODE_R}
                    width={NODE_R * 2} height={NODE_R * 2}
                    rx="14" fill="white"
                    stroke="#DCE4DF" strokeWidth="1"
                    filter="url(#card-shadow)"
                  />
                  {/* Icon image */}
                  <image
                    href={n.src}
                    x={n.x - NODE_R + 6} y={n.y - NODE_R + 6}
                    width={NODE_R * 2 - 12} height={NODE_R * 2 - 12}
                  />
                  {/* Green check badge */}
                  <circle cx={n.x + NODE_R - 6} cy={n.y - NODE_R + 6} r="8" fill="#0B7A2E"/>
                  <path
                    d={`M${n.x + NODE_R - 10} ${n.y - NODE_R + 6} l3 3 5-5`}
                    stroke="white" strokeWidth="1.6"
                    strokeLinecap="round" strokeLinejoin="round"
                    fill="none"
                  />
                  {/* Label */}
                  <text
                    x={n.x} y={n.y + NODE_R + 14}
                    textAnchor="middle"
                    fontSize="11" fontWeight="600"
                    fill="#4A544E"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {n.label}
                  </text>
                </g>
              ))}

              {/* Drop shadow filter for cards */}
              <defs>
                <filter id="card-shadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0B2B20" floodOpacity="0.10"/>
                </filter>
                <filter id="center-shadow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="4" stdDeviation="10" floodColor="#0B2B20" floodOpacity="0.30"/>
                </filter>
              </defs>

              {/* Center node */}
              <rect
                x={CX - 48} y={CY - 48}
                width="96" height="96"
                rx="22" fill="#0B2B20"
                filter="url(#center-shadow)"
              />
              {/* Pulsing ring */}
              <rect
                x={CX - 48} y={CY - 48}
                width="96" height="96"
                rx="22" fill="none"
                stroke="#86E45A" strokeWidth="2" strokeOpacity="0.5"
              >
                <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="2.4s" repeatCount="indefinite"/>
                <animate attributeName="rx" values="22;28;22" dur="2.4s" repeatCount="indefinite"/>
              </rect>
              {/* MessageSquare icon hand-drawn in SVG */}
              <path
                d={`M${CX - 12},${CY - 18} h24 a4,4 0 0 1 4,4 v16 a4,4 0 0 1 -4,4 h-10 l-6,6 v-6 h-8 a4,4 0 0 1 -4,-4 v-16 a4,4 0 0 1 4,-4 z`}
                fill="none" stroke="#86E45A" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"
              />
              <text
                x={CX} y={CY + 28}
                textAnchor="middle"
                fontSize="9.5" fontWeight="700"
                fill="white" letterSpacing="1.5"
                fontFamily="DM Sans, sans-serif"
              >
                NEPALI LINGO
              </text>
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
