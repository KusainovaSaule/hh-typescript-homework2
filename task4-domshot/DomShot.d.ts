// Создайте файл DomShot.d.ts — опишите все типы, интерфейсы и сигнатуры методов так, 
// чтобы библиотеку можно было использовать в TypeScript без any

export type ImageFormat = 'png' | 'jpeg' | 'webp';
export type Scale = 1 | 2;
export type BackgroundColor = string | null;

export interface Offset {
  x: number;
  y: number;
}

export interface DomShotOptions {
  scale?: Scale;
  backgroundColor?: BackgroundColor;
  quality?: number;
  format?: ImageFormat;
  useCORS?: boolean;
  width?: number;
  height?: number;
  offset?: Offset;
  onClone?: (clonedNode: HTMLElement) => void;
}

export interface DomShotInstance {
  readonly version: string;
  capture(element: HTMLElement, options?: DomShotOptions): Promise<string>;
  download(element: HTMLElement, filename: string, options?: DomShotOptions): Promise<void>;
  getSupportedFormats(): ImageFormat[];
}

declare const DomShot: DomShotInstance;
export default DomShot;