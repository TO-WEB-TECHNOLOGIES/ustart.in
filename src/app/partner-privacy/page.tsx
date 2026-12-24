import { Fragment } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { buildMetadata } from '@/lib/seo';
import policies from '@/content/partner-policies.json';
import Footer from '../delete-account/DeleteAccountFooter';
import PolicyNav from './PolicyNav';

// TODO: src/content/partner-policies.json still has "[... TO BE PROVIDED]" and
// "[... TO BE CONFIRMED]" placeholders from the source document. Once they are
// filled in, drop `noindex` and list /partner-privacy in ROUTE_UPDATED
// (src/app/sitemap.ts).
export const metadata = buildMetadata({
  title: 'Restaurant Partner Policies',
  description:
    'Policies for restaurants on USTART: onboarding, orders, food safety, delivery, fees, settlements, customer data, suspension and disputes.',
  path: '/partner-privacy',
  noindex: true,
});

/** Text is stored verbatim from the source document, with **bold** runs marked. */
type Block =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; format: string; start: number; items: string[] }
  | { type: 'table'; rows: string[][] };

const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];

function marker(format: string, position: number) {
  if (format === 'lowerLetter') return `(${String.fromCharCode(96 + position)})`;
  if (format === 'lowerRoman') return `(${ROMAN[position - 1]})`;
  return '•';
}

function Rich({ text }: { text: string }) {
  return text
    .split('**')
    .map((part, i) =>
      i % 2 ? (
        <strong key={i} className="font-bold text-gray-900">{part}</strong>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      )
    );
}

function PolicyBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'heading':
      return <h2 className="text-xl font-bold text-[#0F2441] pt-4">{block.text}</h2>;
    case 'paragraph': {
      // Numbered clauses ("17.5 ...") get an id so they can be linked directly.
      const clause = /^\*\*(\d+)\.(\d+) /.exec(block.text);
      return (
        <p id={clause ? `section-${clause[1]}-${clause[2]}` : undefined} className={clause ? 'pt-3 scroll-mt-32' : undefined}>
          <Rich text={block.text} />
        </p>
      );
    }
    case 'list': {
      const List = block.format === 'bullet' ? 'ul' : 'ol';
      return (
        <List className={`space-y-3 ${block.format === 'lowerRoman' ? 'pl-10' : ''}`}>
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-7 shrink-0 text-gray-500">{marker(block.format, block.start + i)}</span>
              <span className="min-w-0 break-words"><Rich text={item} /></span>
            </li>
          ))}
        </List>
      );
    }
    case 'table': {
      const [head, ...rows] = block.rows;
      return (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-[#0F2441]">
              <tr>
                {head.map((cell, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-bold min-w-36"><Rich text={cell} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r} className="border-t border-gray-200 align-top">
                  {row.map((cell, i) => (
                    <td key={i} className="px-4 py-3"><Rich text={cell} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }
}

const navParts = policies.parts.map((part) => ({
  title: part.title,
  sections: part.sections.map(({ number, title }) => ({ id: `section-${number}`, label: `${number}. ${title}` })),
}));

export default function PartnerPoliciesPage() {
  return (
    <div className="font-sans bg-white text-gray-800 antialiased selection:bg-[#FF9F43] selection:text-white min-h-screen">
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        precedence="default"
      />

      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" aria-label="USTART home" className="w-[120px] md:w-[150px]">
            <Logo color="#0F2441" />
          </Link>
          <span className="bg-gray-100 text-gray-500 text-[10px] md:text-xs font-bold px-2 py-1 rounded uppercase tracking-wider border border-gray-200">
            For Restaurants
          </span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto md:flex">
        <PolicyNav parts={navParts} />

        <main className="flex-1 min-w-0 py-12 px-6 md:px-16">
          <div className="max-w-3xl text-gray-600 leading-relaxed text-sm md:text-base">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#0F2441] mb-8">{policies.title}</h1>
            <div className="space-y-4">
              {(policies.intro as Block[]).map((block, i) => <PolicyBlock key={i} block={block} />)}
            </div>

            {policies.parts.map((part) => (
              <div key={part.title} className="mt-16 pt-10 border-t border-gray-200">
                <h2 className="text-base font-bold text-orange-600 mb-8">{part.title}</h2>
                <div className="space-y-16">
                  {part.sections.map((section) => (
                    <section key={section.number} id={`section-${section.number}`} className="scroll-mt-32">
                      <h3 className="text-2xl md:text-3xl font-bold text-[#0F2441] mb-4">
                        {section.number}. {section.title}
                      </h3>
                      <div className="space-y-4">
                        {(section.blocks as Block[]).map((block, i) => <PolicyBlock key={i} block={block} />)}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
