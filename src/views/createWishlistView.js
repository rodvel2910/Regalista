import { DEMO_IMAGES, OCCASIONS, slugify, store, formatCurrency } from '../data/store.js'
import { navigate } from '../router.js'
import { escapeHtml, showToast } from '../components/layout.js'

const DRAFT_STORAGE_KEY = 'regalista_create_draft_v1'

function createInitialDraft(initialOccasion) {
  return {
    title: 'Boda de Verano & Luna de Miel',
    hostName: 'Elena & Marco',
    occasion: initialOccasion || 'Boda',
    eventDate: '2026-08-24',
    currency: 'USD',
    welcomeNote:
      '¡Gracias por celebrar con nosotros! Siéntete libre de elegir cualquier detalle de esta lista o aportar en grupo para los regalos grandes.',
    secretReservations: true,
    isPrivate: true,
    allowGroupGifting: true,
    items: [
      {
        id: 'draft-1',
        title: 'Olla de Hierro Fundido Le Creuset 5.5 Qt',
        store: 'Le Creuset Oficial',
        url: 'https://lecreuset.com',
        price: 420.0,
        priority: 'high',
        tag: 'Alta Prioridad',
        notes: '5.5 Qt • Rojo Cereza',
        image: DEMO_IMAGES.dutchOven,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
      {
        id: 'draft-2',
        title: 'Set de 5 Cuchillos Global Classic',
        store: 'Williams Sonoma',
        url: 'https://williams-sonoma.com',
        price: 299.95,
        priority: 'medium',
        tag: 'Media',
        notes: 'Acero Cromova 18 • Bloque magnético incluido',
        image: DEMO_IMAGES.knives,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
    ],
  }
}

function loadDraft(initialOccasion) {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (initialOccasion) parsed.occasion = initialOccasion
      return parsed
    }
  } catch {
    // ignore
  }
  return createInitialDraft(initialOccasion)
}

