import { Brand } from "./Brand";
import { Icon } from "./Icons";

const whatsappMessage =
  "Olá, Jieff! Vim pelo site da Flux e quero entender o que dá para automatizar na minha empresa.";
const whatsappUrl = `https://wa.me/5547988312654?text=${encodeURIComponent(whatsappMessage)}`;

export function FinalCta() {
  return (
    <section className="final-cta" id="conversao">
      <div className="final-inner">
        <span className="eyebrow">{"// VAMOS CONVERSAR SOBRE SUA EMPRESA"}</span>
        <h2>QUANTO TEMPO SUA EMPRESA AINDA PERDE COM PROCESSOS MANUAIS?</h2>
        <p>
          Conte onde sua empresa mais perde tempo. No diagnóstico inicial gratuito, a gente
          identifica o que pode ser automatizado primeiro e mostra o caminho, sem compromisso.
        </p>
        <div>
          <a className="button" href={whatsappUrl} target="_blank" rel="noreferrer">
            FALAR NO WHATSAPP <Icon name="arrow" />
          </a>
          <a
            className="button secondary"
            href="https://zcal.co/flux-software"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="chat" /> Agendar conversa no Meet
          </a>
        </div>
        <small>
          WhatsApp (47) 98831-2654 • Blumenau, SC • Atendimento remoto para todo o Brasil
        </small>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div>
            <Brand compact />
            <span>| Automação e sistemas para empresas em crescimento</span>
          </div>
          <nav>
            <a href="#entregas">Entregas</a>
            <a href="#solucoes">Soluções</a>
            <a href="#como-funciona">Como Funciona</a>
            <a href="#faq">Dúvidas</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              WhatsApp (47) 98831-2654
            </a>
            <a href="https://www.instagram.com/flux.software" target="_blank" rel="noreferrer">
              @flux.software
            </a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Flux Soluções Digitais. Blumenau, SC – Brasil.</span>
          <span>Automação de processos · Integrações · Sistemas sob medida</span>
        </div>
      </div>
    </footer>
  );
}
