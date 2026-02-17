export type PluginType =
  | "core"
  | "runtime"
  | "agent"
  | "tool"
  | "hook"
  | "skill"
  | "command"
  | "compat"
  | "preset"
  | "feature";

export type HookEvent =
  | "tool.execute.before"
  | "tool.execute.after"
  | "chat.message"
  | "messages.transform";

export type HookSlot =
  | "pre"
  | "default"
  | "post"
  | "final";

export type ConfigFragment = {
  source: string;
  precedence: number;
  value: Record<string, unknown>;
};

export type AgentManifest = {
  id: string;
  name: string;
  description: string;
  category?: string;
  model?: string;
  systemPrompt?: string;
  requiredTools?: string[];
  requiredSkills?: string[];
};

export type ToolManifest = {
  id: string;
  description: string;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
};

export type HookManifest = {
  id: string;
  event: HookEvent;
  slot: HookSlot;
  weight: number;
  mergeable?: boolean;
};

export type CursePlugin = {
  name: string;
  type: PluginType;
  requires?: string[];
  optional?: string[];
  conflicts?: string[];
  config?: ConfigFragment[];
  agents?: AgentManifest[];
  tools?: ToolManifest[];
  hooks?: HookManifest[];
};

export type ComposeOptions = {
  allowUnprefixedAliases?: boolean;
};

export type ComposedRuntime = {
  plugins: CursePlugin[];
  config: Record<string, unknown>;
  agents: AgentManifest[];
  tools: ToolManifest[];
  hooks: HookManifest[];
};

export type ModelCategoryConfig = {
  defaultProvider?: string;
  providers?: Record<
    string,
    {
      defaultModel?: string;
      categories?: Record<string, string>;
    }
  >;
  categories?: Record<
    string,
    {
      model?: string;
      provider?: string;
    }
  >;
  agents?: Record<
    string,
    {
      model?: string;
      category?: string;
      provider?: string;
    }
  >;
};

export type ResolveModelCategoryInput = {
  agent: AgentManifest;
  config: ModelCategoryConfig;
  request?: {
    model?: string;
    category?: string;
    provider?: string;
  };
};

export type ResolvedModelCategory = {
  provider: string;
  category?: string;
  model: string;
};

const SLOT_WEIGHT: Record<HookSlot, number> = {
  pre: 10,
  default: 20,
  post: 30,
  final: 40,
};

export function validateIdPrefixes(plugins: CursePlugin[], allowUnprefixedAliases: boolean): void {
  for (const plugin of plugins) {
    for (const agent of plugin.agents ?? []) {
      if (!agent.id.startsWith("cursed-")) {
        throw new Error(`Core // IDs // Agent ID must use cursed- prefix (agent=${agent.id})`);
      }
    }

    for (const tool of plugin.tools ?? []) {
      const hasPrefix = tool.id.startsWith("cursed_");
      if (!hasPrefix && !allowUnprefixedAliases) {
        throw new Error(`Core // IDs // Tool ID must use cursed_ prefix (tool=${tool.id})`);
      }
    }
  }
}

export function sortHooks(hooks: HookManifest[]): HookManifest[] {
  return [...hooks].sort((left, right) => {
    if (left.event !== right.event) {
      return left.event.localeCompare(right.event);
    }
    const leftSlot = SLOT_WEIGHT[left.slot];
    const rightSlot = SLOT_WEIGHT[right.slot];
    if (leftSlot !== rightSlot) {
      return leftSlot - rightSlot;
    }
    if (left.weight !== right.weight) {
      return left.weight - right.weight;
    }
    return left.id.localeCompare(right.id);
  });
}

export function mergeConfigFragments(fragments: ConfigFragment[]): Record<string, unknown> {
  const sorted = [...fragments].sort((left, right) => {
    if (left.precedence !== right.precedence) {
      return left.precedence - right.precedence;
    }
    return left.source.localeCompare(right.source);
  });

  const merged: Record<string, unknown> = {};
  for (const fragment of sorted) {
    Object.assign(merged, fragment.value);
  }
  return merged;
}

