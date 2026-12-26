
export const SidebarEmpty = ({
  label, testId,
  indented = false,
}: {
  label: string;
  testId?: string;
  indented?: boolean;
}) => {
  return (
    <div
      data-testid={testId}
      className={
        indented
          ? 'px-5 pl-7 py-1 font-serif text-[12px] italic text-ink-3'
          : 'px-5 py-1.5 font-serif text-[12px] italic text-ink-3'
      }
    >
      {label}
    </div>
  );
};
