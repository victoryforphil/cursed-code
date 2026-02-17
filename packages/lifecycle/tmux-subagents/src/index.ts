import { createPlugin, type CursePlugin } from "@cursedcode/core";

type TmuxSessionState = "running" | "closed";

export type TmuxSessionRecord = {
  id: string;
  state: TmuxSessionState;
  attached: boolean;
  updatedAt: number;
};

export class TmuxSessionManager {
  private readonly sessions = new Map<string, TmuxSessionRecord>();
  private readonly events: string[] = [];

  createSession(id: string, now: number): TmuxSessionRecord {
    const session: TmuxSessionRecord = {
      id,
      state: "running",
      attached: false,
      updatedAt: now,
    };
    this.sessions.set(id, session);
    this.events.push(`create:${id}`);
    return session;
  }

  attach(id: string, now: number): TmuxSessionRecord {
    const session = this.mustGet(id);
    session.attached = true;
    session.updatedAt = now;
    this.events.push(`attach:${id}`);
    return session;
  }

  detach(id: string, now: number): TmuxSessionRecord {
    const session = this.mustGet(id);
    session.attached = false;
    session.updatedAt = now;
    this.events.push(`detach:${id}`);
    return session;
  }

  closeSession(id: string, now: number): TmuxSessionRecord {
    const session = this.mustGet(id);
    session.state = "closed";
    session.attached = false;
    session.updatedAt = now;
    this.events.push(`close:${id}`);
    return session;
  }

  cleanupClosed(now: number, ttlMs: number): string[] {
    const removed: string[] = [];
    for (const [id, session] of this.sessions.entries()) {
      if (session.state !== "closed") {
        continue;
      }
      if (now - session.updatedAt < ttlMs) {
        continue;
      }
      this.sessions.delete(id);
      this.events.push(`cleanup:${id}`);
      removed.push(id);
    }
    return removed;
  }

  eventLog(): string[] {
    return [...this.events];
  }

  get(id: string): TmuxSessionRecord | undefined {
    return this.sessions.get(id);
  }

  private mustGet(id: string): TmuxSessionRecord {
    const session = this.sessions.get(id);
    if (!session) {
      throw new Error(`Tmux // Session // Missing session (id=${id})`);
    }
    return session;
  }
}

export function tmuxSubagentsPlugin(): CursePlugin {
  return createPlugin({
    name: "tmux-subagents",
    type: "feature",
    config: [
      { source: "tmux-subagents", precedence: 45, value: { tmuxIntegration: true } },
    ],
  });
}
