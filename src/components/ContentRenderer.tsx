import { useState } from "react";
import {
  Check,
  Info,
  Lightbulb,
  AlertTriangle,
  ExternalLink,
  Copy,
} from "lucide-react";
import type { ContentBlock } from "../data/lessons";
import { useLanguage } from "../i18n";

function ImageBlock({
  block,
}: {
  block: Extract<ContentBlock, { type: "image" }>;
}) {
  const [failed, setFailed] = useState(false);
  const { t } = useLanguage();
  return (
    <figure className="content-figure">
      {!failed ? (
        <img
          src={block.src}
          alt={block.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="image-fallback">
          <span>{t("Image unavailable")}</span>
          <small>{block.alt}</small>
        </div>
      )}
      <figcaption>
        <span>{block.caption}</span>
        <a
          href={block.href}
          target="_blank"
          rel="noreferrer"
          title={t("Open image source")}
        >
          {block.credit} <ExternalLink size={12} />
        </a>
      </figcaption>
    </figure>
  );
}

function CodeBlock({
  block,
}: {
  block: Extract<ContentBlock, { type: "code" }>;
}) {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();
  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(block.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="code-card">
      <div className="code-card-head">
        <span>{block.label}</span>
        <button
          onClick={copyCode}
          aria-label={t("Copy code")}
          className="copy-button"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? t("Copied") : t("Copy")}
        </button>
      </div>
      <pre>
        <code>{block.code}</code>
      </pre>
      {block.description && <p>{block.description}</p>}
    </div>
  );
}

export function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="lesson-content">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={index}>{block.text}</p>;
          case "heading":
            return (
              <h2 id={block.id} key={index}>
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "callout": {
            const Icon =
              block.tone === "tip"
                ? Lightbulb
                : block.tone === "warning"
                  ? AlertTriangle
                  : Info;
            return (
              <aside key={index} className={`callout callout-${block.tone}`}>
                <span className="callout-icon">
                  <Icon size={17} />
                </span>
                <div>
                  <strong>{block.title}</strong>
                  <p>{block.text}</p>
                </div>
              </aside>
            );
          }
          case "code":
            return <CodeBlock key={index} block={block} />;
          case "image":
            return <ImageBlock key={index} block={block} />;
          case "table":
            return (
              <div className="table-wrap" key={index}>
                <table>
                  <thead>
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                          <td key={cellIndex}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "steps":
            return (
              <ol className="steps-list" key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={item.title}>
                    <span className="step-number">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
