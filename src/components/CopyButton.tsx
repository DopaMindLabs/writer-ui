import { IconButton } from './IconButton.js';
import { CheckIcon, CopyIcon } from '@/elements/icons/index.js';
import { useState, useRef, useEffect } from '@/libs/react.js';

export const CopyButton = ({
  value, label, title, copiedLabel, copiedTitle,
  testId,
}: {
  value: string;
  label: string;
  title: string;
  copiedLabel: string;
  copiedTitle: string;
  testId?: string;
}) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => { setCopied(false); }, 1500);
    } catch {
      // A blocked clipboard must leave the original action available.
      setCopied(false);
    }
  };

  return (
    <IconButton
      icon={copied ? CheckIcon : CopyIcon}
      label={copied ? copiedLabel : label}
      title={copied ? copiedTitle : title}
      onClick={() => { void handleCopy(); }}
      iconSize="xs"
      className="writer-icon-inline"
      data-testid={testId}
    />
  );
};
