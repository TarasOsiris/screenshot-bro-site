import type { Tool } from "~/config/tools";

// A picture made from a real result of the tool. The name is next to it.
export const ToolPicture = ({ tool }: { tool: Tool }) => (
  <img
    src={`/tool-cards/${tool.slug}.webp`}
    alt=""
    width={720}
    height={405}
    loading="lazy"
    decoding="async"
    className="aspect-video w-full rounded-xl object-cover"
  />
);
