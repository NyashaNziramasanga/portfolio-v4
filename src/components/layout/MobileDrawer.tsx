import { useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import * as stylex from "@stylexjs/stylex";
import { SidebarContent } from "@/components/layout/SidebarContent";
import { colors } from "../../styles/Colors.stylex";
import { spacing } from "../../styles/Spacing.stylex";
import { radii } from "../../styles/BorderRadius.stylex";
import { breakpoints } from "../../styles/Breakpoints.stylex";
import { shadows } from "../../styles/Shadows.stylex";
import { motion } from "../../styles/Motion.stylex";
import { layout } from "../../styles/Layout.stylex";

export function MobileDrawer({
  isOpen,
  onClose,
  activeSection,
  onSelect,
}: {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onSelect: (id: string) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        // Establish the offscreen position before starting the transition.
        dialog.getBoundingClientRect();
      }
      dialog.dataset.visible = "";
      closeButtonRef.current?.focus();
      return;
    }
    if (!dialog.open) return;
    delete dialog.dataset.visible;
    const transitions = dialog.getAnimations();
    if (!transitions.length) {
      dialog.close();
      return;
    }
    let closing = true;
    Promise.allSettled(transitions.map((animation) => animation.finished)).then(() => {
      if (closing && dialog.open) dialog.close();
    });
    return () => { closing = false; };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Navigation menu"
      {...stylex.props(styles.dialog, isOpen && styles.openBackdrop)}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div {...stylex.props(styles.content)}>
        <div {...stylex.props(styles.header)}>
          <div />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            {...stylex.props(styles.closeButton)}
            aria-label="Close menu"
          >
            <X {...stylex.props(styles.icon)} />
          </button>
        </div>
        <SidebarContent
          variant="mobile"
          activeSection={activeSection}
          onSelect={onSelect}
        />
      </div>
    </dialog>
  );
}

const backdropEnter = stylex.keyframes({
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
  },
});

const styles = stylex.create({
  dialog: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    margin: 0,
    height: "100dvh",
    width: layout.sidebarWidth,
    maxHeight: "none",
    maxWidth: "none",
    borderWidth: 0,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    backgroundColor: colors.background,
    padding: 0,
    color: colors.textPrimary,
    display: {
      [breakpoints.lg]: "none",
    },
    transform: {
      default: "translateX(-100%)",
      ":is([data-visible])": "translateX(0)",
    },
    transitionProperty: {
      default: "transform",
      [motion.reduce]: "none",
    },
    transitionDuration: {
      default: motion.fast,
      ":is([data-visible])": motion.normal,
    },
    transitionTimingFunction: motion.easeOut,

    "::backdrop": {
      opacity: 0,
      transitionProperty: {
        default: "opacity",
        [motion.reduce]: "none",
      },
      transitionDuration: motion.fast,
      transitionTimingFunction: motion.easeOut,
      backgroundColor: colors.overlay,
    },
  },
  openBackdrop: {
    "::backdrop": {
      opacity: 1,
      animationName: {
        default: backdropEnter,
        [motion.reduce]: "none",
      },
      animationDuration: motion.normal,
      animationTimingFunction: motion.easeOut,
    },
  },
  content: {
    display: "flex",
    height: "100%",
    flexDirection: "column",
    paddingInline: spacing.xl,
    paddingBlock: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  closeButton: {
    display: "inline-flex",
    minHeight: layout.touchTarget,
    minWidth: layout.touchTarget,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radii.md,
    padding: spacing.xs,
    color: {
      default: colors.textSecondary,
      ":hover": colors.textPrimary,
    },
    backgroundColor: {
      default: colors.transparent,
      ":hover": colors.surfaceHoverAlpha60,
    },
    transitionProperty: "color, background-color",
    outline: {
      ":focus-visible": "none",
    },
    boxShadow: {
      ":focus-visible": shadows.focus,
    },
  },
  icon: {
    width: 20,
    height: 20,
  },
});
