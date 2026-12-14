
type ArticleQuoteProps = {
  quote: string;
};

export function ArticleQuote({ quote }: ArticleQuoteProps) {
  return (
    <blockquote className="my-4 border-l-4 border-rosa pl-8">
      <p className="m-0 text-[28px] leading-[40px] font-light tracking-[-0.02em]">
        {quote}
      </p>
    </blockquote>
  );
}
