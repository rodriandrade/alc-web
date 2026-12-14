type ArticleMediaProps = {
    type: "image" | "video";
    label: string;
  };
  
  export function ArticleMedia({ type, label }: ArticleMediaProps) {
    const isVideo = type === "video";
  
    return (
      <div
        className={`relative overflow-hidden bg-crudo-placeholder ${
          isVideo
            ? "aspect-[9/16] max-h-[560px]"
            : "aspect-[4/3]"
        }`}
        aria-label={isVideo ? label : undefined}
      >
        <span className="absolute bottom-4 left-4 text-xs text-tinta-secundaria">
          {label}
        </span>
      </div>
    );
  }