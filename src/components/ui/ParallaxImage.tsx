import { useEffect, useRef } from 'react';

type Props = { src: string; alt?: string; className?: string; speed?: number; };
export default function ParallaxImage({ src, alt = '', className = '', speed = 0.2 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = ref.current!;
    const img = imgRef.current!;
    let active = false;
    let raf = 0;

    img.style.willChange = 'transform';
    img.style.transform = 'translateZ(0)';

    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 0;
      const inView = rect.top < vh && rect.bottom > 0;
      if (!inView) return;

      // progress -1..1 around viewport center
      const center = rect.top + rect.height / 2;
      const delta = (vh / 2 - center) / (vh / 2);
      const offset = Math.max(-1, Math.min(1, delta)) * (speed! * 32); // px
      img.style.transform = `translateY(${offset}px)`;
    };

    const onScroll = () => {
      if (!active) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          active = true;
          update();
          window.addEventListener('scroll', onScroll, { passive: true });
          window.addEventListener('resize', onScroll);
        } else {
          active = false;
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onScroll);
        }
      });
    }, { rootMargin: '100px' });

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <img ref={imgRef} src={src} alt={alt} className="w-full h-auto block rounded-2xl" loading="lazy" />
    </div>
  );
}