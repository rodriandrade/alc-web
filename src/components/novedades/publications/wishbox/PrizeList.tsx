
type PrizeListProps = {
    title: string;
    products: string[];
  };
  
  export function PrizeList({ title, products }: PrizeListProps) {
    return (
      <section className="bg-[#F2F1EF] px-4 py-6 xl:p-8">
        <h2 className="mb-4 text-2xl leading-8 font-light tracking-[-0.02em] text-negro xl:mb-6">
          {title}
        </h2>
  
        <ul className="flex flex-col">
          {products.map((product) => (
            <li
              key={product}
              className="py-2 text-base leading-6 text-[#2B2B2B] xl:py-3 xl:text-lg xl:leading-7"
            >
              {product}
            </li>
          ))}
        </ul>
      </section>
    );
  }
  