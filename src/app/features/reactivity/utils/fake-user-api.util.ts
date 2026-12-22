import { DEMO_USERS, FAKE_API_DELAY_MS } from '../data/resource-demo.data';
import { DemoUser } from '../interfaces/resource-demo.interface';

/** Imita um `fetch`: demora, falha para usuário inexistente e respeita o cancelamento. */
export function fetchDemoUser(
  userId: string,
  abortSignal?: AbortSignal,
  delayMs = FAKE_API_DELAY_MS,
): Promise<DemoUser> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const user = DEMO_USERS[userId];
      if (user) {
        resolve(user);
      } else {
        reject(new Error('Usuário não encontrado'));
      }
    }, delayMs);

    abortSignal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(abortSignal.reason);
    });
  });
}
