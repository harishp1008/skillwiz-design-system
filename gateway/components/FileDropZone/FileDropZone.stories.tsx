import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileDropZone, FileRow, type FileDropZoneSize } from './FileDropZone';
import { FileDropZoneGuidelines } from './docs/FileDropZoneGuidelines';

type PlaygroundArgs = {
  size: FileDropZoneSize;
  view: 'zone' | 'ready' | 'uploading' | 'uploaded' | 'failed' | 'too large' | 'audio · ready';
  state: 'idle' | 'hover' | 'focused' | 'dragging a file over' | 'dragging a wrong file' | 'disabled';
  title: string;
  helper: string;
  templates: boolean;
  progress: number;
};

const meta = {
  title: 'Gateway/Components/File drop zone',
  parameters: { spec: { source: 'specs/gateway/file-drop-zone.pdf', version: '2026-12-15' } },
  component: FileDropZone,
} satisfies Meta<typeof FileDropZone>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full File drop zone page: anatomy, sizes, zone states, file row states, behaviour, context, usage, accessibility, foundations and tokens. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <FileDropZoneGuidelines />,
};

const noop = () => {};

export const Playground: Story = {
  args: {
    size: 'lg', view: 'zone', state: 'idle', title: 'Drag and drop your file, or browse',
    helper: 'xls, xlsx, docx, zip or gzip · up to 20 MB', templates: true, progress: 64,
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'lg'], description: 'L when the file is the point of the screen, S when it is one field in a form.' },
    view: { control: 'select', options: ['zone', 'ready', 'uploading', 'uploaded', 'failed', 'too large', 'audio · ready'], description: 'The zone and the file row never show together for a single-file upload.' },
    state: { control: 'select', options: ['idle', 'hover', 'focused', 'dragging a file over', 'dragging a wrong file', 'disabled'], description: 'Zone states. The drag states only show while a file is over the zone.' },
    title: { control: 'text', description: 'A closing word “browse” becomes the purple link.' },
    helper: { control: 'text', description: 'Formats and maximum size. When disabled, says why.' },
    templates: { control: 'boolean', description: 'Only where a file must follow a format. Large zone only.' },
    progress: { control: { type: 'range', min: 0, max: 100, step: 1 }, description: 'Uploading only.' },
  },
  parameters: { layout: 'centered' },
  render: ({ size, view, state, title, helper, templates, progress }) => {
    const force = state === 'hover' ? 'hover' : state === 'focused' ? 'focus' : state === 'dragging a file over' ? 'drag' : state === 'dragging a wrong file' ? 'reject' : undefined;
    return (
      <div style={{ width: size === 'lg' ? 480 : 520 }}>
        {view === 'zone' ? (
          <FileDropZone
            size={size}
            title={size === 'sm' && title.startsWith('Drag') ? 'Add an audio clip, or browse' : title}
            helper={state === 'disabled' ? 'Uploads are off while a check is running' : helper}
            accept=".xls,.xlsx,.docx,.zip,.gz"
            maxSize={20 * 1024 * 1024}
            templates={templates ? [{ label: 'Excel', href: '#' }, { label: 'Word', href: '#' }] : undefined}
            disabled={state === 'disabled'}
            forceState={force}
            dragFileName="number-series-set-3.xlsx"
            onFiles={noop}
          />
        ) : view === 'ready' ? <FileRow name="number-series-set-3.xlsx" status="ready" size="48 KB" onReplace={noop} onRemove={noop} />
        : view === 'uploading' ? <FileRow name="number-series-set-3.xlsx" status="uploading" progress={progress} onCancel={noop} />
        : view === 'uploaded' ? <FileRow name="number-series-set-3.xlsx" status="done" size="48 KB" onRemove={noop} />
        : view === 'failed' ? <FileRow name="number-series-set-3.xlsx" status="error" error="Upload failed · check your connection" onRetry={noop} onRemove={noop} />
        : view === 'too large' ? <FileRow name="all-units-2026.zip" status="error" error="34 MB · files can be up to 20 MB" onReplace={noop} onRemove={noop} />
        : <FileRow name="blank-1-number-series.mp3" status="ready" size="1.2 MB · 0:42" hideStatus onReplace={noop} onRemove={noop} />}
      </div>
    );
  },
};
