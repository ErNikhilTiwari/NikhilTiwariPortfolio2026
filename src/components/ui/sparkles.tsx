"use client"

import { useId } from 'react'
import Particles, { ParticlesProvider, useParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { motion, useAnimation } from 'framer-motion'
import type { Container } from '@tsparticles/engine'
import { cn } from '@/lib/utils'

type ParticlesProps = {
  id?: string; className?: string; background?: string; minSize?: number
  maxSize?: number; speed?: number; particleColor?: string; particleDensity?: number
}

function Sparkles({ id, className, background, minSize, maxSize, speed, particleColor, particleDensity }: ParticlesProps) {
  const { loaded } = useParticlesProvider()
  const generatedId = useId()
  const controls = useAnimation()

  return (
    <motion.div animate={controls} className={cn('opacity-0', className)}>
      {loaded && <Particles
        id={id || generatedId}
        className="h-full w-full"
        particlesLoaded={(container?: Container) => { if (container) controls.start({ opacity: 1, transition: { duration: 1 } }) }}
        options={{
          background: { color: { value: background || 'transparent' } }, fullScreen: { enable: false, zIndex: 1 }, fpsLimit: 90,
          particles: {
            color: { value: particleColor || '#ffffff' }, shape: { type: 'circle' },
            opacity: { value: { min: 0.12, max: 0.75 }, animation: { enable: true, speed: speed || 1.4 } },
            size: { value: { min: minSize || 0.6, max: maxSize || 1.5 } },
            move: { enable: true, direction: 'none', speed: { min: 0.08, max: 0.45 }, outModes: { default: 'out' } },
            number: { value: particleDensity || 95, density: { enable: true, width: 900, height: 650 } },
          },
          detectRetina: true,
        }}
      />}
    </motion.div>
  )
}

export function SparklesCore(props: ParticlesProps) {
  return <ParticlesProvider init={loadSlim}><Sparkles {...props} /></ParticlesProvider>
}
