import { Diagnostic } from "./Diagnostic";

const metrics = [
  ["Atendimento e vendas", "ORGANIZE", "Triagem, registro e follow-up sem depender da memória"],
  ["Operação", "AUTOMATIZE", "Menos cópia, retrabalho e tarefas repetitivas"],
  ["Gestão", "CONECTE", "Ferramentas conversando e informação em um só fluxo"],
];

export function Hero() {
  return (
    <section className="hero grid-fine" id="inicio">
      <div className="shell">
        <div className="eyebrow status">
          <span className="live-dot" /> AUTOMAÇÃO E SISTEMAS SOB MEDIDA PARA EMPRESAS
        </div>
        <h1>
          MENOS TRABALHO MANUAL.
          <br />
          <span>MAIS CONTROLE</span> PARA CRESCER.
        </h1>
        <p className="hero-copy">
          A Flux automatiza atendimento, vendas e operação, integra as ferramentas que sua
          empresa já usa e desenvolve sistemas sob medida quando a solução pronta não resolve.
          Comece pelo diagnóstico gratuito e descubra por onde vale a pena começar.
        </p>
        <Diagnostic />
        <div className="metrics">
          {metrics.map(([label, value, text]) => (
            <div key={value}>
              <small>{label}</small>
              <strong>{value}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
