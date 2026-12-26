
import { LoginForm } from "@/components/panel/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F2F1EF] px-4 py-12 font-sans text-black">
      <section className="flex w-full max-w-[480px] flex-col gap-10 px-6 pt-14 pb-12 bg-[#ffffff] md:px-12">
        {/* Marca */}
        <div className="flex items-center gap-2">
          <span className="text-[28px] leading-none font-light tracking-[-0.03em]">
            Alcorta
          </span>

          <span className="bg-[#F7B2D4] py-1 pr-[10px] pl-[14px] text-xs font-medium tracking-[0.14em] uppercase [clip-path:polygon(6px_0,100%_0,100%_100%,0_100%)]">
            Panel
          </span>
        </div>

        {/* Introducción */}
        <div className="flex flex-col gap-2">
          <h1 className="text-[32px] leading-10 font-light tracking-[-0.03em]">
            Ingresá al panel de contenidos
          </h1>

          <p className="text-base leading-6 text-[#6B6B6B]">
            Desde acá se cargan las noticias, los locales y las imágenes de
            la web.
          </p>
        </div>

        {/* Formulario */}
        <LoginForm />

        {/* Información */}
        <p className="m-0 border-t border-[#E6E6E6] pt-6 text-[13px] leading-5 text-[#6B6B6B]">
          Las cuentas las crea la administradora del panel. Si no tenés
          usuario, pedíselo a ella.
        </p>
      </section>
    </main>
  );
}
