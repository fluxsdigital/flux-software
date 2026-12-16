import { Brand } from "./Brand";
import { Icon } from "./Icons";

export function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#inicio" aria-label="Flux Soluções Digitais - início"><Brand compact /></a>
        <nav aria-label="Navegação principal">
          <a href="#entregas">01. ENTREGAS</a>
          <a href="#solucoes">02. SOLUÇÕES</a>
          <a href="#como-funciona">03. COMO FUNCIONA</a>
          <a href="#faq">04. DÚVIDAS</a>
        </nav>
        <a className="button header-cta" href="#diagnostico">
          <span>FAZER DIAGNÓSTICO GRATUITO</span>
          <Icon name="arrow" />
        </a>
      </div>
    </header>
  );
}
