import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "fumadocs-ui/components/ui/tabs";

import { CodeBlock } from "@/components/code-block";

export function Installation({ name }: { name: string }) {
  const tabs = [{ name: "Fumadocs CLI", value: "fumadocs-cli" }];

  return (
    <Tabs className="my-6">
      <TabsList className="not-prose mb-2 flex flex-col items-start gap-3 rounded-xl border bg-fd-card p-3 text-fd-card-foreground text-sm sm:flex-row">
        <div className="me-auto">
          <p className="font-medium">Install to your codebase</p>
          <p className="mt-1 text-fd-muted-foreground">
            Easier customisation & control.
          </p>
        </div>
        {tabs.map((tab) => (
          <TabsTrigger
            className="font-medium text-fd-muted-foreground transition-colors data-[state=active]:text-fd-primary"
            key={tab.value}
            value={tab.value}
          >
            {tab.name}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="fumadocs-cli">
        <CodeBlock code={`npx @fumadocs/cli@latest add ${name}`} lang="bash" />
      </TabsContent>
    </Tabs>
  );
}
