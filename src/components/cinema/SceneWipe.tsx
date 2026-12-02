import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Scene transitions — each boundary on the home page uses a different one,
 * driven by scroll position so the viewer "cuts" from one scene to the next.
 *
 *  gate    – the next scene opens like a projector gate (rounded frame → full bleed)
 *  iris    – classic iris-out wipe from the top centre
 *  curtain – the scene opens from the centre like stage curtains
 */
export type SceneMode = 'gate' | 'iris' | 'curtain';

const RANGES: Record<SceneMode, [string, string]> = {
  gate:    ['inset(10% 7% 0% 7% round 28px)', 'inset(0% 0% 0% 0% round 0px)'],
  iris:    ['circle(0% at 50% 0%)',            'circle(150% at 50% 0%)'],
  curtain: ['inset(0% 50% 0% 50%)',            'inset(0% 0% 0% 0%)'],
};

interface Props {
  mode: SceneMode;
  children: ReactNode;
}

export const SceneWipe = ({ mode, children }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 30%'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], RANGES[mode]);

  // The ref must always be attached (useScroll throws on an unmounted target),
  // so reduced-motion simply skips the clip-path instead of the wrapper.
  return (
    <motion.div ref={ref} style={reduce ? undefined : { clipPath, WebkitClipPath: clipPath }}>
      {children}
    </motion.div>
  );
};
