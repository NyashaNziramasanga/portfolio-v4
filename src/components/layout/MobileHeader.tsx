import { Menu, X } from "lucide-react";
import type { Ref } from "react";
import * as stylex from "@stylexjs/stylex";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { colors } from "../../styles/Colors.stylex";
import { spacing } from "../../styles/Spacing.stylex";
import { radii } from "../../styles/BorderRadius.stylex";
import {
  fontSizes,
  fontWeights,
  lineHeights,
} from "../../styles/Typography.stylex";
import { breakpoints } from "../../styles/Breakpoints.stylex";
import { shadows } from "../../styles/Shadows.stylex";
import { motion } from "../../styles/Motion.stylex";
import { layout } from "../../styles/Layout.stylex";

export function MobileHeader({
  isOpen,
  onToggle,
  buttonRef,
}: {
  isOpen: boolean;
  onToggle: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <header {...stylex.props(styles.root)}>
      <div {...stylex.props(styles.identity)}>
        <ProfileAvatar size="mobile" style={styles.avatar} />
        <div>
          <p {...stylex.props(styles.name)}>Nash Nziramasanga</p>
          <p {...stylex.props(styles.role)}>Senior Mobile Engineer</p>
        </div>
      </div>
      <button
        ref={buttonRef}
        onClick={onToggle}
        {...stylex.props(styles.button)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        {isOpen ? (
          <X {...stylex.props(styles.icon)} />
        ) : (
          <Menu {...stylex.props(styles.icon)} />
        )}
      </button>
    </header>
  );
}

const styles = stylex.create({
  root: {
    display: {
      default: "flex",
      [breakpoints.lg]: "none",
    },
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.background,
    paddingInline: spacing.lg,
    paddingBlock: spacing.md,
  },
  identity: {
    display: "flex",
    alignItems: "center",
    gap: spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    boxShadow: shadows.avatarRingSmall,
  },
  name: {
    fontSize: fontSizes.body,
    lineHeight: lineHeights.line20,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  role: {
    fontSize: fontSizes.label,
    lineHeight: lineHeights.line16,
    color: colors.textMuted,
  },
  button: {
    "--menu-press-scale": {
      default: "1",
      ":active": "0.97",
    },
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
  },
  icon: {
    transform: {
      default: "none",
      [motion.allow]: "scale(var(--menu-press-scale))",
    },
    transitionProperty: "transform",
    transitionDuration: motion.fast,
    transitionTimingFunction: motion.easeOut,
    width: 24,
    height: 24,
  },
});
