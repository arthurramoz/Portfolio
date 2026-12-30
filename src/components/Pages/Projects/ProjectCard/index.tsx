'use client';

import { FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { PROJECT_TYPE_ICONS } from '@/config/projects';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import ProjectFacts from '../ProjectFacts';
import { Logo, Tag } from '../shared.styles';
import {
  Card,
  CardBody,
  CardButton,
  CardDescription,
  CardFooter,
  CardHeader,
  CardLink,
  CardMedia,
  CardPlaceholder,
  CardRole,
  CardTags,
  CardTitle,
  CardYear,
  DetailsLabel,
  LiveLink,
  TypeBadge,
} from './styles';

const MAX_TAGS = 4;

type ProjectCardProps = {
  project: ProjectItem;
  /** Descrição com mais linhas */
  featured?: boolean;
  /** Primeira dobra: carrega a imagem sem lazy */
  priority?: boolean;
} & (
  | { onOpen: (project: ProjectItem) => void; href?: never }
  | { href: string; onOpen?: never }
);

/** O título é o botão (ou link) do card, e a área dele cobre o card inteiro. */
const ProjectCard = ({
  project,
  onOpen,
  href,
  featured,
  priority,
}: ProjectCardProps) => {
  const { t } = useLanguage();
  const image = project.cover ?? project.images?.[0];
  const TypeIcon = PROJECT_TYPE_ICONS[project.projectType];
  const extraTags = project.tags.length - MAX_TAGS;

  return (
    <Card>
      <CardMedia $type={project.projectType} $empty={!image}>
        {image ? (
          <img
            src={image}
            alt=""
            width={1280}
            height={960}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
          />
        ) : (
          <CardPlaceholder $type={project.projectType} aria-hidden="true">
            <TypeIcon size={32} />
            <strong>{project.title}</strong>
          </CardPlaceholder>
        )}
      </CardMedia>

      <CardBody>
        <TypeBadge $type={project.projectType}>
          {t(`projects.type.${project.projectType}`)}
        </TypeBadge>

        <CardHeader>
          {project.logo && <Logo src={project.logo} alt="" loading="lazy" />}
          <CardTitle>
            {href ? (
              <CardLink href={href}>{project.title}</CardLink>
            ) : (
              <CardButton
                type="button"
                aria-haspopup="dialog"
                onClick={() => onOpen?.(project)}
              >
                {project.title}
              </CardButton>
            )}
          </CardTitle>
          <CardYear>{project.year}</CardYear>
        </CardHeader>

        {project.roleKey && <CardRole>{t(project.roleKey)}</CardRole>}

        <CardDescription $lines={featured ? 3 : 2}>
          {t(project.descriptionKey)}
        </CardDescription>

        <ProjectFacts project={project} showPlatforms />

        <CardTags>
          {project.tags.slice(0, MAX_TAGS).map(tag => (
            <Tag key={tag}>{tag}</Tag>
          ))}
          {extraTags > 0 && <Tag>+{extraTags}</Tag>}
        </CardTags>

        <CardFooter>
          <DetailsLabel aria-hidden="true">
            {t('projects.card.details')}
            <FiArrowRight size={15} />
          </DetailsLabel>

          {project.link && (
            <LiveLink
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t('projects.card.live')}: ${project.title}`}
            >
              {t('projects.card.live')}
              <FiExternalLink size={13} aria-hidden="true" />
            </LiveLink>
          )}
        </CardFooter>
      </CardBody>
    </Card>
  );
};

export default ProjectCard;
