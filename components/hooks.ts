import { useEffect, useMemo, useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { container } from '@/theme';

/** Computes a value from the (synchronous) content layer. Works during static pre-rendering too. */
export function useData<T>(fn: () => T, deps: unknown[]): T {
  // Callers provide the dependency list, so it is intentionally a dynamic array here.
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo
  return useMemo(fn, deps);
}

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * wide = tablet landscape / desktop web.
 * The server snapshot is "phone layout" so pre-rendered HTML and the first client render match;
 * React switches to the real width after hydration. Content is identical, only the arrangement changes.
 */
export function useLayout() {
  const { width } = useWindowDimensions();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const w = mounted ? width : 390;
  return { width: w, wide: w >= 900, mid: w >= 600, ready: mounted };
}

/** Responsive content-container style for the current viewport (see `container()` in theme). */
export function useContainer() {
  const { width } = useLayout();
  return container(width);
}

/**
 * Exact pixel width of one column of an `n`-column wrapping grid with `gap` between columns,
 * measured against the content container. Percentage widths cannot subtract the flex gap, so
 * rows fell short of the container's right edge (38px at 1440). This keeps every row flush.
 */
export function useCols(n: number, gap: number): number {
  const { width } = useLayout();
  const box = container(width);
  const inner = Math.min(width, box.maxWidth ?? width) - box.paddingHorizontal * 2;
  return Math.max(1, Math.floor((inner - gap * (n - 1)) / n));
}

/** Sets the browser tab title on web. No-op on phones. */
export function useDocTitle(title?: string) {
  useEffect(() => {
    if (Platform.OS === 'web' && title && typeof document !== 'undefined') document.title = title;
  }, [title]);
}
