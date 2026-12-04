// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { StudentProvider } from '../context/StudentContext';
import { ToastProvider } from '../context/ToastContext';
import { DashboardPage } from './DashboardPage';
import { NotFoundPage } from './NotFoundPage';

vi.mock('recharts', () => {
  const Stub: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
    <div data-testid="recharts-stub">{children}</div>
  );
  return {
    ResponsiveContainer: Stub,
    RadarChart: Stub,
    PolarGrid: Stub,
    PolarAngleAxis: Stub,
    Radar: Stub,
    Tooltip: Stub,
  };
});

describe('CareerOS core UI flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
    if (!globalThis.ResizeObserver) {
      globalThis.ResizeObserver = class ResizeObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
    }
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: true,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    cleanup();
  });

  it('loads the demo student profile and updates Dashboard readiness and guidance', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <ToastProvider>
          <StudentProvider>
            <DashboardPage />
          </StudentProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Personalize CareerOS in 2 Minutes')).toBeTruthy();

    const loadDemoButton = screen.getByRole('button', { name: /Load Demo Profile/i });
    fireEvent.click(loadDemoButton);

    expect(screen.queryByText('Personalize CareerOS in 2 Minutes')).toBeNull();
    expect(screen.getByText(/Welcome back, Aarav/i)).toBeTruthy();
    expect(screen.getByText('Your Next Best Move')).toBeTruthy();
    expect(screen.getByText('Skills & Gap Snapshot')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Export Report/i })).toBeTruthy();
  });

  it('renders NotFoundPage with accessible navigation links back to Dashboard and Home', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-route']}>
        <NotFoundPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Open Dashboard/i }).getAttribute('href')).toBe(
      '/dashboard'
    );
    expect(screen.getByRole('link', { name: /Home/i }).getAttribute('href')).toBe('/');
  });
});
