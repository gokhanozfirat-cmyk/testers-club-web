import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Account Deletion – Testers Club',
  description:
    'Request deletion of your Testers Club account and related data from the app or by email.',
  alternates: {
    canonical: 'https://testers-club.com/delete-account',
  },
  openGraph: {
    title: 'Account Deletion – Testers Club',
    description:
      'Request deletion of your Testers Club account from the app or by email.',
    url: 'https://testers-club.com/delete-account',
    type: 'website',
  },
};

const steps = [
  'Open the Testers Club app',
  'Go to Profile → Security',
  'Tap “Delete Account”',
];

export default function DeleteAccountPage() {
  return (
    <main className="relative flex min-h-screen overflow-hidden px-5 py-8 sm:px-8">
      <div className="pointer-events-none absolute left-[-12rem] top-[-12rem] h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-14rem] right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-emerald-400/10 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col">
        <header className="flex items-center justify-between py-3">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/app-icon.png"
              alt="Testers Club"
              width={44}
              height={44}
              priority
              className="rounded-2xl shadow-lg"
            />
            <span className="text-lg font-black tracking-tight text-white">
              Testers Club
            </span>
          </a>
        </header>

        <section className="flex flex-1 items-center justify-center py-10 sm:py-16">
          <div className="glass-card soft-glow w-full max-w-3xl rounded-[32px] border border-blue-300/20 p-6 text-center sm:p-10 lg:p-12">
            <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-[26px] border border-blue-300/20 bg-blue-500/10 shadow-[0_0_50px_rgba(59,130,246,0.22)]">
              <Image
                src="/app-icon.png"
                alt="Testers Club"
                width={56}
                height={56}
                priority
                className="rounded-2xl"
              />
            </div>

            <p className="inline-flex rounded-full border border-blue-300/20 bg-blue-500/10 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-blue-200">
              Privacy Request
            </p>

            <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-black tracking-[-0.03em] text-white sm:text-5xl">
              Account Deletion – Testers Club
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              You can request deletion of your Testers Club account and related
              data at any time.
            </p>

            <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-500/15 text-sm font-black text-blue-200">
                    {index + 1}
                  </div>
                  <p className="text-sm font-bold text-slate-100 sm:text-base">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-2xl rounded-[24px] border border-emerald-300/15 bg-emerald-400/10 p-5">
              <p className="text-sm leading-7 text-slate-300 sm:text-base">
                If you cannot access the app, send an email deletion request to:
              </p>
              <a
                href="mailto:androidtestersclub@gmail.com?subject=Account%20Deletion%20Request"
                className="mt-3 inline-flex break-all text-base font-black text-emerald-200 transition hover:text-emerald-100"
              >
                androidtestersclub@gmail.com
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-400">
              We will process deletion requests as soon as possible.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="/"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-500 px-6 py-4 text-sm font-black text-white shadow-[0_18px_60px_rgba(59,130,246,0.28)] transition hover:-translate-y-0.5 hover:bg-blue-400"
              >
                Back to Testers Club
              </a>
              <a
                href="mailto:androidtestersclub@gmail.com?subject=Account%20Deletion%20Request"
                className="inline-flex items-center justify-center rounded-2xl border border-blue-300/25 bg-blue-500/10 px-6 py-4 text-sm font-black text-blue-100 transition hover:-translate-y-0.5 hover:bg-blue-500/20"
              >
                Email request
              </a>
            </div>
          </div>
        </section>

        <footer className="py-3 text-center text-sm font-semibold text-slate-500">
          © Testers Club
        </footer>
      </div>
    </main>
  );
}
