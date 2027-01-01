// Anything that flies. Yours answers the stick; the others are told where to point.
import { Vector3, Quaternion } from './three.js';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), _a = new Vector3(), _b = new Vector3(), _q = new Quaternion(), X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
export class Ship {
  constructor(spec) { this.spec = spec; this.pos = new Vector3(); this.prev = new Vector3(); this.vel = new Vector3(); this.q = new Quaternion(); this.fwd = new Vector3(0, 0, -1); this.up = new Vector3(0, 1, 0); this.right = new Vector3(1, 0, 0); this.speed = 0; this.in = { pitch: 0, yaw: 0, roll: 0 }; this.w = new Vector3(); this.bank = 0; this.nod = 0; this.boostE = 1; this.hp = spec.hp || spec.hull; this.age = 0; this.alive = true; this.free = 0; }
  axes() { this.fwd.set(0, 0, -1).applyQuaternion(this.q); this.up.set(0, 1, 0).applyQuaternion(this.q); this.right.set(1, 0, 0).applyQuaternion(this.q); }
  place(x, y, z, dir) { this.pos.set(x, y, z); this.prev.copy(this.pos); if (dir) { this.q.setFromUnitVectors(_a.set(0, 0, -1), _b.copy(dir).normalize()); this.axes(); this.level(1); } this.axes(); this.vel.copy(this.fwd).multiplyScalar(this.speed); return this; }
  turn(axis, a) { this.q.multiply(_q.setFromAxisAngle(axis, a)); }
  level(k) { if (Math.abs(this.fwd.y) > 0.93) return; const a = Math.atan2(this.right.y, this.up.y); this.turn(Z, -a * k); this.axes(); }
  /** your fighter: easy arcade handling. It stays roughly level with the big ship unless you roll it yourself. */
  fly(dt) {
    const s = this.spec, I = this.in, slow = this.boosting ? 0.72 : this.braking ? 1.15 : 1; this.prev.copy(this.pos); this.age += dt;
    const k = 1 - Math.exp(-dt * 9); this.w.x += (I.pitch * s.pitch * slow - this.w.x) * k; this.w.y += (-I.yaw * s.yaw * slow - this.w.y) * k; this.w.z += (-I.roll * s.roll - this.w.z) * k;
    this.turn(X, this.w.x * dt); this.turn(Y, this.w.y * dt); this.turn(Z, this.w.z * dt); this.axes(); this.free = Math.abs(I.roll) > 0.1 ? 1.6 : Math.max(0, this.free - dt); if (!this.free) this.level(1 - Math.exp(-dt * 1.5)); this.q.normalize();
    this.bank += (-I.yaw * 0.85 - this.bank) * (1 - Math.exp(-dt * 5)); this.nod += (I.pitch * 0.12 - this.nod) * (1 - Math.exp(-dt * 5));
    const b = this.wantBoost && this.boostE > (this.boosting ? 0 : 0.15); this.boosting = b; this.boostE = clamp(this.boostE + (b ? -dt / 5 : dt / 6), 0, 1); const want = this.cap !== undefined ? Math.min(this.cap, b ? s.boost : s.cruise) : b ? s.boost : this.braking ? s.brake : s.cruise;
    this.speed += (want - this.speed) * (1 - Math.exp(-dt * (want > this.speed ? 2.2 : 1.5))); this.vel.lerp(_a.copy(this.fwd).multiplyScalar(this.speed), 1 - Math.exp(-dt * 4.5)); this.pos.addScaledVector(this.vel, dt);
  }
  /** the others: turn towards a direction no faster than they can, and lean into it */
  steer(dir, dt, speed, rate = this.spec.turn) {
    this.prev.copy(this.pos); this.age += dt; _a.copy(dir); if (_a.lengthSq() < 1e-6) _a.copy(this.fwd); _a.normalize(); const ang = this.fwd.angleTo(_a); let lean = 0;
    if (ang > 1e-3) { _b.crossVectors(this.fwd, _a); if (_b.lengthSq() < 1e-6) _b.copy(this.up); _b.normalize(); lean = -this.right.dot(_a) * Math.min(1, ang * 1.5); this.q.premultiply(_q.setFromAxisAngle(_b, Math.min(ang, rate * dt))); this.axes(); }
    this.level(1 - Math.exp(-dt * 1.2)); this.q.normalize(); this.bank += (lean * 1.1 - this.bank) * (1 - Math.exp(-dt * 3)); this.speed += clamp(speed - this.speed, -90 * dt, 90 * dt); this.vel.copy(this.fwd).multiplyScalar(this.speed); this.pos.addScaledVector(this.vel, dt);
  }
}
/** where to point so that a round of this speed meets the target */
export function lead(from, vel, speed, t, out) { let k = t.pos.distanceTo(from) / speed; for (let i = 0; i < 3; i++) { out.copy(t.pos).addScaledVector(t.vel, k).addScaledVector(vel, -k); k = out.distanceTo(from) / speed; } return out; }
