'use client';

import type { MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled, { css } from 'styled-components';
import type { ProjectItem } from '@/types/project';
import { getProjectHref, getProjectImage } from '@/utils/projects';

export const TILE_SELECTOR = '[data-orbit-tile]';

const TILE_SIZES = '(max-width: 900px) 40vw, 330px';

export const tileStyles = css<{ $still: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--tile, 280px);
  height: calc(var(--tile, 280px) * 0.75);
  margin: calc(var(--tile, 280px) * -0.375) 0 0 calc(var(--tile, 280px) * -0.5);
  overflow: hidden;
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.ink};
  opacity: 0;
  touch-action: pan-y;
  user-select: none;
  will-change: transform;

  img {
    object-fit: cover;
    object-position: 0 0;
    pointer-events: none;
  }

  ${({ $still }) =>
    $still &&
    css`
      position: relative;
      inset: auto;
      width: 100%;
      height: auto;
      margin: 0;
      aspect-ratio: 4 / 3;
      opacity: 1;
    `}
`;

const Tile = styled(Link)<{ $still: boolean }>`
  ${tileStyles}
`;

interface ProjectTileProps {
  project: ProjectItem;
  still: boolean;
  onOpen: (project: ProjectItem, origin: HTMLElement) => void;
}

const opensElsewhere = (event: MouseEvent) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

const ProjectTile = ({ project, still, onOpen }: ProjectTileProps) => (
  <Tile
    data-orbit-tile=""
    href={getProjectHref(project)}
    aria-label={project.title}
    aria-haspopup="dialog"
    prefetch={false}
    draggable={false}
    $still={still}
    onClick={event => {
      if (opensElsewhere(event)) return;
      event.preventDefault();
      onOpen(project, event.currentTarget);
    }}
  >
    <Image
      src={getProjectImage(project) ?? ''}
      alt=""
      fill
      sizes={TILE_SIZES}
      loading="eager"
      draggable={false}
    />
  </Tile>
);

export default ProjectTile;
