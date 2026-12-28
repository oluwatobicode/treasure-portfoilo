import type { Tool } from "@/data/tools";

interface Props {
  tools: Tool[];
  large?: boolean;
}

// Logos with their names, two or three per row
export function ToolList({ tools, large = false }: Props) {
  return (
    <ul className={`grid grid-cols-2 sm:grid-cols-3 ${large ? "gap-y-5.5" : "gap-y-4.5"}`}>
      {tools.map((tool) => (
        <li
          key={tool.name}
          className={`flex items-center gap-3 ${large ? "text-base font-medium sm:text-lg" : "text-base"}`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`shrink-0 ${large ? "size-5 sm:size-6" : "size-5"}`}
            fill={tool.color ?? "currentColor"}
            aria-hidden
          >
            <path d={tool.path} />
          </svg>
          {tool.name}
        </li>
      ))}
    </ul>
  );
}
