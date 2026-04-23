import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import {
  type ChangeEvent,
  type ComponentProps,
  forwardRef,
  useCallback,
  useState,
} from "react";

import { cn } from "@/shared/utils/cn";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordStrengthTooltipBar } from "./password-strength-meter";

interface PasswordInputProps extends ComponentProps<typeof Input> {
  showRequirementsPopover?: boolean;
}

const MotionButton = motion.create(Button);

function passwordValueFromProps(
  value: ComponentProps<typeof Input>["value"],
  fallback: string,
): string {
  if (value === undefined || value === null) return fallback;
  return String(value);
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      className,
      showRequirementsPopover = true,
      value,
      defaultValue,
      onChange,
      ...props
    },
    ref,
  ) => {
    const [visible, setVisible] = useState(false);
    const [uncontrolledValue, setUncontrolledValue] = useState(() =>
      defaultValue != null ? String(defaultValue) : "",
    );
    const isControlled = value !== undefined;
    const password = isControlled
      ? passwordValueFromProps(value, "")
      : uncontrolledValue;

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        onChange?.(e);
        if (!isControlled) {
          setUncontrolledValue(e.target.value);
        }
      },
      [isControlled, onChange],
    );

    const field = (
      <div className={cn("group relative", className)}>
        <Input
          {...props}
          ref={ref}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          type={visible ? "text" : "password"}
          className="pr-11"
        />

        <MotionButton
          type="button"
          variant="ghost"
          size="icon-xs"
          tabIndex={-1}
          key={visible ? "eye-off" : "eye"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "absolute top-1/2 right-3 -translate-y-1/2",
            "hover:bg-transparent",
            "text-muted-foreground group-focus-within:text-foreground",
            "hover:text-muted-foreground group-focus-within:hover:text-foreground",
          )}
          onClick={() => setVisible((v) => !v)}
          disabled={props.disabled}
        >
          {visible ? (
            <EyeOff className="size-4 shrink-0 text-inherit" />
          ) : (
            <Eye className="size-4 shrink-0 text-inherit" />
          )}
        </MotionButton>

        <span className="sr-only">
          {visible ? "Esconder senha" : "Mostrar senha"}
        </span>
      </div>
    );

    if (!showRequirementsPopover) {
      return field;
    }

    return (
      <PasswordStrengthTooltipBar password={password}>
        {field}
      </PasswordStrengthTooltipBar>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
