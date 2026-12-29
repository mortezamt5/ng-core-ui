import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import {
  LucideArrowDown,
  LucideArrowLeft,
  LucideArrowRight,
  LucideArrowUp,
  LucideCheck,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronUp,
  LucideCircleCheck,
  LucideCircleQuestionMark,
  LucideDownload,
  LucideDynamicIcon,
  LucideEllipsis,
  LucideLoaderCircle,
  LucideMinus,
  LucidePlus,
  LucideSearch,
  LucideSettings,
  LucideTrash2,
  LucideUserRound,
  LucideX,
} from '@lucide/angular';
import { UI_ICONS, type UiIconDefinition } from './ui-icon-registry';

const builtInIcons: ReadonlyMap<string, UiIconDefinition> = new Map(
  [
    LucideArrowDown,
    LucideArrowLeft,
    LucideArrowRight,
    LucideArrowUp,
    LucideCheck,
    LucideChevronDown,
    LucideChevronLeft,
    LucideChevronRight,
    LucideChevronUp,
    LucideCircleCheck,
    LucideCircleQuestionMark,
    LucideDownload,
    LucideEllipsis,
    LucideLoaderCircle,
    LucideMinus,
    LucidePlus,
    LucideSearch,
    LucideSettings,
    LucideTrash2,
    LucideUserRound,
    LucideX,
  ].map(({ icon }) => [icon.name, icon]),
);

const directionalIcons = new Set(['arrow-left', 'arrow-right', 'chevron-left', 'chevron-right']);

@Component({
  selector: 'ui-icon',
  imports: [LucideDynamicIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ui-icon',
    '[attr.role]': 'accessibleName() ? "img" : null',
    '[attr.aria-label]': 'accessibleName()',
    '[attr.aria-hidden]': 'accessibleName() ? null : "true"',
    '[attr.data-ui-missing-icon]': 'resolved() ? null : name()',
    '[class.ui-icon-mirror]': 'mirrored()',
  },
  template: `
    <svg
      [lucideIcon]="resolved() ?? fallback"
      [size]="size()"
      [strokeWidth]="strokeWidth()"
      [color]="color()"
      aria-hidden="true"
      focusable="false"
    ></svg>
  `,
})
export class UiIcon {
  readonly name = input.required<string>();
  readonly size = input<number | string>(24);
  readonly strokeWidth = input<number | string>(2);
  readonly color = input<string>('currentColor');
  readonly label = input<string>();
  readonly decorative = input(false, { transform: booleanAttribute });
  readonly mirrorInRtl = input(false, { transform: booleanAttribute });

  private readonly registry = inject(UI_ICONS, { optional: true });

  protected readonly accessibleName = computed(() =>
    this.decorative() ? null : this.label()?.trim() || null,
  );
  protected readonly fallback: UiIconDefinition = LucideCircleQuestionMark.icon;
  protected readonly resolved = computed(() => {
    const name = this.name().trim().toLowerCase();
    return this.registry?.get(name) ?? builtInIcons.get(name);
  });
  protected readonly mirrored = computed(
    () => this.mirrorInRtl() && directionalIcons.has(this.resolved()?.name ?? ''),
  );
}
