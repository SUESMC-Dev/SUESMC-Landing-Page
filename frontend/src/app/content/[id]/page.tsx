import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import MarkdownServer from '@/components/markdown-server';
import DetailPage from '@/components/detail-page';
import type { Page } from '@/models/page';

export function generateStaticParams() {
  const dir = path.join(process.cwd(), 'public/api/pages');
  return fs.readdirSync(dir)
    .filter(entry => fs.statSync(path.join(dir, entry)).isDirectory())
    .map(id => ({ id }));
}

function loadPage(id: string): Page {
  const filePath = path.join(process.cwd(), `public/api/pages/${id}/index.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8')) as Page;
  data.id = parseInt(id);
  return data;
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const data = loadPage(id);
  const description = data.subtitle || data.content.substring(0, 150) + '...';
  return {
    title: `${data.title} - SUESMC`,
    description,
    keywords: ['SUESMC', data.title, '上海工程技术大学', 'Minecraft'],
    openGraph: {
      title: `${data.title} - SUESMC`,
      description,
      images: ['/assets/suesmc.png'],
      url: `https://suesmc.ltd/content/${data.id}`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = loadPage(id);
  return (
    <DetailPage
      pageContent={data}
      lightMarkdown={<MarkdownServer content={data.content} theme="light" />}
      darkMarkdown={<MarkdownServer content={data.content} theme="dark" />}
    />
  );
}
