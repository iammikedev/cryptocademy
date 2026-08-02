/**
 * Foundation placeholder — do not build product UI here yet.
 * Application features will be implemented in subsequent agent sessions.
 */
export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Foundation Ready</h1>
      <p className="max-w-md text-center text-sm text-muted-foreground">
        AI-native engineering workspace is configured. Begin feature work via Cursor agents and
        skills — see <code className="font-mono text-xs">AGENTS.md</code> and{" "}
        <code className="font-mono text-xs">.cursor/</code>.
      </p>
    </main>
  );
}
