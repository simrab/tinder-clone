import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as routerDom from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import Layout from '../../layout/Layout';

vi.mock('react-router-dom', () => ({
  useNavigate: () => vi.fn(),
}));

vi.mock('@/navigation/BottomTab', () => ({
  default: vi.fn(({ navigateTo }) => (
    <div data-testid="bottom-tab">
      <button onClick={() => navigateTo('/home')}>Home</button>
      <button onClick={() => navigateTo('/matches')}>Matches</button>
    </div>
  )),
}));

describe('Layout', () => {
  it('should render children', () => {
    render(
      <Layout>
        <div data-testid="test-child">Test Content</div>
      </Layout>
    );

    expect(screen.getByTestId('test-child')).toBeInTheDocument();
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should apply custom className', () => {
    const { container } = render(
      <Layout className="custom-class">
        <div>Test Content</div>
      </Layout>
    );
    const outerDiv = container.querySelector('div');
    expect(outerDiv?.className).toContain('container');
    expect(outerDiv?.className).toContain('custom-class');
  });

  it('should render BottomTab component', () => {
    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    expect(screen.getByTestId('bottom-tab')).toBeInTheDocument();
  });

  it('should navigate when BottomTab buttons are clicked', async () => {
    const mockNavigate = vi.fn();
    vi.spyOn(routerDom, 'useNavigate').mockImplementation(() => mockNavigate);

    render(
      <Layout>
        <div>Test Content</div>
      </Layout>
    );

    const homeButton = screen.getByText('Home');
    await userEvent.click(homeButton);

    expect(mockNavigate).toHaveBeenCalledWith('/home');
  });
});
