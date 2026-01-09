/** biome-ignore-all lint/performance/noNamespaceImport: Avoid namespace imports, it can prevent efficient tree shaking and increase bundle size. */

import * as Twoslash from "fumadocs-twoslash/ui";
import {
  createFileSystemGeneratorCache,
  createGenerator,
} from "fumadocs-typescript";
import { AutoTypeTable } from "fumadocs-typescript/ui";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import { Banner } from "fumadocs-ui/components/banner";
import { Callout } from "fumadocs-ui/components/callout";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { File, Files, Folder } from "fumadocs-ui/components/files";
import {
  ImageZoom,
  type ImageZoomProps,
} from "fumadocs-ui/components/image-zoom";
import { InlineTOC } from "fumadocs-ui/components/inline-toc";
import { Step, Steps } from "fumadocs-ui/components/steps";
import {
  Tab,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "fumadocs-ui/components/tabs";
import { TypeTable } from "fumadocs-ui/components/type-table";
import defaultMdxComponents from "fumadocs-ui/mdx";
import * as icons from "lucide-react";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps, FC } from "react";

import { ComponentPreview } from "@/components/docs/shared/code/component-preview";
import { ComponentSource } from "@/components/docs/shared/code/component-source";
import { Installation } from "@/components/preview/installation";
import { Wrapper } from "@/components/preview/wrapper";

const generator = createGenerator({
  tsconfigPath: "./tsconfig.json",
  // where to resolve relative paths (normally cwd)
  basePath: "./",
  // set a cache, necessary for serverless platform like Vercel
  cache: createFileSystemGeneratorCache(".next/fumadocs-typescript"),
});

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    ...(icons as unknown as MDXComponents),
    Accordion,
    Accordions,
    AutoTypeTable: (props) => (
      <AutoTypeTable {...props} generator={generator} />
    ),
    Banner,
    blockquote: Callout as unknown as FC<ComponentProps<"blockquote">>,
    pre: ({ ref: _ref, ...props }) => (
      <CodeBlock {...props}>
        <Pre>{props.children}</Pre>
      </CodeBlock>
    ),
    CodeBlock,
    Pre,
    ComponentPreview,
    ComponentSource,
    DynamicCodeBlock,
    File,
    Folder,
    Files,
    img: (props) => <ImageZoom {...(props as ImageZoomProps)} />,
    InlineTOC,
    Installation,
    Step,
    Steps,
    Tab,
    Tabs,
    TabsTrigger,
    TabsContent,
    TabsList,
    TabsTriggerShadcnCLI: () => (
      <TabsTrigger className="cursor-pointer" value="cli">
        <svg aria-label="Logo Shadcn" role="img" viewBox="0 0 256 256">
          <path
            d="m208 128-80 80M192 40 40 192"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="32"
          />
        </svg>
        shadcn CLI
      </TabsTrigger>
    ),
    TypeTable,
    ...Twoslash,
    Wrapper,
    ...components,
  };
}

declare module "mdx/types.js" {
  // Augment the MDX types to make it understand React.
  // biome-ignore lint/style/noNamespace: TypeScript's namespaces are an outdated way to organize code.
  namespace JSX {
    type Element = React.JSX.Element;
    type ElementClass = React.JSX.ElementClass;
    type ElementType = React.JSX.ElementType;
    type IntrinsicElements = React.JSX.IntrinsicElements;
  }
}

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
