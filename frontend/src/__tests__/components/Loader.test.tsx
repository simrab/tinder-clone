import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Loader } from '../../components/loader/Loader';

describe('Loader', () => {
  it('should render the loader when isLoading is true', () => {
    render(<Loader isLoading={true} />);

    const loaderDiv = screen.getByTestId('loader');
    expect(loaderDiv).toBeInTheDocument();

    const pulseElement = screen.getByTestId('pulse');
    expect(pulseElement).not.toBeNull();
  });

  it('should not render the loader when isLoading is false', () => {
    render(<Loader isLoading={false} />);

    const fixedPositionDiv = document.querySelector('.fixed');
    expect(fixedPositionDiv).toBeNull();

    const pulseElement = document.querySelector('div[class*="pulse"]');
    expect(pulseElement).toBeNull();
  });
});
