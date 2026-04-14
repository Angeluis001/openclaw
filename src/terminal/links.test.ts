import { describe, expect, it } from "vitest";
import { formatDocsLink } from "./links.js";

describe("formatDocsLink", () => {
  // Regression: `openclaw configure` crashed with
  //   "TypeError: Cannot read properties of undefined (reading 'trim')"
  // when a ChannelMeta entry reached this helper without a `docsPath`.
  it("does not throw when path is undefined", () => {
    expect(() =>
      formatDocsLink(undefined as unknown as string, "label", { force: false }),
    ).not.toThrow();
  });

  it("does not throw when path is null", () => {
    expect(() =>
      formatDocsLink(null as unknown as string, "label", { force: false }),
    ).not.toThrow();
  });

  it("falls back to the docs root when path is missing", () => {
    const out = formatDocsLink(undefined as unknown as string, "label", { force: false });
    expect(out).toContain("https://docs.openclaw.ai");
  });

  it("preserves absolute http(s) paths", () => {
    const out = formatDocsLink("https://example.com/foo", "label", { force: false });
    expect(out).toContain("https://example.com/foo");
  });

  it("prefixes relative paths with the docs root and leading slash", () => {
    const out = formatDocsLink("channels/slack", "Slack", { force: false });
    expect(out).toContain("https://docs.openclaw.ai/channels/slack");
  });

  it("does not double-slash when path already starts with /", () => {
    const out = formatDocsLink("/channels/slack", "Slack", { force: false });
    expect(out).toContain("https://docs.openclaw.ai/channels/slack");
    expect(out).not.toContain("https://docs.openclaw.ai//channels/slack");
  });
});
