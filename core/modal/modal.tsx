import * as Dialog from "@radix-ui/react-dialog";
import type { ModalProps } from "./modal.interface";
import { Button } from "../button";
import {
  overlay,
  content,
  header,
  title as titleStyle,
  description as descriptionStyle,
  body,
} from "./modal.styles";

export const Modal = ({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
  color = "none",
}: ModalProps) => {
  const overlayClass = overlay();
  const contentClass = content({ size, color });
  const headerClass = header();
  const titleClass = titleStyle({ color });
  const descriptionClass = descriptionStyle();
  const bodyClass = body();

  const change = (isOpen: boolean): void => {
    if (!isOpen) {
      onClose();
    }
  };

  // A press outside doesn't close it, so a stray tap doesn't lose what the
  // user wrote. Escape and the close button still do.
  const keepOpen = (event: Event): void => {
    event.preventDefault();
  };

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Portal>
        <Dialog.Overlay className={overlayClass} />
        <Dialog.Content
          className={contentClass}
          onInteractOutside={keepOpen}
          {...(!description && { "aria-describedby": undefined })}
        >
          <div className={headerClass}>
            <Dialog.Title className={titleClass}>{title}</Dialog.Title>
            <Button icon="X" aria-label="Close" onClick={onClose} />
          </div>
          {description && (
            <Dialog.Description className={descriptionClass}>
              {description}
            </Dialog.Description>
          )}
          {/* Focusable, so a keyboard user can scroll a text with no control in it. */}
          {children && (
            <div className={bodyClass} tabIndex={0}>
              {children}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
