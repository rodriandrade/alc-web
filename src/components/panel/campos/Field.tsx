import { lista, texto } from "@/lib/panel/reglas";
import type { CampoDef, Valor } from "@/lib/panel/tipos";
import { DateField } from "./DateField";
import { ImageField } from "./ImageField";
import { ListField } from "./ListField";
import { LockedField } from "./LockedField";
import { MultiSelectField } from "./MultiSelectField";
import { SelectField } from "./SelectField";
import { TextAreaField } from "./TextAreaField";
import { TextField } from "./TextField";
import { VideoField } from "./VideoField";

type FieldComponentProps = {
  def: CampoDef;
  valor: Valor | undefined;
  error?: string;
  onChange: (valor: Valor) => void;
};

/** Elige el control según `def.tipo`. */
export function Field({ def, valor, error, onChange }: FieldComponentProps) {
  const simple = { valor: texto(valor), error, onChange };
  const multiple = { valor: lista(valor), error, onChange };

  switch (def.tipo) {
    case "texto":
      return <TextField def={def} {...simple} />;
    case "area":
      return <TextAreaField def={def} {...simple} />;
    case "fecha":
      return <DateField def={def} {...simple} />;
    case "seleccion":
      return <SelectField def={def} {...simple} />;
    case "varias":
      return <MultiSelectField def={def} {...multiple} />;
    case "imagen":
      return <ImageField def={def} {...simple} />;
    case "video":
      return <VideoField def={def} {...simple} />;
    case "lista":
      return <ListField def={def} {...multiple} />;
    case "fijo":
      return <LockedField def={def} />;
  }
}
