import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PageControls, type PageControlsProps } from './PageControls.js';
import { ZoomControls } from './ZoomControls.js';

const meta = { title: 'Navigation/PageControls', component: PageControls } satisfies Meta<typeof PageControls>;
export default meta;

const Preview = ({ placement }: Pick<PageControlsProps, 'placement'>) => {
  const [page, setPage] = useState(1);
  const [scale, setScale] = useState(1);
  return (
    <div className="relative flex h-72 w-[min(520px,100vw-2rem)] max-w-full flex-col border border-rule bg-paper text-ink">
      <div className="grid flex-1 place-content-center" style={{ fontSize: `${String(16 * scale)}px` }}>
        Page {page}
      </div>
      <PageControls
        placement={placement}
        page={page}
        total={5}
        previousLabel="Previous page"
        nextLabel="Next page"
        positionLabel={`Page ${String(page)} of 5`}
        onPrevious={() => { setPage(page - 1); }}
        onNext={() => { setPage(page + 1); }}
      />
      <ZoomControls
        className="absolute right-3 top-3"
        scale={scale}
        canZoomIn={scale < 2}
        canZoomOut={scale > 0.5}
        zoomInLabel="Zoom in"
        zoomOutLabel="Zoom out"
        resetLabel="Reset zoom"
        onZoomIn={() => { setScale(scale + 0.25); }}
        onZoomOut={() => { setScale(scale - 0.25); }}
        onResetZoom={() => { setScale(1); }}
      />
    </div>
  );
};

export const Floating: StoryObj = { render: () => <Preview placement="floating" /> };
export const Footer: StoryObj = { render: () => <Preview placement="footer" /> };
