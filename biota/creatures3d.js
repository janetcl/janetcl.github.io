import * as THREE from "./three.js";
import {
  oceanDomeVertex,
  oceanDomeFragment,
  rayVertex,
  rayFragment,
  seabedVertex,
  seabedFragment,
} from "./shaders.js";

// ============================================================================
// Procedural High-Resolution Skin & Fin CanvasTexture Generators
// ============================================================================

function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext("2d") };
}

function addScalesOverlay(ctx, w, h, alpha = 0.14, scaleSize = 18) {
  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
  ctx.lineWidth = 1.2;
  for (let y = 0; y < h + scaleSize; y += scaleSize * 0.62) {
    const row = Math.floor(y / (scaleSize * 0.62));
    const offset = (row % 2) * (scaleSize * 0.5);
    for (let x = -scaleSize; x < w + scaleSize; x += scaleSize) {
      ctx.beginPath();
      ctx.arc(x + offset, y, scaleSize * 0.52, -0.45 * Math.PI, 0.45 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function makeScaleBumpTexture() {
  const { c, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 256);
  const s = 14;
  for (let y = 0; y < 270; y += s * 0.62) {
    const row = Math.floor(y / (s * 0.62));
    const off = (row % 2) * (s * 0.5);
    for (let x = -s; x < 528; x += s) {
      const g = ctx.createRadialGradient(x + off - 2, y, 1, x + off, y, s * 0.55);
      g.addColorStop(0, "#b8b8b8");
      g.addColorStop(0.75, "#828282");
      g.addColorStop(1, "#4e4e4e");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x + off, y, s * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

const SHARED_SCALE_BUMP = makeScaleBumpTexture();

function makeFinTexture(colorA, colorB, pattern = "rays", alpha = 0.86) {
  const { c, ctx } = makeCanvas(256, 256);
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, colorA);
  grad.addColorStop(0.75, colorB || colorA);
  grad.addColorStop(1, "rgba(255,255,255,0.22)");
  ctx.globalAlpha = alpha;
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Delicate translucent fin rays
  ctx.globalAlpha = 0.32;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const y = (i / 23) * 256;
    ctx.beginPath();
    ctx.moveTo(0, 128 + (y - 128) * 0.35);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  if (pattern === "banded") {
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = colorB;
    for (let x = 22; x < 256; x += 44) {
      ctx.fillRect(x, 0, 18, 256);
    }
  } else if (pattern === "edged") {
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = colorB;
    ctx.fillRect(222, 0, 34, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Paint species-specific fish skin texture
// UV convention: x = 0 (nose) -> 1 (tail), y = 0 (dorsal) -> 0.5 (flank/belly) -> 1 (dorsal)
// Actually we map flank nicely: y=0.5 is dorsal, y=0 & y=1 is ventral, or let's map:
// angle theta from 0 (top dorsal) -> pi (bottom ventral) -> 2pi (top dorsal)
// So v = 0..1 means: v=0 top dorsal, v=0.25 right flank, v=0.5 bottom ventral, v=0.75 left flank, v=1 top dorsal.
function makeFishSkinTexture(sp) {
  const { c, ctx } = makeCanvas(1024, 512);
  const W = 1024, H = 512;
  const v = sp.visual;

  // Helper to paint symmetrically on both flanks (v=0..0.5 and mirrored v=1..0.5)
  const paintSymmetric = (drawFn) => {
    ctx.save();
    drawFn(ctx, false);
    ctx.restore();
    ctx.save();
    ctx.translate(0, H);
    ctx.scale(1, -1);
    drawFn(ctx, true);
    ctx.restore();
  };

  // Base gradient (subtle countershading from dorsal to ventral)
  paintSymmetric((g) => {
    const bg = g.createLinearGradient(0, 0, 0, H * 0.5);
    bg.addColorStop(0, v.baseColor);
    bg.addColorStop(0.7, v.baseColor);
    bg.addColorStop(1, lighten(v.baseColor, 0.22));
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H * 0.52);
  });

  const pat = v.pattern;

  if (pat === "humuhumu") {
    // Iconic cubist Hawaiian Reef Triggerfish geometry!
    paintSymmetric((g) => {
      // Warm olive-tan back, bright cream belly
      g.fillStyle = "#b89f72";
      g.fillRect(0, 0, W, H * 0.25);
      g.fillStyle = "#f2eee2";
      g.fillRect(0, H * 0.25, W, H * 0.27);

      // Huge diagonal jet-black saddle wedge across lower flank
      g.fillStyle = "#121620";
      g.beginPath();
      g.moveTo(W * 0.24, H * 0.14);
      g.lineTo(W * 0.56, H * 0.19);
      g.lineTo(W * 0.80, H * 0.49);
      g.lineTo(W * 0.44, H * 0.49);
      g.closePath();
      g.fill();

      // Glowing golden-yellow V-chevron trim bordering the black wedge
      g.strokeStyle = "#ffd036";
      g.lineWidth = 14;
      g.beginPath();
      g.moveTo(W * 0.25, H * 0.14);
      g.lineTo(W * 0.57, H * 0.19);
      g.lineTo(W * 0.81, H * 0.48);
      g.stroke();

      // Black tail-base triangle wedge (rectangulus!)
      g.fillStyle = "#121620";
      g.beginPath();
      g.moveTo(W * 0.77, H * 0.24);
      g.lineTo(W * 0.99, H * 0.11);
      g.lineTo(W * 0.99, H * 0.39);
      g.closePath();
      g.fill();
      g.strokeStyle = "#ffd036";
      g.lineWidth = 10;
      g.stroke();

      // Electric sky-blue & black eye mask bar
      g.fillStyle = "#48b6ff";
      g.fillRect(W * 0.17, H * 0.04, W * 0.10, H * 0.22);
      g.fillStyle = "#141822";
      g.fillRect(W * 0.20, H * 0.05, W * 0.05, H * 0.21);

      // Yellow lip band near mouth
      g.fillStyle = "#ffca2c";
      g.fillRect(0, H * 0.20, W * 0.09, H * 0.10);
    });
  } else if (pat === "yellowTang") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#ffe824");
      grad.addColorStop(0.55, "#ffd400");
      grad.addColorStop(1, "#ffbe00");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Soft luminous mid-flank sheen
      g.fillStyle = "rgba(255,255,210,0.28)";
      g.beginPath();
      g.ellipse(W * 0.52, H * 0.25, W * 0.28, H * 0.07, 0, 0, Math.PI * 2);
      g.fill();
      // Razor-sharp white scalpel spine at tail peduncle!
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.ellipse(W * 0.87, H * 0.25, 28, 8, 0, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "convict") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#cfd8a6");
      grad.addColorStop(0.45, "#ecefe9");
      grad.addColorStop(1, "#f7f9f5");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Six crisp vertical charcoal bars
      g.fillStyle = "#181d26";
      const xs = [0.16, 0.30, 0.45, 0.60, 0.74, 0.87];
      xs.forEach((xf, idx) => {
        const bw = idx === 5 ? 18 : 26;
        g.fillRect(W * xf, 0, bw, H * (idx === 0 ? 0.34 : 0.46));
      });
    });
  } else if (pat === "achilles") {
    paintSymmetric((g) => {
      g.fillStyle = "#141219";
      g.fillRect(0, 0, W, H * 0.52);
      // Blazing tangerine Achilles teardrop near tail!
      const tg = g.createRadialGradient(W * 0.78, H * 0.25, 10, W * 0.77, H * 0.25, 115);
      tg.addColorStop(0, "#ff7b1c");
      tg.addColorStop(0.75, "#ff4800");
      tg.addColorStop(1, "rgba(255,72,0,0)");
      g.fillStyle = tg;
      g.beginPath();
      g.moveTo(W * 0.64, H * 0.25);
      g.quadraticCurveTo(W * 0.76, H * 0.10, W * 0.89, H * 0.25);
      g.quadraticCurveTo(W * 0.76, H * 0.40, W * 0.64, H * 0.25);
      g.fill();
      // Electric pale-blue dorsal & ventral trim lines
      g.fillStyle = "#7fe6ff";
      g.fillRect(W * 0.22, 0, W * 0.65, 10);
      g.fillStyle = "#ff5c1a";
      g.fillRect(W * 0.25, 10, W * 0.60, 8);
      // Crisp white chin/gill highlight
      g.fillStyle = "#e8f6ff";
      g.fillRect(W * 0.16, H * 0.30, 12, H * 0.12);
    });
  } else if (pat === "parrotfish") {
    // Iridescent turquoise, emerald & magenta Spectacled Parrotfish!
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#10b8a8");
      grad.addColorStop(0.45, "#199ec7");
      grad.addColorStop(0.85, "#26d4a4");
      grad.addColorStop(1, "#16808a");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Luminous rose-magenta mid-body saddle & scale rims
      g.fillStyle = "rgba(242, 92, 162, 0.38)";
      g.beginPath();
      g.ellipse(W * 0.50, H * 0.26, W * 0.28, H * 0.14, 0, 0, Math.PI * 2);
      g.fill();

      // Signature 'spectacled' pale turquoise band across the snout & eyes
      g.strokeStyle = "#ff78b8";
      g.lineWidth = 10;
      g.beginPath();
      g.moveTo(W * 0.05, H * 0.22);
      g.quadraticCurveTo(W * 0.16, H * 0.12, W * 0.27, H * 0.22);
      g.stroke();

      // Turquoise-jade parrot beak tint
      g.fillStyle = "#6efce0";
      g.fillRect(0, H * 0.18, W * 0.07, H * 0.14);

      // Bold coral-pink scale lattice
      g.strokeStyle = "rgba(255, 128, 185, 0.45)";
      g.lineWidth = 2.2;
      for (let y = 18; y < H * 0.48; y += 22) {
        for (let x = W * 0.22; x < W * 0.92; x += 28) {
          g.beginPath();
          g.arc(x + ((y / 22) % 2) * 14, y, 12, -1.1, 1.1);
          g.stroke();
        }
      }
    });
  } else if (pat === "moorish") {
    paintSymmetric((g) => {
      // Ivory white base with rich golden rear saddle
      g.fillStyle = "#faf6e8";
      g.fillRect(0, 0, W, H * 0.52);
      g.fillStyle = "#f7c42c";
      g.fillRect(W * 0.44, H * 0.02, W * 0.30, H * 0.48);

      // Two sweeping midnight-black vertical bands
      g.fillStyle = "#10131a";
      g.fillRect(W * 0.18, 0, W * 0.21, H * 0.52);
      g.fillRect(W * 0.68, 0, W * 0.24, H * 0.52);

      // Bright orange snout saddle (distinguishes Moorish Idol from Bannerfish!)
      g.fillStyle = "#ff7b1c";
      g.beginPath();
      g.ellipse(W * 0.09, H * 0.19, 44, 18, 0.15, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#10131a";
      g.fillRect(0, H * 0.20, W * 0.05, H * 0.12);
    });
  } else if (pat === "longnose") {
    paintSymmetric((g) => {
      // Bright canary yellow body
      g.fillStyle = "#ffe01c";
      g.fillRect(0, 0, W, H * 0.52);
      // Jet-black upper head triangle + snowy-white lower cheek/snout!
      g.fillStyle = "#12151e";
      g.beginPath();
      g.moveTo(0, H * 0.23);
      g.lineTo(W * 0.34, 0);
      g.lineTo(W * 0.36, H * 0.24);
      g.closePath();
      g.fill();
      g.fillStyle = "#f7f8fa";
      g.beginPath();
      g.moveTo(0, H * 0.23);
      g.lineTo(W * 0.36, H * 0.24);
      g.lineTo(W * 0.32, H * 0.49);
      g.lineTo(0, H * 0.35);
      g.closePath();
      g.fill();
      // Fake predator-confusing black eyespot near rear anal edge
      g.fillStyle = "#111318";
      g.beginPath();
      g.arc(W * 0.80, H * 0.41, 22, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "trevally") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#3a5778");
      grad.addColorStop(0.28, "#8fb0cf");
      grad.addColorStop(0.55, "#dbe8f2");
      grad.addColorStop(1, "#f2f7fc");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Subtle metallic lateral line & scutes near tail
      g.strokeStyle = "rgba(255,255,255,0.55)";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(W * 0.22, H * 0.18);
      g.quadraticCurveTo(W * 0.44, H * 0.13, W * 0.56, H * 0.25);
      g.lineTo(W * 0.95, H * 0.25);
      g.stroke();
    });
  } else if (pat === "clownfish") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#f54905");
      grad.addColorStop(0.6, "#ff6814");
      grad.addColorStop(1, "#ff8b38");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Three crisp black-rimmed pearl-white bands
      const drawBand = (cx, width, bulge = 0) => {
        g.fillStyle = "#0e1017";
        g.beginPath();
        g.moveTo(cx - width * 0.62, 0);
        g.quadraticCurveTo(cx - width * 0.62 - bulge, H * 0.25, cx - width * 0.55, H * 0.52);
        g.lineTo(cx + width * 0.55, H * 0.52);
        g.quadraticCurveTo(cx + width * 0.62 - bulge * 0.3, H * 0.25, cx + width * 0.62, 0);
        g.closePath();
        g.fill();

        g.fillStyle = "#ffffff";
        g.beginPath();
        g.moveTo(cx - width * 0.44, 0);
        g.quadraticCurveTo(cx - width * 0.44 - bulge, H * 0.25, cx - width * 0.38, H * 0.52);
        g.lineTo(cx + width * 0.38, H * 0.52);
        g.quadraticCurveTo(cx + width * 0.44 - bulge * 0.3, H * 0.25, cx + width * 0.44, 0);
        g.closePath();
        g.fill();
      };
      drawBand(W * 0.25, 68, 0);
      drawBand(W * 0.56, 82, 34);
      drawBand(W * 0.87, 44, 0);
    });
  } else if (pat === "regalTang") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#104ce0");
      grad.addColorStop(0.6, "#1b6bff");
      grad.addColorStop(1, "#0d3ec2");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Calligraphic black painter's palette loop
      g.fillStyle = "#0d1018";
      g.beginPath();
      g.moveTo(W * 0.18, H * 0.16);
      g.bezierCurveTo(W * 0.38, H * 0.02, W * 0.72, H * 0.04, W * 0.90, H * 0.16);
      g.lineTo(W * 0.90, H * 0.35);
      g.bezierCurveTo(W * 0.70, H * 0.30, W * 0.45, H * 0.18, W * 0.20, H * 0.24);
      g.closePath();
      g.fill();

      // Blue oval window inside palette
      g.fillStyle = "#1b6bff";
      g.beginPath();
      g.ellipse(W * 0.56, H * 0.16, W * 0.14, H * 0.065, -0.05, 0, Math.PI * 2);
      g.fill();

      // Bright yellow wedge into the tail
      g.fillStyle = "#ffe524";
      g.beginPath();
      g.moveTo(W * 0.80, H * 0.25);
      g.lineTo(W * 1.0, H * 0.12);
      g.lineTo(W * 1.0, H * 0.39);
      g.closePath();
      g.fill();
    });
  } else if (pat === "lionfish") {
    paintSymmetric((g) => {
      g.fillStyle = "#f7ede0";
      g.fillRect(0, 0, W, H * 0.52);
      for (let i = 0; i < 14; i++) {
        const x = (i / 14) * W;
        g.fillStyle = i % 2 === 0 ? "#8f1f18" : "#c7422a";
        g.fillRect(x, 0, i % 2 === 0 ? 34 : 14, H * 0.52);
      }
    });
  } else if (pat === "napoleon") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, W, H * 0.5);
      grad.addColorStop(0, "#1c8f87");
      grad.addColorStop(0.5, "#25b09c");
      grad.addColorStop(1, "#145773");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);

      // Maori facial filigree & vertical scale stripes
      g.strokeStyle = "#88ffe0";
      g.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        g.beginPath();
        g.moveTo(W * 0.04, H * (0.08 + i * 0.05));
        g.bezierCurveTo(W * 0.14, H * (0.04 + i * 0.05), W * 0.20, H * (0.14 + i * 0.04), W * 0.30, H * (0.09 + i * 0.05));
        g.stroke();
      }
      g.fillStyle = "rgba(12, 48, 72, 0.38)";
      for (let x = W * 0.32; x < W * 0.92; x += 30) {
        g.fillRect(x, H * 0.04, 12, H * 0.44);
      }
      // Signature double black lines behind eye
      g.strokeStyle = "#0e1d29";
      g.lineWidth = 7;
      g.beginPath();
      g.moveTo(W * 0.20, H * 0.18);
      g.lineTo(W * 0.31, H * 0.14);
      g.moveTo(W * 0.20, H * 0.23);
      g.lineTo(W * 0.31, H * 0.21);
      g.stroke();
    });
  } else if (pat === "mandarin") {
    paintSymmetric((g) => {
      // Vibrant psychedelic tangerine base
      g.fillStyle = "#ff5e14";
      g.fillRect(0, 0, W, H * 0.52);

      // Swirled cyanophore blue & neon emerald arabesque stripes rimmed in deep indigo
      const curves = [
        [0.10, 0.12, 0.26, 0.38, 0.44, 0.10],
        [0.24, 0.04, 0.42, 0.44, 0.62, 0.16],
        [0.44, 0.06, 0.60, 0.44, 0.80, 0.14],
        [0.64, 0.06, 0.78, 0.40, 0.94, 0.22],
        [0.15, 0.34, 0.36, 0.22, 0.54, 0.42],
      ];
      curves.forEach(([x1, y1, cx, cy, x2, y2], idx) => {
        g.lineCap = "round";
        g.strokeStyle = "#0b1a3b";
        g.lineWidth = 34;
        g.beginPath();
        g.moveTo(W * x1, H * y1);
        g.quadraticCurveTo(W * cx, H * cy, W * x2, H * y2);
        g.stroke();

        g.strokeStyle = idx % 2 === 0 ? "#00d4ff" : "#18f085";
        g.lineWidth = 18;
        g.stroke();
      });
    });
  } else if (pat === "garibaldi") {
    paintSymmetric((g) => {
      const grad = g.createLinearGradient(0, 0, 0, H * 0.5);
      grad.addColorStop(0, "#ff4800");
      grad.addColorStop(0.5, "#ff6b0a");
      grad.addColorStop(1, "#ff8b24");
      g.fillStyle = grad;
      g.fillRect(0, 0, W, H * 0.52);
      // Warm golden shimmer highlight along cheek & flank
      g.fillStyle = "rgba(255, 220, 120, 0.26)";
      g.beginPath();
      g.ellipse(W * 0.45, H * 0.24, W * 0.28, H * 0.12, 0, 0, Math.PI * 2);
      g.fill();
    });
  } else if (pat === "frenchAngel") {
    paintSymmetric((g) => {
      g.fillStyle = "#171c26";
      g.fillRect(0, 0, W, H * 0.52);
      // Shimmering 24k gold scale crescents across every flank scale!
      g.strokeStyle = "#f7c948";
      g.lineWidth = 3.2;
      for (let y = 24; y < H * 0.47; y += 22) {
        const row = Math.floor(y / 22);
        for (let x = W * 0.24; x < W * 0.90; x += 26) {
          g.beginPath();
          g.arc(x + (row % 2) * 13, y, 10, -1.05, 1.05);
          g.stroke();
        }
      }
      // Subtle pale-cream snout & golden eye ring
      g.fillStyle = "#c9d2de";
      g.fillRect(0, H * 0.19, W * 0.08, H * 0.13);
    });
  } else if (pat === "toadfish") {
    paintSymmetric((g) => {
      g.fillStyle = "#364054";
      g.fillRect(0, 0, W, H * 0.52);
      // Bold zebra-striped face & mottled slate body with canary yellow trim
      for (let i = 0; i < 10; i++) {
        g.fillStyle = i % 2 === 0 ? "#f2f4f8" : "#1c2230";
        g.fillRect(W * 0.02 + i * 24, 0, 13, H * 0.52);
      }
      g.fillStyle = "rgba(220,230,245,0.22)";
      for (let i = 0; i < 42; i++) {
        g.beginPath();
        g.arc(W * (0.28 + ((i * 73) % 68) / 100), H * (0.06 + ((i * 37) % 40) / 100), 10 + (i % 9), 0, Math.PI * 2);
        g.fill();
      }
      g.fillStyle = "#ffe433";
      g.fillRect(W * 0.25, 0, W * 0.72, 12);
    });
  }

  // Subtle biological gill operculum line & natural scales overlay
  paintSymmetric((g) => {
    g.strokeStyle = "rgba(0,0,0,0.24)";
    g.lineWidth = 4;
    g.beginPath();
    g.arc(W * 0.22, H * 0.25, H * 0.14, -0.8, 0.8);
    g.stroke();
  });
  addScalesOverlay(ctx, W, H, pat === "frenchAngel" ? 0.04 : 0.11, 18);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function lighten(hex, amount) {
  const col = new THREE.Color(hex);
  col.lerp(new THREE.Color(0xffffff), amount);
  return `#${col.getHexString()}`;
}

