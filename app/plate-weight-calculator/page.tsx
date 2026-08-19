import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import PlateClient from './PlateClient';

const route = ROUTES.find(r => r.id === "pipe")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
};

export default function Page() {
  return <PlateClient route={route} />;
}