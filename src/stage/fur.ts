import * as THREE from 'three';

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

/** `length`: how far the hairs stand out. `fine`: hairs side by side. Both in the units of the shape they grow on.
 * `layers`: as many as its shape has. `head`: keep it short where the player's own hair goes over it. */
export function furPaint(color: number, { length, fine, layers, head = false }: { length: number; fine: number; layers: number; head?: boolean }) {
  // Soft edges come from the same smoothing that the rest of the picture has.
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 1, alphaToCoverage: true });
  paint.customProgramCacheKey = () => 'fur';
  paint.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { furLength: { value: length }, furFine: { value: fine }, furLayers: { value: layers }, furShare: share, furHead: { value: head ? 1 : 0 } });
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float furLength; uniform float furLayers; uniform float furShare; uniform float furHead; varying vec3 root; varying float up;`)
      .replace('#include <begin_vertex>', `
        root = position;
        up = float(gl_InstanceID + 1) / max(1., floor(furLayers * furShare + .5));
        // Every tuft leans its own way, and all hang down a little.
        vec3 lean = vec3(sin(position.y * 9. + position.z * 5.), -.75, sin(position.x * 8. + position.y * 4.)) * .55;
        // The hair on a head covers what is above a slope from the forehead to the neck.
        float covered = furHead * smoothstep(-.1, .06, dot(position, vec3(0., .88, -.48)));
        // Around the eyes it is short too.
        if (position.z > 0.) covered = max(covered, furHead * (1. - smoothstep(.17, .27, length(vec2(abs(position.x) - .25, position.y - .1)))));
        vec3 transformed = position + furLength * (1. - .85 * covered) * (normal * up + lean * up * up);`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float furFine; varying vec3 root; varying float up;
        float dice(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        // The nearest hair: one in every little cube, thinner towards its tip.
        vec3 at = root * furFine;
        vec3 cell = floor(at);
        float tall = .4 + .6 * dice(cell);
        float away = length(fract(at) - .5 - .3 * (vec3(dice(cell + 7.), dice(cell + 13.), dice(cell + 29.)) - .5));
        float thick = .76 * (1. - .6 * up / tall);
        float blur = clamp(length(fwidth(at)) * .5, .05, .5);
        diffuseColor.a = up > tall ? 0. : smoothstep(thick + blur, thick - blur, away);
        if (diffuseColor.a < .1) discard;
        diffuseColor.rgb *= mix(.58, 1.14, up) * (.9 + .2 * dice(cell + 3.));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        // Light shines through the tips around the edge.
        float edge = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 2.4);
        totalEmissiveRadiance += edge * up * mix(diffuseColor.rgb, vec3(1.), .55) * .7;`);
  };
  return paint;
}
