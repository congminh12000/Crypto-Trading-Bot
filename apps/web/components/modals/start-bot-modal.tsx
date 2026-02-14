'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BarChart3, Rows3, X } from 'lucide-react'

type StartBotModalProps = {
  open: boolean
  onClose: () => void
}

const botOptions = [
  {
    id: 'GRID',
    title: 'GRID Bot',
    description: 'The proven grid strategy bot maximizes your returns on the slightest price changes.',
    badge: 'Sideways',
    icon: Rows3,
    iconBg: 'bg-[#2f6df5]'
  },
  {
    id: 'DCA',
    title: 'DCA Bot',
    description: 'The Dollar-cost Averaging bot multiplies your gains and reduces risks in volatile markets.',
    badge: 'Long / Short',
    icon: BarChart3,
    iconBg: 'bg-[#2cc464]'
  }
] as const

export function StartBotModal({ open, onClose }: StartBotModalProps) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) {
      return
    }

    const onEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onEsc)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onEsc)
    }
  }, [onClose, open])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0a0c16]/70 px-3 backdrop-blur-[2px]"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-[760px] rounded-3xl border border-[#2d3150] bg-[#211f36] p-6 shadow-[0_30px_90px_-25px_rgba(0,0,0,0.9)] lg:p-8"
            exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.98, y: reduceMotion ? 0 : 12 }}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97, y: reduceMotion ? 0 : 18 }}
            onClick={(event) => event.stopPropagation()}
            transition={{ damping: 30, stiffness: 260, type: 'spring' }}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-center text-4xl font-semibold tracking-tight text-white sm:text-5xl">Start new bot</h2>
              <button
                aria-label="Close start bot modal"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#353955] text-[#c9cfe9] transition-colors hover:bg-[#444a6d] hover:text-white"
                onClick={onClose}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5">
              {botOptions.map((option, index) => {
                const Icon = option.icon

                return (
                  <motion.button
                    animate={{ opacity: 1, y: 0 }}
                    className="group w-full rounded-3xl border border-[#333655] bg-[#2a2843] p-6 text-left transition-colors hover:bg-[#31304f]"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
                    key={option.id}
                    transition={{ delay: reduceMotion ? 0 : 0.08 + index * 0.08, duration: 0.22 }}
                    type="button"
                  >
                    <div className="flex items-center gap-5">
                      <div className={`inline-flex h-20 w-20 items-center justify-center rounded-2xl ${option.iconBg}`}>
                        <Icon className="h-11 w-11 text-white" />
                      </div>
                      <div>
                        <p className="text-[2.1rem] font-semibold tracking-tight text-white">{option.title}</p>
                      </div>
                    </div>

                    <p className="mt-6 max-w-[620px] text-[1.02rem] leading-9 text-[#a8afca]">{option.description}</p>

                    <div className="mt-5 flex justify-end">
                      <span className="rounded-lg bg-[#1f2135] px-3 py-1 text-sm text-[#b9c0dc]">{option.badge}</span>
                    </div>
                  </motion.button>
                )
              })}
            </div>

            <p className="mt-7 text-center text-lg text-[#a6adca]">
              Learn more about different{' '}
              <button className="font-medium text-[#1f8bff] transition-colors hover:text-[#53a6ff]" type="button">
                bot strategies
              </button>
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
