import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/elements/Tabs/index.js';
import { DownloadIcon } from '@/elements/icons/index.js';
import { Button } from './Button.js';
import { IconButton } from './IconButton.js';
import { Panel } from './Panel.js';

const meta = {
  title: 'Layout/Panel',
  component: Panel,
  args: {
    title: 'Highlights',
    closeLabel: 'Close',
    onClose: () => {},
    children: <p className="px-5 py-4 text-body text-ink-2">Nothing highlighted yet.</p>,
    className: 'h-96 w-80 border border-rule',
  },
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Titled: Story = {
  args: { actions: <IconButton icon={DownloadIcon} label="Export highlights" /> },
};

export const WithFooter: Story = {
  args: {
    title: 'Export',
    children: <p className="px-5 py-4 text-body text-ink-2">Choose what to include.</p>,
    footer: <><Button kind="secondary">Cancel</Button><Button>Export</Button></>,
  },
};

export const Tabbed: Story = {
  render: (args) => (
    <Tabs defaultValue="contents">
      <Panel
        {...args}
        title="Contents and pages"
        tabs={(
          <TabsList>
            <TabsTrigger value="contents">Contents</TabsTrigger>
            <TabsTrigger value="pages">Pages</TabsTrigger>
          </TabsList>
        )}
      >
        <TabsContent value="contents" className="px-5 py-2 text-body text-ink-2">Chapter one</TabsContent>
        <TabsContent value="pages" className="px-5 py-2 text-body text-ink-2">Page 1</TabsContent>
      </Panel>
    </Tabs>
  ),
};