export function renderCreateWishlistView(query) {
  const initialOccasion = query?.get('occasion') || ''
  const draft = loadDraft(initialOccasion)
  const previewSlug = slugify(draft.title)

  return `
    <div class="max-w-[1200px] w-full mx-auto px-gutter py-space-lg flex flex-col gap-space-lg">
      <!-- Top Workflow Bar -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-space-md pb-space-xs">
        <div>
          <nav aria-label="Breadcrumb" class="flex items-center gap-space-xs text-on-surface-variant text-label-md mb-space-xs">
            <a href="#/" class="hover:text-primary transition-colors">Inicio</a>
            <span class="material-symbols-outlined text-[14px]">chevron_right</span>
            <span class="text-primary font-bold">Nueva Lista</span>
          </nav>
          <h1 class="text-headline-lg text-on-surface tracking-tight">Crea tu Lista de Regalos</h1>
        </div>

        <!-- Step Indicator -->
        <div class="inline-flex items-center p-1.5 rounded-full bg-surface-container shadow-sm self-start md:self-auto">
          <div class="flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container text-on-primary text-label-md shadow-sm">
            <span class="flex items-center justify-center w-5 h-5 rounded-full bg-on-primary text-primary text-label-sm">1</span>
            <span>Detalles y Ocasión</span>
          </div>
          <span class="material-symbols-outlined text-outline text-[16px] px-1">arrow_forward</span>
          <div class="flex items-center gap-2 px-3 py-1 text-on-surface-variant text-label-md">
            <span class="flex items-center justify-center w-5 h-5 rounded-full bg-surface-container-high text-on-surface text-label-sm">2</span>
            <span class="hidden sm:inline">Agregar Regalos</span>
          </div>
          <span class="material-symbols-outlined text-outline text-[16px] px-1">arrow_forward</span>
          <div class="flex items-center gap-2 px-3 py-1 text-on-surface-variant text-label-md">
            <span class="flex items-center justify-center w-5 h-5 rounded-full bg-surface-container-high text-on-surface text-label-sm">3</span>
            <span class="hidden sm:inline">Compartir</span>
          </div>
        </div>
      </div>

      <!-- Reassurance Banner -->
      <div class="relative overflow-hidden rounded-xl bg-surface-container-low p-space-md shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
        <div class="flex items-start sm:items-center gap-space-sm z-10">
          <div class="p-2 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
            <span class="material-symbols-outlined material-symbols-filled text-[22px]">shield_with_heart</span>
          </div>
          <div>
            <p class="text-headline-sm text-on-surface font-semibold">Sin cuentas. Sin contraseñas.</p>
            <p class="text-body-sm text-on-surface-variant">Generamos una clave secreta única para que edites y administres tu lista en cualquier momento con total privacidad.</p>
          </div>
        </div>
        <div class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-primary text-label-sm self-start sm:self-center shrink-0">
          <span class="material-symbols-outlined text-[16px]">vpn_key</span>
          <span>Clave generada al publicar</span>
        </div>
      </div>

      <!-- Main 2-Column Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <!-- LEFT COLUMN: Settings -->
        <section class="lg:col-span-6 flex flex-col gap-space-lg bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-outline-variant/20">
          <div class="flex items-center justify-between pb-space-xs">
            <div class="flex items-center gap-2">
              <span class="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-fixed text-primary text-label-md">01</span>
              <h2 class="text-headline-md text-on-surface tracking-tight">Configuración de la Lista</h2>
            </div>
            <span class="text-label-sm text-outline uppercase tracking-wider">Campos requeridos *</span>
          </div>

          <!-- Title -->
          <div class="flex flex-col gap-1.5">
            <label class="text-label-lg text-on-surface flex items-center justify-between" for="list-title">
              <span>Título de la lista <span class="text-primary">*</span></span>
              <span class="text-on-surface-variant text-body-sm" id="title-char-count">${draft.title.length}/80</span>
            </label>
            <input
              id="list-title"
              type="text"
              maxlength="80"
              value="${escapeHtml(draft.title)}"
              placeholder="Ej. Cumpleaños #30 de Maya"
              class="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <!-- Host Name -->
          <div class="flex flex-col gap-1.5">
            <label class="text-label-lg text-on-surface" for="host-name">Anfitrión / Festejado</label>
            <input
              id="host-name"
              type="text"
              value="${escapeHtml(draft.hostName || '')}"
              placeholder="Ej. Elena & Marco"
              class="w-full px-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>

          <!-- Occasion Chips -->
          <div class="flex flex-col gap-2">
            <label class="text-label-lg text-on-surface">Seleccionar Ocasión</label>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2" id="occasion-grid">
              ${OCCASIONS.map((occ) => {
                const selected = occ.id === draft.occasion
                return `
                  <button
                    type="button"
                    data-occasion="${occ.id}"
                    class="occasion-chip flex items-center gap-2 px-3 py-2.5 rounded-lg text-label-md transition-all text-left cursor-pointer ${
                      selected
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                    }"
                  >
                    <span class="text-base">${occ.emoji}</span>
                    <span class="truncate">${occ.label}</span>
                  </button>
                `
              }).join('')}
            </div>
          </div>

          <!-- Date & Currency -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div class="flex flex-col gap-1.5">
              <label class="text-label-lg text-on-surface flex items-center gap-1" for="event-date">
                <span>Fecha del Evento</span>
                <span class="text-on-surface-variant text-label-sm">(Opcional)</span>
              </label>
              <div class="relative">
                <input
                  id="event-date"
                  type="date"
                  value="${escapeHtml(draft.eventDate)}"
                  class="w-full pl-10 pr-space-md py-space-sm rounded-lg bg-surface-container-low text-on-surface text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
                <span class="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[20px] pointer-events-none">calendar_month</span>
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-label-lg text-on-surface" for="currency-select">Moneda</label>
              <div class="relative">
                <select
                  id="currency-select"
                  class="w-full pl-10 pr-8 py-space-sm rounded-lg bg-surface-container-low text-on-surface text-body-md appearance-none focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all cursor-pointer"
                >
                  ${[
                    ['USD', 'USD ($) Dólar'],
                    ['EUR', 'EUR (€) Euro'],
                    ['COP', 'COP ($) Peso Colombiano'],
                    ['MXN', 'MXN ($) Peso Mexicano'],
                    ['GBP', 'GBP (£) Libra Esterlina'],
                  ]
                    .map(
                      ([code, label]) =>
                        `<option value="${code}" ${draft.currency === code ? 'selected' : ''}>${label}</option>`
                    )
                    .join('')}
                </select>
                <span class="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[20px] pointer-events-none">payments</span>
                <span class="material-symbols-outlined absolute right-3 top-2.5 text-on-surface-variant text-[20px] pointer-events-none">expand_more</span>
              </div>
            </div>
          </div>

          <!-- Welcome Note -->
          <div class="flex flex-col gap-1.5">
            <label class="text-label-lg text-on-surface flex items-center justify-between" for="welcome-note">
              <span>Nota de bienvenida para invitados</span>
              <span class="text-on-surface-variant text-body-sm">Toque personal</span>
            </label>
            <textarea
              id="welcome-note"
              rows="3"
              placeholder="Escribe un mensaje cálido para familiares y amigos..."
              class="w-full p-space-md rounded-lg bg-surface-container-low text-on-surface text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
            >${escapeHtml(draft.welcomeNote)}</textarea>
          </div>

          <!-- Privacy Toggles -->
          <div class="space-y-3">
            <div class="p-space-md rounded-xl bg-surface-container-low flex items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-sm">
                <span class="material-symbols-outlined material-symbols-filled text-secondary text-[24px] mt-0.5">visibility_off</span>
                <div>
                  <p class="text-label-lg text-on-surface">Modo Reservas Secretas</p>
                  <p class="text-body-sm text-on-surface-variant leading-relaxed">
                    Oculta quién reservó cada regalo en tu vista para mantener la sorpresa hasta el día del evento.
                  </p>
                </div>
              </div>
              <label class="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input id="privacy-secret-toggle" type="checkbox" class="sr-only peer" ${draft.secretReservations ? 'checked' : ''} />
                <div class="w-11 h-6 bg-surface-dim rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
              </label>
            </div>

            <div class="p-space-md rounded-xl bg-surface-container-low flex items-start justify-between gap-space-md">
              <div class="flex items-start gap-space-sm">
                <span class="material-symbols-outlined material-symbols-filled text-tertiary text-[24px] mt-0.5">shield_lock</span>
                <div>
                  <p class="text-label-lg text-on-surface">Lista Privada con Código de Invitados</p>
                  <p class="text-body-sm text-on-surface-variant leading-relaxed">
                    Genera un código corto (ej. RG84K2) que tus invitados deberán ingresar para ver la lista.
                  </p>
                </div>
              </div>
              <label class="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
                <input id="privacy-private-toggle" type="checkbox" class="sr-only peer" ${draft.isPrivate ? 'checked' : ''} />
                <div class="w-11 h-6 bg-surface-dim rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-container"></div>
              </label>
            </div>
          </div>
        </section>

        <!-- RIGHT COLUMN: Item Builder & Live Draft Feed -->
        <section class="lg:col-span-6 flex flex-col gap-space-lg">
          <div class="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col gap-space-md">
            <div class="flex items-center justify-between pb-space-xs">
              <div class="flex items-center gap-2">
                <span class="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-fixed text-primary text-label-md">02</span>
                <h2 class="text-headline-md text-on-surface tracking-tight">Agrega tus Regalos</h2>
              </div>
              <span class="inline-flex items-center gap-1 text-label-sm text-secondary">
                <span class="material-symbols-outlined text-[15px]">bolt</span>
                <span>Autocompletado rápido</span>
              </span>
            </div>

            <!-- URL Fetcher -->
            <div class="flex flex-col gap-1.5">
              <label class="text-label-md text-on-surface" for="product-url">Enlace de tienda o producto</label>
              <div class="flex flex-col sm:flex-row gap-2">
                <div class="relative flex-1">
                  <input
                    id="product-url"
                    type="url"
                    placeholder="Pega enlace de Amazon, Mercado Libre, Etsy..."
                    class="w-full pl-10 pr-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                  />
                  <span class="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-[20px] pointer-events-none">link</span>
                </div>
                <button
                  type="button"
                  id="btn-fetch-details"
                  class="px-4 py-2.5 rounded-lg bg-surface-container text-primary hover:bg-primary hover:text-on-primary text-label-md flex items-center justify-center gap-1.5 shrink-0 transition-all shadow-sm cursor-pointer"
                >
                  <span class="material-symbols-outlined text-[18px]">auto_awesome</span>
                  <span>Auto-completar</span>
                </button>
              </div>
            </div>

            <!-- Name & Price -->
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
              <div class="sm:col-span-2 flex flex-col gap-1.5">
                <label class="text-label-md text-on-surface" for="item-title">Nombre del regalo</label>
                <input
                  id="item-title"
                  type="text"
                  placeholder="Ej. Cafetera Espresso Breville"
                  class="w-full px-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-label-md text-on-surface" for="item-price">Precio est.</label>
                <input
                  id="item-price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="99.00"
                  class="w-full px-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
                />
              </div>
            </div>

            <!-- Priority -->
            <div class="flex flex-col gap-1.5">
              <label class="text-label-md text-on-surface">Prioridad</label>
              <div class="grid grid-cols-3 gap-2" id="priority-selector">
                <button type="button" data-priority="high" class="priority-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-label-sm transition-all cursor-pointer">
                  <span class="material-symbols-outlined material-symbols-filled text-[16px]">star</span>
                  <span class="truncate">Alta Prioridad</span>
                </button>
                <button type="button" data-priority="medium" class="priority-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface-container-low text-on-surface-variant text-label-sm hover:bg-surface-container transition-all cursor-pointer">
                  <span class="material-symbols-outlined text-[16px]">favorite</span>
                  <span class="truncate">Media</span>
                </button>
                <button type="button" data-priority="low" class="priority-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface-container-low text-on-surface-variant text-label-sm hover:bg-surface-container transition-all cursor-pointer">
                  <span class="material-symbols-outlined text-[16px]">sentiment_satisfied</span>
                  <span class="truncate">Opcional</span>
                </button>
              </div>
            </div>

            <!-- Notes -->
            <div class="flex flex-col gap-1.5">
              <label class="text-label-md text-on-surface" for="item-notes">Detalles o variaciones</label>
              <input
                id="item-notes"
                type="text"
                placeholder="Ej. Talla M, color azul marino o tienda preferida"
                class="w-full px-3 py-2.5 rounded-lg bg-surface-container-low text-on-surface text-body-sm focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
            </div>

            <button
              type="button"
              id="btn-add-draft-item"
              class="w-full py-3 px-space-md rounded-lg bg-surface-container text-primary text-label-lg hover:bg-primary-container hover:text-on-primary transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span class="material-symbols-outlined text-[20px]">add_circle</span>
              <span>Agregar regalo a la lista</span>
            </button>
          </div>

          <!-- Draft Gifts Feed -->
          <div class="flex flex-col gap-space-sm">
            <div class="flex items-center justify-between px-1">
              <div class="flex items-center gap-2">
                <h3 class="text-headline-sm text-on-surface">Regalos en borrador</h3>
                <span id="draft-item-counter" class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-container text-on-surface text-label-sm">${draft.items.length}</span>
              </div>
              <span class="text-body-sm text-on-surface-variant">Vista previa en vivo</span>
            </div>

            <div id="draft-items-container" class="flex flex-col gap-space-sm"></div>

            <!-- Group Gifting Callout -->
            <div class="p-space-md rounded-xl bg-surface-container flex items-center justify-between gap-space-sm">
              <div class="flex items-center gap-3">
                <span class="material-symbols-outlined text-primary text-[24px]">diversity_3</span>
                <div>
                  <p class="text-label-md text-on-surface">¿Permitir regalos grupales?</p>
                  <p class="text-body-sm text-on-surface-variant">Tus amigos pueden dividirse el costo de regalos grandes.</p>
                </div>
              </div>
              <button
                type="button"
                id="toggle-group-gifting"
                class="text-label-sm font-bold px-3 py-1 rounded bg-surface-container-lowest shadow-sm cursor-pointer ${draft.allowGroupGifting ? 'text-primary' : 'text-outline'}"
              >
                ${draft.allowGroupGifting ? 'Activado' : 'Desactivado'}
              </button>
            </div>
          </div>
        </section>
      </div>

      <!-- Sticky Bottom Action Bar -->
      <div class="sticky bottom-4 z-40 w-full mt-space-md">
        <div class="rounded-xl bg-surface-container-lowest/95 backdrop-blur-md p-space-md shadow-xl border border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-space-md">
          <div class="flex items-center gap-space-md min-w-0">
            <div class="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary shrink-0">
              <span class="material-symbols-outlined text-[22px]">link</span>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <p class="text-label-lg text-on-surface truncate">Enlace instantáneo listo</p>
                <span class="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm">Sin registro</span>
              </div>
              <p class="text-body-sm text-on-surface-variant truncate">
                Tu lista se publicará en <span id="preview-url-slug" class="font-mono text-primary font-medium">regalista.app/#/l/${escapeHtml(previewSlug)}</span> con clave secreta.
              </p>
            </div>
          </div>

          <div class="flex items-center gap-space-sm w-full md:w-auto justify-end shrink-0">
            <button
              type="button"
              id="btn-save-draft"
              class="px-4 py-3 rounded-lg bg-surface-container text-on-surface text-label-md hover:bg-surface-container-high transition-all cursor-pointer"
            >
              Guardar borrador
            </button>
            <button
              type="button"
              id="btn-publish-list"
              class="flex-1 md:flex-initial inline-flex items-center justify-center gap-space-xs px-6 py-3 rounded-lg bg-primary-container text-on-primary text-label-lg shadow-[0_4px_16px_rgba(79,70,229,0.35)] hover:bg-primary transition-all active:scale-95 cursor-pointer"
            >
              <span>Publicar y obtener clave secreta</span>
              <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `
}