// ============================================================================
// Reusable Multi-Layer Glossy Marine Eye
// ============================================================================
function createEye(radius, irisColor = "#f0c858", horizontalSlit = false) {
  const g = new THREE.Group();
  const sclera = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshPhysicalMaterial({
      color: irisColor,
      roughness: 0.15,
      metalness: 0.28,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );
  g.add(sclera);

  const pupilGeo = horizontalSlit
    ? new THREE.BoxGeometry(radius * 0.95, radius * 0.34, radius * 0.6)
    : new THREE.SphereGeometry(radius * 0.58, 14, 12);
  const pupil = new THREE.Mesh(
    pupilGeo,
    new THREE.MeshBasicMaterial({ color: 0x05070c })
  );
  pupil.position.z = radius * 0.62;
  g.add(pupil);

  // Specular catchlight glint
  const glint = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.18, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  glint.position.set(radius * 0.24, radius * 0.28, radius * 0.92);
  g.add(glint);

  return g;
}

// ============================================================================
// 1. Parametric Sculpted 3D Reef Fish Builder
// ============================================================================
function getFishProfile(shape, u) {
  // u in [0..1] from nose tip (0) to caudal peduncle (1)
  // Returns { top, bot, halfW } normalized to height/width multipliers
  const s = Math.sin(Math.PI * Math.pow(u, 0.85));
  if (shape === "trigger") {
    // Angular kite-shaped Humuhumu silhouette
    const env = u < 0.45 ? Math.pow(u / 0.45, 0.72) : Math.pow((1 - u) / 0.55, 0.82);
    const tailPed = 0.18 + 0.82 * env;
    return { top: tailPed * 0.56, bot: -tailPed * 0.52, halfW: 0.14 + 0.86 * Math.sin(Math.PI * Math.pow(u, 0.75)) };
  }
  if (shape === "tang" || shape === "butterfly" || shape === "moorish") {
    // Protruding snout + tall compressed reef disc!
    const snoutEnd = shape === "butterfly" ? 0.28 : shape === "moorish" ? 0.24 : 0.18;
    let bodyEnv;
    if (u < snoutEnd) {
      const k = u / snoutEnd;
      bodyEnv = 0.11 + 0.24 * Math.pow(k, 1.5);
    } else {
      const k = (u - snoutEnd) / (1 - snoutEnd);
      bodyEnv = 0.35 + 0.65 * Math.sin(Math.PI * Math.pow(k, 0.78));
      bodyEnv *= 1 - 0.80 * Math.pow(k, 2.2);
    }
    const topBoost = shape === "moorish" ? 1.18 : 1.04;
    const ped = Math.max(0.12, bodyEnv);
    return {
      top: ped * 0.55 * topBoost,
      bot: -ped * 0.50,
      halfW: 0.12 + 0.88 * Math.sin(Math.PI * Math.pow(u, 0.72)),
    };
  }
  if (shape === "angel") {
    // Tall graceful diamond
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.75);
    return { top: (0.14 + 0.86 * env) * 0.58, bot: -(0.14 + 0.86 * env) * 0.56, halfW: 0.12 + 0.88 * s };
  }
  if (shape === "napoleon") {
    // Prominent bulbous forehead hump + thick tapering body
    const hump = 0.22 * Math.exp(-Math.pow((u - 0.18) / 0.11, 2));
    const env = Math.sin(Math.PI * Math.pow(u, 0.72));
    return {
      top: (0.18 + 0.78 * env) * 0.52 + hump,
      bot: -(0.16 + 0.78 * env) * 0.48,
      halfW: 0.16 + 0.84 * env,
    };
  }
  if (shape === "trevally") {
    // Steep muscular brow + fast streamlined tail taper
    const env = Math.sin(Math.PI * Math.pow(u, 0.64));
    const ped = 0.10 + 0.90 * env;
    return { top: ped * 0.55, bot: -ped * 0.48, halfW: 0.14 + 0.86 * env };
  }
  if (shape === "parrot" || shape === "clown" || shape === "garibaldi") {
    const env = Math.pow(Math.sin(Math.PI * Math.pow(u, 0.74)), 0.82);
    const ped = 0.18 + 0.82 * env;
    return { top: ped * 0.54, bot: -ped * 0.48, halfW: 0.16 + 0.84 * env };
  }
  if (shape === "toadfish" || shape === "mandarin") {
    // Broad chunky head tapering gracefully back
    const env = Math.sin(Math.PI * Math.pow(u, 0.62));
    const headWide = 0.22 * Math.exp(-Math.pow((u - 0.2) / 0.18, 2));
    return { top: (0.16 + 0.76 * env) * 0.48, bot: -(0.16 + 0.76 * env) * 0.44, halfW: 0.18 + 0.75 * env + headWide };
  }
  // Default fusiform / disc
  const ped = 0.15 + 0.85 * s;
  return { top: ped * 0.54, bot: -ped * 0.48, halfW: 0.14 + 0.86 * s };
}

