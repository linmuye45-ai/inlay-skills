import PlaygroundClient from './PlaygroundClient';
export const dynamic = 'force-dynamic';

export default function PlaygroundPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-8">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">MCP Playground</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Talk to AgentRank like an agent would.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">A live JSON-RPC 2.0 console wired to our MCP server. Try every tool, inspect every payload, copy the curl.</p>
      </div>
      <PlaygroundClient />
    </div>
  );
}
