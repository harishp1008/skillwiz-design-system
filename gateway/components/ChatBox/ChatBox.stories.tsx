import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ChatBox, PromptEditor } from './ChatBox';
import { ChatBoxGuidelines } from './docs/ChatBoxGuidelines';

type PlaygroundArgs = {
  variant: 'chat box' | 'prompt editor';
  size: 's' | 'm' | 'l';
  state: 'empty' | 'focused' | 'typing' | 'sending' | 'error' | 'over limit' | 'unavailable';
  contextChip: boolean;
  editorState: 'writing' | 'ready' | 'editing' | 'edited by you' | 'empty' | 'couldn’t write';
  placeholder: string;
  limit: number;
};

const meta = {
  title: 'Gateway/Components/Chat box',
  parameters: { spec: { source: 'specs/gateway/chat-box.pdf', version: '2026-12-14' } },
  component: ChatBox,
} satisfies Meta<typeof ChatBox>;
export default meta;
type Story = StoryObj<PlaygroundArgs>;

/** The full Chat box page: anatomy, variants, sizes, composer and prompt editor states, patterns, usage, placement, accessibility and foundations. */
export const Guidelines: Story = {
  tags: ['guidelines'], // hides the addon panel (see .storybook/manager.ts)
  parameters: { layout: 'fullscreen' },
  render: () => <ChatBoxGuidelines />,
};

const QA = 'You are a learning coach setting up a QA / SDET goal for a computer science student. Build a goal that closes 4 gaps: test design, test automation with Selenium, aptitude and the QA interview round. Return 4 milestones in order, one per gap, each with a time estimate.';
const QA_PLUS = `${QA} Keep it to about 3 weeks in all, with weekends free.`;

function Live({ variant, size, state, contextChip, editorState, placeholder, limit }: PlaygroundArgs) {
  const [sent, setSent] = useState<string[]>([]);
  const [text, setText] = useState(QA_PLUS);
  if (variant === 'prompt editor') {
    return (
      <div style={{ width: 520 }}>
        <PromptEditor
          key={editorState}
          title="Ready-made goal prompt"
          loading={editorState === 'writing'}
          failed={editorState === 'couldn’t write'}
          value={editorState === 'empty' ? '' : editorState === 'ready' || editorState === 'writing' ? QA : text}
          aiValue={QA}
          onChange={setText}
          defaultEditing={editorState === 'editing'}
        />
      </div>
    );
  }
  const status = state === 'sending' || state === 'error' || state === 'unavailable' ? state : 'idle';
  const typed = state === 'typing' || state === 'error' || state === 'over limit';
  return (
    <div style={{ width: size === 's' ? 360 : size === 'm' ? 420 : 560 }}>
      <ChatBox
        key={`${size}-${state}-${contextChip}`}
        size={size}
        placeholder={placeholder}
        context={contextChip ? 'Phase 1 · Milestone 5' : undefined}
        onRemoveContext={() => {}}
        defaultValue={typed ? 'Explain two pointers with an example' : ''}
        forceState={state === 'focused' ? 'focus' : undefined}
        status={status}
        limit={limit}
        forceCount={state === 'over limit' ? limit + 140 : undefined}
        onRetry={() => {}}
        onSend={(v) => setSent((s) => [...s, v])}
      />
      {sent.length ? <p style={{ marginTop: 12, font: '13px/18px system-ui', color: '#475569' }}>Sent: {sent[sent.length - 1]}</p> : null}
    </div>
  );
}

/** Every size and state. Type, then press Enter to send and Shift + Enter for a new line. */
export const Playground: Story = {
  args: { variant: 'chat box', size: 'm', state: 'empty', contextChip: true, editorState: 'ready', placeholder: 'Ask Genie…', limit: 2000 },
  argTypes: {
    variant: { control: 'inline-radio', options: ['chat box', 'prompt editor'] },
    size: { control: 'inline-radio', options: ['s', 'm', 'l'], description: 'Chat box only. S has no toolbar and no chip.' },
    state: { control: 'select', options: ['empty', 'focused', 'typing', 'sending', 'error', 'over limit', 'unavailable'], description: 'Chat box only.' },
    contextChip: { control: 'boolean', description: 'Chat box M and L.' },
    editorState: { control: 'select', options: ['writing', 'ready', 'editing', 'edited by you', 'empty', 'couldn’t write'], description: 'Prompt editor only.' },
    placeholder: { control: 'text', description: 'Names what Genie can help with here.' },
    limit: { control: 'number', description: 'Characters. A counter shows past 80%.' },
  },
  parameters: { layout: 'centered' },
  render: (args) => <Live {...args} />,
};
