const steps = [
  {
    number: "01",
    title: "Diagnóstico",
    text: "Uma conversa para entender onde sua empresa perde tempo hoje. Você sai sabendo o que vale automatizar primeiro, sem compromisso de contratar.",
  },
  {
    number: "02",
    title: "Proposta clara",
    text: "Escopo, entregáveis e responsabilidades definidos antes de começar. Nada de caixa-preta: você sabe exatamente o que será entregue em cada etapa.",
  },
  {
    number: "03",
    title: "Implantação por etapas",
    text: "A solução entra em funcionamento em partes, com testes e ajustes junto da sua equipe, sem parar a operação e sem trocar tudo de uma vez.",
  },
  {
    number: "04",
    title: "Suporte e evolução",
    text: "Acompanhamento depois da entrega para ajustar o que a rotina mostrar e evoluir a automação conforme sua empresa cresce.",
  },
];

const stack = [
  "Node.js",
  "NestJS",
  "TypeScript",
  "React / Next.js",
  "React Native / Flutter",
  "PostgreSQL / MySQL",
  "MongoDB",
  "Docker",
  "AWS",
  "RabbitMQ",
  "Redis",
];

const faqs = [
  {
    question: "Para quem a Flux é indicada?",
    answer:
      "Para empresas que já têm demanda, mas perdem tempo e oportunidades com atendimento desorganizado, follow-up esquecido, tarefas repetitivas ou ferramentas que não conversam entre si.",
  },
  {
    question: "Preciso trocar os sistemas que já uso?",
    answer:
      "Não necessariamente. O primeiro caminho é integrar o que sua empresa já utiliza. Sistema sob medida entra quando a ferramenta atual não atende ao seu processo.",
  },
  {
    question: "Como começa o trabalho?",
    answer:
      "Pelo diagnóstico inicial gratuito: uma conversa sobre o processo que mais consome tempo hoje. A partir dele, você recebe uma proposta com escopo e entregáveis claros para decidir com calma.",
  },
  {
    question: "O que exatamente é entregue?",
    answer:
      "Depende da frente escolhida: fluxo de atendimento automatizado com triagem, funil de vendas com follow-up, automações da rotina, integrações entre ferramentas ou um sistema sob medida. A entrega é definida na proposta, antes do início.",
  },
  {
    question: "E depois da implantação, como fica o suporte?",
    answer:
      "A Flux acompanha o uso real, ajusta o que a rotina mostrar e evolui a solução conforme a empresa cresce. As condições de suporte são combinadas na proposta.",
  },
];

export function TrustSection() {
  return (
    <>
      <section className="section" id="como-funciona">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span>{"// COMO FUNCIONA"}</span>
              <h2>DO DIAGNÓSTICO AO SUPORTE, SEM SURPRESA</h2>
            </div>
            <p>
              Processo transparente do início ao fim, para você decidir com informação e
              acompanhar cada etapa da implantação.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article key={step.number}>
                <b>{step.number}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>

          <div className="founder-card">
            <div className="founder-main">
              <span>{"// QUEM ESTÁ POR TRÁS DA FLUX"}</span>
              <h3>Jieff Cavalcanti, fundador da Flux Soluções Digitais</h3>
              <p>
                Desenvolvedor full stack e lead tech, de Blumenau/SC. A Flux nasceu em 2024 para
                ajudar empresas a crescerem com processos organizados: automação onde ela faz
                sentido, integração onde as ferramentas não conversam e sistema sob medida
                quando o processo pede.
              </p>
              <p>
                Aqui, tecnologia não é promessa genérica. Cada projeto começa pelo entendimento
                da sua operação e só avança com escopo e entrega claros.
              </p>
            </div>
            <div className="founder-side">
              <small>BASE TÉCNICA DOS PROJETOS</small>
              <ul>
                {stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>Blumenau, SC — atendimento remoto para empresas de todo o Brasil.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="shell">
          <div className="section-heading">
            <div>
              <span>{"// DÚVIDAS FREQUENTES"}</span>
              <h2>ANTES DE FALAR COM A GENTE</h2>
            </div>
            <p>
              As perguntas que todo dono ou gestor faz antes de automatizar. Se a sua não estiver
              aqui, chama no WhatsApp.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
