/* =====================================================================
   PROMOÇÃO DE ANO NOVO DO KIT (aviso que abre quando a pessoa entra)
   O prazo é igual para todo mundo e o aviso some sozinho quando acaba.
   IMPORTANTE: depois de FIM, suba o preço do Kit na Kiwify e nas páginas
   para o valor de DEPOIS. O aviso promete isso ao cliente.
   ===================================================================== */
window.PROMO = {
  ligada: true,
  fim: "2027-01-06T23:59:59-03:00",
  fimTexto: "6 de janeiro",
  preco: "R$ 47",
  depois: "R$ 67"
};

/* ===== Não precisa mexer daqui para baixo ===== */
(function () {
  var P = window.PROMO, fim = new Date(P.fim).getTime();
  var kit = location.pathname.indexOf("/kit-completo") > -1;
  var url = (window.CHECKOUT || {}).kit;
  if (!P.ligada || !url || url === "#" || Date.now() >= fim) return;
  try { if (sessionStorage.getItem("promo-vista")) return; } catch (e) {}

  function falta() {
    var s = Math.max(0, Math.floor((fim - Date.now()) / 1000)), d = Math.floor(s / 86400);
    var z = function (n) { return (n < 10 ? "0" : "") + n; };
    return (d ? d + (d > 1 ? " dias e " : " dia e ") : "") + z(Math.floor(s % 86400 / 3600)) + ":" + z(Math.floor(s % 3600 / 60)) + ":" + z(s % 60);
  }
  function abrir() {
    var css = document.createElement("style");
    css.textContent = "#promo{border:0;padding:0;width:min(400px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;border-radius:24px;background:#fff;color:#221a14;text-align:center;font:500 17px/1.45 Figtree,system-ui,sans-serif;box-shadow:0 24px 70px rgba(0,0,0,.5)}#promo::backdrop{background:rgba(15,10,6,.72)}#promo .c{background:#1b1510;color:#ffe3a0;padding:20px 56px 14px;font-weight:800}#promo .c b{display:block;color:#fff;font-size:25px;line-height:1.15}#promo .m{padding:18px 22px 20px}#promo img{width:210px;margin:0 auto 10px}#promo .p{font-size:46px;font-weight:900;line-height:1;color:#178a40;margin:8px 0}#promo .t{font-weight:800;font-variant-numeric:tabular-nums;margin:12px 0 16px}#promo .x{position:absolute;top:8px;right:8px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:22px;cursor:pointer}#promo .n{border:0;background:none;color:#6b5d52;font:600 16px Figtree,sans-serif;text-decoration:underline;min-height:44px;margin-top:10px;cursor:pointer}";
    document.head.appendChild(css);
    var d = document.createElement("dialog"); d.id = "promo"; d.setAttribute("aria-labelledby", "promo-t");
    d.innerHTML = '<div class="c"><b id="promo-t">Promoção de Ano Novo</b>até ' + P.fimTexto + '</div><button class="x" type="button" aria-label="Fechar">✕</button><div class="m"><img src="../img/kit-produto.webp" alt="Kit Completo Unidos em Cristo"><p>' + (kit ? "Kit Completo com 5 materiais e o bônus “Atrasou? Retome aqui”" : "Leve este e mais 4 materiais no Kit Completo") + '</p><p class="p">' + P.preco + '</p><p>A partir de 7 de janeiro, o kit passa para ' + P.depois + '.</p><p class="t">Termina em <span></span></p><a class="cta" href="#">QUERO POR ' + P.preco + '</a><button class="n" type="button">Agora não, quero ver a página</button></div>';
    document.body.appendChild(d);
    var a = d.querySelector(".cta"), t = d.querySelector(".t span"), u = new URL(url);
    new URLSearchParams(location.search).forEach(function (v, k) { u.searchParams.set(k, v); });
    a.href = u;
    var r = setInterval(tic, 1000);
    function tic() { if (Date.now() >= fim) d.close(); else t.textContent = falta(); }
    tic();
    d.addEventListener("close", function () { clearInterval(r); d.remove(); });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest(".x,.n")) d.close(); });
    d.showModal();
    try { sessionStorage.setItem("promo-vista", "1"); } catch (e) {}
  }
  setTimeout(abrir, 1500);
})();
