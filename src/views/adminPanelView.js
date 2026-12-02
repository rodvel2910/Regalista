import { formatCurrency, store } from '../data/store.js'
import { buildShareUrl, navigate } from '../router.js'
import { escapeHtml, showToast } from '../components/layout.js'

function renderPriorityBadge(priority) {
  if (priority === 'high') {
    return `
      <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-label-sm">
        <span class="material-symbols-outlined material-symbols-filled text-[14px]">star</span>
        <span>Alta Prioridad</span>
      </span>
    `
  }
  if (priority === 'low') {
    return `
      <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-low text-on-surface-variant text-label-sm">
        <span>Baja</span>
      </span>
    `
  }
  return `
    <span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface-variant text-label-sm">
      <span>Media</span>
    </span>
  `
}

export function renderAdminPanelView(slug) {
  const list = store.getListBySlug(slug) || store.getListBySlug('cumple-ana')
  const total = list.items.length
  const reserved = list.items.filter((i) => i.status === 'reserved').length
  const available = total - reserved
  const percent = total > 0 ? Math.round((reserved / total) * 100) : 0

  return `
    <div class="flex flex-col w-full">
      <!-- 1. Indigo Top Admin Bar -->
      <div class="w-full bg-primary-container text-on-primary shadow-sm">
        <div class="max-w-[1200px] mx-auto px-gutter py-space-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm">
          <div class="flex items-center gap-space-sm">
            <div class="w-8 h-8 rounded-lg bg-primary/40 flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined material-symbols-filled text-[20px] text-on-primary">admin_panel_settings</span>
            </div>
            <div class="flex items-center gap-space-sm flex-wrap">
              <span class="text-label-lg text-on-primary tracking-wide">Modo Administrador</span>
              <span class="hidden md:inline-block text-on-primary-container text-body-sm">•</span>
              <span class="text-body-sm text-on-primary-container">Clave: <strong class="font-mono text-on-primary">${escapeHtml(list.adminKey)}</strong></span>
            </div>
          </div>

          <div class="flex items-center gap-space-sm self-end sm:self-auto flex-wrap">
            <a
              href="#/l/${encodeURIComponent(list.slug)}"
              class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary/30 hover:bg-primary/50 text-on-primary text-label-md transition-colors"
            >
              <span class="material-symbols-outlined text-[16px]">visibility</span>
              <span>Vista invitado</span>
            </a>
            <button
              type="button"
              id="admin-open-settings"
              class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-primary/40 hover:bg-primary/60 text-on-primary text-label-md transition-colors cursor-pointer"
            >
              <span class="material-symbols-outlined text-[16px]">tune</span>
              <span>Editar ajustes</span>
            </button>
            <a
              href="#/"
              class="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-lg bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-on-primary text-label-md transition-colors"
            >
              <span class="material-symbols-outlined text-[16px]">logout</span>
              <span>Salir</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Dashboard Container -->
      <div class="max-w-[1200px] w-full mx-auto px-gutter py-space-xl flex flex-col gap-space-xl">
        <!-- 2. Summary Header & Actions -->
        <section class="flex flex-col gap-space-lg">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div class="flex flex-col gap-space-xs">
              <div class="flex items-center gap-space-sm flex-wrap">
                <span class="px-space-sm py-space-xs rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm uppercase tracking-wider">Panel de Control</span>
                <span class="text-body-sm text-on-surface-variant">
                  ${list.isPrivate ? `Lista privada • Código: ${escapeHtml(list.guestCode)}` : 'Enlace compartible activo'}
                </span>
              </div>
              <h1 class="text-headline-lg text-on-surface">${escapeHtml(list.title)} - Admin</h1>
              <p class="text-body-md text-on-surface-variant">
                Gestiona los regalos, revisa las reservas y mantén tu lista siempre actualizada.
              </p>
            </div>

            <div class="flex items-center gap-space-sm shrink-0 flex-wrap">
              <button
                type="button"
                id="admin-copy-share-url"
                class="inline-flex items-center justify-center gap-space-xs px-space-md py-space-sm rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-label-md transition-colors cursor-pointer"
              >
                <span class="material-symbols-outlined text-[18px]">share</span>
                <span>Copiar enlace</span>
              </button>
              <button
                type="button"
                id="admin-open-add-gift"
                class="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <span class="material-symbols-outlined text-[20px]">add</span>
                <span>Agregar regalo</span>
              </button>
            </div>
          </div>

          <!-- 3 Summary Stat Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-space-lg">
            <div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/20 flex items-center justify-between gap-space-md">
              <div class="flex flex-col gap-space-xs">
                <span class="text-label-md text-on-surface-variant uppercase">Total regalos</span>
                <span class="text-display-lg text-on-surface">${total}</span>
                <span class="text-body-sm text-on-surface-variant">En tu lista activa</span>
              </div>
              <div class="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                <span class="material-symbols-outlined text-[26px]">featured_seasonal_and_gifts</span>
              </div>
            </div>

            <div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/20 flex items-center justify-between gap-space-md relative overflow-hidden">
              <div class="flex flex-col gap-space-xs z-10">
                <span class="text-label-md text-on-secondary-container uppercase">Reservados</span>
                <span class="text-display-lg text-secondary">${reserved}</span>
                <span class="text-body-sm text-on-surface-variant">Con comprador asignado</span>
              </div>
              <div class="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg class="w-14 h-14 -rotate-90 text-secondary" viewBox="0 0 36 36">
                  <path class="text-surface-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-width="3.5"></path>
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" stroke-dasharray="${percent}, 100" stroke-linecap="round" stroke-width="3.5"></path>
                </svg>
                <span class="absolute text-label-sm text-secondary">${percent}%</span>
              </div>
            </div>

            <div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/20 flex items-center justify-between gap-space-md">
              <div class="flex flex-col gap-space-xs">
                <span class="text-label-md text-on-surface-variant uppercase">Disponibles</span>
                <span class="text-display-lg text-primary">${available}</span>
                <span class="text-body-sm text-on-surface-variant">Listos para elegir</span>
              </div>
              <div class="w-12 h-12 rounded-xl bg-primary-fixed/60 flex items-center justify-center text-primary shrink-0">
                <span class="material-symbols-outlined text-[26px]">inventory_2</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Gifts Table -->
        <section class="flex flex-col gap-space-md">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h2 class="text-headline-md text-on-surface">Lista de Regalos</h2>
            <span class="text-body-sm text-on-surface-variant">
              ${
                list.secretReservations
                  ? 'Modo sorpresa activo: los compradores están ocultos'
                  : `Mostrando ${total} artículos`
              }
            </span>
          </div>

          <div class="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden">
            <div class="hidden lg:grid lg:grid-cols-12 gap-space-md px-space-lg py-space-md bg-surface-container-low text-on-surface-variant text-label-sm uppercase tracking-wider">
              <div class="col-span-4">Regalo</div>
              <div class="col-span-2">Prioridad &amp; Precio</div>
              <div class="col-span-2">Estado</div>
              <div class="col-span-2">Comprador</div>
              <div class="col-span-2 text-right">Acciones</div>
            </div>

            <div class="flex flex-col divide-y divide-outline-variant/15 p-space-xs sm:p-space-sm">
              ${
                list.items.length === 0
                  ? `
                  <div class="p-10 text-center text-body-md text-on-surface-variant">
                    Aún no tienes regalos en esta lista. Haz clic en <strong>+ Agregar regalo</strong> para empezar.
                  </div>
                `
                  : list.items
                      .map((item) => {
                        const isReserved = item.status === 'reserved'
                        return `
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-center p-space-md rounded-xl hover:bg-surface-container-low/60 transition-colors">
                          <div class="lg:col-span-4 flex items-center gap-space-md min-w-0">
                            ${
                              item.image
                                ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-14 h-14 rounded-lg object-cover shrink-0 bg-surface-container" />`
                                : `<div class="w-14 h-14 rounded-lg bg-primary-fixed/50 flex items-center justify-center text-primary shrink-0"><span class="material-symbols-outlined text-[24px]">redeem</span></div>`
                            }
                            <div class="flex flex-col min-w-0">
                              <span class="text-headline-sm text-on-surface truncate">${escapeHtml(item.title)}</span>
                              <a href="${escapeHtml(item.url || '#')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-space-xs text-label-md text-primary hover:underline w-fit">
                                <span>Ver en tienda</span>
                                <span class="material-symbols-outlined text-[14px]">north_east</span>
                              </a>
                            </div>
                          </div>

                          <div class="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-space-xs">
                            ${renderPriorityBadge(item.priority)}
                            <span class="text-headline-sm text-on-surface">${formatCurrency(item.price, list.currency)}</span>
                          </div>

                          <div class="lg:col-span-2 flex items-center">
                            ${
                              isReserved
                                ? `<span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-error-container/60 text-on-error-container text-label-md"><span class="material-symbols-outlined material-symbols-filled text-[15px]">lock</span><span>Reservado</span></span>`
                                : `<span class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-secondary-container/60 text-on-secondary-container text-label-md"><span class="material-symbols-outlined material-symbols-filled text-[15px]">check_circle</span><span>Disponible</span></span>`
                            }
                          </div>

                          <div class="lg:col-span-2">
                            ${
                              !isReserved
                                ? `<span class="text-body-sm text-on-surface-variant">Sin asignar aún</span>`
                                : list.secretReservations
                                  ? `<div class="p-space-sm rounded-lg bg-surface-container flex items-center gap-1.5 text-label-md text-on-surface-variant"><span class="material-symbols-outlined text-[16px] text-secondary">visibility_off</span><span>Oculto (Sorpresa)</span></div>`
                                  : `
                                    <div class="p-space-sm rounded-lg bg-primary-fixed/40 flex flex-col gap-space-xs">
                                      <div class="flex items-center gap-space-xs text-on-primary-fixed-variant text-label-md">
                                        <span class="material-symbols-outlined text-[15px]">person</span>
                                        <span class="truncate">${escapeHtml(item.buyerName || 'Amigo secreto')}</span>
                                      </div>
                                      ${
                                        item.buyerMessage
                                          ? `<p class="text-body-sm text-on-surface-variant line-clamp-2 italic">“${escapeHtml(item.buyerMessage)}”</p>`
                                          : ''
                                      }
                                    </div>
                                  `
                            }
                          </div>

                          <div class="lg:col-span-2 flex items-center justify-end gap-space-xs flex-wrap">
                            ${
                              isReserved
                                ? `<button type="button" data-release-gift="${item.id}" class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high text-label-md transition-colors cursor-pointer"><span class="material-symbols-outlined text-[16px]">lock_open</span><span>Liberar</span></button>`
                                : ''
                            }
                            <button type="button" data-edit-gift="${item.id}" class="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container text-label-md transition-colors cursor-pointer">
                              <span class="material-symbols-outlined text-[16px]">edit</span>
                              <span>Editar</span>
                            </button>
                            <button type="button" data-delete-gift="${item.id}" title="Eliminar" class="inline-flex items-center justify-center p-space-xs rounded-lg text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-colors cursor-pointer">
                              <span class="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </div>
                        </div>
                      `
                      })
                      .join('')
              }
            </div>
          </div>
        </section>
      </div>

      <!-- Add / Edit Gift Modal -->
      <div id="admin-gift-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm">
        <div class="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-space-lg shadow-2xl relative">
          <button type="button" data-close-admin-modal="admin-gift-modal" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
          <h3 id="admin-gift-modal-heading" class="text-headline-md text-on-surface mb-4">Agregar nuevo regalo</h3>
          <form id="admin-gift-form" class="space-y-4">
            <input type="hidden" id="admin-edit-gift-id" />
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="admin-gift-title">Nombre del regalo *</label>
              <input id="admin-gift-title" required type="text" placeholder="Ej. Audífonos Sony WH-1000XM5" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-label-md text-on-surface mb-1" for="admin-gift-price">Precio estimado</label>
                <input id="admin-gift-price" type="number" step="0.01" min="0" placeholder="99.00" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label class="block text-label-md text-on-surface mb-1" for="admin-gift-priority">Prioridad</label>
                <select id="admin-gift-priority" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="high">Alta Prioridad</option>
                  <option value="medium" selected>Media</option>
                  <option value="low">Baja / Opcional</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-label-md text-on-surface mb-1" for="admin-gift-store">Tienda</label>
                <input id="admin-gift-store" type="text" placeholder="Ej. Amazon, Mercado Libre" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label class="block text-label-md text-on-surface mb-1" for="admin-gift-url">Enlace a tienda</label>
                <input id="admin-gift-url" type="url" placeholder="https://..." class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="admin-gift-notes">Notas o especificaciones</label>
              <input id="admin-gift-notes" type="text" placeholder="Color, talla o detalles extra" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary/30" />
            </div>
            <div class="flex items-center justify-end gap-2 pt-2">
              <button type="button" data-close-admin-modal="admin-gift-modal" class="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-label-md hover:bg-surface-container-high cursor-pointer">Cancelar</button>
              <button type="submit" class="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-md hover:bg-primary shadow-sm cursor-pointer">Guardar regalo</button>
            </div>
          </form>
        </div>
      </div>

      <!-- List Settings Modal -->
      <div id="admin-settings-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-space-md bg-inverse-surface/40 backdrop-blur-sm">
        <div class="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-space-lg shadow-2xl relative">
          <button type="button" data-close-admin-modal="admin-settings-modal" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer">
            <span class="material-symbols-outlined text-[18px]">close</span>
          </button>
          <h3 class="text-headline-md text-on-surface mb-4">Ajustes de la lista</h3>
          <form id="admin-settings-form" class="space-y-4">
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="settings-title">Título de la lista</label>
              <input id="settings-title" type="text" required value="${escapeHtml(list.title)}" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md" />
            </div>
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="settings-date">Fecha del evento</label>
              <input id="settings-date" type="date" value="${escapeHtml(list.eventDate || '')}" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md" />
            </div>
            <div>
              <label class="block text-label-md text-on-surface mb-1" for="settings-note">Nota de bienvenida</label>
              <textarea id="settings-note" rows="3" class="w-full px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-md resize-none">${escapeHtml(list.welcomeNote || '')}</textarea>
            </div>
            <label class="flex items-center justify-between p-3 rounded-lg bg-surface-container-low cursor-pointer">
              <span class="text-label-md text-on-surface">Modo reservas secretas (ocultar compradores)</span>
              <input id="settings-secret" type="checkbox" ${list.secretReservations ? 'checked' : ''} class="w-4 h-4 accent-secondary" />
            </label>
            <label class="flex items-center justify-between p-3 rounded-lg bg-surface-container-low cursor-pointer">
              <span class="text-label-md text-on-surface">Lista privada con código de acceso</span>
              <input id="settings-private" type="checkbox" ${list.isPrivate ? 'checked' : ''} class="w-4 h-4 accent-primary" />
            </label>
            <div class="flex items-center justify-end gap-2 pt-2">
              <button type="button" data-close-admin-modal="admin-settings-modal" class="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-label-md cursor-pointer">Cancelar</button>
              <button type="submit" class="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-md hover:bg-primary cursor-pointer">Guardar cambios</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `
}

