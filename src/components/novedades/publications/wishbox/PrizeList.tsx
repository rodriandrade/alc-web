
type PrizeListProps = {
  title: string;
  products: string[];
};

export function PrizeList({
  title,
  products,
}: PrizeListProps) {
  return (
    <section className="bg-[#F2F1EF] px-4 py-6 xl:p-8">
      <h2 className="t-eyebrow mb-4 text-negro">
        {title}
      </h2>

      <ul className="flex list-none flex-col p-0">
        {products.map((product) => (
          <li
            key={product}
            className="border-b border-linea py-2 text-base leading-6 text-[#2B2B2B] last:border-b-0 xl:py-3 xl:text-lg xl:leading-7"
          >
            {product}
          </li>
        ))}
      </ul>
    </section>
  );
}