function validateRequires(plugins: CursePlugin[]): void {
  const names = new Set(plugins.map((plugin) => plugin.name));
  for (const plugin of plugins) {
    for (const dependency of plugin.requires ?? []) {
      if (!names.has(dependency)) {
        throw new Error(`Core // Compose // Missing required plugin (plugin=${plugin.name},requires=${dependency})`);
      }
    }
  }
}

function validateConflicts(plugins: CursePlugin[]): void {
  const names = new Set(plugins.map((plugin) => plugin.name));
  for (const plugin of plugins) {
    for (const conflict of plugin.conflicts ?? []) {
      if (names.has(conflict)) {
        throw new Error(`Core // Compose // Plugin conflict (plugin=${plugin.name},conflicts=${conflict})`);
      }
    }
  }
}

function validateToolAndAgentCollisions(plugins: CursePlugin[]): void {
  const toolIds = new Map<string, string>();
  const agentIds = new Map<string, string>();

  for (const plugin of plugins) {
    for (const tool of plugin.tools ?? []) {
      const owner = toolIds.get(tool.id);
      if (owner) {
        throw new Error(`Core // Compose // Duplicate tool ID (id=${tool.id},left=${owner},right=${plugin.name})`);
      }
      toolIds.set(tool.id, plugin.name);
    }

    for (const agent of plugin.agents ?? []) {
      const owner = agentIds.get(agent.id);
      if (owner) {
        throw new Error(`Core // Compose // Duplicate agent ID (id=${agent.id},left=${owner},right=${plugin.name})`);
      }
      agentIds.set(agent.id, plugin.name);
    }
  }
}

function validateHookCollisions(hooks: HookManifest[]): void {
  const seen = new Set<string>();
  for (const hook of hooks) {
    const key = `${hook.event}::${hook.slot}::${hook.weight}`;
    if (!hook.mergeable && seen.has(key)) {
      throw new Error(`Core // Compose // Hook slot collision (event=${hook.event},slot=${hook.slot},weight=${hook.weight})`);
    }
    seen.add(key);
  }
}

export function composePlugins(plugins: CursePlugin[], options: ComposeOptions = {}): ComposedRuntime {
  const allowUnprefixedAliases = options.allowUnprefixedAliases ?? false;
  validateRequires(plugins);
  validateConflicts(plugins);
  validateIdPrefixes(plugins, allowUnprefixedAliases);
  validateToolAndAgentCollisions(plugins);

  const configFragments = plugins.flatMap((plugin) => plugin.config ?? []);
  const hooks = sortHooks(plugins.flatMap((plugin) => plugin.hooks ?? []));
  validateHookCollisions(hooks);

  return {
    plugins: [...plugins],
    config: mergeConfigFragments(configFragments),
    agents: plugins.flatMap((plugin) => plugin.agents ?? []),
    tools: plugins.flatMap((plugin) => plugin.tools ?? []),
    hooks,
  };
}

export function resolveModelCategory(input: ResolveModelCategoryInput): ResolvedModelCategory {
  const { agent, config, request } = input;
  const agentOverride = config.agents?.[agent.id];

  const category =
    request?.category ??
    agentOverride?.category ??
    agent.category;

  const providerFromCategory = category ? config.categories?.[category]?.provider : undefined;
  const provider =
    request?.provider ??
    agentOverride?.provider ??
    providerFromCategory ??
    config.defaultProvider ??
    "default";

  const providerConfig = config.providers?.[provider];
  const modelFromProviderCategory = category
    ? providerConfig?.categories?.[category]
    : undefined;
  const modelFromCategory = category
    ? config.categories?.[category]?.model
    : undefined;

  const model =
    request?.model ??
    agentOverride?.model ??
    modelFromProviderCategory ??
    modelFromCategory ??
    agent.model ??
    providerConfig?.defaultModel ??
    "unknown-model";

  return {
    provider,
    category,
    model,
  };
}

export function createPlugin(plugin: CursePlugin): CursePlugin {
  return plugin;
}
