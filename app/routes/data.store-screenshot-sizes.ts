import { APPLE_SIZES_URL, APPLE_SLOTS, GOOGLE_ASSETS_URL, GOOGLE_PHONE_RULES, GOOGLE_TABLET_RULES, LISTING_ASSETS, SIZES_VERIFIED, acceptedSizes } from "~/config/store-sizes";

// The size table as JSON, for scripts and build tools.
export function loader() {
  return Response.json(
    {
      verified: SIZES_VERIFIED,
      sources: { apple: APPLE_SIZES_URL, google: GOOGLE_ASSETS_URL },
      apple: APPLE_SLOTS.map((slot) => ({
        id: slot.id,
        platform: slot.platform,
        name: slot.name,
        devices: slot.devices,
        requirement: slot.requirement ?? null,
        sizes: acceptedSizes(slot).map(([width, height]) => ({ width, height })),
      })),
      googlePlay: { phone: GOOGLE_PHONE_RULES, tablet: GOOGLE_TABLET_RULES },
      listingAssets: LISTING_ASSETS.map(({ id, store, name, size, format }) => ({ id, store, name, width: size[0], height: size[1], format })),
    },
    { headers: { "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" } },
  );
}
