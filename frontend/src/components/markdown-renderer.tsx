import React, {useContext} from 'react';
import { Button } from 'antd';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import rehypeRaw from 'rehype-raw';
import ThemeContext from "@/contexts/theme";

// 原始 HTML 中的 <img> 也会经过 rehypeRaw，统一补上懒加载属性。
const rehypeLazyImages = () => (tree: any) => {
  const visit = (node: any) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = {
        ...node.properties,
        loading: 'lazy',
        decoding: 'async',
      };
    }
    node.children?.forEach(visit);
  };
  visit(tree);
};

const MarkdownRenderer = ({content, theme: forcedTheme} : { content: any; theme?: string }) =>{

    const themeCtx = useContext(ThemeContext);
    const activeTheme = forcedTheme ?? themeCtx.userTheme;

    const externalRender = {
        // replace html button to antd.Button
        button({node, antd_type, className, children, ...props}) {
            return (
                <Button 
                    className={className} type={antd_type} 
                    style={{padding: '0 10px'}}
                    {...props}
                >
                    {children}
                </Button>
            )
        },
        // markdown 语法里的图片同样懒加载，教程页不再一次性下载全部截图。
        img({node, ...props}: any) {
            return <img {...props} loading="lazy" decoding="async" />;
        },
    }

    const renderers = {
        ...externalRender,
    };

    return(
        <div style={{ wordWrap: 'break-word', overflowWrap: 'break-word'}} className={activeTheme}>
        <ReactMarkdown
            className={'markdown-body-' + (activeTheme === 'dark' ? 'dark' : 'light')}
            remarkPlugins={[remarkGfm, remarkHtml]}
            rehypePlugins={[rehypeRaw, rehypeLazyImages]}
            skipHtml={false}
            components={renderers}
        >
            {content}
        </ReactMarkdown>
        </div>
    )
}

export default MarkdownRenderer;