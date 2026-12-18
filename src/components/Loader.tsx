import { DemolitionSpinner } from "react-demolition-spinner";

type Props = {
  label?: string;
  /** Max width in px; shrinks to 70% of the viewport on small screens. */
  size?: number;
  minHeight?: number | string;
  className?: string;
};

function Loader({
  label = "Loading",
  size = 200,
  minHeight,
  className = "",
}: Props) {
  return (
    <div className={`app-loader ${className}`} style={{ minHeight }}>
      <DemolitionSpinner size={`min(${size}px, 70vw)`} label={label} />
    </div>
  );
}

export default Loader;
