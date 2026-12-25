import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  exampleCategories,
  exampleRepoBase,
  examples,
  type ExampleCategory,
  type ExampleEntry,
  type ExampleGroup,
} from '../../data/site';

const groupLabels: Record<ExampleGroup, string> = {
  films: '影片与发布',
  shaders: '着色器与 3D',
  audio: '音频与视频',
  animation: '动画与渲染',
};

function Poster({ example, featured = false }: { example: ExampleEntry; featured?: boolean }) {
  return (
    <span
      className={`relative block overflow-hidden border-line bg-code ${
        featured ? 'border-b lg:border-r lg:border-b-0' : 'border-b'
      }`}
    >
      <img
        src={example.poster}
        alt={`${example.name} 的预览画面`}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        className={`block w-full transition-transform duration-500 ease-out group-hover:scale-[1.015] ${
          example.portrait ? 'aspect-[16/10] object-contain p-5' : 'aspect-[16/10] object-cover'
        } ${featured ? 'lg:h-full lg:min-h-[360px] lg:aspect-auto' : ''}`}
      />
      <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10.5px] tracking-[0.06em] text-white/75 backdrop-blur-sm">
        {groupLabels[example.group]}
      </span>
    </span>
  );
}

function FeaturedCard({ example }: { example: ExampleEntry }) {
  return (
    <a
      href={`${exampleRepoBase}/${example.name}`}
      target="_blank"
      rel="noreferrer noopener"
      className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface-2 transition-[border-color] duration-200 ease-out hover:border-accent-line lg:flex-row"
    >
      <div className="min-w-0 lg:w-[62%] lg:shrink-0">
        <Poster example={example} featured />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4 p-5 md:p-7">
        <span className="font-mono text-[11px] tracking-[0.12em] text-accent-ink uppercase">
          发布片 · 128 秒
        </span>
        <div>
          <code className="font-mono text-[19px] tracking-[-0.01em] text-ink">{example.name}</code>
          <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{example.body}</p>
        </div>
        <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div>
            <dt className="font-mono text-[11px] text-ink-3">写它</dt>
            <dd className="mt-1 font-mono text-[15px] text-ink">48 min</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] text-ink-3">渲染</dt>
            <dd className="mt-1 font-mono text-[15px] text-ink">36 s</dd>
          </div>
        </dl>
        <span className="text-[14.5px] font-medium text-ink transition-colors duration-150 group-hover:text-accent-ink">
          浏览这个项目
        </span>
      </div>
    </a>
  );
}

export default function ExampleFilter() {
  const [active, setActive] = useState<ExampleCategory>('all');
  const reduce = useReducedMotion();
  const visible = active === 'all' ? examples : examples.filter((item) => item.group === active);
  const featured = active === 'all' ? visible.find((item) => item.featured) : undefined;
  const rest = visible.filter((item) => item.name !== featured?.name);

  return (
    <div className="mt-10">
      <div
        role="group"
        aria-label="按类别筛选示例"
        className="scroll-fade flex gap-2 overflow-x-auto border-b border-line pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {exampleCategories.map((category) => {
          const isActive = category.id === active;
          const count =
            category.id === 'all'
              ? examples.length
              : examples.filter((item) => item.group === category.id).length;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActive(category.id)}
              aria-pressed={isActive}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[14.5px] transition-[background-color,color,border-color] duration-150 ease-out active:scale-[0.98] ${
                isActive
                  ? 'border-transparent bg-invert text-invert-fg'
                  : 'border-control-line text-ink-2 hover:bg-ghost hover:text-ink'
              }`}
            >
              {category.label}
              <span
                className={`ml-1.5 font-mono text-[12.5px] ${isActive ? 'opacity-70' : 'text-ink-3'}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* No AnimatePresence here on purpose: popLayout kept filtered out cards
          mounted and invisible. Survivors get a FLIP reflow from `layout`,
          newcomers get an entry, and everything else unmounts cleanly. */}
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {featured ? (
          <motion.li
            key={featured.name}
            layout={!reduce}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce === true ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="sm:col-span-2 lg:col-span-3"
          >
            <FeaturedCard example={featured} />
          </motion.li>
        ) : null}

        {rest.map((example, index) => (
          <motion.li
            key={example.name}
            layout={!reduce}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce === true ? 0 : 0.32,
              delay: reduce === true ? 0 : Math.min(index, 6) * 0.025,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="min-w-0"
          >
            <a
              href={`${exampleRepoBase}/${example.name}`}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-[border-color] duration-200 ease-out hover:border-accent-line"
            >
              <Poster example={example} />
              <span className="flex flex-1 flex-col gap-2 p-4 md:p-5">
                <code className="truncate font-mono text-[14px] text-ink">{example.name}</code>
                <span className="text-[14px] leading-relaxed text-ink-2">{example.body}</span>
                <span className="mt-auto pt-3 font-mono text-[11px] text-ink-3 transition-colors duration-150 group-hover:text-accent-ink">
                  just preview {example.name}
                </span>
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      <p aria-live="polite" className="sr-only">
        当前显示 {visible.length} 个示例。
      </p>
    </div>
  );
}