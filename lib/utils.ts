import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format large numbers with K/M suffix
 */
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
}

/**
 * Format metric values with appropriate units
 */
export function formatMetric(value: number, unit: string): string {
  switch (unit) {
    case 'ms':
      return `${value}ms`;
    case 'percent':
      return `${value}%`;
    case 'requests':
      return formatNumber(value);
    default:
      return value.toString();
  }
}
