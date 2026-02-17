#!/usr/bin/env bun

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { findRepoRoot } from "./helpers/run_root.sh.ts";

const repoRoot = findRepoRoot(import.meta.dir);
const workspaceFile = join(repoRoot, ".moon", "workspace.yml");
const content = readFileSync(workspaceFile, "utf8");

const lines = content.split("\n");
const entries: Array<{ id: string; path: string }> = [];
let inProjects = false;
for (const line of lines) {
  if (line.trim() === "projects:") {
    inProjects = true;
    continue;
  }

  if (inProjects && line.trim().endsWith(":")) {
    inProjects = false;
  }

  if (!inProjects) {
    continue;
  }

  const match = line.match(/^\s{2}([a-z0-9_]+):\s+"([^"]+)"\s*$/i);
  if (!match) {
    continue;
  }
  entries.push({ id: match[1], path: match[2] });
}

if (entries.length === 0) {
  throw new Error("Workspace // Validate // No projects discovered in .moon/workspace.yml");
}

const errors: string[] = [];
for (const entry of entries) {
  const projectRoot = join(repoRoot, entry.path);
  if (!existsSync(join(projectRoot, "moon.yml"))) {
    errors.push(`missing moon.yml (${entry.id}:${entry.path})`);
  }
  if (!existsSync(join(projectRoot, "package.json"))) {
    errors.push(`missing package.json (${entry.id}:${entry.path})`);
  }
}

if (errors.length > 0) {
  throw new Error(`Workspace // Validate // Drift detected (errors=${errors.join(";")})`);
}

console.log(`Workspace // Validate // OK (projects=${entries.length})`);
