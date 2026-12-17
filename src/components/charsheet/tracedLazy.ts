// Usage: replace `lazy(() => import("./Foo"))` with `tracedLazy("Foo", () => import("./Foo"))`
import { lazy } from "preact/compat";

export function tracedLazy<T extends { default: unknown }>(
  name: string,
  factory: () => Promise<T>,
) {
  return lazy(() => {
    const t0 = performance.now();
    console.log(`[lazy] ${name} — loading`);
    return factory().then((m) => {
      console.log(
        `[lazy] ${name} — ready in ${(performance.now() - t0).toFixed(1)}ms`,
      );
      return m;
    });
  });
}
