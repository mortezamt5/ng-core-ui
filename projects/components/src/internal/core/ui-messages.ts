export type UiMessageKey =
  | 'action.cancel'
  | 'action.close'
  | 'action.confirm'
  | 'action.clear'
  | 'action.retry'
  | 'validation.required'
  | 'validation.invalid'
  | 'state.empty'
  | 'state.loading'
  | 'date.choose'
  | 'date.previousMonth'
  | 'date.nextMonth'
  | 'time.choose'
  | 'pagination.label'
  | 'pagination.first'
  | 'pagination.previous'
  | 'pagination.next'
  | 'pagination.last'
  | 'pagination.pageSize'
  | 'dialog.label'
  | 'a11y.required'
  | 'a11y.dismissNotification';

const english: Readonly<Record<UiMessageKey, string>> = {
  'action.cancel': 'Cancel',
  'action.close': 'Close',
  'action.confirm': 'Confirm',
  'action.clear': 'Clear',
  'action.retry': 'Try again',
  'validation.required': 'This field is required.',
  'validation.invalid': 'Enter a valid value.',
  'state.empty': 'No results.',
  'state.loading': 'Loading…',
  'date.choose': 'Choose a date',
  'date.previousMonth': 'Previous month',
  'date.nextMonth': 'Next month',
  'time.choose': 'Choose a time',
  'pagination.label': 'Pagination',
  'pagination.first': 'First page',
  'pagination.previous': 'Previous page',
  'pagination.next': 'Next page',
  'pagination.last': 'Last page',
  'pagination.pageSize': 'Items per page',
  'dialog.label': 'Dialog',
  'a11y.required': 'Required',
  'a11y.dismissNotification': 'Dismiss notification',
};

export type UiMessages = Readonly<Partial<Record<UiMessageKey, string>>>;
export type UiTranslations = Readonly<Record<string, UiMessages>>;

const persian: Readonly<Record<UiMessageKey, string>> = {
  'action.cancel': 'لغو',
  'action.close': 'بستن',
  'action.confirm': 'تأیید',
  'action.clear': 'پاک کردن',
  'action.retry': 'تلاش دوباره',
  'validation.required': 'تکمیل این فیلد الزامی است.',
  'validation.invalid': 'یک مقدار معتبر وارد کنید.',
  'state.empty': 'نتیجه‌ای یافت نشد.',
  'state.loading': 'در حال بارگذاری…',
  'date.choose': 'انتخاب تاریخ',
  'date.previousMonth': 'ماه قبل',
  'date.nextMonth': 'ماه بعد',
  'time.choose': 'انتخاب زمان',
  'pagination.label': 'صفحه‌بندی',
  'pagination.first': 'صفحه اول',
  'pagination.previous': 'صفحه قبل',
  'pagination.next': 'صفحه بعد',
  'pagination.last': 'صفحه آخر',
  'pagination.pageSize': 'تعداد موارد در هر صفحه',
  'dialog.label': 'پنجره گفتگو',
  'a11y.required': 'الزامی',
  'a11y.dismissNotification': 'بستن اعلان',
};

export function canonicalLocale(locale: string): string {
  const [canonical] = Intl.getCanonicalLocales(locale);
  return canonical;
}

export function createTranslator(overrides: UiTranslations = {}) {
  const messages = new Map(
    Object.entries(overrides).map(([locale, catalog]) => [canonicalLocale(locale), { ...catalog }]),
  );

  return (key: UiMessageKey, locale: string): string => {
    const [language] = locale.split('-');
    const fallback = language === 'fa' ? 'fa-IR' : 'en-US';
    return (
      messages.get(locale)?.[key] ??
      messages.get(language)?.[key] ??
      messages.get(fallback)?.[key] ??
      (language === 'fa' ? persian : english)[key]
    );
  };
}
