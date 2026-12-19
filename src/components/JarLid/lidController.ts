import type * as THREE from 'three';

function smooth(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Coordinates the turned wooden lid unscrewing/lift and paper seal release
 * for both the opening reveal sequence and the open-jar natural scene.
 */
export function applyLidState(
  lidGroup: THREE.Group,
  sealMesh: THREE.Mesh,
  openingProgress: number,
  sceneLidOpen: number
): void {
  const openAmount = Math.max(smooth(openingProgress), smooth(sceneLidOpen));

  // First unscrews slightly while rising, then glides clear above the neck
  const lift = smooth(Math.min(1, openAmount * 1.15));
  const driftX = openAmount * 0.58;
  const driftY = 1.18 + lift * 1.25;
  const driftZ = openAmount * 0.14;

  lidGroup.position.set(driftX, driftY, driftZ);
  lidGroup.rotation.y = openAmount * Math.PI * 1.65;
  lidGroup.rotation.z = -openAmount * 0.24;
  lidGroup.rotation.x = openAmount * 0.14;

  // Release tamper-evident paper seal as soon as the lid starts turning
  const sealFade = 1 - smooth(openAmount * 2.8);
  sealMesh.visible = sealFade > 0.02;
  const mat = sealMesh.material as THREE.MeshStandardMaterial;
  if (mat && 'opacity' in mat) {
    mat.opacity = sealFade;
  }
}
