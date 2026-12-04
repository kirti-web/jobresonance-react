const LATENCY_MS = import.meta.env.MODE === 'test' ? 0 : 250;

// swap this for real HTTP calls when there is a backend
export function respond<T>(data: T): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(data));
    }, LATENCY_MS);
  });
}

export class NotFoundError extends Error {
  override name = 'NotFoundError';
}
