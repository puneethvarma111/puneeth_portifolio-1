import { useState } from "react";
import { assistantHref, markdownPath } from "./urls";

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    if (!copied) throw new Error("copy failed");
  }
}

const ASSISTANTS = [
  { name: "ChatGPT", href: "https://chatgpt.com/?q=" },
  { name: "Claude", href: "https://claude.ai/new?q=" },
  { name: "Perplexity", href: "https://www.perplexity.ai/search?q=" },
];

const PostActions = ({ markdown, slug }) => {
  const [status, setStatus] = useState("");

  const copyPage = async () => {
    try {
      await writeClipboard(markdown);
      setStatus("Copied");
    } catch {
      setStatus("Copy failed");
    }
    window.setTimeout(() => setStatus(""), 2000);
  };

  return (
    <div className="mt-6 flex flex-wrap gap-2">
      <button
        type="button"
        className="blog-action"
        onClick={copyPage}
        aria-label="Copy as Markdown"
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/${status === "Copied" ? "copy-done.svg" : "copy.svg"}`}
          alt=""
          className="h-4 w-4"
        />
        {status || "Copy page"}
      </button>
      <a className="blog-action" href={markdownPath(slug)} target="_blank" rel="noreferrer">
        View as Markdown
      </a>
      {ASSISTANTS.map((assistant) => (
        <a
          key={assistant.name}
          className="blog-action"
          href={assistantHref(assistant.href, slug)}
          target="_blank"
          rel="noreferrer"
        >
          Open in {assistant.name}
        </a>
      ))}
      <span className="sr-only" aria-live="polite">
        {status}
      </span>
    </div>
  );
};

export default PostActions;
