import type { HighlightedText } from "../../types/content";

/** Renderiza texto con la palabra clave en dorado + serif itálica. */
const Highlighted = ({ before, highlight, after }: HighlightedText) => (
  <>
    {before && `${before} `}
    <em className="font-serif text-accent italic">{highlight}</em>
    {after && ` ${after}`}
  </>
);

export default Highlighted;
