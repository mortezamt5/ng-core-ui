export type UiButtonVariant =
  'solid' | 'outline' | 'ghost' | 'secondary' | 'flat' | 'raised' | 'icon-only';
export type UiButtonSize = 'sm' | 'md' | 'lg';
export type UiButtonType = 'button' | 'submit' | 'reset';
export type UiButtonToggleValue = string | number;
export type UiButtonToggleMode = 'single' | 'multiple';
export type UiButtonToggleSelection<T extends UiButtonToggleValue = UiButtonToggleValue> =
  T | readonly T[] | null;
export type UiButtonGroupOrientation = 'horizontal' | 'vertical';
