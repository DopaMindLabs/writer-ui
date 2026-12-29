import type { ComponentProps } from '@/libs/react.js';

interface FormProps extends Omit<ComponentProps<'form'>, 'action' | 'onSubmit'> {
  onSubmit: () => void;
}

/** Keep native validation and Enter submission while the app handles the result. */
export const Form = ({ onSubmit, ...props }: FormProps) => (
  <form
    {...props}
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  />
);
