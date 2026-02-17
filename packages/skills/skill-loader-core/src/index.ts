import { createPlugin, type CursePlugin } from "@cursedcode/core";

export function skillLoaderPlugin(): CursePlugin {
  return createPlugin({
    name: "skill-loader-core",
    type: "skill",
    config: [
      {
        source: "skill-loader-core",
        precedence: 30,
        value: { skillSources: ["project", "user", "builtin"] },
      },
    ],
  });
}
