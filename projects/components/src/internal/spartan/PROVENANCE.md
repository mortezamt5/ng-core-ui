# Spartan source provenance

- CLI and Brain: `@spartan-ng/cli@1.11.3` and `@spartan-ng/brain@1.11.3`
- Theme: `neutral` / Vega
- Generator commands: `pnpm exec ng g @spartan-ng/cli:init --project=playground --theme=neutral` and `pnpm exec ng g @spartan-ng/cli:ui button`
- Generated source: `button` and prerequisite `utils`
- Upstream commit: `bbdfe3c28a5cf187c135bd41b27354355f739848`
- Public status: internal source only. The NG Core UI `ui-button` facade and public entry point are Prompt 02.
- License: [Spartan MIT notice](LICENSE). Add it to the APF assets when the first entry point uses this source.
- Local changes: the generated utils alias was replaced by a relative import. Formatting uses repository Prettier.
- The init ran in a scratch copy. It generated an unprefixed Tailwind preset and Preflight import; the library consumes its own prefixed, precompiled CSS. Prompt 02 maps the generated classes, merge configuration, and semantic colors together.
