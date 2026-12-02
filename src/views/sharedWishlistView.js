import { formatCurrency, formatDateSpanish, getDaysRemaining, store } from '../data/store.js'
import { buildShareUrl, navigate } from '../router.js'
import { escapeHtml, showToast } from '../components/layout.js'

const UNLOCKED_KEY = 'regalista_unlocked_lists'

function isListUnlocked(slug) {
  try {
    const arr = JSON.parse(sessionStorage.getItem(UNLOCKED_KEY) || '[]')
    return Array.isArray(arr) && arr.includes(slug)
  } catch {
    return false
  }
}

function markListUnlocked(slug) {
  try {
    const arr = JSON.parse(sessionStorage.getItem(UNLOCKED_KEY) || '[]')
    if (!arr.includes(slug)) {
      arr.push(slug)
      sessionStorage.setItem(UNLOCKED_KEY, JSON.stringify(arr))
    }
  } catch {
    // ignore
  }
}

function renderGiftCard(item, currency) {
  const isReserved = item.status === 'reserved'
  const priceStr = formatCurrency(item.price, currency)

  if (isReserved) {
    return `
      <div
        class="item-card group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col shadow-[0_2px_8px_-2px_rgba(24,24,27,0.04)] transition-all duration-200 border border-outline-variant/20"
        data-price="${item.price}"
        data-priority="${item.priority}"
        data-status="reserved"
        data-title="${escapeHtml(item.title)}"
      >
        <div class="relative aspect-[4/3] bg-surface-container-low overflow-hidden flex items-center justify-center">
          ${
            item.image
              ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover grayscale-[30%] opacity-85" />`
              : `<span class="material-symbols-outlined text-[48px] text-outline/40">redeem</span>`
          }
          <div class="absolute top-3 left-3 flex flex-wrap gap-1">
            ${
              item.priority === 'high'
                ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant text-label-sm"><span class="material-symbols-outlined text-[14px]">star</span><span>Alta Prioridad</span></span>`
                : ''
            }
          </div>
          <div class="absolute top-3 right-3">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant text-label-sm font-semibold">
              <span class="material-symbols-outlined text-[14px] text-secondary">check</span>
              <span>Reservado ✓</span>
            </span>
          </div>
          <div class="absolute inset-0 bg-surface-dim/20 backdrop-blur-[1px] flex items-center justify-center p-4">
            <span class="px-space-md py-1 bg-surface-container-lowest/90 text-on-surface text-label-md rounded-full shadow-md text-center">
              Apartado por un amigo anónimo 🎉
            </span>
          </div>
        </div>

        <div class="p-space-md flex-1 flex flex-col justify-between gap-space-sm opacity-80">
          <div>
            <div class="flex items-center justify-between text-body-sm text-on-surface-variant mb-1">
              <span class="font-medium flex items-center gap-1">
                <span class="material-symbols-outlined text-[15px]">storefront</span> ${escapeHtml(item.store || 'Tienda')}
              </span>
              <span class="text-headline-sm text-on-surface-variant font-bold line-through">${priceStr}</span>
            </div>
            <h3 class="text-headline-sm text-on-surface-variant line-clamp-1 mb-1">${escapeHtml(item.title)}</h3>
            ${
              item.notes
                ? `<p class="text-body-sm text-on-surface-variant bg-surface-container-low/70 rounded-lg p-2.5 italic">“${escapeHtml(item.notes)}”</p>`
                : ''
            }
          </div>

          <div class="pt-space-sm space-y-2">
            <button disabled class="w-full py-2.5 px-space-md rounded-lg bg-surface-container text-on-surface-variant/60 text-label-md cursor-not-allowed flex items-center justify-center gap-space-xs">
              <span class="material-symbols-outlined text-[18px]">lock</span>
              <span>Ya reservado por alguien</span>
            </button>
            <a href="${escapeHtml(item.url || '#')}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-space-md rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface text-label-md transition-colors flex items-center justify-center gap-1">
              <span>Ver detalles del producto</span>
              <span class="material-symbols-outlined text-[15px]">open_in_new</span>
            </a>
          </div>
        </div>
      </div>
    `
  }

  // Group Gift Card
  if (item.isGroupGift) {
    const pledged = Number(item.pledgedAmount) || 0
    const pct = item.price > 0 ? Math.min(100, Math.round((pledged / item.price) * 100)) : 0
    return `
      <div
        class="item-card group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col shadow-[0_2px_8px_-2px_rgba(24,24,27,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(79,70,229,0.08)] transition-all duration-200 border border-outline-variant/20"
        data-price="${item.price}"
        data-priority="${item.priority}"
        data-status="available"
        data-title="${escapeHtml(item.title)}"
      >
        <div class="relative aspect-[4/3] bg-surface-container-low overflow-hidden flex items-center justify-center">
          ${
            item.image
              ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />`
              : `<span class="material-symbols-outlined text-[48px] text-primary/40">diversity_3</span>`
          }
          <div class="absolute top-3 left-3 flex flex-wrap gap-1">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-label-sm shadow-sm">
              <span class="material-symbols-outlined text-[14px]">local_fire_department</span>
              <span>Más deseado</span>
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-label-sm">
              <span class="material-symbols-outlined text-[13px]">groups</span>
              <span>Regalo Grupal</span>
            </span>
          </div>
          <div class="absolute top-3 right-3">
            <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm shadow-sm">
              <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>Disponible</span>
            </span>
          </div>
        </div>

        <div class="p-space-md flex-1 flex flex-col justify-between gap-space-sm">
          <div>
            <div class="flex items-center justify-between text-body-sm text-on-surface-variant mb-1">
              <span class="font-medium flex items-center gap-1">
                <span class="material-symbols-outlined text-[15px]">storefront</span> ${escapeHtml(item.store || 'Tienda')}
              </span>
              <span class="text-headline-sm text-on-surface font-bold">${priceStr}</span>
            </div>
            <h3 class="text-headline-sm text-on-surface line-clamp-1 mb-1 group-hover:text-primary transition-colors">${escapeHtml(item.title)}</h3>
            <div class="my-space-xs p-2.5 rounded-lg bg-surface-container-low">
              <div class="flex items-center justify-between text-label-sm mb-1.5">
                <span class="text-on-surface font-semibold">${formatCurrency(pledged, currency)} de ${priceStr}</span>
                <span class="text-secondary font-bold">${pct}% reunido</span>
              </div>
              <div class="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                <div class="bg-secondary h-full rounded-full transition-all" style="width: ${pct}%"></div>
              </div>
              <p class="text-label-sm text-on-surface-variant mt-1.5 flex items-center gap-1">
                <span class="material-symbols-outlined text-[14px] text-primary">diversity_3</span>
                <span>¡${item.contributorsCount || 0} amigos ya aportaron!</span>
              </p>
            </div>
          </div>

          <div class="pt-space-sm space-y-2">
            <div class="grid grid-cols-3 gap-1">
              <button type="button" data-contribute-id="${item.id}" data-amount="25" class="py-1.5 rounded-lg bg-secondary-container/40 hover:bg-secondary-container text-on-secondary-container text-label-md transition-colors cursor-pointer">+$25</button>
              <button type="button" data-contribute-id="${item.id}" data-amount="50" class="py-1.5 rounded-lg bg-secondary-container/40 hover:bg-secondary-container text-on-secondary-container text-label-md transition-colors cursor-pointer">+$50</button>
              <button type="button" data-contribute-id="${item.id}" data-amount="custom" class="py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-label-md transition-colors cursor-pointer">Otro</button>
            </div>
            <button type="button" data-contribute-id="${item.id}" data-amount="50" class="w-full py-2 px-space-md rounded-lg bg-primary-container text-on-primary text-label-md shadow-sm hover:bg-primary transition-all flex items-center justify-center gap-1 cursor-pointer">
              <span class="material-symbols-outlined text-[18px]">payments</span>
              <span>Aportar al regalo grupal</span>
            </button>
          </div>
        </div>
      </div>
    `
  }

  // Standard Available Card
  return `
    <div
      class="item-card group bg-surface-container-lowest rounded-xl overflow-hidden flex flex-col shadow-[0_2px_8px_-2px_rgba(24,24,27,0.04)] hover:-translate-y-1 hover:shadow-[0_12px_24px_-6px_rgba(79,70,229,0.08)] transition-all duration-200 border border-outline-variant/20"
      data-price="${item.price}"
      data-priority="${item.priority}"
      data-status="available"
      data-title="${escapeHtml(item.title)}"
    >
      <div class="relative aspect-[4/3] bg-surface-container-low overflow-hidden flex items-center justify-center">
        ${
          item.image
            ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />`
            : `<span class="material-symbols-outlined text-[48px] text-primary/40">redeem</span>`
        }
        <div class="absolute top-3 left-3 flex flex-wrap gap-1">
          ${
            item.priority === 'high'
              ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-label-sm shadow-sm"><span class="material-symbols-outlined material-symbols-filled text-[14px]">star</span><span>Alta Prioridad</span></span>`
              : `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-label-sm"><span>${escapeHtml(item.tag || 'Sugerencia')}</span></span>`
          }
        </div>
        <div class="absolute top-3 right-3">
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm shadow-sm">
            <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span>Disponible</span>
          </span>
        </div>
      </div>

      <div class="p-space-md flex-1 flex flex-col justify-between gap-space-sm">
        <div>
          <div class="flex items-center justify-between text-body-sm text-on-surface-variant mb-1">
            <span class="font-medium flex items-center gap-1">
              <span class="material-symbols-outlined text-[15px]">storefront</span> ${escapeHtml(item.store || 'Tienda')}
            </span>
            <span class="text-headline-sm text-on-surface font-bold">${priceStr}</span>
          </div>
          <h3 class="text-headline-sm text-on-surface line-clamp-1 mb-1 group-hover:text-primary transition-colors">${escapeHtml(item.title)}</h3>
          ${
            item.notes
              ? `<p class="text-body-sm text-on-surface-variant bg-surface-container-low/70 rounded-lg p-2.5 italic">“${escapeHtml(item.notes)}”</p>`
              : ''
          }
        </div>

        <div class="pt-space-sm space-y-2">
          <button
            type="button"
            data-open-claim="${item.id}"
            class="w-full py-2.5 px-space-md rounded-lg bg-primary-container text-on-primary text-label-md shadow-sm hover:bg-primary active:scale-95 transition-all flex items-center justify-center gap-space-xs cursor-pointer"
          >
            <span class="material-symbols-outlined text-[18px]">redeem</span>
            <span>Apartar regalo (Secreto)</span>
          </button>
          <a
            href="${escapeHtml(item.url || '#')}"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full py-2 px-space-md rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-label-md transition-colors flex items-center justify-center gap-1"
          >
            <span>Ver en tienda</span>
            <span class="material-symbols-outlined text-[15px]">open_in_new</span>
          </a>
        </div>
      </div>
    </div>
  `
}

export function renderSharedWishlistView(slug) {
  const list = store.getListBySlug(slug)
  if (!list) {
    return `
      <div class="max-w-[700px] mx-auto px-gutter py-20 text-center">
        <div class="w-16 h-16 rounded-2xl bg-surface-container mx-auto flex items-center justify-center text-primary mb-4">
          <span class="material-symbols-outlined text-[32px]">search_off</span>
        </div>
        <h1 class="text-headline-lg text-on-surface mb-2">Lista no encontrada</h1>
        <p class="text-body-md text-on-surface-variant mb-6">El enlace puede ser incorrecto o la lista fue creada en otro dispositivo.</p>
        <div class="flex items-center justify-center gap-3">
          <a href="#/l/sofia-cumple-28" class="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-md hover:bg-primary">Ver lista de Sofía</a>
          <a href="#/crear" class="px-5 py-2.5 rounded-lg bg-surface-container text-on-surface text-label-md hover:bg-surface-container-high">Crear nueva lista</a>
        </div>
      </div>
    `
  }

  // Private list access gate
  if (list.isPrivate && list.guestCode && !isListUnlocked(list.slug)) {
    return `
      <div class="max-w-[480px] mx-auto px-gutter py-20">
        <div class="bg-surface-container-lowest rounded-2xl p-space-xl shadow-xl border border-outline-variant/30 text-center">
          <div class="w-14 h-14 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed mx-auto flex items-center justify-center mb-4">
            <span class="material-symbols-outlined material-symbols-filled text-[28px]">shield_lock</span>
          </div>
          <span class="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-label-sm uppercase">Lista Privada</span>
          <h1 class="text-headline-md text-on-surface mt-3 mb-2">${escapeHtml(list.title)}</h1>
          <p class="text-body-sm text-on-surface-variant mb-6">
            Esta lista está protegida por un código de acceso para invitados. Ingrésalo para ver los regalos.
          </p>
          <form id="guest-gate-form" class="space-y-4 text-left">
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="guest-code-input">Código de acceso</label>
              <input
                id="guest-code-input"
                type="text"
                placeholder="Ej. ${escapeHtml(list.guestCode)}"
                class="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-outline-variant/40 text-on-surface font-mono uppercase tracking-widest text-center text-headline-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p id="guest-code-error" class="hidden mt-1.5 text-label-sm text-error text-center">Código incorrecto. Intenta nuevamente.</p>
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-all cursor-pointer">
              Desbloquear lista
            </button>
          </form>
          <p class="mt-4 text-label-sm text-outline">
            Pista demo: el código es <span class="font-mono text-primary font-bold">${escapeHtml(list.guestCode)}</span>
          </p>
        </div>
      </div>
    `
  }

  const total = list.items.length
  const reserved = list.items.filter((i) => i.status === 'reserved').length
  const available = total - reserved
  const highPriorityCount = list.items.filter((i) => i.priority === 'high').length
  const under50Count = list.items.filter((i) => Number(i.price) > 0 && Number(i.price) < 50).length
  const pct = total > 0 ? Math.round((reserved / total) * 100) : 0
  const daysLeft = getDaysRemaining(list.eventDate)
  const shareUrl = buildShareUrl(list.slug)
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `¡Hola! Mira la lista de regalos "${list.title}" en Regalista: ${shareUrl}`
  )}`

  return `
    <div class="w-full max-w-[1200px] mx-auto px-gutter py-space-lg space-y-space-lg">
      <!-- Claim Modal -->
      <div id="claim-modal" class="fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm hidden">
        <div class="bg-surface-container-lowest rounded-xl max-w-lg w-full p-space-lg shadow-xl relative">
          <button type="button" data-close-modal="claim-modal" class="absolute top-space-md right-space-md text-on-surface-variant hover:text-on-surface w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
          <div class="flex items-center gap-space-sm mb-space-sm">
            <div class="w-10 h-10 rounded-full bg-secondary-container/40 flex items-center justify-center text-secondary">
              <span class="material-symbols-outlined text-[22px]">redeem</span>
            </div>
            <div>
              <span class="text-label-sm uppercase tracking-wider text-secondary">Reserva Sorpresa</span>
              <h3 class="text-headline-sm text-on-surface">Apartar este Regalo</h3>
            </div>
          </div>
          <p class="text-body-md text-on-surface-variant mb-space-md">
            ${escapeHtml(list.hostName)} <span class="font-bold text-on-surface">no</span> recibirá aviso de quién lo apartó. Solo se marcará como reservado para evitar regalos duplicados.
          </p>
          <div class="bg-surface-container-low rounded-lg p-space-md mb-space-md flex items-center gap-space-md">
            <div class="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-primary text-[24px]">shopping_bag</span>
            </div>
            <div class="min-w-0">
              <h4 id="claim-modal-title" class="text-label-lg text-on-surface truncate"></h4>
              <p id="claim-modal-store" class="text-body-sm text-on-surface-variant"></p>
            </div>
          </div>
          <form id="claim-gift-form" class="space-y-space-sm">
            <input type="hidden" id="claim-gift-id" />
            <div>
              <label class="block text-label-md text-on-surface mb-space-xs" for="claim-buyer-name">Tu nombre o alias (Opcional)</label>
              <input id="claim-buyer-name" type="text" placeholder="Ej. Leo o 'Amigo secreto'" class="w-full px-space-md py-space-sm bg-surface rounded-lg border border-outline-variant/40 text-body-md text-on-surface outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div>
              <label class="block text-label-md text-on-surface mb-space-xs" for="claim-buyer-msg">Dedicatoria (Opcional)</label>
              <input id="claim-buyer-msg" type="text" placeholder="Ej. ¡Espero que te encante!" class="w-full px-space-md py-space-sm bg-surface rounded-lg border border-outline-variant/40 text-body-md text-on-surface outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div class="flex items-center gap-space-sm pt-3">
              <button type="submit" class="flex-1 py-space-sm px-space-md bg-secondary text-on-secondary rounded-lg text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-all cursor-pointer">
                Confirmar reserva secreta
              </button>
              <button type="button" data-close-modal="claim-modal" class="py-space-sm px-space-md bg-surface-container hover:bg-surface-container-high text-on-surface rounded-lg text-label-lg transition-colors cursor-pointer">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- QR Modal -->
      <div id="qr-modal" class="fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm hidden">
        <div class="bg-surface-container-lowest rounded-xl max-w-sm w-full p-space-lg shadow-xl text-center relative">
          <button type="button" data-close-modal="qr-modal" class="absolute top-space-md right-space-md text-on-surface-variant hover:text-on-surface w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
          <div class="w-12 h-12 mx-auto mb-space-sm rounded-full bg-primary-fixed flex items-center justify-center text-primary">
            <span class="material-symbols-outlined text-[24px]">qr_code_2</span>
          </div>
          <h3 class="text-headline-sm text-on-surface mb-space-xs">Escanea para abrir la lista</h3>
          <p class="text-body-sm text-on-surface-variant mb-space-md">Apunta la cámara de tu teléfono para abrir "${escapeHtml(list.title)}" al instante.</p>
          <div class="p-space-md bg-surface-container-lowest rounded-xl shadow-md inline-block mb-space-md border border-outline-variant/20">
            <svg class="w-44 h-44 mx-auto" fill="currentColor" viewBox="0 0 100 100">
              <rect class="text-on-surface" height="24" width="24" x="10" y="10"></rect>
              <rect class="text-surface-container-lowest" height="16" width="16" x="14" y="14"></rect>
              <rect class="text-on-surface" height="8" width="8" x="18" y="18"></rect>
              <rect class="text-on-surface" height="24" width="24" x="66" y="10"></rect>
              <rect class="text-surface-container-lowest" height="16" width="16" x="70" y="14"></rect>
              <rect class="text-on-surface" height="8" width="8" x="74" y="18"></rect>
              <rect class="text-on-surface" height="24" width="24" x="10" y="66"></rect>
              <rect class="text-surface-container-lowest" height="16" width="16" x="14" y="70"></rect>
              <rect class="text-on-surface" height="8" width="8" x="18" y="74"></rect>
              <rect class="text-primary" height="6" width="6" x="38" y="12"></rect>
              <rect class="text-on-surface" height="12" width="6" x="48" y="12"></rect>
              <rect class="text-on-surface" height="6" width="4" x="58" y="18"></rect>
              <rect class="text-on-surface" height="12" width="6" x="38" y="24"></rect>
              <rect class="text-primary" height="6" width="10" x="48" y="30"></rect>
              <rect class="text-on-surface" height="6" width="6" x="12" y="38"></rect>
              <rect class="text-on-surface" height="6" width="8" x="22" y="42"></rect>
              <rect class="text-on-surface" height="12" width="12" x="34" y="40"></rect>
              <rect class="text-primary" height="6" width="6" x="50" y="40"></rect>
              <rect class="text-on-surface" height="6" width="12" x="62" y="38"></rect>
              <rect class="text-on-surface" height="10" width="10" x="78" y="42"></rect>
              <rect class="text-on-surface" height="10" width="8" x="38" y="58"></rect>
              <rect class="text-on-surface" height="16" width="6" x="52" y="52"></rect>
              <rect class="text-primary" height="8" width="12" x="64" y="50"></rect>
              <rect class="text-on-surface" height="12" width="8" x="80" y="58"></rect>
              <rect class="text-on-surface" height="6" width="12" x="38" y="74"></rect>
              <rect class="text-on-surface" height="16" width="8" x="56" y="72"></rect>
              <rect class="text-primary" height="6" width="18" x="70" y="70"></rect>
              <rect class="text-on-surface" height="8" width="10" x="70" y="80"></rect>
            </svg>
          </div>
          <div class="px-space-md py-space-xs bg-surface-container rounded-lg font-mono text-label-sm text-on-surface-variant truncate">
            ${escapeHtml(shareUrl)}
          </div>
        </div>
      </div>

      <!-- Admin Key Modal for this list -->
      <div id="list-admin-modal" class="fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm hidden">
        <div class="bg-surface-container-lowest rounded-xl max-w-md w-full p-space-lg shadow-xl relative">
          <button type="button" data-close-modal="list-admin-modal" class="absolute top-space-md right-space-md text-on-surface-variant hover:text-on-surface w-8 h-8 rounded-full bg-surface-container flex items-center justify-center cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
          <div class="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-space-sm">
            <span class="material-symbols-outlined text-[20px]">vpn_key</span>
          </div>
          <h3 class="text-headline-sm text-on-surface mb-space-xs">Acceso de Administrador</h3>
          <p class="text-body-sm text-on-surface-variant mb-space-md">
            Ingresa la clave secreta de esta lista para agregar, editar o liberar regalos.
          </p>
          <form id="list-admin-form" class="space-y-4">
            <input
              id="list-admin-key-input"
              type="text"
              placeholder="Ej. ${escapeHtml(list.adminKey)}"
              class="w-full px-space-md py-space-sm bg-surface rounded-lg border border-outline-variant/40 font-mono uppercase text-body-md text-on-surface outline-none focus:ring-2 focus:ring-primary/30"
            />
            <p id="list-admin-key-error" class="hidden text-label-sm text-error">Clave incorrecta para esta lista.</p>
            <div class="flex items-center gap-space-sm">
              <button type="submit" class="flex-1 py-space-sm px-space-md bg-primary-container text-on-primary rounded-lg text-label-lg shadow-sm hover:bg-primary transition-all cursor-pointer">
                Abrir Panel Admin
              </button>
              <button type="button" data-close-modal="list-admin-modal" class="py-space-sm px-space-md bg-surface-container text-on-surface rounded-lg text-label-lg hover:bg-surface-container-high cursor-pointer">
                Cancelar
              </button>
            </div>
            <p class="text-label-sm text-outline text-center">
              Clave demo: <span class="font-mono text-primary font-bold">${escapeHtml(list.adminKey)}</span>
            </p>
          </form>
        </div>
      </div>

      <!-- Top Hero Card -->
      <div class="bg-surface-container-lowest rounded-xl shadow-[0_2px_8px_-2px_rgba(24,24,27,0.04)] border border-outline-variant/20 p-space-lg md:p-space-xl relative overflow-hidden">
        <div class="absolute -top-24 -right-24 w-80 h-80 bg-primary-fixed/25 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 w-80 h-80 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>

        <div class="relative z-10 flex flex-col gap-space-md">
          <div class="flex flex-wrap items-center justify-between gap-space-sm">
            <div class="flex flex-wrap items-center gap-space-xs">
              <span class="inline-flex items-center gap-1 px-space-sm py-space-xs rounded-full bg-primary-fixed text-primary text-label-md">
                <span class="material-symbols-outlined text-[16px]">celebration</span>
                <span>${escapeHtml(list.occasion)}</span>
              </span>
              ${
                list.eventDate
                  ? `
                  <span class="inline-flex items-center gap-1 px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface text-label-md">
                    <span class="material-symbols-outlined text-[16px] text-tertiary">calendar_clock</span>
                    <span>${escapeHtml(formatDateSpanish(list.eventDate))}${
                      daysLeft !== null && daysLeft >= 0 ? ` • <strong>Faltan ${daysLeft} días</strong>` : ''
                    }</span>
                  </span>
                `
                  : ''
              }
            </div>
            <button type="button" id="open-list-admin-btn" class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface text-label-sm transition-colors group cursor-pointer">
              <span class="material-symbols-outlined text-[16px] text-primary">admin_panel_settings</span>
              <span>¿Eres el dueño? <strong class="text-primary underline decoration-primary/30">Ingresar Clave Admin</strong></span>
            </button>
          </div>

          <div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md">
            <div class="space-y-space-xs">
              <h1 class="text-headline-lg text-on-surface tracking-tight flex items-center gap-space-xs flex-wrap">
                <span>${escapeHtml(list.title)}</span>
                <span class="text-2xl select-none">${list.emoji || '🎁'}</span>
              </h1>
              <p class="text-label-md text-on-surface-variant flex items-center gap-space-xs">
                <span class="w-2 h-2 rounded-full bg-secondary"></span>
                <span>Creada por ${escapeHtml(list.hostName)} • Compartida por Regalista</span>
              </p>
            </div>

            <div class="flex items-center flex-wrap gap-space-xs">
              <button type="button" id="shared-copy-link" class="inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-primary-container text-on-primary text-label-md shadow-[0_4px_14px_rgba(79,70,229,0.22)] hover:bg-primary transition-all active:scale-95 cursor-pointer">
                <span class="material-symbols-outlined text-[18px]">link</span>
                <span>Copiar enlace</span>
              </button>
              <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-space-xs px-space-md py-space-sm rounded-lg bg-secondary text-on-secondary text-label-md shadow-sm hover:opacity-95 transition-all">
                <span class="material-symbols-outlined text-[18px]">chat</span>
                <span>WhatsApp</span>
              </a>
              <button type="button" id="shared-open-qr" title="Mostrar código QR" class="inline-flex items-center justify-center p-space-sm rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer">
                <span class="material-symbols-outlined text-[20px]">qr_code_2</span>
              </button>
            </div>
          </div>

          <!-- Welcome Note -->
          <div class="p-space-md rounded-xl bg-surface-container-low/70 flex items-start gap-space-sm">
            <div class="w-9 h-9 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0 mt-0.5 font-bold text-sm">
              ${escapeHtml(list.hostInitials || 'RG')}
            </div>
            <div class="space-y-0.5">
              <p class="text-label-sm uppercase tracking-wider text-primary font-semibold">Nota de ${escapeHtml(list.hostName)}</p>
              <p class="text-body-md text-on-surface leading-relaxed">“${escapeHtml(list.welcomeNote)}”</p>
            </div>
          </div>

          <!-- Stats Bar -->
          <div class="pt-space-xs flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
            <div class="flex items-center gap-space-md text-body-sm text-on-surface-variant flex-wrap">
              <span class="flex items-center gap-1 font-semibold text-on-surface">
                <span class="material-symbols-outlined text-[18px] text-primary">inventory_2</span>
                <span>${total} regalos en total</span>
              </span>
              <span class="text-outline-variant">•</span>
              <span class="flex items-center gap-1 text-secondary font-semibold">
                <span class="material-symbols-outlined text-[18px]">check_circle</span>
                <span>${reserved} reservados</span>
              </span>
              <span class="text-outline-variant">•</span>
              <span class="flex items-center gap-1 text-on-surface font-semibold">
                <span class="material-symbols-outlined text-[18px] text-primary-container">shopping_bag</span>
                <span>${available} disponibles</span>
              </span>
            </div>

            <div class="flex items-center gap-space-sm w-full md:w-64">
              <div class="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden flex">
                <div class="bg-secondary h-full rounded-full transition-all duration-500" style="width: ${pct}%"></div>
              </div>
              <span class="text-label-sm text-on-surface-variant shrink-0">${pct}% regalado</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Helper Banner -->
      <div class="bg-surface-container-low rounded-xl p-space-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm">
        <div class="flex items-center gap-space-sm">
          <span class="material-symbols-outlined text-secondary text-[22px] shrink-0">volunteer_activism</span>
          <p class="text-body-sm text-on-surface">
            <strong class="font-semibold">Cómo funciona apartar:</strong> ¡No pagas en Regalista! Compra el regalo en la tienda que prefieras y luego haz clic en “Apartar regalo” para evitar repetidos en secreto.
          </p>
        </div>
      </div>

      <!-- Filter & Search Bar -->
      <div class="bg-surface-container-lowest rounded-xl p-space-sm md:p-space-md shadow-[0_1px_4px_rgba(24,24,27,0.03)] border border-outline-variant/20 flex flex-col md:flex-row md:items-center justify-between gap-space-md">
        <div class="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5" id="shared-filter-tabs">
          <button type="button" data-filter="all" class="filter-tab px-space-md py-1.5 rounded-lg text-label-md bg-primary-container text-on-primary transition-all whitespace-nowrap shadow-sm cursor-pointer">
            Todos (${total})
          </button>
          <button type="button" data-filter="available" class="filter-tab px-space-md py-1.5 rounded-lg text-label-md text-on-surface-variant hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer">
            Solo disponibles (${available})
          </button>
          <button type="button" data-filter="priority" class="filter-tab px-space-md py-1.5 rounded-lg text-label-md text-on-surface-variant hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer">
            Alta prioridad (${highPriorityCount})
          </button>
          <button type="button" data-filter="under50" class="filter-tab px-space-md py-1.5 rounded-lg text-label-md text-on-surface-variant hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer">
            Menos de $50 (${under50Count})
          </button>
        </div>

        <div class="flex items-center gap-space-sm flex-1 md:max-w-md justify-end">
          <div class="relative w-full">
            <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
            <input
              id="shared-search-input"
              type="text"
              placeholder="Buscar regalos..."
              class="w-full pl-9 pr-space-md py-1.5 bg-surface-container-low rounded-lg text-body-sm text-on-surface outline-none focus:bg-surface-container focus:ring-1 focus:ring-primary/20 transition-all placeholder:text-outline"
            />
          </div>
          <div class="relative shrink-0">
            <select id="shared-sort-select" class="appearance-none bg-surface-container-low hover:bg-surface-container text-on-surface text-label-md pl-3 pr-8 py-2 rounded-lg outline-none cursor-pointer transition-colors">
              <option value="priority">Prioridad: Mayor</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
            </select>
            <span class="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px] pointer-events-none">expand_more</span>
          </div>
        </div>
      </div>

      <!-- Items Grid -->
      <div id="shared-items-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
        ${list.items.map((item) => renderGiftCard(item, list.currency)).join('')}
      </div>

      <!-- Empty Filter State -->
      <div id="shared-no-results" class="${total === 0 ? '' : 'hidden'} py-space-xl text-center bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
        <div class="w-16 h-16 rounded-full bg-surface-container mx-auto flex items-center justify-center text-on-surface-variant mb-space-sm">
          <span class="material-symbols-outlined text-[32px]">search_off</span>
        </div>
        <h3 class="text-headline-sm text-on-surface mb-1">No se encontraron regalos</h3>
        <p class="text-body-md text-on-surface-variant max-w-sm mx-auto mb-space-md">Prueba limpiando los filtros o usando otra palabra de búsqueda.</p>
        <button type="button" id="shared-reset-filters" class="px-space-md py-space-sm bg-primary-container text-on-primary rounded-lg text-label-md hover:bg-primary transition-colors cursor-pointer">
          Mostrar todos
        </button>
      </div>

      <!-- Floating Reminder Pill -->
      <div class="sticky bottom-6 z-30 max-w-lg mx-auto">
        <div class="bg-inverse-surface text-inverse-on-surface px-space-md py-space-sm rounded-full shadow-2xl flex items-center justify-between gap-space-md border border-white/10 backdrop-blur-md">
          <div class="flex items-center gap-space-xs min-w-0">
            <span class="material-symbols-outlined text-secondary-fixed text-[20px] shrink-0">help_outline</span>
            <p class="text-label-md truncate">¿Vas a comprar un regalo? ¡No olvides marcarlo como apartado!</p>
          </div>
          <a href="#/crear" class="shrink-0 text-secondary-fixed hover:underline text-label-sm font-bold uppercase tracking-wider">
            Crea tu lista
          </a>
        </div>
      </div>
    </div>
  `
}

