"use client";

import { Link2 } from "lucide-react";
import { useState } from "react";

export function CopyArticleLink() {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="php2shell__copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
    >
      <Link2 size={15} strokeWidth={1.75} aria-hidden="true" />
      {copied ? "Link copied" : "Copy article link"}
    </button>
  );
}
