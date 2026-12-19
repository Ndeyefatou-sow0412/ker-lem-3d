import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface FamilySceneProps {
  tier: ViewportTier;
}

/**
 * Photographie plein écran — bloc texte calé strictement à droite (x > 64 %),
 * hors de la famille et du pot (x ≈ 55,3–62,2 %).
 */
export const FamilyScene: React.FC<FamilySceneProps> = ({ tier }) => {
  return (
    <section
      id="family"
      data-scene-index="3"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
    >
      <div
        data-jar-anchor="family"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.family}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(270deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.64) 24%, rgba(46, 20, 6, 0.08) 38%, rgba(46, 20, 6, 0) 46%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.48) 38%, rgba(46, 20, 6, 0) 62%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] justify-start px-5 sm:px-8 lg:justify-end lg:px-12 xl:pr-24">
        <div className="scene-copy-reveal max-w-[300px] lg:max-w-[310px] xl:max-w-[360px]">
          <h2
            className="font-display text-balance font-bold leading-[1.04] tracking-[-0.028em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.15rem, 3.4vw, 3.3rem)' }}
          >
            Le goût du partage.
          </h2>

          <p className="mt-4 text-sm font-normal leading-[1.64] text-[#F5E5D8]/90 sm:text-[15px]">
            En cuisine, au petit-déjeuner ou au goûter, Kër Lem accompagne les moments que
            l’on aime partager.
          </p>

          <p className="mt-3 text-[13px] font-normal leading-[1.65] text-[#F5E5D8]/76">
            Dans la chaleur de la cuisine familiale, les mains préparent, versent et
            transmettent le goût des choses sincères.
          </p>
        </div>
      </div>
    </section>
  );
};
