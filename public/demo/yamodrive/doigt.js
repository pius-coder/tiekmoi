/* Le témoin : un point là où la page sent le doigt, le nom de ce qui répond, et les mesures de l'écran. Ouvert seulement avec ?doigt. Rien n'est envoyé. */
(() => {
  const b = document.createElement("div"), p = document.createElement("i"); b.setAttribute("popover", "manual"); p.setAttribute("popover", "manual");
  b.style.cssText = "position:fixed;inset:calc(env(safe-area-inset-top) + 4px) auto auto 4px;margin:0;padding:5px 8px;border:0;border-radius:8px;background:rgb(0 0 0/.78);color:#fff;font:600 11px/1.35 ui-monospace,monospace;white-space:pre;pointer-events:none;z-index:99;max-width:94vw;overflow:hidden";
  p.style.cssText = "position:fixed;inset:0 auto auto 0;width:22px;height:22px;margin:-11px 0 0 -11px;padding:0;border:2px solid #fff;border-radius:50%;background:rgb(255 0 60/.75);pointer-events:none;z-index:99";
  document.body.append(b, p); let t = "touchez un bouton", vu = "";
  const devant = () => [p, b].forEach((e) => { try { if (e.matches(":popover-open")) e.hidePopover(); e.showPopover(); } catch { /* vieux téléphone : reste dans la page */ } });
  const nom = (e) => { const c = e?.closest?.("button, a, summary, input"); return c ? `« ${(c.textContent.trim() || c.placeholder || c.className).slice(0, 26)} »` : `${e?.tagName?.toLowerCase() ?? "rien"}.${String(e?.className?.baseVal ?? e?.className ?? "").slice(0, 16)}`; };
  const ecris = () => { const v = window.visualViewport, d = document.documentElement; b.textContent = `${t}\n${vu}\nécran ${innerWidth}x${innerHeight} vue ${Math.round(v?.height)} haut ${Math.round(v?.offsetTop)} zoom ${v?.scale?.toFixed(2)}\npage ${Math.round(scrollY)} / ${d.scrollHeight} ${d.dataset.vue}${d.classList.contains("clavier") ? " clavier" : ""}`; };
  addEventListener("pointerdown", (e) => { devant(); p.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; t = `doigt ${Math.round(e.clientX)},${Math.round(e.clientY)} sur ${nom(e.target)}`; ecris(); }, true);
  addEventListener("click", (e) => { vu = `clic sur ${nom(e.target)}`; ecris(); }, true);
  addEventListener("scroll", (e) => { vu = `défile ${e.target === document ? "la page" : nom(e.target)}`; ecris(); }, { capture: true, passive: true });
  window.visualViewport?.addEventListener("resize", ecris); setInterval(ecris, 700); devant(); ecris();
})();
