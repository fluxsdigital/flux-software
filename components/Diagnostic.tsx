"use client";

import { useState } from "react";
import { Icon } from "./Icons";

const processes = [
  ["Atendimento", "headset"],
  ["Vendas", "trend"],
  ["Financeiro", "wallet"],
  ["Operação", "sync"],
] as const;

type Process = (typeof processes)[number][0];

const intensity = [
  { label: "Pouco", pct: "~25%" },
  { label: "Parcial", pct: "~50%" },
  { label: "Muito", pct: "~75%" },
  { label: "Quase tudo", pct: "90%+" },
] as const;

type Level = (typeof intensity)[number]["label"];

const areaGuidance: Record<
  Process,
  { focus: string; nextStep: string; pillars: [string, string][] }
> = {
  Atendimento: {
    focus: "triagem das mensagens, respostas para dúvidas frequentes e encaminhamento para a pessoa certa",
    nextStep: "mapear as perguntas e situações que mais se repetem no seu atendimento",
    pillars: [
      ["Triagem organizada", "Cada contato entra no fluxo certo."],
      ["Equipe no que importa", "Casos que precisam de pessoa continuam com pessoas."],
      ["Histórico acessível", "Menos informação perdida entre conversas."],
    ],
  },
  Vendas: {
    focus: "registro de interessados, lembretes de retorno e acompanhamento de cada oportunidade",
    nextStep: "desenhar o caminho do primeiro contato até o fechamento e onde os retornos se perdem",
    pillars: [
      ["Ninguém esquecido", "Follow-up com lembrete, não com memória."],
      ["Funil visível", "Você enxerga em que etapa cada oportunidade está."],
      ["Retorno no tempo certo", "Contato retomado sem depender de planilha solta."],
    ],
  },
  Financeiro: {
    focus: "organização de lançamentos, conferências repetitivas e integração das informações financeiras",
    nextStep: "identificar quais conferências e lançamentos ainda são copiados de um lugar para outro",
    pillars: [
      ["Menos cópia e cola", "Informação digitada uma vez, usada no fluxo."],
      ["Conferência mais simples", "Divergências aparecem sem caça manual."],
      ["Visão organizada", "Dados financeiros mais fáceis de acompanhar."],
    ],
  },
  Operação: {
    focus: "automação das tarefas repetitivas e integração entre as ferramentas da rotina",
    nextStep: "listar as tarefas que a equipe repete toda semana e escolher a primeira para automatizar",
    pillars: [
      ["Rotina mais leve", "Tarefa repetitiva sai da mão da equipe."],
      ["Menos retrabalho", "Ferramentas trocando informação sem redigitação."],
      ["Processo previsível", "Etapas claras, com menos improviso."],
    ],
  },
};

const levelGuidance: Record<Level, { badge: string; heading: string; tone: string }> = {
  Pouco: {
    badge: "BASE ORGANIZADA • AJUSTES PONTUAIS",
    heading: "Sua base já está organizada",
    tone: "Com pouco trabalho manual, o ganho tende a estar em ajustes pontuais: conectar o que ainda não conversa e automatizar só o que realmente se repete, sem trocar o que já funciona.",
  },
  Parcial: {
    badge: "BOA OPORTUNIDADE • AUTOMAÇÃO POR ETAPAS",
    heading: "Há espaço claro para automatizar por etapas",
    tone: "Metade do processo ainda manual costuma significar retrabalho escondido. Dá para começar pela etapa que mais consome tempo e evoluir sem virar a operação de cabeça para baixo.",
  },
  Muito: {
    badge: "ATENÇÃO • GARGALO RELEVANTE",
    heading: "O trabalho manual já virou gargalo",
    tone: "Quando a maior parte depende de esforço manual, a equipe vira o sistema: qualquer aumento de demanda exige mais gente ou gera atraso. Automatizar as etapas repetitivas devolve fôlego para a operação.",
  },
  "Quase tudo": {
    badge: "PRIORIDADE ALTA • PROCESSO QUASE TODO MANUAL",
    heading: "Quase tudo depende de esforço manual",
    tone: "Nesse nível, crescer significa multiplicar o retrabalho junto. O caminho mais seguro é começar por uma frente de cada vez, com escopo claro, e ir conectando o restante em seguida.",
  },
};

