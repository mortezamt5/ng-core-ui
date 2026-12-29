# NG Core UI

Angular 22 component library foundation. Import `@ng-core-ui/components/styles.css` once from global application styles. The stylesheet includes overridable `--ui-*` tokens and supports CSS-only mode scopes via `data-ui-theme="light"` and `data-ui-theme="dark"`.

Import `provideUiCore`, `UiCore`, and `UiScope` from `@ng-core-ui/components` to configure the theme, mode, appearance, density, locale, and direction. Add the `uiScope` directive to the host that owns your library UI. Angular renders scope settings on the server and updates them at runtime.

Use `@ng-core-ui/components/button` for buttons, joined groups, and toggle selection. Use `@ng-core-ui/components/icon` for named Lucide icons. The optional `@ng-core-ui/components/icon/catalog` entry point enables the complete pinned catalog. The package supplies Spartan and its stylesheet dependencies. Consumer applications load the compiled stylesheet through the export above.
