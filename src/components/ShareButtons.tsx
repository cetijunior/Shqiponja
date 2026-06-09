'use client';

import { useState } from 'react';
import { Send, Link, Twitter } from 'lucide-react';

interface Props { url: string; text?: string; }

export default function ShareButtons({ url, text = '' }: Props) {
  const [copied, setCopied] = useState(false);

  const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-ink-dim">Ndaj:</span>
      <a href={tgUrl} target="_blank" rel="noreferrer" className="w-7 h-7 rounded flex items-center justify-center bg-[#229ED9] text-white hover:opacity-85 transition-opacity" title="Telegram">
        <Send size={13} />
      </a>
      <a href={twUrl} target="_blank" rel="noreferrer" className="w-7 h-7 rounded flex items-center justify-center bg-black text-white hover:opacity-85 transition-opacity" title="Twitter/X">
        <Twitter size={13} />
      </a>
      <button onClick={copyLink} className="w-7 h-7 rounded flex items-center justify-center bg-parchment-alt border border-border text-ink-muted hover:bg-white transition-colors" title="Kopjo lidhjen">
        {copied ? <span className="text-[9px] font-bold text-green">✓</span> : <Link size={13} />}
      </button>
    </div>
  );
}
