import { backOut, clamp, cubicInOut, lerp } from '@/libs/easing';

export interface Pose {
  x: number;
  y: number;
  z: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  opacity: number;
}

export interface OrbitStage {
  width: number;
  height: number;
  gutter: number;
  count: number;
  compact: boolean;
  headingBottom?: number;
}

export interface OrbitMetrics {
  cardWidth: number;
  radius: number;
  tilt: number;
  centerY: number;
}

export interface GridMetrics {
  columns: number;
  cardWidth: number;
  gap: number;
  left: number;
  top: number;
}

export const CARD_RATIO = 0.75;
export const TILE_ZOOM = 1.5;

const CARD_MAX = 330;
const COMPACT_CARD_MAX = 220;
const RING_SPACING = 1.13;
const MIN_RING_SLOTS = 11;
const FEW_CARDS = 8;
const BACK_OPACITY = 0.22;
const HEADING_SHARE = 0.27;
const HEADING_MAX = 390;
const HEADING_GAP = 24;
const COMPACT_BOTTOM = 110;
const DESKTOP_CHROME = 172;
const ARC_DEPTH = 140;
const ARC_TILT = 14;

const settle = backOut(1.25);

const fitToPixels = (size: number) => Math.floor(size / 4) * 4;

export const getOrbitMetrics = ({
  width,
  height,
  count,
  compact,
}: OrbitStage): OrbitMetrics => {
  const cardWidth = compact
    ? Math.min(width * 0.4, height * 0.3, COMPACT_CARD_MAX)
    : Math.min(width * 0.2, height * 0.36, CARD_MAX);

  return {
    cardWidth,
    radius:
      (cardWidth * Math.max(count, MIN_RING_SLOTS) * RING_SPACING) /
      (2 * Math.PI),
    tilt: compact ? 0.42 : 0.36,
    centerY: height * (compact ? 0.2 : 0.1),
  };
};

export const getGridMetrics = ({
  width,
  height,
  gutter,
  count,
  compact,
  headingBottom = 0,
}: OrbitStage): GridMetrics => {
  const fullColumns = compact ? 3 : 4;
  const columns = count > FEW_CARDS ? fullColumns : fullColumns - 1;
  const gap = compact ? 8 : 16;
  const rows = Math.ceil(count / columns);
  const content = width - gutter * 2;
  const side = compact ? 0 : Math.min(width * HEADING_SHARE, HEADING_MAX);
  const compactTop = headingBottom + HEADING_GAP;
  const available =
    height - (compact ? compactTop + COMPACT_BOTTOM : DESKTOP_CHROME);
  const cardWidth = fitToPixels(
    Math.min(
      (content - side - gap * (columns - 1)) / columns,
      (available / rows - gap) / CARD_RATIO,
    ),
  );
  const gridWidth = cardWidth * columns + gap * (columns - 1);
  const gridHeight = (cardWidth * CARD_RATIO + gap) * rows - gap;

  return {
    columns,
    cardWidth,
    gap,
    left: compact ? -gridWidth / 2 : Math.round(content / 2 - gridWidth),
    top: Math.round(
      compact
        ? compactTop + Math.max(0, available - gridHeight) / 2
        : (height - gridHeight) / 2 + 10,
    ),
  };
};

const toDegrees = (radians: number) => (radians * 180) / Math.PI;

const facingAngle = (angle: number) => {
  let degrees = ((toDegrees(angle) % 360) + 360) % 360;
  if (degrees > 90 && degrees < 270) degrees += 180;
  degrees %= 360;
  return degrees > 180 ? degrees - 360 : degrees;
};

export const ringPose = (
  index: number,
  count: number,
  spin: number,
  { radius, tilt, centerY }: OrbitMetrics,
  spread = 1,
): Pose => {
  const reach = radius * spread;
  const angle = (index / count) * Math.PI * 2 + spin;
  const depth = Math.cos(angle) * reach;
  const z = depth * Math.cos(tilt) - reach * 0.12;

  return {
    x: Math.sin(angle) * reach,
    y: centerY + depth * Math.sin(tilt),
    z,
    rotateY: facingAngle(angle) * 0.92,
    rotateZ: 0,
    scale: 1,
    opacity: lerp(BACK_OPACITY, 1, clamp((z + radius * 0.16) / (radius * 0.3))),
  };
};

export const gridPose = (
  index: number,
  stageHeight: number,
  { columns, cardWidth, gap, left, top }: GridMetrics,
  ringCardWidth: number,
): Pose => {
  const cardHeight = cardWidth * CARD_RATIO;

  return {
    x: left + cardWidth / 2 + (index % columns) * (cardWidth + gap),
    y:
      -stageHeight / 2 +
      top +
      cardHeight / 2 +
      Math.floor(index / columns) * (cardHeight + gap),
    z: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: cardWidth / ringCardWidth,
    opacity: 1,
  };
};

export const morphPose = (
  from: Pose,
  to: Pose,
  progress: number,
  index: number,
  count: number,
  lift: number,
): Pose => {
  const own = clamp(progress * 1.5 - (index / count) * 0.5);
  const travel = settle(own);
  const turn = cubicInOut(own);
  const arc = Math.sin(turn * Math.PI);

  return {
    x: lerp(from.x, to.x, travel),
    y: lerp(from.y, to.y, travel) - arc * lift,
    z: lerp(from.z, to.z, turn) + arc * ARC_DEPTH,
    rotateY: lerp(from.rotateY, to.rotateY, turn),
    rotateZ: arc * (index % 2 ? ARC_TILT : -ARC_TILT),
    scale: lerp(from.scale, to.scale, turn),
    opacity: lerp(from.opacity, to.opacity, turn),
  };
};

export const poseToTransform = (
  { x, y, z, rotateY, rotateZ, scale }: Pose,
  zoom = TILE_ZOOM,
) =>
  `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(
    2,
  )}px) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(
    2,
  )}deg) scale(${(scale / zoom).toFixed(4)})`;