function createLoftedFishBody(sp) {
  const v = sp.visual;
  const segU = 48;
  const segV = 32;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.5 - u) * v.length; // +X is forward nose, -X is tail
    const prof = getFishProfile(v.shape, u);
    const topY = prof.top * v.height;
    const botY = prof.bot * v.height;
    const cy = (topY + botY) * 0.5;
    const ry = Math.max(0.004, (topY - botY) * 0.5);
    const rz = Math.max(0.004, prof.halfW * v.width * 0.5);

    // Taper smoothly to a clean rounded snout tip at u=0
    const nosePinch = u === 0 ? 0.001 : Math.min(1, Math.pow(u * 14, 0.45));

    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const theta = vf * Math.PI * 2; // 0 = top dorsal, pi/2 = +Z flank, pi = ventral, 3pi/2 = -Z flank
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      // Slight dorsal/ventral keel sharpness for natural fish silhouette
      const z = sinT * rz * nosePinch * (0.92 + 0.08 * Math.abs(sinT));
      const y = cy + cosT * ry * nosePinch;
      positions.push(x, y, z);
      uvs.push(u, vf);
    }
  }

  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j;
      const b = a + (segV + 1);
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  // Store rest positions for real-time sinusoidal swimming deformation!
  geo.userData.restPos = new Float32Array(positions);
  return geo;
}

function createTailFinGeo(style, height, length) {
  const shape = new THREE.Shape();
  const h = height * 0.5;
  const L = length;
  shape.moveTo(0, h * 0.24);
  if (style === "lunate" || style === "deepFork") {
    const sweep = style === "deepFork" ? 1.25 : 1.0;
    shape.quadraticCurveTo(-L * 0.45, h * 0.85 * sweep, -L * 1.08, h * 1.15 * sweep);
    shape.quadraticCurveTo(-L * 0.55, 0, -L * 1.08, -h * 1.15 * sweep);
    shape.quadraticCurveTo(-L * 0.45, -h * 0.85 * sweep, 0, -h * 0.24);
  } else if (style === "forked") {
    shape.lineTo(-L * 0.95, h * 0.95);
    shape.quadraticCurveTo(-L * 0.52, 0, -L * 0.95, -h * 0.95);
    shape.lineTo(0, -h * 0.24);
  } else if (style === "heart") {
    shape.bezierCurveTo(-L * 0.5, h * 1.1, -L * 1.05, h * 0.9, -L * 0.72, 0);
    shape.bezierCurveTo(-L * 1.05, -h * 0.9, -L * 0.5, -h * 1.1, 0, -h * 0.24);
  } else if (style === "rounded" || style === "fan") {
    shape.bezierCurveTo(-L * 0.45, h * 0.85, -L * 1.05, h * 0.65, -L * 0.98, 0);
    shape.bezierCurveTo(-L * 1.05, -h * 0.65, -L * 0.45, -h * 0.85, 0, -h * 0.24);
  } else {
    // truncate
    shape.lineTo(-L * 0.88, h * 0.82);
    shape.quadraticCurveTo(-L * 0.96, 0, -L * 0.88, -h * 0.82);
    shape.lineTo(0, -h * 0.24);
  }
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 14);
  // Normalize UVs cleanly across the tail so ray textures flow outward
  const pos = geo.attributes.position;
  const uvs = [];
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uvs.push(Math.min(1, Math.max(0, -px / (L * 1.1))), Math.min(1, Math.max(0, py / (h * 2.2) + 0.5)));
  }
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.userData.restPos = new Float32Array(pos.array);
  return geo;
}

function createRibbonFinGeo(sp, isDorsal) {
  const v = sp.visual;
  const shape = new THREE.Shape();
  const uStart = v.shape === "trigger" ? 0.44 : v.shape === "moorish" ? 0.28 : 0.24;
  const uEnd = 0.88;
  const steps = 16;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = uStart + (uEnd - uStart) * t;
    const x = (0.5 - u) * v.length;
    const prof = getFishProfile(v.shape, u);
    const yBase = (isDorsal ? prof.top : prof.bot) * v.height * 0.92;
    pts.push({ x, y: yBase, t });
  }
  shape.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i].x, pts[i].y);

  // Outer sweeping fin edge
  const finScale =
    v.shape === "angel" ? 0.55 : v.shape === "moorish" ? 0.42 : v.shape === "lionfish" ? 0.46 : 0.30;
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    const sweep = Math.sin(Math.PI * Math.pow(p.t, 0.72));
    const trail = v.shape === "angel" ? Math.pow(p.t, 2.0) * 0.36 : 0;
    const offset = (isDorsal ? 1 : -1) * v.height * (finScale * sweep + trail * 0.55);
    shape.lineTo(p.x - trail * 0.38, p.y + offset);
  }
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position;
  geo.userData.restPos = new Float32Array(pos.array);
  return geo;
}

