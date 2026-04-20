import React, { Fragment } from "react";
import type { ComponentType } from "react";

import {
  getTemplateBlock,
  isSupportedBlockType,
  type RenderPageInput,
  type TemplateKey
} from "./registry.js";

function renderSupportedBlock<TTemplateKey extends TemplateKey>(
  templateKey: TTemplateKey,
  block: RenderPageInput<TTemplateKey>["page"]["blocks"][number],
  index: number
) {
  if (!isSupportedBlockType(templateKey, block.type)) {
    return <div key={index}>Unsupported block: {block.type}</div>;
  }

  const Component = getTemplateBlock(templateKey, block.type);

  return React.createElement(Component as ComponentType<Record<string, unknown>>, {
    key: index,
    ...(block.config as Record<string, unknown>)
  });
}

export function renderPage<TTemplateKey extends TemplateKey>(
  input: RenderPageInput<TTemplateKey>
) {
  return (
    <Fragment>
      {input.page.blocks.map((block, index) =>
        renderSupportedBlock(input.templateKey, block, index)
      )}
    </Fragment>
  );
}
