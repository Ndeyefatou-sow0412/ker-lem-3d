import type { ViewportTier } from '../types/kerLem';

export interface JarPose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  lidOpen: number;
  dipperAmount: number;
  explosionAmount: number;
  jarOpacity: number;
  warmGlow: number;
  ambientSpin: number;
}

export interface WorldAnchor {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY: number;
  rotZ: number;
}

export interface DynamicAnchors {
  woman?: WorldAnchor;
  athlete?: WorldAnchor;
  family?: WorldAnchor;
  explosion?: WorldAnchor;
  natural?: WorldAnchor;
  welcome?: WorldAnchor;
}

function smooth(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function evaluateScrollJarPose(
  scenePos: number,
  tier: ViewportTier,
  anchors: DynamicAnchors,
  out: JarPose
): JarPose {
  const isDesktop = tier === 'desktop';
  const isMobile = tier === 'mobile';
  const heroX = isDesktop ? 2.1 : isMobile ? 0.0 : 1.15;
  const heroY = isDesktop ? -0.05 : isMobile ? -0.78 : -0.15;
  const heroScale = isDesktop ? 1.12 : isMobile ? 0.68 : 0.86;

  const wA: WorldAnchor = anchors.woman ?? {
    x: isDesktop ? -0.45 : 0,
    y: isDesktop ? -1.2 : 0,
    z: 0,
    scale: isDesktop ? 0.5 : 0.44,
    rotY: 0.06,
    rotZ: 0,
  };
  const aA: WorldAnchor = anchors.athlete ?? {
    x: isDesktop ? 2.6 : 0.5,
    y: isDesktop ? -0.9 : -0.2,
    z: 0,
    scale: isDesktop ? 0.92 : 0.54,
    rotY: -0.14,
    rotZ: 0,
  };
  const fA: WorldAnchor = anchors.family ?? {
    x: isDesktop ? 0.72 : 0,
    y: isDesktop ? -1.25 : -0.2,
    z: 0,
    scale: isDesktop ? 0.56 : 0.46,
    rotY: 0.05,
    rotZ: 0,
  };
  const eA: WorldAnchor = anchors.explosion ?? {
    x: isDesktop ? 1.65 : 0,
    y: isDesktop ? -0.15 : -0.1,
    z: 0,
    scale: isDesktop ? 1.12 : isMobile ? 0.72 : 0.9,
    rotY: -0.08,
    rotZ: 0,
  };
  const nA: WorldAnchor = anchors.natural ?? {
    x: isDesktop ? 0.0 : 0,
    y: isDesktop ? -0.55 : -0.2,
    z: 0,
    scale: isDesktop ? 0.92 : isMobile ? 0.68 : 0.82,
    rotY: 0.04,
    rotZ: 0,
  };
  const welA: WorldAnchor = anchors.welcome ?? {
    x: isDesktop ? -0.75 : 0,
    y: isDesktop ? -0.35 : -0.1,
    z: 0,
    scale: isDesktop ? 0.85 : isMobile ? 0.62 : 0.75,
    rotY: 0.02,
    rotZ: 0,
  };

  out.lidOpen = 0;
  out.dipperAmount = 0;
  out.explosionAmount = 0;
  out.jarOpacity = 1;
  out.warmGlow = 0;
  out.ambientSpin = 0.25;
  out.rotX = 0.06;

  if (scenePos < 1) {
    const t = smooth(scenePos);
    const arc = Math.sin(t * Math.PI);
    out.x = lerp(heroX, wA.x, t) - arc * (isDesktop ? 0.45 : 0.18);
    out.y = lerp(heroY, wA.y, t) + arc * (isDesktop ? 0.82 : 0.42);
    out.z = lerp(0.25, wA.z, t) + arc * 0.65;
    out.scale = lerp(heroScale, wA.scale, t);
    out.rotY = lerp(-0.28, Math.PI * 2 + wA.rotY, t);
    out.rotZ = lerp(-0.1, wA.rotZ, t) + arc * 0.14;
    out.rotX = lerp(0.08, 0.02, t) + arc * 0.12;
    out.ambientSpin = lerp(0.26, 0.0, Math.min(1, t * 1.4));
    if (scenePos > 0.78) {
      out.jarOpacity = 1 - smooth((scenePos - 0.78) / 0.16);
    }
    return out;
  }

  if (scenePos < 2) {
    const local = scenePos - 1;
    const t = smooth(local);
    const arc = Math.sin(t * Math.PI);
    out.x = lerp(wA.x, aA.x, t);
    out.y = lerp(wA.y, aA.y, t) + arc * (isDesktop ? 0.95 : 0.52);
    out.z = lerp(wA.z, aA.z, t) + arc * 0.85;
    out.scale = lerp(wA.scale, aA.scale, t) + arc * 0.18;
    out.rotY = lerp(wA.rotY, Math.PI * 2 + aA.rotY, t);
    out.rotZ = lerp(wA.rotZ, aA.rotZ, t) - arc * 0.12;
    out.rotX = 0.03 + arc * 0.14;
    out.ambientSpin = 0;
    if (local < 0.16) out.jarOpacity = smooth(local / 0.16);
    else if (local > 0.8) out.jarOpacity = 1 - smooth((local - 0.8) / 0.16);
    else out.jarOpacity = 1;
    return out;
  }

  if (scenePos < 3) {
    const local = scenePos - 2;
    const t = smooth(local);
    const arc = Math.sin(t * Math.PI);
    out.x = lerp(aA.x, fA.x, t);
    out.y = lerp(aA.y, fA.y, t) + arc * (isDesktop ? 0.88 : 0.45);
    out.z = lerp(aA.z, fA.z, t) + arc * 0.72;
    out.scale = lerp(aA.scale, fA.scale, t) + arc * 0.16;
    out.rotY = lerp(aA.rotY, Math.PI * 2 + fA.rotY, t);
    out.rotZ = lerp(aA.rotZ, fA.rotZ, t) + arc * 0.1;
    out.rotX = 0.03 + arc * 0.1;
    out.ambientSpin = 0;
    if (local < 0.16) out.jarOpacity = smooth(local / 0.16);
    else if (local > 0.8) out.jarOpacity = 1 - smooth((local - 0.8) / 0.16);
    else out.jarOpacity = 1;
    return out;
  }

  if (scenePos < 4) {
    const local = scenePos - 3;
    const t = smooth(local);
    const arc = Math.sin(t * Math.PI);
    out.x = lerp(fA.x, eA.x, t);
    out.y = lerp(fA.y, eA.y, t) + arc * 0.65;
    out.z = lerp(fA.z, 0.35, t) + arc * 0.45;
    out.scale = lerp(fA.scale, eA.scale, t);
    out.rotY = lerp(fA.rotY, Math.PI * 2 + eA.rotY, t);
    out.rotZ = lerp(fA.rotZ, eA.rotZ, t) - arc * 0.08;
    out.rotX = 0.04 + arc * 0.08;
    out.explosionAmount = Math.sin(Math.max(0, (local - 0.18) / 0.78) * Math.PI) * 0.95;
    out.warmGlow = out.explosionAmount * 0.8;
    out.ambientSpin = 0;
    if (local < 0.15) out.jarOpacity = smooth(local / 0.15);
    else if (local > 0.8) out.jarOpacity = 1 - smooth((local - 0.8) / 0.16);
    else out.jarOpacity = 1;
    return out;
  }

  if (scenePos < 5) {
    const local = scenePos - 4;
    const t = smooth(local);
    const arc = Math.sin(t * Math.PI);
    out.x = lerp(eA.x, nA.x, t);
    out.y = lerp(eA.y, nA.y, t) + arc * 0.48;
    out.z = lerp(0.25, nA.z, t) + arc * 0.4;
    out.scale = lerp(eA.scale, nA.scale, t);
    out.rotY = lerp(eA.rotY, nA.rotY, t);
    out.rotZ = 0;
    out.rotX = lerp(0.05, 0.12, t);
    out.explosionAmount = Math.max(0, 1 - smooth(local / 0.42)) * 0.65;
    out.lidOpen = smooth((local - 0.25) / 0.48);
    out.dipperAmount = smooth((local - 0.35) / 0.42) * (1 - smooth((local - 0.76) / 0.18));
    out.warmGlow = arc * 0.45;
    out.ambientSpin = 0;
    if (local < 0.16) out.jarOpacity = smooth(local / 0.16);
    else if (local > 0.8) out.jarOpacity = 1 - smooth((local - 0.8) / 0.16);
    else out.jarOpacity = 1;
    return out;
  }

  const local = Math.max(0, Math.min(1, scenePos - 5));
  const t = smooth(local);
  const arc = Math.sin(t * Math.PI);
  out.x = lerp(nA.x, welA.x, t);
  out.y = lerp(nA.y, welA.y, t) + arc * 0.45;
  out.z = lerp(nA.z, welA.z, t) + arc * 0.35;
  out.scale = lerp(nA.scale, welA.scale, t);
  out.rotY = lerp(nA.rotY, welA.rotY, t);
  out.rotZ = 0;
  out.rotX = lerp(0.12, 0.04, t);
  out.lidOpen = 1 - smooth(local / 0.45);
  out.dipperAmount = 0;
  out.warmGlow = 0;
  out.ambientSpin = 0;
  if (local < 0.16) out.jarOpacity = smooth(local / 0.16);
  else if (local > 0.76) out.jarOpacity = 1 - smooth((local - 0.76) / 0.18);
  else out.jarOpacity = 1;
  return out;
}
