import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  OFFICIAL_LOGO_URL,
  PHOTO_JAR_ANCHORS,
} from '../../assets/assetRegistry';
import {
  evaluateScrollJarPose,
  type DynamicAnchors,
  type JarPose,
  type WorldAnchor,
} from '../../animations/jarTransitions';
import { applyLidState } from '../JarLid/lidController';
import { createHoneyJar, JAR_MODEL_HEIGHT } from './createHoneyJar';
import type { SceneTelemetryState, ViewportTier } from '../../types/kerLem';

const CAMERA_FOV = 34;
const CAMERA_Z = 8.6;

interface HoneyJar3DProps {
  telemetryRef: React.MutableRefObject<SceneTelemetryState>;
  tier: ViewportTier;
  reducedMotion: boolean;
  onReady: () => void;
}

function parseObjectPosition(posStr: string): [number, number] {
  const parts = posStr.trim().split(/\s+/);
  const parse = (tok?: string): number => {
    if (!tok) return 0.5;
    if (tok === 'left' || tok === 'top') return 0;
    if (tok === 'right' || tok === 'bottom') return 1;
    if (tok === 'center') return 0.5;
    if (tok.endsWith('%')) return parseFloat(tok) / 100;
    return 0.5;
  };
  return [parse(parts[0]), parse(parts[1] ?? parts[0])];
}

function projectToWorld(
  viewportX: number,
  viewportY: number,
  targetPixelHeight: number,
  vw: number,
  vh: number,
  rotY: number,
  rotZ: number
): WorldAnchor {
  const halfH = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV * 0.5)) * CAMERA_Z;
  const halfW = halfH * (vw / Math.max(1, vh));

  const ndcX = (viewportX / Math.max(1, vw)) * 2 - 1;
  const ndcY = 1 - (viewportY / Math.max(1, vh)) * 2;
  const worldHeight = (targetPixelHeight / Math.max(1, vh)) * (halfH * 2);

  return {
    x: ndcX * halfW,
    y: ndcY * halfH,
    z: 0,
    scale: worldHeight / JAR_MODEL_HEIGHT,
    rotY,
    rotZ,
  };
}

function measureAnchor(
  anchorId: keyof DynamicAnchors,
  tier: ViewportTier
): WorldAnchor | undefined {
  const container = document.querySelector<HTMLElement>(`[data-jar-anchor="${anchorId}"]`);
  if (!container) return undefined;
  const rect = container.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return undefined;

  const cfg = PHOTO_JAR_ANCHORS[anchorId][tier];
  const img = container.querySelector<HTMLImageElement>('img');

  let drawLeft = rect.left;
  let drawTop = rect.top;
  let drawW = rect.width;
  let drawH = rect.height;

  // Match CSS object-cover geometry exactly so the 3D jar locks onto the photographed jar
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = rect.width / rect.height;
    const [posX, posY] = parseObjectPosition(getComputedStyle(img).objectPosition || '50% 50%');

    if (imgRatio > boxRatio) {
      drawH = rect.height;
      drawW = drawH * imgRatio;
      drawLeft = rect.left - (drawW - rect.width) * posX;
    } else {
      drawW = rect.width;
      drawH = drawW / imgRatio;
      drawTop = rect.top - (drawH - rect.height) * posY;
    }
  }

  const vpX = drawLeft + cfg.xPct * drawW;
  const vpY = drawTop + cfg.yPct * drawH;
  const targetPxH = cfg.heightPct * drawH;

  return projectToWorld(
    vpX,
    vpY,
    targetPxH,
    window.innerWidth,
    window.innerHeight,
    cfg.rotY,
    cfg.rotZ
  );
}

/**
 * Moteur WebGL unique — un seul pot Kër Lem procédural traverse les 7 scènes
 * en se recalant exactement sur le pot photographié grâce au calcul object-cover.
 */
