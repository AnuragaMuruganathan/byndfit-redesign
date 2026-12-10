type Props = {
  lines: React.ReactNode[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

/** Heading whose lines rise out of their own clip box (animated in Motion.tsx). */
export default function SplitHeading({ lines, as: Tag = "h2", className = "display h2", id }: Props) {
  return (
    <Tag className={className} data-split id={id}>
      {lines.map((line, i) => (
        <span className="split-line" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
