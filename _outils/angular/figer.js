/* Dans la page : copie l'écran d'une application qui tourne en un dessin fixe, pour le montrer sous un exemple de la théorie.
   Un bouton, un champ, un lien deviennent de simples textes encadrés ; les couleurs et les cadres posés par l'application sont recopiés.
   Sert à fabriquer les leçons, et à _check_navigateur.js pour vérifier que le dessin dit toujours la même chose que le vrai. */
module.exports = function figer(W, adresse) {
  const D = W.document, net = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), BLOC = /^(DIV|P|UL|OL|LI|TABLE|THEAD|TBODY|TR|TH|TD|PRE|BLOCKQUOTE)$/;
  const PROPS = ["color", "background-color", "font-weight", "font-style", "text-decoration-line", "border-left-color", "border-left-width", "border-top-width", "border-radius", "padding-left", "padding-top", "display", "gap", "text-align", "opacity"];
  const temoins = {}, temoin = t => { if (!temoins[t]) { const e = D.createElement(t); D.body.append(e); const s = W.getComputedStyle(e); temoins[t] = Object.fromEntries(PROPS.map(p => [p, s.getPropertyValue(p)])); e.remove(); } return temoins[t]; };
  const HERITE = /^(color|font|text-align)/;
  function style(e) {
    const s = W.getComputedStyle(e), t = temoin(e.tagName), parent = W.getComputedStyle(e.parentElement), v = p => s.getPropertyValue(p), S = [];
    const change = p => v(p) !== t[p] && !(HERITE.test(p) && v(p) === parent.getPropertyValue(p));
    ["color", "background-color", "font-weight", "font-style", "text-align", "opacity"].forEach(p => { if (change(p) && !(e.disabled && /color/.test(p))) S.push(p + ":" + v(p)); });
    if (change("text-decoration-line")) S.push("text-decoration:" + v("text-decoration-line"));
    if (parseFloat(v("border-top-width")) && change("border-top-width")) S.push("border:" + v("border-top-width") + " " + v("border-top-style") + " " + v("border-top-color"));
    else if (parseFloat(v("border-left-width")) && change("border-left-width")) S.push("border-left:" + v("border-left-width") + " " + v("border-left-style") + " " + v("border-left-color"));
    if (change("border-radius")) S.push("border-radius:" + v("border-radius"));
    if (change("padding-left") || change("padding-top")) S.push("padding:" + v("padding"));
    if (/flex|grid/.test(v("display"))) S.push("display:" + v("display"), "gap:" + (v("gap") === "normal" ? "0" : v("gap")), "flex-wrap:wrap", "align-items:" + v("align-items"));
    return S.length ? ' style="' + S.join(";").replace(/"/g, "'") + '"' : "";
  }
  function faire(n) {
    if (n.nodeType === 3) return net(n.data.replace(/\s+/g, " "));
    if (n.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|OPTION)$/.test(n.tagName) || W.getComputedStyle(n).display === "none") return "";
    const t = n.tagName, dedans = [...n.childNodes].map(faire).join("").trim() ? [...n.childNodes].map(faire).join("") : "", s = style(n), h = t.match(/^H([1-6])$/);
    if (t === "APP-ROOT") return dedans;
    if (h) return '<span class="at-t' + Math.min(3, h[1]) + '"' + s + ">" + dedans + "</span>";
    if (t === "BUTTON") return '<span class="at-b' + (n.disabled ? " gris" : "") + '"' + s + ">" + dedans + "</span> ";
    if (t === "INPUT" && /checkbox|radio/.test(n.type)) return n.type === "radio" ? (n.checked ? "◉ " : "○ ") : (n.checked ? "☑ " : "☐ ");
    if (t === "INPUT" || t === "TEXTAREA") return '<span class="at-champ' + (n.value ? "" : " vide") + '">' + net(n.value || n.placeholder || "") + "</span> ";
    if (t === "SELECT") return '<span class="at-champ">' + net(n.selectedOptions[0] ? n.selectedOptions[0].text : "") + " ▾</span> ";
    if (t === "A") return '<span class="at-lien"' + s + ">" + dedans + "</span>";
    if (t === "IMG") return '<span class="at-img">' + net(n.alt) + "</span>";
    if (t === "BR") return "<br>";
    if (BLOC.test(t)) return "<" + t.toLowerCase() + s + ">" + dedans + "</" + t.toLowerCase() + ">";
    if (W.getComputedStyle(n).display !== "inline" || n.querySelector("p,div,ul,table,h1,h2,h3,h4,article,section,li")) return dedans ? "<div" + s + ">" + dedans + "</div>" : "";
    return s ? "<span" + s + ">" + dedans + "</span>" : dedans;
  }
  return (adresse ? '<span class="at-adresse">http://localhost:4200' + net(adresse) + "</span>" : "") + [...D.body.childNodes].map(faire).join("").replace(/\s+/g, " ").replace(/<div>((?:(?!<\/?div).)*)<\/div>/g, "$1").trim();
};
