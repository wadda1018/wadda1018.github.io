{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const T = {
  ko: { works: "작품", series: "시리즈", ads: "광고 작업", kit: "미디어킷", ask: "문의하기", lang: "EN", play: "대표작 보기", pop: "인기순", new: "최신순", week: "이번 주", all: "전체", cast: "등장인물", views: "조회수", total: "수록작 조회수", fol: "팔로워", subs: "유튜브 구독자", count: "작품 수", eps: "편", close: "닫기", prev: "이전", next: "다음", ct: "광고·협업 문의", cs: "브랜드 소개와 원하시는 일정을 메일로 보내 주세요.", copy: "주소 복사", copied: "복사했습니다.", nocopy: "위 주소를 직접 선택해 복사해 주세요.", gmail: "Gmail로 쓰기", by: "채널별 팔로워", tools: "제작 툴", partners: "크리에이터 파트너(CPP)", top: "많이 본 작품", orig: "원본 보기", novid: "아직 영상이 연결되지 않은 샘플입니다.", sample: "지금 보이는 작품, 숫자, 이메일은 샘플입니다.", none: "아직 등록된 작품이 없습니다." },
  en: { works: "Works", series: "Series", ads: "Brand work", kit: "Media kit", ask: "Contact", lang: "한국어", play: "Watch featured", pop: "Popular", new: "Latest", week: "This week", all: "All", cast: "Cast", views: "views", total: "Views, listed works", fol: "Followers", subs: "YouTube subscribers", count: "Works", eps: "episodes", close: "Close", prev: "Previous", next: "Next", ct: "Work with me", cs: "Email me about your brand and the dates you have in mind.", copy: "Copy address", copied: "Copied.", nocopy: "Please select and copy the address above.", gmail: "Write in Gmail", by: "Followers by channel", tools: "Tools", partners: "Creator partner programs", top: "Most watched", orig: "Open original", novid: "This is a sample with no video attached yet.", sample: "The works, numbers and email shown are samples.", none: "No works here yet." }
};
const W = SITE.works, tabs = ["works", "series", "ads", "kit"].filter(k => k !== "ads" || W.some(w => w.brand));
let L = "ko", sort = "pop", pick = "", list = [], at = 0;
try { L = localStorage.lang === "en" ? "en" : "ko"; } catch {}
const t = k => T[L][k];
const tx = v => esc(v && typeof v === "object" ? v[L] || v.ko : v);
const num = n => new Intl.NumberFormat(L, { notation: "compact", maximumFractionDigits: 1 }).format(n || 0);
const day = d => (d || "").replaceAll("-", ".");
const sum = (a, k) => a.reduce((s, x) => s + (x[k] || 0), 0);
const url = u => /^(https?:|media\/)/.test(u || "") ? esc(u) : "";
const pic = w => url(w.thumb) ? `<img src="${url(w.thumb)}" alt="" loading="lazy">` : w.art ? poster(w) : `<span class="txt" style="--h:${[...String(w.title)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 80, 7) - 50}"><b>${tx(w.title)}</b></span>`;
const embed = w => { const m = /instagram\.com\/(?:reel|p)\/([\w-]+)/.exec(w.link || ""), x = /x\.com\/\w+\/status\/(\d+)/.exec(w.link || ""); return w.youtube ? `https://www.youtube.com/embed/${encodeURIComponent(w.youtube)}?autoplay=1&playsinline=1&rel=0` : m ? `https://www.instagram.com/reel/${m[1]}/embed/` : x ? `https://platform.twitter.com/embed/Tweet.html?id=${x[1]}&theme=dark&lang=${L}` : ""; };
const when = w => w.date || w.near || "";
const fresh = w => { const d = (Date.now() - new Date(w.date + "T00:00")) / 864e5; return d >= 0 && d < 8; };
const tags = w => `<span class="tags">${fresh(w) ? '<i class="new">NEW</i>' : ""}${w.brand || w.tool ? `<i>${esc(w.brand || w.tool)}</i>` : ""}</span>`;
const card = (w, r) => `<button type="button" class="card" data-w="${W.indexOf(w)}">${pic(w)}${r ? `<i class="rank">#${r}</i>` : ""}${w.on ? `<i class="on">${esc(w.on)}</i>` : ""}<span class="cap">${tags(w)}${w.thumb || w.art ? `<b>${tx(w.title)}</b>` : ""}<span class="line">${w.views ? `<span class="v">${num(w.views)}</span>` : ""}<span>${day(w.date)}</span></span></span></button>`;
const grid = (a, ranked) => a.length ? `<div class="grid">${a.map((w, i) => card(w, ranked && i < 3 ? i + 1 : 0)).join("")}</div>` : `<p>${t("none")}</p>`;
const byViews = a => [...a].sort((x, y) => (y.views || 0) - (x.views || 0));
const group = k => { const m = new Map(); W.filter(w => w[k]).forEach(w => m.set(w[k], [...(m.get(w[k]) || []), w])); return [...m]; };

const views = {
  works: () => `<div class="chips">${["pop", "new", "week"].map(s => `<button type="button" class="quiet" data-sort="${s}" aria-pressed="${sort === s}">${t(s)}</button>`).join("")}</div>` + grid(sort === "pop" ? byViews(W) : W.filter(w => sort === "new" || fresh(w)).sort((a, b) => when(b).localeCompare(when(a))), sort === "pop"),
  series: () => `<div class="chips">${[["", W.filter(w => w.series)], ...group("series")].map(([n, a]) => `<button type="button" class="quiet" data-pick="${esc(n)}" aria-pressed="${pick === n}">${n ? esc(n) : t("all")} <small>${a.length}</small></button>`).join("")}</div>${(SITE.cast || []).length ? `<h3>${t("cast")}</h3><div class="cast">${SITE.cast.map(c => `<figure><span>${url(c.img) ? `<img src="${url(c.img)}" alt="">` : face(c)}</span><figcaption>${tx(c.name)}</figcaption></figure>`).join("")}</div>` : ""}` + group("series").filter(([n]) => !pick || n === pick).map(([n, a]) => `<section class="set"><h2>${esc(n)}</h2><p>${a.length} ${t("eps")}, ${t("views")} ${num(sum(a, "views"))}</p>${grid(a.sort((x, y) => when(y).localeCompare(when(x))))}</section>`).join(""),
  ads: () => grid(byViews(W.filter(w => w.brand))),
  kit: () => {
    const max = Math.max(1, ...SITE.channels.map(c => c.followers || 0));
    return `<div class="kit"><section><h1>${tx(SITE.name)}</h1><p class="lead">${tx(SITE.intro)}</p>${stats()}</section>
    <section><h2>${t("by")}</h2>${SITE.channels.filter(c => c.followers).map(c => `<div class="bar"><span>${esc(c.name)}</span><i style="width:${(c.followers || 0) / max * 100}%"></i><em>${c.followers ? num(c.followers) : "-"}</em></div>`).join("")}</section>
    <section><h2>${t("top")}</h2><ul>${byViews(W).slice(0, 5).map(w => `<li><span>${tx(w.title)}</span><span>${num(w.views)}</span></li>`).join("")}</ul></section>
    <section><h2>${t("tools")}</h2><div class="chips">${[...new Set(W.map(w => w.tool).filter(Boolean))].map(p => `<span class="tag">${esc(p)}</span>`).join("")}</div><h2>${t("partners")}</h2><div class="chips">${SITE.partners.map(p => `<span class="tag">${esc(p)}</span>`).join("")}</div></section></div>`;
  }
};
const stats = () => `<dl class="stats">${[[SITE.channels.filter(c => c.followers).every(c => c.name === "YouTube") ? "subs" : "fol", sum(SITE.channels, "followers")], ["total", sum(W, "views")], ["count", W.length]].filter(x => x[1]).map(([k, n]) => `<div><dt>${t(k)}</dt><dd class="big">${num(n)}</dd></div>`).join("")}</dl>`;
const tab = () => tabs.includes(location.hash.slice(1)) ? location.hash.slice(1) : "works";

function draw() {
  const now = tab(), hot = byViews(W.filter(fresh))[0], f = hot || W[SITE.featured], fi = W.indexOf(f);
  document.documentElement.lang = L;
  $("brand").innerHTML = tx(SITE.name);
  $("ava").innerHTML = url(SITE.avatar) ? `<img src="${url(SITE.avatar)}" alt="">` : esc([...(SITE.name[L] || SITE.name)][0].toUpperCase());
  $("role").innerHTML = tx(SITE.role);
  $("pills").innerHTML = SITE.channels.map(c => `<a href="${url(c.url)}" target="_blank" rel="noopener">${esc(c.name)} ${c.followers ? `<b>${num(c.followers)}</b>` : ""}</a>`).join("");
  $("tabs").innerHTML = tabs.map(k => `<a href="#${k}"${k === now ? ' aria-current="page"' : ""}>${t(k)}</a>`).join("");
  for (const [id, k] of [["lang", "lang"], ["ask", "ask"], ["kitbtn", "kit"], ["prev", "prev"], ["next", "next"], ["pclose", "close"], ["ctitle", "ct"], ["csub", "cs"], ["copy", "copy"], ["gmail", "gmail"], ["cclose", "close"]]) $(id).textContent = t(k);
  $("mail").textContent = SITE.email;
  $("gmail").href = "https://mail.google.com/mail/?view=cm&to=" + encodeURIComponent(SITE.email);
  $("hero").hidden = now !== "works" || !f;
  $("hero").style.display = $("hero").hidden ? "none" : "";
  if (f) $("hero").innerHTML = `<div class="feat"><div class="say"><h1>${hot ? "BEST OF<br>THE WEEK" : "FEATURED<br>FILM"}</h1><h2>${tx(f.title)}</h2><button type="button" class="go" data-w="${fi}" aria-label="${t("play")}"><span class="tri"></span><b>${num(f.views)}</b><small>${t("views")}</small></button>${stats()}</div><button type="button" class="art" data-w="${fi}" aria-label="${t("play")}">${pic(f)}<span class="tri"></span><span class="cap">${tags(f)}</span></button></div>`;
  $("main").innerHTML = views[now]();
  $("foot").textContent = SITE.sample ? t("sample") : "© " + new Date().getFullYear() + " " + (SITE.name[L] || SITE.name);
  $("links").innerHTML = SITE.channels.filter(c => url(c.url)).map(c => `<a href="${url(c.url)}" target="_blank" rel="noopener">${esc(c.name)}</a>`).join("");
}
function show(i) {
  at = (i + list.length) % list.length;
  const w = W[list[at]];
  $("stage").innerHTML = url(w.video) ? `<video src="${url(w.video)}" controls autoplay playsinline loop></video>`
    : embed(w) ? `<iframe src="${embed(w)}" allow="autoplay; fullscreen" title="${tx(w.title)}"></iframe>` : pic(w);
  $("player").classList.toggle("wide", !!w.wide);
  $("ptitle").innerHTML = tx(w.title);
  $("pmeta").innerHTML = [day(w.date), w.views && t("views") + " " + num(w.views), esc(w.tool), esc(w.brand)].filter(Boolean).join("\n")
    + (url(w.link) || w.youtube ? `\n<a href="${url(w.link) || "https://www.youtube.com/watch?v=" + encodeURIComponent(w.youtube)}" target="_blank" rel="noopener">${t("orig")}</a>` : "")
    + (w.video || w.youtube || w.link ? "" : "\n" + t("novid"));
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-w],[data-sort],[data-pick]");
  if (!b) return;
  if ("pick" in b.dataset) { pick = b.dataset.pick; draw(); document.querySelector("[data-pick][aria-pressed=true]").focus(); return; }
  if (b.dataset.sort) { sort = b.dataset.sort; draw(); document.querySelector(`[data-sort=${sort}]`).focus(); return; }
  list = [...new Set([...document.querySelectorAll("#main [data-w]")].map(x => +x.dataset.w))];
  if (!list.includes(+b.dataset.w)) list.unshift(+b.dataset.w);
  show(list.indexOf(+b.dataset.w));
  $("player").showModal();
});
$("prev").onclick = () => show(at - 1);
$("next").onclick = () => show(at + 1);
$("player").addEventListener("keydown", e => { if (e.target.tagName === "VIDEO") return; if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); });
$("player").addEventListener("close", () => $("stage").innerHTML = "");
$("pclose").onclick = () => $("player").close();
$("cclose").onclick = () => $("contact").close();
$("ask").onclick = () => { $("note").textContent = ""; $("contact").showModal(); };
$("copy").onclick = async () => { try { await navigator.clipboard.writeText(SITE.email); $("note").textContent = t("copied"); } catch { $("note").textContent = t("nocopy"); } };
for (const d of document.querySelectorAll("dialog")) d.addEventListener("click", e => { if (e.target === d) { const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); } });
$("lang").onclick = () => { L = L === "ko" ? "en" : "ko"; try { localStorage.lang = L; } catch {} draw(); };
addEventListener("hashchange", () => { draw(); const y = $("tabs").offsetTop; if (scrollY > y) scrollTo(0, y); });
draw();
}