function buildReefFish(sp) {
  const root = new THREE.Group();
  const v = sp.visual;

  if (!SKIN_CACHE.has(sp.id)) SKIN_CACHE.set(sp.id, makeFishSkinTexture(sp));
  const skinTex = SKIN_CACHE.get(sp.id);
  const bodyGeo = createLoftedFishBody(sp);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: skinTex,
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: 0.008,
    roughness: 0.28,
    metalness: v.pattern === "trevally" ? 0.42 : 0.08,
    clearcoat: 0.78,
    clearcoatRoughness: 0.14,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  root.add(bodyMesh);

  // Tail fin
  const tailColorA = v.pattern === "regalTang" ? "#ffe324" : v.pattern === "moorish" ? "#11141c" : v.finColor;
  const tailColorB = v.pattern === "clownfish" ? "#101218" : v.pattern === "lionfish" ? "#9e241c" : v.accent2;
  const tailTex = makeFinTexture(
    tailColorA,
    tailColorB,
    v.pattern === "clownfish" || v.pattern === "toadfish" ? "edged" : v.pattern === "lionfish" ? "banded" : "rays",
    0.88
  );
  const finMat = new THREE.MeshPhysicalMaterial({
    map: tailTex,
    transparent: true,
    opacity: 0.92,
    roughness: 0.24,
    clearcoat: 0.5,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const tailGeo = createTailFinGeo(v.tailStyle, v.height * 0.76, v.length * 0.36);
  const tailMesh = new THREE.Mesh(tailGeo, finMat);
  tailMesh.position.set(-v.length * 0.48, 0, 0);
  root.add(tailMesh);

  // Dorsal & Anal ribbon fins
  const dorsalTex = makeFinTexture(v.finColor, v.accentColor, v.pattern === "toadfish" ? "edged" : "rays", 0.85);
  const ribbonMat = new THREE.MeshPhysicalMaterial({
    map: dorsalTex,
    transparent: true,
    opacity: 0.88,
    roughness: 0.25,
    clearcoat: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const dorsalGeo = createRibbonFinGeo(sp, true);
  const dorsalMesh = new THREE.Mesh(dorsalGeo, ribbonMat);
  root.add(dorsalMesh);

  const analGeo = createRibbonFinGeo(sp, false);
  const analMesh = new THREE.Mesh(analGeo, ribbonMat);
  root.add(analMesh);

  // Moorish Idol's iconic flowing dorsal pennant streamer!
  let streamerMesh = null;
  if (v.hasStreamer) {
    const sPts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      sPts.push(new THREE.Vector3(0.08 - t * 1.45, 0.50 + Math.sin(t * 2.5) * 0.26 - t * 0.14, 0));
    }
    const curve = new THREE.CatmullRomCurve3(sPts);
    const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.016, 8, false);
    // Taper streamer smoothly to a hair-fine whip tip
    const pos = tubeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const frac = Math.floor(i / 9) / 32;
      const cPt = curve.getPoint(Math.min(1, frac));
      const taper = 1 - frac * 0.88;
      pos.setXYZ(
        i,
        cPt.x + (pos.getX(i) - cPt.x) * taper,
        cPt.y + (pos.getY(i) - cPt.y) * taper,
        cPt.z + (pos.getZ(i) - cPt.z) * taper
      );
    }
    tubeGeo.computeVertexNormals();
    tubeGeo.userData.restPos = new Float32Array(pos.array);
    streamerMesh = new THREE.Mesh(
      tubeGeo,
      new THREE.MeshPhysicalMaterial({ color: 0xfbf8ef, roughness: 0.22, clearcoat: 0.5 })
    );
    root.add(streamerMesh);
  }

  // Red Lionfish's dramatic feathered venomous plumes!
  const plumes = [];
  if (v.hasPlumes) {
    const plumeMat = new THREE.MeshPhysicalMaterial({
      map: makeFinTexture("#f7ece0", "#9e2018", "banded", 0.9),
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      roughness: 0.3,
    });
    // Dorsal fan spines
    for (let i = 0; i < 11; i++) {
      const t = i / 10;
      const u = 0.22 + t * 0.56;
      const prof = getFishProfile(v.shape, u);
      const len = 0.52 + Math.sin(t * Math.PI) * 0.24;
      const pGeo = new THREE.PlaneGeometry(0.055, len, 1, 6);
      pGeo.translate(0, len * 0.5, 0);
      const m = new THREE.Mesh(pGeo, plumeMat);
      m.position.set((0.5 - u) * v.length, prof.top * v.height * 0.85, (i % 2 === 0 ? 1 : -1) * 0.015);
      m.rotation.z = 0.28 + t * 0.52;
      m.userData.baseRotZ = m.rotation.z;
      m.userData.phase = i * 0.45;
      root.add(m);
      plumes.push(m);
    }
    // Sweeping wing-like pectoral plumes on both sides
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        const len = 0.68 - i * 0.06;
        const pGeo = new THREE.PlaneGeometry(0.065, len, 1, 6);
        pGeo.translate(0, len * 0.5, 0);
        const m = new THREE.Mesh(pGeo, plumeMat);
        m.position.set(v.length * 0.16 - i * 0.04, -0.04 - i * 0.03, side * v.width * 0.44);
        m.rotation.x = side * (1.15 - i * 0.08);
        m.rotation.z = 0.45 + i * 0.14;
        m.userData.baseRotZ = m.rotation.z;
        m.userData.phase = i * 0.6 + side;
        root.add(m);
        plumes.push(m);
      }
    }
  }

  // Paired Pectoral Fins (articulated rowing!)
  const pecShape = new THREE.Shape();
  pecShape.moveTo(0, 0);
  pecShape.quadraticCurveTo(-0.18, 0.16, -0.34, 0.08);
  pecShape.quadraticCurveTo(-0.30, -0.10, -0.06, -0.08);
  pecShape.closePath();
  const pecGeo = new THREE.ShapeGeometry(pecShape, 10);
  const pecMat = new THREE.MeshPhysicalMaterial({
    map: makeFinTexture(v.finColor, "#ffffff", "rays", 0.72),
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const pecs = [];
  for (const side of [-1, 1]) {
    const p = new THREE.Mesh(pecGeo, pecMat);
    const uPec = 0.28;
    const prof = getFishProfile(v.shape, uPec);
    p.position.set((0.5 - uPec) * v.length, -v.height * 0.08, side * prof.halfW * v.width * 0.48);
    p.rotation.y = side * -0.45;
    p.scale.setScalar(v.length * 0.68);
    p.userData.side = side;
    root.add(p);
    pecs.push(p);
  }

  // Glossy Multi-Layer Eyes on both flanks
  const uEye = v.shape === "butterfly" ? 0.30 : v.shape === "moorish" ? 0.26 : 0.19;
  const eyeProf = getFishProfile(v.shape, uEye);
  const eyeR = Math.min(0.068, v.height * 0.075);
  for (const side of [-1, 1]) {
    const eye = createEye(eyeR, v.eyeColor, false);
    eye.position.set(
      (0.5 - uEye) * v.length,
      eyeProf.top * v.height * 0.36,
      side * eyeProf.halfW * v.width * 0.45
    );
    eye.rotation.y = side > 0 ? 0.15 : Math.PI - 0.15;
    root.add(eye);
  }

  // Normalize visual scale so every fish fills the ocean showcase beautifully
  const targetScale = 1.35 / Math.max(v.length, v.height * 1.15);
  root.scale.setScalar(targetScale);

  const deformMeshes = [bodyMesh, tailMesh, dorsalMesh, analMesh];
  if (streamerMesh) deformMeshes.push(streamerMesh);

  // Real-time carangiform swimming animator
  const speed = (v.swimSpeed || 1.0) * 3.8;
  const animate = (t, dt, paused) => {
    if (paused) return;
    const phase = t * speed;
    // Deform body & fins with traveling sinusoidal wave anchored at snout
    for (const mesh of deformMeshes) {
      const geo = mesh.geometry;
      const rest = geo.userData.restPos;
      if (!rest) continue;
      const pos = geo.attributes.position;
      const offsetX = mesh.position.x;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3];
        const ry = rest[i * 3 + 1];
        const rz = rest[i * 3 + 2];
        // Normalized distance from nose (+0.5*len) to tail (-0.9*len)
        const worldX = rx + offsetX;
        const along = Math.max(0, (v.length * 0.48 - worldX) / (v.length * 1.25));
        const amp = Math.pow(along, 1.75) * 0.18;
        const wave = Math.sin(phase - along * 4.4) * amp;
        pos.setXYZ(i, rx, ry, rz + wave);
      }
      pos.needsUpdate = true;
    }
    // Gentle pectoral rowing
    for (const p of pecs) {
      const s = p.userData.side;
      p.rotation.y = s * (-0.42 + Math.sin(phase * 0.85 + (s > 0 ? 0 : 1.1)) * 0.32);
    }
    // Gentle Lionfish plume sway
    for (const pl of plumes) {
      pl.rotation.z = pl.userData.baseRotZ + Math.sin(t * 2.1 + pl.userData.phase) * 0.08;
    }
    // Natural underwater hover & subtle banking
    root.position.y = Math.sin(t * 1.15) * 0.09;
    root.rotation.z = Math.sin(t * 0.85) * 0.04;
    root.rotation.y = Math.sin(t * 0.55) * 0.08;
  };

  return { group: root, animate };
}

// ============================================================================
// 2. Sculpted 3D Octopus Builder (Day Octopus, Giant Pacific, Blue-Ringed!)
// ============================================================================
function makeOctopusSkinTexture(v) {
  const { c, ctx } = makeCanvas(512, 512);
  const grad = ctx.createRadialGradient(256, 200, 40, 256, 256, 300);
  grad.addColorStop(0, v.baseColor);
  grad.addColorStop(0.7, v.accentColor);
  grad.addColorStop(1, v.baseColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Organic mottled papillae spots
  for (let i = 0; i < 95; i++) {
    const x = (i * 137.5) % 512;
    const y = (i * 89.3) % 512;
    const r = 6 + (i % 16);
    ctx.fillStyle = i % 3 === 0 ? v.spotColor : v.accentColor;
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.2, r * 0.85, i, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Electric iridescent blue warning rings for Greater Blue-Ringed Octopus!
  if (v.ringColor) {
    for (let i = 0; i < 38; i++) {
      const x = 32 + ((i * 151.7) % 448);
      const y = 32 + ((i * 97.3) % 448);
      const r = 12 + (i % 8);
      // Dark chocolate halo around each ring
      ctx.fillStyle = "rgba(38, 22, 8, 0.85)";
      ctx.beginPath();
      ctx.arc(x, y, r + 6, 0, Math.PI * 2);
      ctx.fill();
      // Electric neon cyan-blue ring!
      ctx.strokeStyle = v.ringColor;
      ctx.lineWidth = 5;
      ctx.shadowColor = v.ringColor;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function buildOctopus(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const skinTex = makeOctopusSkinTexture(v);
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: skinTex,
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: 0.015,
    roughness: 0.34,
    clearcoat: 0.65,
    clearcoatRoughness: 0.18,
    emissive: v.ringColor ? new THREE.Color(0x003344) : new THREE.Color(0x000000),
    emissiveIntensity: v.ringColor ? 0.55 : 0,
  });

  // Bulbous organic mantle via smooth LatheGeometry
  const lathePts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const r = Math.sin(t * Math.PI) * (0.28 + 0.14 * Math.sin(t * Math.PI * 0.85));
    const y = t * 0.86;
    lathePts.push(new THREE.Vector2(Math.max(0.002, r), y));
  }
  const mantle = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 32), skinMat);
  mantle.position.set(-0.08, 0.14, 0);
  mantle.rotation.z = 0.42; // Tilted backward like a swimming octopus
  root.add(mantle);

  // Head / eye bridge + siphon funnel
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 20), skinMat);
  head.position.set(0.08, 0.12, 0);
  head.scale.set(1.15, 0.85, 1.08);
  root.add(head);

  const siphon = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.24, 14), skinMat);
  siphon.position.set(-0.04, 0.06, 0.23);
  siphon.rotation.set(0.7, 0.2, 0.8);
  root.add(siphon);

  // Expressive hooded eyes with authentic horizontal slit pupils!
  for (const side of [-1, 1]) {
    const brow = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skinMat);
    brow.position.set(0.19, 0.24, side * 0.18);
    brow.scale.set(1.1, 0.85, 0.9);
    root.add(brow);

    const eye = createEye(0.075, v.ringColor ? "#f0cf65" : "#e8c474", true);
    eye.position.set(0.25, 0.22, side * 0.20);
    eye.rotation.y = side > 0 ? 0.5 : Math.PI - 0.5;
    root.add(eye);
  }

  // 8 Articulated Sinuous Tentacles with rows of pale ivory suckers!
  const suckerMat = new THREE.MeshStandardMaterial({ color: v.suckerColor, roughness: 0.4 });
  const suckerGeo = new THREE.CylinderGeometry(0.022, 0.026, 0.016, 8);
  const arms = [];

  for (let a = 0; a < 8; a++) {
    const angle = (a / 8) * Math.PI * 2 + 0.35;
    const armGroup = new THREE.Group();
    const segs = 14;
    const joints = [];
    for (let s = 0; s < segs; s++) {
      const frac = s / (segs - 1);
      const r = 0.088 * Math.pow(1 - frac * 0.84, 1.05);
      const segLen = 0.11;
      const piece = new THREE.Mesh(
        new THREE.CapsuleGeometry(r, segLen * 0.65, 6, 10),
        skinMat
      );
      // Pair of underside suckers on first 11 segments
      if (s > 0 && s < segs - 2) {
        const sScale = 1 - frac * 0.72;
        for (const row of [-1, 1]) {
          const sk = new THREE.Mesh(suckerGeo, suckerMat);
          sk.scale.setScalar(sScale);
          sk.position.set(row * r * 0.48, 0, -r * 0.82);
          sk.rotation.x = Math.PI * 0.5;
          piece.add(sk);
        }
      }
      armGroup.add(piece);
      joints.push({ mesh: piece, frac });
    }
    root.add(armGroup);
    arms.push({ angle, joints, phaseOffset: a * 0.82 });
  }

  root.scale.setScalar(0.88 * (v.scale || 1));

  const animate = (t, dt, paused) => {
    if (paused) return;
    const spd = (v.swimSpeed || 0.9) * 1.9;
    // Gentle mantle breathing pulse
    const breath = 1 + Math.sin(t * spd * 1.1) * 0.045;
    mantle.scale.set(breath, 1 / Math.sqrt(breath), breath);
    // Blue-ringed octopus warning pulse!
    if (v.ringColor) {
      skinMat.emissiveIntensity = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.6));
    }

    // Update each tentacle's organic flowing 3D wave
    for (const arm of arms) {
      const cosA = Math.cos(arm.angle);
      const sinA = Math.sin(arm.angle);
      let prev = new THREE.Vector3(cosA * 0.12, -0.02, sinA * 0.12);
      for (let s = 0; s < arm.joints.length; s++) {
        const j = arm.joints[s];
        const f = j.frac;
        const radial = 0.15 + f * 0.96 + Math.sin(t * spd - f * 4.2 + arm.phaseOffset) * 0.14 * f;
        const swirl = Math.cos(t * spd * 0.8 - f * 3.4 + arm.phaseOffset) * 0.24 * f;
        const drop = -0.05 - Math.pow(f, 1.25) * 0.55 + Math.sin(t * spd - f * 3.8 + arm.phaseOffset) * 0.22 * f;

        const cur = new THREE.Vector3(
          cosA * radial - sinA * swirl,
          drop,
          sinA * radial + cosA * swirl
        );
        j.mesh.position.copy(cur);
        const dir = cur.clone().sub(prev);
        if (dir.lengthSq() > 1e-6) {
          j.mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
        }
        prev = cur;
      }
    }
    root.position.y = -0.06 + Math.sin(t * 1.1) * 0.07;
    root.rotation.y = Math.sin(t * 0.45) * 0.12;
  };

  return { group: root, animate };
}

