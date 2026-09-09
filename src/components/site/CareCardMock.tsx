import {
  BadgeCheck,
  Droplets,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react'

/**
 * A posted task as the family sees it once a local helper has accepted.
 * Static by design — this is the hero illustration, not a live view.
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
            ACCEPTED · IN PROGRESS
          </span>
          <span className="text-xs font-semibold text-ink-muted">
            Today · 10:42
          </span>
        </div>

        <div className="mt-5 rounded-2xl bg-cream p-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-marigold-500">
            <Droplets size={13} /> Plumbing · Jayanagar, Bengaluru
          </div>
          <p className="mt-2 font-display text-[1.15rem] leading-snug text-ink">
            Kitchen tap leaking since Sunday — Amma cannot turn it off
          </p>
          <p className="mt-2 text-[.86rem] leading-relaxed text-ink-soft">
            Please look at the bathroom flush too while you are there. Budget is
            for your time; parts on the bill.
          </p>
          <div className="mt-3.5 flex items-center justify-between border-t border-sand pt-3">
            <span className="text-[.75rem] font-semibold uppercase tracking-wider text-ink-muted">
              Budget posted
            </span>
            <span className="font-display text-[1.3rem] font-600 text-teal-700">
              ₹600
            </span>
          </div>
        </div>

        <p className="mt-5 text-[.7rem] font-bold uppercase tracking-[.14em] text-ink-muted">
          Accepted by
        </p>

        <div className="mt-2.5 flex items-start gap-3.5">
          <div className="relative shrink-0">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-700 font-display text-xl font-600 text-cream">
              MK
            </span>
            <BadgeCheck
              size={20}
              className="absolute -bottom-1.5 -right-1.5 rounded-full bg-white text-teal-500"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.15rem] font-600 text-ink">
              Manjunath K.
            </p>
            <p className="text-sm text-ink-muted">
              Plumber · works in Jayanagar &amp; JP Nagar
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
              <span className="inline-flex items-center gap-1 text-marigold-500">
                <Star size={13} fill="currentColor" /> 4.8
              </span>
              <span className="text-ink-muted">63 tasks done</span>
              <span className="inline-flex items-center gap-1 text-teal-600">
                <BadgeCheck size={13} /> ID verified
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          {[
            [MapPin, 'Track status'],
            [MessageCircle, 'Message'],
          ].map(([Icon, label]) => {
            const Component = Icon as typeof MapPin
            return (
              <div
                key={label as string}
                className="flex items-center justify-center gap-2 rounded-xl border border-sand py-3 text-[.78rem] font-semibold text-ink-soft"
              >
                <Component size={16} className="text-teal-600" />
                {label as string}
              </div>
            )
          })}
        </div>
      </div>

      {/* floating notification chip */}
      <div className="absolute -bottom-28 left-0 hidden w-64 rounded-2xl border border-sand bg-white p-3.5 shadow-[0_24px_50px_-24px_rgba(14,27,26,.45)] sm:block xl:-left-10">
        <p className="text-[.7rem] font-bold uppercase tracking-wider text-teal-600">
          Sent to your phone
        </p>
        <p className="mt-1 text-[.84rem] leading-snug text-ink-soft">
          Manjunath accepted your task. Washer replaced, ₹40 for parts — bill
          photographed.
        </p>
      </div>
    </div>
  )
}
