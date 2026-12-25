import { render, screen } from '@testing-library/react';
import { SettingRow } from './SettingRow';

describe('SettingRow', () => {
  it('renders label, hint, and children', () => {
    render(
      <SettingRow label="Theme" hint="Light or dark">
        <span>child</span>
      </SettingRow>,
    );
    expect(screen.getByText('Theme')).toBeInTheDocument();
    expect(screen.getByText('Light or dark')).toBeInTheDocument();
    expect(screen.getByText('child')).toBeInTheDocument();
  });

  it('omits the hint container when no hint is provided', () => {
    render(
      <SettingRow label="Plain">
        <span>child</span>
      </SettingRow>,
    );
    expect(screen.queryByText('Light or dark')).not.toBeInTheDocument();
  });
});
