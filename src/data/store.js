const STORAGE_KEY = 'regalista_wishlists_v1'

export const OCCASIONS = [
  { id: 'Cumpleaños', label: 'Cumpleaños', emoji: '🎂' },
  { id: 'Boda', label: 'Boda', emoji: '💍' },
  { id: 'Baby Shower', label: 'Baby Shower', emoji: '👶' },
  { id: 'Amigo Secreto', label: 'Amigo Secreto', emoji: '🎅' },
  { id: 'Inauguración', label: 'Inauguración', emoji: '🏡' },
  { id: 'Personalizado', label: 'Personalizado', emoji: '✨' },
]

export const CURRENCY_SYMBOLS = {
  USD: '$',
  EUR: '€',
  COP: '$',
  MXN: '$',
  GBP: '£',
}

export const DEMO_IMAGES = {
  sony: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAJu2F5mGaEKf_opum0yc25haBXb9iNVhOdIc3HsHYObvHNHALqZyVPAioCK8gaA5Rb6d_BOkR4Es1ZNOXRnRND9pYZjncI_a0JwlfntgZonMIWS4_LoDI0YLm5Y9rUxQ1BeloSmxnH0NkFQzPAHCslRSfovWEWrlez5YGKatXfBC0OGj5V1COaPBez_DUhE4gsSxsQv2gAvutMxoA4M_XQNM5RP1vgeEYzbL76hj5H',
  chemex: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3ajWp9ZJSsKuPb9RL2pYJMfMMySIr1vQWaFUA3o0Qe27DphIH9kOwM9WgwTZX6VRmF2PM-3BVBVM7yKBLddXl-Y-Y_sbmk_8kmSmN3xBzgM3zlnp4bkQI9Nlgkz-I31dmoXebNzQXRqunkhc2FKQ_LodHjpArvDl7u95Y1rgDRle3Urg3o2r2eqxpEMHpILcjjJBmCsnDrtgC5lCqsJhDcC4it3WK1DNY4I-nQkQc',
  backpack: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpT45crtsENrrEUtVT6mbeDdd2n9fg1I7ogC1nQxZdJNc6tXD3_snRmpnBIvhFg3ScpSKXc-i5qU4PHSZu29K45rObY5xI6jSlKsE_rviYUiC0SqilFzpz4iCzv_plQMFZbxwSJBS_loHiaj_KWP9dq6lJUsp3zbhcgAT5cxVYS5rxGKBIkYYrGmew0B9TmEQ7DANQBTvv2V_Jn8JubpuT0x-em4ovFu3XbID0Cgf2',
  dutchOven: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8fYfyG-gCIq7TJUEjeX9PF8vmvMA67eb7I3jMOcG9mSXG2KT2VWweqFD3vI-v6JEvds_S5SrgJajZklYHUpbhzPkPRn1VoxxcaruP1vhGq-0WqFnVm9d9-0o33MZvXTgJA1ptoU6U2q77QQiSzxxmfKb9hVi8Zm26JeO9ZvCcULjZExxvyTQUeBIYlhJHjDqYz_glAoy68mP1euL-Nm3rUCFnkpQ7Ko1KX0SY2bI8',
  knives: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJG1PZq69VQjG8zssZL7Bt-rQee6km9ueQDrfQ4vSIvR_4orvDQcGUbPknFG1KdmrlwE-hj0-JBNNbXbpDZ1myfO9NlPaVxBenx3WvYFySy4IGYSuOVdVZWPUr3hDcrVaUHJDIik1-5EPQWSrg3v2xUQU3IxUQW0GRCz3ImHHpcNY884q9kIy6Fgq97c6eKVNPkledL2_EkwLLbVeMjVFDhPY3lfXKni-QylEHevZD',
  kindle: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDS1c9foXcxqewAOzESwQpQYhXele1SmK3uefwXsD3uYWRLAvPpJTYwFud7-O46lk0JANIyX1v4jjHtRzfobx6rLF0qNnsUDhB5vf35EH7i6ph0OO4IATYUkn6e2_RFyjNLr3itdH4zuWxFqcoXyduKUeOlqKqpfa5owVpMQWSlmimG0zRXAGoXVili2KaCXr4wtnzl0dt1yxOKT1hwijvt30rJzoolfP8UOu4BTumr',
  kettle: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJ90l8_ObDjPjtYW_tJXRoN5incMzpV1sqaAif7JJX5oIlWc0SLoyreIB3TMB3pELs5Cqbrl69MSzi6S-gFrI9hZ7DSbM_LcKQToMd6r-WbHlnegaOjRPBJwPZ-6hLKM0Bn3DlM7uuLbq1oBG88AytLlnfspuaW8oZ6V3HPjpHCunRgDYoo0W2nmxYqHvIP6sQfxXEc0fgv9ksljzDHyW-xIER9-tnRnRQzNCp4jXb',
  aesop: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD2PlGklIrW87-GSRsW0TIhJsrzIg9zITcsnYFjQDCLlj0lySeq7EvuEa_TlJvEoB3OdIHbsQlGHoWscgxNjQYUulLwGvLnooQhgnzyURKzCMCdtyvUY6cqDdRnNPZGYzfHzHmquQDWZR1hFIcJ1UlrvkGG_Mp5HIbnfmGKf_0cJaR4ehx3NVigWIMMgtRo04aIAP6c89HRMAQvYL25Y5hlIVwzrDmbe0ZnO-KhbzzR',
  dyson: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDalvnH11gVeuZ6ByMgZaQrW5lJ7e_BbW4YUAH7YCbVkDlZSkD_PozHzTI9Oim77PqXIl9CV1-6v8imh3EWhLp4m6Zziv5NS82OTA8SjPm8DgFokSsVxgupMxIi0_Ux8vIGpCWzcn4pp6llesXPYn0fBYOcUiHQzhDObxzUcds-fiMp2g1aSRLRgABKpxB7kzxoxb6ZoclIt65-sWFXfkWiMMphDb1g4d1PLuMpSBeN',
  bookAD: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlspKZVTqfcSKxLqjIQujgDlUczDCGljfmIthFQiylpupPaOi-l7_Mp-GaBviNcJKWdiGFfLRP7WATtqQcNSCIFeKoztf5Xhyii4_BAlm8FlW0m8aE8GMO_D4H9Ppk6GOcIoX-CTxXu1Ym0lB5KKo72D1YTixuZ2b_DALu211iS_nW0YdfW8k-TwpYSAEKLgMT4YaM719fmjm1YGOpT1-nRERjVppYKuH7srneVdP7',
  wineGlasses: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADsx_H5Otijx3qr8i0rzZbjkN88nqBWVF8rabm3W_g4IPUD29fkcLcVy3zg-R3AshT0SvdedEiDji9Oi384jhaBle5Gcbm-FIy7AnRZTBvRRD0Oy_C2ejgAlteBBLNJPlkHhB8HxApcLmbi_95bWOxWLbeArWwODbftj1o4KIC1nbXvvVE6fyOxlxE8h9qIbP0jem4BcnevOFurWRLQpDOv4vAVOc44-eO49WwqLwm',
  sonyWhite: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1B4S4yvtoc7XdF70xjmeGXewI6DyIA2C5ikqePvH_wCC9ppGmbeO04GJULegP6x2v6EiH6moR8HrsXSsCvWeuR7gPxY196w1zYu0lxJN2CjCHHWQrCC5hUV5Ya4Ofwc4u2NbIhuY6kSqXa9LDfylAoxzBZioSo6En1O-lSA_52ukT0VY0QGrqKSYdIJdvaI3ozQ7vGwLyp5isxS0bzj1u5g9vENdw97AgCpl54Ls1',
  ceramicCoffee: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqGV-2fscnD5_099xp2K5LnVij0l-5MgmIJfiRNg9l6nBKXn9gT5vdhHlYih02ogA1eU3BPKzT0uixj6D_mnIIKCl0Wm8IMYTb_Zm8pqxITRiKN-ghqIc4zgvtwPRsDSwn8tKJPeODHw7461Tvd2NUzp3a4zxkpDCigIyRgpitiObOMsB47TnW2hqFHhbygwDLt50dzhCRLLmYPQuQhssy8hf-TWDsUBfUg0AK9zwa',
  botanicalBook: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNj23JwAZIakNnMi0ZQ2xvVgPGH4_CjxyZU1pezNHVTRUddjvapZP2MKLFFILI_LuUrXJpdQN4WLUFCultwFQkI_7QC3FWPmQR34rXMdSmO8MTQyPwZtedvW2I97O4--yphR_M3Ip_5PB2ENuCMyLvSeXizxUeg5FhbUqPEuL-dd7uUMZz9JkHAK4D0Td_aNX7koN42rqEpnoQiK5EiwrVqafE2LmsJkDO4XoUaziT',
  instax: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDADCVl7RizRwvfeLiAstJUx5U08-FTTQ4DF-LZqiopbmOtNDdgwalBJtfpWCmOb31HEdHpH6jqOn2nMEM-X6CzI0hQbz8PP9AG1m8MKtCG1HEEdGHK3-mWGfK7BPFrw2NAKeyQ7dHBZWlxafuz82YwMlbU9GntnlUO7efYIhRm_h_ubW3WpPlD-t8DyxEmeL99_CSmCsqPYnX5q6babXLShOa2BfCFn2rl5szSObHd',
}

