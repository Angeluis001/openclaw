import { formatTerminalLink } from "./terminal-link.js";

function resolveDocsRoot(): string {
  return "https://docs.openclaw.ai";
}

export function formatDocsLink(
  path: string | undefined | null,
  label?: string,
  opts?: { fallback?: string; force?: boolean },
): string {
  // Defensive: some channel metadata paths through this helper with
  // `undefined`/empty `path` (e.g. incomplete `ChannelMeta.docsPath`). Rather
  // than crashing the configure wizard, fall back to the docs root and let
  // the caller decide whether to render this at all.
  const trimmed = typeof path === "string" ? path.trim() : "";
  const docsRoot = resolveDocsRoot();
  const url = !trimmed
    ? docsRoot
    : trimmed.startsWith("http")
      ? trimmed
      : `${docsRoot}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
  return formatTerminalLink(label ?? url, url, {
    fallback: opts?.fallback ?? url,
    force: opts?.force,
  });
}
