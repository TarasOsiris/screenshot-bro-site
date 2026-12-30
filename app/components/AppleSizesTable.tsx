import { APPLE_SLOTS, formatSize, type SizeSlot } from "~/config/store-sizes";

// The display from which Apple takes a scaled screenshot if the set for this
// display is missing. Source: APPLE_SIZES_URL.
const FALLBACK: Record<string, string> = {
  "iphone-69": "6.5-inch",
  "iphone-65": "6.9-inch",
  "iphone-63": "6.5-inch",
  "iphone-61": "6.3-inch",
  "iphone-55": "6.1-inch",
  "iphone-47": "5.5-inch",
  "iphone-40": "4.7-inch",
  "iphone-35": "4-inch",
  "ipad-11": "13-inch",
  "ipad-105": "12.9-inch",
  "ipad-97": "10.5-inch",
};

// The full size list of one platform for a blog post. The numbers come from
// store-sizes.ts, so a post cannot keep an old size.
export function AppleSizesTable({ platform }: { platform: SizeSlot["platform"] }) {
  const slots = APPLE_SLOTS.filter((slot) => slot.platform === platform);
  const scales = slots.some((slot) => FALLBACK[slot.id]);
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Display</th>
          <th scope="col">Pixels</th>
          <th scope="col">Devices</th>
          {scales ? <th scope="col">If you leave it empty</th> : null}
        </tr>
      </thead>
      <tbody>
        {slots.map((slot) => (
          <tr key={slot.id}>
            <td>{slot.name.replace(`${platform} `, "")}</td>
            <td>
              {slot.sizes.map((size) => (
                <span key={formatSize(size)} className="block py-0.5 whitespace-nowrap">{formatSize(size)}</span>
              ))}
            </td>
            <td>{slot.devices}</td>
            {scales ? <td>{FALLBACK[slot.id] ? `Apple scales your ${FALLBACK[slot.id]} set` : slot.id === "ipad-13" ? "You cannot submit an iPad app" : "No set for this display"}</td> : null}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
