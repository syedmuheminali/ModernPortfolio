/**
 * Animated live-availability indicator dot with an expanding radar ping
 * and a rhythmic inner blink so active status badges stand out clearly.
 */
export function StatusDot({
  tone = 'emerald',
  size = 'sm',
}: {
  tone?: 'emerald' | 'bright'
  size?: 'xs' | 'sm'
}) {
  const outerSize = size === 'xs' ? 'size-2' : 'size-2.5'
  const innerSize = size === 'xs' ? 'size-1.5' : 'size-2'
  const colorClass = tone === 'bright' ? 'bg-emerald-400' : 'bg-emerald-500'
  const glowClass =
    tone === 'bright'
      ? 'shadow-[0_0_8px_rgba(52,211,153,0.9)]'
      : 'shadow-[0_0_8px_rgba(16,185,129,0.75)]'

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex ${outerSize} shrink-0 items-center justify-center`}
    >
      <span
        className={`absolute inset-0 rounded-full ${colorClass} animate-[status-ping_1.6s_cubic-bezier(0,0,0.2,1)_infinite]`}
      />
      <span
        className={`relative inline-flex ${innerSize} rounded-full ${colorClass} ${glowClass} animate-[status-blink_1.6s_ease-in-out_infinite]`}
      />
    </span>
  )
}
