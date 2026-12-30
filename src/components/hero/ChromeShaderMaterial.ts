import * as THREE from "three";

/**
 * Custom chrome shader material — animated liquid-metal look.
 * Uses fresnel + flow noise to simulate flowing chrome reflections.
 */
export const chromeVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const chromeFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uTint;
  uniform float uFlow;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPos;

  // Simple value noise
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPosition);
    float fresnel = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 2.2);

    // Flow field
    vec3 flowPos = vWorldPos * 0.6 + vec3(uTime * 0.15 * uFlow, uTime * 0.08 * uFlow, uTime * 0.12 * uFlow);
    float flow = noise(flowPos) * 0.6 + noise(flowPos * 2.3) * 0.4;

    // Mix between two chrome tones based on flow
    vec3 chrome = mix(uColorA, uColorB, flow);

    // Add fresnel edge glow with violet tint
    vec3 finalColor = mix(chrome, uTint, fresnel * 0.85);

    // Specular-like highlight
    vec3 lightDir = normalize(vec3(0.5, 1.0, 0.7));
    float spec = pow(max(dot(N, lightDir), 0.0), 24.0);
    finalColor += vec3(1.0) * spec * 0.6;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export function createChromeMaterial(tint: string = "#a855f7") {
  return new THREE.ShaderMaterial({
    vertexShader: chromeVertexShader,
    fragmentShader: chromeFragmentShader,
    uniforms: {
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#d4d4d8") },
      uColorB: { value: new THREE.Color("#fafafa") },
      uTint: { value: new THREE.Color(tint) },
      uFlow: { value: 1.0 },
    },
  });
}