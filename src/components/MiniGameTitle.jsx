export default function MiniGameTitle({ kicker, title, subtitle }) {
  return (
    <header className="mb-4 text-center">
      {kicker ? (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b06034]">{kicker}</p>
      ) : null}
      <h2 className="mt-2 text-2xl font-bold leading-tight text-[#7a2f15]">{title}</h2>
      {subtitle ? <p className="mt-2 text-sm text-[#8c624b]">{subtitle}</p> : null}
    </header>
  )
}
