import { describe, expect, it } from "bun:test";
import { composePreset } from "@cursedcode/runtime-compose";
import { agentAtlasPlugin } from "@cursedcode/agent-atlas";
import { agentExplorePlugin } from "@cursedcode/agent-explore";
import { agentHephaestusPlugin } from "@cursedcode/agent-hephaestus";
import { agentLibrarianPlugin } from "@cursedcode/agent-librarian";
import { agentMetisPlugin } from "@cursedcode/agent-metis";
import { agentMomusPlugin } from "@cursedcode/agent-momus";
import { agentMultimodalLookerPlugin } from "@cursedcode/agent-multimodal-looker";
import { agentOraclePlugin } from "@cursedcode/agent-oracle";
import { agentPrometheusPlugin } from "@cursedcode/agent-prometheus";
import { agentSisyphusPlugin } from "@cursedcode/agent-sisyphus";

describe("agents-all", () => {
  it("registers all stage-4 agent packages", () => {
    const runtime = composePreset([
      agentSisyphusPlugin(),
      agentPrometheusPlugin(),
      agentAtlasPlugin(),
      agentHephaestusPlugin(),
      agentOraclePlugin(),
      agentLibrarianPlugin(),
      agentExplorePlugin(),
      agentMultimodalLookerPlugin(),
      agentMetisPlugin(),
      agentMomusPlugin(),
    ]);

    expect(runtime.agents).toHaveLength(10);
    expect(runtime.agents.every((agent) => agent.id.startsWith("cursed-"))).toBeTrue();
  });
});
