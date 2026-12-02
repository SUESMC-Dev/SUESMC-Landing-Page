import fs from 'fs';
import path from 'path';
import HomePage from '@/components/home-page';
import { PageEntry } from '@/models/page';

export default function Page() {
  const filePath = path.join(process.cwd(), 'public/api/list-pages/index.json');
  const pages = JSON.parse(fs.readFileSync(filePath, 'utf8')) as PageEntry[];
  return <HomePage pages={pages} />;
}
