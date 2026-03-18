// Типизированный API-клиент

// Модели — опишите через interface:
// Todo — id, title, completed, priority, createdAt
// User — id, name, email
export interface Todo {
  id: TodoId;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: Date;
}

export interface User {
  id: UserId;
  name: string;
  email: string;
}

// Branded types — создайте типы TodoId и UserId так, 
// чтобы нельзя было случайно передать один вместо другого, хотя оба основаны на number
export type TodoId = number & { readonly __brand: unique symbol };
export type UserId = number & { readonly __brand: unique symbol };

// API-ответ — создайте generic discriminated union ApiResult<T> 
// с двумя вариантами: успех (с данными типа T) и ошибка (с сообщением)
export type ApiResult<T> = 
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

// Exhaustiveness — напишите generic-функцию handleResult, 
// которая обрабатывает все варианты ApiResult через switch. 
// При добавлении нового статуса компилятор должен показать ошибку
export function handleResult<T>(result: ApiResult<T>): T {
  switch (result.status) {
    case 'success':
      return result.data;
    case 'error':
      throw new Error(result.message);
    default:
      const _exhaustiveCheck: never = result;
      throw new Error(`Неизвестный статус`);
  }
}

// Приоритеты — создайте массив приоритетов (low, medium, high, critical) 
// с помощью as const и выведите из него тип Priority
export const PRIORITIES = ['low', 'medium', 'high', 'critical'] as const;
export type Priority = typeof PRIORITIES[number];

// Маппинг приоритетов — создайте объект-маппинг приоритетов на цвета. 
// Используйте mapped type, as const или satisfies — на выбор. 
// Забытый приоритет должен вызывать ошибку компиляции
export const PRIORITY_COLORS: Record<Priority, string> = {
  low: '#00ff08',
  medium: '#ff9800',
  high: '#ff1100',
  critical: '#d900ff'
} as const;

// Utility types — создайте:
// TodoPreview — только id, title, completed из Todo
// TodoCreate — Todo без id и createdAt
// ReadonlyTodo — все поля Todo readonly
export type TodoPreview = Pick<Todo, 'id' | 'title' | 'completed'>;
export type TodoCreate = Omit<Todo, 'id' | 'createdAt'>;
export type ReadonlyTodo = Readonly<Todo>;

// Generic-функция:
// apiRequest<T>(url: string): ApiResult<T>
export function apiRequest<T>(url: string): ApiResult<T> {
  return { status: 'success', data: {} as T };
}

// Overload — функция getTodos с двумя перегрузками:
// getTodos(): ApiResult<TodoPreview[]>
// getTodos(id: TodoId): ApiResult<Todo>
export function getTodos(): ApiResult<TodoPreview[]>;
export function getTodos(id: TodoId): ApiResult<Todo>;
export function getTodos(id?: TodoId): ApiResult<Todo | TodoPreview[]> {
  if (id) {
    return {
      status: 'success',
      data: { id: 1 as TodoId, title: 'Todo', completed: false, priority: 'low', createdAt: new Date() }
    };
  }
  return {
    status: 'success',
    data: [{ id: 1 as TodoId, title: 'Todo', completed: false }]
  };
}

// TodoId нельзя передать туда, где ожидается UserId
const todoId = 1 as TodoId;
const userId = 1 as UserId;
// @ts-expect-error
userId = todoId;

// handleResult при новом status в union — ошибка компиляции
const first: 'low' = PRIORITIES[0];
// @ts-expect-error
const second: 'medium' = PRIORITIES[0];

// PRIORITY_COLORS — забытый приоритет = ошибка компиляции
console.log(PRIORITY_COLORS.low);
// @ts-expect-error
console.log(PRIORITY_COLORS.urgent);

// getTodos() и getTodos(todoId) возвращают разные типы
const list = getTodos();
const single = getTodos(todoId);
// @ts-expect-error
const wrong: ApiResult<Todo> = getTodos();