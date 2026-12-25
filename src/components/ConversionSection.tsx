import { useRef } from 'react';
import { ArrowRight, FileAudio, FileText, FileType2, Plus, X } from 'lucide-react';
import { formatSize } from '../utils/files';
import type { Tool } from './ToolSelector';
import { OutputNameField } from './OutputNameField';

type ConversionTool = Exclude<Tool, 'merge'>;
type Metadata = { title: string; artist: string; album: string };
type Props = {
  tool: ConversionTool; mode: string; busy: boolean; file?: File; metadata: Metadata;
  outputName: string; onOutputName: (name: string) => void;
  onModeChange: (mode: string) => void; onFile: (file?: File) => void;
  onMetadata: (metadata: Metadata) => void; onConvert: () => void;
};

const details = {
  'pdf-to-word': { title: 'PDF to Word', description: 'Convert a PDF to a Word document.', accept: '.pdf,application/pdf', label: 'Choose a PDF', icon: FileType2 },
  'word-to-pdf': { title: 'Word to PDF', description: 'Convert a DOCX document to PDF.', accept: '.docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document', label: 'Choose a Word file', icon: FileText },
  'video-to-mp3': { title: 'Video to MP3', description: 'Extract audio from a video or audio file.', accept: '.mp4,.m4a,.m4v,.mov,.mp3', label: 'Choose video or audio', icon: FileAudio },
};
const field = 'h-9 w-full rounded-lg border border-[#e1e4eb] bg-[#fbfcfe] px-3 text-xs text-[#485367]';

export function ConversionSection({ tool, mode, busy, file, metadata, outputName, onOutputName, onModeChange, onFile, onMetadata, onConvert }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const { title, description, accept, label, icon: Icon } = details[tool];
  return <section className="rounded-[14px] border border-[#e8eaf0] bg-white p-[23px] shadow-[0_3px_12px_#28375e08] max-[650px]:p-[17px]">
    <div className="flex items-center gap-3"><span className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#eaf2ff] text-[#3970b9]"><Icon size={19} /></span><div><h2 className="m-0 font-[Manrope,sans-serif] text-base font-bold text-[#273145]">{title}</h2><p className="mt-1 mb-0 text-xs text-[#8a91a0]">{description}</p></div></div>
    {tool === 'pdf-to-word' && <div className="mt-5"><label htmlFor="mode" className="mb-1 block text-xs font-semibold text-[#687386]">Conversion style</label><select id="mode" className={field} value={mode} onChange={(event) => onModeChange(event.target.value)} disabled={busy}><option value="editable">Editable text</option><option value="exact">Preserve appearance</option><option value="hybrid">Appearance + text</option></select></div>}
    {tool === 'video-to-mp3' && <div className="mt-5"><div className="grid gap-3 sm:grid-cols-3">{(['title', 'artist', 'album'] as const).map((key) => <label key={key} className="text-xs font-semibold capitalize text-[#687386]">{key}<input className={`${field} mt-1`} maxLength={200} value={metadata[key]} onChange={(event) => onMetadata({ ...metadata, [key]: event.target.value })} disabled={busy} /></label>)}</div><p className="mt-2 mb-0 text-xs text-[#8a91a0]">Title also fills the output filename until you edit it. Artist and album are embedded as MP3 tags.</p></div>}
    <input ref={input} type="file" accept={accept} hidden onChange={(event) => { const selected = event.target.files?.[0]; if (selected) onFile(selected); event.target.value = ''; }} />
    <div className="mt-5 flex flex-wrap items-center gap-3"><button type="button" disabled={busy} onClick={() => input.current?.click()} className="inline-flex items-center gap-2 rounded-lg border border-[#dfe3eb] px-3 py-2 text-xs font-semibold text-[#4857a0] hover:bg-[#f7f8ff]"><Plus size={16} />{file ? 'Change file' : label}</button>
      {file && <div className="flex min-w-0 items-center gap-2 rounded-lg bg-[#f5f6ff] px-3 py-2 text-xs text-[#39445a]"><span className="break-all">{file.name} · {formatSize(file.size)}</span><button type="button" aria-label="Remove selected file" disabled={busy} onClick={() => onFile(undefined)}><X size={15} /></button></div>}
    </div>
    <OutputNameField value={outputName} onChange={onOutputName} disabled={busy} placeholder={`${file?.name.replace(/\.[^.]+$/, '') || 'document'}.${tool === 'pdf-to-word' ? 'docx' : tool === 'word-to-pdf' ? 'pdf' : 'mp3'}`} />
    <div className="mt-5 flex justify-end"><button type="button" disabled={!file || busy} onClick={onConvert} className="inline-flex items-center gap-2 rounded-lg bg-[#344fbd] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2943a9] disabled:cursor-not-allowed disabled:opacity-45">Convert {title}<ArrowRight size={16} /></button></div>
  </section>;
}
