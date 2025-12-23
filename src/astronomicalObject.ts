import { Vector2D } from "./vector2d";

export class AstronomicalObject {
  /** Position of the object in 2D space */
  position: Vector2D;

  /** Velocity of the object in 2D space (default: zero vector) */
  velocity: Vector2D;

  /** Mass of the object (default: 1.0) */
  mass: number;

  /**
   * Create a new astronomical object.
   *
   * @param position - Initial position vector.
   * @param velocity - Initial velocity vector (defaults to zero).
   * @param mass - Mass of the object (defaults to 1.0).
   */
  constructor(
    position: Vector2D,
    velocity: Vector2D = new Vector2D(0, 0),
    mass: number = 1.0
  ) {
    this.position = position;
    this.velocity = velocity;
    this.mass = mass;
  }
}
