"use client";

import { useEffect, useRef, useState, useCallback, type JSX } from "react";
import Image from "next/image";
import { MONOCHROME_BLUR_DATA_URL } from "@/features/home/data/studioData";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface PixelCell {
  col: number;
  row: number;
  baseX: number;
  baseY: number;
  size: number;
  // Source image slice coordinates
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  // Dynamic animated properties
  currentX: number;
  currentY: number;
  currentScale: number;
  currentRotation: number;
  currentElevation: number;
  glow: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  strength: number;
  width: number;
  decay: number;
}

const IMAGE_SRC = "/images/hero-pixels.jpg";
// Sized so squares are visibly clear photo tiles
const BASE_TILE_SIZE_DESKTOP = 38;
const BASE_TILE_SIZE_MOBILE = 28;

export function InteractivePixelHero(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const noiseImgRef = useRef<HTMLImageElement | null>(null);
  const noisePatternRef = useRef<CanvasPattern | null>(null);
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
  );
  const [isLoaded, setIsLoaded] = useState(false);

  // Animation & interaction state
  const stateRef = useRef<{
    cells: PixelCell[];
    ripples: Ripple[];
    mouseX: number;
    mouseY: number;
    prevMouseX: number;
    prevMouseY: number;
    mouseSpeed: number;
    isHovering: boolean;
    time: number;
    rafId: number | null;
    width: number;
    height: number;
    dpr: number;
    isVisible: boolean;
  }>({
    cells: [],
    ripples: [],
    mouseX: -1000,
    mouseY: -1000,
    prevMouseX: -1000,
    prevMouseY: -1000,
    mouseSpeed: 0,
    isHovering: false,
    time: 0,
    rafId: null,
    width: 0,
    height: 0,
    dpr: 1,
    isVisible: true,
  });

  // Spawn an expanding wave ripple (gentle, refined)
  const wakeLoopRef = useRef<(() => void) | null>(null);
  const buildGridRef = useRef<(() => void) | null>(null);

  const triggerRipple = useCallback((x: number, y: number, strength = 0.8) => {
    const s = stateRef.current;
    if (s.ripples.length > 6) {
      s.ripples.shift();
    }
    s.ripples.push({
      x,
      y,
      radius: 0,
      maxRadius: Math.max(s.width, s.height) * 0.75,
      speed: 260, // slower, more fluid and elegant
      strength,
      width: 70, // smooth wave crest
      decay: 0.978,
    });
    if (wakeLoopRef.current) {
      wakeLoopRef.current();
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const s = stateRef.current;
    s.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Preload image directly for instant pixel grid rendering on both mobile and desktop
    const preloadImg = new window.Image();
    preloadImg.src = IMAGE_SRC;
    preloadImg.onload = () => {
      imgRef.current = preloadImg;
      buildGrid();
      setIsLoaded(true);
      wakeLoopRef.current?.();
      // Gentle initial ripple to reveal the animated squares
      const isMobile = (s.width || container.clientWidth) < 768;
      triggerRipple(
        (s.width || container.clientWidth) * (isMobile ? 0.35 : 0.45),
        (s.height || container.clientHeight) * 0.45,
        0.75
      );
    };
    if (preloadImg.complete && preloadImg.naturalWidth > 0) {
      imgRef.current = preloadImg;
    }

    // Load user noise texture (compressed WebP for zero LCP penalty)
    const noiseImg = new window.Image();
    noiseImg.src = "/images/hero-noise.webp";
    noiseImgRef.current = noiseImg;

    let resizeObserver: ResizeObserver | null = null;
    let intersectionObserver: IntersectionObserver | null = null;

    const buildGrid = (measuredW?: number, measuredH?: number) => {
      const w = Math.floor(measuredW ?? s.width ?? container.clientWidth);
      const h = Math.floor(measuredH ?? s.height ?? container.clientHeight);
      if (w <= 0 || h <= 0) return;

      s.width = w;
      s.height = h;

      canvas.width = Math.floor(w * s.dpr);
      canvas.height = Math.floor(h * s.dpr);

      const isMobile = w < 768;
      const tileSize = isMobile ? 26 : BASE_TILE_SIZE_DESKTOP;
      const cols = Math.ceil(w / tileSize);
      const rows = Math.ceil(h / tileSize);

      const activeImg = imgRef.current;
      const iw = activeImg?.naturalWidth || 1920;
      const ih = activeImg?.naturalHeight || 1080;

      // 3D Voxel Cubes cluster center inside 1920x1080 source image (measured: X=682.5, Y=520)
      const clusterX = 682.5;
      const clusterY = 520;

      // Calculate scale to cover
      const scale = Math.max(w / iw, h / ih);

      // On mobile, center voxel cubes cluster DEAD-CENTER at (w / 2, h / 2)
      // On desktop, keep cluster at left-center (w * 0.38) leaving space for the brutalist polygon
      const targetCanvasX = isMobile ? w / 2 : w * 0.38;
      const targetCanvasY = h / 2;

      const originX = targetCanvasX - clusterX * scale;
      const originY = targetCanvasY - clusterY * scale;

      const sTileW = tileSize / scale;
      const sTileH = tileSize / scale;

      const cells: PixelCell[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseX = c * tileSize + tileSize / 2;
          const baseY = r * tileSize + tileSize / 2;

          const sx = (baseX - originX - tileSize / 2) / scale;
          const sy = (baseY - originY - tileSize / 2) / scale;

          cells.push({
            col: c,
            row: r,
            baseX,
            baseY,
            size: tileSize,
            sx: Math.max(0, Math.min(iw - sTileW, sx)),
            sy: Math.max(0, Math.min(ih - sTileH, sy)),
            sw: sTileW,
            sh: sTileH,
            currentX: baseX,
            currentY: baseY,
            currentScale: 1,
            currentRotation: 0,
            currentElevation: 0,
            glow: 0,
          });
        }
      }
      s.cells = cells;
    };
    buildGridRef.current = () => buildGrid();

    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      buildGrid();
      setIsLoaded(true);
    }

    resizeObserver = new ResizeObserver((entries) => {
      const cr = entries[0]?.contentRect;
      if (cr) {
        buildGrid(cr.width, cr.height);
      }
    });
    resizeObserver.observe(container);

    // Pause RAF when off-screen
    intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        s.isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(container);

    // RAF Render Loop with intelligent idle settling (Zero idle CPU / TBT)
    let lastTime = performance.now();
    let settledFrames = 0;

    const render = (now: number) => {
      s.rafId = requestAnimationFrame(render);
      if (!s.isVisible || s.cells.length === 0 || !imgRef.current) return;

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      s.time += dt;

      // Smooth mouse speed tracking
      const mouseDx = s.mouseX - s.prevMouseX;
      const mouseDy = s.mouseY - s.prevMouseY;
      const moveDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
      s.mouseSpeed += (moveDist - s.mouseSpeed) * 0.12;
      s.prevMouseX = s.mouseX;
      s.prevMouseY = s.mouseY;

      // Occasional subtle ripple when mouse is actively moving
      if (s.isHovering && s.mouseSpeed > 30) {
        if (Math.random() < 0.15) {
          triggerRipple(s.mouseX, s.mouseY, Math.min(s.mouseSpeed / 50, 0.9));
        }
      }

      // Update active ripples
      for (let i = s.ripples.length - 1; i >= 0; i--) {
        const rip = s.ripples[i];
        rip.radius += rip.speed * dt;
        rip.strength *= Math.pow(rip.decay, dt * 60);

        if (rip.radius > rip.maxRadius || rip.strength < 0.02) {
          s.ripples.splice(i, 1);
        }
      }

      let hasActiveMotion = s.isHovering || s.ripples.length > 0;

      // Clear Canvas
      ctx.save();
      ctx.scale(s.dpr, s.dpr);
      ctx.clearRect(0, 0, s.width, s.height);

      // Deep brutalist background (#1C1C1C)
      ctx.fillStyle = "#1C1C1C";
      ctx.fillRect(0, 0, s.width, s.height);

      // User film grain noise texture pattern overlay
      if (
        noiseImgRef.current &&
        noiseImgRef.current.complete &&
        noiseImgRef.current.naturalWidth > 0
      ) {
        if (!noisePatternRef.current) {
          noisePatternRef.current = ctx.createPattern(
            noiseImgRef.current,
            "repeat"
          );
        }
        if (noisePatternRef.current) {
          ctx.save();
          ctx.globalAlpha = 0.38;
          ctx.fillStyle = noisePatternRef.current;
          ctx.fillRect(0, 0, s.width, s.height);
          ctx.restore();
        }
      }

      const hoverRadius = 210;
      const time = s.time;
      const cellsCount = s.cells.length;
      const sourceImg = imgRef.current;

      // Update and draw each distinct image square tile
      for (let i = 0; i < cellsCount; i++) {
        const cell = s.cells[i];

        // 1. Proximity to cursor
        const dx = cell.baseX - s.mouseX;
        const dy = cell.baseY - s.mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        let waveY = 0;
        let waveX = 0;
        let targetScale = 1.0;
        let targetElevation = 0;
        let targetRotation = 0;
        let targetGlow = 0;

        // Controlled, lively hover ripple wave (تموج سلس ومضبوط)
        if (s.isHovering && dist < hoverRadius) {
          const norm = dist / hoverRadius;
          const falloff = Math.pow(1 - norm, 1.6);

          // Lively sine wave ripple
          const wavePhase = norm * Math.PI * 3.2 - time * 5.6;
          const waveAmp = Math.sin(wavePhase) * falloff;

          // Radial displacement
          const angle = Math.atan2(dy, dx);
          const push = waveAmp * (12 + s.mouseSpeed * 0.22);
          waveX += Math.cos(angle) * push;
          waveY += Math.sin(angle) * push;

          // Elevation and scale
          targetScale += waveAmp * 0.18 + falloff * 0.12;
          targetElevation += falloff * 14 + waveAmp * 6;
          targetRotation += Math.sin(wavePhase) * 0.07 * falloff;

          targetGlow = falloff;
        }

        // 2. Propagating ripples (wave propagation)
        const ripCount = s.ripples.length;
        for (let rIdx = 0; rIdx < ripCount; rIdx++) {
          const rip = s.ripples[rIdx];
          const rdx = cell.baseX - rip.x;
          const rdy = cell.baseY - rip.y;
          const rDist = Math.sqrt(rdx * rdx + rdy * rdy);
          const waveFront = Math.abs(rDist - rip.radius);

          if (waveFront < rip.width) {
            const waveFactor = Math.cos(
              (waveFront / rip.width) * (Math.PI / 2),
            );
            const amp = rip.strength * waveFactor;
            const rippleWave = Math.sin(rDist * 0.075 - time * 6.5) * amp;

            const rAngle = Math.atan2(rdy, rdx);
            waveX += Math.cos(rAngle) * rippleWave * 10;
            waveY += Math.sin(rAngle) * rippleWave * 10;
            targetScale += amp * 0.14;
            targetElevation += amp * 9;
            targetGlow = Math.max(targetGlow, amp * 0.75);
          }
        }

        // 3. Subtle ambient living breathing when hovered or active
        if (s.isHovering || s.ripples.length > 0) {
          const ambient =
            Math.sin(cell.col * 0.14 + cell.row * 0.18 + time * 1.4) * 0.9;
          waveY += ambient;
        }

        // Smooth spring interpolation
        cell.currentX += (cell.baseX + waveX - cell.currentX) * 0.16;
        cell.currentY += (cell.baseY + waveY - cell.currentY) * 0.16;
        cell.currentScale += (targetScale - cell.currentScale) * 0.16;
        cell.currentRotation += (targetRotation - cell.currentRotation) * 0.16;
        cell.currentElevation +=
          (targetElevation - cell.currentElevation) * 0.16;
        cell.glow += (targetGlow - cell.glow) * 0.2;

        // At rest, size touches seamlessly with zero gaps/lines (size + 0.5px overlap)
        if (
          Math.abs(cell.baseX - cell.currentX) > 0.1 ||
          Math.abs(cell.baseY - cell.currentY) > 0.1 ||
          cell.glow > 0.01
        ) {
          hasActiveMotion = true;
        }
        const size = (cell.size + 0.5) * Math.max(cell.currentScale, 0.4);
        const halfSize = size / 2;

        ctx.save();
        ctx.translate(cell.currentX, cell.currentY - cell.currentElevation);
        if (cell.currentRotation !== 0) {
          ctx.rotate(cell.currentRotation);
        }

        // 3D Drop shadow when elevated
        if (cell.currentElevation > 1.5) {
          ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
          ctx.fillRect(
            -halfSize + 2,
            -halfSize + cell.currentElevation * 0.5,
            size,
            size,
          );
        }

        // DRAW ACTUAL IMAGE SLICE (صورة واضحة نقية داخل كل مربع)
        if (sourceImg.complete && sourceImg.naturalWidth > 0) {
          ctx.drawImage(
            sourceImg,
            cell.sx,
            cell.sy,
            cell.sw,
            cell.sh,
            -halfSize,
            -halfSize,
            size,
            size,
          );
        }

        // Draw pixel tile grid outline so the squares (المربعات) are always visible
        const isMobileScreen = s.width < 768;
        if (cell.glow > 0.08) {
          ctx.strokeStyle = `rgba(244, 244, 242, ${Math.min(cell.glow * 1.1, 0.9)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(-halfSize, -halfSize, size, size);

          // Subtle reflection on elevated tile
          ctx.fillStyle = `rgba(244, 244, 242, ${cell.glow * 0.25})`;
          ctx.fillRect(-halfSize, -halfSize, size, size * 0.2);
        } else {
          ctx.strokeStyle = isMobileScreen
            ? "rgba(255, 255, 255, 0.12)"
            : "rgba(255, 255, 255, 0.04)";
          ctx.lineWidth = 1;
          ctx.strokeRect(-halfSize, -halfSize, size, size);
        }

        ctx.restore();
      }

      ctx.restore();

      if (!hasActiveMotion) {
        settledFrames++;
        if (settledFrames > 20) {
          s.rafId = null;
          return;
        }
      } else {
        settledFrames = 0;
      }
    };

    const wakeLoop = () => {
      settledFrames = 0;
      if (s.rafId === null) {
        lastTime = performance.now();
        s.rafId = requestAnimationFrame(render);
      }
    };
    wakeLoopRef.current = wakeLoop;

    s.rafId = requestAnimationFrame(render);

    return () => {
      wakeLoopRef.current = null;
      if (s.rafId !== null) cancelAnimationFrame(s.rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
    };
  }, [prefersReducedMotion, triggerRipple]);

  // Pointer event handlers
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const s = stateRef.current;
    s.mouseX = x;
    s.mouseY = y;
    s.isHovering = true;
    wakeLoopRef.current?.();
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const s = stateRef.current;
    s.mouseX = x;
    s.mouseY = y;
    s.prevMouseX = x;
    s.prevMouseY = y;
    s.isHovering = true;
    triggerRipple(x, y, 0.5);
    wakeLoopRef.current?.();
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.isHovering = false;
    s.mouseX = -1000;
    s.mouseY = -1000;
    wakeLoopRef.current?.();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Controlled shockwave ripple on click / tap
    triggerRipple(x, y, 1.2);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      className="relative h-full w-full select-none overflow-hidden bg-[#1C1C1C] cursor-crosshair md:touch-none touch-auto"
      aria-label="Interactive Pixel Matrix Hero with Image Tiles and Hover Waves"
    >
      {/* Dark Film Grain Noise Texture Background */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-repeat opacity-40 mix-blend-screen"
        style={{ backgroundImage: "url('/images/hero-noise.webp')" }}
        aria-hidden="true"
      />

      {/* LCP Static Image: focused directly on the 3D voxel cubes cluster */}
      <Image
        src={IMAGE_SRC}
        alt="PIXELS Studio 3D Pixel Voxel Matrix"
        fill
        priority
        fetchPriority="high"
        quality={85}
        sizes="100vw"
        placeholder="blur"
        blurDataURL={MONOCHROME_BLUR_DATA_URL}
        onLoad={(e) => {
          imgRef.current = e.currentTarget;
          buildGridRef.current?.();
          setIsLoaded(true);
          wakeLoopRef.current?.();
        }}
        className="object-cover object-[0%_48%] md:object-center"
      />

      {/* Interactive GSAP/HTML5 Pixel Grid Canvas: active across all screen sizes */}
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 block h-full w-full pointer-events-none md:pointer-events-auto transition-opacity duration-500 ease-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Subtle Bottom Vignette to ground smoothly into the Brutalist canvas */}
      <div
        className="pointer-events-none absolute inset-0 z-2 bg-gradient-to-t from-[#1C1C1C]/60 via-transparent to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}
