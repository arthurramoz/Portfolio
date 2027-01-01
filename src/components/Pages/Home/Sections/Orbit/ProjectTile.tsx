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

const Title = styled.span`
  position: absolute;
  left: 12px;
  bottom: 12px;
  max-width: calc(100% - 24px);
  padding: 7px 14px;
  overflow: hidden;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${({ theme }) => theme.media.tablet} {
    left: 6px;
    bottom: 6px;
    max-width: calc(100% - 12px);
    padding: 5px 10px;
    border-radius: 13px;
    white-space: normal;
    font-size: ${({ theme }) => theme.fontSizes.caption};
  }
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
    <Title>{project.title}</Title>
  </Tile>
);

export default ProjectTile;
