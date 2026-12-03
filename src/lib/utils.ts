export { cn } from 'cn';

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const clamp = (num: number, min: number = 0, max: number = 10) => Math.min(Math.max(num, min), max);
