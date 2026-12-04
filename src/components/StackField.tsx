/**
 * A labelled tech stack shown as chips. `stack` is a comma-separated list;
 * entries wrapped in `*…*` are the core of the stack and get a filled chip.
 */
export function StackField({ label, stack }: { label: string; stack: string }) {
  const items = stack.split(/,\s*/).map((raw) => ({
    name: raw.replaceAll("*", ""),
    core: raw.startsWith("*"),
  }));
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-muted">{label}</h2>
      <ul className="flex flex-wrap gap-1.5">
        {items.map(({ name, core }) => (
          <li
            key={name}
            className={`border px-2 py-[3px] text-[11px] tracking-[0.5px] ${
              core ? "border-ink bg-ink text-paper" : "border-line text-ink"
            }`}
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
