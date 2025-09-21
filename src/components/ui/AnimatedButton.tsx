import { motion } from 'framer-motion';

type Props = { href: string; text: string; };
export default function AnimatedButton({ href, text }: Props) {
  return (
    <motion.a
      href={href}
      aria-label={text}
      className="inline-flex items-center gap-2 rounded-full bg-neutral-500 px-5 py-3 text-white font-semibold shadow-spice"
      whileHover={{ scale: 1.04, y: -1 }}
      whileTap={{ scale: 0.98 }}
      animate={{
        scale: [1, 1.04, 1],
        boxShadow: [
          '0 10px 30px rgba(98, 42, 21, 0.15)',
          '0 12px 36px rgba(98, 42, 21, 0.22)',
          '0 10px 30px rgba(98, 42, 21, 0.15)'
        ]
      }}
      transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.2 }}
    >
      <span>🛒 {text}</span>
    </motion.a>
  );
}