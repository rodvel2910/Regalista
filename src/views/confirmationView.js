import { store } from '../data/store.js'
import { buildShareUrl } from '../router.js'
import { escapeHtml, showToast } from '../components/layout.js'

export function renderConfirmationView(slug) {
  const list = store.getListBySlug(slug) || store.getListBySlug('cumple-ana')
  const shareUrl = buildShareUrl(list.slug)
  const whatsappText = encodeURIComponent(
    `¡Hola! Aquí está mi lista de regalos "${list.title}" en Regalista: ${shareUrl}${
      list.isPrivate && list.guestCode ? `\nCódigo de acceso: ${list.guestCode}` : ''
    }`
  )

  return `
    <div class="relative w-full max-w-[1200px] mx-auto px-gutter py-space-xl min-h-[calc(100vh-10rem)] flex items-center justify-center">
      <!-- Subtle blurred background context card -->
      <div class="hidden md:block absolute inset-x-gutter top-12 opacity-35 pointer-events-none select-none blur-[2px]">
        <div class="max-w-2xl mx-auto bg-surface-container-lowest rounded-xl p-space-xl shadow-sm">
          <div class="flex items-center gap-space-sm mb-space-lg">
            <span class="px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm uppercase">Paso 3 de 3</span>
            <span class="text-body-sm text-on-surface-variant">Lista publicada con éxito</span>
          </div>
          <h2 class="text-headline-lg text-on-surface mb-space-md">Crear nueva lista de regalos</h2>
          <div class="space-y-space-md">
            <div class="bg-surface-container-low rounded-lg p-space-md">
              <p class="text-label-md text-on-surface-variant mb-space-xs">Nombre de la lista</p>
              <p class="text-body-lg text-on-surface">${escapeHtml(list.title)}</p>
            </div>
            <div class="grid grid-cols-2 gap-space-md">
              <div class="bg-surface-container-low rounded-lg p-space-md">
                <p class="text-label-md text-on-surface-variant mb-space-xs">Ocasión</p>
                <p class="text-body-md text-on-surface">${escapeHtml(list.occasion)}</p>
              </div>
              <div class="bg-surface-container-low rounded-lg p-space-md">
                <p class="text-label-md text-on-surface-variant mb-space-xs">Privacidad</p>
                <p class="text-body-md text-on-surface">${list.isPrivate ? 'Lista privada' : 'Enlace compartible'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Centered Celebratory Modal Card -->
      <div class="relative z-10 w-full max-w-[540px] bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 p-space-lg sm:p-space-xl overflow-hidden">
        <div class="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-secondary-container/30 rounded-full blur-2xl pointer-events-none"></div>

        <!-- 1. Celebratory Header -->
        <div class="relative flex flex-col items-center text-center mb-space-lg">
          <div class="w-20 h-20 rounded-full bg-secondary-container/40 flex items-center justify-center mb-space-md shadow-sm">
            <div class="w-14 h-14 rounded-full bg-secondary flex items-center justify-center shadow-md">
              <span class="material-symbols-outlined material-symbols-filled text-on-secondary text-[32px]">check</span>
            </div>
          </div>
          <h1 class="text-headline-lg text-on-surface mb-space-xs">¡Tu lista está lista!</h1>
          <p class="text-body-md text-on-surface-variant max-w-md">
            Comparte este enlace de <strong>${escapeHtml(list.title)}</strong> con tus amigos y familiares para que puedan ver y apartar regalos sin crear cuenta.
          </p>
        </div>

        <!-- 2. Shareable URL Section -->
        <div class="mb-space-lg">
          <label class="block text-label-md text-on-surface-variant mb-space-xs">Enlace para compartir</label>
          <div class="flex items-center gap-space-sm bg-surface-container-low rounded-lg p-space-xs pl-space-md shadow-sm">
            <span class="material-symbols-outlined text-primary text-[18px] shrink-0">link</span>
            <input
              id="confirm-share-url"
              type="text"
              readonly
              value="${escapeHtml(shareUrl)}"
              class="w-full bg-transparent text-body-sm text-on-surface focus:outline-none truncate font-mono"
            />
            <button
              type="button"
              id="confirm-copy-url"
              class="shrink-0 inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-primary-container text-on-primary text-label-md hover:bg-primary transition-all active:scale-95 shadow-sm cursor-pointer"
            >
              <span class="material-symbols-outlined text-[16px]">content_copy</span>
              <span>Copiar enlace</span>
            </button>
          </div>

          <a
            href="https://wa.me/?text=${whatsappText}"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-space-sm w-full inline-flex items-center justify-center gap-space-sm px-space-md py-space-sm rounded-lg bg-secondary text-on-secondary text-label-lg hover:bg-on-secondary-container transition-all active:scale-95 shadow-md"
          >
            <span class="material-symbols-outlined text-[20px]">share</span>
            <span>Compartir por WhatsApp</span>
          </a>
        </div>

        <!-- 3. Guest Password Alert Box (if Private) -->
        ${
          list.isPrivate && list.guestCode
            ? `
            <div class="bg-tertiary-fixed/50 rounded-xl p-space-md mb-space-md">
              <div class="flex items-start gap-space-sm mb-space-sm">
                <div class="w-8 h-8 rounded-lg bg-tertiary-fixed-dim/60 flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined material-symbols-filled text-on-tertiary-fixed text-[18px]">shield_lock</span>
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-label-lg text-on-tertiary-fixed">Contraseña para invitados (Lista privada)</p>
                  <p class="text-body-sm text-on-tertiary-fixed-variant mt-space-xs">
                    Guarda esta contraseña en un lugar seguro. Tus invitados la necesitarán para entrar a la lista.
                  </p>
                </div>
              </div>
              <div class="flex items-center justify-between gap-space-sm bg-surface-container-lowest/90 rounded-lg px-space-md py-space-sm shadow-sm">
                <div class="flex items-center gap-space-sm">
                  <span class="text-label-sm text-on-surface-variant uppercase">Código:</span>
                  <span class="text-headline-sm text-on-tertiary-fixed tracking-widest font-mono">${escapeHtml(list.guestCode)}</span>
                </div>
                <button
                  type="button"
                  data-copy-value="${escapeHtml(list.guestCode)}"
                  class="copy-code-btn inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-label-md hover:bg-tertiary-fixed-dim transition-all active:scale-95 cursor-pointer"
                >
                  <span class="material-symbols-outlined text-[16px]">content_copy</span>
                  <span>Copiar</span>
                </button>
              </div>
            </div>
          `
            : ''
        }

        <!-- Admin Secret Key Box -->
        <div class="bg-primary-fixed/40 rounded-xl p-space-md mb-space-lg">
          <div class="flex items-center justify-between gap-space-sm">
            <div class="flex items-center gap-space-sm min-w-0">
              <span class="material-symbols-outlined text-primary text-[20px] shrink-0">vpn_key</span>
              <div class="min-w-0">
                <p class="text-label-sm text-on-primary-fixed-variant uppercase">Tu Clave Secreta de Administrador</p>
                <p class="text-headline-sm text-on-primary-fixed font-mono tracking-wider truncate">${escapeHtml(list.adminKey)}</p>
              </div>
            </div>
            <button
              type="button"
              data-copy-value="${escapeHtml(list.adminKey)}"
              class="copy-code-btn shrink-0 inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-lowest text-primary text-label-md hover:bg-primary-fixed transition-all cursor-pointer shadow-sm"
            >
              <span class="material-symbols-outlined text-[16px]">content_copy</span>
              <span>Copiar</span>
            </button>
          </div>
        </div>

        <!-- 4. Primary & Secondary CTAs -->
        <div class="flex flex-col gap-space-sm">
          <a
            href="#/admin/${encodeURIComponent(list.slug)}"
            class="w-full inline-flex items-center justify-center gap-space-sm px-space-lg py-space-md rounded-lg bg-primary-container text-on-primary text-label-lg shadow-lg hover:bg-primary transition-all active:scale-95"
          >
            <span>Ir a administrar mi lista</span>
            <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
          </a>
          <a
            href="#/l/${encodeURIComponent(list.slug)}"
            class="w-full inline-flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-label-md transition-colors"
          >
            <span class="material-symbols-outlined text-[18px]">visibility</span>
            <span>Ver lista como invitado</span>
          </a>
        </div>
      </div>
    </div>
  `
}

