"use client";

import { Accordion } from "@/components/ui/Accordion";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { ListRow } from "@/components/ui/ListRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Tabs } from "@/components/ui/Tabs";
import { Tag } from "@/components/ui/Tag";
import { useState } from "react";

const tabsOptions = [
  { label: "Eventos", value: "eventos" },
  { label: "Prensa", value: "prensa" },
  { label: "Promociones y beneficios", value: "promociones" },
  { label: "Alcorta Kids", value: "kids" },
  { label: "Alcorta para Turistas", value: "turistas" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("eventos");
  return (
    <main className="min-h-screen p-10">
      <section className="space-y-8">
        <h2 className="text-xl font-semibold">Input</h2>

        <section className="space-y-4">
  <h2 className="text-xl font-semibold">Accordion</h2>

  <div className="max-w-2xl">
    <Accordion
      eyebrow="Promoción bancaria"
      title="Términos y condiciones"
    >
      <p className="t-legal">
        Promoción válida para compras realizadas en los locales
        adheridos. Consultar condiciones y vigencia.
      </p>
    </Accordion>
  </div>
</section>

        <div className="max-w-md space-y-6">
          <Input id="nombre" label="Nombre" placeholder="Ingresá tu nombre" />

          <Input
            id="email"
            label="Correo electrónico"
            type="email"
            placeholder="nombre@ejemplo.com"
            size="lg"
            helperText="Usaremos este correo para contactarte."
          />

          <Input
            id="email-error"
            label="Correo electrónico"
            type="email"
            defaultValue="correo-invalido"
            error="Ingresá una dirección de correo válida."
          />

          <Input
            id="telefono"
            label="Teléfono"
            placeholder="Teléfono"
            disabled
          />
        </div>
      </section>
      <section className="mx-auto max-w-5xl space-y-10">
        <h1 className="text-4xl font-semibold">Prueba de componentes</h1>

        <Icon name="search" />

        <Icon name="location" size={32} />

        <Icon name="arrow-right" size={20} />

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">ListRow</h2>

          <div className="max-w-md">
            <ListRow label="Dirección">
              Jerónimo Salguero 3172, Buenos Aires
            </ListRow>

            <ListRow label="Horarios">Lunes a domingos, de 10 a 22 h</ListRow>

            <ListRow label="Contacto">
              <a href="mailto:info@alcorta.com.ar">info@alcorta.com.ar</a>
            </ListRow>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">ArrowButton</h2>

          <div className="flex items-center gap-4">
            <ArrowButton
              direction="left"
              label="Anterior"
              onClick={() => console.log("Anterior")}
            />

            <ArrowButton
              direction="right"
              label="Siguiente"
              onClick={() => console.log("Siguiente")}
            />

            <ArrowButton direction="left" label="Deshabilitado" disabled />
          </div>
        </section>

        <div className="space-y-6">
          <h1 className="text-4xl font-semibold">Prueba de Tabs</h1>

          <Tabs
            label="Categorías de novedades"
            options={tabsOptions}
            value={activeTab}
            onChange={setActiveTab}
          />

          <p>
            Categoría seleccionada: <strong>{activeTab}</strong>
          </p>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-medium">Chips</h2>

          <div className="flex flex-wrap gap-2">
            <Chip>Todos</Chip>
            <Chip>Eventos</Chip>
            <Chip>Prensa</Chip>
            <Chip active>Promociones</Chip>
            <Chip disabled>Deshabilitado</Chip>
          </div>

          <div className="flex flex-wrap gap-2">
            <Chip mode="tab">Eventos</Chip>
            <Chip mode="tab" active>
              Prensa
            </Chip>
            <Chip mode="tab">Promociones</Chip>
          </div>
        </div>

        <SectionHeader
          eyebrow="Novedades"
          title="Siempre hay algo nuevo por descubrir."
          description="Conocé las últimas noticias, eventos y experiencias de Alcorta."
        />

        <SectionHeader
          eyebrow="Servicios"
          title="Todo lo que necesitás para disfrutar tu visita."
        />

        <SectionHeader title="Descubrí Alcorta." />

        <div className="space-y-8">
          <h2 className="text-xl font-medium">Eyebrow</h2>

          <div className="space-y-2">
            <Eyebrow>Novedades</Eyebrow>
            <h3 className="text-3xl font-light">
              Siempre hay algo nuevo por descubrir.
            </h3>
          </div>

          <div className="space-y-2">
            <Eyebrow>Descubrí Alcorta</Eyebrow>
            <h3 className="text-3xl font-light">Una experiencia diferente.</h3>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-medium">Tags</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Tag>Nuevo</Tag>
            <Tag size="card">Evento · Especial</Tag>
            <Tag size="note">Promoción</Tag>
            <Tag variant="outline">Nuevo local</Tag>
          </div>

          <div className="space-y-4">
            <Tag size="hero">Shopping</Tag>
            <Tag size="section">¡appa!</Tag>
          </div>

          <div className="bg-rosa p-6">
            <Tag size="section" variant="white">
              Alcorta Exclusive
            </Tag>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Variantes</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Button variant="principal">Principal</Button>
            <Button variant="destacado">Destacado</Button>
            <Button variant="contorno">Contorno</Button>
            <Button variant="invertido">Invertido</Button>
            <Button variant="contorno-transparente">Transparente</Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Tamaños</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra large</Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Con flecha</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Button showArrow>Descubrí las marcas</Button>
            <Button variant="destacado" showArrow>
              Conocé más
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Tamaño columna</h2>

          <div className="max-w-md">
            <Button size="col" showArrow>
              Descubrí Alcorta
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">Estados</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Button>Normal</Button>
            <Button disabled>Deshabilitado</Button>
            <Button loading>Cargando</Button>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-medium">
            Botón invertido sobre fondo oscuro
          </h2>

          <div className="bg-black p-6">
            <Button variant="invertido" showArrow>
              Conocé más
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
