export default function PrimaryButton({ onClick, children, disabled = false, type = 'button' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className="w-full rounded-2xl bg-[#c95429] px-5 py-4 text-base font-bold text-white shadow-[0_10px_24px_rgba(201,84,41,0.34)] transition active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-[#d9a089] disabled:shadow-none"
    >
      {children}
    </button>
  )
}