// ============================================================================
// 3. Sculpted 3D Hawaiian Green Sea Turtle (Honu)
// ============================================================================
function makeTurtleShellTexture(v) {
  const { c, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = v.shellDark;
  ctx.fillRect(0, 0, 512, 512);

  // Sculpted polygonal vertebral & costal scutes with amber-olive sunburst rays!
  const scutes = [
    // Central 5 vertebral hexagons
    [256, 86, 62, 42], [256, 172, 74, 48], [256, 260, 78, 50], [256, 348, 70, 46], [256, 426, 54, 36],
    // Left & right costal scutes
    [138, 134, 72, 56], [374, 134, 72, 56],
    [122, 232, 80, 62], [390, 232, 80, 62],
    [138, 334, 74, 58], [374, 334, 74, 58],
    [172, 418, 52, 40], [340, 418, 52, 40],
  ];

  for (const [cx, cy, rx, ry] of scutes) {
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(rx, ry));
    grad.addColorStop(0, v.shellLight);
    grad.addColorStop(0.55, v.shellBase);
    grad.addColorStop(1, v.shellDark);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sunburst tortoiseshell striations
    ctx.strokeStyle = "rgba(235, 200, 120, 0.34)";
    ctx.lineWidth = 2.2;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6);
      ctx.lineTo(cx + Math.cos(a) * rx * 0.9, cy + Math.sin(a) * ry * 0.9);
      ctx.stroke();
    }
    ctx.strokeStyle = "#1c150a";
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTurtleSkinTexture(v) {
  const { c, ctx } = makeCanvas(256, 256);
  ctx.fillStyle = v.skinColor;
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = v.spotColor;
  for (let i = 0; i < 65; i++) {
    const x = (i * 59) % 256;
    const y = (i * 97) % 256;
    ctx.beginPath();
    ctx.ellipse(x, y, 10 + (i % 7), 7 + (i % 5), i * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function buildTurtle(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const shellMat = new THREE.MeshPhysicalMaterial({
    map: makeTurtleShellTexture(v),
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: 0.012,
    roughness: 0.32,
    clearcoat: 0.72,
    clearcoatRoughness: 0.16,
  });
  const skinMat = new THREE.MeshPhysicalMaterial({
    map: makeTurtleSkinTexture(v),
    bumpMap: SHARED_SCALE_BUMP,
    bumpScale: 0.014,
    roughness: 0.42,
    clearcoat: 0.4,
  });

  // Domed heart-shaped carapace
  const shellGeo = new THREE.SphereGeometry(0.68, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const pos = shellGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    // Heart-like taper toward rear (-X)
    const rearTaper = x < 0 ? 1 + x * 0.36 : 1;
    pos.setXYZ(i, x * 1.18, y * 0.44, z * 0.92 * rearTaper);
  }
  shellGeo.computeVertexNormals();
  const carapace = new THREE.Mesh(shellGeo, shellMat);
  root.add(carapace);

  // Cream-gold plastron underside
  const plastron = new THREE.Mesh(
    new THREE.SphereGeometry(0.64, 24, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({ color: 0xe8d7a8, roughness: 0.48 })
  );
  plastron.scale.set(1.12, 0.22, 0.86);
  root.add(plastron);

  // Neck & Sculpted Head
  const headGroup = new THREE.Group();
  headGroup.position.set(0.76, 0.02, 0);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.30, 14), skinMat);
  neck.rotation.z = Math.PI * 0.5;
  headGroup.add(neck);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 16), skinMat);
  skull.position.set(0.20, 0.03, 0);
  skull.scale.set(1.32, 0.88, 0.84);
  headGroup.add(skull);

  for (const side of [-1, 1]) {
    const eye = createEye(0.038, "#3e3322");
    eye.position.set(0.27, 0.06, side * 0.115);
    eye.rotation.y = side > 0 ? 0.3 : Math.PI - 0.3;
    headGroup.add(eye);
  }
  root.add(headGroup);

  // Sweeping Wing-Like Fore-Flippers!
  const flipperShape = new THREE.Shape();
  flipperShape.moveTo(0, 0.08);
  flipperShape.bezierCurveTo(0.22, 0.14, 0.48, -0.05, 0.92, -0.34);
  flipperShape.quadraticCurveTo(0.84, -0.44, 0.46, -0.28);
  flipperShape.quadraticCurveTo(0.16, -0.18, 0, -0.08);
  flipperShape.closePath();
  const foreGeo = new THREE.ExtrudeGeometry(flipperShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.014,
    bevelSegments: 4,
  });
  foreGeo.rotateX(Math.PI * 0.5);

  const foreFlippers = [];
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(0.42, -0.02, side * 0.48);
    const mesh = new THREE.Mesh(foreGeo, skinMat);
    if (side < 0) mesh.scale.z = -1;
    mesh.rotation.y = side * -0.95;
    pivot.add(mesh);
    pivot.userData.side = side;
    root.add(pivot);
    foreFlippers.push(pivot);
  }

  // Trailing Hind Flippers
  const hindGeo = new THREE.SphereGeometry(0.18, 16, 12);
  hindGeo.scale(1.6, 0.22, 0.72);
  for (const side of [-1, 1]) {
    const hind = new THREE.Mesh(hindGeo, skinMat);
    hind.position.set(-0.68, -0.04, side * 0.26);
    hind.rotation.y = side * 0.35;
    root.add(hind);
  }

  const animate = (t, dt, paused) => {
    if (paused) return;
    // Graceful underwater figure-8 wing flight stroke!
    const beat = Math.sin(t * 1.85);
    const pitch = Math.cos(t * 1.85);
    for (const f of foreFlippers) {
      const s = f.userData.side;
      f.rotation.x = s * (beat * 0.52);
      f.rotation.z = pitch * 0.22;
    }
    headGroup.rotation.z = Math.sin(t * 1.1) * 0.06;
    headGroup.rotation.y = Math.sin(t * 0.7) * 0.08;
    root.position.y = Math.sin(t * 1.85 - 0.6) * 0.11;
    root.rotation.z = Math.sin(t * 1.85) * 0.05;
  };

  return { group: root, animate };
}

// ============================================================================
// 4. Sculpted 3D Manta Ray & Spotted Eagle Ray
// ============================================================================
function makeRayTexture(v) {
  const { c, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = v.topColor;
  ctx.fillRect(0, 0, 512, 512);

  if (v.style === "manta") {
    // Signature luminous white shoulder chevrons of Reef Manta Ray!
    ctx.fillStyle = v.shoulderColor;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.quadraticCurveTo(175, 115, 118, 185);
    ctx.quadraticCurveTo(180, 175, 240, 148);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.quadraticCurveTo(337, 115, 394, 185);
    ctx.quadraticCurveTo(332, 175, 272, 148);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  } else {
    // Spotted Eagle Ray: glowing snowy ocelli & polka-dots!
    for (let i = 0; i < 150; i++) {
      const x = 40 + ((i * 113.7) % 432);
      const y = 70 + ((i * 83.1) % 380);
      const r = 4.5 + (i % 6);
      ctx.strokeStyle = v.spotColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = "rgba(235, 246, 255, 0.72)";
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildRay(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const span = v.wingspan;
  const chord = 1.48;

  // Parametric continuous wing-disc grid (40 x 40) with smooth airfoil thickness!
  const nx = 36, nz = 44;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iz = 0; iz <= nz; iz++) {
    const zv = iz / nz; // 0 (-span/2) .. 0.5 (center) .. 1 (+span/2)
    const zn = (zv - 0.5) * 2; // -1 .. 1
    const absZ = Math.abs(zn);
    // Swept manta/eagle diamond chord envelope
    const leadingX = 0.52 * chord * (1 - Math.pow(absZ, 0.88) * 1.12);
    const trailingX = -0.48 * chord * (1 - Math.pow(absZ, 0.92) * 0.86);
    const bodyThick = 0.13 * Math.exp(-Math.pow(absZ * 2.5, 2)) + 0.025 * (1 - absZ);

    for (let ix = 0; ix <= nx; ix++) {
      const xu = ix / nx; // 0 (leading) -> 1 (trailing)
      const x = leadingX + (trailingX - leadingX) * xu;
      const z = zn * span * 0.5;
      const y = Math.sin(xu * Math.PI) * bodyThick;
      positions.push(x, y, z);
      uvs.push(zv, xu);
    }
  }
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const a = iz * (nx + 1) + ix;
      const b = a + (nx + 1);
      indices.push(a, a + 1, b);
      indices.push(a + 1, b + 1, b);
    }
  }

  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  wingGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  wingGeo.setIndex(indices);
  wingGeo.computeVertexNormals();
  wingGeo.userData.restPos = new Float32Array(positions);

  const topMat = new THREE.MeshPhysicalMaterial({
    map: makeRayTexture(v),
    roughness: 0.34,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
    side: THREE.FrontSide,
  });
  const bellyMat = new THREE.MeshPhysicalMaterial({
    color: v.bellyColor,
    roughness: 0.45,
    clearcoat: 0.35,
    side: THREE.BackSide,
  });

  const topMesh = new THREE.Mesh(wingGeo, topMat);
  const bellyMesh = new THREE.Mesh(wingGeo, bellyMat);
  root.add(topMesh, bellyMesh);

  // Species-specific head features
  const darkMat = new THREE.MeshPhysicalMaterial({ color: v.topColor, roughness: 0.35, clearcoat: 0.6 });
  if (v.style === "manta") {
    // Iconic twin curled cephalic horn lobes flanking the wide mouth!
    for (const side of [-1, 1]) {
      const hornPts = [
        new THREE.Vector3(0.58, 0.0, side * 0.22),
        new THREE.Vector3(0.84, -0.02, side * 0.20),
        new THREE.Vector3(0.98, -0.05, side * 0.14),
      ];
      const hornGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hornPts), 14, 0.048, 10, false);
      const horn = new THREE.Mesh(hornGeo, darkMat);
      root.add(horn);

      const eye = createEye(0.028, "#b8c8d8");
      eye.position.set(0.68, 0.03, side * 0.26);
      eye.rotation.y = side > 0 ? 0.2 : Math.PI - 0.2;
      root.add(eye);
    }
  } else {
    // Sculpted duck-billed Spotted Eagle Ray snout!
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14), darkMat);
    snout.position.set(0.76, 0.02, 0);
    snout.scale.set(1.5, 0.55, 0.78);
    root.add(snout);
    for (const side of [-1, 1]) {
      const eye = createEye(0.032, "#e8d27c");
      eye.position.set(0.72, 0.07, side * 0.12);
      eye.rotation.y = side > 0 ? 0.3 : Math.PI - 0.3;
      root.add(eye);
    }
  }

  // Long graceful tapering whip tail
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.62, 0.01, 0),
    new THREE.Vector3(-0.62 - v.tailLength * 0.45, -0.02, 0),
    new THREE.Vector3(-0.62 - v.tailLength, 0.02, 0),
  ]);
  const tailGeo = new THREE.TubeGeometry(tailCurve, 24, 0.022, 8, false);
  const tPos = tailGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const f = Math.floor(i / 9) / 24;
    const cPt = tailCurve.getPoint(Math.min(1, f));
    const taper = 1 - f * 0.88;
    tPos.setXYZ(i, cPt.x, cPt.y + (tPos.getY(i) - cPt.y) * taper, cPt.z + (tPos.getZ(i) - cPt.z) * taper);
  }
  tailGeo.computeVertexNormals();
  tailGeo.userData.restPos = new Float32Array(tPos.array);
  const tail = new THREE.Mesh(tailGeo, darkMat);
  root.add(tail);

  root.scale.setScalar(0.84);

  const animate = (t, dt, paused) => {
    if (paused) return;
    // Hypnotic traveling sinusoidal wave along wingtips!
    const rest = wingGeo.userData.restPos;
    const pos = wingGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const rx = rest[i * 3];
      const ry = rest[i * 3 + 1];
      const rz = rest[i * 3 + 2];
      const wingFrac = Math.abs(rz) / (span * 0.5);
      const lift = Math.pow(wingFrac, 1.45) * 0.46 * Math.sin(t * 2.1 - wingFrac * 2.2 - rx * 1.1);
      pos.setXYZ(i, rx, ry + lift, rz);
    }
    pos.needsUpdate = true;
    wingGeo.computeVertexNormals();

    // Gentle trailing whip tail wave
    const tRest = tailGeo.userData.restPos;
    const tp = tailGeo.attributes.position;
    for (let i = 0; i < tp.count; i++) {
      const rx = tRest[i * 3];
      const ry = tRest[i * 3 + 1];
      const rz = tRest[i * 3 + 2];
      const along = Math.max(0, (-0.62 - rx) / v.tailLength);
      tp.setXYZ(i, rx, ry + Math.sin(t * 2.1 - along * 3.2) * 0.14 * along, rz);
    }
    tp.needsUpdate = true;

    root.position.y = Math.sin(t * 2.1 - 0.9) * 0.12;
    root.rotation.z = Math.sin(t * 2.1) * 0.04;
  };

  return { group: root, animate };
}