export function bindAdminPanelView(slug, rerender) {
  const list = store.getListBySlug(slug) || store.getListBySlug('cumple-ana')
  if (!list) {
    navigate('/')
    return
  }

  const toggleModal = (id, show) => {
    document.getElementById(id)?.classList.toggle('hidden', !show)
  }

  document.querySelectorAll('[data-close-admin-modal]').forEach((btn) => {
    btn.addEventListener('click', () => toggleModal(btn.dataset.closeAdminModal, false))
  })

  document.getElementById('admin-copy-share-url')?.addEventListener('click', () => {
    navigator.clipboard?.writeText(buildShareUrl(list.slug)).catch(() => {})
    showToast('Enlace para invitados copiado al portapapeles')
  })

  document.getElementById('admin-open-settings')?.addEventListener('click', () => {
    toggleModal('admin-settings-modal', true)
  })

  // Open add gift modal
  document.getElementById('admin-open-add-gift')?.addEventListener('click', () => {
    document.getElementById('admin-gift-modal-heading').textContent = 'Agregar nuevo regalo'
    document.getElementById('admin-edit-gift-id').value = ''
    document.getElementById('admin-gift-title').value = ''
    document.getElementById('admin-gift-price').value = ''
    document.getElementById('admin-gift-priority').value = 'medium'
    document.getElementById('admin-gift-store').value = ''
    document.getElementById('admin-gift-url').value = ''
    document.getElementById('admin-gift-notes').value = ''
    toggleModal('admin-gift-modal', true)
  })

  // Edit gift
  document.querySelectorAll('[data-edit-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = list.items.find((i) => i.id === btn.dataset.editGift)
      if (!item) return
      document.getElementById('admin-gift-modal-heading').textContent = 'Editar regalo'
      document.getElementById('admin-edit-gift-id').value = item.id
      document.getElementById('admin-gift-title').value = item.title
      document.getElementById('admin-gift-price').value = item.price || ''
      document.getElementById('admin-gift-priority').value = item.priority || 'medium'
      document.getElementById('admin-gift-store').value = item.store || ''
      document.getElementById('admin-gift-url').value = item.url || ''
      document.getElementById('admin-gift-notes').value = item.notes || ''
      toggleModal('admin-gift-modal', true)
    })
  })

  // Save gift (add or update)
  document.getElementById('admin-gift-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const editId = document.getElementById('admin-edit-gift-id')?.value
    const payload = {
      title: document.getElementById('admin-gift-title')?.value.trim(),
      price: parseFloat(document.getElementById('admin-gift-price')?.value || '0') || 0,
      priority: document.getElementById('admin-gift-priority')?.value || 'medium',
      store: document.getElementById('admin-gift-store')?.value.trim() || 'Tienda online',
      url: document.getElementById('admin-gift-url')?.value.trim() || 'https://amazon.com',
      notes: document.getElementById('admin-gift-notes')?.value.trim() || '',
    }
    if (!payload.title) return

    if (editId) {
      store.updateGift(list.slug, editId, payload)
      showToast('Regalo actualizado')
    } else {
      store.addGift(list.slug, payload)
      showToast('Regalo agregado a la lista')
    }
    toggleModal('admin-gift-modal', false)
    rerender()
  })

  // Release gift
  document.querySelectorAll('[data-release-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.releaseGift(list.slug, btn.dataset.releaseGift)
      showToast('Reserva liberada: el regalo vuelve a estar disponible')
      rerender()
    })
  })

  // Delete gift
  document.querySelectorAll('[data-delete-gift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.deleteGift(list.slug, btn.dataset.deleteGift)
      showToast('Regalo eliminado de la lista')
      rerender()
    })
  })

  // Save settings
  document.getElementById('admin-settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    store.updateList(list.slug, {
      title: document.getElementById('settings-title')?.value.trim() || list.title,
      eventDate: document.getElementById('settings-date')?.value || '',
      welcomeNote: document.getElementById('settings-note')?.value.trim() || '',
      secretReservations: Boolean(document.getElementById('settings-secret')?.checked),
      isPrivate: Boolean(document.getElementById('settings-private')?.checked),
    })
    toggleModal('admin-settings-modal', false)
    showToast('Ajustes de la lista guardados')
    rerender()
  })
}
