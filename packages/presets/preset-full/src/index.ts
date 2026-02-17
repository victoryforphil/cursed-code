import { composeDefaultPreset } from "@cursedcode/preset-default";
import { composePreset } from "@cursedcode/runtime-compose";
import { toolsInteractiveShellPlugin } from "@cursedcode/tools-interactive-shell";

export function composeFullPreset() {
  const base = composeDefaultPreset();
  return composePreset([...base.plugins, toolsInteractiveShellPlugin()]);
}
