import Link from 'next/link';
import Image from 'next/image';
import { SITE } from '@/lib/config';

const features = [
  {
    title: '200 Canva Templates',
    desc: 'Feed posts, carousels, Reels covers, stories, and ads. All editable.',
    icon: '??'
  },
  {
    title: 'Made for Real Estate',
    desc: 'Listings, open houses, tips, market updates, testimonials, and more.',
    icon: '??'
  },
  {
    title: 'Plug-and-Play',
    desc: 'Swap photos, colors, and text in minutes. No design skills needed.',
    icon: '?'
  },
  {
    title: 'Proven to Convert',
    desc: 'Designed to drive leads, engagement, and brand authority.',
    icon: '??'
  }
];

const faqs = [
  {
    q: 'Do I need Canva Pro?',
    a: 'No. The bundle works with Canva Free. Canva Pro unlocks extra fonts and features if you want them.'
  },
  {
    q: 'Can I edit everything?',
    a: 'Yes. Colors, fonts, photos, text, and layouts are fully editable in Canva.'
  },
  { q: 'How many templates are included?', a: '200 total across posts, carousels, stories and ad creatives.' },
  { q: 'Can I use it for clients?', a: 'Yes. You may use the templates in work for clients, but you may not resell the template files.' }
];

const logos = [
  { name: 'Canva', src: '/logo.svg', width: 80 },
  { name: 'Instagram', src: '/logo.svg', width: 80 },
  { name: 'Realtor', src: '/logo.svg', width: 80 },
  { name: 'MLS', src: '/logo.svg', width: 80 }
];

const gallery = Array.from({ length: 12 }).map((_, i) => `/templates/${(i % 6) + 1}.svg`);

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grid bg-[length:22px_22px] [mask-image:radial-gradient(closest-side,black,transparent)] opacity-40" />
        <div className="mx-auto max-w-6xl px-6 relative">
          <div className="mb-6">
            <span className="badge">Easy to edit in Canva</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Real Estate Instagram Bundle
            <span className="block text-brand-400">200 Editable Canva Templates</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Stand out on Instagram with ready-to-post content. Launch listings, share market tips, and book more viewings ? in minutes.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href={SITE.purchaseLink} className="button-primary" target="_blank" rel="noreferrer">
              Get the Bundle
            </a>
            <a href="#preview" className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold text-white/80 ring-1 ring-white/15 hover:bg-white/5">
              Preview Templates
            </a>
          </div>
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 opacity-80">
            {logos.map((l) => (
              <div key={l.name} className="flex items-center gap-3">
                <Image src={l.src} alt={l.name} width={l.width} height={24} />
                <span className="text-sm text-white/70">{l.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div key={f.title} className="card p-6">
                <div className="text-2xl">{f.icon}</div>
                <h3 className="mt-3 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-slate-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREVIEW */}
      <section id="preview" className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl sm:text-3xl font-bold">Template Preview</h2>
            <Link className="text-brand-300 hover:text-brand-200" href={SITE.purchaseLink} target="_blank">Get all 200 ?</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {gallery.map((src, idx) => (
              <div key={idx} className="card overflow-hidden">
                <Image src={src} alt={`Template ${idx + 1}`} width={600} height={600} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl sm:text-3xl font-bold">How it works</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            <div className="card p-6">
              <div className="badge">Step 1</div>
              <h3 className="mt-3 font-semibold">Purchase & Get the Canva Link</h3>
              <p className="mt-2 text-slate-300">Instant access to the master template document.</p>
            </div>
            <div className="card p-6">
              <div className="badge">Step 2</div>
              <h3 className="mt-3 font-semibold">Edit in Canva</h3>
              <p className="mt-2 text-slate-300">Swap colors, fonts, photos, and text to match your brand.</p>
            </div>
            <div className="card p-6">
              <div className="badge">Step 3</div>
              <h3 className="mt-3 font-semibold">Export & Post</h3>
              <p className="mt-2 text-slate-300">Download optimized images and start posting consistently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl sm:text-3xl font-bold">Agents are closing more deals</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {['?Booked 3 viewings in a week.?', '?My feed looks cohesive and pro.?', '?Saved me hours every month.?'].map((t, i) => (
              <div key={i} className="card p-6">
                <p className="text-slate-200">{t}</p>
                <p className="mt-3 text-sm text-white/60">? Verified Customer</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING CTA */}
      <section className="section">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <div className="card p-8">
            <div className="badge mx-auto">Limited-time launch price</div>
            <h2 className="mt-3 text-3xl font-bold">Get all 200 Canva templates</h2>
            <p className="mt-2 text-slate-300">One-time purchase. Lifetime updates.</p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="text-4xl font-extrabold">$49</div>
              <div className="text-white/60 line-through">$99</div>
            </div>
            <a href={SITE.purchaseLink} target="_blank" rel="noreferrer" className="button-primary mt-8">Buy Now</a>
            <p className="mt-3 text-xs text-white/60">Secure checkout. Instant access.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-2xl sm:text-3xl font-bold">FAQ</h2>
          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            {faqs.map((f) => (
              <div key={f.q} className="card p-6">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-slate-300">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/60">
            Need help? Email <a className="underline hover:text-white" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="section border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/60">
          <p>? {new Date().getFullYear()} {SITE.name}</p>
          <div className="flex items-center gap-4">
            <a className="hover:text-white" href={SITE.purchaseLink} target="_blank">Buy</a>
            <a className="hover:text-white" href="#preview">Preview</a>
            <a className="hover:text-white" href={`mailto:${SITE.supportEmail}`}>Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
