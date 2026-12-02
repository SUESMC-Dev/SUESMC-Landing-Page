'use client';

import { useContext } from "react";
import { FloatButton, Grid, Layout } from "antd";
import { MoonOutlined, SunOutlined, GithubOutlined } from "@ant-design/icons";
import HomeCardList from "@/components/home-card-list";
import ThemeContext from '@/contexts/theme';
import { PageEntry } from '@/models/page';

const { useBreakpoint } = Grid;
const { Header, Footer, Content, Sider } = Layout;

interface HomePageProps {
    pages: PageEntry[];
}

export default function HomePage({ pages }: HomePageProps) {
  const screens = useBreakpoint();
  const themeCtx = useContext(ThemeContext);

  const renderBackgroundLayer = () => (
    <div className="bg-image-layer" aria-hidden="true">
      <div className="theme-background-image light-visible"></div>
      <div className="theme-background-image dark-visible"></div>
      <div className="theme-gradient-overlay light-visible"></div>
      <div className="theme-gradient-overlay dark-visible"></div>
    </div>
  );

  return (
    <>
      <Layout className={screens.lg ? "lp-layout desktop" : "lp-layout"}>
        <Header className="layout-header">
          {renderBackgroundLayer()}
        </Header>
        <Layout>
          <Sider width="60%" className="layout-sider">
            {renderBackgroundLayer()}
          </Sider>
          <Content className={screens.lg ? 'layout-content-desktop' : 'layout-content'}>
            <HomeCardList pages={pages}/>
          </Content>
        </Layout>
        <Footer className="layout-footer">
          <div>SUESMC ｜ <a href="https://beian.miit.gov.cn/" target="_blank">沪ICP备2023020312号-1</a></div>
          <div>改编自 <a href="https://mc.sjtu.cn/welcome/">SJMC-Landing-Page</a></div>
        </Footer>
      </Layout>
      <FloatButton.Group
          shape="square"
          style={screens.lg ? { bottom: 60, right: 30 } : { bottom: 48, right: 20 }}
      >
          {screens.lg && <FloatButton
              icon={<GithubOutlined />}
              href="https://github.com/UNIkeEN/SJMC-Landing-Page"
              target="_blank"
          />}
          <FloatButton
              onClick={() => {themeCtx.changeTheme(themeCtx.userTheme === 'light' ? 'dark' : 'light')}}
              icon = {themeCtx.userTheme === 'light' ? <MoonOutlined /> : <SunOutlined />}
          />
      </FloatButton.Group>
    </>
  );
}
