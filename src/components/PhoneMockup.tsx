import Image from 'next/image';

type PhoneMockupProps = {
  variant?: 'home' | 'test' | 'packages';
};

const screenData = {
  home: {
    title: 'Testers Club',
    subtitle: 'Active tests',
    accent: 'from-blue-500 to-emerald-400',
    items: ['Budget Tracker', 'Focus Timer', 'Launch Notes'],
  },
  test: {
    title: 'Test Flow',
    subtitle: 'Install, open, rate',
    accent: 'from-emerald-400 to-blue-500',
    items: ['Google Play opened', 'App installed', 'Points added'],
  },
  packages: {
    title: 'Packages',
    subtitle: 'Paid-test credits',
    accent: 'from-sky-400 to-blue-600',
    items: ['1 app package', '3 app package', '5 app package'],
  },
};

export function PhoneMockup({ variant = 'home' }: PhoneMockupProps) {
  const data = screenData[variant];

  return (
    <div className="relative mx-auto w-full max-w-[300px] rounded-[38px] border border-slate-600/50 bg-slate-950 p-3 shadow-2xl shadow-blue-950/40">
      <div className="absolute left-1/2 top-3 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-slate-950" />
      <div className="overflow-hidden rounded-[28px] border border-slate-700/70 bg-[#071225]">
        <div className={`h-36 bg-gradient-to-br ${data.accent} p-5`}>
          <div className="flex items-center gap-3">
            <Image
              src="/app-icon.png"
              alt="Testers Club app icon"
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl shadow-lg"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Android</p>
              <h3 className="text-xl font-black text-white">{data.title}</h3>
            </div>
          </div>
        </div>
        <div className="space-y-4 p-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <p className="text-xs font-medium text-slate-400">{data.subtitle}</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-blue-500/15 p-3">
                <p className="text-2xl font-black text-blue-300">30</p>
                <p className="text-[11px] text-slate-400">points</p>
              </div>
              <div className="rounded-xl bg-emerald-500/15 p-3">
                <p className="text-2xl font-black text-emerald-300">5</p>
                <p className="text-[11px] text-slate-400">credits</p>
              </div>
            </div>
          </div>
          {data.items.map((item, index) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-sm font-bold text-blue-300">
                {index + 1}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{item}</p>
                <p className="text-xs text-slate-500">Real user testing</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
