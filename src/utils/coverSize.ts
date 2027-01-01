const LARGEST_SUFFIX = '-4k.webp';

export const COVER_WIDTHS = [640, 828, 1200, 2048];

interface CoverRequest {
  src: string;
  width: number;
}

export const hasReadySizes = (src: string) => src.endsWith(LARGEST_SUFFIX);

export const getCoverFile = ({ src, width }: CoverRequest) => {
  const readyWidth = COVER_WIDTHS.find(option => option >= width);
  return readyWidth ? src.replace(LARGEST_SUFFIX, `-${readyWidth}.webp`) : src;
};
