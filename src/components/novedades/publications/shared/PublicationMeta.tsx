
import { ShareActions } from "./ShareActions";

type PublicationMetaProps = {
  date: string;
  readingTime: string;
};

export function PublicationMeta({
  date,
  readingTime,
}: PublicationMetaProps) {
  return (
    <div className="contenedor">
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-linea py-4">
        <div className="flex flex-wrap items-center gap-4">
          <span className="t-meta">{date}</span>
          <span className="t-meta">{readingTime}</span>
        </div>

        <ShareActions />
      </div>
    </div>
  );
}
