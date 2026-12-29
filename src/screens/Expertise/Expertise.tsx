import { motion } from 'framer-motion';
import { Atom, Monitor, Smartphone } from 'lucide-react';
import { EXPERTISE_ITEMS, type ExpertiseItem } from '../../data/expertise';

function ExpertiseIcon({ type }: { type: ExpertiseItem['icon'] }) {
  const cls = 'w-9 h-9 text-white stroke-[1.5]';
  if (type === 'smartphone') return <Smartphone className={cls} />;
  if (type === 'atom') return <Atom className={cls} />;
  return <Monitor className={cls} />;
}

interface ExpertiseProps {
  embedded?: boolean;
}

export function Expertise({ embedded = false }: ExpertiseProps) {
  const content = (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#1a191d] expertise-code-bg px-4 sm:px-8 lg:px-10 py-10 sm:py-14 shadow-xl border border-white/10">
      {/* Subtle decorative code snippet background mimicking tamalsen.dev */}
      <pre
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] leading-relaxed font-mono text-white/[0.06] whitespace-pre"
      >
        {`const engineer = {
  name: "Samara",
  stack: ["React Native", "React.js", "TypeScript", "Expo"],
  focus: "Performance, Security & Cross-Platform Craft",
};`}
      </pre>

      {!embedded && (
        <div className="relative z-10 text-center mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">
            // expertise
          </p>
          <h2
            data-perch
            className="inline-block text-[clamp(1.65rem,3.5vw,2.55rem)] font-bold tracking-tight text-white"
          >
            My Expertise
          </h2>
        </div>
      )}

      {/* 3-Column Crisp Bordered Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 border border-white/40 bg-[#1a191d]/75">
        {EXPERTISE_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className={`p-5 sm:p-7 flex flex-col ${
              idx < EXPERTISE_ITEMS.length - 1
                ? 'border-b lg:border-b-0 lg:border-r border-white/40'
                : ''
            }`}
          >
            {/* Icon + Title with Marker Highlight */}
            <div className="flex items-start gap-4 mb-5">
              <div className="shrink-0 mt-0.5">
                <ExpertiseIcon type={item.icon} />
              </div>
              <div className="min-w-0">
                <h3 className="text-[1.15rem] sm:text-[1.28rem] font-bold leading-tight text-white">
                  <span className="block">{item.titleTop}</span>
                  <span className={`inline-block mt-0.5 px-0.5 ${item.markerClass}`}>
                    {item.titleHighlight}
                  </span>
                </h3>
              </div>
            </div>

            {/* Monospace <h3> wrapper matching tamalsen.dev */}
            <div className="font-mono text-[12.5px] leading-[1.7] text-zinc-300 flex-1 flex flex-col">
              <span className="text-zinc-500 text-xs select-none">&lt;h3&gt;</span>
              <p className="my-2 pl-4 border-l border-white/20 text-zinc-200 flex-1">
                {item.description}
              </p>
              <span className="text-zinc-500 text-xs select-none">&lt;/h3&gt;</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-white/15 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <section id="expertise" className="py-12 sm:py-16 border-b border-[var(--border)]">
      {content}
    </section>
  );
}
