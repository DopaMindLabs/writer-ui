import { Label } from './Label.js';
import { eyebrowRecipe } from './recipes.js';
import { cn } from '@/lib/cn.js';

interface DeleteConfirmFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  testId?: string;
}

export const DeleteConfirmField = ({
  label,
  value,
  onChange,
  testId,
}: DeleteConfirmFieldProps) => (
  <Label
    tone="ink3"
    weight="regular"
    className={cn(eyebrowRecipe({ tone: 'inherit' }), 'flex flex-col gap-2')}
  >
    {label}
    <input
      data-testid={testId}
      type="text"
      value={value}
      onChange={(e) => {
        onChange(e.target.value);
      }}
      aria-label={label}
      className="w-full border-0 border-b border-rule bg-transparent px-0 py-1.5 font-sans text-[13px] text-ink outline-none transition-colors focus:border-ink"
    />
  </Label>
);
