import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, X } from "lucide-react";
import React, {
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";

const EMPTY_SELECT_VALUE = "__praxis_empty__";

export interface SelectOptionItem {
  value: string | number;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectOptionProps {
  value: string | number;
  disabled?: boolean;
  children?: ReactNode;
}

export function SelectOption(_props: SelectOptionProps) {
  return null;
}

interface ParsedSelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

function encodeSelectValue(value: string | number | readonly string[] | undefined): string | undefined {
  if (value === undefined) return undefined;
  const text = Array.isArray(value) ? String(value[0] ?? "") : String(value);
  return text === "" ? EMPTY_SELECT_VALUE : text;
}

function decodeSelectValue(value: string): string {
  return value === EMPTY_SELECT_VALUE ? "" : value;
}

function normalizeSelectOptions(items: SelectOptionItem[] | undefined, children: ReactNode): ParsedSelectOption[] {
  if (items && items.length > 0) {
    return items.map((item) => ({
      value: String(item.value),
      label: item.label,
      disabled: item.disabled,
    }));
  }
  const options: ParsedSelectOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      const fragmentProps = child.props as { children?: ReactNode };
      options.push(...normalizeSelectOptions(undefined, fragmentProps.children));
      return;
    }
    if (child.type === "option" || child.type === SelectOption) {
      const optionProps = child.props as {
        value?: string | number;
        disabled?: boolean;
        children?: ReactNode;
      };
      const rawValue = optionProps.value !== undefined
        ? String(optionProps.value)
        : typeof optionProps.children === "string" || typeof optionProps.children === "number"
          ? String(optionProps.children)
          : "";
      options.push({
        value: rawValue,
        label: optionProps.children ?? rawValue,
        disabled: optionProps.disabled,
      });
    }
  });
  return options;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }>(
  function Button({ className = "", variant = "secondary", ...props }, ref) {
    return <button ref={ref} className={`pu-button pu-button--${variant} ${className}`.trim()} {...props} />;
  },
);

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  options?: SelectOptionItem[];
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export function Select({
  className = "",
  value,
  defaultValue,
  onChange,
  onValueChange,
  disabled,
  required,
  name,
  id,
  placeholder,
  options: optionItems,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  title,
  tabIndex,
  autoFocus,
}: SelectProps) {
  const options = normalizeSelectOptions(optionItems, children);
  const encodedValue = encodeSelectValue(value);
  const encodedDefaultValue = encodeSelectValue(defaultValue);

  function handleValueChange(next: string) {
    const decoded = decodeSelectValue(next);
    onValueChange?.(decoded);
    if (onChange) {
      const event = {
        target: { value: decoded, name: name ?? "" },
        currentTarget: { value: decoded, name: name ?? "" },
      } as ChangeEvent<HTMLSelectElement>;
      onChange(event);
    }
  }

  return (
    <SelectPrimitive.Root
      value={encodedValue}
      defaultValue={encodedDefaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      required={required}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={`pu-select ${className}`.trim()}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        title={title}
        tabIndex={tabIndex}
        autoFocus={autoFocus}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon className="pu-select-icon">
          <ChevronDown aria-hidden="true" size={15} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="pu-select-content" position="popper" sideOffset={4}>
          <SelectPrimitive.Viewport className="pu-select-viewport">
            {options.map((option, index) => {
              const itemValue = encodeSelectValue(option.value) ?? EMPTY_SELECT_VALUE;
              return (
                <SelectPrimitive.Item
                  key={`${itemValue}-${index}`}
                  value={itemValue}
                  disabled={option.disabled}
                  className="pu-select-item"
                >
                  <SelectPrimitive.ItemIndicator className="pu-select-indicator">
                    <Check aria-hidden="true" size={14} />
                  </SelectPrimitive.ItemIndicator>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`pu-input ${className}`.trim()} {...props} />;
}

export interface CheckboxProps {
  className?: string;
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  disabled?: boolean;
  required?: boolean;
  name?: string;
  value?: string;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox(
    {
      className = "",
      checked,
      defaultChecked,
      disabled,
      required,
      name,
      value,
      id,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      onCheckedChange,
      onChange,
    },
    ref,
  ) {
    return (
      <CheckboxPrimitive.Root
        ref={ref}
        id={id}
        name={name}
        value={value}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={disabled}
        required={required}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        className={`pu-checkbox ${className}`.trim()}
        onCheckedChange={(next) => {
          onCheckedChange?.(next);
          if (onChange) {
            const event = {
              target: { checked: next === true, value: value ?? "on", name: name ?? "" },
              currentTarget: { checked: next === true, value: value ?? "on", name: name ?? "" },
            } as ChangeEvent<HTMLInputElement>;
            onChange(event);
          }
        }}
      >
        <CheckboxPrimitive.Indicator className="pu-checkbox-indicator">
          <Check aria-hidden="true" size={12} strokeWidth={2.75} />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;

export function PopoverContent({
  className = "",
  align = "end",
  sideOffset = 6,
  ...props
}: React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={`pu-popover ${className}`.trim()}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`pu-textarea ${className}`.trim()} {...props} />;
}

export function Badge({ tone, children }: { tone: "success" | "danger" | "warning" | "neutral"; children: ReactNode }) {
  return <span className={`pu-badge pu-badge--${tone}`}>{children}</span>;
}

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;

export function ModalContent({ title, description, closeLabel, restoreFocusRef, children }: { title: string; description: string; closeLabel: string; restoreFocusRef?: React.RefObject<HTMLElement | null>; children: ReactNode }) {
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="pu-overlay" />
    <DialogPrimitive.Content className="pu-modal" onCloseAutoFocus={(event) => {
      const target = restoreFocusRef?.current;
      if (!target?.isConnected) return;
      event.preventDefault();
      target.focus();
    }}>
      <div className="pu-modal-heading">
        <div>
          <DialogPrimitive.Title className="pu-drawer-title">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="pu-drawer-description">{description}</DialogPrimitive.Description>
        </div>
        <DialogPrimitive.Close className="pu-icon-button" aria-label={closeLabel}><X aria-hidden="true" size={18} /></DialogPrimitive.Close>
      </div>
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function DrawerContent({ title, description, closeLabel, children }: { title: string; description: string; closeLabel: string; children: ReactNode }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="pu-overlay" />
      <DialogPrimitive.Content className="pu-drawer">
        <div className="pu-drawer-heading">
          <div>
            <DialogPrimitive.Title className="pu-drawer-title">{title}</DialogPrimitive.Title>
            <DialogPrimitive.Description className="pu-drawer-description">{description}</DialogPrimitive.Description>
          </div>
          <DialogPrimitive.Close className="pu-icon-button" aria-label={closeLabel}>
            <X aria-hidden="true" size={18} />
          </DialogPrimitive.Close>
        </div>
        <div className="pu-drawer-body">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
