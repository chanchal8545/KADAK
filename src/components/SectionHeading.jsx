import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, hindiSub, description, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className={`${center ? 'mx-auto text-center' : 'text-left'} max-w-2xl`}
    >
      {eyebrow && (
        <span className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-widest ${light ? 'bg-kashti-gold/20 text-kashti-gold' : 'bg-kashti-green/10 text-kashti-green'}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`mt-3 font-heading text-3xl font-bold leading-tight sm:text-4xl ${light ? 'text-kashti-cream' : 'text-kashti-forest'}`}>
        {title}
      </h2>
      {hindiSub && (
        <p className={`mt-1.5 font-hindi text-lg ${light ? 'text-kashti-gold' : 'text-kashti-brown'}`}>
          {hindiSub}
        </p>
      )}
      {description && (
        <p className={`mt-3 text-sm leading-relaxed sm:text-base ${light ? 'text-kashti-cream/80' : 'text-kashti-text/75'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
