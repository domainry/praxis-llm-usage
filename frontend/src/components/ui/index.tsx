import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, MoreHorizontal, PanelRightClose, X } from "lucide-react";
import React, {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";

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
      <div className="pu-modal-body">{children}</div>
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

let activeUsageInspectors = 0;
const INSPECTOR_WIDTH_KEY = "praxis.console.inspectorWidth";

function readStoredInspectorWidth(): number | undefined {
  try {
    const raw = window.localStorage.getItem(INSPECTOR_WIDTH_KEY);
    if (!raw) return undefined;
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) return Math.min(720, Math.max(340, Math.round(parsed)));
  } catch {}
  return undefined;
}

function writeStoredInspectorWidth(width: number): void {
  try {
    window.localStorage.setItem(INSPECTOR_WIDTH_KEY, String(width));
  } catch {}
}

export function InspectorPane({ open, title, description, collapseLabel, onClose, children }: {
  open: boolean;
  title: string;
  description?: string;
  collapseLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const paneRef = useRef<HTMLElement>(null);
  const [resizing, setResizing] = useState(false);

  useEffect(() => {
    if (!open) return;
    activeUsageInspectors += 1;
    document.documentElement.dataset.praxisInspectorOpen = "true";
    const stored = readStoredInspectorWidth();
    if (stored) document.documentElement.style.setProperty("--praxis-inspector-width", `${stored}px`);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      activeUsageInspectors = Math.max(0, activeUsageInspectors - 1);
      if (activeUsageInspectors === 0) delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [open, onClose]);

  function startResize(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = paneRef.current?.getBoundingClientRect().width || readStoredInspectorWidth() || 460;
    let latestWidth = startWidth;
    setResizing(true);
    function onMouseMove(moveEvent: MouseEvent) {
      latestWidth = Math.min(720, Math.max(340, Math.round(startWidth + (startX - moveEvent.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${latestWidth}px`);
    }
    function onMouseUp() {
      setResizing(false);
      writeStoredInspectorWidth(latestWidth);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  function resetWidth() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
    writeStoredInspectorWidth(460);
  }

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <aside ref={paneRef} className="praxis-inspector-pane pu-inspector" role="complementary" aria-label={title}>
      <div
        className="praxis-inspector-resizer"
        role="separator"
        aria-orientation="vertical"
        data-resizing={resizing ? "true" : undefined}
        onMouseDown={startResize}
        onDoubleClick={resetWidth}
      />
      <div className="pu-drawer-heading">
        <div>
          <h2 className="pu-drawer-title">{title}</h2>
          {description ? <p className="pu-drawer-description">{description}</p> : null}
        </div>
        <button type="button" className="pu-collapse-btn" onClick={onClose} aria-label={collapseLabel}>
          <PanelRightClose aria-hidden="true" size={16} />
          <span>{collapseLabel}</span>
        </button>
      </div>
      <div className="pu-drawer-body">{children}</div>
    </aside>,
    document.body,
  );
}

export interface RowActionItem {
  key: string;
  label: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}

export function RowActions({ actions, moreLabel, maxInline = 3 }: { actions: RowActionItem[]; moreLabel: string; maxInline?: number }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inline = actions.slice(0, maxInline);
  const overflow = actions.slice(maxInline);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onScroll() { setOpen(false); }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  function toggleMenu(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (open) { setOpen(false); return; }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect && (rect.width > 0 || rect.height > 0)) {
      setMenuStyle({ position: "fixed", top: rect.bottom + 4, right: Math.max(8, window.innerWidth - rect.right) });
    } else {
      setMenuStyle(undefined);
    }
    setOpen(true);
  }

  return (
    <div
      ref={rootRef}
      className="pu-row-actions"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") event.stopPropagation(); }}
    >
      {inline.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={action.disabled}
          className={`pu-row-action-btn${action.variant && action.variant !== "default" ? ` pu-row-action-btn--${action.variant}` : ""}`}
          onClick={(event) => { event.stopPropagation(); action.onClick(event); }}
        >
          {action.label}
        </button>
      ))}
      {overflow.length > 0 && (
        <div className="pu-row-actions-more">
          <button
            ref={triggerRef}
            type="button"
            className="pu-row-action-btn pu-row-action-btn--icon"
            aria-label={moreLabel}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <MoreHorizontal aria-hidden="true" size={15} />
          </button>
          {open && (
            <div className="pu-row-actions-menu" role="menu" style={menuStyle}>
              {overflow.map((action) => (
                <button
                  key={action.key}
                  type="button"
                  role="menuitem"
                  disabled={action.disabled}
                  className={`pu-row-actions-item${action.variant === "danger" ? " pu-row-actions-item--danger" : ""}`}
                  onClick={(event) => { event.stopPropagation(); setOpen(false); action.onClick(event); }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
