# MCP Registry listing (com.mikeye/mikeye)

`server.json` is the official MCP Registry entry that directories such as contextdog read. Its `description` is the one line AI tools quote about this server, so keep it in step with `ENTITY.description` in `lib/registry.js`. Limit: 100 characters.

To update: edit `server.json`, bump `version` (every publish needs a new version), merge to `main`. The `Publish to MCP Registry` workflow publishes it.

Proof of ownership: DNS. The workflow signs with the `MCP_PRIVATE_KEY` repository secret, and a TXT record on the mikeye.com apex holds the matching public key (`v=MCPv1; k=ed25519; p=r1i399IB...`). Set up December 2026. An older v=MCPv1 record from the Nov 2026 publish also exists; its private key is not in any repo. Never commit a private key.

Check the live entry: https://registry.modelcontextprotocol.io/v0.1/servers?search=com.mikeye
