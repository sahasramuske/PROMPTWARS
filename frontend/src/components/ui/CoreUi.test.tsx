// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ToastProvider, useToast } from '../../context/ToastContext';
import { Badge } from './Badge';
import { FormattedText } from './FormattedText';
import { ProgressBar } from './ProgressBar';
import { ReadinessRing } from './ReadinessRing';

afterEach(cleanup);

function ToastTrigger() {
  const { showToast } = useToast();
  return (
    <button type="button" onClick={() => showToast('Saved profile!', 'success')}>
      Trigger Toast
    </button>
  );
}

describe('Core UI components & accessibility', () => {
  it('renders ProgressBar with accessible ARIA progress attributes clamped 0..100', () => {
    render(<ProgressBar value={140} label="Skill Coverage" />);
    const bar = screen.getByRole('progressbar', { name: 'Skill Coverage' });
    expect(bar.getAttribute('aria-valuenow')).toBe('100');
    expect(screen.getByText('100%')).toBeTruthy();
  });

  it('renders ReadinessRing with accessible summary label and tier', () => {
    render(<ReadinessRing score={78} />);
    expect(screen.getByRole('img', { name: /Readiness: 78%, Internship Ready/i })).toBeTruthy();
  });

  it('renders Badge variants and FormattedText markdown safely', () => {
    render(
      <div>
        <Badge variant="emerald">Verified</Badge>
        <FormattedText content={'**Next Step:** Build a project\n- Learn FastAPI'} />
      </div>
    );
    expect(screen.getByText('Verified')).toBeTruthy();
    expect(screen.getByText('Next Step:')).toBeTruthy();
    expect(screen.getByText('Learn FastAPI')).toBeTruthy();
  });

  it('announces toast notifications in an accessible polite live region', () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );
    const region = screen.getByRole('region', { name: 'Status notifications' });
    expect(region.getAttribute('aria-live')).toBe('polite');
    fireEvent.click(screen.getByRole('button', { name: 'Trigger Toast' }));
    expect(screen.getByText('Saved profile!')).toBeTruthy();
  });
});
