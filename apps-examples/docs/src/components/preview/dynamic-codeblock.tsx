"use client";

import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { useState } from "react";
import { bundledLanguages } from "shiki";

export default function Example() {
  const [lang, setLang] = useState("js");
  const [code, setCode] = useState('console.log("This is pre-rendered")');

  return (
    <div className="prose flex flex-col gap-4 rounded-lg bg-fd-background p-4">
      <div className="not-prose flex flex-col rounded-lg bg-fd-secondary text-fd-secondary-foreground">
        <select
          className="w-fit bg-transparent px-4 py-2 text-sm focus-visible:outline-none"
          onChange={(e) => setLang(e.target.value)}
          value={lang}
        >
          {Object.keys(bundledLanguages).map((lang) => (
            <option
              className="bg-fd-card text-fd-card-foreground"
              key={lang}
              value={lang}
            >
              {lang}
            </option>
          ))}
        </select>
        <textarea
          className="bg-transparent px-4 py-2 text-sm focus-visible:outline-none"
          onChange={(e) => setCode(e.target.value)}
          value={code}
        />
      </div>
      <DynamicCodeBlock
        code={code}
        lang={lang}
        options={{
          themes: {
            light: "catppuccin-latte",
            dark: "catppuccin-mocha",
          },
        }}
      />
    </div>
  );
}
