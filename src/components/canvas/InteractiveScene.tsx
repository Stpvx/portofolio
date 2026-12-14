"use client";

/**
 * Ambient particle field behind the HUD.
 *
 * Simple by design: a calm drift of soft light-blue dots that part around the
 * pointer (repel with a smooth falloff, then ease back). No 3D stage, no
 * scroll camera, no wireframe: just quiet depth so the editorial content stays
 * the hero. DPR is capped, rendering pauses offscreen/hidden, and reduced
 * motion gets one static frame.
 */

import * as THREE from "three";
import { useEffect, useRef } from "react";

const VERT = /* glsl */ `
  uniform float uTime;
  uniform vec2  uPointer;
  uniform float uScroll;
  uniform float uAspect;
  uniform float uPixelRatio;

  attribute vec3  aBase;
  attribute float aSeed;

  varying float vAlpha;

  void main() {
    // Slow ambient drift, each particle on its own phase.
    vec3 pos = aBase;
    float t = uTime * 0.06 + aSeed * 6.2831;
    pos.x += sin(t * 1.3 + aBase.y * 2.0) * 0.035;
    pos.y += cos(t * 1.1 + aBase.x * 2.0) * 0.035 - uScroll * 0.04;

    // Wrap vertically so the field never runs out while scrolling.
    pos.y = mod(pos.y + 0.6, 1.2) - 0.6;

    // Pointer parting: wide smooth falloff, strongest at the cursor.
    vec2 p = pos.xy;
    p.x *= uAspect;
    vec2 m = uPointer;
    m.x *= uAspect;
    vec2 d = p - m;
    float dist = length(d);
    float influence = exp(-dist * dist * 7.0);
    vec2 dir = dist > 0.0001 ? normalize(d) : vec2(0.0);
    pos.xy += dir * influence * 0.16;

    vAlpha = 0.35 + 0.65 * (1.0 - influence);

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.2 + aSeed * 1.6 + influence * 1.2) * uPixelRatio;
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;

  uniform vec3 uColor;

  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(uColor, soft * vAlpha * 0.55);
  }
`;

/** Light-blue particle palette: signal cyan blended toward paper. */
const PARTICLE_COLOR = new THREE.Color("#7fd8ff");

const COUNT_MOBILE = 140;
const COUNT_DESKTOP = 260;

function buildGeometry(count: number): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  const base = new Float32Array(count * 3);
  const seed = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    // Spread across a plane slightly wider/taller than the viewport.
    base[i * 3] = (Math.random() - 0.5) * 2.4;
    base[i * 3 + 1] = (Math.random() - 0.5) * 1.6;
    base[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    seed[i] = Math.random();
  }

  geometry.setAttribute("aBase", new THREE.BufferAttribute(base, 3));
  geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  geometry.setAttribute("position", new THREE.BufferAttribute(base.slice(), 3));
  return geometry;
}

export function InteractiveScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const dprCap = isMobile ? 1.5 : 2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uAspect: { value: 1 },
      uPixelRatio: { value: renderer.getPixelRatio() },
      uColor: { value: PARTICLE_COLOR },
    };

    const geometry = buildGeometry(isMobile ? COUNT_MOBILE : COUNT_DESKTOP);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const target = new THREE.Vector2(0, 0);
    const pointer = new THREE.Vector2(0, 0);

    const resize = () => {
      const w = host.clientWidth || window.innerWidth;
      const h = host.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.left = -1;
      camera.right = 1;
      camera.top = 1;
      camera.bottom = -1;
      camera.updateProjectionMatrix();
      uniforms.uAspect.value = w / Math.max(h, 1);
    };
    resize();

    const onPointerMove = (e: PointerEvent) => {
      // Normalize to the same clip-ish space the particles use (x: -1..1).
      target.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    const onScroll = () => {
      uniforms.uScroll.value = window.scrollY / Math.max(window.innerHeight, 1);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;

      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      uniforms.uTime.value += dt;

      // Ease the pointer so the parting glides instead of snapping.
      pointer.lerp(target, 0.08);
      uniforms.uPointer.value.copy(pointer);
      renderer.render(scene, camera);
    };

    if (reduced) {
      // One calm static frame, no animation loop.
      uniforms.uPointer.value.set(0, 0);
      renderer.render(scene, camera);
    } else {
      raf = requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      last = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} id="webgl-root" aria-hidden="true" />;
}
