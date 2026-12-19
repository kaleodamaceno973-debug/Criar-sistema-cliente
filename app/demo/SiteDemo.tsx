import type { CSSProperties } from "react";
import { TEXTOS, idiomaDe, servicosDe, temaDo, type DadosDemo } from "@/lib/demo";
import "./demo.css";

// Site demo de uma empresa. Mesmo modelo para todas, com o visual escolhido
// pelo nicho e os dados reais do Google (nome, nota, endereço, WhatsApp).
export default function SiteDemo({ d }: { d: DadosDemo }) {
  const tema = temaDo(d.nicho || d.nome);
  const t = TEXTOS[idiomaDe(d.pais)];
  const servicos = servicosDe(tema, d.pais);
  const wpp = d.whatsapp ? `https://wa.me/${d.whatsapp}` : null;
  const titulo = d.nicho ? `${d.nicho.charAt(0).toUpperCase()}${d.nicho.slice(1)}${d.cidade ? ` ${t.em} ${d.cidade}` : ""}` : d.cidade;
  const mapaEmbed = d.endereco || d.nome
    ? `https://maps.google.com/maps?q=${encodeURIComponent(`${d.nome}, ${d.endereco}`)}&output=embed`
    : null;
  const ano = new Date().getFullYear();

  const vars = {
    "--d-fundo": tema.fundo, "--d-texto": tema.texto, "--d-suave": tema.suave, "--d-destaque": tema.destaque,
    "--d-destaque-texto": tema.destaqueTexto, "--d-cartao": tema.cartao, "--d-titulo": tema.fonteTitulo,
  } as CSSProperties;

  const BotaoWpp = ({ grande }: { grande?: boolean }) =>
    wpp ? (
      <a className={grande ? "d-btn d-btn-grande" : "d-btn"} href={wpp} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.2 1.3Z"/></svg>
        {t.chamar}
      </a>
    ) : null;

  return (
    <div className={`demo tema-${tema.id}`} style={vars} lang={idiomaDe(d.pais)}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${tema.googleFonts}&family=Inter:wght@400;500;600&display=swap`} />

      <header className="d-nav">
        <span className="d-logo">{d.nome}</span>
        <BotaoWpp />
      </header>

      <section className="d-hero">
        <div className="d-hero-texto">
          {titulo && <p className="d-kicker">{titulo}</p>}
          <h1>{d.nome}</h1>
          <p className="d-nota">
            {d.nota ? (
              <>
                <span className="d-estrelas" aria-hidden="true">★★★★★</span>
                <strong>{d.nota.toFixed(1)}</strong> · {d.avaliacoes} {t.avaliacoes}
              </>
            ) : (
              t.semAvaliacao
            )}
          </p>
          <div className="d-acoes">
            <BotaoWpp grande />
            {d.instagram && (
              <a className="d-btn d-btn-linha" href={d.instagram} target="_blank" rel="noreferrer">{t.instagram}</a>
            )}
          </div>
        </div>
        <div className="d-hero-arte" aria-hidden="true">
          <div className="d-bolha d-b1">{tema.icones[0]}</div>
          <div className="d-bolha d-b2">{tema.icones[1]}</div>
          <div className="d-bolha d-b3">{tema.icones[2]}</div>
        </div>
      </section>

      <section className="d-secao">
        <h2>{t.servicos}</h2>
        <div className="d-grade">
          {servicos.map(([nome, desc], i) => (
            <article className="d-cartao" key={nome} style={{ animationDelay: `${i * 80}ms` }}>
              <span className="d-icone" aria-hidden="true">{tema.icones[i % tema.icones.length]}</span>
              <h3>{nome}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="d-secao">
        <h2>{t.porque(d.nome)}</h2>
        <div className="d-motivos">
          {t.motivos(d).map(([tit, txt], i) => (
            <div className="d-motivo" key={tit}>
              <span className="d-num">0{i + 1}</span>
              <h3>{tit}</h3>
              <p>{txt}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="d-secao">
        <h2>{t.galeria}</h2>
        <div className="d-galeria">
          {[0, 1, 2, 3].map((i) => (
            <div className={`d-foto d-foto-${i}`} key={i}>
              <span>{tema.icones[i]}</span>
              <small>{t.foto}</small>
            </div>
          ))}
        </div>
      </section>

      {mapaEmbed && (
        <section className="d-secao">
          <h2>{t.onde}</h2>
          <div className="d-local">
            <div>
              <p className="d-endereco">{d.endereco}</p>
              {d.mapa && <a className="d-link" href={d.mapa} target="_blank" rel="noreferrer">{t.verMapa} →</a>}
            </div>
            <iframe title={t.onde} src={mapaEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
      )}

      <section className="d-cta">
        <h2>{t.ctaTitulo}</h2>
        <p>{t.ctaTexto}</p>
        <BotaoWpp grande />
      </section>

      <footer className="d-rodape">© {ano} {d.nome}. {t.rodape}</footer>

      <div className="d-faixa">{t.faixa(d.meuNome)}</div>
      {wpp && (
        <a className="d-flutuante" href={wpp} target="_blank" rel="noreferrer" aria-label={t.chamar}>
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.6-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.2 1.3Z"/></svg>
        </a>
      )}
    </div>
  );
}
