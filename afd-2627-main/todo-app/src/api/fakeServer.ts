import type { Todo } from "../types/todo";

export const LATENCY_MS = 1200;
export const ERROR_RATE = 0.3;

export class SaveFailedError extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'SaveFailedError';
    }
}

export const saveTodoServer = (todo: Todo): Promise<Todo> => {
      return new Promise((resolve, reject) => {
         setTimeout(() => {
            if (Math.random() < ERROR_RATE) {
                reject(new SaveFailedError('Failed to save todo'));
            } else {
                resolve(todo);
            }
         }, LATENCY_MS);
      });
}