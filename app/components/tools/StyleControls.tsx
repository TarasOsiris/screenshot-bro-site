// The fonts of FONTS that the site itself does not use.
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/nunito/wght.css";

import { Choice, ColorField, Field, Message } from "~/components/tools/ui";
import { DECORS, FONTS, PRESETS, textContrast, type FontId, type Style } from "~/lib/tools/design";

export function StyleControls({ style, onChange }: { style: Style; onChange: (style: Style) => void }) {
  const set = (patch: Partial<Style>) => onChange({ ...style, ...patch });
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-1.5 text-sm font-medium text-ink/80">Style</p>
        <div className="grid grid-cols-4 gap-2">
          {PRESETS.map((preset) => {
            const active = JSON.stringify(preset.style) === JSON.stringify(style);
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(preset.style)}
                className={`overflow-hidden rounded-xl border text-xs font-medium transition-colors ${
                  active ? "border-accent text-accent-light ring-1 ring-accent" : "border-ink/12 text-ink/70 hover:border-ink/30"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-11 items-center justify-center text-lg"
                  style={{
                    background: `linear-gradient(135deg, ${preset.style.from}, ${preset.style.to})`,
                    color: preset.style.text,
                    fontFamily: `"${FONTS.find((font) => font.id === preset.style.font)!.family}", sans-serif`,
                    fontWeight: 700,
                  }}
                >
                  Aa
                </span>
                <span className="block py-1.5">{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <ColorField label="Background, start" value={style.from} onChange={(from) => set({ from })} />
        <ColorField label="Background, end" value={style.to} onChange={(to) => set({ to })} />
        <ColorField label="Text" value={style.text} onChange={(text) => set({ text })} />
        <ColorField label="Shapes" value={style.shape} onChange={(shape) => set({ shape })} />
      </div>
      {textContrast(style) < 3 ? (
        <Message tone="info">The text and the background are almost the same tone. Choose a darker or a lighter text color.</Message>
      ) : null}
      <Choice label="Shapes in the background" options={DECORS} value={style.decor} onChange={(decor) => set({ decor })} />
      <Field label="Font">
        {(id) => (
          <select id={id} className="tool-input" value={style.font} onChange={(event) => set({ font: event.target.value as FontId })}>
            {FONTS.map((font) => <option key={font.id} value={font.id}>{font.label}</option>)}
          </select>
        )}
      </Field>
    </div>
  );
}
