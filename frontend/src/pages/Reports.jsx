import Header from "../components/Header";
import SectionCard from "../components/SectionCard";

const reportCards = [
  { title: "Reporte mensual", description: "Ingresos y gastos por mes", action: "Descargar PDF" },
  { title: "Reporte anual", description: "Comparativo año a año", action: "Ver detalle" },
  { title: "Clientes rentables", description: "Top 5 clientes", action: "Exportar" }
];

export default function Reports() {
  return (
    <div className="space-y-8">
      <Header title="Reportes" subtitle="Analiza el rendimiento de tu negocio." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reportCards.map((card) => (
          <SectionCard key={card.title} title={card.title} action={card.action}>
            <p className="text-sm text-slate-400">{card.description}</p>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
