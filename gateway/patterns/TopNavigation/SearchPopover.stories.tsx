import type { Meta, StoryObj } from '@storybook/react-vite';
import { SearchPopover, type SearchPopoverState } from './SearchPopover';
import { SearchPopoverGuidelines } from './docs/SearchPopoverGuidelines';
import { sampleRecent, sampleTry, searchSample } from './demo';

type PlaygroundArgs = { state: SearchPopoverState; query: string };

const meta = {
  title: 'Gateway/Patterns/Top navigation/Search popover',
  parameters: { spec: { source: 'specs/gateway/search-popover.pdf', version: '2026-12-09' } },
} satisfies Meta;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Search popover page: in context, anatomy, states, content rules, behaviour and accessibility. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <SearchPopoverGuidelines />,
};

/** The panel in each of its states. The results follow the query. */
export const Playground: Story = {
  args: { state: 'results', query: 'dyna' },
  argTypes: {
    state: { control: 'select', options: ['recent', 'results', 'loading', 'empty'] satisfies SearchPopoverState[] },
    query: { control: 'text' },
  },
  render: ({ state, query }) => {
    const results = searchSample(query);
    return <SearchPopover state={state} query={query} recent={sampleRecent} suggestions={sampleTry} results={results} activeId={results[0]?.id} didYouMean="dynamic" />;
  },
};
