import { AstronomicalObject } from './astronomicalObject';

export const objects: AstronomicalObject[] = [];

export function addObject(obj: AstronomicalObject) {
  objects.push(obj);
}

export function clearObjects() {
  objects.length = 0;
}
