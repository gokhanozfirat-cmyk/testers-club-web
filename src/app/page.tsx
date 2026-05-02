import Image from 'next/image';

import { PhoneMockup } from '../components/PhoneMockup';
import { QRCodeCard } from '../components/QRCodeCard';
import { VideoCard } from '../components/VideoCard';

const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.testersclub.app';

const videos = [
  {
    title: 'Add test groups',
    videoId: 'Jlhfu5Wa_3g',
  },
  {
    title: 'Make paid apps free for testers',
    videoId: 'NICS-snQXPQ',
  },
  {
    title: 'How Testers Club works',
    videoId: 'YcDa-psqin0',
  },
];

const steps = [
  {
    title: 'Test Apps',
    text: 'Try other developers’ apps and earn points.',
  },
  {
    title: 'Earn Points',
    text: 'Get rewarded for every test you complete.',
  },
  {
    title: 'Grow Your App',
    text: 'Use points to get real users for your app.',
  },
];

const values = [
  'Real users (no bots)',
  'Fast growth',
  'Fair system',
  'No fake installs',
  'Community-driven',
  'Simple workflow',
];

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.24em] text-blue-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">{title}</h2>
    </div>
  );
}

function ExternalPlayLink({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={playStoreUrl} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/app-icon.png"
            alt="Testers Club"
            width={44}
            height={44}
            priority
            className="h-11 w-11 rounded-2xl shadow-lg"
          />
          <span className="text-lg font-black tracking-tight text-white">Testers Club</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-300 sm:flex">
          <a href="#videos" className="transition hover:text-white">
            Videos
          </a>
          <a href="#how" className="transition hover:text-white">
            How it works
          </a>
          <a href="#preview" className="transition hover:text-white">
            Preview
          </a>
        </nav>
      </header>

      <section id="top" className="relative mx-auto grid min-h-[calc(100vh-84px)] w-full max-w-7xl items-center gap-12 px-5 pb-20 pt-10 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:pt-4">
        <div className="fade-slide max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(34,197,94,0.8)]" />
            Available on Android
          </div>
          <h1 className="max-w-3xl text-5xl font-black tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            Get Real Users for Your App
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Test apps, earn points, and grow faster with real users.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <ExternalPlayLink className="inline-flex items-center justify-center rounded-2xl bg-blue-500 px-6 py-4 text-base font-black text-white shadow-[0_18px_60px_rgba(59,130,246,0.35)] transition hover:-translate-y-0.5 hover:bg-blue-400">
              Scan to download
            </ExternalPlayLink>
            <p className="text-sm font-semibold text-slate-400">Available on Android</p>
          </div>
        </div>

        <div className="fade-slide-delay relative mx-auto grid w-full max-w-2xl grid-cols-1 items-center justify-items-center gap-8 sm:grid-cols-[0.68fr_1fr] sm:gap-12 lg:gap-14">
          <div className="z-10 sm:justify-self-end">
            <QRCodeCard url={playStoreUrl} />
            <p className="mt-4 text-center text-sm font-semibold text-slate-300">Google Play</p>
          </div>
          <div className="relative sm:justify-self-start">
            <div className="absolute inset-10 rounded-full bg-blue-500/20 blur-3xl" />
            <PhoneMockup />
          </div>
        </div>
      </section>

      <section id="videos" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeader eyebrow="Guides" title="How It Works" />
        <div className="grid gap-5 lg:grid-cols-3">
          {videos.map((video) => (
            <VideoCard key={video.videoId} {...video} />
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeader eyebrow="Workflow" title="Simple, fair, and fast" />
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <article key={step.title} className="glass-card rounded-[24px] p-6">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-lg font-black text-blue-300">
                {index + 1}
              </div>
              <h3 className="text-xl font-black text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <div className="glass-card rounded-[32px] p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-emerald-300">Value</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">Why Testers Club?</h2>
              <p className="mt-5 leading-8 text-slate-300">
                A cleaner way for developers to exchange useful tests, grow with real people, and keep the system fair.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm font-bold text-slate-100">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="preview" className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <SectionHeader eyebrow="App preview" title="Built for repeated testing" />
        <div className="grid gap-8 lg:grid-cols-3 lg:items-start">
          <PhoneMockup variant="home" />
          <PhoneMockup variant="test" />
          <PhoneMockup variant="packages" />
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8">
        <div className="glass-card soft-glow rounded-[32px] p-7 text-center sm:p-12">
          <div className="mx-auto mb-8 flex justify-center">
            <QRCodeCard url={playStoreUrl} compact />
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-5xl">Start Growing Your App Today</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Scan the QR code and join Testers Club
          </p>
          <ExternalPlayLink className="mt-8 inline-flex items-center justify-center rounded-2xl border border-blue-300/30 bg-blue-500/15 px-6 py-4 text-sm font-black text-blue-100 transition hover:bg-blue-500/25">
            Open Google Play
          </ExternalPlayLink>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-7xl px-5 pb-10 pt-6 text-center text-sm text-slate-500 sm:px-8">
        Testers Club © 2026
      </footer>
    </main>
  );
}
