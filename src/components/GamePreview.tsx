type Props = {
  title: string;
  href: string;
  width?: number;
  height?: number;
};

/** Link to a game; hovering shows a live iframe preview. */
export default function GamePreview({ title, href, width = 500, height = 500 }: Props) {
  return (
    <div className="group">
      <a href={href}>{title}</a>
      <iframe
        src={href}
        title={title}
        width={width}
        height={height}
        loading="lazy"
        className="hidden group-hover:block"
      />
    </div>
  );
}
