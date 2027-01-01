'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { backOut, clamp, lerp, quartOut, smoothTowards } from '@/libs/easing';
import {
  getGridMetrics,
  getOrbitMetrics,
  gridPose,
  morphPose,
  poseToTransform,
  ringPose,
  TILE_ZOOM,
  type GridMetrics,
  type OrbitMetrics,
} from '@/libs/orbit/pose';
import { clearTileSize, setTileSize } from '@/libs/orbit/tileSize';
import { useFrame } from '@/hooks/useFrame';
import { useSpin } from '@/hooks/useSpin';
import { breakpoints } from '@/styles/tokens';
import { TILE_SELECTOR } from './ProjectTile';

interface OrbitRefs {
  track: RefObject<HTMLElement>;
  stage: RefObject<HTMLDivElement>;
  name: RefObject<HTMLHeadingElement>;
  intro: RefObject<HTMLDivElement>;
  heading: RefObject<HTMLDivElement>;
}

interface Layout {
  height: number;
  compact: boolean;
  nameShift: number;
  tiles: HTMLElement[];
  orbit: OrbitMetrics;
  grid: GridMetrics;
}

const HOLD = 0.12;
const MORPH = 0.7;
const INTRO_MS = 1500;
const INTRO_SPREAD = 2.4;
const INTRO_GAP = 16;
const NAME_LIFT = 0.62;
const headingSpring = backOut(1.25);

const getNameShift = ({ name, intro }: OrbitRefs) => {
  if (!name.current || !intro.current) return 0;
  const introEnd = intro.current.offsetTop + intro.current.offsetHeight;
  const nameTop =
    name.current.offsetTop - name.current.offsetHeight * NAME_LIFT;
  return Math.max(0, introEnd + INTRO_GAP - nameTop);
};

const measure = (refs: OrbitRefs): Layout | null => {
  const stage = refs.stage.current;
  if (!stage) return null;

  const tiles = Array.from(stage.querySelectorAll<HTMLElement>(TILE_SELECTOR));
  const { clientWidth: width, clientHeight: height } = stage;
  const compact = width <= parseInt(breakpoints.tablet, 10);
  const heading = refs.heading.current;
  const metrics = {
    width,
    height,
    compact,
    count: Math.max(1, tiles.length),
    gutter: heading?.offsetLeft ?? 0,
    headingBottom: heading
      ? heading.offsetTop +
        (heading.firstElementChild as HTMLElement).offsetHeight
      : 0,
  };
  const nameShift = getNameShift(refs);
  const orbit = getOrbitMetrics(metrics);
  orbit.centerY += nameShift;

  return {
    height,
    compact,
    nameShift,
    tiles,
    orbit,
    grid: getGridMetrics(metrics),
  };
};

const paintText = (refs: OrbitRefs, progress: number, nameShift: number) => {
  const leaving = clamp(progress * 3);
  const arriving = clamp(progress * 3 - 1.3);
  const { name, intro, heading } = refs;

  if (name.current) {
    name.current.style.opacity = String(1 - leaving);
    name.current.style.transform = `translateY(${nameShift}px) translateY(${
      -100 * NAME_LIFT - leaving * 30
    }%) scale(${1 + leaving * 0.5})`;
  }
  if (intro.current) {
    intro.current.style.opacity = String(1 - leaving);
    intro.current.style.visibility = leaving > 0.95 ? 'hidden' : 'visible';
    intro.current.style.transform = `translateY(${leaving * 60}px)`;
  }
  if (heading.current) {
    const drop = (1 - headingSpring(arriving)) * -80;
    heading.current.style.opacity = String(arriving);
    heading.current.style.visibility = arriving > 0 ? 'visible' : 'hidden';
    heading.current.style.translate = `0 ${drop}px`;
  }
};

export const useOrbit = (refs: OrbitRefs, enabled: boolean) => {
  const layout = useRef<Layout | null>(null);
  const morph = useRef(0);
  const zoom = useRef(0);
  const introTime = useRef(0);
  const spin = useSpin(refs.stage, {
    enabled,
    getRadius: () => layout.current?.orbit.radius ?? 1,
  });

  useEffect(() => {
    const stage = refs.stage.current;
    if (!stage || !enabled) return undefined;

    const update = () => {
      layout.current = measure(refs);
      zoom.current = 0;
    };
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    update();

    const handleFocus = (event: FocusEvent) => {
      const tile = event.target as HTMLElement;
      const index = layout.current?.tiles.indexOf(tile) ?? -1;
      if (index < 0 || !tile.matches(':focus-visible')) return;
      spin.pause(true);
      spin.face(index, layout.current?.tiles.length ?? 1);
    };
    const handleBlur = () => spin.pause(false);
    stage.addEventListener('focusin', handleFocus);
    stage.addEventListener('focusout', handleBlur);

    return () => {
      observer.disconnect();
      clearTileSize(stage);
      stage.removeEventListener('focusin', handleFocus);
      stage.removeEventListener('focusout', handleBlur);
      const painted = [refs.name, refs.intro, refs.heading].map(
        ref => ref.current,
      );
      [...painted, ...(layout.current?.tiles ?? [])].forEach(element =>
        element?.removeAttribute('style'),
      );
    };
  }, [enabled]);

  useFrame(enabled, elapsed => {
    const track = refs.track.current;
    if (!track || !layout.current) return;

    const bounds = track.getBoundingClientRect();
    if (bounds.bottom < 0) return;

    const { height, compact, nameShift, tiles, orbit, grid } = layout.current;
    const scrolled = clamp(-bounds.top / (bounds.height - height));
    const target = clamp((scrolled - HOLD) / MORPH);
    morph.current = smoothTowards(morph.current, target, elapsed, 0.12);
    introTime.current = Math.min(INTRO_MS, introTime.current + elapsed);
    const opening = quartOut(introTime.current / INTRO_MS);

    const nextZoom =
      morph.current === 1 ? grid.cardWidth / orbit.cardWidth : TILE_ZOOM;
    if (nextZoom !== zoom.current && refs.stage.current) {
      zoom.current = nextZoom;
      setTileSize(refs.stage.current, orbit.cardWidth, nextZoom);
    }

    spin.advance(elapsed);
    tiles.forEach((tile, index) => {
      const pose = morphPose(
        ringPose(
          index,
          tiles.length,
          spin.angle,
          orbit,
          lerp(INTRO_SPREAD, 1, opening),
        ),
        gridPose(index, height, grid, orbit.cardWidth),
        morph.current,
        index,
        tiles.length,
        height * (compact ? 0.02 : 0.04),
      );
      tile.style.transform = poseToTransform(pose, nextZoom);
      tile.style.opacity = String(pose.opacity);
    });
    paintText(refs, morph.current, nameShift);
  });
};
