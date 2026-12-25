export function OutputNameField({ value, onChange, placeholder, disabled }: { value: string; onChange: (value: string) => void; placeholder: string; disabled: boolean }) {
  return <label className="mt-4 block text-xs font-semibold text-[#687386]">Output filename (optional)
    <input value={value} onChange={(event) => onChange(event.target.value)} disabled={disabled} maxLength={150} placeholder={placeholder}
      className="mt-1 h-9 w-full rounded-lg border border-[#e1e4eb] bg-[#fbfcfe] px-3 text-xs font-normal text-[#485367]" />
    <span className="mt-1 block font-normal text-[#8a91a0]">Leave blank to use the suggested filename.</span>
  </label>;
}
