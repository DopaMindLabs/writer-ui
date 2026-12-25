import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Info, List } from './icons.js';
import { InspectorRail } from './InspectorRail.js';
import { ControlRow } from './ControlRow.js';
import { MetaRow } from './MetaRow.js';
import { ActionItem } from './ActionItem.js';
import { PageHeader } from './PageHeader.js';

it('uses host labels and reports the selected section and rail actions', () => {
  const onSelect = vi.fn();
  const onExpand = vi.fn();
  const onCollapse = vi.fn();
  render(
    <InspectorRail
      active="info"
      items={[{ id: 'list', icon: List, label: 'Outline' }, { id: 'info', icon: Info, label: 'Info' }]}
      expandLabel="Expand"
      collapseLabel="Collapse"
      onSelect={onSelect}
      onExpand={onExpand}
      onCollapse={onCollapse}
    />,
  );
  expect(screen.getByRole('button', { name: 'Info' })).toHaveAttribute('aria-current', 'page');
  for (const name of ['Expand', 'Outline', 'Collapse']) {
    fireEvent.click(screen.getByRole('button', { name }));
  }
  expect(onSelect).toHaveBeenCalledWith('list');
  expect(onExpand).toHaveBeenCalledOnce();
  expect(onCollapse).toHaveBeenCalledOnce();
});

it('composes metadata, controls and action hints without a product context', () => {
  render(
    <>
      <PageHeader breadcrumb="Library" title="Details" subtitle="Item properties" />
      <MetaRow label="Size" value="10 MB" warning />
      <ControlRow label="Language"><button>English</button></ControlRow>
      <ActionItem text="Export" keys="mod+e" badge="Beta" />
    </>,
  );
  expect(screen.getByRole('heading', { name: 'Details' })).toBeVisible();
  expect(screen.getByText('10 MB')).toHaveClass('text-warning');
  expect(screen.getByRole('button')).toHaveTextContent('English');
  expect(screen.getByText('Beta')).toBeVisible();
});
