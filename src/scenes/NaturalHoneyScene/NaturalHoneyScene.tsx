import React from 'react';
import { BRAND_COMMITMENTS, SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface NaturalHoneySceneProps {
  tier: ViewportTier;
}

/**
 * Photographie studio plein écran du pot ouvert — récit calé hors du couvercle (x < 30 %)
 * et engagements calés à droite (x > 69 %), sans numérotation.
 */
export const NaturalHoneyScene: React.FC<NaturalHoneySceneProps> = ({ tier }) => {
  return (
    <section
      id="natural"
      data-scene-index="5"
      className="relative flex min-h-screen overflow-hidden bg-[#341707] text-[#F5E5D8]"
    >
      <div
        data-jar-anchor="natural"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.natural}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.58) 23%, rgba(46, 20, 6, 0) 31%, rgba(46, 20, 6, 0) 69%, rgba(46, 20, 6, 0.58) 77%, rgba(36, 15, 4, 0.9) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.28) 28%, rgba(46, 20, 6, 0) 48%, rgba(46, 20, 6, 0.28) 70%, rgba(36, 15, 4, 0.92) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-10 px-5 pt-24 pb-10 sm:px-8 lg:flex-row lg:items-center lg:px-12 lg:py-24 xl:pr-20">
        {/* Flanc gauche : titre en Inter + sous-texte lisible (< 30 %) */}
        <div className="scene-copy-reveal max-w-[290px] xl:max-w-[340px]">
          <h2
            className="font-display text-balance font-bold leading-[1.04] tracking-[-0.028em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.1rem, 3.2vw, 3.15rem)' }}
          >
            Une richesse naturelle.
          </h2>

          <p className="mt-4 text-sm font-normal leading-[1.64] text-[#F5E5D8]/90 sm:text-[15px]">
            Une matière généreuse, une couleur ambrée et toute l’authenticité d’un miel
            issu de Tambacounda.
          </p>

          <p className="mt-3 text-[13px] font-normal leading-[1.62] text-[#F5E5D8]/76">
            Texture onctueuse, transparence lumineuse et goût sincère sans chauffe
            excessive.
          </p>
        </div>

        {/* Flanc droit : engagements confirmés sans numéros (> 69 %) */}
        <div className="scene-copy-reveal w-full max-w-[280px] divide-y divide-[#F5E5D8]/20 border-y border-[#F5E5D8]/20 lg:mt-20 xl:max-w-[320px]">
          {BRAND_COMMITMENTS.map((item) => (
            <div key={item.title} className="py-3.5">
              <h3 className="font-display text-[15px] font-semibold text-[#F5E5D8]">
                {item.title}
              </h3>
              <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#F5E5D8]/80">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
