export const Evaluations = {
  GOOD: 'good',
  BAD: 'bad',
} as const;

export type EvaluateStatus = (typeof Evaluations)[keyof typeof Evaluations];

export type CardData = {
  name: string;
  url: string;
  id: string;
};
