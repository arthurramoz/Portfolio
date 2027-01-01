'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ButtonRow, LiquidButton, LiquidLink } from '@/components/LiquidButton';
import ProjectModal from '@/components/Pages/Projects/ProjectModal';
import ResumeModal from '@/components/ResumeModal';
import { PROFESSIONAL_NAME } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import { selectShowcaseProjects } from '@/services/projects.service';
import { projectsQuery } from '@/services/queries';
import type { ProjectItem } from '@/types/project';
import ProjectTile from './ProjectTile';
import {
  Description,
  GalleryAnchor,
  GalleryHeading,
  Intro,
  Name,
  Scene,
  Stage,
  Track,
} from './styles';
import { useOrbit } from './useOrbit';

const [FIRST_NAME, ...LAST_NAMES] = PROFESSIONAL_NAME.split(' ');

interface Selection {
  project: ProjectItem;
  origin: HTMLElement;
}

const Orbit = () => {
  const { t } = useLanguage();
  const still = useStillScene();
  const { data: projects = [] } = useQuery({
    ...projectsQuery,
    select: selectShowcaseProjects,
  });
  const [selection, setSelection] = useState<Selection | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const refs = useMemo(() => ({ track, stage, name, intro, heading }), []);
  useOrbit(refs, !still && projects.length > 0);

  const open = useCallback(
    (project: ProjectItem, origin: HTMLElement) =>
      setSelection({ project, origin }),
    [],
  );
  const close = useCallback(() => setSelection(null), []);

  return (
    <>
      <Track id="home" ref={track} $still={still}>
        <GalleryAnchor id={still ? undefined : 'projects'} />
        <Stage ref={stage} $still={still}>
          <Intro ref={intro} $still={still}>
            <Description>
              <strong>{t('hero.greeting')}</strong>
              {t('hero.description')}
            </Description>
            <ButtonRow>
              <LiquidLink href="/contato">{t('hero.btn.primary')}</LiquidLink>
              <LiquidButton
                type="button"
                $variant="outline"
                aria-haspopup="dialog"
                onClick={() => setResumeOpen(true)}
              >
                {t('hero.btn.resume')}
              </LiquidButton>
            </ButtonRow>
          </Intro>

          <Scene $still={still}>
            <Name ref={name} $still={still}>
              <span>{FIRST_NAME}</span> <span>{LAST_NAMES.join(' ')}</span>
            </Name>
            {projects.map(project => (
              <ProjectTile
                key={project.title}
                project={project}
                still={still}
                onOpen={open}
              />
            ))}
          </Scene>

          <GalleryHeading
            ref={heading}
            id={still ? 'projects' : undefined}
            $still={still}
          >
            <h2>{t('home.featured.title')}</h2>
            <LiquidLink href="/projetos">{t('home.featured.cta')}</LiquidLink>
          </GalleryHeading>
        </Stage>
      </Track>

      {selection && (
        <ProjectModal
          project={selection.project}
          origin={selection.origin}
          onClose={close}
        />
      )}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
};

export default Orbit;
