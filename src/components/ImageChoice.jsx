export default function ImageChoice({ emoji, title, caption, onClick, selected = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-5 text-left shadow-[0_8px_18px_rgba(199,121,87,0.14)] transition active:scale-[0.99] ${
        selected
          ? 'border-[#ce6036] bg-[#fff0e6]'
          : 'border-[#f1d0bc] bg-[#fff7f1]'
      }`}
    >
      <p className="text-4xl">{emoji}</p>
      <p className="mt-2 text-base font-bold text-[#763018]">{title}</p>
      {caption ? <p className="mt-1 text-sm text-[#895a46]">{caption}</p> : null}
    </button>
  )
}
