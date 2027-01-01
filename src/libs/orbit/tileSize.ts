import { TILE_ZOOM } from './pose';

export const setTileSize = (
  scene: HTMLElement,
  cardWidth: number,
  zoom = TILE_ZOOM,
) => {
  scene.style.setProperty('--tile', `${cardWidth * zoom}px`);
  scene.style.setProperty('--zoom', String(zoom));
};

export const clearTileSize = (scene: HTMLElement) => {
  scene.style.removeProperty('--tile');
  scene.style.removeProperty('--zoom');
};
