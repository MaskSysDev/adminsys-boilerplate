/** biome-ignore-all lint/performance/noNamespaceImport: Avoid namespace imports, it can prevent efficient tree shaking and increase bundle size. */
/** biome-ignore-all lint/suspicious/useIterableCallbackReturn: This callback passed to map() iterable method should always return a value. */
/** biome-ignore-all lint/performance/noDynamicNamespaceImportAccess: Avoid accessing namespace imports dynamically, it can prevent efficient tree shaking and increase bundle size. */
/** biome-ignore-all lint/style/noParameterAssign: Assigning a function parameter is confusing. */
import { findSiblings } from "fumadocs-core/page-tree";
import { Card, Cards } from "fumadocs-ui/components/card";
import { createRelativeLink } from "fumadocs-ui/mdx";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { getMDXComponents } from "@/components/docs/mdx/mdx-components";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "@/components/layout/docs/page";
import * as Preview from "@/components/preview";

import { getPageImage, source } from "@/lib/source";

function PreviewRenderer({ preview }: { preview: string }): ReactNode {
  if (preview && preview in Preview) {
    const Comp = Preview[preview as keyof typeof Preview];
    return <Comp />;
  }

  return null;
}

export const revalidate = false;

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) {
    notFound();
  }

  const { body: MDX, toc } = await page.data.load();

  return (
    <DocsPage full={page.data.full} toc={toc}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        {page.data.preview && <PreviewRenderer preview={page.data.preview} />}
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
            DocsCategory: ({ url }) => {
              return <DocsCategory url={url ?? page.url} />;
            },
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

function DocsCategory({ url }: { url: string }) {
  return (
    <Cards>
      {findSiblings(source.getPageTree(), url).map((item) => {
        if (item.type === "separator") {
          return;
        }
        if (item.type === "folder") {
          if (!item.index) {
            return;
          }
          item = item.index;
        }

        return (
          <Card href={item.url} key={item.url} title={item.name}>
            {item.description}
          </Card>
        );
      })}
    </Cards>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) {
    notFound();
  }

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImage(page).url,
    },
  };
}
