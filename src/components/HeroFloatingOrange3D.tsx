import React, { useState } from 'react';
import {
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import VALENCIA_3D_IMAGE_URL from '../assets/images/valencia_3d_photoreal_1796019382148.jpg';

interface HeroFloatingOrange3DProps {
  /** Framer Motion scroll progress through the hero section (0 at top -> 1 leaving viewport) */
  scrollProgress: MotionValue<number>;
}

/**
 * Photorealistic floating 3D Valencia orange hero centerpiece with slow cinematic
 * levitation/rotation, studio lighting aura, reactive floating shadow, and
 * scroll-controlled 3D camera orbital movement.
 */
export function HeroFloatingOrange3D({ scrollProgress }: HeroFloatingOrange3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  // Smooth spring-damped scroll progress for silky cinematic camera movement
  const smoothScroll = useSpring(scrollProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.0005,
  });

  // Subtle interactive pointer parallax (cinematic camera look-around)
  const ptrX = useMotionValue(0);
  const ptrY = useMotionValue(0);
  const smoothPtrX = useSpring(ptrX, { stiffness: 140, damping: 22 });
  const smoothPtrY = useSpring(ptrY, { stiffness: 140, damping: 22 });

  // Scroll-controlled 3D camera orbit, dolly, and elevation
  const camY = useTransform(smoothScroll, [0, 1], [0, -46]);
  const camX = useTransform(smoothScroll, [0, 1], [0, 22]);
  const camScale = useTransform(smoothScroll, [0, 0.7, 1], [1, 1.09, 1.14]);
  const camRotateY = useTransform(smoothScroll, [0, 1], [-5, 22]);
  const camRotateX = useTransform(smoothScroll, [0, 1], [3, -11]);
  const camRotateZ = useTransform(smoothScroll, [0, 1], [0, 14]);

  // Pointer micro-orbit layered cleanly on inner wrapper
  const ptrRotateY = useTransform(smoothPtrX, [-0.5, 0.5], [-8, 8]);
  const ptrRotateX = useTransform(smoothPtrY, [-0.5, 0.5], [7, -7]);

  // Subtle halo ring counter-rotation on scroll
  const ringRotate = useTransform(smoothScroll, [0, 1], [-12, 24]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ptrX.set((e.clientX - rect.left) / rect.width - 0.5);
    ptrY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    ptrX.set(0);
    ptrY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex flex-col items-center justify-center select-none perspective-stage py-4"
    >
      {/* Cinematic warm sunlit studio backlight glow */}
      <div
        className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[370px] lg:h-[370px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 178, 88, 0.24) 0%, rgba(255, 224, 180, 0.1) 46%, rgba(255, 255, 255, 0) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Delicate architectural champagne-brass orbital ring echoing the Citraaha kiosk halo */}
      <motion.div
        style={prefersReducedMotion ? undefined : { rotate: ringRotate }}
        className="pointer-events-none absolute w-[250px] h-[250px] sm:w-[310px] sm:h-[310px] lg:w-[365px] lg:h-[365px] rounded-full border border-[#B08D57]/30"
        aria-hidden="true"
      />

      {/* Scroll-controlled 3D camera rig */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: camX,
                y: camY,
                scale: camScale,
                rotateX: camRotateX,
                rotateY: camRotateY,
                rotateZ: camRotateZ,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative z-10 will-change-transform"
      >
        {/* Pointer micro-tilt rig */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: ptrRotateX,
                  rotateY: ptrRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative"
        >
          {/* Continuous slow weightless float + gentle axial breath */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -12, 0],
                    rotateZ: [-2.5, 3, -2.5],
                    rotateY: [-5, 5, -5],
                  }
            }
            transition={{
              duration: 7.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-[225px] h-[225px] sm:w-[275px] sm:h-[275px] lg:w-[330px] lg:h-[330px] flex items-center justify-center will-change-transform"
          >
            {!imgError ? (
              <img
                src={VALENCIA_3D_IMAGE_URL}
                alt="Photorealistic floating 3D Valencia orange glistening with fresh water dewdrops and emerald citrus leaves"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_18px_28px_rgba(180,82,10,0.14)]"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(circle at 50% 50%, black 66%, transparent 98%)',
                  maskImage: 'radial-gradient(circle at 50% 50%, black 66%, transparent 98%)',
                }}
              />
            ) : (
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-[#FFB046] via-[#F58220] to-[#CC4E00]" />
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Reactive soft studio floor contact shadow beneath the levitating orange */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scaleX: [1, 0.86, 1],
                opacity: [0.34, 0.2, 0.34],
              }
        }
        transition={{
          duration: 7.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none mt-2 w-[140px] sm:w-[170px] lg:w-[195px] h-5 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(120, 62, 16, 0.42) 0%, rgba(120, 62, 16, 0.12) 52%, transparent 78%)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
