// Создайте файл example.ts с примером использования библиотеки

import DomShot from './DomShot';
import type { ImageFormat } from './DomShot';

async function example() {
  const el = document.createElement('div');
  const screenshot: Promise<string> = DomShot.capture(el);
  const result: string = await DomShot.capture(el, {
    scale: 2,
    format: 'png',
    quality: 0.9,
    backgroundColor: '#ffffff',
    useCORS: true,
    width: 800,
    height: 600,
    offset: { x: 10, y: 20 },
    onClone: (clone) => console.log(clone)
  });
  
  await DomShot.download(el, 'screenshot');
  await DomShot.download(el, 'screenshot', { format: 'jpeg' });
  
  const formats: ImageFormat[] = DomShot.getSupportedFormats();
  const version: string = DomShot.version;

  // @ts-expect-error
  await DomShot.capture(el, { scale: "two" });
  
  // @ts-expect-error
  await DomShot.capture(el, { format: 'lalala' });
  
  // @ts-expect-error
  await DomShot.capture('not element');

  const downloadResult: Promise<void> = DomShot.download(el, "screenshot");
  
  await DomShot.capture(el);
  await DomShot.capture(el, {});
  await DomShot.capture(el, { scale: 2 });
  await DomShot.capture(el, { format: 'png' });
  await DomShot.capture(el, { quality: 0.9 });
  await DomShot.capture(el, { backgroundColor: '#fff' });
  await DomShot.capture(el, { useCORS: true });
  await DomShot.capture(el, { width: 800 });
  await DomShot.capture(el, { height: 600 });
  await DomShot.capture(el, { offset: { x: 10, y: 20 } });
  await DomShot.capture(el, { onClone: (clone) => {} });
}

example();