export function bindSharedWishlistView(slug, rerender) {
  const list = store.getListBySlug(slug)
  if (!list) return

  // Guest password gate handler
  const gateForm = document.getElementById('guest-gate-form')
  if (gateForm) {
    gateForm.addEventListener('submit', (e) => {
      e.preventDefault()
      const val = document.getElementById('guest-code-input')?.value.trim().toUpperCase()
      if (val === list.guestCode.toUpperCase()) {
        markListUnlocked(list.slug)
        showToast('¡Acceso concedido a la lista!')
        rerender()
      } else {
        document.getElementById('guest-code-error')?.classList.remove('hidden')
      }
    })
    return
  }

  // Modal helpers
  const toggleModal = (id, show) => {
    const el = document.getElementById(id)
    if (el) el.classList.toggle('hidden', !show)
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => toggleModal(btn.dataset.closeModal, false))
  })

  // Copy link & QR
  document.getElementById('shared-copy-link')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(buildShareUrl(list.slug)).catch(() => {})
    showToast('Enlace de la lista copiado al portapapeles')
  })
  document.getElementById('shared-open-qr')?.addEventListener('click', () => toggleModal('qr-modal', true))
  document.getElementById('open-list-admin-btn')?.addEventListener('click', () => toggleModal('list-admin-modal', true))

  // Admin Key modal submit
  document.getElementById('list-admin-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const val = document.getElementById('list-admin-key-input')?.value.trim().toUpperCase()
    if (val === list.adminKey.toUpperCase()) {
      toggleModal('list-admin-modal', false)
      showToast('Acceso de administrador verificado')
      navigate(`/admin/${list.slug}`)
    } else {
      document.getElementById('list-admin-key-error')?.classList.remove('hidden')
    }
  })

  // Open claim modal
  document.querySelectorAll('[data-open-claim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = list.items.find((i) => i.id === btn.dataset.openClaim)
      if (!item) return
      document.getElementById('claim-gift-id').value = item.id
      document.getElementById('claim-modal-title').textContent = item.title
      document.getElementById('claim-modal-store').textContent = `${item.store || 'Tienda'} • ${formatCurrency(
        item.price,
        list.currency
      )}`
      document.getElementById('claim-buyer-name').value = ''
      document.getElementById('claim-buyer-msg').value = ''
      toggleModal('claim-modal', true)
    })
  })

  // Confirm claim
  document.getElementById('claim-gift-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const giftId = document.getElementById('claim-gift-id')?.value
    const buyerName = document.getElementById('claim-buyer-name')?.value || ''
    const buyerMessage = document.getElementById('claim-buyer-msg')?.value || ''
    if (!giftId) return
    store.claimGift(list.slug, giftId, { buyerName, buyerMessage })
    toggleModal('claim-modal', false)
    showToast(`🎁 ¡Regalo apartado en secreto! ${list.hostName} no sabrá que fuiste tú.`)
    rerender()
  })

  // Group gift contributions
  document.querySelectorAll('[data-contribute-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const giftId = btn.dataset.contributeId
      let amount = btn.dataset.amount
      if (amount === 'custom') {
        const entered = window.prompt('¿Cuánto deseas aportar (en USD)?', '75')
        if (!entered) return
        amount = parseFloat(entered)
        if (!amount || amount <= 0) return
      }
      store.contributeToGift(list.slug, giftId, Number(amount))
      showToast(`¡Gracias! Aportaste $${amount} al regalo grupal.`)
      rerender()
    })
  })

  // Filter, Search & Sort
  let currentFilter = 'all'
  let currentQuery = ''

  const applyFilters = () => {
    const cards = document.querySelectorAll('#shared-items-grid .item-card')
    let visible = 0
    cards.forEach((card) => {
      const status = card.dataset.status
      const priority = card.dataset.priority
      const price = parseFloat(card.dataset.price || '0')
      const title = (card.dataset.title || '').toLowerCase()

      let match = true
      if (currentFilter === 'available' && status !== 'available') match = false
      if (currentFilter === 'priority' && priority !== 'high') match = false
      if (currentFilter === 'under50' && !(price > 0 && price < 50)) match = false
      if (currentQuery && !title.includes(currentQuery)) match = false

      card.classList.toggle('hidden', !match)
      if (match) visible++
    })

    document.getElementById('shared-no-results')?.classList.toggle('hidden', visible > 0)
  }

  document.querySelectorAll('#shared-filter-tabs .filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentFilter = tab.dataset.filter
      document.querySelectorAll('#shared-filter-tabs .filter-tab').forEach((t) => {
        const active = t === tab
        t.className = active
          ? 'filter-tab px-space-md py-1.5 rounded-lg text-label-md bg-primary-container text-on-primary transition-all whitespace-nowrap shadow-sm cursor-pointer'
          : 'filter-tab px-space-md py-1.5 rounded-lg text-label-md text-on-surface-variant hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer'
      })
      applyFilters()
    })
  })

  document.getElementById('shared-search-input')?.addEventListener('input', (e) => {
    currentQuery = e.target.value.toLowerCase().trim()
    applyFilters()
  })

  document.getElementById('shared-sort-select')?.addEventListener('change', (e) => {
    const val = e.target.value
    const grid = document.getElementById('shared-items-grid')
    if (!grid) return
    const cards = Array.from(grid.querySelectorAll('.item-card'))
    cards.sort((a, b) => {
      const pa = parseFloat(a.dataset.price || '0')
      const pb = parseFloat(b.dataset.price || '0')
      const prioA = a.dataset.priority === 'high' ? 2 : a.dataset.priority === 'medium' ? 1 : 0
      const prioB = b.dataset.priority === 'high' ? 2 : b.dataset.priority === 'medium' ? 1 : 0
      if (val === 'price-asc') return pa - pb
      if (val === 'price-desc') return pb - pa
      return prioB - prioA
    })
    cards.forEach((c) => grid.appendChild(c))
  })

  document.getElementById('shared-reset-filters')?.addEventListener('click', () => {
    currentFilter = 'all'
    currentQuery = ''
    const searchInput = document.getElementById('shared-search-input')
    if (searchInput) searchInput.value = ''
    document.querySelector('#shared-filter-tabs .filter-tab[data-filter="all"]')?.click()
  })
}
