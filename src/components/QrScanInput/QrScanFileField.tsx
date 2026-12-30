import { useId } from '@/libs/react.js';
import { FileInput } from '@/elements/FileInput.js';
import { Label } from '@/elements/Label.js';
import type { QrScanner } from './QrScanner.js';

/**
 * Read a pairing code from a photograph.
 *
 * The middle link in the accessibility chain: no live camera needed, only an
 * image the user already has. A photo with no readable code is a normal outcome
 * — blurry, cropped, badly lit — so it is reported rather than thrown.
 */

export interface QrScanFileFieldProps {
  scanner: QrScanner;
  label: string;
  onScan: (payload: string) => void;
  onProblem: (message: string | null) => void;
  unreadableLabel: string;
}

export const QrScanFileField = ({
  scanner,
  label,
  onScan,
  onProblem,
  unreadableLabel,
}: QrScanFileFieldProps) => {
  const fieldId = useId();

  const scanPhoto = async (file: File): Promise<void> => {
    onProblem(null);
    try {
      const found = await scanner.scanImage(file);
      if (found.length === 0) {
        onProblem(unreadableLabel);
        return;
      }
      onScan(found[0]);
    } catch {
      onProblem(unreadableLabel);
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <Label htmlFor={fieldId} variant="secondary" className="text-caption">
        {label}
      </Label>
      <FileInput
        id={fieldId}
        accept="image/*"
        className="text-control text-ink-3 max-w-full file:me-3 file:border file:border-ink file:bg-transparent file:px-3 file:py-1 file:text-caption file:font-medium file:text-ink"
        onPick={([photo]) => { void scanPhoto(photo); }}
      />
    </div>
  );
};
