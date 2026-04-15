import { describe, expect, it } from "vitest";
import { createPluginRegistryFixture } from "../../test/helpers/plugins/contracts-testkit.js";
import { createPluginRecord } from "./status.test-helpers.js";

describe("setup-runtime API http route registration", () => {
  it("wires registerHttpRoute so routes land on the plugin registry (not noop)", () => {
    const { registry: factory, config } = createPluginRegistryFixture();
    const record = createPluginRecord({
      id: "setup-http",
      name: "Setup Http",
      source: "/tmp/setup-http/index.ts",
    });
    factory.registry.plugins.push(record);
    const api = factory.createApi(record, {
      config,
      registrationMode: "setup-runtime",
    });

    api.registerHttpRoute({
      path: "/webhook-setup",
      auth: "plugin",
      match: "prefix",
      handler: async () => false,
    });

    const route = factory.registry.httpRoutes.find((entry) => entry.path === "/webhook-setup");
    expect(route, "route recorded on shared registry").toBeDefined();
    expect(route?.pluginId).toBe("setup-http");
    expect(route?.auth).toBe("plugin");
    expect(route?.match).toBe("prefix");
    expect(record.httpRoutes).toBe(1);
  });
});
