import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import defaultMdxComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import { isValidElement } from "react";

const codeLabels: Record<string, string> = {
  bash: "Shell",
  sh: "Shell",
  shell: "Shell",
  python: "Python",
  py: "Python",
  yaml: "YAML",
  yml: "YAML",
  text: "Output",
  txt: "Output",
  plaintext: "Output",
  console: "Output",
};

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    pre: ({ children, title, ...props }) => {
      const className = isValidElement<{ className?: string }>(children) ? children.props.className : "";
      const language = /(?:^|\s)language-([^\s]+)/.exec(className ?? "")?.[1];
      return (
        <CodeBlock {...props} title={title ?? (language && codeLabels[language])}>
          <Pre>{children}</Pre>
        </CodeBlock>
      );
    },
    ...components,
  };
}
