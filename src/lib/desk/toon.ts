import {
  BackSide,
  Color,
  Mesh,
  ShaderMaterial,
  Vector2,
  type BufferGeometry,
} from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * The drawing style: flat colour in three hard steps of light, and an outline
 * of constant pixel width around every part. No scene lights needed.
 */

export function flat(color: string) {
  return new ShaderMaterial({
    uniforms: { color: { value: new Color(color) } },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      void main() {
        vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      varying vec3 vN;
      void main() {
        float l = dot(normalize(vN), normalize(vec3(-0.45, 0.8, 0.75)));
        float shade = l > 0.4 ? 1.0 : l > 0.0 ? 0.8 : 0.62;
        gl_FragColor = vec4(color * shade, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

/** Shared by all outlines; `resolution` is the canvas size in CSS pixels. */
export const outline = new ShaderMaterial({
  side: BackSide,
  uniforms: {
    color: { value: new Color("#111111") },
    resolution: { value: new Vector2(480, 320) },
    width: { value: 1.1 },
  },
  vertexShader: /* glsl */ `
    uniform vec2 resolution;
    uniform float width;
    void main() {
      vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      vec2 n = (normalMatrix * normal).xy;
      p.xy += n / max(length(n), 1e-4) * width * 2.0 / resolution * p.w;
      gl_Position = p;
    }`,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    void main() {
      gl_FragColor = vec4(color, 1.0);
      #include <colorspace_fragment>
    }`,
});

const hulls = new WeakMap<BufferGeometry, BufferGeometry>();

/** A copy with corners welded, so the outline has no gaps at hard edges. */
function hull(geometry: BufferGeometry) {
  let h = hulls.get(geometry);
  if (!h) {
    const bare = geometry.clone();
    bare.deleteAttribute("uv");
    bare.deleteAttribute("normal");
    bare.clearGroups();
    h = mergeVertices(bare, 1e-3);
    h.computeVertexNormals();
    hulls.set(geometry, h);
  }
  return h;
}

/** A solid part with its outline. */
export function part(geometry: BufferGeometry, material: ShaderMaterial) {
  const mesh = new Mesh(geometry, material);
  const line = new Mesh(hull(geometry), outline);
  line.raycast = () => {};
  mesh.add(line);
  return mesh;
}
