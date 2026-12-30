import { APPLE_PLATFORMS, APPLE_SLOTS, GOOGLE_PHONE_RULES, formatSize, type SizeSlot } from "~/config/store-sizes";

const googleRows = [
  {
    name: "Phone",
    sizes: `Each side ${GOOGLE_PHONE_RULES.minSide} to ${GOOGLE_PHONE_RULES.maxSide.toLocaleString("en-US")} px. The long side is a maximum of ${GOOGLE_PHONE_RULES.maxRatio} times the short side.`,
    note: "2 to 8 screenshots, maximum 8 MB each. For recommendations in the store: 4 or more (3 for games) at 1080 × 1920 or 1920 × 1080 px.",
  },
  { name: "Tablet and Chromebook", sizes: "Each side 1,080 to 7,680 px, 16:9 or 9:16.", note: "4 or more screenshots." },
  { name: "Foldable", sizes: "Each side 960 to 3,840 px. Start with a square (1:1) picture of the inner display.", note: "3 to 8 screenshots, maximum 8 MB each." },
  { name: "Wear OS", sizes: "1:1, minimum 384 × 384 px.", note: "Only the app interface, with no device frame." },
];

export function AppleSizeTable({ platforms = APPLE_PLATFORMS, compact = false }: { platforms?: readonly SizeSlot["platform"][]; compact?: boolean }) {
  return (
    <table className="tool-table">
      <thead>
        <tr>
          <th scope="col">Display</th>
          <th scope="col">Size in pixels</th>
          {compact ? null : <th scope="col" className="hidden sm:table-cell">Devices</th>}
        </tr>
      </thead>
      <tbody>
        {APPLE_SLOTS.filter((slot) => platforms.includes(slot.platform)).map((slot) => (
          <tr key={slot.id}>
            <th scope="row" className="text-[0.9375rem]! text-ink!">
              {slot.name}
              {slot.requirement ? <span className="mt-1 block text-xs font-normal text-ink/65">{slot.requirement}</span> : null}
            </th>
            <td className="tabular-nums">
              {slot.sizes.map((size) => <span key={formatSize(size)} className="block whitespace-nowrap">{formatSize(size)}</span>)}
            </td>
            {compact ? null : <td className="hidden sm:table-cell">{slot.devices}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function GoogleSizeTable() {
  return (
    <table className="tool-table">
      <thead>
        <tr>
          <th scope="col">Device</th>
          <th scope="col">Size rule</th>
        </tr>
      </thead>
      <tbody>
        {googleRows.map((row) => (
          <tr key={row.name}>
            <th scope="row" className="text-[0.9375rem]! text-ink!">{row.name}</th>
            <td>
              {row.sizes}
              <span className="mt-1 block text-sm text-ink/65">{row.note}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
