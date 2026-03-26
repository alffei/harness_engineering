export function createInMemoryTelemetry({ clock }) {
  const counters = new Map();
  const timings = new Map();
  const logs = [];

  function keyFor(name, tags = {}) {
    const sortedTags = Object.entries(tags)
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([key, value]) => `${key}=${value}`)
      .join(",");

    return sortedTags ? `${name}|${sortedTags}` : name;
  }

  function upsertCounter(name, tags, delta) {
    const key = keyFor(name, tags);
    const entry = counters.get(key) ?? { name, tags, value: 0 };
    entry.value += delta;
    counters.set(key, entry);
  }

  function upsertTiming(name, tags, valueMs) {
    const key = keyFor(name, tags);
    const entry = timings.get(key) ?? {
      name,
      tags,
      count: 0,
      minMs: Number.POSITIVE_INFINITY,
      maxMs: 0,
      avgMs: 0
    };

    entry.count += 1;
    entry.minMs = Math.min(entry.minMs, valueMs);
    entry.maxMs = Math.max(entry.maxMs, valueMs);
    entry.avgMs = Number(((entry.avgMs * (entry.count - 1) + valueMs) / entry.count).toFixed(2));
    timings.set(key, entry);
  }

  return {
    increment(name, tags = {}, delta = 1) {
      upsertCounter(name, tags, delta);
    },

    timing(name, valueMs, tags = {}) {
      upsertTiming(name, tags, valueMs);
    },

    log(level, event, details = {}) {
      const entry = {
        timestamp: clock.now().toISOString(),
        level,
        event,
        details
      };

      logs.push(entry);
      console.log(JSON.stringify(entry));
    },

    snapshot() {
      return {
        counters: Array.from(counters.values()),
        timings: Array.from(timings.values()),
        logs: logs.slice(-20)
      };
    }
  };
}
