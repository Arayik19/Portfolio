import type {Variants} from 'motion/react'

import {easeOut} from '@/constants/motion'

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
}
