import { composePlugins, type ComposeOptions, type ComposedRuntime, type CursePlugin } from "@cursedcode/core";

export type ComposeInput = {
  plugins: CursePlugin[];
  options?: ComposeOptions;
};

export function composeRuntime(input: ComposeInput): ComposedRuntime {
  return composePlugins(input.plugins, input.options);
}

export function composePreset(
  plugins: CursePlugin[],
  options: ComposeOptions = {},
): ComposedRuntime {
  return composeRuntime({ plugins, options });
}
