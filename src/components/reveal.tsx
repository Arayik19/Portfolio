import type {ReactNode} from 'react'

import {motion} from 'motion/react'
import {easeOut} from '@/constants/motion'

type RevealProps = { delay?: number; className?: string; children: ReactNode }

export function Reveal({ className, delay = 0, children }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay, ease: easeOut, duration: 0.55 }}
    >
      {children}
    </motion.div>
  )
}
