import { navigate } from '../router.js'
import { store } from '../data/store.js'

let toastTimer = null

export function showToast(message, type = 'success') {
  const toast = document.getElementById('global-toast')
  const msgEl = document.getElementById('global-toast-msg')
  const iconEl = document.getElementById('global-toast-icon')
  if (!toast || !msgEl || !iconEl) return

  msgEl.textContent = message
  iconEl.textContent = type === 'error' ? 'error' : 'check_circle'
  iconEl.className =
    type === 'error'
      ? 'material-symbols-outlined text-error-container text-[20px]'
      : 'material-symbols-outlined text-secondary-fixed text-[20px]'

  toast.classList.remove('translate-y-24', 'opacity-0')
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0')
  }, 3200)
}

export function openSecretKeyModal() {
  const modal = document.getElementById('global-secret-key-modal')
  const input = document.getElementById('global-secret-key-input')
  const err = document.getElementById('global-secret-key-error')
  if (err) err.classList.add('hidden')
  if (modal) {
    modal.classList.remove('hidden')
    setTimeout(() => input?.focus(), 50)
  }
}

export function closeSecretKeyModal() {
  const modal = document.getElementById('global-secret-key-modal')
  if (modal) modal.classList.add('hidden')
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function renderLogoSvg(sizeClass = 'h-8 w-8') {
  return `
    <span class="${sizeClass} rounded-xl bg-gradient-to-br from-primary-container to-primary text-on-primary flex items-center justify-center shadow-sm shrink-0">
      <span class="material-symbols-outlined material-symbols-filled text-[20px]">featured_seasonal_and_gifts</span>
    </span>
  `
}

export function renderHeader(activeRouteName = 'home') {
  const navItemClass = (isActive) =>
    isActive
      ? 'px-space-md py-space-sm rounded-lg transition-colors bg-surface-container text-primary font-semibold text-label-lg'
      : 'px-space-md py-space-sm rounded-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors'

  return `
    <header class="fixed top-0 inset-x-0 z-50 bg-surface-container-lowest/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div class="h-20 max-w-[1200px] mx-auto px-gutter flex items-center justify-between gap-space-md">
        <div class="flex items-center gap-space-lg">
          <a class="flex items-center gap-space-sm group" href="#/">
            ${renderLogoSvg('h-8 w-8')}
            <span class="text-headline-sm text-primary tracking-tight font-bold">Regalista</span>
          </a>
          <nav class="hidden lg:flex items-center gap-space-xs">
            <a class="${navItemClass(activeRouteName === 'shared')}" href="#/l/sofia-cumple-28">Explorar ejemplo</a>
            <a class="${navItemClass(false)}" href="#/" data-scroll-target="how-it-works">Cómo funciona</a>
            <a class="${navItemClass(false)}" href="#/" data-scroll-target="occasions-section">Ocasiones</a>
          </nav>
        </div>

        <div class="flex items-center gap-space-sm">
          <button
            type="button"
            id="header-secret-key-btn"
            class="hidden sm:flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container text-label-md transition-all shadow-[0_1px_3px_rgba(24,24,27,0.04)] cursor-pointer"
          >
            <span class="material-symbols-outlined text-primary text-[18px]">key</span>
            <span>Acceder con clave</span>
          </button>
          <a
            href="#/crear"
            class="inline-flex items-center justify-center px-space-md py-space-sm rounded-lg bg-primary-container text-on-primary text-label-lg shadow-[0_4px_14px_rgba(79,70,229,0.25)] hover:bg-primary transition-all active:scale-95"
          >
            <span class="material-symbols-outlined mr-space-xs text-[18px]">add</span>
            <span>Crear lista</span>
          </a>
          <button
            type="button"
            id="header-admin-shortcut"
            title="Panel de administrador (demo)"
            class="w-8 h-8 rounded-full bg-primary flex items-center justify-center ml-space-xs shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
          >
            <span class="material-symbols-outlined text-on-primary text-[18px]">admin_panel_settings</span>
          </button>
        </div>
      </div>
    </header>
  `
}

export function renderFooter() {
  return `
    <footer class="w-full bg-surface-container-low mt-auto border-t border-outline-variant/20">
      <div class="max-w-[1200px] mx-auto px-gutter py-space-xl">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-space-lg mb-space-xl">
          <div>
            <div class="flex items-center gap-space-sm mb-space-sm">
              ${renderLogoSvg('h-7 w-7')}
              <span class="text-headline-sm text-primary font-bold">Regalista</span>
            </div>
            <p class="text-body-sm text-on-surface-variant mb-space-md leading-relaxed">
              La plataforma gratuita y sin registro para crear, gestionar y compartir listas de regalos con total privacidad.
            </p>
            <div class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-secondary-container/40 text-on-secondary-container text-label-sm">
              <span class="material-symbols-outlined text-[16px]">verified_user</span>
              <span>Privacidad primero</span>
            </div>
          </div>

          <div>
            <h4 class="text-headline-sm text-on-surface mb-space-sm">Plataforma</h4>
            <ul class="space-y-space-xs text-body-sm">
              <li class="flex items-center gap-space-xs text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                <span>Sin rastreo ni registros</span>
              </li>
              <li class="flex items-center gap-space-xs text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                <span>Reservas secretas anti-spoilers</span>
              </li>
              <li class="flex items-center gap-space-xs text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                <span>Acceso por clave secreta</span>
              </li>
              <li class="flex items-center gap-space-xs text-on-surface-variant">
                <span class="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                <span>100% gratis para siempre</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 class="text-headline-sm text-on-surface mb-space-sm">Ocasiones</h4>
            <ul class="space-y-space-xs text-body-sm text-on-surface-variant">
              <li><a href="#/crear?occasion=Amigo%20Secreto" class="hover:text-primary transition-colors">Amigo Secreto y Fiestas</a></li>
              <li><a href="#/crear?occasion=Cumplea%C3%B1os" class="hover:text-primary transition-colors">Cumpleaños y Celebraciones</a></li>
              <li><a href="#/crear?occasion=Boda" class="hover:text-primary transition-colors">Bodas y Baby Showers</a></li>
              <li><a href="#/crear?occasion=Inauguraci%C3%B3n" class="hover:text-primary transition-colors">Inauguración de Casa</a></li>
            </ul>
          </div>

          <div>
            <h4 class="text-headline-sm text-on-surface mb-space-sm">Accesos rápidos</h4>
            <ul class="space-y-space-xs text-body-sm text-on-surface-variant">
              <li><a href="#/crear" class="hover:text-primary transition-colors">Crear nueva lista</a></li>
              <li><a href="#/l/sofia-cumple-28" class="hover:text-primary transition-colors">Ver lista compartida (Sofía)</a></li>
              <li><a href="#/admin/cumple-ana" class="hover:text-primary transition-colors">Panel administrador (Ana)</a></li>
              <li><a href="#/confirmacion/cumple-ana" class="hover:text-primary transition-colors">Vista de confirmación</a></li>
            </ul>
          </div>
        </div>

        <div class="pt-space-md border-t border-outline-variant/20 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
          <p class="text-body-sm text-on-surface-variant">© 2026 Regalista. Diseñado para celebraciones sin estrés.</p>
          <div class="flex items-center gap-space-md text-label-sm text-on-surface-variant">
            <span>Sin cuentas obligatorias</span>
            <span>Privacidad primero</span>
            <span>Licencia MIT</span>
          </div>
        </div>
      </div>
    </footer>
  `
}

export function renderGlobalOverlays() {
  const lists = store.getAllLists()
  const demoKeys = lists
    .slice(0, 2)
    .map(
      (l) => `
        <button
          type="button"
          class="demo-key-chip px-2.5 py-1 rounded-md bg-surface-container hover:bg-primary-fixed text-primary font-mono text-label-sm transition-colors cursor-pointer"
          data-key="${escapeHtml(l.adminKey)}"
        >
          ${escapeHtml(l.adminKey)} (${escapeHtml(l.title.slice(0, 18))})
        </button>
      `
    )
    .join('')

  return `
    <!-- Global Secret Key Modal -->
    <div id="global-secret-key-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-inverse-surface/40 backdrop-blur-sm">
      <div class="bg-surface-container-lowest rounded-2xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/40 relative">
        <button
          type="button"
          id="close-secret-key-modal"
          class="absolute top-4 right-4 text-outline hover:text-on-surface w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center cursor-pointer"
        >
          <span class="material-symbols-outlined">close</span>
        </button>
        <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
          <span class="material-symbols-outlined text-[24px]">vpn_key</span>
        </div>
        <h3 class="text-headline-sm text-on-surface font-bold mb-1">Acceder con Clave Secreta</h3>
        <p class="text-body-sm text-on-surface-variant mb-5">
          Ingresa la clave secreta de administrador que recibiste al crear tu lista para gestionar tus regalos.
        </p>

        <form id="global-secret-key-form" class="space-y-4">
          <div>
            <label class="block text-label-md text-on-surface mb-1" for="global-secret-key-input">Clave secreta de la lista</label>
            <input
              id="global-secret-key-input"
              type="text"
              placeholder="Ej. REG-ANA-2026 o REG-SOFIA-28"
              class="w-full px-4 py-3 rounded-lg bg-surface-container-low/50 border border-outline-variant/40 text-on-surface font-mono uppercase tracking-wider focus:outline-none focus:ring-2 focus:ring-primary text-body-md"
            />
            <p id="global-secret-key-error" class="hidden mt-1.5 text-label-sm text-error">
              No encontramos una lista con esa clave. Verifica e intenta de nuevo.
            </p>
          </div>
          <button
            type="submit"
            class="w-full py-3 rounded-xl bg-primary-container text-on-primary text-label-md hover:bg-primary transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Abrir Panel de Administrador</span>
            <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </form>

        <div class="mt-4 pt-4 border-t border-outline-variant/20">
          <p class="text-label-sm text-on-surface-variant mb-2">Claves disponibles en este navegador:</p>
          <div class="flex flex-wrap gap-1.5">${demoKeys}</div>
        </div>
      </div>
    </div>

    <!-- Global Toast -->
    <div
      id="global-toast"
      class="fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm rounded-lg shadow-xl flex items-center gap-space-sm transform translate-y-24 opacity-0 transition-all duration-300 pointer-events-none"
    >
      <span id="global-toast-icon" class="material-symbols-outlined text-secondary-fixed text-[20px]">check_circle</span>
      <span id="global-toast-msg" class="text-label-md">Listo</span>
    </div>
  `
}

export function bindLayoutEvents() {
  document.getElementById('header-secret-key-btn')?.addEventListener('click', openSecretKeyModal)
  document.getElementById('header-admin-shortcut')?.addEventListener('click', openSecretKeyModal)
  document.getElementById('close-secret-key-modal')?.addEventListener('click', closeSecretKeyModal)

  const modal = document.getElementById('global-secret-key-modal')
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeSecretKeyModal()
  })

  document.querySelectorAll('.demo-key-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const input = document.getElementById('global-secret-key-input')
      if (input) {
        input.value = chip.dataset.key || ''
        input.focus()
      }
    })
  })

  document.getElementById('global-secret-key-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const input = document.getElementById('global-secret-key-input')
    const err = document.getElementById('global-secret-key-error')
    const key = input?.value.trim()
    const found = store.findListByAdminKey(key)
    if (found) {
      closeSecretKeyModal()
      showToast(`Acceso concedido a "${found.title}"`)
      navigate(`/admin/${found.slug}`)
    } else {
      err?.classList.remove('hidden')
    }
  })

  document.querySelectorAll('[data-scroll-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-scroll-target')
      const el = document.getElementById(targetId)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        e.preventDefault()
        navigate('/')
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
      }
    })
  })
}
