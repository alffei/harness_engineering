export function createSystemClock() {
  return {
    now() {
      return new Date();
    }
  };
}
