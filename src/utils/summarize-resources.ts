import type { LearningResource } from '../models/learning-resource';

export interface ResourceSummary {
  count: number;
  totalMinutes: number;
  remainingMinutes: number;
}

export function summarizeResources(items: readonly LearningResource[]): ResourceSummary {
  return {
    count: items.length,
    totalMinutes: items.reduce((sum, item) => sum + item.durationMinutes, 0),
    remainingMinutes: items
      .filter(item => !item.completed)
      .reduce((sum, item) => sum + item.durationMinutes, 0),
  };
}
