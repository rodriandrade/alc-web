type EmptyStateProps = { titulo: string; detalle: string };

export function EmptyState({ titulo, detalle }: EmptyStateProps) {
  return (
    <div className="pnl-vacio">
      <h2 className="pnl-h2">{titulo}</h2>
      <p className="pnl-gris">{detalle}</p>
    </div>
  );
}
