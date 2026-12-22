// Biota — Living Children's Picture-Book WebGL Underwater Stage
// Brings ultra-detailed natural-history picture-book marine illustrations to life
// with real-time sinusoidal underwater motion, shimmering sunlit caustics,
// interactive 3D parallax tilt, drifting pearly bubbles, and "Toss a Treat" sparkles!

import * as THREE from "./three.js";

const livingVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const livingFragment = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uArt;
uniform float uTime;
uniform float uPaused;
uniform float uJoy;      // 0..1 joyful ripple boost when fed a treat!
uniform vec2 uParallax;  // subtle mouse tilt parallax (-1..1)
uniform vec2 uScale;     // cover-fit UV scale
uniform vec2 uShift;     // frame composition offset

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float caustic(vec2 p, float t) {
  vec2 i = floor(p), f = fract(p);
  float m = 1.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      vec2 n = vec2(float(x), float(y));
      vec2 o = fract(sin(vec2(dot(i + n, vec2(127.1, 311.7)), dot(i + n, vec2(269.5, 183.3)))) * 43758.5453);
      o = 0.5 + 0.42 * sin(t + 6.2831 * o);
      m = min(m, length(n + o - f));
    }
  }
  return pow(clamp(m, 0.0, 1.0), 3.0);
}

void main() {
  // Cover-fit image cleanly to any viewport aspect ratio
  vec2 uv = (vUv - 0.5) * uScale + 0.5 + uShift;

  // Subtle interactive 3D depth parallax shift from pointer
  uv += uParallax * 0.018;

  // Gentle living underwater swimming wave (stronger in open water & gently breathing across the creature!)
  float t = uTime * (1.0 - uPaused);
  float centerWeight = smoothstep(0.62, 0.12, length((vUv - vec2(0.64, 0.50)) * vec2(1.1, 1.3)));
  float waveAmp = (0.0028 + 0.0038 * centerWeight) * (1.0 + uJoy * 1.45);
  float swimWaveY = sin(uv.x * 9.5 - t * 2.1) * waveAmp;
  float swimWaveX = cos(uv.y * 7.0 + t * 1.4) * (waveAmp * 0.45);
  // Subtle joyful breathing expansion
  vec2 toCenter = uv - vec2(0.64, 0.50);
  float breath = 1.0 - sin(t * 1.8) * 0.008 - uJoy * 0.025 * sin(t * 9.0);
  vec2 sampleUv = vec2(0.64, 0.50) + toCenter * breath + vec2(swimWaveX, swimWaveY);
  sampleUv = clamp(sampleUv, 0.003, 0.997);

  vec3 col = texture2D(uArt, sampleUv).rgb;

  // Real-time dancing golden-aqua underwater sunlight caustics!
  float c1 = caustic(vUv * vec2(6.2, 4.2) + vec2(t * 0.11, -t * 0.06), t * 1.15);
  float c2 = caustic(vUv * vec2(9.0, 6.2) - vec2(t * 0.08, t * 0.09), t * 0.9 + 1.8);
  float caustics = smoothstep(0.16, 0.72, (c1 + c2) * 0.85);
  float topMask = smoothstep(0.05, 0.95, vUv.y);
  col += vec3(0.42, 0.92, 0.90) * caustics * topMask * 0.16;

  // Soft golden diagonal storybook sunbeams drifting overhead
  float beamCoord = vUv.x * 4.5 + vUv.y * 2.2;
  float beams = pow(0.5 + 0.5 * sin(beamCoord * 2.6 + t * 0.45), 5.0);
  col += vec3(0.95, 0.98, 0.84) * beams * smoothstep(0.25, 1.0, vUv.y) * 0.085;

  // Warm storybook vignette framing
  float vig = smoothstep(1.15, 0.45, length((vUv - vec2(0.58, 0.50)) * vec2(1.05, 1.15)));
  col *= (0.86 + 0.14 * vig);

  gl_FragColor = vec4(col, 1.0);
}
`;

export class LivingPictureBookStage {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    this.camera.position.set(0, 0, 4.2);

    this.loader = new THREE.TextureLoader();
    this.texCache = new Map();
    this.time = 0;
    this.paused = false;
    this.joyTimer = 0;

    this.targetParallax = new THREE.Vector2(0, 0);
    this.parallax = new THREE.Vector2(0, 0);
    this.zoom = 1.0;
    this.targetZoom = 1.0;
    this.imgAspect = 16 / 9;

    // 1. Living Picture-Book Painting Plane (full-bleed with live water shaders)
    this.artMat = new THREE.ShaderMaterial({
      vertexShader: livingVertex,
      fragmentShader: livingFragment,
      uniforms: {
        uArt: { value: null },
        uTime: { value: 0 },
        uPaused: { value: 0 },
        uJoy: { value: 0 },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uScale: { value: new THREE.Vector2(1, 1) },
        uShift: { value: new THREE.Vector2(0, 0) },
      },
      depthWrite: false,
    });
    this.artPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.artMat);
    this.artPlane.position.z = -1.2;
    this.scene.add(this.artPlane);

    // 2. Foreground 3D Parallax Pearly Bubbles & Golden Sunlit Sparkles
    this.fxGroup = new THREE.Group();
    this.scene.add(this.fxGroup);

    const light = new THREE.DirectionalLight(0xfff6dc, 2.0);
    light.position.set(2, 5, 4);
    this.scene.add(light);
    this.scene.add(new THREE.HemisphereLight(0xaef7f2, 0x164a5e, 1.4));

    this.bubbles = [];
    const bGeo = new THREE.SphereGeometry(0.038, 14, 12);
    const bMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0ffff,
      roughness: 0.05,
      metalness: 0.05,
      transmission: 0.72,
      transparent: true,
      opacity: 0.55,
      clearcoat: 1.0,
    });
    for (let i = 0; i < 36; i++) {
      const b = new THREE.Mesh(bGeo, bMat);
      b.scale.setScalar(0.35 + Math.random() * 1.15);
      b.position.set((Math.random() - 0.5) * 6.4, (Math.random() - 0.5) * 3.8, -0.4 + Math.random() * 1.4);
      b.userData = { speed: 0.16 + Math.random() * 0.34, wobble: Math.random() * 6.28 };
      this.fxGroup.add(b);
      this.bubbles.push(b);
    }

    // Golden sunlit floating motes
    const mCount = 120;
    const mPos = new Float32Array(mCount * 3);
    for (let i = 0; i < mCount; i++) {
      mPos[i * 3] = (Math.random() - 0.5) * 6.5;
      mPos[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      mPos[i * 3 + 2] = -0.5 + Math.random() * 1.5;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute("position", new THREE.BufferAttribute(mPos, 3));
    this.motes = new THREE.Points(
      mGeo,
      new THREE.PointsMaterial({
        color: 0xfff3c4,
        size: 0.045,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.fxGroup.add(this.motes);

    // Interactive "Toss a Treat!" golden sparkles
    this.treats = [];
    this.treatGeo = new THREE.SphereGeometry(0.036, 10, 8);
    this.treatMat = new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.92 });
  }

  loadArt(url, onReady) {
    let tex = this.texCache.get(url);
    if (!tex) {
      tex = this.loader.load(url, (loaded) => {
        if (loaded.image && loaded.image.width && loaded.image.height) {
          this.imgAspect = loaded.image.width / loaded.image.height;
        }
        this.updatePlaneFit();
        if (onReady) onReady(true);
      }, undefined, () => {
        if (onReady) onReady(false);
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      this.texCache.set(url, tex);
    } else {
      if (tex.image && tex.image.width) this.imgAspect = tex.image.width / tex.image.height;
      if (onReady) onReady(true);
    }
    this.artMat.uniforms.uArt.value = tex;
    this.zoom = this.targetZoom = 1.0;
    this.updatePlaneFit();
  }

  setPointerNDC(nx, ny) {
    this.targetParallax.set(nx, ny);
  }

  zoomBy(factor) {
    this.targetZoom = THREE.MathUtils.clamp(this.targetZoom * factor, 1.0, 1.85);
  }

  resetView() {
    this.targetZoom = 1.0;
    this.targetParallax.set(0, 0);
  }

  triggerTreat() {
    this.joyTimer = 2.4;
    for (let i = 0; i < 24; i++) {
      const m = new THREE.Mesh(this.treatGeo, this.treatMat.clone());
      m.position.set(0.35 + (Math.random() - 0.5) * 1.8, 0.95 + Math.random() * 0.7, 0.2 + Math.random() * 0.5);
      m.userData = {
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.45 - Math.random() * 0.35,
        life: 2.2,
      };
      this.fxGroup.add(m);
      this.treats.push(m);
    }
  }

  resize(w, h) {
    this.width = w;
    this.height = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.updatePlaneFit();
  }

  updatePlaneFit() {
    if (!this.width || !this.height) return;
    const dist = this.camera.position.z - this.artPlane.position.z;
    const vFov = (this.camera.fov * Math.PI) / 180;
    const viewH = 2 * Math.tan(vFov / 2) * dist;
    const viewW = viewH * (this.width / this.height);
    this.artPlane.scale.set(viewW * 1.04, viewH * 1.04, 1);

    const viewAspect = this.width / this.height;
    let sx = 1, sy = 1;
    if (viewAspect > this.imgAspect) {
      sy = this.imgAspect / viewAspect;
    } else {
      sx = viewAspect / this.imgAspect;
    }
    const z = this.zoom;
    this.artMat.uniforms.uScale.value.set(sx / z, sy / z);
  }

  update(dt, journalOpen = true) {
    this.time += dt;
    const k = 1 - Math.exp(-dt * 6.5);
    this.parallax.lerp(this.targetParallax, k);
    this.zoom += (this.targetZoom - this.zoom) * k;
    this.updatePlaneFit();

    if (this.joyTimer > 0) this.joyTimer = Math.max(0, this.joyTimer - dt);

    this.artMat.uniforms.uTime.value = this.time;
    this.artMat.uniforms.uPaused.value = this.paused ? 1.0 : 0.0;
    this.artMat.uniforms.uJoy.value = this.joyTimer / 2.4;
    this.artMat.uniforms.uParallax.value.copy(this.parallax);

    // Subtle shift so artwork's right-center hero is framed cleanly whether journal is open or collapsed
    const shiftX = journalOpen && this.width > 960 ? -0.025 : 0.04;
    this.artMat.uniforms.uShift.value.set(shiftX, 0);

    // Interactive 3D parallax camera tilt for foreground bubbles & sparkles!
    this.fxGroup.position.x = -this.parallax.x * 0.28;
    this.fxGroup.position.y = -this.parallax.y * 0.18;

    if (!this.paused) {
      for (const b of this.bubbles) {
        b.position.y += b.userData.speed * dt;
        b.position.x += Math.sin(this.time * 1.5 + b.userData.wobble) * 0.0025;
        if (b.position.y > 2.1) {
          b.position.y = -2.1;
          b.position.x = (Math.random() - 0.5) * 6.2;
        }
      }
      this.motes.position.y = Math.sin(this.time * 0.35) * 0.12;
      this.motes.rotation.z = Math.sin(this.time * 0.12) * 0.03;
    }

    for (let i = this.treats.length - 1; i >= 0; i--) {
      const m = this.treats[i];
      m.userData.life -= dt;
      m.position.x += m.userData.vx * dt;
      m.position.y += m.userData.vy * dt;
      m.material.opacity = Math.max(0, m.userData.life / 2.2);
      m.scale.setScalar(0.5 + 0.5 * Math.sin(this.time * 10 + i));
      if (m.userData.life <= 0) {
        this.fxGroup.remove(m);
        this.treats.splice(i, 1);
      }
    }
  }
}
