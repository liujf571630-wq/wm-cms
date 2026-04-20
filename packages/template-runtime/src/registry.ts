import { createElement, type ComponentType } from "react";

type RegistryShape = Record<string, Record<string, ComponentType<any>>>;

const registry = {
  "b2b-classic": {
    hero: ({ title }: { title: string }) =>
      createElement(
        "section",
        null,
        createElement("h1", null, title)
      )
  }
} satisfies RegistryShape;

type Registry = typeof registry;

export type TemplateKey = keyof Registry;

type PropsOf<Component> = Component extends ComponentType<infer Props>
  ? Props
  : never;

type TemplateBlocks<TTemplateKey extends TemplateKey> = Registry[TTemplateKey];

export type BlockType<TTemplateKey extends TemplateKey> =
  keyof TemplateBlocks<TTemplateKey> & string;

export type SupportedPageBlock<TTemplateKey extends TemplateKey> = {
  [TBlockType in BlockType<TTemplateKey>]: {
    type: TBlockType;
    config: PropsOf<TemplateBlocks<TTemplateKey>[TBlockType]>;
  };
}[BlockType<TTemplateKey>];

export type UnknownPageBlock = {
  type: string;
  config: Record<string, unknown>;
};

export type RenderPageBlock<TTemplateKey extends TemplateKey> =
  | SupportedPageBlock<TTemplateKey>
  | UnknownPageBlock;

export type RenderPageInput<TTemplateKey extends TemplateKey = TemplateKey> = {
  templateKey: TTemplateKey;
  page: {
    slug?: string[];
    blocks: Array<RenderPageBlock<TTemplateKey>>;
  };
};

export function isSupportedBlockType<TTemplateKey extends TemplateKey>(
  templateKey: TTemplateKey,
  blockType: string
): blockType is BlockType<TTemplateKey> {
  return blockType in registry[templateKey];
}

export function getTemplateBlock<
  TTemplateKey extends TemplateKey,
  TBlockType extends BlockType<TTemplateKey>
>(templateKey: TTemplateKey, blockType: TBlockType) {
  return registry[templateKey][blockType];
}
