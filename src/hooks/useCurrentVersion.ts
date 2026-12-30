'use client';

import { useQuery } from '@tanstack/react-query';
import { versionsQuery } from '@/services/queries';

/** Versão publicada: a primeira do histórico. */
export const useCurrentVersion = () => useQuery(versionsQuery).data?.[0];
