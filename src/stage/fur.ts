import * as THREE from 'three';
import { MARKINGS } from './animals';

/** How much of the fur is drawn: 1 is all its layers. The same for all fur. */
const share = { value: 1 };
const drawn = (layers: number) => Math.max(1, Math.floor(layers * share.value + 0.5));

export function thinFur(to: number) {
  if (to === share.value) return;
  share.value = to;
  for (const shape of furry.values()) shape.instanceCount = drawn(shape.userData.layers);
}

const furry = new Map<THREE.BufferGeometry, THREE.InstancedBufferGeometry>();

/** Fur is drawn as thin copies of the skin, one above the other, each keeping only the dots where a hair passes through it.
 * This is the same shape, drawn once for each of those layers in one go. */
export function furShape(skin: THREE.BufferGeometry, layers: number) {
  let shape = furry.get(skin);
  if (!shape) {
    shape = new THREE.InstancedBufferGeometry();
    shape.setIndex(skin.index);
    for (const [name, values] of Object.entries(skin.attributes)) shape.setAttribute(name, values);
    shape.userData.layers = layers;
    shape.instanceCount = drawn(layers);
    furry.set(skin, shape);
    skin.addEventListener('dispose', () => furry.delete(skin));
  }
  return shape;
}

type FurLook = {
  /** How far the hairs stand out, and how many are side by side, in the units of the shape they grow on. */
  length: number;
  fine: number;
  /** As many as its shape has. */
  layers: number;
  /** For a shape one unit high that is drawn this much longer. */
  stretch?: number;
  /** Hair is short under a top, between two heights, and under a hat, above the third. */
  under?: [number, number, number];
  /** And around the face: how high it is, half its width and half its height. */
  face?: [number, number, number];
  /** Which markings of an animal, or 0 for one plain colour. */
  marks?: number;
};

export type Fur = THREE.MeshStandardMaterial & { below: { value: number } };

export function furPaint(color: number, { length, fine, layers, stretch = 1, under = [9e3, 9e3, 9e3], face = [9e3, 1, 1], marks = 0 }: FurLook): Fur {
  /** Only what is lower than this has hair: the arm under a glove. */
  const below = { value: 9e3 };
  // Soft edges come from the same smoothing that the rest of the picture has.
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 1, alphaToCoverage: true }) as Fur;
  paint.below = below;
  paint.customProgramCacheKey = () => 'fur';
  paint.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { furLength: { value: length }, furFine: { value: fine }, furLayers: { value: layers }, furShare: share, furStretch: { value: stretch }, furBelow: below,
      furUnder: { value: new THREE.Vector3(...under) }, furFace: { value: new THREE.Vector3(...face) }, furMarks: { value: marks } });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float furLength; uniform float furLayers; uniform float furShare; uniform float furStretch; uniform vec3 furUnder; uniform vec3 furFace; varying vec3 root; varying float up;`)
      .replace('#include <begin_vertex>', `
        root = position;
        up = float(gl_InstanceID + 1) / max(1., floor(furLayers * furShare + .5));
        // Every tuft leans its own way, and all hang down a little.
        vec3 lean = vec3(sin(position.y * 9. + position.z * 5.), -.75, sin(position.x * 8. + position.y * 4.)) * .55;
        float y = position.y;
        float covered = max(smoothstep(furUnder.x - .02, furUnder.x + .06, y) * (1. - smoothstep(furUnder.y - .06, furUnder.y + .02, y)), smoothstep(furUnder.z - .02, furUnder.z + .06, y));
        float clear = position.z > 0. ? 1. - smoothstep(.7, 1.3, length(vec2(position.x / furFace.y, (y - furFace.x) / furFace.z))) : 0.;
        vec3 grown = furLength * (1. - .9 * covered) * (1. - .6 * clear) * (normal * up + lean * up * up);
        vec3 transformed = position + grown / vec3(1., furStretch, 1.);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float furFine; uniform float furStretch; uniform float furBelow; uniform int furMarks; varying vec3 root; varying float up;
        ${MARKINGS}
        float dice(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if (root.y > furBelow) discard;
        // The nearest hair: one in every little cube, thinner towards its tip.
        vec3 at = root * vec3(1., furStretch, 1.) * furFine;
        vec3 cell = floor(at);
        float tall = .4 + .6 * dice(cell);
        float away = length(fract(at) - .5 - .3 * (vec3(dice(cell + 7.), dice(cell + 13.), dice(cell + 29.)) - .5));
        float thick = .76 * (1. - .6 * up / tall);
        float blur = clamp(length(fwidth(at)) * .5, .05, .5);
        diffuseColor.a = up > tall ? 0. : smoothstep(thick + blur, thick - blur, away);
        if (diffuseColor.a < .1) discard;
        diffuseColor.rgb = markings(furMarks, root, diffuseColor.rgb);
        diffuseColor.rgb *= mix(.58, 1.14, up) * (.9 + .2 * dice(cell + 3.));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        // Light shines through the tips around the edge.
        float edge = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.4);
        totalEmissiveRadiance += edge * up * mix(diffuseColor.rgb, vec3(1.), .25) * .45;`);
  };
  return paint;
}

/** The skin under that fur, in the same colours but darker, like the roots. */
export function hidePaint(marks: number) {
  const paint = new THREE.MeshStandardMaterial({ roughness: 1 });
  paint.customProgramCacheKey = () => 'hide';
  paint.onBeforeCompile = (shader) => {
    shader.uniforms.furMarks = { value: marks };
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 root;').replace('#include <begin_vertex>', '#include <begin_vertex>\nroot = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nuniform int furMarks; varying vec3 root;\n${MARKINGS}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = markings(furMarks, root, diffuseColor.rgb) * .62;');
  };
  return paint;
}
