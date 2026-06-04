export default function OptionButton({ label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl border border-[#f1d0bc] bg-[#fff7f1] px-4 py-4 text-left text-base font-semibold text-[#763018] shadow-[0_8px_18px_rgba(199,121,87,0.14)] transition active:scale-[0.99]"
    >
      {label}
    </button>
  )
}
