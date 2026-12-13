// SemioVis — site behaviour: header, reveal on scroll, the analysed photograph, latest release.
(() => {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

  // Header border once the page scrolls.
  const top = $('.top')
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8)
  addEventListener('scroll', onScroll, { passive: true }); onScroll()

  // Reveal on scroll.
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
  $$('.rv').forEach((el) => io.observe(el))

  // Path lengths for the drawing animation.
  $$('.frame .draw').forEach((p) => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2) } catch { /* not a geometry element */ } })

  // The analysed photograph: three metafunctions, cycling until the reader picks one.
  const plate = $('.plate')
  if (plate) {
    const tabs = $$('.plate-tabs button', plate)
    const order = tabs.map((b) => b.dataset.m)
    const show = (m) => {
      plate.dataset.m = m
      tabs.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.m === m)))
      $$('[data-for]', plate).forEach((el) => { el.hidden = el.dataset.for !== m })
    }
    let timer = null
    const stop = () => { clearInterval(timer); timer = null }
    tabs.forEach((b) => b.addEventListener('click', () => { stop(); show(b.dataset.m) }))
    plate.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
      const i = order.indexOf(plate.dataset.m), j = (i + (e.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length
      stop(); show(order[j]); tabs[j].focus()
    })
    show(order[0])
    if (!reduced) timer = setInterval(() => show(order[(order.indexOf(plate.dataset.m) + 1) % order.length]), 6500)
  }

  // Copy a citation.
  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    const text = b.parentElement.querySelector('[data-cite]').innerText.trim()
    try { await navigator.clipboard.writeText(text); const t = b.textContent; b.textContent = b.dataset.done; setTimeout(() => (b.textContent = t), 1600) } catch { /* clipboard refused */ }
  }))

  // Latest release: direct download links, version and manual PDFs. Without the API the links stay on the releases page.
  const lang = document.documentElement.lang
  fetch('https://api.github.com/repos/massimoaria/SemioVis/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const version = String(rel.tag_name || '').replace(/^v/, '')
      const find = (re) => (rel.assets || []).find((a) => re.test(a.name))
      const set = (sel, asset) => { if (asset) $$(sel).forEach((a) => { a.href = asset.browser_download_url; a.dataset.size = asset.size }) }
      set('[data-dl=mac]', find(/aarch64\.dmg$/))
      set('[data-dl=win]', find(/x64-setup\.exe$/))
      const manual = (lang !== 'en' && find(new RegExp(`Manual_[\\d.]+_${lang}\\.pdf$`))) || find(/Manual_[\d.]+\.pdf$/)
      set('[data-dl=manual]', manual)
      $$('[data-dl]').forEach((a) => {
        const out = a.querySelector('[data-size-out]')
        if (out && a.dataset.size) out.textContent = `${Math.round(a.dataset.size / 1048576)} MB`
      })
      if (version) $$('[data-version]').forEach((el) => (el.textContent = version))
    })
    .catch(() => {})
})()
