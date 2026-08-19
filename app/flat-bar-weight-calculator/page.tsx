import type { Metadata } from 'next';
import { ROUTES } from '@/lib/data';
import FlatBarClient from './FlatBarClient';

const route = ROUTES.find(r => r.id === "pipe")!;

export const metadata: Metadata = {
  title: route.metaTitle,
  description: route.metaDesc,
};

export default function Page() {
  return <FlatBarClient route={route} />;
}