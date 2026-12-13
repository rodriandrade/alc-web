
type Promo = {
    bank: string;
    percentage: string;
    description: string;
    installments: string;
    days: string;
    example?: boolean;
  };
  
  type PromoCardProps = {
    promo: Promo;
    onClick?: () => void;
  };
  
  export function PromoCard({ promo, onClick }: PromoCardProps) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="promo-mini"
      >
        <span className="flex items-center justify-between gap-3">
          <span className="promo-mini-banco">
            {promo.bank}
          </span>
  
          {promo.example && (
            <span className="t-eyebrow">
              Ejemplo
            </span>
          )}
        </span>
  
        <span className="promo-mini-pct">
          {promo.percentage}
        </span>
  
        <span className="t-texto">
          {promo.description}
        </span>
  
        <span className="t-meta">
          {promo.installments}
        </span>
  
        <span className="promo-mini-dias flex items-center justify-between gap-4">
          <span>{promo.days}</span>
          <span>Ver detalle</span>
        </span>
      </button>
    );
  }
  
  export type { Promo };
  