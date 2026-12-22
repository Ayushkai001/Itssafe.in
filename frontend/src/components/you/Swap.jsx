import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { EASE } from '../../lib/motion';

/** Crossfades its text whenever `id` changes, so personal copy settles in instead of jumping. */
export default function Swap({ id, children }) {
  const reduce = useReducedMotion();
  if (reduce) return children;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <m.span
        key={id}
        style={{ display: 'inline' }}
        initial={{ opacity: 0, filter: 'blur(4px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(4px)' }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {children}
      </m.span>
    </AnimatePresence>
  );
}