export const HoneyJar3D: React.FC<HoneyJar3DProps> = ({
  telemetryRef,
  tier,
  reducedMotion,
  onReady,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const tierRef = useRef<ViewportTier>(tier);
  const reducedRef = useRef<boolean>(reducedMotion);

  tierRef.current = tier;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onReady();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, vw / Math.max(1, vh), 0.1, 40);
    camera.position.set(0, 0, CAMERA_Z);

    // Subtle HDR studio environment for warm glass & wood highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    // Warm 3-point lighting matching Tambacounda golden daylight
    const ambient = new THREE.AmbientLight('#FFEAD2', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF3DC', 2.15);
    keyLight.position.set(4.6, 5.8, 6.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#F5B321', 1.55);
    rimLight.position.set(-5.2, 2.8, -3.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#F5E5D8', 0.85);
    fillLight.position.set(-4.0, -2.5, 4.5);
    scene.add(fillLight);

    // Initial procedural jar (immediately renders before logo decode finishes)
    const rig = createHoneyJar(null);
    scene.add(rig.root);

    // Load official Kër Lem logo and refresh canvas textures safely
    const logoImg = new Image();
    logoImg.referrerPolicy = 'no-referrer';
    let disposed = false;
    const applyLogoIfValid = () => {
      if (disposed) return;
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        rig.refreshTexturesWithLogo(logoImg);
      }
    };
    logoImg.addEventListener('load', applyLogoIfValid, { once: true });
    logoImg.addEventListener('error', () => {
      /* keep clean fallback emblem if logo fails to decode */
    });
    logoImg.src = OFFICIAL_LOGO_URL;
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      applyLogoIfValid();
    }

    const anchors: DynamicAnchors = {};
    const anchorIds: Array<keyof DynamicAnchors> = [
      'woman',
      'athlete',
      'family',
      'explosion',
      'natural',
      'welcome',
    ];

    const refreshAnchors = () => {
      const currentTier = tierRef.current;
      anchorIds.forEach((id) => {
        anchors[id] = measureAnchor(id, currentTier);
      });
    };

    const handleResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      refreshAnchors();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', refreshAnchors, { passive: true });

    const pose: JarPose = {
      x: 0,
      y: 0,
      z: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      scale: 1,
      lidOpen: 0,
      dipperAmount: 0,
      explosionAmount: 0,
      jarOpacity: 1,
      warmGlow: 0,
      ambientSpin: 0,
    };

    const smoothStep = (t: number) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };

    const clock = new THREE.Clock();
    let rafId = 0;
    let firstFrameDone = false;

    const renderFrame = () => {
      if (disposed || !renderer) return;
      const elapsed = clock.getElapsedTime();
      const state = telemetryRef.current;
      const currentTier = tierRef.current;
      const isDesktop = currentTier === 'desktop';
      const isMobile = currentTier === 'mobile';

      if (state.phase === 'loading') {
        rig.root.position.set(0, -0.18, 0.35);
        rig.root.rotation.set(0.08, Math.sin(elapsed * 0.45) * 0.14, 0);
        rig.root.scale.setScalar(isDesktop ? 0.92 : isMobile ? 0.62 : 0.78);
        rig.setOpacity(1);
        rig.dipperGroup.visible = false;
        rig.explosionGroup.visible = false;
        rig.interiorGlowMat.opacity = 0.12 + Math.sin(elapsed * 1.4) * 0.04;
        applyLidState(rig.lidGroup, rig.sealMesh, 0, 0);
      } else if (state.phase === 'opening') {
        const p = state.openingProgress;
        const heroX = isDesktop ? 2.1 : isMobile ? 0.0 : 1.15;
        const heroY = isDesktop ? -0.05 : isMobile ? -0.78 : -0.15;
        const heroScale = isDesktop ? 1.12 : isMobile ? 0.68 : 0.86;
        const settle = smoothStep((p - 0.35) / 0.65);

        rig.root.position.set(
          THREE.MathUtils.lerp(0, heroX, settle),
          THREE.MathUtils.lerp(-0.18, heroY, settle),
          THREE.MathUtils.lerp(0.35, 0.25, settle)
        );
        rig.root.rotation.set(
          THREE.MathUtils.lerp(0.08, 0.06, settle),
          THREE.MathUtils.lerp(0, -0.28, settle),
          THREE.MathUtils.lerp(0, -0.1, settle)
        );
        rig.root.scale.setScalar(
          THREE.MathUtils.lerp(isDesktop ? 0.92 : isMobile ? 0.62 : 0.78, heroScale, settle)
        );
        rig.setOpacity(1);
        rig.dipperGroup.visible = false;
        rig.explosionGroup.visible = false;

        // Lid unscrews & lifts while golden light blooms, then reseals gracefully at hero end
        const lidOpen = p < 0.72 ? smoothStep(p / 0.56) : 1 - smoothStep((p - 0.72) / 0.28);
        applyLidState(rig.lidGroup, rig.sealMesh, lidOpen, 0);
        rig.interiorGlowMat.opacity = Math.sin(Math.min(1, p) * Math.PI) * 0.72;
      } else {
        refreshAnchors();
        evaluateScrollJarPose(state.scrollScenePos, currentTier, anchors, pose);

        const breathY = reducedRef.current ? 0 : Math.sin(elapsed * 1.1) * 0.032;
        const spinOffset = reducedRef.current ? 0 : Math.sin(elapsed * 0.55) * 0.14 * pose.ambientSpin;

        rig.root.position.set(pose.x, pose.y + breathY, pose.z);
        rig.root.rotation.set(pose.rotX, pose.rotY + spinOffset, pose.rotZ);
        rig.root.scale.setScalar(pose.scale);
        rig.setOpacity(pose.jarOpacity);

        // Lid state (stays closed on Hero; opens smoothly on Scene 6)
        applyLidState(rig.lidGroup, rig.sealMesh, 0, pose.lidOpen);

        // Wooden honey dipper on Scene 6
        if (pose.dipperAmount > 0.02) {
          rig.dipperGroup.visible = true;
          rig.dipperGroup.position.set(
            0.18 + (1 - pose.dipperAmount) * 0.35,
            1.68 + (1 - pose.dipperAmount) * 0.95,
            0.05
          );
          rig.dipperGroup.rotation.z = -0.46 + Math.sin(elapsed * 1.2) * 0.03;
        } else {
          rig.dipperGroup.visible = false;
        }

        // Honey explosion splash droplets on Scene 5
        if (pose.explosionAmount > 0.02) {
          rig.explosionGroup.visible = true;
          const amt = pose.explosionAmount;
          rig.explosionParticles.forEach((pt) => {
            const floatOffset = Math.sin(elapsed * 1.8 + pt.phase) * 0.08;
            pt.mesh.position.set(
              pt.dir.x * amt,
              pt.dir.y * amt + floatOffset,
              pt.dir.z * amt
            );
            pt.mesh.scale.setScalar(pt.baseScale * amt);
            pt.mesh.rotation.set(
              elapsed * pt.spin.x,
              elapsed * pt.spin.y,
              elapsed * pt.spin.z
            );
          });
        } else {
          rig.explosionGroup.visible = false;
        }

        rig.interiorGlowMat.opacity = pose.warmGlow * 0.55;
      }

      renderer.render(scene, camera);

      if (!firstFrameDone) {
        firstFrameDone = true;
        onReady();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', refreshAnchors);
      logoImg.removeEventListener('load', applyLogoIfValid);
      envTarget.dispose();
      rig.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, [telemetryRef, onReady]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-screen w-screen"
    />
  );
};
