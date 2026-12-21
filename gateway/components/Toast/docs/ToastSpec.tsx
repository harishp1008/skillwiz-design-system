import { SpecForCode } from '../../shared/docs/SpecForCode';

export function ToastSpec() {
  return (
    <SpecForCode
      sourceLabel="Toast source"
      sourcePath="gateway/components/Toast"
      code={`import { Toast, ToastRegion } from '@/components';

// One polite live region named “Notifications” holds every toast (at most 3 show).
<ToastRegion>
  {toasts.map((t) => (
    <Toast key={t.id} tone="success" title="48 questions uploaded" detail="3 duplicates skipped" action={{ label: 'Review', onClick: review }} onDismiss={() => remove(t.id)} />
  ))}
</ToastRegion>

// Undo and the timer bar: only when the system changed something on its own.
<Toast title="Auto-tagged 48 questions" detail="From your upload" onUndo={undo} />

// PRS reward, after a check (student only).
<Toast reward="+4" title="Check passed · 5 of 6" detail="Readiness 20% → 24%" action={{ label: 'View details' }} />

// Errors stay until dismissed or fixed.
<Toast tone="error" title="Couldn’t save the draft" detail="You’re offline. We’ll retry when you’re back." action={{ label: 'Retry', onClick: retry }} />`}
      props={[
        { prop: 'tone', type: "'success' | 'info' | 'warning' | 'error'", notes: 'The icon shape carries the meaning. Errors use role="alert" and never time out. Default success.' },
        { prop: 'title', type: 'ReactNode', notes: 'What happened, in past tense.' },
        { prop: 'detail', type: 'ReactNode', notes: 'Optional second line for the count or the one thing to know.' },
        { prop: 'action', type: '{ label, onClick }', notes: 'One text button: View details, Review, Retry. Never two.' },
        { prop: 'onUndo', type: '() => void', notes: 'Adds Undo and the timer bar. Only for something the system changed on its own; the person’s own actions use a snackbar.' },
        { prop: 'reward', type: 'string', notes: 'PRS reward: the gain is the icon, for example “+4”. Student only.' },
        { prop: 'duration', type: 'number | null', notes: 'Milliseconds. Default 5s, 8s with an action or Undo, errors stay. null stays until dismissed. The clock pauses on hover, focus and a hidden tab.' },
        { prop: 'dismissible', type: 'boolean', notes: 'The dismiss button. Default true.' },
        { prop: 'onDismiss', type: '() => void', notes: 'Called after the 150ms exit, by timeout, dismiss or Esc.' },
        { prop: 'ToastRegion · position', type: "'fixed' | 'static'", notes: 'Fixed: bottom right, 24 from the page area edges, full width minus 16 under 768. Shows the newest 3, 8 apart. F6 or Alt/Option T focuses the newest toast.' },
        { prop: 'progress / forceState', type: 'documentation only', notes: 'Draw a share of the timer bar, or one moment of its life (entering, hover, action-focus, exiting), without a clock or input.' },
      ]}
    />
  );
}
