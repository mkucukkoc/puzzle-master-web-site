import React from 'react';
import BlockBoomNav from '@/components/BlockBoomNav';

export const Section = ({ title, children }) => (
  <section className="rounded-[1.5rem] bg-white border border-[#cfe0ff] p-6 shadow-sm">
    <h2 className="text-xl font-black mb-3 text-[#0a2a8f]">{title}</h2>
    <div className="text-[#44557f] leading-7 space-y-3">{children}</div>
  </section>
);

const linkClass = 'font-bold text-[#0b5cff] underline break-all hover:text-[#0a2a8f]';

/** Web and email addresses in a text as links. */
export const Linked = ({ text }) =>
  text.split(/(https?:\/\/\S+|[\w.]+@[\w-]+(?:\.[\w-]+)+)/).map((part, i) => {
    if (i % 2 === 0) return part;
    const href = part.startsWith('http') ? part : `mailto:${part}`;
    return (
      <a key={i} href={href} className={linkClass} {...(part.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {part}
      </a>
    );
  });

/** A list item or paragraph after another: runs of "• " lines become one list. */
const blocksOf = lines => {
  const blocks = [];
  lines.forEach(line => {
    if (!line.trim()) return;
    const item = line.startsWith('• ');
    const last = blocks[blocks.length - 1];
    if (item && last && last.items) last.items.push(line.slice(2));
    else blocks.push(item ? { items: [line.slice(2)] } : { text: line });
  });
  return blocks;
};

/** One of the texts in data/smashFestivalLegal.js: its first section is the title, the date and the opening. */
export const LegalText = ({ text }) => {
  const [, ...sections] = text.split(/^# /m);
  return sections.slice(1).map(section => {
    const [title, ...lines] = section.split('\n');
    return (
      <Section key={title} title={title}>
        {blocksOf(lines).map((b, i) =>
          b.items ? (
            <ul key={i} className="list-disc pl-6 space-y-2">
              {b.items.map(item => (
                <li key={item}><Linked text={item} /></li>
              ))}
            </ul>
          ) : (
            <p key={i}><Linked text={b.text} /></p>
          )
        )}
      </Section>
    );
  });
};

/** What stands before the first numbered section, under the title: the date, then the opening words. */
export const openingOf = text => text.split(/^# /m)[1].split('\n').slice(1).filter(l => l.trim());

const SmashFestivalPage = ({ active, title, lead, children }) => (
  <div className="min-h-screen bg-[#f4f8ff] text-[#0a2a8f]">
    <BlockBoomNav active={active} />
    <main className="pt-28 sm:pt-32 pb-12 px-4 sm:px-6 break-words">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 rounded-[1.75rem] border-4 border-[#ffc928] bg-gradient-to-br from-[#0a2a8f] via-[#0b46d8] to-[#1c8bff] p-8 sm:p-10 shadow-[0_24px_60px_rgba(11,70,216,0.3)]">
          <div className="flex items-center gap-4">
            <img src="/games/block-boom/icon.png" alt="Smash Festival" className="h-14 w-14 rounded-2xl border-2 border-white/30 object-cover" />
            <p className="text-[11px] font-black tracking-[0.28em] text-[#ffd84d]">SMASH FESTIVAL</p>
          </div>
          <h1 className="mt-6 text-3xl sm:text-4xl font-black text-white">{title}</h1>
          {lead.map(line => (
            <p key={line} className="mt-3 text-white/85 leading-7">{line}</p>
          ))}
        </div>
        <div className="space-y-5">{children}</div>
      </div>
    </main>
  </div>
);

export default SmashFestivalPage;