export function bindCreateWishlistView(query) {
  const draft = loadDraft(query?.get('occasion') || '')
  let selectedPriority = 'high'

  const renderDraftItems = () => {
    const container = document.getElementById('draft-items-container')
    const counter = document.getElementById('draft-item-counter')
    if (!container) return
    if (counter) counter.textContent = String(draft.items.length)

    if (draft.items.length === 0) {
      container.innerHTML = `
        <div class="p-6 rounded-xl bg-surface-container-lowest border border-dashed border-outline-variant text-center text-body-sm text-on-surface-variant">
          Aún no has agregado regalos. Usa el formulario de arriba para añadir el primero.
        </div>
      `
      return
    }

    container.innerHTML = draft.items
      .map(
        (item) => `
        <article class="p-space-md rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md transition-all hover:shadow-md">
          <div class="flex items-center gap-space-md min-w-0">
            <div class="w-16 h-16 rounded-lg bg-surface-container overflow-hidden shrink-0 flex items-center justify-center text-primary">
              ${
                item.image
                  ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover" />`
                  : `<span class="material-symbols-outlined text-[26px]">redeem</span>`
              }
            </div>
            <div class="flex flex-col min-w-0">
              <div class="flex items-center gap-2 flex-wrap mb-1">
                ${
                  item.priority === 'high'
                    ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-label-sm"><span class="material-symbols-outlined material-symbols-filled text-[13px]">star</span><span>Más deseado</span></span>`
                    : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-label-sm"><span>${item.priority === 'low' ? 'Opcional' : 'Prioridad Media'}</span></span>`
                }
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm">
                  <span class="material-symbols-outlined text-[13px]">check_circle</span>
                  <span>Disponible</span>
                </span>
              </div>
              <h4 class="text-headline-sm text-on-surface truncate">${escapeHtml(item.title)}</h4>
              <p class="text-body-sm text-on-surface-variant truncate">${escapeHtml(item.notes || item.store || 'Regalo personalizado')}</p>
              <p class="text-label-md text-primary font-bold mt-0.5">${formatCurrency(item.price, draft.currency)} ${draft.currency}</p>
            </div>
          </div>
          <div class="flex items-center gap-1 self-end sm:self-center shrink-0">
            <button type="button" data-remove-draft="${item.id}" aria-label="Eliminar regalo" class="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-all cursor-pointer">
              <span class="material-symbols-outlined text-[20px]">delete</span>
            </button>
          </div>
        </article>
      `
      )
      .join('')

    container.querySelectorAll('[data-remove-draft]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeDraft
        draft.items = draft.items.filter((i) => i.id !== id)
        renderDraftItems()
      })
    })
  }

  renderDraftItems()

  // Title input & live slug preview
  const titleInput = document.getElementById('list-title')
  const charCount = document.getElementById('title-char-count')
  const slugPreview = document.getElementById('preview-url-slug')
  titleInput?.addEventListener('input', (e) => {
    draft.title = e.target.value
    if (charCount) charCount.textContent = `${draft.title.length}/80`
    if (slugPreview) slugPreview.textContent = `regalista.app/#/l/${slugify(draft.title)}`
  })

  document.getElementById('host-name')?.addEventListener('input', (e) => {
    draft.hostName = e.target.value
  })
  document.getElementById('event-date')?.addEventListener('change', (e) => {
    draft.eventDate = e.target.value
  })
  document.getElementById('currency-select')?.addEventListener('change', (e) => {
    draft.currency = e.target.value
    renderDraftItems()
  })
  document.getElementById('welcome-note')?.addEventListener('input', (e) => {
    draft.welcomeNote = e.target.value
  })
  document.getElementById('privacy-secret-toggle')?.addEventListener('change', (e) => {
    draft.secretReservations = e.target.checked
  })
  document.getElementById('privacy-private-toggle')?.addEventListener('change', (e) => {
    draft.isPrivate = e.target.checked
  })

  // Occasion chips
  document.querySelectorAll('.occasion-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      draft.occasion = chip.dataset.occasion
      document.querySelectorAll('.occasion-chip').forEach((c) => {
        const active = c === chip
        c.className = `occasion-chip flex items-center gap-2 px-3 py-2.5 rounded-lg text-label-md transition-all text-left cursor-pointer ${
          active ? 'bg-primary-container text-on-primary shadow-sm' : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
        }`
      })
    })
  })

  // Priority selector
  document.querySelectorAll('.priority-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedPriority = btn.dataset.priority
      document.querySelectorAll('.priority-btn').forEach((b) => {
        const isSelected = b === btn
        b.className = isSelected
          ? 'priority-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed text-label-sm transition-all cursor-pointer'
          : 'priority-btn flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface-container-low text-on-surface-variant text-label-sm hover:bg-surface-container transition-all cursor-pointer'
      })
    })
  })

  // Auto-fetch details simulation
  const btnFetch = document.getElementById('btn-fetch-details')
  btnFetch?.addEventListener('click', () => {
    const urlInput = document.getElementById('product-url')
    const itemTitle = document.getElementById('item-title')
    const itemPrice = document.getElementById('item-price')
    const itemNotes = document.getElementById('item-notes')

    if (urlInput && !urlInput.value.trim()) {
      urlInput.value = 'https://www.apple.com/shop/buy-homepod/homepod-mini'
    }
    btnFetch.disabled = true
    btnFetch.innerHTML = '<span class="material-symbols-outlined text-[18px] animate-spin">refresh</span><span>Importando...</span>'
    setTimeout(() => {
      if (itemTitle) itemTitle.value = 'Apple HomePod mini - Gris Espacial'
      if (itemPrice) itemPrice.value = '99.00'
      if (itemNotes) itemNotes.value = 'Color: Gris Espacial (ideal para la cocina)'
      btnFetch.innerHTML = '<span class="material-symbols-outlined text-[18px]">done</span><span>¡Importado!</span>'
      setTimeout(() => {
        btnFetch.disabled = false
        btnFetch.innerHTML = '<span class="material-symbols-outlined text-[18px]">auto_awesome</span><span>Auto-completar</span>'
      }, 1500)
    }, 600)
  })

  // Add item to draft list
  document.getElementById('btn-add-draft-item')?.addEventListener('click', () => {
    const url = document.getElementById('product-url')?.value.trim() || ''
    const title = document.getElementById('item-title')?.value.trim() || ''
    const price = parseFloat(document.getElementById('item-price')?.value || '0') || 0
    const notes = document.getElementById('item-notes')?.value.trim() || ''

    if (!title) {
      showToast('Escribe el nombre del regalo antes de agregarlo', 'error')
      document.getElementById('item-title')?.focus()
      return
    }

    let storeName = 'Tienda online'
    try {
      if (url) storeName = new URL(url).hostname.replace(/^www\./, '')
    } catch {
      // ignore invalid URL
    }

    draft.items.unshift({
      id: `draft-${Date.now()}`,
      title,
      store: storeName,
      url: url || 'https://amazon.com',
      price,
      priority: selectedPriority,
      tag: selectedPriority === 'high' ? 'Alta Prioridad' : selectedPriority === 'low' ? 'Opcional' : 'Media',
      notes,
      image: '',
      status: 'available',
      buyerName: '',
      buyerMessage: '',
      isGroupGift: false,
    })

    document.getElementById('product-url').value = ''
    document.getElementById('item-title').value = ''
    document.getElementById('item-price').value = ''
    document.getElementById('item-notes').value = ''

    renderDraftItems()
    showToast(`"${title}" agregado al borrador`)
  })

  // Group gifting toggle
  const groupBtn = document.getElementById('toggle-group-gifting')
  groupBtn?.addEventListener('click', () => {
    draft.allowGroupGifting = !draft.allowGroupGifting
    groupBtn.textContent = draft.allowGroupGifting ? 'Activado' : 'Desactivado'
    groupBtn.className = `text-label-sm font-bold px-3 py-1 rounded bg-surface-container-lowest shadow-sm cursor-pointer ${
      draft.allowGroupGifting ? 'text-primary' : 'text-outline'
    }`
  })

  // Save draft
  document.getElementById('btn-save-draft')?.addEventListener('click', () => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // ignore
    }
    showToast('Borrador guardado en este navegador')
  })

  // Publish list
  document.getElementById('btn-publish-list')?.addEventListener('click', () => {
    if (!draft.title.trim()) {
      showToast('Ingresa un título para tu lista', 'error')
      titleInput?.focus()
      return
    }
    const created = store.createList(draft)
    localStorage.removeItem(DRAFT_STORAGE_KEY)
    showToast('¡Tu lista ha sido publicada!')
    navigate(`/confirmacion/${created.slug}`)
  })
}
