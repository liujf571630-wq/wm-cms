import type { BlockType } from "@wm/template-sdk/block-schema";

type TemplateSwitchPlanInput = {
  currentBlocks: BlockType[];
  nextBlocks: BlockType[];
};

export function createTemplateSwitchPlan(input: TemplateSwitchPlanInput) {
  const transferable = input.currentBlocks.filter((block) =>
    input.nextBlocks.includes(block)
  );
  const removedBlocks = input.currentBlocks.filter(
    (block) => !input.nextBlocks.includes(block)
  );
  const addedBlocks = input.nextBlocks.filter(
    (block) => !input.currentBlocks.includes(block)
  );
  const manualActions = [...removedBlocks, ...addedBlocks];

  return {
    transferable,
    manualActions
  };
}
