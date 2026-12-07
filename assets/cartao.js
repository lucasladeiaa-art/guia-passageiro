(function () {
  'use strict';
  var cartao = document.querySelector('.cartao');
  if (!cartao) return;
  var caixa = document.createElement('div');
  caixa.className = 'cartao-acoes';
  function texto() {
    var t = (cartao.querySelector('.cartao-titulo') || {}).textContent || document.title;
    var out = [t.trim()];
    cartao.querySelectorAll('.cartao-sec').forEach(function (s) {
      out.push('', s.textContent.trim());
      var l = s.nextElementSibling;
      if (!l) return;
      l.querySelectorAll('li').forEach(function (li, i) {
        out.push((l.tagName === 'OL' ? (i + 1) + '. ' : '- ') + li.textContent.trim());
      });
    });
    out.push('', location.href.split('#')[0]);
    return out.join('\n');
  }
  function botao(rotulo, acao) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = rotulo;
    b.addEventListener('click', function () { acao(b, rotulo); });
    caixa.appendChild(b);
  }
  if (navigator.share) {
    botao('Compartilhar', function () {
      navigator.share({ title: document.title, text: texto() }).catch(function () {});
    });
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    botao('Copiar passos', function (b, r) {
      navigator.clipboard.writeText(texto()).then(function () {
        b.textContent = 'Copiado';
        setTimeout(function () { b.textContent = r; }, 2000);
      }).catch(function () {});
    });
  }
  botao('Salvar em PDF', function () { window.print(); });
  cartao.parentNode.insertBefore(caixa, cartao.nextSibling);
})();