export function bindConfirmationView() {
  const copyUrlBtn = document.getElementById('confirm-copy-url')
  const urlInput = document.getElementById('confirm-share-url')
  copyUrlBtn?.addEventListener('click', () => {
    if (urlInput) {
      navigator.clipboard?.writeText(urlInput.value).catch(() => {})
      const label = copyUrlBtn.querySelector('span:last-child')
      const icon = copyUrlBtn.querySelector('.material-symbols-outlined')
      if (label) label.textContent = '¡Copiado!'
      if (icon) icon.textContent = 'check'
      showToast('Enlace copiado al portapapeles')
      setTimeout(() => {
        if (label) label.textContent = 'Copiar enlace'
        if (icon) icon.textContent = 'content_copy'
      }, 2000)
    }
  })

  document.querySelectorAll('.copy-code-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.copyValue || ''
      navigator.clipboard?.writeText(val).catch(() => {})
      const label = btn.querySelector('span:last-child')
      const icon = btn.querySelector('.material-symbols-outlined')
      if (label) label.textContent = '¡Copiado!'
      if (icon) icon.textContent = 'check'
      showToast(`Código ${val} copiado`)
      setTimeout(() => {
        if (label) label.textContent = 'Copiar'
        if (icon) icon.textContent = 'content_copy'
      }, 2000)
    })
  })
}
