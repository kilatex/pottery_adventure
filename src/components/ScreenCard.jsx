export default function ScreenCard({ title, subtitle, children, footer }) {
  return (
    <section className="rounded-3xl border border-white/70 bg-white/85 p-5 shadow-[0_20px_50px_rgba(179,98,42,0.17)] backdrop-blur-sm sm:p-6">
      <header className="mb-5 text-center">
        <h1 className="font-title text-3xl leading-tight text-[#8a2f08] sm:text-4xl">{title}</h1>
        {subtitle ? (
          <p className="mt-3 text-sm leading-relaxed text-[#5f4a3d] sm:text-base">{subtitle}</p>
        ) : null}
      </header>

      <div className="space-y-3">{children}</div>

      {footer ? <div className="mt-5">{footer}</div> : null}
    </section>
  )
}