// ============================================================================
// 5. Sculpted 3D Sharks (Whale Shark, Scalloped Hammerhead, Whitetip Reef)
// ============================================================================
function makeSharkSkinTexture(v) {
  const { c, ctx } = makeCanvas(1024, 512);
  const W = 1024, H = 512;

  // Countershading: slate dorsal to bright white belly
  const paintHalf = (flip) => {
    ctx.save();
    if (flip) {
      ctx.translate(0, H);
      ctx.scale(1, -1);
    }
    const grad = ctx.createLinearGradient(0, 0, 0, H * 0.52);
    grad.addColorStop(0, v.bodyColor);
    grad.addColorStop(0.56, v.bodyColor);
    grad.addColorStop(0.72, v.bellyColor);
    grad.addColorStop(1, v.bellyColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H * 0.52);

    // 5 crisp dark lateral gill slits!
    ctx.strokeStyle = "rgba(15, 22, 32, 0.72)";
    ctx.lineWidth = 4;
    for (let g = 0; g < 5; g++) {
      const gx = W * (0.20 + g * 0.017);
      ctx.beginPath();
      ctx.moveTo(gx, H * 0.18);
      ctx.lineTo(gx - 3, H * 0.32);
      ctx.stroke();
    }

    // Whale Shark: iconic constellation of starry pale spots & checkerboard stripes!
    if (v.style === "whale") {
      ctx.strokeStyle = "rgba(218, 238, 255, 0.34)";
      ctx.lineWidth = 4;
      for (let x = W * 0.18; x < W * 0.88; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H * 0.30);
        ctx.stroke();
      }
      ctx.fillStyle = "#e6f4ff";
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 24; col++) {
          const sx = W * 0.08 + col * 36 + (row % 2) * 14;
          const sy = 16 + row * 28 + Math.sin(col) * 4;
          if (sy < H * 0.31) {
            ctx.beginPath();
            ctx.arc(sx, sy, 3.8 + ((row + col) % 3), 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }
    ctx.restore();
  };
  paintHalf(false);
  paintHalf(true);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildShark(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const L = v.length;

  // Hydrodynamic lofted shark torso
  const segU = 44, segV = 28;
  const positions = [], uvs = [], indices = [];
  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.5 - u) * L;
    const girth = Math.sin(Math.PI * Math.pow(u, 0.62));
    const headFlat = v.style === "whale" ? 1 + 0.35 * Math.exp(-Math.pow(u * 5, 2)) : 1;
    const ry = Math.max(0.004, (0.04 + 0.28 * girth) * (v.style === "whale" ? 1.15 : 0.92));
    const rz = Math.max(0.004, (0.04 + 0.25 * girth) * headFlat * (v.style === "whale" ? 1.32 : 0.92));
    const nose = u === 0 ? 0.002 : Math.min(1, Math.pow(u * 12, 0.48));
    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const th = vf * Math.PI * 2;
      positions.push(x, Math.cos(th) * ry * nose, Math.sin(th) * rz * nose);
      uvs.push(u, vf);
    }
  }
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j, b = a + segV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const bodyGeo = new THREE.BufferGeometry();
  bodyGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  bodyGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  bodyGeo.setIndex(indices);
  bodyGeo.computeVertexNormals();
  bodyGeo.userData.restPos = new Float32Array(positions);

  const skinMat = new THREE.MeshPhysicalMaterial({
    map: makeSharkSkinTexture(v),
    roughness: 0.36,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, skinMat);
  root.add(bodyMesh);

  // Dorsal Fin (with white paint tip for Whitetip Reef Shark!)
  const makeTriFin = (w, h, tipWhite = false) => {
    const sh = new THREE.Shape();
    sh.moveTo(w * 0.5, 0);
    sh.quadraticCurveTo(w * 0.1, h * 0.72, -w * 0.28, h);
    sh.quadraticCurveTo(-w * 0.18, h * 0.42, -w * 0.45, 0);
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.025, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 3 });
    g.translate(0, 0, -0.0125);
    g.userData.restPos = new Float32Array(g.attributes.position.array);
    const mat = new THREE.MeshPhysicalMaterial({
      map: tipWhite ? makeFinTexture(v.bodyColor, "#ffffff", "edged", 1.0) : null,
      color: tipWhite ? 0xffffff : v.bodyColor,
      roughness: 0.35,
      clearcoat: 0.55,
    });
    return new THREE.Mesh(g, mat);
  };

  const dorsal1 = makeTriFin(0.46, v.style === "hammerhead" ? 0.54 : 0.42, v.style === "whitetip");
  dorsal1.position.set(L * 0.06, 0.22, 0);
  root.add(dorsal1);

  const dorsal2 = makeTriFin(0.20, 0.16, false);
  dorsal2.position.set(-L * 0.28, 0.10, 0);
  root.add(dorsal2);

  // Sweeping Pectoral Hydrofoils
  const pecShape = new THREE.Shape();
  pecShape.moveTo(0.18, 0);
  pecShape.quadraticCurveTo(-0.08, 0.45, -0.34, 0.68);
  pecShape.quadraticCurveTo(-0.24, 0.26, -0.22, 0);
  pecShape.closePath();
  const pecGeo = new THREE.ExtrudeGeometry(pecShape, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
  pecGeo.rotateX(Math.PI * 0.5);
  const pecMat = new THREE.MeshPhysicalMaterial({ color: v.bodyColor, roughness: 0.36, clearcoat: 0.5 });
  for (const side of [-1, 1]) {
    const p = new THREE.Mesh(pecGeo, pecMat);
    p.position.set(L * 0.16, -0.10, side * 0.16);
    if (side < 0) p.scale.z = -1;
    p.rotation.x = side * 0.22;
    root.add(p);
  }

  // Asymmetric Heterocercal Shark Tail Fin
  const tailSh = new THREE.Shape();
  tailSh.moveTo(0, 0.08);
  tailSh.quadraticCurveTo(-0.22, 0.34, -0.58, 0.62);
  tailSh.quadraticCurveTo(-0.34, 0.24, -0.24, 0.02);
  tailSh.quadraticCurveTo(-0.34, -0.22, -0.44, -0.36);
  tailSh.quadraticCurveTo(-0.18, -0.18, 0, -0.07);
  tailSh.closePath();
  const tailGeo = new THREE.ExtrudeGeometry(tailSh, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.008, bevelSegments: 2 });
  tailGeo.translate(0, 0, -0.011);
  tailGeo.userData.restPos = new Float32Array(tailGeo.attributes.position.array);
  const tailMesh = new THREE.Mesh(
    tailGeo,
    new THREE.MeshPhysicalMaterial({
      color: v.bodyColor,
      roughness: 0.36,
      clearcoat: 0.55,
    })
  );
  tailMesh.position.set(-L * 0.46, 0, 0);
  root.add(tailMesh);

  // Whitetip white paint accent right on dorsal & upper tail tips!
  if (v.style === "whitetip") {
    const tipMat = new THREE.MeshStandardMaterial({ color: 0xf7fbff, roughness: 0.35 });
    const dTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), tipMat);
    dTip.position.set(-0.08, 0.38, 0);
    dTip.scale.set(1.2, 1.3, 0.35);
    dorsal1.add(dTip);

    const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), tipMat);
    tTip.position.set(-0.52, 0.56, 0);
    tTip.scale.set(1.3, 1.2, 0.35);
    tailMesh.add(tTip);
  }

  // Species-specific Head & Eyes!
  if (v.style === "hammerhead") {
    // Iconic Scalloped Hammerhead Cephalofoil!
    const foilGeo = new THREE.BoxGeometry(0.22, 0.075, 0.88, 6, 2, 16);
    const fPos = foilGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i), fy = fPos.getY(i), fz = fPos.getZ(i);
      const zFrac = Math.abs(fz) / 0.44;
      const sweepBack = -0.10 * zFrac * zFrac;
      const scallop = fx > 0 ? Math.cos(zFrac * Math.PI * 3) * 0.014 : 0;
      fPos.setXYZ(i, fx * (1 - zFrac * 0.25) + sweepBack + scallop, fy * (1 - zFrac * 0.35), fz);
    }
    foilGeo.computeVertexNormals();
    const foil = new THREE.Mesh(foilGeo, pecMat);
    foil.position.set(L * 0.44, 0.02, 0);
    root.add(foil);

    // Eyes mounted on the outer tips of the hammer!
    for (const side of [-1, 1]) {
      const eye = createEye(0.032, "#e8d27c");
      eye.position.set(L * 0.40, 0.02, side * 0.43);
      eye.rotation.y = side > 0 ? 0.1 : Math.PI - 0.1;
      root.add(eye);
    }
  } else {
    for (const side of [-1, 1]) {
      const eye = createEye(v.style === "whale" ? 0.030 : 0.034, v.style === "whale" ? "#1d2a38" : "#d8c882");
      eye.position.set(L * (v.style === "whale" ? 0.43 : 0.37), 0.03, side * (v.style === "whale" ? 0.24 : 0.14));
      eye.rotation.y = side > 0 ? 0.25 : Math.PI - 0.25;
      root.add(eye);
    }
  }

  root.scale.setScalar(0.86);

  const deformList = [bodyMesh, tailMesh, dorsal2];
  const animate = (t, dt, paused) => {
    if (paused) return;
    const phase = t * 2.85;
    for (const m of deformList) {
      const geo = m.geometry;
      const rest = geo.userData.restPos;
      if (!rest) continue;
      const pos = geo.attributes.position;
      const ox = m.position.x;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
        const along = Math.max(0, (L * 0.45 - (rx + ox)) / (L * 1.15));
        const wave = Math.sin(phase - along * 4.0) * Math.pow(along, 1.65) * 0.24;
        pos.setXYZ(i, rx, ry, rz + wave);
      }
      pos.needsUpdate = true;
    }
    root.position.y = Math.sin(t * 1.0) * 0.08;
    root.rotation.y = Math.sin(t * 0.45) * 0.08;
  };

  return { group: root, animate };
}

