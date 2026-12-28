import { SpecForCode } from '../../shared/docs/SpecForCode';

export function FileDropZoneSpec() {
  return (
    <SpecForCode
      sourceLabel="File drop zone source"
      sourcePath="gateway/components/FileDropZone"
      code={`import { FileDropZone, FileRow } from '@/components';

<FileDropZone
  accept=".xls,.xlsx,.docx,.zip,.gz"
  maxSize={20 * 1024 * 1024}
  helper="xls, xlsx, docx, zip or gzip · up to 20 MB"
  templates={[{ label: 'Excel', href: '/templates/questions.xlsx' }, { label: 'Word', href: '/templates/questions.docx' }]}
  onFiles={(files, rejected) => addFiles(files, rejected)}
/>
<FileDropZone size="sm" title="Add an audio clip, or browse" accept=".mp3,.wav,.m4a" maxSize={10 * 1024 * 1024} helper="mp3, wav or m4a · up to 10 MB" onFiles={addClip} />
<FileRow name="number-series-set-3.xlsx" status="uploading" progress={64} onCancel={cancel} />
<FileRow name="number-series-set-3.xlsx" status="error" error="Upload failed · check your connection" onRetry={retry} onRemove={remove} />`}
      props={[
  {
    "prop": "size",
    "type": "'sm' | 'lg'",
    "notes": "L is the main action of a dialog or page: centred, icon above, min 168 tall. S is one field in a form: icon left, 64 tall. Default lg."
  },
  {
    "prop": "accept",
    "type": "string",
    "notes": "The `accept` attribute for the hidden input: “.xls,.xlsx,.docx”. The system picker filters to it. Type is still checked after picking."
  },
  {
    "prop": "maxSize",
    "type": "number",
    "notes": "Largest file in bytes. A bigger file comes back from onFiles as a rejection with reason “size”; show it as a Too large file row."
  },
  {
    "prop": "multiple",
    "type": "boolean",
    "notes": "Default false: question uploads take one file (zip for many). A zone that takes several lists one file row each under it, 8 apart."
  },
  {
    "prop": "title",
    "type": "string",
    "notes": "What the zone says. A closing word “browse” becomes the purple 500 link. On touch screens it reads “Choose a file”."
  },
  {
    "prop": "helper",
    "type": "string",
    "notes": "Formats and maximum size in the words people use (“up to 20 MB”). When disabled, say why."
  },
  {
    "prop": "templates",
    "type": "{ label: string; href: string }[]",
    "notes": "Optional template links. Only where a file must follow a format. Large zone only."
  },
  {
    "prop": "disabled",
    "type": "boolean",
    "notes": "Slate 200 border, slate 400 text. Say why in the helper."
  },
  {
    "prop": "onFiles",
    "type": "(files: File[], rejected: { file: File; reason: 'type' | 'size' }[]) => void",
    "notes": "Called after the type and size check. A wrong type does nothing."
  },
  {
    "prop": "FileRow · name",
    "type": "string",
    "notes": "File name. The type badge comes from its extension."
  },
  {
    "prop": "FileRow · status",
    "type": "'ready' | 'uploading' | 'done' | 'error'",
    "notes": "Ready shows Replace and remove. Uploading shows the bar and Cancel. Done shows a green check and remove. Error shows a red border, icon and reason."
  },
  {
    "prop": "FileRow · progress",
    "type": "number",
    "notes": "0 to 100, while uploading. Progress is announced at 25% steps."
  },
  {
    "prop": "FileRow · error",
    "type": "string",
    "notes": "The reason. Name the limit when it is the limit."
  },
  {
    "prop": "FileRow · size",
    "type": "string",
    "notes": "“48 KB”, or with the audio length: “1.2 MB · 0:42”. Add hideStatus on audio to drop “ready to upload”."
  },
  {
    "prop": "FileRow · onReplace, onRemove, onCancel, onRetry",
    "type": "() => void",
    "notes": "Try again keeps the file. onRemove is called once the row has faded out (140ms), or at once with reduced motion. An error row with no onRetry offers Replace instead."
  }
]}
    />
  );
}
