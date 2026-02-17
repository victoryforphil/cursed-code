import { createPlugin, type CursePlugin } from "@cursedcode/core";
import { composePreset } from "@cursedcode/runtime-compose";

export function minimalPresetPlugins(): CursePlugin[] {
  return [
    createPlugin({
      name: "preset-minimal-core",
      type: "preset",
      config: [{ source: "preset-minimal", precedence: 10, value: { preset: "minimal" } }],
    }),
  ];
}

export function composeMinimalPreset() {
  return composePreset(minimalPresetPlugins());
}
