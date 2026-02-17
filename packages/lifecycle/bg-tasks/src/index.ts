import { createPlugin, type CursePlugin } from "@cursedcode/core";

type BackgroundTaskState = "running" | "completed" | "cancelled";

export type BackgroundTaskRecord = {
  id: string;
  state: BackgroundTaskState;
  createdAt: number;
  updatedAt: number;
};

export class BackgroundTaskManager {
  private readonly tasks = new Map<string, BackgroundTaskRecord>();
  private readonly events: string[] = [];

  launch(id: string, now: number): BackgroundTaskRecord {
    const task: BackgroundTaskRecord = {
      id,
      state: "running",
      createdAt: now,
      updatedAt: now,
    };
    this.tasks.set(id, task);
    this.events.push(`launch:${id}`);
    return task;
  }

  complete(id: string, now: number): BackgroundTaskRecord {
    const task = this.mustGet(id);
    task.state = "completed";
    task.updatedAt = now;
    this.events.push(`complete:${id}`);
    return task;
  }

  cancel(id: string, now: number): BackgroundTaskRecord {
    const task = this.mustGet(id);
    task.state = "cancelled";
    task.updatedAt = now;
    this.events.push(`cancel:${id}`);
    return task;
  }

  cleanupStale(now: number, ttlMs: number): string[] {
    const removed: string[] = [];
    for (const [id, task] of this.tasks.entries()) {
      if (now - task.updatedAt < ttlMs) {
        continue;
      }
      this.tasks.delete(id);
      this.events.push(`cleanup:${id}`);
      removed.push(id);
    }
    return removed;
  }

  eventLog(): string[] {
    return [...this.events];
  }

  get(id: string): BackgroundTaskRecord | undefined {
    return this.tasks.get(id);
  }

  private mustGet(id: string): BackgroundTaskRecord {
    const task = this.tasks.get(id);
    if (!task) {
      throw new Error(`Background // Task // Missing task (id=${id})`);
    }
    return task;
  }
}

export function bgTasksPlugin(): CursePlugin {
  return createPlugin({
    name: "bg-tasks",
    type: "feature",
    tools: [
      { id: "cursed_background_output", description: "Read background output.", execute: () => ({}) },
      { id: "cursed_background_cancel", description: "Cancel background task.", execute: () => ({}) },
    ],
  });
}
