import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { generateBatch, formats } from './lib/uuid';
import type { UUIDFormat } from './lib/uuid';

function App() {
  const [format, setFormat] = useState<UUIDFormat>('uuid4');
  const [count, setCount] = useState(10);
  const [results, setResults] = useState<string[]>(() => generateBatch('uuid4', 10));
  const [copied, setCopied] = useState<string | null>(null);

  const handleGenerate = useCallback(() => {
    setResults(generateBatch(format, count));
    setCopied(null);
  }, [format, count]);

  const handleCopyOne = useCallback(async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopied(id);
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  }, []);

  const handleCopyAll = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(results.join('\n'));
      setCopied('all');
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  }, [results]);

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">UUID 生成器</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">批量生成 UUID、Nano ID、ULID</p>
        </div>

        {/* Controls */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">格式:</span>
              <div className="flex rounded-lg overflow-hidden border border-dark-200 dark:border-dark-700">
                {formats.map(f => (
                  <button key={f.id} onClick={() => setFormat(f.id)}
                    className={`px-3 py-2 text-xs transition-all ${format === f.id ? 'bg-primary-500 text-white' : 'bg-dark-50 dark:bg-dark-900 text-dark-600 dark:text-dark-300'}`}>
                    {f.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-dark-500">数量:</span>
              <select value={count} onChange={(e) => setCount(parseInt(e.target.value))}
                className="px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-xs text-dark-800 dark:text-dark-200 outline-none">
                {[1, 5, 10, 20, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div className="flex-1" />
            <button onClick={handleGenerate} className="px-4 py-2 text-sm rounded-lg bg-primary-500 hover:bg-primary-600 text-white transition-colors">生成</button>
            <button onClick={handleCopyAll}
              className={`px-4 py-2 text-sm rounded-lg transition-all ${copied === 'all' ? 'bg-green-500 text-white' : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300'}`}>
              {copied === 'all' ? '✓ 已复制' : '复制全部'}
            </button>
          </div>
        </div>

        {/* Example */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <p className="text-xs text-dark-400">示例: {formats.find(f => f.id === format)?.example}</p>
        </div>

        {/* Results */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300">生成结果</h3>
            <span className="text-xs text-dark-400">{results.length} 个</span>
          </div>
          <div className="space-y-2 max-h-[400px] overflow-y-auto">
            {results.map((id, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-dark-50 dark:bg-dark-900">
                <span className="w-8 text-xs text-dark-400 text-right">{i + 1}</span>
                <code className="flex-1 font-mono text-sm text-dark-800 dark:text-dark-200 break-all">{id}</code>
                <button onClick={() => handleCopyOne(id)}
                  className={`px-2 py-1 text-xs rounded transition-all ${copied === id ? 'bg-green-500 text-white' : 'text-dark-400 hover:text-primary-500'}`}>
                  {copied === id ? '✓' : '复制'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            UuidGen — UUID 生成器 · 使用 crypto.randomUUID ·{' '}
            <a href="https://github.com/watermelontip/uuid-gen" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;