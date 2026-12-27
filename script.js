  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
;
var CATEGORIAS = [
  {id:"todos", nome:"Todos"},
  {id:"carregando", nome:"Carregando"},
  {id:"pontos", nome:"Pontos & barras"},
  {id:"icones", nome:"Ícones"},
  {id:"sinais", nome:"Sinais & tempo"},
  {id:"formas", nome:"Formas"},
  {id:"toque", nome:"Toque & texto"}
];
var CAT_NOME = {};
CATEGORIAS.forEach(function(c){ CAT_NOME[c.id]=c.nome; });

var MODELOS = [
/* ---------------- CARREGANDO ---------------- */
{nome:"Anel giratório", cat:"carregando",
 html:'<div class="ma-anel"></div>',
 css:`.ma-anel{width:46px;height:46px;border-radius:50%;border:5px solid rgba(128,128,180,.25);border-top-color:var(--c);animation:ma-anel-gira .8s linear infinite}
@keyframes ma-anel-gira{to{transform:rotate(360deg)}}`},

{nome:"Anel duplo", cat:"carregando",
 html:'<div class="ma-anel2"><span></span></div>',
 css:`.ma-anel2{width:52px;height:52px;border-radius:50%;border:4px solid transparent;border-top-color:var(--c);border-bottom-color:var(--c);animation:ma-anel2-a 1.1s linear infinite;display:flex;align-items:center;justify-content:center}
.ma-anel2 span{width:30px;height:30px;border-radius:50%;border:4px solid transparent;border-left-color:#f59e0b;border-right-color:#f59e0b;animation:ma-anel2-b .8s linear infinite reverse}
@keyframes ma-anel2-a{to{transform:rotate(360deg)}}
@keyframes ma-anel2-b{to{transform:rotate(360deg)}}`},

{nome:"Arco neon", cat:"carregando",
 html:'<div class="ma-arco"></div>',
 css:`.ma-arco{width:50px;height:50px;border-radius:50%;background:conic-gradient(from 0deg,transparent 10%,var(--c) 90%,transparent 100%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));mask:radial-gradient(farthest-side,transparent calc(100% - 7px),#000 calc(100% - 6px));animation:ma-arco-gira .9s linear infinite}
@keyframes ma-arco-gira{to{transform:rotate(360deg)}}`},

{nome:"Círculo tracejado", cat:"carregando",
 html:'<svg class="ma-tracejado" viewBox="0 0 50 50" width="52" height="52"><circle cx="25" cy="25" r="20" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round" stroke-dasharray="10 9"/></svg>',
 css:`.ma-tracejado{animation:ma-tracejado-gira 2.4s linear infinite}
@keyframes ma-tracejado-gira{to{transform:rotate(360deg)}}`},

{nome:"Progresso circular", cat:"carregando",
 html:'<svg class="ma-progresso" viewBox="0 0 50 50" width="54" height="54"><circle cx="25" cy="25" r="20" fill="none" stroke="rgba(128,128,180,.25)" stroke-width="5"/><circle class="ma-progresso-arco" cx="25" cy="25" r="20" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round" stroke-dasharray="126"/></svg>',
 css:`.ma-progresso{transform:rotate(-90deg)}
.ma-progresso-arco{animation:ma-progresso-enche 2s ease-in-out infinite}
@keyframes ma-progresso-enche{0%{stroke-dashoffset:126}55%{stroke-dashoffset:18}100%{stroke-dashoffset:-108}}`},

{nome:"Halo pulsante", cat:"carregando",
 html:'<div class="ma-halo"><span></span><span></span><i></i></div>',
 css:`.ma-halo{position:relative;width:56px;height:56px}
.ma-halo span{position:absolute;inset:0;border-radius:50%;border:3px solid var(--c);animation:ma-halo-abre 1.8s ease-out infinite}
.ma-halo span:nth-child(2){animation-delay:.6s}
.ma-halo i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:var(--c)}
@keyframes ma-halo-abre{0%{transform:scale(.25);opacity:1}100%{transform:scale(1);opacity:0}}`},

{nome:"Órbita", cat:"carregando",
 html:'<div class="ma-orbita"><i></i><span></span></div>',
 css:`.ma-orbita{position:relative;width:56px;height:56px;animation:ma-orbita-gira 1.6s linear infinite}
.ma-orbita i{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:var(--c)}
.ma-orbita span{position:absolute;left:50%;top:0;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#f59e0b}
@keyframes ma-orbita-gira{to{transform:rotate(360deg)}}`},

{nome:"Pontos em círculo", cat:"carregando",
 html:'<div class="ma-roda"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>',
 css:`.ma-roda{position:relative;width:54px;height:54px}
.ma-roda span{position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:var(--c);animation:ma-roda-pisca 1s linear infinite}
.ma-roda span:nth-child(1){transform:rotate(0deg) translateY(-23px)}
.ma-roda span:nth-child(2){transform:rotate(45deg) translateY(-23px);animation-delay:.125s}
.ma-roda span:nth-child(3){transform:rotate(90deg) translateY(-23px);animation-delay:.25s}
.ma-roda span:nth-child(4){transform:rotate(135deg) translateY(-23px);animation-delay:.375s}
.ma-roda span:nth-child(5){transform:rotate(180deg) translateY(-23px);animation-delay:.5s}
.ma-roda span:nth-child(6){transform:rotate(225deg) translateY(-23px);animation-delay:.625s}
.ma-roda span:nth-child(7){transform:rotate(270deg) translateY(-23px);animation-delay:.75s}
.ma-roda span:nth-child(8){transform:rotate(315deg) translateY(-23px);animation-delay:.875s}
@keyframes ma-roda-pisca{0%{opacity:1}100%{opacity:.12}}`},

/* ---------------- PONTOS & BARRAS ---------------- */
{nome:"Três pontos pulsando", cat:"pontos",
 html:'<div class="ma-tres"><span></span><span></span><span></span></div>',
 css:`.ma-tres{display:flex;gap:9px}
.ma-tres span{width:14px;height:14px;border-radius:50%;background:var(--c);animation:ma-tres-pulsa 1s ease-in-out infinite}
.ma-tres span:nth-child(2){animation-delay:.15s}
.ma-tres span:nth-child(3){animation-delay:.3s}
@keyframes ma-tres-pulsa{0%,100%{transform:scale(.55);opacity:.45}50%{transform:scale(1.15);opacity:1}}`},

{nome:"Bolinhas quicando", cat:"pontos",
 html:'<div class="ma-quica"><span></span><span></span><span></span></div>',
 css:`.ma-quica{display:flex;gap:10px;align-items:flex-end;height:44px}
.ma-quica span{width:15px;height:15px;border-radius:50%;background:var(--c);animation:ma-quica-pula .65s ease-in-out infinite alternate}
.ma-quica span:nth-child(2){background:#f59e0b;animation-delay:.14s}
.ma-quica span:nth-child(3){background:#10b981;animation-delay:.28s}
@keyframes ma-quica-pula{from{transform:translateY(0) scale(1.12,.82)}to{transform:translateY(-26px) scale(.94,1.06)}}`},

{nome:"Onda de pontos", cat:"pontos",
 html:'<div class="ma-onda"><span></span><span></span><span></span><span></span><span></span></div>',
 css:`.ma-onda{display:flex;gap:8px;align-items:center;height:40px}
.ma-onda span{width:11px;height:11px;border-radius:50%;background:var(--c);animation:ma-onda-sobe 1.1s ease-in-out infinite}
.ma-onda span:nth-child(2){animation-delay:.1s}
.ma-onda span:nth-child(3){animation-delay:.2s}
.ma-onda span:nth-child(4){animation-delay:.3s}
.ma-onda span:nth-child(5){animation-delay:.4s}
@keyframes ma-onda-sobe{0%,100%{transform:translateY(7px);opacity:.45}50%{transform:translateY(-9px);opacity:1}}`},

{nome:"Barras de áudio", cat:"pontos",
 html:'<div class="ma-audio"><span></span><span></span><span></span><span></span><span></span></div>',
 css:`.ma-audio{display:flex;gap:5px;align-items:center;height:44px}
.ma-audio span{width:6px;height:38px;border-radius:3px;background:var(--c);animation:ma-audio-danca .8s ease-in-out infinite alternate}
.ma-audio span:nth-child(2){animation-duration:.55s}
.ma-audio span:nth-child(3){animation-duration:.95s}
.ma-audio span:nth-child(4){animation-duration:.65s}
.ma-audio span:nth-child(5){animation-duration:.85s}
@keyframes ma-audio-danca{from{transform:scaleY(.22)}to{transform:scaleY(1)}}`},

{nome:"Barra de progresso", cat:"pontos",
 html:'<div class="ma-barra"><span></span></div>',
 css:`.ma-barra{width:110px;height:12px;border-radius:99px;background:rgba(128,128,180,.25);overflow:hidden}
.ma-barra span{display:block;height:100%;width:45%;border-radius:99px;background:var(--c);animation:ma-barra-vai 1.5s ease-in-out infinite}
@keyframes ma-barra-vai{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}`},

{nome:"Barra listrada", cat:"pontos",
 html:'<div class="ma-listra"><span></span></div>',
 css:`.ma-listra{width:110px;height:14px;border-radius:99px;background:rgba(128,128,180,.22);overflow:hidden}
.ma-listra span{display:block;height:100%;border-radius:99px;background:repeating-linear-gradient(45deg,var(--c) 0 12px,rgba(255,255,255,.45) 12px 24px);background-size:34px 34px;animation:ma-listra-anda .7s linear infinite}
@keyframes ma-listra-anda{to{background-position:34px 0}}`},

{nome:"Digitando no chat", cat:"pontos",
 html:'<div class="ma-chat"><span></span><span></span><span></span></div>',
 css:`.ma-chat{display:flex;gap:6px;align-items:center;background:rgba(128,128,180,.18);padding:15px 18px;border-radius:20px 20px 20px 5px}
.ma-chat span{width:9px;height:9px;border-radius:50%;background:var(--c);animation:ma-chat-pula 1.1s ease-in-out infinite}
.ma-chat span:nth-child(2){animation-delay:.16s}
.ma-chat span:nth-child(3){animation-delay:.32s}
@keyframes ma-chat-pula{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-7px);opacity:1}}`},

{nome:"Linha que respira", cat:"pontos",
 html:'<div class="ma-respira"></div>',
 css:`.ma-respira{width:96px;height:6px;border-radius:99px;background:var(--c);animation:ma-respira-vai 1.8s ease-in-out infinite}
@keyframes ma-respira-vai{0%,100%{transform:scaleX(.35);opacity:.45}50%{transform:scaleX(1);opacity:1}}`},
/* ---------------- ÍCONES ---------------- */
{nome:"Coração batendo", cat:"icones",
 html:'<svg class="ma-coracao" viewBox="0 0 24 24" width="52" height="52"><path fill="#ef4444" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>',
 css:`.ma-coracao{animation:ma-coracao-bate 1.15s ease-in-out infinite;transform-origin:center}
@keyframes ma-coracao-bate{0%,100%{transform:scale(1)}18%{transform:scale(1.22)}34%{transform:scale(.96)}50%{transform:scale(1.14)}}`},

{nome:"Sino balançando", cat:"icones",
 html:'<svg class="ma-sino" viewBox="0 0 24 24" width="50" height="50"><path fill="var(--c)" d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5S10.5 3.17 10.5 4v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>',
 css:`.ma-sino{animation:ma-sino-balanca 1.6s ease-in-out infinite;transform-origin:50% 8%}
@keyframes ma-sino-balanca{0%,100%{transform:rotate(0)}15%{transform:rotate(17deg)}35%{transform:rotate(-14deg)}55%{transform:rotate(9deg)}75%{transform:rotate(-5deg)}}`},

{nome:"Engrenagem girando", cat:"icones",
 html:'<svg class="ma-engrenagem" viewBox="0 0 50 50" width="52" height="52"><circle cx="25" cy="25" r="15" fill="none" stroke="var(--c)" stroke-width="9" stroke-dasharray="6.5 5.3"/><circle cx="25" cy="25" r="6" fill="var(--c)"/></svg>',
 css:`.ma-engrenagem{animation:ma-engrenagem-gira 3.2s linear infinite}
@keyframes ma-engrenagem-gira{to{transform:rotate(360deg)}}`},

{nome:"Estrela brilhando", cat:"icones",
 html:'<svg class="ma-estrela" viewBox="0 0 24 24" width="52" height="52"><path fill="#f59e0b" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z"/></svg>',
 css:`.ma-estrela{animation:ma-estrela-brilha 1.8s ease-in-out infinite;transform-origin:center}
@keyframes ma-estrela-brilha{0%,100%{transform:scale(1) rotate(0);filter:brightness(1)}50%{transform:scale(1.18) rotate(14deg);filter:brightness(1.3)}}`},

{nome:"Check desenhando", cat:"icones",
 html:'<svg class="ma-check" viewBox="0 0 52 52" width="54" height="54"><circle cx="26" cy="26" r="23" fill="none" stroke="#10b981" stroke-width="4"/><path d="M15 27l8 8 15-16" fill="none" stroke="#10b981" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 css:`.ma-check path{stroke-dasharray:36;animation:ma-check-desenha 2.2s ease-in-out infinite}
@keyframes ma-check-desenha{0%{stroke-dashoffset:36}45%,80%{stroke-dashoffset:0}100%{stroke-dashoffset:-36}}`},

{nome:"Play pulsante", cat:"icones",
 html:'<div class="ma-play"><span></span></div>',
 css:`.ma-play{position:relative;width:54px;height:54px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;animation:ma-play-pulsa 1.6s ease-in-out infinite}
.ma-play span{width:0;height:0;border-left:16px solid #fff;border-top:10px solid transparent;border-bottom:10px solid transparent;margin-left:5px}
@keyframes ma-play-pulsa{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(128,128,220,.45)}50%{transform:scale(1.08);box-shadow:0 0 0 14px rgba(128,128,220,0)}}`},

{nome:"Lupa procurando", cat:"icones",
 html:'<svg class="ma-lupa" viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.5" y1="15.5" x2="21" y2="21"/></svg>',
 css:`.ma-lupa{animation:ma-lupa-busca 2.4s ease-in-out infinite}
@keyframes ma-lupa-busca{0%,100%{transform:translate(-4px,-3px)}25%{transform:translate(4px,-3px)}50%{transform:translate(4px,4px)}75%{transform:translate(-4px,4px)}}`},

{nome:"Envelope avisando", cat:"icones",
 html:'<svg class="ma-envelope" viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="var(--c)" stroke-width="1.9" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3 7l9 6.5L21 7"/></svg>',
 css:`.ma-envelope{animation:ma-envelope-pula 1.7s ease-in-out infinite}
@keyframes ma-envelope-pula{0%,100%{transform:translateY(0) rotate(0)}12%{transform:translateY(-7px) rotate(-4deg)}24%{transform:translateY(0) rotate(3deg)}36%{transform:translateY(-4px) rotate(0)}48%{transform:translateY(0)}}`},

{nome:"Seta deslizando", cat:"icones",
 html:'<svg class="ma-seta" viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="var(--c)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="19" y2="12"/><polyline points="13,5 20,12 13,19"/></svg>',
 css:`.ma-seta{animation:ma-seta-vai 1.3s ease-in-out infinite}
@keyframes ma-seta-vai{0%,100%{transform:translateX(-7px);opacity:.45}50%{transform:translateX(7px);opacity:1}}`},

{nome:"Download caindo", cat:"icones",
 html:'<svg class="ma-download" viewBox="0 0 24 24" width="50" height="50" fill="none" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><g class="ma-download-seta"><line x1="12" y1="3" x2="12" y2="14"/><polyline points="6,9 12,15 18,9"/></g><path d="M4 19h16"/></svg>',
 css:`.ma-download-seta{animation:ma-download-cai 1.4s ease-in-out infinite}
@keyframes ma-download-cai{0%,100%{transform:translateY(-2.5px)}55%{transform:translateY(2.5px)}}`},

/* ---------------- SINAIS & TEMPO ---------------- */
{nome:"Relógio girando", cat:"sinais",
 html:'<div class="ma-relogio"><span class="ma-relogio-h"></span><span class="ma-relogio-m"></span><i></i></div>',
 css:`.ma-relogio{position:relative;width:54px;height:54px;border-radius:50%;border:4px solid var(--c)}
.ma-relogio span{position:absolute;left:50%;bottom:50%;border-radius:99px;background:var(--c);transform-origin:bottom center}
.ma-relogio-h{width:5px;height:14px;margin-left:-2.5px;animation:ma-relogio-gira 6s linear infinite}
.ma-relogio-m{width:4px;height:20px;margin-left:-2px;opacity:.65;animation:ma-relogio-gira 1.5s linear infinite}
.ma-relogio i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:var(--c)}
@keyframes ma-relogio-gira{to{transform:rotate(360deg)}}`},

{nome:"Wi-Fi pulsando", cat:"sinais",
 html:'<svg class="ma-wifi" viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round"><path class="ma-wifi-3" d="M2.5 9a15 15 0 0 1 19 0"/><path class="ma-wifi-2" d="M5.8 12.6a10 10 0 0 1 12.4 0"/><path class="ma-wifi-1" d="M9.2 16a5 5 0 0 1 5.6 0"/><circle cx="12" cy="19.4" r="1.6" fill="var(--c)" stroke="none"/></svg>',
 css:`.ma-wifi path{animation:ma-wifi-pisca 1.6s ease-in-out infinite}
.ma-wifi .ma-wifi-2{animation-delay:.22s}
.ma-wifi .ma-wifi-3{animation-delay:.44s}
@keyframes ma-wifi-pisca{0%,100%{opacity:.18}45%{opacity:1}}`},

{nome:"Sinal de celular", cat:"sinais",
 html:'<div class="ma-sinal"><span></span><span></span><span></span><span></span></div>',
 css:`.ma-sinal{display:flex;gap:5px;align-items:flex-end;height:42px}
.ma-sinal span{width:9px;border-radius:3px;background:var(--c);transform-origin:bottom;animation:ma-sinal-sobe 1.6s ease-in-out infinite}
.ma-sinal span:nth-child(1){height:13px}
.ma-sinal span:nth-child(2){height:21px;animation-delay:.18s}
.ma-sinal span:nth-child(3){height:30px;animation-delay:.36s}
.ma-sinal span:nth-child(4){height:40px;animation-delay:.54s}
@keyframes ma-sinal-sobe{0%,100%{transform:scaleY(.35);opacity:.4}45%{transform:scaleY(1);opacity:1}}`},

{nome:"Bateria carregando", cat:"sinais",
 html:'<div class="ma-bateria"><span></span></div>',
 css:`.ma-bateria{position:relative;width:64px;height:32px;border:3px solid var(--c);border-radius:9px;padding:3px}
.ma-bateria::after{content:"";position:absolute;right:-10px;top:50%;transform:translateY(-50%);width:5px;height:14px;border-radius:0 4px 4px 0;background:var(--c)}
.ma-bateria span{display:block;height:100%;border-radius:4px;background:#10b981;animation:ma-bateria-enche 2.2s ease-in-out infinite}
@keyframes ma-bateria-enche{0%{width:8%}70%,100%{width:100%}}`},

{nome:"Sol girando", cat:"sinais",
 html:'<svg class="ma-sol" viewBox="0 0 24 24" width="54" height="54" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.4" fill="#f59e0b" stroke="none"/><g class="ma-sol-raios"><line x1="12" y1="1.8" x2="12" y2="4.4"/><line x1="12" y1="19.6" x2="12" y2="22.2"/><line x1="1.8" y1="12" x2="4.4" y2="12"/><line x1="19.6" y1="12" x2="22.2" y2="12"/><line x1="4.8" y1="4.8" x2="6.6" y2="6.6"/><line x1="17.4" y1="17.4" x2="19.2" y2="19.2"/><line x1="19.2" y1="4.8" x2="17.4" y2="6.6"/><line x1="6.6" y1="17.4" x2="4.8" y2="19.2"/></g></svg>',
 css:`.ma-sol-raios{transform-origin:center;animation:ma-sol-gira 7s linear infinite}
@keyframes ma-sol-gira{to{transform:rotate(360deg)}}`},

{nome:"Lua flutuando", cat:"sinais",
 html:'<svg class="ma-lua" viewBox="0 0 24 24" width="50" height="50"><path fill="var(--c)" d="M20.6 14.2A8.6 8.6 0 1 1 9.8 3.4a7 7 0 0 0 10.8 10.8z"/><circle class="ma-lua-estrela" cx="18.6" cy="4.6" r="1.5" fill="#f59e0b"/></svg>',
 css:`.ma-lua{animation:ma-lua-flutua 2.6s ease-in-out infinite}
.ma-lua-estrela{animation:ma-lua-pisca 1.3s ease-in-out infinite}
@keyframes ma-lua-flutua{0%,100%{transform:translateY(3px) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}
@keyframes ma-lua-pisca{0%,100%{opacity:.25}50%{opacity:1}}`},

{nome:"Radar varrendo", cat:"sinais",
 html:'<div class="ma-radar"><span></span><i></i></div>',
 css:`.ma-radar{position:relative;width:58px;height:58px;border-radius:50%;border:3px solid var(--c);overflow:hidden;background:radial-gradient(circle,transparent 32%,rgba(128,128,220,.18) 33%,transparent 34%,transparent 62%,rgba(128,128,220,.18) 63%,transparent 64%)}
.ma-radar span{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(128,128,220,.55),transparent 22%);animation:ma-radar-gira 2.2s linear infinite}
.ma-radar i{position:absolute;left:64%;top:30%;width:8px;height:8px;border-radius:50%;background:#ef4444;animation:ma-radar-ponto 2.2s ease-in-out infinite}
@keyframes ma-radar-gira{to{transform:rotate(360deg)}}
@keyframes ma-radar-ponto{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.2)}}`},

{nome:"Localização pulsando", cat:"sinais",
 html:'<div class="ma-local"><svg viewBox="0 0 24 24" width="44" height="44"><path fill="#ef4444" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg><span></span></div>',
 css:`.ma-local{position:relative;display:flex;flex-direction:column;align-items:center}
.ma-local svg{animation:ma-local-pula 1.3s ease-in-out infinite}
.ma-local span{width:30px;height:9px;margin-top:-3px;border-radius:50%;background:rgba(239,68,68,.35);animation:ma-local-sombra 1.3s ease-in-out infinite}
@keyframes ma-local-pula{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes ma-local-sombra{0%,100%{transform:scaleX(1);opacity:.8}50%{transform:scaleX(.55);opacity:.4}}`},
/* ---------------- FORMAS ---------------- */
{nome:"Quadrado que vira círculo", cat:"formas",
 html:'<div class="ma-morfose"></div>',
 css:`.ma-morfose{width:46px;height:46px;background:var(--c);animation:ma-morfose-vira 2.4s ease-in-out infinite}
@keyframes ma-morfose-vira{0%{border-radius:8px;transform:rotate(0)}50%{border-radius:50%;transform:rotate(180deg) scale(.86)}100%{border-radius:8px;transform:rotate(360deg)}}`},

{nome:"Triângulo girando", cat:"formas",
 html:'<div class="ma-triangulo"></div>',
 css:`.ma-triangulo{width:52px;height:48px;background:var(--c);clip-path:polygon(50% 0,100% 100%,0 100%);animation:ma-triangulo-gira 2.6s ease-in-out infinite}
@keyframes ma-triangulo-gira{0%{transform:rotate(0)}50%{transform:rotate(180deg) scale(.88)}100%{transform:rotate(360deg)}}`},

{nome:"Losango pulsante", cat:"formas",
 html:'<div class="ma-losango"><span></span></div>',
 css:`.ma-losango{position:relative;width:52px;height:52px}
.ma-losango::before,.ma-losango span{content:"";position:absolute;inset:7px;background:var(--c);transform:rotate(45deg);border-radius:7px}
.ma-losango span{inset:0;opacity:.35;animation:ma-losango-abre 1.6s ease-out infinite}
@keyframes ma-losango-abre{0%{transform:rotate(45deg) scale(.65);opacity:.55}100%{transform:rotate(45deg) scale(1.25);opacity:0}}`},

{nome:"Bolha orgânica", cat:"formas",
 html:'<div class="ma-bolha"></div>',
 css:`.ma-bolha{width:56px;height:56px;background:var(--c);animation:ma-bolha-mexe 3.4s ease-in-out infinite}
@keyframes ma-bolha-mexe{0%,100%{border-radius:58% 42% 55% 45%/52% 58% 42% 48%}33%{border-radius:42% 58% 40% 60%/60% 42% 58% 40%}66%{border-radius:52% 48% 62% 38%/42% 55% 45% 58%}}`},

{nome:"Cartão virando 3D", cat:"formas",
 html:'<div class="ma-virar"><span class="ma-virar-frente"></span><span class="ma-virar-verso"></span></div>',
 css:`.ma-virar{position:relative;width:46px;height:58px;transform-style:preserve-3d;animation:ma-virar-gira 2.6s ease-in-out infinite}
.ma-virar span{position:absolute;inset:0;border-radius:10px;backface-visibility:hidden}
.ma-virar-frente{background:var(--c)}
.ma-virar-verso{background:#f59e0b;transform:rotateY(180deg)}
@keyframes ma-virar-gira{0%{transform:rotateY(0)}50%{transform:rotateY(180deg)}100%{transform:rotateY(360deg)}}`},

{nome:"Círculos se encontrando", cat:"formas",
 html:'<div class="ma-encontro"><span></span><span></span></div>',
 css:`.ma-encontro{position:relative;width:86px;height:44px}
.ma-encontro span{position:absolute;top:2px;width:40px;height:40px;border-radius:50%;opacity:.75;mix-blend-mode:multiply}
.ma-encontro span:first-child{left:0;background:var(--c);animation:ma-encontro-a 1.8s ease-in-out infinite}
.ma-encontro span:last-child{right:0;background:#f59e0b;animation:ma-encontro-b 1.8s ease-in-out infinite}
@keyframes ma-encontro-a{0%,100%{transform:translateX(0)}50%{transform:translateX(23px)}}
@keyframes ma-encontro-b{0%,100%{transform:translateX(0)}50%{transform:translateX(-23px)}}`},

{nome:"Zigue-zague desenhando", cat:"formas",
 html:'<svg class="ma-zigue" viewBox="0 0 100 34" width="104" height="36"><polyline points="2,26 18,8 34,26 50,8 66,26 82,8 98,26" fill="none" stroke="var(--c)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 css:`.ma-zigue polyline{stroke-dasharray:150;animation:ma-zigue-desenha 2.4s ease-in-out infinite}
@keyframes ma-zigue-desenha{0%{stroke-dashoffset:150}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:-150}}`},

{nome:"Confete caindo", cat:"formas",
 html:'<div class="ma-confete"><span></span><span></span><span></span><span></span><span></span><span></span></div>',
 css:`.ma-confete{position:relative;width:96px;height:62px;overflow:hidden}
.ma-confete span{position:absolute;top:-12px;width:8px;height:13px;border-radius:2px;animation:ma-confete-cai 2s linear infinite}
.ma-confete span:nth-child(1){left:6px;background:#ef4444}
.ma-confete span:nth-child(2){left:24px;background:var(--c);animation-delay:.35s}
.ma-confete span:nth-child(3){left:42px;background:#f59e0b;animation-delay:.7s}
.ma-confete span:nth-child(4){left:58px;background:#10b981;animation-delay:.18s}
.ma-confete span:nth-child(5){left:74px;background:#ec4899;animation-delay:.55s}
.ma-confete span:nth-child(6){left:88px;background:#0ea5e9;animation-delay:.9s}
@keyframes ma-confete-cai{0%{transform:translateY(0) rotate(0);opacity:1}85%{opacity:1}100%{transform:translateY(82px) rotate(340deg);opacity:0}}`},

/* ---------------- TOQUE & TEXTO ---------------- */
{nome:"Toque na tela", cat:"toque",
 html:'<div class="ma-toque"><span></span><span></span><i></i></div>',
 css:`.ma-toque{position:relative;width:58px;height:58px}
.ma-toque span{position:absolute;inset:0;border-radius:50%;border:3px solid var(--c);animation:ma-toque-abre 1.7s ease-out infinite}
.ma-toque span:nth-child(2){animation-delay:.55s}
.ma-toque i{position:absolute;left:50%;top:50%;width:16px;height:16px;margin:-8px;border-radius:50%;background:var(--c);animation:ma-toque-aperto 1.7s ease-in-out infinite}
@keyframes ma-toque-abre{0%{transform:scale(.3);opacity:.9}100%{transform:scale(1.05);opacity:0}}
@keyframes ma-toque-aperto{0%,100%{transform:scale(1)}30%{transform:scale(.72)}}`},

{nome:"Cursor clicando", cat:"toque",
 html:'<div class="ma-cursor"><svg viewBox="0 0 24 24" width="40" height="40"><path fill="#171b2e" stroke="#fff" stroke-width="1.4" d="M5 2.5l14 8-6.2 1.8L10 19z"/></svg><span></span></div>',
 css:`.ma-cursor{position:relative;width:56px;height:56px;display:flex;align-items:center;justify-content:center}
.ma-cursor svg{position:relative;z-index:2;animation:ma-cursor-aperto 1.5s ease-in-out infinite;transform-origin:30% 20%}
.ma-cursor span{position:absolute;left:6px;top:4px;width:30px;height:30px;border-radius:50%;border:3px solid var(--c);animation:ma-cursor-onda 1.5s ease-out infinite}
@keyframes ma-cursor-aperto{0%,100%{transform:scale(1)}35%{transform:scale(.84)}55%{transform:scale(1.04)}}
@keyframes ma-cursor-onda{0%,30%{transform:scale(.35);opacity:0}45%{opacity:.9}100%{transform:scale(1.5);opacity:0}}`},

{nome:"Texto digitando", cat:"toque",
 html:'<div class="ma-digitando">Olá, mundo!</div>',
 css:`.ma-digitando{font:700 21px/1.3 monospace;white-space:nowrap;overflow:hidden;width:11ch;border-right:3px solid var(--c);animation:ma-digitando-escreve 3.2s steps(11) infinite,ma-digitando-cursor .7s step-end infinite}
@keyframes ma-digitando-escreve{0%{width:0}55%,85%{width:11ch}100%{width:0}}
@keyframes ma-digitando-cursor{0%,100%{border-color:var(--c)}50%{border-color:transparent}}`},

{nome:"Letras ondulando", cat:"toque",
 html:'<div class="ma-letras"><span>V</span><span>I</span><span>V</span><span>O</span><span>!</span></div>',
 css:`.ma-letras{display:flex;gap:2px;font:800 30px/1.2 sans-serif;color:var(--c)}
.ma-letras span{animation:ma-letras-pula 1.1s ease-in-out infinite}
.ma-letras span:nth-child(2){animation-delay:.1s}
.ma-letras span:nth-child(3){animation-delay:.2s}
.ma-letras span:nth-child(4){animation-delay:.3s}
.ma-letras span:nth-child(5){animation-delay:.4s;color:#f59e0b}
@keyframes ma-letras-pula{0%,100%{transform:translateY(0)}50%{transform:translateY(-11px)}}`},

{nome:"Role para baixo", cat:"toque",
 html:'<div class="ma-rolar"><span></span><span></span></div>',
 css:`.ma-rolar{display:flex;flex-direction:column;align-items:center;gap:1px}
.ma-rolar span{width:24px;height:24px;border-right:5px solid var(--c);border-bottom:5px solid var(--c);transform:rotate(45deg);animation:ma-rolar-desce 1.5s ease-in-out infinite}
.ma-rolar span:nth-child(2){animation-delay:.22s}
@keyframes ma-rolar-desce{0%,100%{opacity:.15;translate:0 -4px}50%{opacity:1;translate:0 5px}}`},

{nome:"Interruptor liga e desliga", cat:"toque",
 html:'<div class="ma-interruptor"><span></span></div>',
 css:`.ma-interruptor{width:68px;height:38px;border-radius:99px;padding:4px;background:#c3c9e2;animation:ma-interruptor-fundo 2.4s ease-in-out infinite}
.ma-interruptor span{display:block;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 2px 7px rgba(0,0,0,.25);animation:ma-interruptor-bolinha 2.4s ease-in-out infinite}
@keyframes ma-interruptor-fundo{0%,38%{background:#c3c9e2}55%,92%{background:#10b981}100%{background:#c3c9e2}}
@keyframes ma-interruptor-bolinha{0%,38%{transform:translateX(0)}55%,92%{transform:translateX(30px)}100%{transform:translateX(0)}}`}
];

/* injeta o CSS de todos os modelos na página */
var folha = document.createElement("style");
folha.textContent = MODELOS.map(function(m){ return m.css; }).join("\n");
document.head.appendChild(folha);

var grade = document.getElementById("grade");
var busca = document.getElementById("busca");
var contagem = document.getElementById("contagem");
var categoriaAtual = "todos";
var corAtual = "#6c5ce7";

function semAcento(s){
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
}

function codigoDoModelo(m){
  var css = m.css.split("var(--c)").join(corAtual);
  return "<!-- " + m.nome + " — Micro-animações para Site -->\n" +
         m.html + "\n<style>\n" + css + "\n</" + "style>";
}

function mostrarToast(msg){
  var t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(mostrarToast._t);
  mostrarToast._t = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}

function copiar(texto, botao, nome){
  function sucesso(){
    var antes = botao.innerHTML;
    botao.classList.add("done");
    botao.innerHTML = "✓ Copiado!";
    mostrarToast("Código de “" + nome + "” copiado. É só colar no seu site!");
    setTimeout(function(){ botao.classList.remove("done"); botao.innerHTML = antes; }, 2200);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(texto).then(sucesso, function(){ copiarManual(texto, sucesso); });
  } else {
    copiarManual(texto, sucesso);
  }
}
function copiarManual(texto, sucesso){
  var ta = document.createElement("textarea");
  ta.value = texto;
  ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); sucesso(); }
  catch(e){ mostrarToast("Não consegui copiar automaticamente neste navegador."); }
  document.body.removeChild(ta);
}

function desenhar(){
  var termo = semAcento(busca.value.trim());
  var visiveis = MODELOS.filter(function(m){
    var naCategoria = categoriaAtual === "todos" || m.cat === categoriaAtual;
    var noTermo = !termo || semAcento(m.nome).indexOf(termo) !== -1 || semAcento(CAT_NOME[m.cat]).indexOf(termo) !== -1;
    return naCategoria && noTermo;
  });
  grade.innerHTML = "";
  if (!visiveis.length) {
    var vazio = document.createElement("div");
    vazio.className = "empty";
    vazio.textContent = "Nenhuma animação encontrada para essa busca. Tente outro nome, como “coração” ou “anel”.";
    grade.appendChild(vazio);
  }
  visiveis.forEach(function(m){
    var card = document.createElement("article");
    card.className = "card";
    var preview = document.createElement("div");
    preview.className = "preview";
    preview.innerHTML = m.html;
    var corpo = document.createElement("div");
    corpo.className = "card-body";
    var nome = document.createElement("div");
    nome.className = "card-name";
    nome.textContent = m.nome;
    var cat = document.createElement("div");
    cat.className = "card-cat";
    cat.textContent = CAT_NOME[m.cat];
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copiar código';
    btn.setAttribute("aria-label", "Copiar código da animação " + m.nome);
    btn.addEventListener("click", function(){ copiar(codigoDoModelo(m), btn, m.nome); });
    corpo.appendChild(nome);
    corpo.appendChild(cat);
    corpo.appendChild(btn);
    card.appendChild(preview);
    card.appendChild(corpo);
    grade.appendChild(card);
  });
  contagem.textContent = visiveis.length === MODELOS.length
    ? "Mostrando as " + MODELOS.length + " animações"
    : "Mostrando " + visiveis.length + " de " + MODELOS.length + " animações";
}

/* filtros por categoria */
var filtrosEl = document.getElementById("filtros");
CATEGORIAS.forEach(function(c){
  var qtd = c.id === "todos" ? MODELOS.length : MODELOS.filter(function(m){ return m.cat === c.id; }).length;
  var b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.innerHTML = c.nome + '<span class="n">' + qtd + "</span>";
  b.setAttribute("aria-pressed", c.id === "todos" ? "true" : "false");
  b.addEventListener("click", function(){
    categoriaAtual = c.id;
    filtrosEl.querySelectorAll(".chip").forEach(function(x){ x.setAttribute("aria-pressed","false"); });
    b.setAttribute("aria-pressed","true");
    desenhar();
  });
  filtrosEl.appendChild(b);
});

busca.addEventListener("input", desenhar);

/* cores */
var CORES = [
  {hex:"#6c5ce7", nome:"Roxo"},
  {hex:"#2563eb", nome:"Azul"},
  {hex:"#0ea5e9", nome:"Azul claro"},
  {hex:"#10b981", nome:"Verde"},
  {hex:"#f59e0b", nome:"Laranja"},
  {hex:"#ef4444", nome:"Vermelho"},
  {hex:"#ec4899", nome:"Rosa"}
];
var coresEl = document.getElementById("cores");
CORES.forEach(function(cor, i){
  var b = document.createElement("button");
  b.type = "button";
  b.className = "swatch";
  b.style.background = cor.hex;
  b.style.color = cor.hex;
  b.title = cor.nome;
  b.setAttribute("aria-label", "Usar a cor " + cor.nome);
  b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
  b.addEventListener("click", function(){
    corAtual = cor.hex;
    document.documentElement.style.setProperty("--c", cor.hex);
    coresEl.querySelectorAll(".swatch").forEach(function(x){ x.setAttribute("aria-pressed","false"); });
    b.setAttribute("aria-pressed","true");
    mostrarToast("Cor " + cor.nome.toLowerCase() + " aplicada — o código copiado já sai nessa cor.");
  });
  coresEl.appendChild(b);
});

/* tema claro/escuro */
var btnTema = document.getElementById("btn-tema");
function atualizarTema(){
  var escuro = document.documentElement.getAttribute("data-theme") === "dark";
  document.getElementById("tema-texto").textContent = escuro ? "Claro" : "Escuro";
  document.getElementById("tema-icone").textContent = escuro ? "☀" : "☾";
}
btnTema.addEventListener("click", function(){
  var escuro = document.documentElement.getAttribute("data-theme") === "dark";
  document.documentElement.setAttribute("data-theme", escuro ? "light" : "dark");
  atualizarTema();
});
atualizarTema();

/* pausar / retomar */
var btnPausar = document.getElementById("btn-pausar");
function atualizarPausa(){
  var pausado = document.body.classList.contains("paused");
  document.getElementById("pausar-texto").textContent = pausado ? "Retomar" : "Pausar";
  document.getElementById("pausar-icone").textContent = pausado ? "▶" : "❚❚";
  btnPausar.setAttribute("aria-pressed", pausado ? "true" : "false");
}
btnPausar.addEventListener("click", function(){
  document.body.classList.toggle("paused");
  atualizarPausa();
});
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.classList.add("paused");
}
atualizarPausa();

desenhar();
