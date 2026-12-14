import type { Projeto } from "@/data/experiencias";

interface ProjetosListaProps {
  titulo: string;
  projetos: Projeto[];
  /** Compact mode shows only name, role, period and summary (used on the home card). */
  compacto?: boolean;
}

export default function ProjetosLista({ titulo, projetos, compacto = false }: ProjetosListaProps) {
  return (
    <div className="mb-6">
      <h4 className="font-label-mono text-caption text-on-surface-variant uppercase mb-3">{titulo}</h4>
      <div className="space-y-5">
        {projetos.map((projeto) => (
          <div key={projeto.nome} className="border-l-2 border-secondary/40 pl-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <p className="font-body-md text-body-md font-bold text-on-surface">{projeto.nome}</p>
              {projeto.periodo && (
                <span className="font-label-mono text-caption text-secondary whitespace-nowrap">{projeto.periodo}</span>
              )}
            </div>
            {projeto.cargo && (
              <p className="font-body-md text-body-md text-primary-container mt-0.5">{projeto.cargo}</p>
            )}
            {projeto.resumo && (
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">{projeto.resumo}</p>
            )}
            {!compacto && projeto.itens.length > 0 && (
              <ul className="list-disc list-inside font-body-md text-body-md text-on-surface-variant space-y-2 mt-2">
                {projeto.itens.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
