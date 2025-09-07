import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import SwipeButtons from '../../components/swipe-buttons/SwipeButtons';

vi.mock('@mui/icons-material/FavoriteIcon', () => ({
  default: () => <span data-testid="favorite-icon">❤️</span>,
}));

vi.mock('@mui/icons-material/CancelRoundedIcon', () => ({
  default: () => <span data-testid="cancel-icon">✖️</span>,
}));

describe('SwipeButtons', () => {
  it('should render like and dislike buttons', () => {
    const mockLike = vi.fn();
    const mockDislike = vi.fn();

    render(
      <SwipeButtons likeCallback={mockLike} dislikeCallback={mockDislike} />
    );

    // Check if buttons are rendered
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(2);
  });

  it('should call likeCallback when like button is clicked', async () => {
    const mockLike = vi.fn();
    const mockDislike = vi.fn();

    render(
      <SwipeButtons likeCallback={mockLike} dislikeCallback={mockDislike} />
    );

    const buttons = screen.getAllByRole('button');

    await userEvent.click(buttons[0]);

    expect(mockLike).toHaveBeenCalledTimes(1);
    expect(mockDislike).not.toHaveBeenCalled();
  });

  it('should call dislikeCallback when dislike button is clicked', async () => {
    const mockLike = vi.fn();
    const mockDislike = vi.fn();

    render(
      <SwipeButtons likeCallback={mockLike} dislikeCallback={mockDislike} />
    );

    const buttons = screen.getAllByRole('button');

    await userEvent.click(buttons[1]);

    expect(mockDislike).toHaveBeenCalledTimes(1);
    expect(mockLike).not.toHaveBeenCalled();
  });
});
