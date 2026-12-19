import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface HoneyExplosionSceneProps {
  tier: ViewportTier;
}

/**
 * Photographie 2K de la vague de miel plein écran — texte calé à gauche
 * (le pot Kër Lem se situe entre x ≈ 58,6 % et 79,2 %).
 */
export const HoneyExplosionScene: React.FC<HoneyExplosionSceneProps> = ({ tier }) => {
  return (
    <section
      id="explosion"
      data-scene-index="4"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#241004] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
    >
      <div
        data-jar-anchor="explosion"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.explosion}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(30, 13, 3, 0.92) 0%, rgba(36, 16, 4, 0.66) 28%, rgba(36, 16, 4, 0.14) 46%, rgba(36, 16, 4, 0) 58%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(30, 13, 3, 0.9) 0%, rgba(36, 16, 4, 0.45) 38%, rgba(36, 16, 4, 0) 60%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="scene-copy-reveal max-w-[320px] lg:max-w-[390px] xl:max-w-[420px]">
          <h2
            className="font-display text-balance font-bold leading-[1.03] tracking-[-0.028em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.6rem)' }}
          >
            L’explosion de miel.
          </h2>

          <p className="mt-4 text-sm font-normal leading-[1.66] text-[#F5E5D8]/90 sm:text-[15px]">
            Le miel se déploie en une vague généreuse autour du pot intact. Une matière
            vivante, lumineuse et ambrée, saisie en plein mouvement.
          </p>

          <p className="mt-3 text-[13px] font-normal leading-[1.65] text-[#F5E5D8]/76">
            Sans artifice ni transformation excessive : toute l’intensité aromatique
            récoltée au cœur de Tambacounda.
          </p>
        </div>
      </div>
    </section>
  );
};
