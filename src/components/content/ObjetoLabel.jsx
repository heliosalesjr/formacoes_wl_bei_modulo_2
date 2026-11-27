import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * Célula da coluna "Objeto de Conhecimento": mostra o nome curto do objeto e,
 * quando a entrada traz o texto integral da habilidade, revela-o em tooltip.
 */
export default function ObjetoLabel({ obj }) {
  const texto = (
    <span className="font-medium text-slate-800 dark:text-slate-100">
      {obj.label}
    </span>
  );

  if (!obj.habilidade) return texto;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="cursor-help font-medium text-slate-800 dark:text-slate-100 underline decoration-dotted decoration-slate-400 underline-offset-4 dark:decoration-slate-500">
          {obj.label}
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-w-sm">
        <p>{obj.habilidade}</p>
      </TooltipContent>
    </Tooltip>
  );
}