const DEFAULT_WISHLISTS = [
  {
    slug: 'sofia-cumple-28',
    title: 'Cumpleaños #28 de Sofía',
    emoji: '🎈',
    hostName: 'Sofía Morales',
    hostInitials: 'SM',
    occasion: 'Cumpleaños',
    eventDate: '2026-12-14',
    currency: 'USD',
    welcomeNote:
      '¡Hola amigos! Muchas gracias por pensar en mí. Aquí hay algunas cosas que me encantaría tener. Si deciden regalar algo, por favor márquenlo como apartado para que los demás lo sepan. ¡Qué ganas de verlos a todos!',
    isPrivate: false,
    guestCode: '',
    secretReservations: true,
    allowGroupGifting: true,
    adminKey: 'REG-SOFIA-28',
    createdAt: '2026-12-01T12:00:00Z',
    items: [
      {
        id: 'sofia-1',
        title: 'Kindle Paperwhite (16 GB) - Verde Agave',
        store: 'Amazon',
        url: 'https://amazon.com',
        price: 149.99,
        priority: 'high',
        tag: 'Alta Prioridad',
        notes: '¡Me encanta la edición verde agave! Perfecto para mis próximos viajes.',
        image: DEMO_IMAGES.kindle,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
      {
        id: 'sofia-2',
        title: 'Hervidor Eléctrico Fellow Stagg EKG',
        store: 'Fellow Products',
        url: 'https://fellowproducts.com',
        price: 165.0,
        priority: 'high',
        tag: 'Alta Prioridad',
        notes: '¡Acabado negro mate por favor!',
        image: DEMO_IMAGES.kettle,
        status: 'reserved',
        buyerName: 'Mateo Ruiz',
        buyerMessage: '¡Para tus mañanas de café de especialidad!',
        isGroupGift: false,
      },
      {
        id: 'sofia-3',
        title: 'Jabón de Manos Aesop Resurrection',
        store: 'Nordstrom',
        url: 'https://nordstrom.com',
        price: 43.0,
        priority: 'low',
        tag: 'Opcional',
        notes: 'Mi aroma favorito para el baño de visitas.',
        image: DEMO_IMAGES.aesop,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
      {
        id: 'sofia-4',
        title: 'Dyson Airwrap Multi-Styler Complete Long',
        store: 'Dyson / Sephora',
        url: 'https://dyson.com',
        price: 599.0,
        priority: 'high',
        tag: 'Más deseado',
        notes: 'Edición cobre y níquel con estuche azul noche.',
        image: DEMO_IMAGES.dyson,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: true,
        pledgedAmount: 350,
        contributorsCount: 3,
      },
      {
        id: 'sofia-5',
        title: 'Libro Architectural Digest at 100',
        store: 'Barnes & Noble',
        url: 'https://barnesandnoble.com',
        price: 48.5,
        priority: 'medium',
        tag: 'Hogar y Deco',
        notes: '¡Se vería increíble en la sala del nuevo departamento!',
        image: DEMO_IMAGES.bookAD,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
      {
        id: 'sofia-6',
        title: 'Set de 4 Copas de Vino Ámbar Acanaladas',
        store: 'Crate & Barrel',
        url: 'https://crateandbarrel.com',
        price: 42.0,
        priority: 'medium',
        tag: 'Comedor',
        notes: '¡Obsesionada con la textura retro acanalada!',
        image: DEMO_IMAGES.wineGlasses,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
    ],
  },
  {
    slug: 'cumple-ana',
    title: 'Cumpleaños de Ana',
    emoji: '🎂',
    hostName: 'Ana Torres',
    hostInitials: 'AT',
    occasion: 'Cumpleaños',
    eventDate: '2026-12-20',
    currency: 'USD',
    welcomeNote:
      '¡Gracias por celebrar conmigo! Si eliges algún detalle de la lista, márcalo como reservado para evitar repetidos.',
    isPrivate: true,
    guestCode: 'RG84K2',
    secretReservations: false,
    allowGroupGifting: true,
    adminKey: 'REG-ANA-2026',
    createdAt: '2026-12-02T10:00:00Z',
    items: [
      {
        id: 'ana-1',
        title: 'Audífonos Inalámbricos Sony WH-1000XM5',
        store: 'Sony Store',
        url: 'https://sony.com',
        price: 349.99,
        priority: 'high',
        tag: 'Alta Prioridad',
        notes: 'Color blanco plata con cancelación de ruido.',
        image: DEMO_IMAGES.sonyWhite,
        status: 'reserved',
        buyerName: 'Carlos Mendoza',
        buyerMessage: '¡Feliz cumple Ana! Espero que te encante.',
        isGroupGift: false,
      },
      {
        id: 'ana-2',
        title: 'Cafetera Pour-Over de Cerámica',
        store: 'Tienda Local',
        url: 'https://etsy.com',
        price: 68.0,
        priority: 'medium',
        tag: 'Media',
        notes: 'Color verde salvia con mango de madera.',
        image: DEMO_IMAGES.ceramicCoffee,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
      {
        id: 'ana-3',
        title: 'Libro Ilustrado: Flora Botánica',
        store: 'Librería Central',
        url: 'https://amazon.com',
        price: 45.0,
        priority: 'low',
        tag: 'Baja',
        notes: 'Edición tapa dura ilustrada.',
        image: DEMO_IMAGES.botanicalBook,
        status: 'reserved',
        buyerName: 'Lucía Fernández',
        buyerMessage: 'Para tus tardes de lectura y café.',
        isGroupGift: false,
      },
      {
        id: 'ana-4',
        title: 'Cámara Instantánea Fujifilm Instax',
        store: 'Fujifilm',
        url: 'https://amazon.com',
        price: 149.99,
        priority: 'high',
        tag: 'Alta Prioridad',
        notes: 'Acabado lavanda pastel.',
        image: DEMO_IMAGES.instax,
        status: 'available',
        buyerName: '',
        buyerMessage: '',
        isGroupGift: false,
      },
    ],
  },
]

function loadWishlists() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WISHLISTS))
      return structuredClone(DEFAULT_WISHLISTS)
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_WISHLISTS))
      return structuredClone(DEFAULT_WISHLISTS)
    }
    return parsed
  } catch {
    return structuredClone(DEFAULT_WISHLISTS)
  }
}

