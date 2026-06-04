export default function MobileLayout({ children }) {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-[radial-gradient(circle_at_top,#ffe9c7_0%,#ffd8b4_32%,#ffeedb_58%,#fff8ee_100%)] px-4 py-6 text-slate-800 sm:px-6">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute -left-24 top-14 h-56 w-56 rounded-full bg-[#ffd3a3]/70 blur-3xl" />
        <div className="absolute -right-20 bottom-8 h-64 w-64 rounded-full bg-[#ffc0b0]/60 blur-3xl" />
      </div>
      <div className="relative mx-auto flex min-h-[calc(100dvh-3rem)] w-full max-w-md flex-col justify-center">
        {children}
      </div>
    </main>
  )
}
