
"use client";

import { useState } from "react";
import Link from "next/link"

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // La autenticación se conectará más adelante.
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="m-0 flex flex-col gap-8"
    >
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        size="lg"
        autoComplete="username"
        placeholder="nombre@alcortashopping.com.ar"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <Input
        id="password"
        name="password"
        type="password"
        label="Contraseña"
        size="lg"
        autoComplete="current-password"
        placeholder="Tu contraseña"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      <div className="mt-2 flex flex-col gap-5">
        <Button
          type="submit"
          variant="principal"
          size="xl"
          showArrow
          className="w-full"
        >
          Ingresar
        </Button>

        <Link
          href="/admin/recuperar-contrasena"
          className="self-center text-sm leading-6 underline-offset-4 hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>
    </form>
  );
}
