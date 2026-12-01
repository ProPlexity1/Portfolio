import { motion, useReducedMotionConfig } from 'framer-motion'
import { Contours } from '../art'
import { ArrowRight, Check } from 'lucide-react'
import { offer, services } from '../content'
import { flyToId } from '../scroller'
import { EASE } from '../engine'
import { BlurIn } from '../ui'

export default function Services() {
  const reduce = useReducedMotionConfig()
  return (
    <section id="services" className="section flex min-h-[150svh] flex-col justify-center py-[20svh]">
      <div className="shell">
        <div className="w-full max-w-[46rem]">
          <BlurIn className="h2">What I build</BlurIn>
          <motion.div
            className="bento mt-8"
            initial={reduce ? false : 'hidden'}
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
            variants={{ shown: { transition: { staggerChildren: 0.09 } } }}
          >
            {services.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.article
                  key={s.title}
                  className={`panel tile ${i === 0 ? 'tile-hero' : ''}`}
                  variants={{
                    hidden: { opacity: 0, y: 36, scale: 0.97 },
                    shown: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
                  }}
                >
                  {i === 0 && <Contours className="tile-contours" />}
                  <span className="tile-icon">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-auto pt-8 font-display text-xl sm:text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-snow/70">{s.description}</p>
                </motion.article>
              )
            })}
          </motion.div>

          <motion.article
            className="panel panel-solid offer mt-4"
            initial={reduce ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <p className="eyebrow">{offer.eyebrow}</p>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <h3 className="font-display text-2xl leading-tight sm:text-3xl">{offer.title}</h3>
              <p className="font-display text-4xl leading-none text-glacier">
                {offer.price} <span className="font-mono text-xs text-mist">{offer.priceNote}</span>
              </p>
            </div>
            <ul className="mt-5 grid gap-2 text-sm text-snow/80 sm:grid-cols-2">
              {offer.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-glacier" strokeWidth={2} />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="button" className="btn btn-primary" onClick={() => flyToId('contact')}>
                {offer.cta} <ArrowRight className="size-4" />
              </button>
              <p className="font-mono text-xs text-mist">{offer.monthly}</p>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
