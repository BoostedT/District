(function () {
  const S = window.SITE;
  const ST = S.store;
  const { esc, icon } = window.UI;
  const fmt = (n) => Number(n).toLocaleString("en-US");

  const catIcon = { bundle: "trophy", vehicle: "bolt", aircraft: "bolt", item: "trophy", weapon: "police", item: "mechanic", other: "staff" };
  const RARITY = { common: "Common", rare: "Rare", epic: "Epic", legendary: "Legendary" };

  // --- Credit packs ------------------------------------------------------------
  document.getElementById("packGrid").innerHTML = ST.creditPacks
    .map((p) => {
      const link = p.url || ST.buyUrl;
      const tag = link ? "a" : "div";
      const attrs = link ? ` href="${esc(link)}" target="_blank" rel="noopener"` : "";
      return `<${tag} class="pack"${attrs}>
        <span class="pack-price">${esc(ST.currency)}${esc(p.price)}</span>
        <strong>${fmt(p.credits)} credits</strong>
        ${p.bonus ? `<span class="pack-bonus">+${fmt(p.bonus)} bonus</span>` : ""}
      </${tag}>`;
    })
    .join("");

  // --- Product tabs ------------------------------------------------------------
  const card = (p) => {
    const link = p.buy ? ST.buyUrl : "";
    const tag = link ? "a" : "article";
    const attrs = link ? ` href="${esc(link)}" target="_blank" rel="noopener"` : "";
    return `
    <${tag} class="product r-${esc(p.rarity)}${link ? " buyable" : ""}"${attrs}>
      <div class="product-art${p.square ? " sq" : ""}">${
        p.image
          ? `<img src="assets/store/${esc(p.image)}" alt="" loading="lazy">`
          : `<div class="product-ph">${icon(catIcon[p.cat])}</div>`
      }</div>
      <span class="rarity">${esc(p.tier || RARITY[p.rarity] || "")}</span>
      <h3>${esc(p.name)}${p.count > 1 ? ` <span class="muted">×${p.count}</span>` : ""}</h3>
      ${p.text ? `<p class="muted small">${esc(p.text)}</p>` : ""}
      ${p.warn ? `<p class="product-warn"><strong>⚠ Warning:</strong> ${esc(p.warn)}</p>` : ""}
      ${p.contents ? `<ul class="contents">${p.contents.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}
      <div class="price">${p.price ? esc(p.price) : `${fmt(p.cost)} <small>credits</small>`}</div>
      ${link ? `<span class="buy-cta">Buy on Tebex →</span>` : ""}
    </${tag}>`;
  };

  const tabs = document.getElementById("storeTabs");
  const body = document.getElementById("storeBody");
  const cats = ST.categories.filter((c) => ST.products.some((p) => p.cat === c.id));

  const show = (id) => {
    const c = cats.find((x) => x.id === id) || cats[0];
    tabs.querySelectorAll("button").forEach((b) => b.setAttribute("aria-selected", b.dataset.id === c.id));
    body.innerHTML = `<p class="muted store-blurb">${esc(c.blurb)}</p><div class="product-grid">${ST.products.filter((p) => p.cat === c.id).map(card).join("")}</div>`;
    history.replaceState(null, "", `#${c.id}`);
  };

  tabs.innerHTML = cats
    .map((c) => `<button role="tab" data-id="${esc(c.id)}">${esc(c.name)} <span>${ST.products.filter((p) => p.cat === c.id).length}</span></button>`)
    .join("");
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) show(b.dataset.id);
  });
  show(location.hash.slice(1));

  // --- VIP table -----------------------------------------------------------------
  const cell = (v) => (v === "check" ? `<span class="vip-yes">${icon("check")}</span>` : v === "x" ? `<span class="vip-no">–</span>` : `<strong>${esc(v)}</strong>`);
  const vip = ST.vip;
  document.getElementById("vipTable").innerHTML = `
    <table class="vip">
      <thead><tr><th></th>${vip.tiers
        .map(
          (t) => `<th style="--tier:${esc(t.color)}"><span class="vip-name">${esc(t.name)}</span><span class="vip-price">${esc(t.price)}</span>${
            t.comingSoon ? `<span class="vip-soon">Coming soon</span>` : t.url ? `<a class="btn btn-primary" href="${esc(t.url)}" target="_blank" rel="noopener">Subscribe</a>` : ""
          }</th>`
        )
        .join("")}</tr></thead>
      <tbody>${vip.benefits.map((b, i) => `<tr><th scope="row">${esc(b)}</th>${vip.tiers.map((t) => `<td>${cell(t.cells[i])}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
})();
