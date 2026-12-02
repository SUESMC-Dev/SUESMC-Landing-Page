import type { Metadata } from 'next';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import '@/styles/globals.scss';
import { ThemeContextProvider } from '@/contexts/theme';
import { MessageContextProvider } from '@/contexts/message';

export const metadata: Metadata = {
  title: '程园我的世界社 - SUESMC',
  description: '程园我的世界社！上海工程技术大学 Minecraft 社团官方网站，提供社团介绍、服务器连接、用户中心等服务。',
  keywords: ['SUESMC', '程园我的世界社', '上海工程技术大学', 'Minecraft', '社团', '服务器', '游戏'],
  openGraph: {
    title: '程园我的世界社 - SUESMC',
    description: '程园我的世界社！上海工程技术大学 Minecraft 社团官方网站。',
    images: ['/assets/suesmc.png'],
    url: 'https://suesmc.ltd',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hans" className="theme-system">
      <body>
        <AntdRegistry>
          <MessageContextProvider>
            <ThemeContextProvider>{children}</ThemeContextProvider>
          </MessageContextProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
