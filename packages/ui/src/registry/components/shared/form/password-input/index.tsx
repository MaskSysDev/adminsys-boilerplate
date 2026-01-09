"use client";

import { Button } from "@adminsys/ui/components/ui/button";
import { Input } from "@adminsys/ui/components/ui/input";
import { cn } from "@adminsys/ui/lib/cn";
import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState } from "react";

export type PasswordInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    return (
      <div className="relative rounded-md">
        <Input
          className={cn(className)}
          ref={ref}
          type={showPassword ? "text" : "password"}
          {...props}
          autoComplete="off"
        />
        <Button
          className="absolute top-1/2 right-1 size-6 -translate-y-1/2 cursor-pointer rounded-md text-muted-foreground"
          onClick={() => setShowPassword((prev) => !prev)}
          size="icon"
          type="button"
          variant="ghost"
        >
          {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
        </Button>
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
