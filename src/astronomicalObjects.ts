import { AstronomicalObject } from './astronomicalObject';
import { Vector2D } from './vector2d';
import { Vector2D } from './vector2d';

export const objects: AstronomicalObject[] = [];
addObject(new AstronomicalObject(new Vector2D(-0.97000436, 0.24308753), new Vector2D(0.4662036850, 0.4323657300)));
addObject(new AstronomicalObject(new Vector2D(0, 0), new Vector2D(-0.93240737, -0.86473146)));
addObject(new AstronomicalObject(new Vector2D(0.97000436, -0.24308753), new Vector2D(0.4662036850, 0.4323657300)));

export function addObject(obj: AstronomicalObject) {
  objects.push(obj);
}

export function clearObjects() {
  objects.length = 0;
}
