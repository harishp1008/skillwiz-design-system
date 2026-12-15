import { SpecForCode } from '../../../components/shared/docs/SpecForCode';

export function ChatBoxSpec() {
  return (
    <SpecForCode
      sourceLabel="Chat box source"
      sourcePath="gateway/patterns/ChatBox"
      code={`import { ChatBox, PromptEditor } from '@/patterns';

<ChatBox size="s" placeholder="Ask about your matches…" onSend={send} />
<ChatBox size="m" context="Phase 1 · Milestone 5" onRemoveContext={clear} onSend={send} />
<ChatBox size="l" limit={2000} status={sending ? 'sending' : 'idle'} onStop={stop} onSend={send} />
<ChatBox status="error" onRetry={retry} defaultValue={draft} />
<PromptEditor title="Ready-made goal prompt" value={text} aiValue={aiText} onChange={setText} onSetUp={setUp} />`}
      props={[
  {
    "prop": "size",
    "type": "'s' | 'm' | 'l'",
    "notes": "S: one line, send inline. M: two lines and a toolbar. L: five lines and a toolbar. Default m."
  },
  {
    "prop": "value, defaultValue, onChange",
    "type": "string, string, (value) => void",
    "notes": "The text. Controlled or uncontrolled."
  },
  {
    "prop": "onSend, onStop",
    "type": "(value) => void, () => void",
    "notes": "Enter or the send button sends. While Genie replies, send becomes Stop."
  },
  {
    "prop": "placeholder",
    "type": "string",
    "notes": "Names what Genie can help with here. Never “Type here…”. Default “Ask Genie…”."
  },
  {
    "prop": "label",
    "type": "string",
    "notes": "Accessible name of the box. Default “Message Genie”; the context chip is added to it."
  },
  {
    "prop": "context, onRemoveContext",
    "type": "string, () => void",
    "notes": "What Genie can see, as a removable chip above the text. M and L only."
  },
  {
    "prop": "hint",
    "type": "string",
    "notes": "Keyboard hint on the left of the toolbar. M and L only."
  },
  {
    "prop": "limit",
    "type": "number",
    "notes": "Character limit. A counter shows past 80% of it, and send is off over it."
  },
  {
    "prop": "status",
    "type": "'idle' | 'sending' | 'error' | 'unavailable'",
    "notes": "Sending shows the replying line and Stop. Error keeps the text. Unavailable says why, and only when Genie is unavailable."
  },
  {
    "prop": "errorMessage, onRetry",
    "type": "string, () => void",
    "notes": "What went wrong, under the box, with Try again."
  },
  {
    "prop": "unavailableMessage, replyingLabel",
    "type": "string",
    "notes": "Text for the unavailable and sending states."
  },
  {
    "prop": "PromptEditor value, aiValue",
    "type": "string",
    "notes": "The text as handed on, and the text Genie wrote. When they differ it reads “Edited by you” with a way back."
  },
  {
    "prop": "PromptEditor loading, failed",
    "type": "boolean",
    "notes": "First open before the draft is ready; the draft failed (Write my own replaces Set up goal)."
  },
  {
    "prop": "PromptEditor title",
    "type": "string",
    "notes": "Optional header: a title, a note and Edit prompt."
  },
  {
    "prop": "PromptEditor editing, defaultEditing, onEditingChange",
    "type": "boolean, boolean, (editing) => void",
    "notes": "Read by default; becomes a box on Edit."
  },
  {
    "prop": "PromptEditor onSetUp, onDone, onReset, onTryAgain, onWriteOwn",
    "type": "() => void",
    "notes": "Actions. Set up goal is off until there is text."
  },
  {
    "prop": "PromptEditor note",
    "type": "string",
    "notes": "What Set up goal does next. Default “Opens Goals › New goal”."
  }
]}
    />
  );
}
