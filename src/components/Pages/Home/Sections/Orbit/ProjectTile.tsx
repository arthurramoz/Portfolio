'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import styled, { css } from 'styled-components';
import ProjectCover from '@/components/ProjectCover';
import type { ProjectItem } from '@/types/project';
import { getProjectHref } from '@/utils/projects';

export const TILE_SELECTOR = '[data-orbit-tile]';

export const TILE_SIZES = '(max-width: 900px) 50vw, 760px';

export const tileStyles = css<{ $still: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--tile, 280px);
  height: calc(var(--tile, 280px) * 0.75);
  margin: calc(var(--tile, 280px) * -0.375) 0 0 calc(var(--tile, 280px) * -0.5);
  overflow: hidden;
  border-radius: calc(18px * var(--zoom, 1));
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
  left: calc(12px * var(--zoom, 1));
  bottom: calc(12px * var(--zoom, 1));
  max-width: calc(100% - 24px * var(--zoom, 1));
  padding: calc(7px * var(--zoom, 1)) calc(14px * var(--zoom, 1));
  overflow: hidden;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
  font-size: calc(${({ theme }) => theme.fontSizes.body} * var(--zoom, 1));
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${({ theme }) => theme.media.tablet} {
    left: calc(6px * var(--zoom, 1));
    bottom: calc(6px * var(--zoom, 1));
    max-width: calc(100% - 12px * var(--zoom, 1));
    padding: calc(5px * var(--zoom, 1)) calc(10px * var(--zoom, 1));
    border-radius: calc(13px * var(--zoom, 1));
    white-space: normal;
    font-size: calc(${({ theme }) => theme.fontSizes.caption} * var(--zoom, 1));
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
    <ProjectCover project={project} sizes={TILE_SIZES} eager />
    <Title>{project.title}</Title>
  </Tile>
);

export default ProjectTile;