export function Diagnostic() {
  const [step, setStep] = useState(1);
  const [process, setProcess] = useState<Process>("Atendimento");
  const [level, setLevel] = useState<(typeof intensity)[number]>(intensity[3]);

  const reset = () => {
    setStep(1);
    setProcess("Atendimento");
    setLevel(intensity[3]);
  };

  const area = areaGuidance[process];
  const levelInfo = levelGuidance[level.label];
  const message = `Olá, Jieff! Fiz o diagnóstico no site da Flux. A área que mais consome tempo hoje é ${process}, com cerca de ${level.pct} do processo ainda manual (${level.label.toLowerCase()}). Quero entender por onde começar.`;
  const whatsappUrl = `https://wa.me/5547988312654?text=${encodeURIComponent(message)}`;

  return (
    <div className="diagnostic" id="diagnostico">
      <div className="diagnostic__header">
        <span className="live-dot" />
        <span>DIAGNÓSTICO INICIAL GRATUITO</span>
        <b>{String(step).padStart(2, "0")} / 03</b>
      </div>
      <div className="progress">
        <span style={{ width: `${step * 33.333}%` }} />
      </div>

      {step === 1 && (
        <div className="diag-body">
          <small>PASSO 1</small>
          <h3>Qual processo mais consome seu tempo e equipe hoje?</h3>
          <div className="choices">
            {processes.map(([label, icon]) => (
              <button
                key={label}
                onClick={() => {
                  setProcess(label);
                  setStep(2);
                }}
              >
                <Icon name={icon} />
                <span>{label.toUpperCase()}</span>
              </button>
            ))}
          </div>
          <p className="diag-hint">● Gratuito e sem compromisso • leva menos de 30 segundos</p>
        </div>
      )}

      {step === 2 && (
        <div className="diag-body">
          <button className="back" onClick={() => setStep(1)}>
            <Icon name="back" /> Voltar
          </button>
          <small>PASSO 2</small>
          <h3>Quanto desse processo ainda depende de trabalho manual?</h3>
          <div className="choices">
            {intensity.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  setLevel(item);
                  setStep(3);
                }}
              >
                <em>{item.pct}</em>
                <span>{item.label.toUpperCase()}</span>
              </button>
            ))}
          </div>
          <p className="diag-hint">Sua resposta calibra a recomendação, sem promessa genérica</p>
        </div>
      )}

      {step === 3 && (
        <div className="diag-result">
          <div className="result-top">
            <strong>
              <span className="live-dot" /> {levelInfo.badge}
            </strong>
            <span>
              {process} • {level.pct} manual
            </span>
          </div>
          <h3>
            {levelInfo.heading} em {process.toLowerCase()}
          </h3>
          <p>
            {levelInfo.tone} Para {process.toLowerCase()}, o foco costuma ser {area.focus}. O
            resultado real depende do seu processo atual, e é isso que o diagnóstico com a Flux
            confirma antes de qualquer proposta.
          </p>
          <div className="projection">
            <Icon name="check" />
            <span>PRÓXIMO PASSO RECOMENDADO:</span>
            <b>{area.nextStep}</b>
          </div>
          <div className="pillars">
            {area.pillars.map(([title, text]) => (
              <div key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <div className="result-actions">
            <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
              ENVIAR RESULTADO NO WHATSAPP <Icon name="arrow" />
            </a>
            <button onClick={reset}>↺ Refazer diagnóstico</button>
          </div>
        </div>
      )}
    </div>
  );
}
