import { DURATION, EASE, PAGE, SPRING } from "./constants";

/** Named transition presets for Motion components */
export const TRANSITION = {
  fade: { duration: DURATION.normal, ease: EASE.decelerate },
  fadeFast: { duration: DURATION.fast, ease: EASE.standard },
  fadeExit: { duration: DURATION.exit, ease: EASE.accelerate },
  slideUp: { duration: DURATION.normal, ease: EASE.out },
  entrance: { duration: DURATION.entrance, ease: EASE.out },
  exit: { duration: DURATION.exit, ease: EASE.accelerate },
  modal: { duration: DURATION.moderate, ease: EASE.out },
  drawer: { ...SPRING.smooth },
  sidebar: { duration: DURATION.moderate, ease: EASE.standard },
  accordion: { duration: DURATION.normal, ease: EASE.inOut },
  tooltip: { duration: DURATION.quick, ease: EASE.out },
  toast: { duration: DURATION.normal, ease: EASE.out },
  hover: { duration: DURATION.fast, ease: EASE.standard },
  press: { duration: DURATION.instant, ease: EASE.standard },
  page: { duration: PAGE.duration, ease: PAGE.ease },
  pageExit: { duration: PAGE.exitDuration, ease: EASE.accelerate },
  springGentle: SPRING.gentle,
  springBouncy: SPRING.bouncy,
  springSmooth: SPRING.smooth,
  springSnappy: SPRING.snappy,
} as const;
