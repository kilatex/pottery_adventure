export default function TextInputField({ label, value, placeholder, onChange }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-semibold text-[#7a3f26]">{label}</span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-[#edc8b4] bg-[#fffdfb] px-4 py-3 text-base text-[#4f2f20] outline-none ring-[#ce6036] transition focus:ring-2"
      />
    </label>
  )
}
