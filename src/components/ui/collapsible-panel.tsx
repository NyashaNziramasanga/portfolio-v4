import { useLayoutEffect, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { motion } from "../../styles/Motion.stylex";

export function CollapsiblePanel({
  open,
  children,
  id,
  lazyMount = false,
}: {
  open: boolean;
  children: React.ReactNode;
  id?: string;
  lazyMount?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useLayoutEffect(() => {
    if (open || !lazyMount || !mounted) return;
    const transitions = root.current?.getAnimations() ?? [];
    if (!transitions.length) {
      setMounted(false);
      return;
    }
    let closing = true;
    Promise.allSettled(transitions.map((animation) => animation.finished)).then(() => {
      if (closing) setMounted(false);
    });
    return () => { closing = false; };
  }, [open, lazyMount, mounted]);

  return (
    <div
      ref={root}
      id={id}
      aria-hidden={!open}
      inert={!open}
      {...stylex.props(styles.root, open ? styles.open : styles.closed)}
    >
      <div {...stylex.props(styles.inner)}>
        {!lazyMount || mounted ? children : null}
      </div>
    </div>
  );
}

const styles = stylex.create({
  root: {
    display: "grid",
    transitionProperty: {
      default: "grid-template-rows, opacity",
      [motion.reduce]: "none",
    },
    transitionDuration: {
      default: motion.normal,
      [motion.reduce]: motion.instant,
    },
    transitionTimingFunction: motion.easeOut,
  },
  open: {
    gridTemplateRows: "1fr",
    opacity: 1,
  },
  closed: {
    gridTemplateRows: "0fr",
    opacity: 0,
  },
  inner: {
    overflow: "hidden",
  },
});
