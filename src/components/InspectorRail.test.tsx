import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { InspectorPanel } from './InspectorPanel.js';
import { InspectorRail } from './InspectorRail.js';
import { ControlRow } from './ControlRow.js';
import { MetaRow } from './MetaRow.js';
import { ActionItem } from './ActionItem.js';
import { EllipsisIcon, HistoryIcon, InfoIcon, ListIcon } from '@/elements/icons/index.js';
import { PageHeader } from './PageHeader.js';

it('reports the section ID when the user chooses a translated label', () => {
  const onSelect = vi.fn();
  render(
    <InspectorRail
      active="history"
      items={[
        { id: 'outline', icon: ListIcon, label: 'Esquema' },
        { id: 'info', icon: InfoIcon, label: 'Información' },
        { id: 'history', icon: HistoryIcon, label: 'Historial' },
        { id: 'actions', icon: EllipsisIcon, label: 'Acciones' },
      ]}
      expandLabel="Expandir"
      collapseLabel="Cerrar"
      onSelect={onSelect}
      onExpand={vi.fn()}
      onCollapse={vi.fn()}
    />,
  );
  for (const label of ['Esquema', 'Información', 'Historial', 'Acciones']) {
    const section = screen.getByRole('button', { name: label });
    expect(section.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  }
  fireEvent.click(screen.getByRole('button', { name: 'Acciones' }));
  expect(onSelect).toHaveBeenCalledWith('actions');
});

it('uses host labels and reports the selected section and rail actions', () => {
  const onSelect = vi.fn();
  const onExpand = vi.fn();
  const onCollapse = vi.fn();
  render(
    <InspectorRail
      active="info"
      items={[{ id: 'list', icon: ListIcon, label: 'Outline' }, { id: 'info', icon: InfoIcon, label: 'Info' }]}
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
  expect(screen.getByRole('button')).toHaveTextContent('English');
  expect(screen.getByText('10 MB')).toBeVisible();
  expect(screen.getByText('Beta')).toBeVisible();
});

it('uses the same sections and actions when the inspector is expanded', () => {
  const onSelect = vi.fn();
  const onCollapse = vi.fn();
  render(
    <InspectorPanel
      title="Chapter one"
      active="info"
      items={[{ id: 'info', label: 'Details' }, { id: 'outline', label: 'Outline' }]}
      onSelect={onSelect}
      onCollapse={onCollapse}
      collapseLabel="Collapse"
    >
      Selected content
    </InspectorPanel>,
  );
  expect(screen.getByText('Chapter one')).toBeVisible();
  expect(screen.getByText('Selected content')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Details' })).toHaveAttribute('aria-current', 'page');
  fireEvent.click(screen.getByRole('button', { name: 'Outline' }));
  expect(onSelect).toHaveBeenCalledWith('outline');
  fireEvent.click(screen.getByRole('button', { name: 'Collapse' }));
  expect(onCollapse).toHaveBeenCalledOnce();
});
