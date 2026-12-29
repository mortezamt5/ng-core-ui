# Spartan source provenance

- Generator and runtime packages: `@spartan-ng/cli@1.11.3` and `@spartan-ng/brain@1.11.3`
- Theme and style: `neutral` / Vega
- Upstream commit: `bbdfe3c28a5cf187c135bd41b27354355f739848`
- License: [Spartan MIT notice](LICENSE). The package ships a copy with [third-party attribution](../../THIRD_PARTY_NOTICES.md).

Commands run in a scratch Angular workspace with the repository's `components.json`:

```sh
pnpm exec ng g @spartan-ng/cli:init --project=playground --theme=neutral
pnpm exec ng g @spartan-ng/cli:ui button
pnpm exec ng g @spartan-ng/cli:ui popover
```

| Generated source | Local integration                                                                                                                                                                                                                                                                                           |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `button`         | Regenerated for comparison with the existing Button source. The generated recipe and Brain behavior are retained. The vendored utils import is relative.                                                                                                                                                    |
| `utils`          | Generated as a dependency of Button and shared by Popover. The generated configuration and class merge remain internal.                                                                                                                                                                                     |
| `popover`        | Copied the seven generated directives and barrel. Kept Brain trigger, positioning, dismissal and focus behavior. Mapped the four content styling directives to scoped semantic CSS classes. Forwarded the existing Brain `role` input so the playground can name its semantic dialog on the portal content. |

The init output was inspected in scratch. The library stylesheet uses explicit sources, the UI prefix, and separate token declarations. The playground imports CDK overlay positioning CSS. The packed root entry point exposes the shared configuration and scope APIs. The source-only primitives are exercised in the workspace and their public facades remain separately sequenced.
