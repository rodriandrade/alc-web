type ToastProps = { mensaje: string };

export function Toast({ mensaje }: ToastProps) {
  return (
    <div role="status" className={`pnl-aviso ${mensaje ? "pnl-aviso-visible" : ""}`.trim()}>
      {mensaje}
    </div>
  );
}
