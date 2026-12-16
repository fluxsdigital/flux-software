import Image from "next/image";

const solutions = [
  {
    file: "/images/atendimento.png",
    tab: "atendimento_automatizado",
    badge: "ATENDIMENTO",
    kicker: "Atendimento no WhatsApp",
    title: "Seu cliente é atendido enquanto sua equipe trabalha",
    text: "Automatize o primeiro atendimento, responda as dúvidas que se repetem, faça a triagem e encaminhe cada cliente para a pessoa certa, com o histórico organizado.",
    rows: [
      ["Entrega:", "Triagem e encaminhamento"],
      ["Equipe:", "Foca nos casos que precisam de gente"],
    ],
    foot: "Fluxo desenhado para a realidade do seu atendimento",
  },
  {
    file: "/images/produtividade.png",
    tab: "rotina_operacional",
    badge: "PRODUTIVIDADE",
    kicker: "Rotina Operacional",
    title: "Deixe a tecnologia cuidar do trabalho repetitivo",
    text: "Automatize tarefas administrativas e processos internos que hoje consomem horas da equipe em cópia, conferência e aviso manual.",
    rows: [
      ["Entrega:", "Automações da rotina"],
      ["Equipe:", "Tempo para o que gera resultado"],
    ],
    foot: "Implantação por etapas, sem parar a operação",
  },
  {
    file: "/images/processos.png",
    tab: "sistemas_integrados",
    badge: "INTEGRAÇÃO",
    kicker: "Integração entre ferramentas",
    title: "Faça seus sistemas trabalharem juntos",
    text: "Conecte as ferramentas que sua empresa já utiliza para a informação circular uma única vez, sem duplicidade, redigitação e retrabalho entre setores.",
    rows: [
      ["Entrega:", "Integrações entre sistemas"],
      ["Informações:", "Organizadas e consistentes"],
    ],
    foot: "Você mantém o que já funciona; a Flux conecta",
  },
  {
    file: "/images/vendas.png",
    tab: "vendas_followup",
    badge: "VENDAS",
    kicker: "Agilidade Comercial",
    title: "Nenhuma oportunidade esquecida no caminho",
    text: "Organize o caminho do primeiro contato ao fechamento, com registro de interessados e lembretes de follow-up para sua equipe retornar no momento certo.",
    rows: [
      ["Entrega:", "Funil e follow-up organizados"],
      ["Oportunidades:", "Acompanhadas até a decisão"],
    ],
    foot: "Processo comercial visível, sem depender de memória",
  },
];

export function SolutionsSection() {
  return (
    <section className="section" id="solucoes">
      <div className="shell">
        <div className="section-heading">
          <div>
            <span>{"// SOLUÇÕES PARA SUA EMPRESA"}</span>
            <h2>AUTOMAÇÃO QUE ACONTECE NA PRÁTICA</h2>
          </div>
          <p>
            Tecnologia aplicada aos processos que fazem parte da rotina da sua empresa, com
            entrega definida em cada frente.
          </p>
        </div>
        <div className="solutions-grid">
          {solutions.map((solution) => (
            <article className="solution-card" key={solution.title}>
              <header>
                <span>
                  <i />
                  <i />
                  <i /> {solution.tab}
                </span>
                <b>{solution.badge}</b>
              </header>
              <div className="solution-body">
                <div>
                  <small>{solution.kicker}</small>
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                  <dl>
                    {solution.rows.map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <figure>
                  <Image src={solution.file} width={510} height={512} alt={solution.title} />
                </figure>
              </div>
              <footer>
                <span>{solution.foot}</span>
                <b>Entrega definida</b>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
