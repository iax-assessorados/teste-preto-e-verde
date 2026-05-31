# IAX Agro — Site Institucional/Comercial v4

## 1. Arquitetura do site

Landing page one-page para posicionar a IAX Agro como assessoria digital estratégica para empresas de insumos agrícolas e biológicos. A estrutura vende diagnóstico de posicionamento, com copy provocativa, visual dark premium, estética agro laboratório/performance e motion elegante.

Fluxo da página:
1. Preloader IAX_AGRO
2. Header fixo com navegação por âncoras
3. Hero cinematográfico
4. Faixa marquee
5. Problema do mercado
6. Posicionamento
7. Segmentos atendidos
8. Soluções em stack/pin desktop
9. Método IAX
10. Neuromarketing aplicado
11. Comparativo conceitual antes/depois
12. Portfólio conceitual
13. CTA intermediária
14. Sobre a IAX Agro
15. Formulário/WhatsApp
16. Footer

## 2. Árvore de arquivos

```text
iax_site_agro_v4/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── styles.css
    ├── img/
    │   └── og-iax-agro.svg
    └── js/
        ├── main.js
        └── vendor/
            ├── gsap.min.js
            ├── ScrollTrigger.min.js
            ├── ScrollToPlugin.min.js
            ├── ScrollSmoother.min.js
            └── SplitText.min.js
```

## 3. Como rodar localmente

Opção simples: abra `index.html` direto no navegador.

Opção recomendada para testar animações e links locais:

```bash
cd iax_site_agro_v4
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

## 4. Observações técnicas

- O site não depende de CDN.
- GSAP, ScrollTrigger, ScrollToPlugin, ScrollSmoother e SplitText foram organizados como scripts locais.
- Caso algum plugin não carregue, o `main.js` usa fallback e mantém o site funcional.
- O formulário abre WhatsApp com mensagem pré-preenchida. Trocar `5500000000000` pelo número real.
- O e-mail `contato@iaxagro.com.br` é placeholder.
- Os projetos do portfólio são marcados como exemplos conceituais, sem simular clientes reais.
- Não há métricas ou resultados inventados.

## 5. Checklist implementado

- Preloader animado com microcopy rotativa.
- Header fixo e menu mobile offcanvas.
- Hero com reveal de texto e mockup conceitual.
- Marquee infinito.
- Seção problema com cards provocativos.
- Seção de posicionamento e território visual.
- Grid para empresas de insumos e biológicos.
- Stack/pin em desktop para soluções.
- Fallback vertical no mobile.
- Timeline do método com linha animada.
- Seção de neuromarketing sem promessas exageradas.
- Comparativo antes/depois conceitual com máscara interativa.
- Portfólio conceitual com aviso claro.
- CTA intermediária.
- Sobre a IAX Agro.
- Formulário com labels e validação básica.
- CTA alternativo para WhatsApp.
- Footer completo.
- Cursor trail apenas desktop.
- Cards com hover 3D leve.
- Botões com hover magnético.
- Parallax sutil no mockup do hero.
- Respeito a `prefers-reduced-motion`.
- SEO básico e Open Graph.
- Contraste, labels e navegação por teclado.
