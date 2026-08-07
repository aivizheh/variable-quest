import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Code2, Sparkles } from 'lucide-react';
import { sounds } from '../utils/audio';

interface CodeEditorProps {
  initialCode: string;
  onRunCode: (code: string) => void;
  isLoading?: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  initialCode,
  onRunCode,
  isLoading
}) => {
  const [code, setCode] = useState(initialCode);

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const insertSnippet = (snippet: string) => {
    sounds.playClick();
    setCode(prev => prev + snippet);
  };

  const handleRun = () => {
    sounds.playClick();
    onRunCode(code);
  };

  const handleReset = () => {
    sounds.playClick();
    setCode(initialCode);
  };

  const lines = code.split('\n');

  return (
    <div className="bg-[#160d28] border border-[#3a1d5d] rounded-2xl overflow-hidden shadow-2xl flex flex-col">
      {/* Editor Header Bar */}
      <div className="bg-[#0a0510] px-4 py-2.5 border-b border-[#3a1d5d] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#ff006e]/80" />
            <span className="w-3 h-3 rounded-full bg-[#ffbe0b]/80" />
            <span className="w-3 h-3 rounded-full bg-[#06d6a0]/80" />
          </div>
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#a29bfe] bg-[#1a102e] px-2.5 py-1 rounded border border-[#3a1d5d] mr-2">
            <Code2 className="w-3.5 h-3.5 text-[#3a86ff]" />
            <span>script.py</span>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1 text-xs text-[#a29bfe] hover:text-white transition-colors bg-[#1a102e] px-2 py-1 rounded border border-[#3a1d5d]"
          title="بازنشانی کد اولیه"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>کد اولیه</span>
        </button>
      </div>

      {/* Code Input Area with Line Numbers */}
      <div className="relative flex bg-[#0a0510] p-3 min-h-[160px] font-mono text-sm code-editor">
        {/* Line numbers */}
        <div className="select-none text-[#3a1d5d] text-right pl-1 pr-3 border-r border-[#3a1d5d] font-mono text-xs leading-6">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full bg-transparent text-[#e0e1dd] placeholder-[#7b2cbf] focus:outline-none resize-none pl-3 font-mono text-sm leading-6 code-editor min-h-[160px]"
          placeholder="# کد پایتون خود را اینجا بنویسید..."
        />
      </div>

      {/* Quick Insert Snippet Toolbar (Mobile Friendly) */}
      <div className="bg-[#0a0510]/80 px-3 py-2 border-t border-[#3a1d5d] flex items-center gap-1.5 overflow-x-auto text-xs font-mono text-[#a29bfe]">
        <span className="text-slate-400 text-[11px] font-sans pl-1 whitespace-nowrap">درج سریع:</span>
        <button 
          onClick={() => insertSnippet(' = ')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#3a86ff] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          =
        </button>
        <button 
          onClick={() => insertSnippet('""')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#ffbe0b] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          " "
        </button>
        <button 
          onClick={() => insertSnippet('True')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#06d6a0] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          True
        </button>
        <button 
          onClick={() => insertSnippet('False')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#ff006e] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          False
        </button>
        <button 
          onClick={() => insertSnippet(' + ')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#9d4edd] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          +
        </button>
        <button 
          onClick={() => insertSnippet('print()')}
          className="bg-[#1a102e] hover:bg-[#3a1d5d] text-[#3a86ff] px-2.5 py-1 rounded border border-[#3a1d5d] transition-colors"
        >
          print()
        </button>
      </div>

      {/* Editor Action Footer */}
      <div className="bg-[#160d28] p-3 border-t border-[#3a1d5d] flex items-center justify-between gap-3">
        <div className="text-xs text-[#a29bfe] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#9d4edd]" />
          <span className="hidden sm:inline">پایتون آماده اجرا است</span>
        </div>

        <button
          onClick={handleRun}
          disabled={isLoading}
          className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-gradient-to-r from-[#9d4edd] to-[#3a86ff] hover:from-[#7b2cbf] hover:to-[#2563eb] text-white font-bold px-6 py-2.5 rounded-xl shadow-[0_0_20px_rgba(157,78,221,0.4)] transition-all active:scale-95 disabled:opacity-50"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>اجرای کد (RUN CODE)</span>
        </button>
      </div>
    </div>
  );
};
