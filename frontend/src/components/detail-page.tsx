'use client';

import { useContext, useEffect, useState } from "react";
import { Layout, Button, Space, Typography, FloatButton, Result, Grid } from "antd";
import { ArrowLeftOutlined, MoonOutlined, SunOutlined, ArrowUpOutlined, LoadingOutlined, ShareAltOutlined, CalendarOutlined } from "@ant-design/icons";
import ThemeContext from '@/contexts/theme';
import { Page } from "@/models/page";
import { ISOtoDate } from '@/utils/datetime';
import { shareContent } from "@/utils/share";

const { Header, Footer, Content } = Layout;
const { Title } = Typography;

interface DetailPageProps {
    pageContent: Page;
    lightMarkdown?: React.ReactNode;
    darkMarkdown?: React.ReactNode;
}

export default function DetailPage({ pageContent, lightMarkdown, darkMarkdown }: DetailPageProps) {
    const themeCtx = useContext(ThemeContext);
    const screens = Grid.useBreakpoint();
    const [showTitleInHeader, setShowTitleInHeader] = useState(false);

    useEffect(() => {
        if (pageContent && pageContent.type === 'link') {
            window.location.href = pageContent.content;
        }
    }, [pageContent]);

    useEffect(() => {
        const handleScroll = () => {
        const titleElement = document.querySelector('.home-title');
        if (!titleElement) return;
        const titleRect = titleElement.getBoundingClientRect();
            setShowTitleInHeader(titleRect.top <= 48);
        };

        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (pageContent && pageContent.type === 'link')
        return (
            <>
                <Result icon={<LoadingOutlined />} title="正在跳转..."/>
            </>
        );

    return (
        <>
            <Layout className="main-layout">
                <Header className="layout-header">
                    <Space className="navbar">
                        <Button
                            type="text"
                            icon={<ArrowLeftOutlined />}
                            onClick={() => history.back()}
                        />
                        <div className={`header-title ${showTitleInHeader ? 'visible' : ''}`}>
                            {showTitleInHeader && pageContent?.title}
                        </div>
                    </Space>
                </Header>
                <Content className="layout-content">
                    {pageContent && pageContent.type === 'article' &&
                    <Space className="page-content" direction="vertical" style={{width: '100%'}}>
                        <Title className="home-title" level={screens.lg ? 2 : 3}>{pageContent.title}</Title>
                        <div>{themeCtx.userTheme === 'dark' ? darkMarkdown : lightMarkdown}</div>
                        <Space direction="horizontal" style={{ color: "#a9a9a9", marginTop: '64px' }} size="large">
                            <Space direction="horizontal">
                                <CalendarOutlined />
                                {pageContent.created_at === pageContent.updated_at ? '创建于' : '更新于'}
                                {ISOtoDate(pageContent.updated_at)}
                            </Space>
                        </Space>
                    </Space>
                    }
                </Content>
                <Footer className="layout-footer">
                    <div>SUESMC ｜ <a href="https://beian.miit.gov.cn/" target="_blank">沪ICP备2023020312号-1</a></div>
                    <div>改编自 <a href="https://mc.sjtu.cn/welcome/">SJMC-Landing-Page</a></div>
                </Footer>
            </Layout>
            <FloatButton.Group
                shape="square"
                style={screens.lg ? { bottom: 60, right: 30 } : { bottom: 48, right: 20 }}
            >
                <FloatButton
                    icon={<ArrowUpOutlined />}
                    onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                />
                <FloatButton
                    onClick={() => { themeCtx.changeTheme(themeCtx.userTheme === 'light' ? 'dark' : 'light') }}
                    icon={themeCtx.userTheme === 'light' ? <MoonOutlined /> : <SunOutlined />}
                />
                <FloatButton
                    icon={<ShareAltOutlined />}
                    onClick={() => {
                        shareContent(pageContent?.title,
                            `分享页面 ${pageContent?.title} #${pageContent?.id}`,
                            window.location.href)
                    }}
                />
            </FloatButton.Group>
        </>
    );
}
