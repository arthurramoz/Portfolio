'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { useSpin } from '@/hooks/useSpin';
import { clamp, lerp } from '@/libs/easing';
import {
  getOrbitMetrics,
  poseToTransform,
  ringPose,
  type OrbitMetrics,
} from '@/libs/orbit/pose';
import { clearTileSize, setTileSize } from '@/libs/orbit/tileSize';
import { breakpoints } from '@/styles/tokens';
import { RingTile } from './styles';

interface RingLayout {
  tiles: HTMLElement[];
  orbit: OrbitMetrics;
  spread: number;
}

const FAR = 2.2;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

const measure = (section: HTMLElement): RingLayout => {
  const tiles = Array.from(
    section.querySelectorAll<HTMLElement>(`${RingTile}`),
  );
  const { clientWidth: width, clientHeight: height } = section;
  const compact = width <= parseInt(breakpoints.tablet, 10);
  const orbit = getOrbitMetrics({
    width,
    height,
    compact,
    gutter: 0,
    count: Math.max(1, tiles.length),
  });
  setTileSize(section, orbit.cardWidth);

  return {
    tiles,
    orbit: { ...orbit, tilt: 0.36, centerY: height * (compact ? 0.05 : -0.04) },
    spread: compact ? 1 : 1.12,
  };
};

export const useContactRing = (
  sectionRef: RefObject<HTMLElement>,
  enabled: boolean,
) => {
  const layout = useRef<RingLayout | null>(null);
  const spin = useSpin(sectionRef, {
    enabled,
    getRadius: () => layout.current?.orbit.radius ?? 1,
  });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !enabled) return undefined;

    const observer = new ResizeObserver(() => {
      layout.current = measure(section);
    });
    observer.observe(section);
    return () => {
      observer.disconnect();
      clearTileSize(section);
    };
  }, [enabled]);

  useFrame(enabled, elapsed => {
    const section = sectionRef.current;
    if (!section || !layout.current) return;

    const { top, bottom } = section.getBoundingClientRect();
    if (top > window.innerHeight || bottom < 0) return;

    const { tiles, orbit, spread } = layout.current;
    const arrival = easeOut(clamp(1 - top / window.innerHeight));

    spin.advance(elapsed);
    tiles.forEach((tile, index) => {
      const pose = ringPose(
        index,
        tiles.length,
        spin.angle + (1 - arrival) * 2,
        orbit,
        lerp(FAR, spread, arrival),
      );
      tile.style.transform = poseToTransform(pose);
      tile.style.opacity = String(pose.opacity);
    });
  });
};
