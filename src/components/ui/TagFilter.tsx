import { cn } from "../../lib/utils";

type TagFilterProps = {
    tags: string[];
    selected: string[];
    onToggle: (tag: string) => void;
    onClear: () => void;
};

export default function TagFilter({ tags, selected, onToggle, onClear }: TagFilterProps) {
    if (tags.length === 0) return null;

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <p className="label shrink-0 pt-1.5 sm:w-24">
                Filter
                {selected.length > 0 && (
                    <button type="button" onClick={onClear} className="ml-3 text-signal hover:underline">
                        Clear
                    </button>
                )}
            </p>
            <div className="flex flex-wrap gap-1.5">
                {tags.map((tag) => {
                    const isOn = selected.includes(tag);
                    return (
                        <button
                            key={tag}
                            type="button"
                            aria-pressed={isOn}
                            onClick={() => onToggle(tag)}
                            className={cn(
                                "border px-2.5 py-1 font-mono text-xs transition-colors",
                                isOn
                                    ? "border-signal bg-signal text-canvas"
                                    : "border-line text-dim hover:border-dim hover:text-fg"
                            )}
                        >
                            {tag}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
