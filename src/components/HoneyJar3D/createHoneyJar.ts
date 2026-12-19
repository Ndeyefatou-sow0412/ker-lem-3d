import * as THREE from 'three';
import { createJarTextures, type JarTextureSet } from './createJarTextures';

/** Exact world-space height of the procedural jar rig (y: -1.32 .. +1.465). */
export const JAR_MODEL_HEIGHT = 2.785;

export interface HoneyJarRig {
  root: THREE.Group;
  lidGroup: THREE.Group;
  sealMesh: THREE.Mesh;
  dipperGroup: THREE.Group;
  explosionGroup: THREE.Group;
  explosionParticles: Array<{
    mesh: THREE.Mesh;
    dir: THREE.Vector3;
    baseScale: number;
    spin: THREE.Vector3;
    phase: number;
  }>;
  glowSprite: THREE.Sprite;
  interiorGlowMat: THREE.SpriteMaterial;
  setOpacity: (opacity: number) => void;
  refreshTexturesWithLogo: (logoImg: HTMLImageElement) => void;
  dispose: () => void;
}

export function createHoneyJar(logoImg: HTMLImageElement | null): HoneyJarRig {
  let textures: JarTextureSet = createJarTextures(logoImg);

  const root = new THREE.Group();
  const disposables: Array<{ dispose: () => void }> = [];
  const opacityMaterials: Array<{ mat: THREE.Material; baseOpacity: number }> = [];

  const trackMat = <T extends THREE.Material>(mat: T, baseOpacity = 1): T => {
    opacityMaterials.push({ mat, baseOpacity });
    disposables.push(mat);
    return mat;
  };
  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    disposables.push(geo);
    return geo;
  };

  // --- Materials ---
  const honeyMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C86D0A'),
      emissive: new THREE.Color('#6B2C03'),
      emissiveIntensity: 0.28,
      roughness: 0.14,
      metalness: 0.0,
      transmission: 0.38,
      thickness: 1.4,
      ior: 1.49,
      clearcoat: 0.85,
      clearcoatRoughness: 0.1,
      transparent: true,
      opacity: 0.96,
    }),
    0.96
  );

  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF7E8'),
      roughness: 0.08,
      metalness: 0.02,
      transmission: 0.65,
      transparent: true,
      opacity: 0.34,
      ior: 1.52,
      thickness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.9,
      depthWrite: false,
    }),
    0.34
  );

  const baseGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D99A3B'),
      roughness: 0.18,
      metalness: 0.0,
      bumpMap: textures.bottomBump,
      bumpScale: 0.04,
      transparent: true,
      opacity: 0.72,
      clearcoat: 0.9,
    }),
    0.72
  );

  const frontLabelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.frontLabel,
      roughness: 0.58,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const backLabelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.backLabel,
      roughness: 0.62,
      metalness: 0.05,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.032,
      roughness: 0.62,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const dipperWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.022,
      color: new THREE.Color('#E8CCA4'),
      roughness: 0.54,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const lidStickerMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.lidSticker,
      roughness: 0.52,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const sealMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.sealStrip,
      roughness: 0.65,
      metalness: 0.02,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const glassThreadMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF4DE'),
      roughness: 0.14,
      metalness: 0.04,
      transparent: true,
      opacity: 0.58,
      clearcoat: 0.9,
    }),
    0.58
  );

  // --- Honey Core ---
  const honeyProfile = [
    new THREE.Vector2(0.0, -1.14),
    new THREE.Vector2(0.72, -1.14),
    new THREE.Vector2(0.84, -1.0),
    new THREE.Vector2(0.88, -0.78),
    new THREE.Vector2(0.88, 0.54),
    new THREE.Vector2(0.82, 0.72),
    new THREE.Vector2(0.66, 0.84),
    new THREE.Vector2(0.0, 0.84),
  ];
  const honeyMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(honeyProfile, 56)), honeyMat);
  root.add(honeyMesh);

  // Rich golden meniscus shimmer at top of honey
  const meniscusGeo = trackGeo(new THREE.CircleGeometry(0.65, 48));
  meniscusGeo.rotateX(-Math.PI / 2);
  const meniscusMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5B321'),
      emissive: new THREE.Color('#9E5005'),
      emissiveIntensity: 0.42,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    }),
    0.92
  );
  const meniscusMesh = new THREE.Mesh(meniscusGeo, meniscusMat);
  meniscusMesh.position.y = 0.845;
  root.add(meniscusMesh);

  // --- Outer Glass Vessel ---
  const glassProfile = [
    new THREE.Vector2(0.0, -1.32),
    new THREE.Vector2(0.76, -1.32),
    new THREE.Vector2(0.92, -1.16),
    new THREE.Vector2(0.95, -0.92),
    new THREE.Vector2(0.95, 0.58),
    new THREE.Vector2(0.9, 0.76),
    new THREE.Vector2(0.74, 0.92),
    new THREE.Vector2(0.68, 1.02),
    new THREE.Vector2(0.68, 1.24),
    new THREE.Vector2(0.73, 1.28),
  ];
  const glassMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(glassProfile, 60)), glassMat);
  root.add(glassMesh);

  // Thick ribbed glass bottom disc
  const bottomDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.91, 0.78, 0.2, 48)),
    baseGlassMat
  );
  bottomDisc.position.y = -1.21;
  root.add(bottomDisc);

  // Threaded glass neck rings
  const threadRingGeo = trackGeo(new THREE.TorusGeometry(0.71, 0.024, 12, 48));
  threadRingGeo.rotateX(Math.PI / 2);
  [1.04, 1.13, 1.21].forEach((y) => {
    const ring = new THREE.Mesh(threadRingGeo, glassThreadMat);
    ring.position.y = y;
    root.add(ring);
  });

  // --- Front & Back Labels ---
  const frontArc = Math.PI * 0.86;
  const frontLabelGeo = trackGeo(
    new THREE.CylinderGeometry(0.962, 0.962, 1.22, 48, 1, true, -frontArc / 2, frontArc)
  );
  const frontLabelMesh = new THREE.Mesh(frontLabelGeo, frontLabelMat);
  frontLabelMesh.position.y = -0.14;
  root.add(frontLabelMesh);

  const backArc = Math.PI * 0.64;
  const backLabelGeo = trackGeo(
    new THREE.CylinderGeometry(
      0.961,
      0.961,
      1.08,
      40,
      1,
      true,
      Math.PI - backArc / 2,
      backArc
    )
  );
  const backLabelMesh = new THREE.Mesh(backLabelGeo, backLabelMat);
  backLabelMesh.position.y = -0.14;
  root.add(backLabelMesh);

  // --- Turned Wooden Lid Group ---
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 1.18, 0);

  const lidProfile = [
    new THREE.Vector2(0.0, 0.285),
    new THREE.Vector2(0.68, 0.285),
    new THREE.Vector2(0.77, 0.255),
    new THREE.Vector2(0.81, 0.19),
    new THREE.Vector2(0.81, -0.05),
    new THREE.Vector2(0.76, -0.11),
    new THREE.Vector2(0.68, -0.11),
  ];
  const lidMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(lidProfile, 60)), woodMat);
  lidGroup.add(lidMesh);

  // Inner cork / underside ring
  const lidInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8E5D30'),
      roughness: 0.78,
      metalness: 0.0,
      transparent: true,
      opacity: 1,
    }),
    1
  );
  const lidBottomCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.69, 0.69, 0.06, 48)),
    lidInnerMat
  );
  lidBottomCap.position.y = -0.07;
  lidGroup.add(lidBottomCap);

  // Cream top seal sticker with official Kër Lem logo
  const lidStickerGeo = trackGeo(new THREE.CircleGeometry(0.56, 48));
  lidStickerGeo.rotateX(-Math.PI / 2);
  const lidStickerMesh = new THREE.Mesh(lidStickerGeo, lidStickerMat);
  lidStickerMesh.position.y = 0.289;
  lidGroup.add(lidStickerMesh);

  root.add(lidGroup);

  // --- Tamper-evident paper seal strip spanning lid to shoulder ---
  const sealCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.475, 0.25),
    new THREE.Vector3(0, 1.475, 0.66),
    new THREE.Vector3(0, 1.38, 0.822),
    new THREE.Vector3(0, 1.07, 0.822),
    new THREE.Vector3(0, 0.82, 0.91),
    new THREE.Vector3(0, 0.49, 0.968),
  ]);
  const sealPoints = sealCurve.getPoints(24);
  const sealWidth = 0.21;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  sealPoints.forEach((p, idx) => {
    const v = idx / (sealPoints.length - 1);
    positions.push(-sealWidth / 2, p.y, p.z);
    positions.push(sealWidth / 2, p.y, p.z);
    uvs.push(0, 1 - v);
    uvs.push(1, 1 - v);
    if (idx < sealPoints.length - 1) {
      const a = idx * 2;
      indices.push(a, a + 1, a + 2);
      indices.push(a + 1, a + 3, a + 2);
    }
  });
  const sealGeo = trackGeo(new THREE.BufferGeometry());
  sealGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  sealGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  sealGeo.setIndex(indices);
  sealGeo.computeVertexNormals();
  const sealMesh = new THREE.Mesh(sealGeo, sealMat);
  root.add(sealMesh);

  // --- Wooden Honey Dipper (emerges on Scene 6) ---
  const dipperGroup = new THREE.Group();
  dipperGroup.position.set(0.18, 1.68, 0.05);
  dipperGroup.rotation.set(0.18, 0.2, -0.46);
  dipperGroup.visible = false;

  const handle = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.055, 0.042, 1.75, 20)),
    dipperWoodMat
  );
  handle.position.y = 0.35;
  dipperGroup.add(handle);

  const headGroup = new THREE.Group();
  headGroup.position.y = -0.62;
  const discSizes = [0.16, 0.2, 0.215, 0.2, 0.16];
  discSizes.forEach((r, idx) => {
    const disc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(r, r, 0.055, 24)),
      dipperWoodMat
    );
    disc.position.y = (idx - 2) * 0.088;
    headGroup.add(disc);
  });
  dipperGroup.add(headGroup);

  // Hanging golden honey drop from dipper tip
  const dropMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5B321'),
      emissive: new THREE.Color('#9E5005'),
      emissiveIntensity: 0.35,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.94,
    }),
    0.94
  );
  const drip = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.095, 20, 16)), dropMat);
  drip.scale.set(0.88, 1.42, 0.88);
  drip.position.set(0, -0.98, 0);
  dipperGroup.add(drip);

  root.add(dipperGroup);

  // --- Honey Explosion Splash Particles (Scene 5) ---
  const explosionGroup = new THREE.Group();
  explosionGroup.visible = false;
  const explosionParticles: HoneyJarRig['explosionParticles'] = [];

  const dropletMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5B321'),
      emissive: new THREE.Color('#9E4A05'),
      emissiveIntensity: 0.36,
      roughness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    }),
    0.92
  );
  const sharedDropGeo = trackGeo(new THREE.SphereGeometry(0.09, 14, 12));

  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const elev = (Math.sin(i * 1.9) * 0.55 + 0.18) * 1.1;
    const dist = 1.35 + (i % 5) * 0.28;
    const dir = new THREE.Vector3(Math.cos(angle) * dist, elev, Math.sin(angle) * dist * 0.72);
    const baseScale = 0.45 + (i % 4) * 0.24;
    const mesh = new THREE.Mesh(sharedDropGeo, dropletMat);
    mesh.scale.setScalar(baseScale);
    explosionGroup.add(mesh);
    explosionParticles.push({
      mesh,
      dir,
      baseScale,
      spin: new THREE.Vector3((i % 3) * 0.4, (i % 5) * 0.3, (i % 2) * 0.5),
      phase: i * 0.7,
    });
  }
  root.add(explosionGroup);

  // --- Soft Ground Contact Shadow ---
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(3.2, 3.2));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.shadowTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
    0.65
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = -1.35;
  root.add(shadowPlane);

  // --- Warm Opening / Explosion Glow Sprite ---
  const interiorGlowMat = trackMat(
    new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: new THREE.Color('#FFD166'),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    1
  );
  const glowSprite = new THREE.Sprite(interiorGlowMat);
  glowSprite.position.set(0, 1.05, -0.35);
  glowSprite.scale.set(4.2, 4.2, 1);
  root.add(glowSprite);

  const setOpacity = (opacity: number) => {
    const clamped = Math.max(0, Math.min(1, opacity));
    root.visible = clamped > 0.01;
    opacityMaterials.forEach(({ mat, baseOpacity }) => {
      if (mat === interiorGlowMat) return;
      mat.opacity = baseOpacity * clamped;
    });
  };

  const refreshTexturesWithLogo = (newLogo: HTMLImageElement) => {
    const prev = textures;
    textures = createJarTextures(newLogo);

    frontLabelMat.map = textures.frontLabel;
    backLabelMat.map = textures.backLabel;
    lidStickerMat.map = textures.lidSticker;
    sealMat.map = textures.sealStrip;
    woodMat.map = textures.woodAlbedo;
    woodMat.bumpMap = textures.woodBump;
    dipperWoodMat.map = textures.woodAlbedo;
    dipperWoodMat.bumpMap = textures.woodBump;
    baseGlassMat.bumpMap = textures.bottomBump;
    shadowMat.map = textures.shadowTexture;
    interiorGlowMat.map = textures.glowSprite;

    frontLabelMat.needsUpdate = true;
    backLabelMat.needsUpdate = true;
    lidStickerMat.needsUpdate = true;
    sealMat.needsUpdate = true;
    woodMat.needsUpdate = true;
    dipperWoodMat.needsUpdate = true;
    baseGlassMat.needsUpdate = true;
    shadowMat.needsUpdate = true;
    interiorGlowMat.needsUpdate = true;

    prev.dispose();
  };

  return {
    root,
    lidGroup,
    sealMesh,
    dipperGroup,
    explosionGroup,
    explosionParticles,
    glowSprite,
    interiorGlowMat,
    setOpacity,
    refreshTexturesWithLogo,
    dispose: () => {
      textures.dispose();
      disposables.forEach((d) => d.dispose());
    },
  };
}
