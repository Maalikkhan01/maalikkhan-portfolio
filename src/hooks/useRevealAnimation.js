import { useReducedMotion } from "framer-motion";

export default function useRevealAnimation({
  distance = 20,
  duration = 0.5,
  delay = 0,
  amount,
  once = true,
} = {}) {
  const reduceMotion = useReducedMotion();

  return {
    initial: reduceMotion
      ? false
      : {
          opacity: 0,
          y: distance,
        },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once,
      ...(amount !== undefined ? { amount } : {}),
    },

    transition: {
      duration: reduceMotion ? 0 : duration,
      delay: reduceMotion ? 0 : delay,
    },
  };
}
