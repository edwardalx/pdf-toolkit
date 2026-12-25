export function audioOutputName(title: string, original?: string): string {
  const stem = title.trim().replace(/\.mp3$/i, '').trim() || original?.replace(/\.[^.]+$/, '') || '';
  return stem ? `${stem}.mp3` : '';
}
