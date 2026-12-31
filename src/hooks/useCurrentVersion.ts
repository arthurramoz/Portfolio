'use client';

import { useQuery } from '@tanstack/react-query';
import { versionsQuery } from '@/services/queries';

export const useCurrentVersion = () => useQuery(versionsQuery).data?.[0];
