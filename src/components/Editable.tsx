type EditableProps = {
  value: string;
  className?: string;
};

export function Editable({ value, className }: EditableProps) {
  const isPlaceholder = value.startsWith("[EDIT:");

  return (
    <span
      className={`${className ?? ""}${isPlaceholder ? " editable" : ""}`.trim()}
    >
      {value}
      {isPlaceholder && import.meta.env.DEV ? (
        <span className="editable__tag" aria-hidden="true">
          edit
        </span>
      ) : null}
    </span>
  );
}
