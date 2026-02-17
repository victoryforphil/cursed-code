import { createPlugin, type CursePlugin } from "@cursedcode/core";

export type TransformMessage = {
  text: string;
  metadata: Record<string, unknown>;
};

type TransformStep = {
  id: string;
  run: (message: TransformMessage) => TransformMessage;
};

export function defaultTransformSteps(): TransformStep[] {
  return [
    {
      id: "hooks-transform-context-inject",
      run: (message) => ({
        ...message,
        text: `[ctx] ${message.text}`,
        metadata: { ...message.metadata, contextInjected: true },
      }),
    },
    {
      id: "hooks-transform-validator",
      run: (message) => ({
        ...message,
        metadata: {
          ...message.metadata,
          validated: message.text.trim().length > 0,
        },
      }),
    },
  ];
}

export function applyTransformPipeline(message: TransformMessage, steps: TransformStep[]): TransformMessage {
  return steps.reduce((current, step) => step.run(current), message);
}

export function hooksTransformPlugin(): CursePlugin {
  return createPlugin({
    name: "hooks-transform",
    type: "hook",
    hooks: [
      {
        id: "hooks-transform-context-inject",
        event: "messages.transform",
        slot: "default",
        weight: 10,
      },
      {
        id: "hooks-transform-validator",
        event: "messages.transform",
        slot: "post",
        weight: 20,
      },
    ],
  });
}
