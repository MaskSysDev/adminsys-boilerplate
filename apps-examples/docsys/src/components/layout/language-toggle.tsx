"use client";

import { buttonVariants } from "@adminsys/ui/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@adminsys/ui/components/ui/popover";
import { cn } from "@adminsys/ui/lib/cn";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import type { ComponentProps } from "react";

export type LanguageSelectProps = ComponentProps<"button">;

export function LanguageToggle(props: LanguageSelectProps): React.ReactElement {
  const context = useI18n();
  if (!context.locales) {
    throw new Error("Missing `<I18nProvider />`");
  }

  return (
    <Popover>
      <PopoverTrigger
        aria-label={context.text.chooseLanguage}
        {...props}
        className={cn(
          buttonVariants({
            variant: "ghost",
            className: "gap-1.5 p-1.5",
          }),
          props.className
        )}
      >
        {props.children}
      </PopoverTrigger>
      <PopoverContent className="flex flex-col overflow-x-hidden p-0">
        <p className="mb-1 p-2 font-medium text-muted-foreground text-xs">
          {context.text.chooseLanguage}
        </p>
        {context.locales.map((item) => (
          <button
            className={cn(
              "p-2 text-start text-sm",
              item.locale === context.locale
                ? "bg-primary/10 font-medium text-primary"
                : "hover:bg-accent hover:text-accent-foreground"
            )}
            key={item.locale}
            onClick={() => {
              context.onChange?.(item.locale);
            }}
            type="button"
          >
            {item.name}
          </button>
        ))}
      </PopoverContent>
    </Popover>
  );
}

export function LanguageToggleText(props: ComponentProps<"span">) {
  const context = useI18n();
  const text = context.locales?.find(
    (item) => item.locale === context.locale
  )?.name;

  return <span {...props}>{text}</span>;
}
