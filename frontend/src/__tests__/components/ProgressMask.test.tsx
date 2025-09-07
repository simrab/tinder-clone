import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ProgressMask from '../../components/progress-mask/ProgressMask';

vi.mock('../../utils/math', () => ({
  clamp: (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max),
}));

describe('ProgressMask', () => {
  it('should render with good status when progress is positive', () => {
    render(<ProgressMask progress={0.5} isInteracting={true} />);

    expect(screen.getByTestId('thumb-up-icon-mask')).toBeInTheDocument();
  });

  it('should render with bad status when progress is negative', () => {
    render(<ProgressMask progress={-0.5} isInteracting={true} />);

    expect(screen.getByTestId('thumb-down-icon-mask')).toBeInTheDocument();
  });

  it('should have proper opacity based on progress value', () => {
    const { container } = render(
      <ProgressMask progress={0.5} isInteracting={true} />
    );

    const progressContainer = container.firstChild as HTMLElement;

    expect(progressContainer.style.opacity).toBe('0.475');
  });

  it('should have active class when progress is at maximum', () => {
    const { container } = render(
      <ProgressMask progress={1} isInteracting={true} />
    );

    const progressContainer = container.firstChild as HTMLElement;
    expect(progressContainer.className).toContain('active');
  });
});
