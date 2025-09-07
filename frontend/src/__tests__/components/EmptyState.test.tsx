import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyState } from '../../components/empty-state/EmptyState';

describe('EmptyState', () => {
  it('should render with custom message', () => {
    const customMessage = 'No more matches found';
    render(<EmptyState message={customMessage} />);

    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });
  it('should render with default message', () => {
    render(<EmptyState />);
    expect(screen.getByText('Get more...')).toBeInTheDocument();
  });
});
