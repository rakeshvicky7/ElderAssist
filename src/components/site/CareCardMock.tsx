import {
  BadgeCheck,
  Camera,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react'

/**
 * A representation of a live visit as the family sees it. Static by
 * design — this is the hero illustration, not a live data view.
 */
export default function CareCardMock() {
  return (
    <div className="relative">
      {/* soft brand glow behind the card */}
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-marigold-200/45 via-teal-100/50 to-transparent blur-2xl"
      />

      <div className="relative rounded-[26px] border border-sand bg-white p-5 shadow-[0_40px_80px_-40px_rgba(14,27,26,.5)] sm:p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
            </span>
            VISIT IN PROGRESS
          </span>
          <span className="text-xs font-semibold text-ink-muted">
            Today · 10:42
          </span>
        </div>

        <div className="mt-5 flex items-start gap-3.5">
          <div className="relative shrink-0">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-700 font-display text-xl font-600 text-cream">
              SK
            </span>
            <BadgeCheck
              size={20}
              className="absolute -bottom-1.5 -right-1.5 rounded-full bg-white text-teal-500"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.15rem] font-600 text-ink">
              Sunitha K.
            </p>
            <p className="text-sm text-ink-muted">
              Care Partner · 3 years · Jayanagar
            </p>
            <div className="mt-1.5 flex items-center gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-marigold-500">
                <Star size={13} fill="currentColor" /> 4.9
              </span>
              <span className="text-ink-muted">412 visits</span>
              <span className="inline-flex items-center gap-1 text-teal-600">
                <BadgeCheck size={13} /> Police verified
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-2xl bg-cream p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
            Hospital escort · Manipal, Old Airport Road
          </p>
          <p className="mt-2 font-display text-[1.05rem] leading-snug text-ink">
            Cardiology follow-up with Mr. Ramesh Iyer
          </p>

          <ol className="mt-4 space-y-3">
            {[
              ['10:05', 'Picked up from home', true],
              ['10:31', 'Checked in at reception', true],
              ['10:42', 'With the doctor', 'now'],
              ['—', 'Prescription photographed & uploaded', false],
              ['—', 'Dropped home, note written', false],
            ].map(([time, label, state]) => (
              <li key={label as string} className="flex items-start gap-3">
                <span
                  className={
                    state === true
                      ? 'mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-teal-500'
                      : state === 'now'
                        ? 'mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-marigold-400 ring-4 ring-marigold-100'
                        : 'mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-sand bg-white'
                  }
                />
                <span className="flex-1 text-sm leading-snug">
                  <span
                    className={
                      state === false
                        ? 'text-ink-muted'
                        : 'font-medium text-ink'
                    }
                  >
                    {label as string}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-ink-muted">
                  {time as string}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            [MapPin, 'Track live'],
            [MessageCircle, 'Message'],
            [Camera, 'Evidence'],
          ].map(([Icon, label]) => {
            const Component = Icon as typeof MapPin
            return (
              <div
                key={label as string}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-sand py-3 text-[.72rem] font-semibold text-ink-soft"
              >
                <Component size={17} className="text-teal-600" />
                {label as string}
              </div>
            )
          })}
        </div>
      </div>

      {/* floating notification chip */}
      <div className="absolute -bottom-16 left-0 hidden w-64 xl:-left-10 rounded-2xl border border-sand bg-white p-3.5 shadow-[0_24px_50px_-24px_rgba(14,27,26,.45)] sm:block">
        <p className="text-[.7rem] font-bold uppercase tracking-wider text-teal-600">
          Sent to your phone
        </p>
        <p className="mt-1 text-[.84rem] leading-snug text-ink-soft">
          BP 128/82. Doctor advised no change in medication. Next review in
          6 weeks.
        </p>
      </div>
    </div>
  )
}
