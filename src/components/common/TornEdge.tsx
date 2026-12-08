interface TornEdgeProps {
  className?: string;
}

/** Elemen dekoratif berbentuk tepi kertas sobek. */
export function TornEdge({ className = "" }: TornEdgeProps) {
  return <span aria-hidden="true" className={`torn-edge ${className}`.trim()} />;
}