// ============================================================================
// 6. Sculpted 3D Yellowmargin Moray Eel
// ============================================================================
function makeMorayTexture(v) {
  const { c, ctx } = makeCanvas(1024, 256);
  ctx.fillStyle = v.baseColor;
  ctx.fillRect(0, 0, 1024, 256);
  for (let i = 0; i < 420; i++) {
    const x = (i * 173.3) % 1024;
    const y = (i * 67.1) % 256;
    ctx.fillStyle = i % 3 === 0 ? v.spotColor : "#a89258";
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.ellipse(x, y, 5 + (i % 9), 4 + (i % 7), i, 0, Math.PI * 2);
    ctx.fill();
  }
  // Signature bright lime-yellow dorsal margin!
  ctx.globalAlpha = 0.95;
  ctx.fillStyle = v.marginColor;
  ctx.fillRect(0, 0, 1024, 18);
  ctx.fillRect(0, 238, 1024, 18);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function buildMoray(sp) {
  const root = new THREE.Group();
  const v = sp.visual;
  const L = v.length;
  const segU = 60, segV = 20;
  const positions = [], uvs = [], indices = [];

  for (let i = 0; i <= segU; i++) {
    const u = i / segU;
    const x = (0.48 - u) * L;
    const env = u < 0.12 ? 0.55 + (u / 0.12) * 0.45 : Math.pow(1 - (u - 0.12) / 0.92, 0.55);
    const ry = Math.max(0.01, 0.145 * env);
    const rz = Math.max(0.008, 0.105 * env);
    for (let j = 0; j <= segV; j++) {
      const vf = j / segV;
      const th = vf * Math.PI * 2;
      // Continuous raised dorsal fin crest along top (theta ~ 0 or 2pi)
      const crest = Math.pow(Math.max(0, Math.cos(th)), 10) * 0.085 * (u > 0.1 ? 1 : u / 0.1);
      positions.push(x, Math.cos(th) * ry + crest, Math.sin(th) * rz);
      uvs.push(u * 2, vf);
    }
  }
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * (segV + 1) + j, b = a + segV + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.userData.restPos = new Float32Array(positions);

  const skinMat = new THREE.MeshPhysicalMaterial({
    map: makeMorayTexture(v),
    roughness: 0.26,
    clearcoat: 0.82,
    clearcoatRoughness: 0.12,
  });
  const body = new THREE.Mesh(geo, skinMat);
  root.add(body);

  // Expressive hinged lower jaw & sharp translucent teeth!
  const jawPivot = new THREE.Group();
  jawPivot.position.set(L * 0.40, -0.04, 0);
  const lowerJaw = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.24, 6, 10), skinMat);
  lowerJaw.rotation.z = Math.PI * 0.5;
  lowerJaw.position.set(0.11, -0.02, 0);
  jawPivot.add(lowerJaw);

  const toothMat = new THREE.MeshStandardMaterial({ color: 0xf5f5ee, roughness: 0.2 });
  for (let k = 0; k < 5; k++) {
    for (const side of [-1, 1]) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(0.008, 0.032, 6), toothMat);
      tooth.position.set(0.05 + k * 0.04, 0.025, side * 0.032);
      jawPivot.add(tooth);
    }
  }
  root.add(jawPivot);

  for (const side of [-1, 1]) {
    const eye = createEye(0.032, v.eyeColor);
    eye.position.set(L * 0.43, 0.045, side * 0.075);
    eye.rotation.y = side > 0 ? 0.3 : Math.PI - 0.3;
    root.add(eye);
  }

  root.scale.setScalar(0.9);

  const animate = (t, dt, paused) => {
    if (paused) return;
    const rest = geo.userData.restPos;
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
      const along = Math.max(0, (L * 0.48 - rx) / L);
      const swayZ = Math.sin(t * 2.4 - along * 6.5) * (0.04 + along * 0.32);
      const swayY = Math.cos(t * 1.6 - along * 4.5) * along * 0.08;
      pos.setXYZ(i, rx, ry + swayY, rz + swayZ);
    }
    pos.needsUpdate = true;
    // Rhythmic gill-pumping open-mouth breathing!
    jawPivot.rotation.z = -0.22 - Math.sin(t * 2.2) * 0.14;
    root.position.y = Math.sin(t * 1.1) * 0.07;
  };

  return { group: root, animate };
}

// ============================================================================
// Underwater Ocean Backdrop & Specimen Studio Scene
// ============================================================================
const SKIN_CACHE = new Map();

// Build any creature by archetype. Returns { group, animate(t, dt, paused) }.
// Reef fish face +X with length ~1.35 units; other archetypes are roughly 1.6-2.5 units long.
export function buildCreature(sp) {
  switch (sp.archetype) {
    case "octopus":
      return buildOctopus(sp);
    case "turtle":
      return buildTurtle(sp);
    case "ray":
      return buildRay(sp);
    case "shark":
      return buildShark(sp);
    case "moray":
      return buildMoray(sp);
    default:
      return buildReefFish(sp);
  }
}

