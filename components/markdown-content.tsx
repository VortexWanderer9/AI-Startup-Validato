import ReactMarkdown from "react-markdown";

export function MarkdownContent({ children }: { children: string }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ children: content }) => <p className="mb-3 last:mb-0">{content}</p>,
        ul: ({ children: content }) => <ul className="mb-3 list-disc space-y-1 pl-5">{content}</ul>,
        strong: ({ children: content }) => <strong className="font-semibold text-foreground">{content}</strong>
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
