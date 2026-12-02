import { DEMO_IMAGES, store } from '../data/store.js'
import { navigate, buildShareUrl } from '../router.js'
import { openSecretKeyModal, showToast } from '../components/layout.js'

export function renderHomeView() {
  return `
    <div class="flex flex-col w-full">
      <!-- Top Ambient Glow & Hero -->
      <div class="relative w-full overflow-hidden bg-background">
        <div class="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-primary/10 via-primary-fixed/20 to-transparent blur-3xl pointer-events-none rounded-full"></div>

        <div class="max-w-[1200px] mx-auto px-gutter pt-12 pb-20 relative z-10">
          <!-- Micro-Badge -->
          <div class="flex items-center justify-center mb-6">
            <div class="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container shadow-sm border border-outline-variant/30 text-on-surface-variant backdrop-blur-md">
              <span class="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              <span class="text-label-md tracking-wide">Sin contraseñas • Enlaces instantáneos • Reservas en tiempo real</span>
            </div>
          </div>

          <!-- Headline -->
          <div class="text-center max-w-3xl mx-auto mb-10">
            <h1 class="text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight mb-5">
              Regalar nunca fue tan fácil. <span class="text-primary-container">Sin crear cuentas.</span>
            </h1>
            <p class="text-body-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
              Crea una lista de regalos elegante en 30 segundos, comparte un enlace privado con amigos y familia, y deja que aparten regalos en secreto para evitar duplicados.
            </p>
          </div>

          <!-- Dual CTAs -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-space-md mb-16">
            <a
              href="#/crear"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-8 py-4 rounded-xl bg-primary-container text-on-primary text-label-lg shadow-xl shadow-primary-container/25 hover:bg-primary transition-all duration-200 active:scale-95 group"
            >
              <span class="material-symbols-outlined text-[20px] transition-transform group-hover:rotate-90">add_circle</span>
              <span>Crear mi lista ahora</span>
            </a>
            <button
              type="button"
              id="hero-secret-key-btn"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-7 py-4 rounded-xl bg-surface-container-lowest text-on-surface hover:bg-surface-container text-label-lg shadow-sm border border-outline-variant/40 transition-all duration-200 cursor-pointer"
            >
              <span class="material-symbols-outlined text-primary text-[20px]">vpn_key</span>
              <span>Acceder con Clave Secreta</span>
            </button>
          </div>

          <!-- Interactive Sandbox Demo Widget -->
          <div class="relative w-full max-w-5xl mx-auto">
            <div class="hidden lg:flex absolute -left-10 top-24 z-20 flex-col gap-space-sm p-4 rounded-xl bg-surface-container-lowest/90 backdrop-blur-md shadow-lg border border-outline-variant/30 max-w-[215px]">
              <div class="flex items-center gap-2 text-secondary">
                <span class="material-symbols-outlined text-[20px]">visibility_off</span>
                <span class="text-label-sm uppercase tracking-wider">Sorpresa Segura</span>
              </div>
              <p class="text-body-sm text-on-surface-variant">¡Liam no puede ver quién reservó cada regalo hasta el gran día!</p>
            </div>

            <div class="hidden lg:flex absolute -right-8 bottom-16 z-20 flex-col gap-1 p-3.5 rounded-xl bg-surface-container-lowest/95 backdrop-blur-md shadow-lg border border-outline-variant/30 max-w-[205px]">
              <div class="flex items-center gap-1.5 text-primary">
                <span class="material-symbols-outlined text-[18px]">verified</span>
                <span class="text-label-md">Estado en vivo</span>
              </div>
              <p class="text-label-sm text-on-surface-variant">Actualización instantánea sin recargar la página</p>
            </div>

            <div class="bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/40 overflow-hidden">
              <!-- Demo Header -->
              <div class="bg-surface-container-low px-6 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/30">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-headline-sm font-bold">L</div>
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <h3 class="text-headline-sm text-on-surface font-semibold">Cumpleaños #30 de Liam</h3>
                      <span class="px-2.5 py-0.5 rounded-full bg-secondary-container/40 text-on-secondary-container text-label-sm flex items-center gap-1">
                        <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Vista Pública
                      </span>
                    </div>
                    <p class="text-body-sm text-on-surface-variant">Fecha: 24 de noviembre • 3 regalos • <span id="demo-reserved-count">1</span> reservado</p>
                  </div>
                </div>

                <div class="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-lg border border-outline-variant/40 shadow-sm">
                  <span class="material-symbols-outlined text-outline text-[16px]">link</span>
                  <span class="text-label-sm text-on-surface-variant font-mono">regalista.app/l/liam-30</span>
                  <button type="button" id="copy-demo-link-btn" class="ml-1 p-1 hover:bg-surface-container rounded text-primary transition-colors cursor-pointer" title="Copiar enlace">
                    <span class="material-symbols-outlined text-[16px]">content_copy</span>
                  </button>
                </div>
              </div>

              <!-- Demo Grid -->
              <div class="p-6 md:p-8 bg-surface-container-lowest">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <!-- Item 1 -->
                  <div class="flex flex-col rounded-xl border border-outline-variant/40 bg-surface-container-lowest shadow-sm hover:shadow-md transition-all overflow-hidden group">
                    <div class="relative w-full h-48 overflow-hidden bg-surface-container">
                      <img src="${DEMO_IMAGES.sony}" alt="Sony WH-1000XM5" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      <div class="absolute top-3 left-3">
                        <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] text-label-sm font-bold shadow-sm">
                          <span class="material-symbols-outlined text-[14px]">star</span> Más deseado
                        </span>
                      </div>
                      <div class="absolute top-3 right-3">
                        <span class="px-2.5 py-1 rounded-full bg-surface-container-highest/90 text-on-surface-variant text-label-sm backdrop-blur-sm">Audio</span>
                      </div>
                    </div>
                    <div class="p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <div class="flex items-baseline justify-between mb-1 gap-2">
                          <h4 class="text-headline-sm text-on-surface line-clamp-1">Sony WH-1000XM5</h4>
                          <span class="text-label-lg text-on-surface font-bold shrink-0">$349.99</span>
                        </div>
                        <p class="text-body-sm text-on-surface-variant line-clamp-2 mb-4">
                          Audífonos inalámbricos con cancelación de ruido líder. ¡Color plata preferido!
                        </p>
                      </div>
                      <div class="pt-3 border-t border-outline-variant/20 flex items-center justify-between">
                        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant text-label-md">
                          <span class="material-symbols-outlined text-[16px] text-primary">redeem</span>
                          <span>Apartado por un amigo</span>
                        </span>
                        <a href="#/l/sofia-cumple-28" class="text-on-surface-variant hover:text-primary p-1.5 rounded transition-colors" title="Ver ejemplo completo">
                          <span class="material-symbols-outlined text-[18px]">open_in_new</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  <!-- Item 2 -->
                  <div class="flex flex-col rounded-xl border border-outline-variant/40 bg-surface-container-lowest shadow-sm hover:shadow-md transition-all overflow-hidden group">
                    <div class="relative w-full h-48 overflow-hidden bg-surface-container">
                      <img src="${DEMO_IMAGES.chemex}" alt="Chemex Classic" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      <div class="absolute top-3 left-3">
                        <span class="demo-status-pill inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-label-sm font-semibold shadow-sm">
                          <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span> Disponible
                        </span>
                      </div>
                      <div class="absolute top-3 right-3">
                        <span class="px-2.5 py-1 rounded-full bg-surface-container-highest/90 text-on-surface-variant text-label-sm backdrop-blur-sm">Cocina</span>
                      </div>
                    </div>
                    <div class="p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <div class="flex items-baseline justify-between mb-1 gap-2">
                          <h4 class="text-headline-sm text-on-surface line-clamp-1">Cafetera Chemex Clásica</h4>
                          <span class="text-label-lg text-on-surface font-bold shrink-0">$48.00</span>
                        </div>
                        <p class="text-body-sm text-on-surface-variant line-clamp-2 mb-4">
                          Cafetera de vidrio para 8 tazas con collar de madera. Para rituales de café.
                        </p>
                      </div>
                      <div class="pt-3 border-t border-outline-variant/20 flex items-center gap-2">
                        <button
                          type="button"
                          data-demo-claim
                          class="flex-1 py-2 px-3 rounded-lg bg-secondary text-on-secondary text-label-md hover:bg-secondary/90 transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <span class="material-symbols-outlined text-[16px]">volunteer_activism</span>
                          <span>Apartar regalo</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <!-- Item 3 -->
                  <div class="flex flex-col rounded-xl border border-outline-variant/40 bg-surface-container-lowest shadow-sm hover:shadow-md transition-all overflow-hidden group">
                    <div class="relative w-full h-48 overflow-hidden bg-surface-container">
                      <img src="${DEMO_IMAGES.backpack}" alt="Peak Design Backpack" class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                      <div class="absolute top-3 left-3">
                        <span class="demo-status-pill inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-label-sm font-semibold shadow-sm">
                          <span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span> Disponible
                        </span>
                      </div>
                      <div class="absolute top-3 right-3">
                        <span class="px-2.5 py-1 rounded-full bg-surface-container-highest/90 text-on-surface-variant text-label-sm backdrop-blur-sm">Viajes</span>
                      </div>
                    </div>
                    <div class="p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <div class="flex items-baseline justify-between mb-1 gap-2">
                          <h4 class="text-headline-sm text-on-surface line-clamp-1">Mochila Peak Design 20L</h4>
                          <span class="text-label-lg text-on-surface font-bold shrink-0">$279.00</span>
                        </div>
                        <p class="text-body-sm text-on-surface-variant line-clamp-2 mb-4">
                          Edición Charcoal impermeable. Ideal para escapadas de fin de semana y cámara.
                        </p>
                      </div>
                      <div class="pt-3 border-t border-outline-variant/20 flex items-center gap-2">
                        <button
                          type="button"
                          data-demo-claim
                          class="flex-1 py-2 px-3 rounded-lg bg-secondary text-on-secondary text-label-md hover:bg-secondary/90 transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                        >
                          <span class="material-symbols-outlined text-[16px]">volunteer_activism</span>
                          <span>Apartar regalo</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="px-6 py-3 bg-surface-container-low/60 border-t border-outline-variant/30 flex flex-wrap items-center justify-between gap-2 text-body-sm">
                <span class="text-on-surface-variant flex items-center gap-1.5 text-label-sm">
                  <span class="material-symbols-outlined text-secondary text-[16px]">check_circle</span>
                  Demostración interactiva • ¡Prueba hacer clic en "Apartar regalo" arriba!
                </span>
                <a href="#/l/sofia-cumple-28" class="text-label-sm text-primary hover:underline font-semibold flex items-center gap-1">
                  Ver lista completa de Sofía <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Occasions Ribbon -->
      <section id="occasions-section" class="w-full bg-surface-container-low/70 py-10 border-y border-outline-variant/30">
        <div class="max-w-[1200px] mx-auto px-gutter">
          <div class="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div>
              <span class="text-label-sm uppercase tracking-wider text-primary font-bold">Elige una ocasión</span>
              <h3 class="text-headline-sm text-on-surface">Plantillas listas para cada celebración</h3>
            </div>
            <span class="text-body-sm text-on-surface-variant">Toca una plantilla para empezar al instante</span>
          </div>
          <div class="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            ${[
              ['Cumpleaños', '🎂', 'Cumpleaños'],
              ['Amigo Secreto', '🎅', 'Amigo Secreto y Fiestas'],
              ['Boda', '💍', 'Mesa de Bodas'],
              ['Baby Shower', '👶', 'Baby Shower'],
              ['Inauguración', '🏡', 'Inauguración de Casa'],
              ['Personalizado', '🎓', 'Graduación / Especial'],
            ]
              .map(
                ([val, emoji, label]) => `
                <button
                  type="button"
                  data-template="${val}"
                  class="shrink-0 px-4 py-2.5 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface text-label-md border border-outline-variant/30 shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>${emoji}</span> ${label}
                </button>
              `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Quick Builder Form -->
      <section id="quick-builder" class="w-full py-20 bg-background">
        <div class="max-w-[1200px] mx-auto px-gutter">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div class="lg:col-span-7 bg-surface-container-lowest p-8 rounded-2xl shadow-xl border border-outline-variant/40">
              <div class="flex items-center justify-between mb-6">
                <div>
                  <span class="text-label-sm uppercase tracking-wider text-secondary font-bold">Inicio Rápido</span>
                  <h2 class="text-headline-lg text-on-surface">Empieza tu Lista</h2>
                </div>
                <div class="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <span class="material-symbols-outlined">bolt</span>
                </div>
              </div>

              <form id="quick-create-form" class="space-y-5">
                <div>
                  <label class="block text-label-md text-on-surface mb-1.5" for="quick-title">Nombre de la lista</label>
                  <input
                    id="quick-title"
                    type="text"
                    required
                    placeholder="Ej. Cumpleaños de Sara o Navidad 2026"
                    class="w-full px-4 py-3 rounded-lg bg-surface-container-low/50 border border-outline-variant/40 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary text-body-md transition-all"
                  />
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-label-md text-on-surface mb-1.5" for="quick-occasion">Ocasión</label>
                    <select
                      id="quick-occasion"
                      class="w-full px-4 py-3 rounded-lg bg-surface-container-low/50 border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md transition-all"
                    >
                      <option value="Cumpleaños">Cumpleaños</option>
                      <option value="Amigo Secreto">Amigo Secreto / Navidad</option>
                      <option value="Boda">Boda</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Inauguración">Inauguración de Casa</option>
                      <option value="Personalizado">Lista Personal</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-label-md text-on-surface mb-1.5" for="quick-date">Fecha del evento (Opcional)</label>
                    <input
                      id="quick-date"
                      type="date"
                      class="w-full px-4 py-3 rounded-lg bg-surface-container-low/50 border border-outline-variant/40 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary text-body-md transition-all"
                    />
                  </div>
                </div>

                <div class="pt-3 border-t border-outline-variant/20">
                  <label class="block text-label-md text-on-surface mb-1.5" for="quick-first-item">Primer regalo (Opcional: nombre o enlace)</label>
                  <input
                    id="quick-first-item"
                    type="text"
                    placeholder="Ej. Audífonos Sony, libro favorito o enlace de Amazon"
                    class="w-full px-4 py-3 rounded-lg bg-surface-container-low/50 border border-outline-variant/40 text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary text-body-md transition-all"
                  />
                </div>

                <div class="p-3.5 rounded-xl bg-surface-container-low flex items-start gap-3">
                  <span class="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">verified_user</span>
                  <p class="text-body-sm text-on-surface-variant">
                    Generaremos al instante tu <strong>Clave Secreta de Administrador</strong> y tu <strong>Enlace para Invitados</strong>. Sin correo ni contraseña.
                  </p>
                </div>

                <div class="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    class="flex-1 py-4 rounded-xl bg-primary-container text-on-primary text-label-lg shadow-lg hover:bg-primary transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span class="material-symbols-outlined text-[20px]">auto_awesome</span>
                    <span>Generar mi lista al instante</span>
                  </button>
                  <a
                    href="#/crear"
                    class="py-4 px-5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-label-md flex items-center justify-center transition-colors"
                  >
                    Editor avanzado
                  </a>
                </div>
              </form>
            </div>

            <!-- Right Column: Value Props -->
            <div class="lg:col-span-5 flex flex-col justify-between space-y-6 pt-2">
              <div>
                <span class="text-label-sm uppercase tracking-wider text-tertiary font-bold">La Diferencia Regalista</span>
                <h3 class="text-headline-lg text-on-surface mt-1 mb-4">Sin registros. Cero spam. Pura generosidad.</h3>
                <p class="text-body-md text-on-surface-variant leading-relaxed mb-6">
                  Las listas tradicionales obligan a tus invitados a descargar apps y crear contraseñas. Regalista hace que compartir deseos sea tan simple como enviar un mensaje.
                </p>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div class="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm">
                  <span class="text-display-lg font-bold text-primary">30s</span>
                  <p class="text-label-md text-on-surface-variant mt-1">Tiempo promedio para publicar tu lista</p>
                </div>
                <div class="p-4 rounded-xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm">
                  <span class="text-display-lg font-bold text-secondary">0</span>
                  <p class="text-label-md text-on-surface-variant mt-1">Contraseñas necesarias para ti o tus invitados</p>
                </div>
              </div>

              <div class="space-y-3 pt-2">
                ${[
                  'Enlaces de cualquier tienda: Amazon, Mercado Libre, Etsy o tiendas locales',
                  'Reservas anónimas que evitan regalos repetidos sin arruinar la sorpresa',
                  'Privacidad total: nunca vendemos datos ni enviamos correos promocionales',
                ]
                  .map(
                    (txt) => `
                    <div class="flex items-center gap-3">
                      <div class="w-6 h-6 rounded-full bg-secondary-container/40 flex items-center justify-center text-on-secondary-container shrink-0">
                        <span class="material-symbols-outlined text-[16px]">check</span>
                      </div>
                      <span class="text-body-md text-on-surface">${txt}</span>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3 Feature Pillars -->
      <section id="how-it-works" class="w-full py-20 bg-surface-container-low/40">
        <div class="max-w-[1200px] mx-auto px-gutter">
          <div class="text-center max-w-2xl mx-auto mb-16">
            <span class="text-label-sm uppercase tracking-wider text-primary font-bold">Ingeniería Pensada en Ti</span>
            <h2 class="text-headline-lg text-on-surface mt-2 mb-3">Diseñado para celebrar, no para recolectar datos</h2>
            <p class="text-body-md text-on-surface-variant">Todo lo que necesitas para organizar tus regalos sin formularios eternos ni cuentas obligatorias.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="w-14 h-14 rounded-2xl bg-primary-fixed/40 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-[28px]">vpn_key</span>
                </div>
                <h3 class="text-headline-sm text-on-surface font-semibold mb-3">1. Cero fricción</h3>
                <p class="text-body-md text-on-surface-variant leading-relaxed">
                  Genera tu lista al instante. Recibes una clave secreta de administrador y un enlace compartible para que puedas editar cuando quieras desde cualquier dispositivo.
                </p>
              </div>
            </div>

            <div class="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="w-14 h-14 rounded-2xl bg-secondary-container/40 text-on-secondary-container flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-[28px]">visibility_off</span>
                </div>
                <h3 class="text-headline-sm text-on-surface font-semibold mb-3">2. Reservas secretas</h3>
                <p class="text-body-md text-on-surface-variant leading-relaxed">
                  Tus amigos pueden apartar regalos en secreto para mantener la sorpresa. Los demás invitados verán que ya fue elegido y evitarán comprarlo dos veces.
                </p>
              </div>
            </div>

            <div class="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div class="w-14 h-14 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed-variant flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span class="material-symbols-outlined text-[28px]">add_link</span>
                </div>
                <h3 class="text-headline-sm text-on-surface font-semibold mb-3">3. Importador universal</h3>
                <p class="text-body-md text-on-surface-variant leading-relaxed">
                  Agrega regalos de cualquier tienda online o física, define prioridades, tallas o colores y activa aportes grupales para regalos grandes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Accordion -->
      <section class="w-full py-20 bg-surface-container-low/60 border-t border-outline-variant/30">
        <div class="max-w-[900px] mx-auto px-gutter">
          <div class="text-center mb-14">
            <span class="text-label-sm uppercase tracking-wider text-secondary font-bold">Preguntas Frecuentes</span>
            <h2 class="text-headline-lg text-on-surface mt-2 mb-3">¿Cómo funciona Regalista sin cuenta?</h2>
            <p class="text-body-md text-on-surface-variant">Priorizamos tu tranquilidad y privacidad. Así es como las claves secretas protegen tus listas.</p>
          </div>

          <div class="space-y-4">
            ${[
              [
                '¿Qué es la Clave Secreta y cómo edito mi lista después?',
                'Al crear tu lista, Regalista genera una clave única (por ejemplo REG-ANA-2026). Solo ingrésala en "Acceder con clave" desde cualquier dispositivo para agregar, editar o liberar regalos.',
                true,
              ],
              [
                '¿La persona festejada puede ver quién compró cada regalo?',
                'Si activas el Modo de Reservas Secretas, la identidad del comprador queda oculta para mantener la sorpresa. Los demás invitados solo ven que el regalo ya está apartado.',
                false,
              ],
              [
                '¿Mis invitados necesitan descargar alguna app o registrarse?',
                'No. Solo abren tu enlace desde WhatsApp o escanean el código QR en cualquier navegador y pueden reservar un regalo en un clic.',
                false,
              ],
            ]
              .map(
                ([q, a, open], idx) => `
                <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/30 shadow-sm">
                  <button type="button" data-faq-toggle="${idx}" class="w-full text-left text-headline-sm text-on-surface font-semibold flex items-center justify-between gap-4 cursor-pointer">
                    <span>${q}</span>
                    <span class="material-symbols-outlined text-outline shrink-0" data-faq-icon="${idx}">${open ? 'expand_less' : 'expand_more'}</span>
                  </button>
                  <div data-faq-ans="${idx}" class="mt-3 pt-3 border-t border-outline-variant/20 text-body-md text-on-surface-variant leading-relaxed ${open ? '' : 'hidden'}">
                    ${a}
                  </div>
                </div>
              `
              )
              .join('')}
          </div>

          <div class="mt-12 p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/40 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span class="material-symbols-outlined text-[24px]">key</span>
              </div>
              <div>
                <h4 class="text-headline-sm text-on-surface font-semibold">¿Ya tienes una clave secreta?</h4>
                <p class="text-body-sm text-on-surface-variant">Entra directo al panel de administración sin iniciar sesión</p>
              </div>
            </div>
            <button
              type="button"
              id="faq-secret-key-btn"
              class="px-5 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-label-md transition-colors shrink-0 cursor-pointer"
            >
              Ingresar clave secreta
            </button>
          </div>
        </div>
      </section>
    </div>
  `
}

export function bindHomeView() {
  document.getElementById('hero-secret-key-btn')?.addEventListener('click', openSecretKeyModal)
  document.getElementById('faq-secret-key-btn')?.addEventListener('click', openSecretKeyModal)

  // Demo copy button
  document.getElementById('copy-demo-link-btn')?.addEventListener('click', () => {
    const url = buildShareUrl('sofia-cumple-28')
    navigator.clipboard?.writeText(url).catch(() => {})
    showToast('Enlace de demostración copiado al portapapeles')
  })

  // Demo interactive claim buttons
  let demoReserved = 1
  document.querySelectorAll('[data-demo-claim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const claimed = btn.dataset.claimed === 'true'
      const card = btn.closest('.group')
      const pill = card?.querySelector('.demo-status-pill')
      if (!claimed) {
        btn.dataset.claimed = 'true'
        demoReserved += 1
        btn.className =
          'flex-1 py-2 px-3 rounded-lg bg-surface-container text-on-surface-variant text-label-md transition-all flex items-center justify-center gap-1.5 cursor-pointer'
        btn.innerHTML =
          '<span class="material-symbols-outlined text-[16px] text-primary">check</span><span>¡Apartado por ti!</span>'
        if (pill) {
          pill.className =
            'demo-status-pill inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-label-sm font-semibold shadow-sm'
          pill.innerHTML = '<span class="material-symbols-outlined text-[14px] text-secondary">check</span> Reservado'
        }
        showToast('🎁 ¡Regalo apartado en la demo! Nadie sabrá que fuiste tú.')
      } else {
        btn.dataset.claimed = 'false'
        demoReserved -= 1
        btn.className =
          'flex-1 py-2 px-3 rounded-lg bg-secondary text-on-secondary text-label-md hover:bg-secondary/90 transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer'
        btn.innerHTML =
          '<span class="material-symbols-outlined text-[16px]">volunteer_activism</span><span>Apartar regalo</span>'
        if (pill) {
          pill.className =
            'demo-status-pill inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-label-sm font-semibold shadow-sm'
          pill.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span> Disponible'
        }
      }
      const counter = document.getElementById('demo-reserved-count')
      if (counter) counter.textContent = String(demoReserved)
    })
  })

  // Template chips -> prefill quick builder
  document.querySelectorAll('[data-template]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const occasion = btn.dataset.template
      const titleInput = document.getElementById('quick-title')
      const occasionSelect = document.getElementById('quick-occasion')
      if (titleInput) {
        titleInput.value = `Mi lista de ${occasion}`
        titleInput.focus()
      }
      if (occasionSelect) {
        occasionSelect.value = occasion
      }
      document.getElementById('quick-builder')?.scrollIntoView({ behavior: 'smooth' })
    })
  })

  // Quick builder form submission -> creates real list and navigates to Confirmation
  document.getElementById('quick-create-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const title = document.getElementById('quick-title')?.value.trim()
    const occasion = document.getElementById('quick-occasion')?.value || 'Cumpleaños'
    const eventDate = document.getElementById('quick-date')?.value || ''
    const firstItem = document.getElementById('quick-first-item')?.value.trim()
    if (!title) return

    const items = firstItem
      ? [
          {
            id: `gift-${Date.now()}`,
            title: firstItem.startsWith('http') ? 'Regalo desde enlace' : firstItem,
            store: firstItem.startsWith('http') ? 'Tienda online' : 'Cualquier tienda',
            url: firstItem.startsWith('http') ? firstItem : 'https://amazon.com',
            price: 0,
            priority: 'high',
            tag: 'Alta Prioridad',
            notes: '',
            image: '',
            status: 'available',
            buyerName: '',
            buyerMessage: '',
            isGroupGift: false,
          },
        ]
      : []

    const created = store.createList({
      title,
      occasion,
      eventDate,
      items,
      isPrivate: false,
      secretReservations: true,
    })

    showToast(`¡Lista "${created.title}" creada!`)
    navigate(`/confirmacion/${created.slug}`)
  })

  // FAQ accordions
  document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.faqToggle
      const ans = document.querySelector(`[data-faq-ans="${idx}"]`)
      const icon = document.querySelector(`[data-faq-icon="${idx}"]`)
      if (!ans || !icon) return
      const isHidden = ans.classList.contains('hidden')
      ans.classList.toggle('hidden', !isHidden)
      icon.textContent = isHidden ? 'expand_less' : 'expand_more'
    })
  })
}
