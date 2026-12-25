import { File, FileAudio, FileText, FileType2 } from 'lucide-react';

export type Tool = 'merge' | 'pdf-to-word' | 'word-to-pdf' | 'video-to-mp3';

const tools = [
  { id: 'merge', label: 'Merge PDFs', icon: File },
  { id: 'pdf-to-word', label: 'PDF to Word', icon: FileType2 },
  { id: 'word-to-pdf', label: 'Word to PDF', icon: FileText },
  { id: 'video-to-mp3', label: 'Video to MP3', icon: FileAudio },
] as const;

export function ToolSelector({ value, onChange, disabled }: { value: Tool; onChange: (tool: Tool) => void; disabled: boolean }) {
  return <nav aria-label="Document tools" className="mb-4 flex flex-wrap gap-2">
    {tools.map(({ id, label, icon: Icon }) => <button key={id} type="button" disabled={disabled} aria-pressed={value === id} onClick={() => onChange(id)}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors disabled:opacity-50 ${value === id ? 'border-[#344fbd] bg-[#344fbd] text-white' : 'border-[#dfe3eb] bg-white text-[#4857a0] hover:bg-[#f1f3ff]'}`}>
      <Icon size={16} />{label}
    </button>)}
  </nav>;
}
