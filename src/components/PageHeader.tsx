import { TypographyH1, TypographyLabel, TypographyP } from '@/components/typography/index.js';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export const PageHeader = ({ title, subtitle, breadcrumb }: PageHeaderProps) => (
  <>
    <TypographyLabel className="mb-1">{breadcrumb}</TypographyLabel>
    <TypographyH1 variant="section" className="mb-2">{title}</TypographyH1>
    <TypographyP variant="caption" className="mb-6 max-w-[540px] text-note-lg">
      {subtitle}
    </TypographyP>
  </>
);
