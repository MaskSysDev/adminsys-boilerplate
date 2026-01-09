import { remarkMdxFiles } from "fumadocs-core/mdx-plugins/remark-mdx-files";
import {
  defineConfig,
  defineDocs,
  frontmatterSchema,
  metaSchema,
} from "fumadocs-mdx/config";
import { z } from "zod";

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  docs: {
    schema: frontmatterSchema.extend({
      preview: z.string().optional(),
      index: z.boolean().default(false),
      /**
       * API routes only
       */
      method: z.string().optional(),
    }),
    postprocess: {
      includeProcessedMarkdown: true,
      extractLinkReferences: true,
    },
    async: true,
  },
  meta: {
    schema: metaSchema,
  },
});

export default defineConfig({
  mdxOptions: async () => {
    const { rehypeCodeDefaultOptions } = await import(
      "fumadocs-core/mdx-plugins/rehype-code"
    );
    const { transformerTwoslash } = await import("fumadocs-twoslash");
    const { createFileSystemTypesCache } = await import(
      "fumadocs-twoslash/cache-fs"
    );
    const { remarkStructureDefaultOptions } = await import(
      "fumadocs-core/mdx-plugins/remark-structure"
    );
    const { remarkSteps } = await import(
      "fumadocs-core/mdx-plugins/remark-steps"
    );
    const {
      remarkAutoTypeTable,
      createGenerator,
      createFileSystemGeneratorCache,
    } = await import("fumadocs-typescript");
    const { remarkTypeScriptToJavaScript } = await import(
      "fumadocs-docgen/remark-ts2js"
    );
    const { remarkCodeTab } = await import("fumadocs-core/mdx-plugins");

    const generator = createGenerator({
      cache: createFileSystemGeneratorCache(".next/fumadocs-typescript"),
    });

    // MDX options
    return {
      remarkStructureOptions: {
        types: [...remarkStructureDefaultOptions.types, "code"],
      },
      rehypeCodeOptions: {
        // important: Shiki doesn't support lazy loading languages for codeblocks in Twoslash popups
        // make sure to define them first (e.g. the common ones)
        langs: ["js", "jsx", "ts", "tsx", "md", "mdx"],
        inline: "tailing-curly-colon",
        themes: {
          light: "github-light",
          dark: "github-dark",
        },
        transformers: [
          ...(rehypeCodeDefaultOptions.transformers ?? []),
          transformerTwoslash({
            typesCache: createFileSystemTypesCache(),
          }),
        ],
      },
      remarkCodeTabOptions: {
        parseMdx: true,
      },
      remarkNpmOptions: {
        persist: {
          id: "package-manager",
        },
      },
      remarkPlugins: [
        remarkMdxFiles,
        remarkSteps,
        [
          remarkAutoTypeTable,
          remarkCodeTab,
          {
            generator,
            parseMdx: true,
          },
        ],
        remarkTypeScriptToJavaScript,
      ],
    };
  },
});
