/**
 * A labelled tech stack shown as chips. `stack` is a comma-separated list;
 * entries wrapped in `*…*` are the core of the stack and get an ink outline.
 */
export function StackField({ label, stack }: { label: string; stack: string }) {
  const items = stack.split(/,\s*/).map((raw) => ({
    name: raw.replaceAll("*", ""),
    core: raw.startsWith("*"),
  }));
  return (
    <div className="flex flex-col gap-2">
      <h2 className="font-mono text-[12px] tracking-[0.5px] text-muted">{label}</h2>
      <ul className="flex flex-wrap gap-1.5">
        {items.map(({ name, core }) => (
          <li
            key={name}
            className={`border px-2.5 py-1 font-mono text-[12px] ${
              core ? "border-ink text-ink" : "border-thumb-line text-soft"
            }`}
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
