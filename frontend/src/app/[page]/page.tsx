import fs from 'fs';
import path from 'path';
import HomePage from '@/components/home-page';
import { PageEntry } from '@/models/page';

export function generateStaticParams() {
  const dir = path.join(process.cwd(), 'public/api/list-pages');
  return fs.readdirSync(dir)
    .filter(file => file.endsWith('.json') && file !== 'index.json')
    .map(file => ({ page: file.slice(0, -5) }));
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const filePath = path.join(process.cwd(), `public/api/list-pages/${page}.json`);
  const pages = JSON.parse(fs.readFileSync(filePath, 'utf8')) as PageEntry[];
  return <HomePage pages={pages} />;
}
