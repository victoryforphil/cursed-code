import { composePreset } from "@cursedcode/runtime-compose";
import { commandBuiltinPackPlugin } from "@cursedcode/command-builtin-pack";
import { commandLoaderPlugin } from "@cursedcode/command-loader";
import { mcpPackDefaultPlugin } from "@cursedcode/mcp-pack-default";
import { skillLoaderPlugin } from "@cursedcode/skill-loader-core";
import { skillMcpRuntimePlugin } from "@cursedcode/skill-mcp-runtime";
import { skillRuntimePlugin } from "@cursedcode/skill-runtime";
import { toolsAstPlugin } from "@cursedcode/tools-ast";
import { toolsSearchPlugin } from "@cursedcode/tools-search";
import { toolsSessionPlugin } from "@cursedcode/tools-session";

export function composeDefaultPreset() {
  return composePreset([
    skillLoaderPlugin(),
    skillRuntimePlugin(),
    skillMcpRuntimePlugin(),
    commandLoaderPlugin(),
    commandBuiltinPackPlugin(),
    mcpPackDefaultPlugin(),
    toolsSearchPlugin(),
    toolsAstPlugin(),
    toolsSessionPlugin(),
  ]);
}
