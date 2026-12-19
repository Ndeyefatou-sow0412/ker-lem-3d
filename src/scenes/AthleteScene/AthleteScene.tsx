import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface AthleteSceneProps {
  tier: ViewportTier;
}

/**
 * Photographie plein écran — texte compact calé en haut à droite sur la paroi claire,
 * au-dessus du pot (y ≈ 44,5 %).
 */
export const AthleteScene: React.FC<AthleteSceneProps> = ({ tier }) => {
  return (
    <section
      id="athlete"
      data-scene-index="2"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-20 pb-16 text-[#F5E5D8] lg:pt-20 xl:pt-24"
    >
      <div
        data-jar-anchor="athlete"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.athlete}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'radial-gradient(ellipse 50% 52% at 86% 14%, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.5) 55%, rgba(46, 20, 6, 0) 86%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.45) 38%, rgba(46, 20, 6, 0) 60%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] justify-start px-5 sm:px-8 lg:justify-end lg:px-12 xl:pr-20">
        <div className="scene-copy-reveal max-w-[300px] lg:max-w-[360px] xl:max-w-[400px]">
          <h2
            className="font-display text-balance font-bold leading-[1.03] tracking-[-0.028em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.1rem, 3.2vw, 3.1rem)' }}
          >
            L’énergie au naturel.
          </h2>

          <p className="mt-3 text-sm font-normal leading-[1.58] text-[#F5E5D8]/90 sm:text-[15px]">
            Une douceur naturelle qui accompagne vos moments d’effort et de mouvement.
          </p>

          <p className="mt-2 hidden text-[13px] font-normal leading-[1.56] text-[#F5E5D8]/76 sm:block">
            Avant ou après la séance, dans un bol de yaourt ou une boisson tiède.
          </p>
        </div>
      </div>
    </section>
  );
};
