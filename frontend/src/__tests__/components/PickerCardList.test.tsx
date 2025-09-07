import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import PickCardList from '../../components/card/PickerCardList';
import type { CardData } from '../../types/card.type';

vi.mock('../../utils/math', () => ({
  clamp: (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max),
}));

describe('PickerCardList', () => {
  const mockCards: CardData[] = [
    { id: '1', name: 'Person 1', url: '/image1.jpg' },
    { id: '2', name: 'Person 2', url: '/image2.jpg' },
    { id: '3', name: 'Person 3', url: '/image3.jpg' },
  ];

  const mockOnEvaluate = vi.fn();

  beforeEach(() => {
    mockOnEvaluate.mockClear();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should render cards correctly', () => {
    render(<PickCardList cardList={mockCards} onEvaluate={mockOnEvaluate} />);

    expect(screen.getByText('Person 3')).toBeInTheDocument();
    expect(screen.getByAltText('Person 3')).toBeInTheDocument();

    expect(screen.getByAltText('Person 3')).toHaveAttribute(
      'src',
      '/image3.jpg'
    );
  });

  it('should render swipe buttons', () => {
    render(<PickCardList cardList={mockCards} onEvaluate={mockOnEvaluate} />);

    const likeButton = screen.getByTestId('like-button');
    const dislikeButton = screen.getByTestId('dislike-button');
    expect(likeButton).toBeInTheDocument();
    expect(dislikeButton).toBeInTheDocument();
  });
});
