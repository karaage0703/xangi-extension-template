[日本語](README.md) | English

# Extension operation skill

[extension-operations/SKILL.md](extension-operations/SKILL.md) guides agents through status reads and counter updates for this extension. It also describes UI, device ingress, and AI requests when those features are enabled. Operations use the target xangi instance's `extension_request` tool.

The skill description and body are generated in Japanese to match other extensions. The `name`, extension ID, capability, and API paths retain their machine-readable identifiers.

## Generation and customization

Run `npm run configure -- ...` from the root of your copied extension repository to generate SKILL.md with the selected extension ID, capability, and enabled features. Configure does not modify this README.

If you regularly reconfigure the extension, edit the [generator](../scripts/skill.mjs) and regenerate. Running `configure` overwrites the skill in the repository.

## Maintaining a product-specific skill directly

1. Remove skill generation, file writes for the skill and the corresponding output message from `scripts/configure.mjs`. Remove `scripts/skill.mjs` once unused. If you also maintain the configuration and manifest directly, check callers before retiring the configure command.
2. Edit the initial `SKILL.md` by hand to replace the counter examples with product operations. Remove the overwrite warning comment immediately after the frontmatter. Leave installed skills in place.
3. Update generation tests and setup instructions. Check the skill name, extension ID, capability and API paths against the implementation. Run `npm test` and `npm run build`.

## Installation and updates

Place the contents of `extension-operations/` in the target workspace directory matching the generated frontmatter `name`. Registering the extension alone does not install the skill.

See the [setup installation instructions](../XANGI_SETUP.en.md#install-the-operation-skill) for placement and name collision checks, agent rediscovery, status verification, and updates after configuration changes. This README is a repository guide and does not need to be copied with the operation skill.
