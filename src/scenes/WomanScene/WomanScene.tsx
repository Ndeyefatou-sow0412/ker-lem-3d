import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface WomanSceneProps {
  tier: ViewportTier;
}

/**
 * Photographie plein écran — bloc texte calé strictement à gauche (x < 40 %),
 * hors de la jeune femme et du pot posé sur la table (x ≈ 41,7–48,6 %).
 */
export const WomanScene: React.FC<WomanSceneProps> = ({ tier }) => {
  return (
    <section
      id="woman"
      data-scene-index="1"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
    >
      <div
        data-jar-anchor="woman"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.woman}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.62) 25%, rgba(46, 20, 6, 0.08) 38%, rgba(46, 20, 6, 0) 46%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.45) 38%, rgba(46, 20, 6, 0) 62%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="scene-copy-reveal max-w-[300px] lg:max-w-[330px] xl:max-w-[390px]">
          <h2
            className="font-display text-balance font-bold leading-[1.04] tracking-[-0.028em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.45rem)' }}
          >
            Le rituel du quotidien.
          </h2>

          <p className="mt-4 text-sm font-normal leading-[1.64] text-[#F5E5D8]/90 sm:text-[15px]">
            Une touche de miel pour des repas plus savoureux et des instants naturellement
            gourmands.
          </p>

          <p className="mt-3 text-[13px] font-normal leading-[1.65] text-[#F5E5D8]/76">
            Un filet versé sur une salade croquante, des fruits de saison ou une tartine
            chaude : le geste simple qui réchauffe la table chaque jour.
          </p>
        </div>
      </div>
    </section>
  );
};
