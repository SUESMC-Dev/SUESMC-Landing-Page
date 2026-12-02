import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import rehypeRaw from 'rehype-raw';

const rehypeLazyImages = () => (tree: any) => {
  const visit = (node: any) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = { ...node.properties, loading: 'lazy', decoding: 'async' };
    }
    node.children?.forEach(visit);
  };
  visit(tree);
};

export default function MarkdownServer({ content, theme }: { content: string; theme: string }) {
  return (
    <div style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }} className={theme}>
      <ReactMarkdown
        className={'markdown-body-' + (theme === 'dark' ? 'dark' : 'light')}
        remarkPlugins={[remarkGfm, remarkHtml]}
        rehypePlugins={[rehypeRaw, rehypeLazyImages]}
        skipHtml={false}
        components={{
          img({ node, ...props }: any) {
            return <img {...props} loading="lazy" decoding="async" />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