export class OceanStage {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x0c4f6b, 0.044);

    this.time = 0;
    this.paused = false;
    this.activeCreature = null;
    this.compareGroup = null;
    this.showCompare = false;
    this.playTimer = 0;
    this.kelpFronds = [];
    this.treats = [];
    this.bgFish = [];

    // 1. Watercolor Pelagic Ocean Dome
    this.domeMat = new THREE.ShaderMaterial({
      vertexShader: oceanDomeVertex,
      fragmentShader: oceanDomeFragment,
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uTopColor: { value: new THREE.Color(0x36c7c4) },
        uMidColor: { value: new THREE.Color(0x116b8a) },
        uDeepColor: { value: new THREE.Color(0x072b45) },
      },
    });
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(28, 32, 24), this.domeMat));

    // 2. Warm Storybook Gouache Studio Lighting
    this.sunLight = new THREE.DirectionalLight(0xfff5d6, 2.75);
    this.sunLight.position.set(3.5, 8.5, 4.5);
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.HemisphereLight(0x88f2e8, 0x164a5e, 1.55);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(0xffd7a8, 1.25);
    this.rimLight.position.set(-5.0, 2.2, -4.5);
    this.scene.add(this.rimLight);

    // 3. Golden-Aqua Storybook Sunbeams
    this.rays = [];
    const rayGeo = new THREE.ConeGeometry(1.85, 16, 16, 1, true);
    for (let i = 0; i < 6; i++) {
      const mat = new THREE.ShaderMaterial({
        vertexShader: rayVertex,
        fragmentShader: rayFragment,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uPhase: { value: i * 1.4 },
          uColor: { value: new THREE.Color(0xb8fff2) },
        },
      });
      const beam = new THREE.Mesh(rayGeo, mat);
      beam.position.set(-4.5 + i * 2.1, 3.2, -3.5 - (i % 3) * 1.8);
      beam.rotation.z = -0.22 + (i % 2) * 0.08;
      beam.rotation.x = 0.14;
      this.scene.add(beam);
      this.rays.push(mat);
    }

    // 4. Warm Sandy Storybook Seabed with Caustics
    const floorGeo = new THREE.PlaneGeometry(42, 42, 48, 48);
    floorGeo.rotateX(-Math.PI * 0.5);
    const fPos = floorGeo.attributes.position;
    for (let i = 0; i < fPos.count; i++) {
      const x = fPos.getX(i), z = fPos.getZ(i);
      fPos.setY(i, Math.sin(x * 0.4) * Math.cos(z * 0.35) * 0.25);
    }
    floorGeo.computeVertexNormals();
    this.seabedMat = new THREE.ShaderMaterial({
      vertexShader: seabedVertex,
      fragmentShader: seabedFragment,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uSandColor: { value: new THREE.Color(0xb0a486) },
        uFogColor: { value: new THREE.Color(0x0c4f6b) },
      },
    });
    const floor = new THREE.Mesh(floorGeo, this.seabedMat);
    floor.position.y = -2.35;
    this.scene.add(floor);

    // 5. Pop-Up Picture-Book Coral Garden, Swaying Kelp & Starfish!
    this.reefGroup = new THREE.Group();
    this.reefGroup.position.y = -2.35;
    const coralPalette = [0xe87b64, 0xf2be5c, 0x52c7b8, 0xb886d8, 0xeb92a8, 0x62b886];
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2 + 0.25;
      const rad = 3.1 + (i % 4) * 1.65;
      const col = coralPalette[i % coralPalette.length];
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.72,
      });
      const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42 + (i % 3) * 0.25, 1), mat);
      boulder.position.set(Math.cos(angle) * rad, 0.14, Math.sin(angle) * rad);
      boulder.scale.set(1.25, 0.62 + (i % 3) * 0.34, 1.0);
      this.reefGroup.add(boulder);

      // Painted staghorn / sea-fan branches
      if (i % 2 === 0) {
        for (let b = 0; b < 5; b++) {
          const branch = new THREE.Mesh(
            new THREE.CapsuleGeometry(0.045, 0.55 + (b % 2) * 0.32, 5, 8),
            mat
          );
          branch.position.set(
            boulder.position.x + Math.cos(b * 1.4) * 0.24,
            0.52,
            boulder.position.z + Math.sin(b * 1.4) * 0.24
          );
          branch.rotation.set((b - 2) * 0.22, 0, (b % 2 ? 1 : -1) * 0.28);
          this.reefGroup.add(branch);
        }
      }

      // Gently swaying illustrated kelp / seagrass ribbons!
      if (i % 3 === 0) {
        const kelpMat = new THREE.MeshStandardMaterial({
          color: 0x3da87e,
          roughness: 0.65,
          side: THREE.DoubleSide,
        });
        for (let k = 0; k < 3; k++) {
          const h = 1.6 + (k % 2) * 0.75;
          const kGeo = new THREE.PlaneGeometry(0.24, h, 2, 10);
          kGeo.translate(0, h * 0.5, 0);
          const frond = new THREE.Mesh(kGeo, kelpMat);
          frond.position.set(
            Math.cos(angle) * (rad - 0.35) + (k - 1) * 0.22,
            0.0,
            Math.sin(angle) * (rad - 0.35) + k * 0.16
          );
          frond.rotation.y = angle + k * 0.7;
          frond.userData.phase = i * 0.8 + k * 1.1;
          frond.userData.restPos = new Float32Array(kGeo.attributes.position.array);
          this.reefGroup.add(frond);
          this.kelpFronds.push(frond);
        }
      }
    }

    // Playful little painted starfish resting on the sunlit sand!
    const starMat = new THREE.MeshStandardMaterial({ color: 0xf0785a, roughness: 0.6 });
    [
      [1.8, -1.9, 0.4],
      [-2.1, -2.5, 1.2],
      [3.1, 1.4, 2.3],
    ].forEach(([sx, sz, rot]) => {
      const star = new THREE.Group();
      for (let arm = 0; arm < 5; arm++) {
        const a = (arm / 5) * Math.PI * 2;
        const limb = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.28, 6), starMat);
        limb.rotation.z = -Math.PI * 0.5;
        limb.rotation.y = a;
        limb.position.set(Math.cos(a) * 0.12, 0.04, -Math.sin(a) * 0.12);
        star.add(limb);
      }
      star.position.set(sx, 0.08, sz);
      star.rotation.y = rot;
      this.reefGroup.add(star);
    });
    this.scene.add(this.reefGroup);

    // Distant tiny picture-book school of painted fish gliding in the background!
    const tinyBody = new THREE.SphereGeometry(0.08, 8, 6);
    tinyBody.scale(1.6, 0.8, 0.45);
    const tinyMat = new THREE.MeshBasicMaterial({ color: 0xffe49e, transparent: true, opacity: 0.45 });
    for (let i = 0; i < 14; i++) {
      const f = new THREE.Mesh(tinyBody, tinyMat);
      f.userData.angle = (i / 14) * Math.PI * 2;
      f.userData.radius = 5.4 + (i % 3) * 1.1;
      f.userData.y = -0.3 + (i % 5) * 0.42;
      f.userData.speed = 0.14 + (i % 3) * 0.03;
      this.scene.add(f);
      this.bgFish.push(f);
    }

    // 6. Drifting Sunlit Sparkles & Pearly Watercolor Bubbles
    const pCount = 220;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    this.plankton = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xfff4c4,
        size: 0.055,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.scene.add(this.plankton);

    // Translucent rising bubbles
    this.bubbles = [];
    const bGeo = new THREE.SphereGeometry(0.045, 12, 10);
    const bMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6ffff,
      roughness: 0.04,
      transmission: 0.78,
      transparent: true,
      opacity: 0.58,
      clearcoat: 1.0,
    });
    for (let i = 0; i < 32; i++) {
      const bm = new THREE.Mesh(bGeo, bMat);
      bm.scale.setScalar(0.45 + Math.random() * 1.15);
      bm.position.set((Math.random() - 0.5) * 8, -2.2 + Math.random() * 6, -2.5 + Math.random() * 5);
      bm.userData.speed = 0.25 + Math.random() * 0.45;
      bm.userData.wobble = Math.random() * 6.28;
      this.scene.add(bm);
      this.bubbles.push(bm);
    }

    // Creature Mount
    this.specimenMount = new THREE.Group();
    this.specimenMount.position.set(0, 0.06, 0);
    this.scene.add(this.specimenMount);
  }

  triggerPlayfulReaction() {
    this.playTimer = 2.6;
    // Release a celebratory swirl of golden storybook snack morsels & pearly bubbles!
    const treatMat = new THREE.MeshStandardMaterial({
      color: 0xffd25a,
      emissive: 0xff9f38,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    const treatGeo = new THREE.SphereGeometry(0.045, 10, 8);
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(treatGeo, treatMat);
      const a = (i / 16) * Math.PI * 2;
      m.position.set(Math.cos(a) * 0.5, 0.9 + Math.random() * 0.6, Math.sin(a) * 0.5);
      m.userData.vx = (Math.random() - 0.5) * 0.45;
      m.userData.vy = -0.35 - Math.random() * 0.35;
      m.userData.vz = (Math.random() - 0.5) * 0.45;
      m.userData.life = 2.4;
      this.specimenMount.add(m);
      this.treats.push(m);
    }
  }

  setAtmosphere(theme = "tropical") {
    if (theme === "kelp") {
      this.domeMat.uniforms.uTopColor.value.set(0x45b094);
      this.domeMat.uniforms.uMidColor.value.set(0x16635b);
      this.domeMat.uniforms.uDeepColor.value.set(0x072b2b);
      this.scene.fog.color.set(0x13524d);
      this.seabedMat.uniforms.uFogColor.value.set(0x13524d);
      this.seabedMat.uniforms.uSandColor.value.set(0x889974);
      this.rays.forEach((m) => m.uniforms.uColor.value.set(0xccf7d4));
    } else if (theme === "night") {
      this.domeMat.uniforms.uTopColor.value.set(0x244e85);
      this.domeMat.uniforms.uMidColor.value.set(0x102952);
      this.domeMat.uniforms.uDeepColor.value.set(0x061229);
      this.scene.fog.color.set(0x0d2448);
      this.seabedMat.uniforms.uFogColor.value.set(0x0d2448);
      this.seabedMat.uniforms.uSandColor.value.set(0x6c7c96);
      this.rays.forEach((m) => m.uniforms.uColor.value.set(0xc9e2ff));
    } else {
      this.domeMat.uniforms.uTopColor.value.set(0x36c7c4);
      this.domeMat.uniforms.uMidColor.value.set(0x116b8a);
      this.domeMat.uniforms.uDeepColor.value.set(0x072b45);
      this.scene.fog.color.set(0x0c4f6b);
      this.seabedMat.uniforms.uFogColor.value.set(0x0c4f6b);
      this.seabedMat.uniforms.uSandColor.value.set(0xb0a486);
      this.rays.forEach((m) => m.uniforms.uColor.value.set(0xb8fff2));
    }
  }

  loadSpecies(sp, siteId = null) {
    // Clear previous specimen
    while (this.specimenMount.children.length) {
      this.specimenMount.remove(this.specimenMount.children[0]);
    }
    this.activeCreature = null;
    this.compareGroup = null;

    // Pick ocean atmosphere lighting from site or species habitat
    if (siteId === "monterey-bay" || sp.id === "garibaldi" || sp.id === "giantPacificOctopus") {
      this.setAtmosphere("kelp");
    } else if (siteId === "kona-manta") {
      this.setAtmosphere("night");
    } else {
      this.setAtmosphere("tropical");
    }

    let built;
    switch (sp.archetype) {
      case "octopus":
        built = buildOctopus(sp);
        break;
      case "turtle":
        built = buildTurtle(sp);
        break;
      case "ray":
        built = buildRay(sp);
        break;
      case "shark":
        built = buildShark(sp);
        break;
      case "moray":
        built = buildMoray(sp);
        break;
      default:
        built = buildReefFish(sp);
    }

    this.activeCreature = built;
    this.specimenMount.add(built.group);

    // Build translucent 3D Scale Reference (Scuba Diver = 1.8m or Human Hand = 0.18m)
    this.compareGroup = this.buildSizeReference(sp);
    this.compareGroup.visible = this.showCompare;
    this.specimenMount.add(this.compareGroup);
  }

  buildSizeReference(sp) {
    const g = new THREE.Group();
    const creatureM = sp.sizeMeters || 0.3;
    const useHand = creatureM < 0.45;
    const refMeters = useHand ? 0.18 : 1.8;
    // Our normalized creature occupies roughly 1.65 scene units along X
    const unitsPerMeter = 1.65 / creatureM;
    const refUnits = Math.min(2.6, Math.max(0.28, refMeters * unitsPerMeter));

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xefc990,
      transparent: true,
      opacity: 0.34,
      wireframe: true,
    });
    const solidMat = new THREE.MeshBasicMaterial({
      color: 0xefc990,
      transparent: true,
      opacity: 0.16,
    });

    if (useHand) {
      // Stylized human hand silhouette beside small reef fish
      const palm = new THREE.Mesh(new THREE.BoxGeometry(refUnits * 0.48, refUnits * 0.52, 0.05), solidMat);
      g.add(palm);
      for (let f = 0; f < 4; f++) {
        const finger = new THREE.Mesh(
          new THREE.CapsuleGeometry(refUnits * 0.05, refUnits * (0.34 + (f === 1 || f === 2 ? 0.08 : 0)), 4, 6),
          wireMat
        );
        finger.position.set((-0.16 + f * 0.11) * refUnits, refUnits * 0.42, 0);
        g.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(refUnits * 0.055, refUnits * 0.24, 4, 6), wireMat);
      thumb.position.set(-refUnits * 0.30, refUnits * 0.02, 0);
      thumb.rotation.z = 0.65;
      g.add(thumb);
      g.position.set(0, -0.05, -0.85);
    } else {
      // Sleek floating scuba diver silhouette (1.8m) behind large marine megafauna!
      const s = refUnits / 1.8;
      const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.14 * s, 0.56 * s, 6, 10), wireMat);
      torso.rotation.z = Math.PI * 0.5;
      g.add(torso);
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.08 * s, 0.52 * s, 10), solidMat);
      tank.rotation.z = Math.PI * 0.5;
      tank.position.set(0.05 * s, 0.16 * s, 0);
      g.add(tank);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.11 * s, 10, 8), wireMat);
      head.position.set(0.46 * s, 0.04 * s, 0);
      g.add(head);
      for (const legSide of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.065 * s, 0.62 * s, 4, 8), wireMat);
        leg.rotation.z = Math.PI * 0.5 + legSide * 0.12;
        leg.position.set(-0.62 * s, legSide * 0.06 * s, legSide * 0.09 * s);
        g.add(leg);
      }
      g.position.set(0, -0.55, -0.95);
    }

    return g;
  }

  setCompareVisible(visible) {
    this.showCompare = visible;
    if (this.compareGroup) this.compareGroup.visible = visible;
  }

  update(dt) {
    this.time += dt;
    this.domeMat.uniforms.uTime.value = this.time;
    this.seabedMat.uniforms.uTime.value = this.time;
    for (const m of this.rays) m.uniforms.uTime.value = this.time;

    // Gentle plankton drift
    this.plankton.rotation.y = this.time * 0.018;
    this.plankton.position.y = Math.sin(this.time * 0.3) * 0.18;

    // Swaying illustrated kelp ribbons
    for (const frond of this.kelpFronds) {
      const rest = frond.userData.restPos;
      const pos = frond.geometry.attributes.position;
      const ph = frond.userData.phase;
      for (let i = 0; i < pos.count; i++) {
        const rx = rest[i * 3], ry = rest[i * 3 + 1], rz = rest[i * 3 + 2];
        const sway = Math.sin(this.time * 1.45 + ph + ry * 1.6) * 0.14 * ry;
        pos.setXYZ(i, rx + sway, ry, rz + Math.cos(this.time * 1.1 + ph + ry) * 0.06 * ry);
      }
      pos.needsUpdate = true;
    }

    // Distant tiny storybook fish swimming around the reef!
    for (const f of this.bgFish) {
      f.userData.angle += f.userData.speed * dt;
      const a = f.userData.angle;
      const r = f.userData.radius;
      f.position.set(Math.cos(a) * r, f.userData.y + Math.sin(this.time * 1.6 + a * 3) * 0.12, Math.sin(a) * r);
      f.rotation.y = -a + Math.PI * 0.5;
    }

    // Rising bubbles
    for (const b of this.bubbles) {
      b.position.y += b.userData.speed * dt;
      b.position.x += Math.sin(this.time * 1.8 + b.userData.wobble) * 0.004;
      if (b.position.y > 4.2) b.position.y = -2.2;
    }

    // Animate golden snack treats & playful happy creature wiggle!
    for (let i = this.treats.length - 1; i >= 0; i--) {
      const m = this.treats[i];
      m.userData.life -= dt;
      m.position.x += m.userData.vx * dt;
      m.position.y += m.userData.vy * dt;
      m.position.z += m.userData.vz * dt;
      m.scale.setScalar(Math.max(0.01, m.userData.life / 2.4));
      if (m.userData.life <= 0) {
        this.specimenMount.remove(m);
        this.treats.splice(i, 1);
      }
    }

    if (this.activeCreature) {
      const speedMult = this.playTimer > 0 ? 1.85 : 1.0;
      this.activeCreature.animate(this.time * speedMult, dt, this.paused);
      if (this.playTimer > 0) {
        this.playTimer = Math.max(0, this.playTimer - dt);
        const p = 1 - this.playTimer / 2.6;
        // Joyful barrel-twirl + happy hop when fed a treat!
        this.activeCreature.group.rotation.y += Math.sin(p * Math.PI) * 0.95;
        this.activeCreature.group.position.y += Math.sin(p * Math.PI * 2) * 0.16;
      }
    }
  }
}
