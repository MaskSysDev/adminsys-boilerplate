import { Feed } from "feed";

import { siteConfig } from "@/config/site-config";
import { source } from "@/lib/source";

export function getRSS() {
  const feed = new Feed({
    title: siteConfig.name,
    id: `${siteConfig.url}/docs`,
    link: `${siteConfig.url}/docs`,
    language: siteConfig.locale,

    image: `${siteConfig.url}/banner.png`,
    favicon: `${siteConfig.url}/icon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}, ${siteConfig.name}`,
  });

  for (const page of source.getPages()) {
    feed.addItem({
      id: page.url,
      title: page.data.title,
      description: page.data.description,
      link: `${siteConfig.url}${page.url}`,
      date: new Date(),

      author: [
        {
          name: siteConfig.author,
        },
      ],
    });
  }

  return feed.rss2();
}
