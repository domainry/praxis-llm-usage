import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import React, { type ButtonHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";

export const Button = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }>(
  function Button({ className = "", variant = "secondary", ...props }, ref) {
    return <button ref={ref} className={`pu-button pu-button--${variant} ${className}`} {...props} />;
  },
);

export function Select({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`pu-select ${className}`} {...props} />;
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
