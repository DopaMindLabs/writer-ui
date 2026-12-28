import { render, screen } from '@testing-library/react';
import { SettingRow } from './SettingRow.js';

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

  describe('snapshot', () => {
    it('should match the snapshot across hint, no-hint, and disabled variants', () => {
      const { container } = render(
        <div>
          <SettingRow label="With hint" hint="Helpful detail">
            <span>child</span>
          </SettingRow>
          <SettingRow label="No hint">
            <span>child</span>
          </SettingRow>
          <SettingRow label="Disabled" hint="Coming soon" disabled>
            <span>child</span>
          </SettingRow>
        </div>,
      );
      expect(container).toMatchSnapshot();
    });
  });
});
