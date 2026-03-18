// Система уведомлений

// Виды уведомлений — создайте discriminated union Notification из трёх типов 
// (success, error, warning). Дискриминант — поле type. Каждый тип имеет свои уникальные поля:
// success: message, duration
// error: message, retry (boolean), errorCode
// warning: message
export type SuccessNotification = {
  type: 'success';
  message: string;
  duration: number;
};

export type ErrorNotification = {
  type: 'error';
  message: string;
  retry: boolean;
  errorCode: number;
};

export type WarningNotification = {
  type: 'warning';
  message: string;
};

export type Notification = SuccessNotification | ErrorNotification | WarningNotification;

// Конфиг — создайте объект-маппинг: для каждого типа уведомления — иконка и цвет. 
// Используйте mapped type, as const или satisfies — на выбор
export const NOTIFICATION_CONFIG = {
  success: { icon: '✅', color: '#00ff08' },
  error: { icon: '❌', color: '#ff0000' },
  warning: { icon: '⚠', color: '#ff9800' }
} as const;

// Exhaustiveness — напишите функцию renderNotification, которая обрабатывает 
// все типы уведомлений через switch. При добавлении нового типа в union 
// компилятор должен показать ошибку
export function renderNotification(n: Notification): string {
  const config = NOTIFICATION_CONFIG[n.type];
  switch (n.type) {
    case 'success':
      return `${config.icon} ${n.message} (${n.duration}ms)`;
    case 'error':
      return `${config.icon} ${n.message} (Code: ${n.errorCode})`;
    case 'warning':
      return `${config.icon} ${n.message}`;
    default:
      const _exhaustiveCheck: never = n;
      throw new Error(`Неизвестный тип уведомления`);
  }
}

// Type Guard — напишите функцию-предикат isErrorNotification, 
// которая сужает тип Notification до ErrorNotification
export function isErrorNotification(n: Notification): n is ErrorNotification {
  return n.type === 'error';
}

// Utility types — создайте:
// NotificationPreview — только type и message из Notification
// NotificationWithoutMeta — ErrorNotification без errorCode
export type NotificationPreview = Pick<Notification, 'type' | 'message'>;
export type NotificationWithoutMeta = Omit<ErrorNotification, 'errorCode'>;

// Intersection — создайте тип TrackedNotification, 
// который добавляет к Notification метаданные: id, дата создания, дата прочтения (опциональная)
export type TrackedNotification = Notification & {
  id: string;
  createdAt: Date;
  readAt?: Date;
};

// Функции (3 штуки):
// renderNotification(n: Notification): string
// isErrorNotification(n: Notification): n is ErrorNotification
// getUnread(notifications: TrackedNotification[]): TrackedNotification[]
export function getUnread(notifications: TrackedNotification[]): TrackedNotification[] {
  return notifications.filter(n => !n.readAt);
}