function saveWishlists(lists) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lists))
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function slugify(text) {
  return (
    String(text || 'mi-lista')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 36) || 'mi-lista'
  )
}

export function generateCode(prefix = 'REG', len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return prefix ? `${prefix}-${out}` : out
}

export function formatCurrency(amount, currency = 'USD') {
  const num = Number(amount) || 0
  const symbol = CURRENCY_SYMBOLS[currency] || '$'
  return `${symbol}${num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function formatDateSpanish(dateStr) {
  if (!dateStr) return ''
  const parts = dateStr.split('-')
  if (parts.length !== 3) return dateStr
  const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function getDaysRemaining(dateStr) {
  if (!dateStr) return null
  const parts = dateStr.split('-')
  if (parts.length !== 3) return null
  const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]))
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.ceil((target - today) / (1000 * 60 * 60 * 24))
  return diff
}

export const store = {
  getAllLists() {
    return loadWishlists()
  },

  getListBySlug(slug) {
    return loadWishlists().find((l) => l.slug === slug) || null
  },

  findListByAdminKey(key) {
    const normalized = String(key || '').trim().toUpperCase()
    if (!normalized) return null
    return (
      loadWishlists().find(
        (l) =>
          l.adminKey.toUpperCase() === normalized ||
          l.slug.toUpperCase() === normalized
      ) || null
    )
  },

  createList(payload) {
    const lists = loadWishlists()
    let baseSlug = slugify(payload.title)
    let slug = baseSlug
    if (lists.some((l) => l.slug === slug)) {
      slug = `${baseSlug}-${Math.floor(10 + Math.random() * 89)}`
    }

    const hostName = payload.hostName?.trim() || 'Anfitrión'
    const initials = hostName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() || '')
      .join('') || 'RG'

    const occasionObj = OCCASIONS.find((o) => o.id === payload.occasion)

    const newList = {
      slug,
      title: payload.title.trim(),
      emoji: occasionObj?.emoji || '🎁',
      hostName,
      hostInitials: initials,
      occasion: payload.occasion || 'Cumpleaños',
      eventDate: payload.eventDate || '',
      currency: payload.currency || 'USD',
      welcomeNote:
        payload.welcomeNote?.trim() ||
        '¡Gracias por celebrar conmigo! Elige cualquier regalo de esta lista y márcalo como apartado.',
      isPrivate: Boolean(payload.isPrivate),
      guestCode: payload.isPrivate ? payload.guestCode || generateCode('', 6) : '',
      secretReservations: payload.secretReservations !== false,
      allowGroupGifting: payload.allowGroupGifting !== false,
      adminKey: generateCode('REG', 6),
      createdAt: new Date().toISOString(),
      items: Array.isArray(payload.items) ? payload.items : [],
    }

    lists.unshift(newList)
    saveWishlists(lists)
    return newList
  },

  updateList(slug, patch) {
    const lists = loadWishlists()
    const idx = lists.findIndex((l) => l.slug === slug)
    if (idx === -1) return null
    lists[idx] = { ...lists[idx], ...patch }
    if (lists[idx].isPrivate && !lists[idx].guestCode) {
      lists[idx].guestCode = generateCode('', 6)
    }
    saveWishlists(lists)
    return lists[idx]
  },

  addGift(slug, giftData) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return null
    const newGift = {
      id: `gift-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title: giftData.title.trim(),
      store: giftData.store?.trim() || 'Tienda online',
      url: giftData.url?.trim() || 'https://amazon.com',
      price: Number(giftData.price) || 0,
      priority: giftData.priority || 'medium',
      tag:
        giftData.priority === 'high'
          ? 'Alta Prioridad'
          : giftData.priority === 'low'
            ? 'Opcional'
            : 'Media',
      notes: giftData.notes?.trim() || '',
      image: giftData.image || '',
      status: 'available',
      buyerName: '',
      buyerMessage: '',
      isGroupGift: Boolean(giftData.isGroupGift),
      pledgedAmount: 0,
      contributorsCount: 0,
    }
    list.items.unshift(newGift)
    saveWishlists(lists)
    return newGift
  },

  updateGift(slug, giftId, patch) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return null
    const idx = list.items.findIndex((i) => i.id === giftId)
    if (idx === -1) return null
    list.items[idx] = { ...list.items[idx], ...patch }
    saveWishlists(lists)
    return list.items[idx]
  },

  deleteGift(slug, giftId) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return false
    list.items = list.items.filter((i) => i.id !== giftId)
    saveWishlists(lists)
    return true
  },

  claimGift(slug, giftId, { buyerName = '', buyerMessage = '' } = {}) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return null
    const item = list.items.find((i) => i.id === giftId)
    if (!item) return null
    item.status = 'reserved'
    item.buyerName = buyerName.trim() || 'Amigo secreto'
    item.buyerMessage = buyerMessage.trim()
    saveWishlists(lists)
    return item
  },

  releaseGift(slug, giftId) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return null
    const item = list.items.find((i) => i.id === giftId)
    if (!item) return null
    item.status = 'available'
    item.buyerName = ''
    item.buyerMessage = ''
    saveWishlists(lists)
    return item
  },

  contributeToGift(slug, giftId, amount) {
    const lists = loadWishlists()
    const list = lists.find((l) => l.slug === slug)
    if (!list) return null
    const item = list.items.find((i) => i.id === giftId)
    if (!item) return null
    const val = Math.max(1, Number(amount) || 0)
    item.pledgedAmount = (Number(item.pledgedAmount) || 0) + val
    item.contributorsCount = (Number(item.contributorsCount) || 0) + 1
    if (item.price > 0 && item.pledgedAmount >= item.price) {
      item.status = 'reserved'
      item.buyerName = `Regalo grupal (${item.contributorsCount} personas)`
    }
    saveWishlists(lists)
    return item
  },
}
