import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import AngleClient from './AngleClient';

const route = ROUTES.find(r => r.id === "pipe")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
};

export default function Page() {
  return <AngleClient route={route} />;
}