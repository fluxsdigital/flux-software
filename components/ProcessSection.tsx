const deliveries = [
  {
    meta: "01. ATENDIMENTO",
    tag: "WHATSAPP",
    title: "Atendimento automatizado e triagem",
    text: "Respostas para dúvidas frequentes, triagem de quem está falando e encaminhamento para a pessoa certa, sem o cliente ficar esperando na fila da caixa de entrada.",
    foot: "Entrega: fluxo de atendimento + triagem + encaminhamento",
  },
  {
    meta: "02. VENDAS",
    tag: "FOLLOW-UP",
    title: "Oportunidades organizadas, retorno acompanhado",
    text: "Registro de interessados, etapas claras do primeiro contato ao fechamento e lembretes de follow-up para nenhuma oportunidade depender da memória de alguém.",
    foot: "Entrega: funil organizado + lembretes de retorno",
  },
  {
    meta: "03. OPERAÇÃO",
    tag: "AUTOMAÇÃO",
    title: "Tarefas repetitivas fora da mão da equipe",
    text: "Automatização das atividades que se repetem toda semana: avisos, conferências, cadastros e rotinas administrativas que consomem horas sem gerar valor.",
    foot: "Entrega: automações da rotina + menos retrabalho",
  },
  {
    meta: "04. INTEGRAÇÃO E SISTEMA",
    tag: "SOB MEDIDA",
    title: "Ferramentas conectadas ou sistema próprio",
    text: "Integração entre as ferramentas que sua empresa já usa para a informação circular sem redigitação. E, quando a solução pronta não resolve, sistema sob medida para o seu processo.",
    foot: "Entrega: integrações + sistema sob medida quando necessário",
  },
];

export function ProcessSection() {
  return (
    <section className="section" id="entregas">
      <div className="shell">
        <div className="section-heading">
          <div>
            <span>{"// O QUE A FLUX ENTREGA"}</span>
            <h2>ENTREGÁVEL CLARO, SEM CAIXA-PRETA</h2>
          </div>
          <p>
            Você sabe o que está contratando antes de começar: cada frente tem entrega definida,
            escopo combinado e implantação por etapas, no ritmo da sua operação.
          </p>
        </div>
        <div className="process-grid">
          {deliveries.map((item, index) => (
            <article key={item.meta} className={index === 3 ? "featured" : ""}>
              <div className="process-meta">
                <b>{item.meta}</b>
                <span>{item.tag}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <footer>{item.foot}</footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
