import Image from 'next/image';
import type { ProjectItem } from '@/types/project';
import { getCoverFile, hasReadySizes } from '@/utils/coverSize';
import { getProjectImage } from '@/utils/projects';

const COVER_QUALITY = 90;

interface ProjectCoverProps {
  project: ProjectItem;
  sizes: string;
  eager?: boolean;
}

const ProjectCover = ({ project, sizes, eager }: ProjectCoverProps) => {
  const src = getProjectImage(project);
  if (!src) return null;

  return (
    <Image
      src={src}
      loader={hasReadySizes(src) ? getCoverFile : undefined}
      alt=""
      fill
      sizes={sizes}
      quality={COVER_QUALITY}
      loading={eager ? 'eager' : 'lazy'}
      draggable={false}
    />
  );
};

export default ProjectCover;
