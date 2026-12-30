import { useMemo } from '@/libs/react.js';
import { Select } from './Select.js';

const getOptionLabel = (code: string): string => {
  try {
    const nativeNames = new Intl.DisplayNames([code], { type: 'language' });
    const englishNames = new Intl.DisplayNames(['en'], { type: 'language' });
    const native = nativeNames.of(code);
    const english = englishNames.of(code);
    if (!native || !english) return code;
    if (native.toLowerCase() === english.toLowerCase()) return english;
    return `${native} (${english})`;
  } catch {
    return code;
  }
};

export interface LanguagePickerProps {
  readonly languages: readonly string[];
  readonly value: string;
  readonly onChange: (language: string) => void;
  readonly ariaLabel: string;
  readonly className?: string;
  readonly 'data-testid'?: string;
}

export const LanguagePicker = ({
  languages,
  value,
  onChange,
  ariaLabel,
  ...props
}: LanguagePickerProps) => {
  const options = useMemo(
    () => languages.map((code) => ({ value: code, label: getOptionLabel(code) })),
    [languages],
  );

  return (
    <Select
      {...props}
      options={options}
      value={value}
      onValueChange={onChange}
      aria-label={ariaLabel}
    />
  );
};
