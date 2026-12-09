/**
 * Browser Global Shims for Node.js Frontend Engine Tests.
 * Injected via esbuild `inject` so shims execute BEFORE hoisted ESM imports
 * instantiate singletons like referralService, queueEngine, and authService.
 */

class MemoryStorage {
  private store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? this.store.get(key)! : null;
  }

  key(index: number): string | null {
    const keys = Array.from(this.store.keys());
    return index >= 0 && index < keys.length ? keys[index] : null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

class MockBroadcastChannel {
  public name: string;
  public onmessage: ((event: { data: unknown }) => void) | null = null;
  private static channels = new Map<string, Set<MockBroadcastChannel>>();

  constructor(name: string) {
    this.name = name;
    if (!MockBroadcastChannel.channels.has(name)) {
      MockBroadcastChannel.channels.set(name, new Set());
    }
    MockBroadcastChannel.channels.get(name)!.add(this);
  }

  postMessage(data: unknown): void {
    const peers = MockBroadcastChannel.channels.get(this.name);
    if (!peers) return;
    for (const peer of peers) {
      if (peer !== this && typeof peer.onmessage === 'function') {
        peer.onmessage({ data });
      }
    }
  }

  addEventListener(): void {
    // no-op shim
  }

  removeEventListener(): void {
    // no-op shim
  }

  close(): void {
    const peers = MockBroadcastChannel.channels.get(this.name);
    if (peers) {
      peers.delete(this);
      if (peers.size === 0) {
        MockBroadcastChannel.channels.delete(this.name);
      }
    }
  }
}

const g = globalThis as Record<string, unknown>;

g.localStorage = new MemoryStorage();
g.BroadcastChannel = MockBroadcastChannel;

if (!g.CustomEvent) {
  class ShimCustomEvent<T = unknown> {
    public type: string;
    public detail: T | undefined;
    constructor(type: string, init?: { detail?: T }) {
      this.type = type;
      this.detail = init?.detail;
    }
  }
  g.CustomEvent = ShimCustomEvent;
}

if (!g.window) {
  const eventTarget = {
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  };

  g.window = {
    ...eventTarget,
    localStorage: g.localStorage,
    BroadcastChannel: g.BroadcastChannel,
    location: {
      origin: 'http://localhost:3000',
      href: 'http://localhost:3000/',
      pathname: '/',
    },
  };
} else {
  const win = g.window as Record<string, unknown>;
  win.localStorage = g.localStorage;
  win.BroadcastChannel = g.BroadcastChannel;
  if (!win.dispatchEvent) win.dispatchEvent = () => true;
}

export function resetBrowserStorage(): void {
  const storage = (globalThis as { localStorage?: { clear: () => void } }).localStorage;
  if (storage) {
    storage.clear();
  }
}
