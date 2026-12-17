// Heading whose words rise one by one. Words stay readable text for assistive tech.
export default function Split({ as: Tag = "h2", children, className = "", ...rest }) {
  const words = String(children).split(" ");
  return (
    <Tag className={`split ${className}`} data-split {...rest}>
      {words.map((w, i) => (
        <span key={i}><span className="w"><span className="wi">{w}</span></span>{i < words.length - 1 ? " " : ""}</span>
      ))}
    </Tag>
  );
}
