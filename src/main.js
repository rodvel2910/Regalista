import './style.css'
import { parseRoute } from './router.js'
import {
  bindLayoutEvents,
  renderFooter,
  renderGlobalOverlays,
  renderHeader,
} from './components/layout.js'
import { bindHomeView, renderHomeView } from './views/homeView.js'
import { bindCreateWishlistView, renderCreateWishlistView } from './views/createWishlistView.js'
import { bindConfirmationView, renderConfirmationView } from './views/confirmationView.js'
import { bindSharedWishlistView, renderSharedWishlistView } from './views/sharedWishlistView.js'
import { bindAdminPanelView, renderAdminPanelView } from './views/adminPanelView.js'

const appRoot = document.getElementById('app')

function renderApp() {
  const route = parseRoute()
  let mainHtml = ''

  switch (route.name) {
    case 'create':
      document.title = 'Crear Lista — Regalista'
      mainHtml = renderCreateWishlistView(route.query)
      break
    case 'confirmation':
      document.title = '¡Tu lista está lista! — Regalista'
      mainHtml = renderConfirmationView(route.params.slug)
      break
    case 'shared':
      document.title = 'Lista de Regalos — Regalista'
      mainHtml = renderSharedWishlistView(route.params.slug)
      break
    case 'admin':
      document.title = 'Panel de Administrador — Regalista'
      mainHtml = renderAdminPanelView(route.params.slug)
      break
    case 'home':
    default:
      document.title = 'Regalista — Listas de regalos sin registro'
      mainHtml = renderHomeView()
      break
  }

  appRoot.innerHTML = `
    ${renderHeader(route.name)}
    <main class="w-full pt-20 bg-background flex-1 flex flex-col">
      ${mainHtml}
    </main>
    ${renderFooter()}
    ${renderGlobalOverlays()}
  `

  bindLayoutEvents()

  switch (route.name) {
    case 'create':
      bindCreateWishlistView(route.query)
      break
    case 'confirmation':
      bindConfirmationView()
      break
    case 'shared':
      bindSharedWishlistView(route.params.slug, renderApp)
      break
    case 'admin':
      bindAdminPanelView(route.params.slug, renderApp)
      break
    case 'home':
    default:
      bindHomeView()
      break
  }
}

window.addEventListener('hashchange', renderApp)
renderApp()
