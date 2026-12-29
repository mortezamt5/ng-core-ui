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
pnpm exec ng g @spartan-ng/cli:ui button-group --defaults
pnpm exec ng g @spartan-ng/cli:ui toggle --defaults
pnpm exec ng g @spartan-ng/cli:ui toggle-group --defaults
```

| Generated source         | Local integration                                                                                                                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `button`                 | Reuses the generated native-button directive and its Brain composition. The Helm recipe uses NG Core UI semantic CSS for variants, sizes, focus, and disabled styling.                                                                                                                                      |
| `button-group`           | Reuses the generated group layout directive and logical joined edges. Adds directional focus navigation for the projected native controls.                                                                                                                                                                  |
| `toggle`, `toggle-group` | Uses the group and item directives from the generator. The Brain group item also handles standalone pressed state. The projection adapter connects that item to Brain selection and the Core UI facade supplies disabled and typed model bindings.                                                          |
| `utils`                  | Generated as a dependency of Button and shared by Popover. The generated configuration and class merge remain internal.                                                                                                                                                                                     |
| `popover`                | Copied the seven generated directives and barrel. Kept Brain trigger, positioning, dismissal and focus behavior. Mapped the four content styling directives to scoped semantic CSS classes. Forwarded the existing Brain `role` input so the playground can name its semantic dialog on the portal content. |

The init output was inspected in scratch. The library stylesheet uses explicit sources, the UI prefix, and separate token declarations. The playground imports CDK overlay positioning CSS. The packed root entry point exposes the shared configuration and scope APIs. The button facade ships in its own entry point.
