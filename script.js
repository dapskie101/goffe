let total = 0
let daftarPesan = []

// =====================
// LOADING SCREEN
// =====================
window.addEventListener('load', function() {
  setTimeout(function() {
    const loading = document.getElementById('loading-screen')
    loading.style.opacity = '0'
    loading.style.transform = 'translateY(-20px)'
    setTimeout(function() {
      loading.style.display = 'none'
    }, 600)
  }, 2000)

  const elemen = document.querySelectorAll(
    '.about-block, .store-card, .menu-item-row, .contact-item, .stat-big'
  )
  elemen.forEach(function(el) {
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
  })

  initFadeUp()
  animasiScroll()
})

// =====================
// NAVIGASI + TRANSISI
// =====================
function bukaHalaman(nama) {
  const content = document.getElementById('page-' + nama)
  if (!content) return

  // fade out semua halaman
  const semuaHalaman = ['home', 'menu', 'about', 'store', 'promo', 'career', 'contact']
  semuaHalaman.forEach(function(halaman) {
    const el = document.getElementById('page-' + halaman)
    if (el && !el.classList.contains('page-hidden')) {
      el.style.opacity = '0'
      el.style.transform = 'translateY(10px)'
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease'
      setTimeout(function() {
        el.classList.add('page-hidden')
        el.style.opacity = ''
        el.style.transform = ''
      }, 250)
    } else if (el) {
      el.classList.add('page-hidden')
    }
  })

  // fade in halaman baru
  setTimeout(function() {
    content.classList.remove('page-hidden')
    content.style.opacity = '0'
    content.style.transform = 'translateY(10px)'
    content.style.transition = 'opacity 0.35s ease, transform 0.35s ease'
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        content.style.opacity = '1'
        content.style.transform = 'translateY(0)'
      })
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(function() {
      initFadeUp()
      animasiScroll()
    }, 100)
  }, 260)
}

// =====================
// SIDEBAR
// =====================
function bukaMenu() {
  document.getElementById("sidebar").classList.add("aktif")
  document.getElementById("overlay").classList.add("aktif")
}

function tutupMenu() {
  document.getElementById("sidebar").classList.remove("aktif")
  document.getElementById("overlay").classList.remove("aktif")
}

// =====================
// KERANJANG
// =====================
function bukaKeranjang() {
  document.getElementById("cart-panel").classList.add("aktif")
  document.getElementById("cart-overlay").classList.add("aktif")
}

function tutupKeranjang() {
  document.getElementById("cart-panel").classList.remove("aktif")
  document.getElementById("cart-overlay").classList.remove("aktif")
}

// =====================
// TAB MENU
// =====================
function gantiTab(nama, tombol) {
  const semuaTab = ['coffee', 'noncoffee', 'bakery']
  semuaTab.forEach(function(tab) {
    const el = document.getElementById('tab-' + tab)
    if (el) el.classList.add('page-hidden')
  })
  document.querySelectorAll('.menu-tab').forEach(function(btn) {
    btn.classList.remove('aktif-tab')
  })
  const target = document.getElementById('tab-' + nama)
  if (target) target.classList.remove('page-hidden')
  tombol.classList.add('aktif-tab')
}

// =====================
// SEARCH MENU
// =====================
function searchMenu(keyword) {
  const semua = document.querySelectorAll('.menu-item-row')
  const lower = keyword.toLowerCase().trim()

  if (lower === '') {
    semua.forEach(function(el) {
      el.style.display = 'flex'
    })
    return
  }

  semua.forEach(function(el) {
    const nama = el.querySelector('.menu-item-nama')
    if (nama && nama.textContent.toLowerCase().includes(lower)) {
      el.style.display = 'flex'
    } else {
      el.style.display = 'none'
    }
  })

  // tampilkan semua tab saat search
  const semuaTab = ['coffee', 'noncoffee', 'bakery']
  semuaTab.forEach(function(tab) {
    const el = document.getElementById('tab-' + tab)
    if (el) el.classList.remove('page-hidden')
  })
}

// =====================
// TOAST NOTIFICATION
// =====================
function tampilToast(nama) {
  const existing = document.getElementById('toast')
  if (existing) existing.remove()

  const toast = document.createElement('div')
  toast.id = 'toast'
  toast.innerHTML = '✓ <strong>' + nama + '</strong> ditambahkan!'
  toast.style.cssText = `
    position: fixed;
    bottom: 32px;
    right: 32px;
    background: #1a1a1a;
    color: white;
    padding: 14px 22px;
    border-radius: 100px;
    font-size: 13px;
    font-family: 'DM Sans', sans-serif;
    font-weight: 400;
    z-index: 9999;
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 0.3s ease, transform 0.3s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.15);
  `
  document.body.appendChild(toast)

  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      toast.style.opacity = '1'
      toast.style.transform = 'translateY(0)'
    })
  })

  setTimeout(function() {
    toast.style.opacity = '0'
    toast.style.transform = 'translateY(12px)'
    setTimeout(function() { toast.remove() }, 300)
  }, 2500)
}

// =====================
// PESAN
// =====================
function pesan(nama, harga) {
  if (daftarPesan.length >= 10) {
    tampilToast('Maksimal 10 item!')
    return
  }
  total = total + harga
  daftarPesan.push({ nama: nama, harga: harga })

  document.getElementById("cart-count").innerHTML = daftarPesan.length
  document.getElementById("total").innerHTML = "Rp " + total.toLocaleString()
  document.getElementById("btn-order").disabled = false

  let html = '<div class="order-items">'
  for (let i = 0; i < daftarPesan.length; i++) {
    html += '<div class="order-item-row">'
    html += '<span>' + daftarPesan[i].nama + '</span>'
    html += '<span>Rp ' + daftarPesan[i].harga.toLocaleString() + '</span>'
    html += '</div>'
  }
  html += '</div>'
  document.getElementById("order-content").innerHTML = html
  
  updateCartPanel()
    tampilToast(nama)

  // animasi cart bounce
  const cart = document.querySelector('.navbar-cart')
  cart.style.transform = 'scale(1.2)'
  cart.style.transition = 'transform 0.15s'
  setTimeout(function() { cart.style.transform = 'scale(1)' }, 150)
}

// =====================
// RESET
// =====================
function reset() {
  total = 0
  daftarPesan = []
  document.getElementById("cart-count").innerHTML = "0"
  document.getElementById("total").innerHTML = "Rp 0"
  document.getElementById("btn-order").disabled = true
  document.getElementById("order-content").innerHTML = '<div class="order-empty">No items yet — start ordering! ☕</div>'
  updateCartPanel()
  diskonAktif = 0
  kodeAktif = ''
  const input = document.getElementById('promo-input')
  if (input) {
  input.value = ''
  input.disabled = false
}
const status = document.getElementById('promo-status')
if (status) status.innerHTML = ''
}

// =====================
// ORDER
// =====================
function orderSekarang() {
  const btnOrder = document.getElementById('cart-btn-order')
  if (btnOrder) {
    btnOrder.disabled = true
    btnOrder.innerHTML = 'Processing...'
  }

  const payload = {
    items: daftarPesan,
    total: hitungTotal(),
    kode_promo: kodeAktif || null,
    diskon: diskonAktif || 0
  }

  fetch('http://localhost:3001/api/pesanan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  .then(function(res) { return res.json() })
  .then(function(data) {
    if (data.success) {
      tampilToast('✅ Pesanan #' + data.pesanan_id + ' berhasil dikirim!')
      setTimeout(function() {
        alert('✅ Order placed!\n\nPesanan #' + data.pesanan_id + ' berhasil disimpan!\nTotal: Rp ' + hitungTotal().toLocaleString() + '\n\nThank you for choosing Goffe!')
        reset()
        tutupKeranjang()
      }, 500)
    } else {
      alert('❌ Gagal menyimpan pesanan: ' + data.error)
    }
  })
  .catch(function(err) {
    alert('❌ Server tidak bisa dihubungi! Pastikan backend jalan ya.')
    console.error(err)
  })
  .finally(function() {
    if (btnOrder) {
      btnOrder.disabled = false
      btnOrder.innerHTML = 'Place Order'
    }
  }) 
}

// =====================
// FADE UP ANIMATION
// =====================
function initFadeUp() {
  const elemen = document.querySelectorAll('.fade-up')
  elemen.forEach(function(el) {
    el.classList.remove('visible')
  })
  checkFadeUp()
}

function checkFadeUp() {
  const elemen = document.querySelectorAll('.fade-up')
  elemen.forEach(function(el, i) {
    const posisi = el.getBoundingClientRect().top
    const tinggi = window.innerHeight
    if (posisi < tinggi - 40) {
      setTimeout(function() {
        el.classList.add('visible')
      }, i * 100)
    }
  })
}

function animasiScroll() {
  checkFadeUp()
  const elemen = document.querySelectorAll(
    '.about-block, .store-card, .menu-item-row, .contact-item, .stat-big'
  )
  elemen.forEach(function(el) {
    const posisi = el.getBoundingClientRect().top
    const tinggi = window.innerHeight
    if (posisi < tinggi - 40) {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }
  })
}

window.addEventListener('scroll', animasiScroll)

function updateCartPanel() {
  const body = document.getElementById('cart-body')
  const btnOrder = document.getElementById('cart-btn-order')
  const cartTotal = document.getElementById('cart-total')

  if (!body) return

  if (daftarPesan.length === 0) {
    body.innerHTML = `
      <div class="cart-empty">
        <div class="cart-empty-icon">☕</div>
        <p>Your cart is empty</p>
        <span>Add something delicious!</span>
      </div>
    `
    if (btnOrder) btnOrder.disabled = true
    if (cartTotal) cartTotal.innerHTML = 'Rp 0'
    return
  }

  let html = ''
  for (let i = 0; i < daftarPesan.length; i++) {
    html += `
      <div class="cart-item">
        <div>
          <div class="cart-item-nama">${daftarPesan[i].nama}</div>
          <div class="cart-item-harga">Rp ${daftarPesan[i].harga.toLocaleString()}</div>
        </div>
        <button class="cart-item-hapus" onclick="hapusItem(${i})">✕</button>
      </div>
    `
  }
  body.innerHTML = html

  if (btnOrder) btnOrder.disabled = false

  // tampilkan diskon kalau ada
  const diskonRow = document.getElementById('cart-diskon-row')
  if (diskonRow) diskonRow.remove()

  if (diskonAktif > 0) {
    const totalRow = document.querySelector('.cart-total-row')
    if (totalRow) {
      const diskonEl = document.createElement('div')
      diskonEl.id = 'cart-diskon-row'
      diskonEl.className = 'cart-diskon-row'
      diskonEl.innerHTML = `<span>✓ Diskon ${kodeAktif}</span><span>- Rp ${diskonAktif.toLocaleString()}</span>`
      totalRow.parentNode.insertBefore(diskonEl, totalRow)
    }
  }

  if (cartTotal) cartTotal.innerHTML = 'Rp ' + hitungTotal().toLocaleString()
}

function hapusItem(index) {
  total = total - daftarPesan[index].harga
  daftarPesan.splice(index, 1)

  document.getElementById("cart-count").innerHTML = daftarPesan.length
  document.getElementById("total").innerHTML = "Rp " + total.toLocaleString()

  if (daftarPesan.length === 0) {
    document.getElementById("btn-order").disabled = true
  }

  updateCartPanel()
  tampilToast('Item dihapus dari keranjang')
}

// =====================
// DARK MODE
// =====================
function toggleDarkMode() {
  document.body.classList.toggle('dark')
  const isDark = document.body.classList.contains('dark')
  localStorage.setItem('darkMode', isDark)
  const btn = document.getElementById('dark-mode-btn')
  if (btn) btn.innerHTML = isDark ? '☀️' : '🌙'
}

// cek dark mode saat load
window.addEventListener('DOMContentLoaded', function() {
  const isDark = localStorage.getItem('darkMode') === 'true'
  if (isDark) {
    document.body.classList.add('dark')
    const btn = document.getElementById('dark-mode-btn')
    if (btn) btn.innerHTML = '☀️'
  }
})

// =====================
// COUNTER ANIMASI
// =====================
function animasiCounter(el, target, duration) {
  let start = 0
  const step = target / (duration / 16)
  const timer = setInterval(function() {
    start += step
    if (start >= target) {
      start = target
      clearInterval(timer)
    }
    const suffix = el.dataset.suffix || ''
    el.innerHTML = Math.floor(start).toLocaleString() + suffix
  }, 16)
}

function initCounter() {
  const counters = document.querySelectorAll('.counter')
  counters.forEach(function(el) {
    const target = parseInt(el.dataset.target)
    const posisi = el.getBoundingClientRect().top
    const tinggi = window.innerHeight
    if (posisi < tinggi - 40 && !el.dataset.played) {
      el.dataset.played = 'true'
      animasiCounter(el, target, 1500)
    }
  })
}

window.addEventListener('scroll', initCounter)

// =====================
// DETAIL MENU
// =====================
const dataMenu = {
  'Espresso': {
    emoji: '☕',
    harga: 22000,
    badge: 'Best Seller',
    desc: 'Pure, bold & intense. Single origin Flores beans extracted to perfection in a 25-second pull.',
    detail: 'Our espresso is made from carefully selected single-origin beans sourced from the volcanic highlands of Flores, Indonesia. Each shot is pulled at exactly 93°C with 9 bars of pressure for 25 seconds — producing a thick, golden crema with notes of dark chocolate and caramel.',
    info: ['25 sec extraction', '9 bar pressure', 'Single origin Flores', 'Serves hot']
  },
  'Cappuccino': {
    emoji: '🥛',
    harga: 28000,
    badge: 'Popular',
    desc: 'Equal parts espresso, steamed milk & thick velvety foam.',
    detail: 'Our cappuccino follows the traditional Italian ratio — one third espresso, one third steamed milk, one third microfoam. The result is a perfectly balanced cup with rich coffee flavor and a silky smooth texture that coats the palate.',
    info: ['Traditional ratio', 'Microfoam texture', 'Served at 65°C', 'Hot only']
  },
  'Americano': {
    emoji: '🖤',
    harga: 24000,
    badge: '',
    desc: 'Double espresso diluted with hot water. Clean, smooth and endlessly drinkable.',
    detail: 'Two shots of our house espresso diluted with filtered hot water at 85°C. The result is a clean, full-bodied cup that highlights the nuanced flavors of our single-origin beans without the intensity of straight espresso.',
    info: ['Double shot', 'Hot filtered water', 'Low acidity', 'Hot or iced']
  },
  'Iced Latte': {
    emoji: '🧊',
    harga: 32000,
    badge: 'New',
    desc: 'Espresso pulled fresh over ice, topped with cold milk.',
    detail: 'Fresh espresso pulled directly over a glass packed with ice, then topped with cold fresh milk. The rapid cooling locks in the bright, vibrant flavors of the espresso while the milk adds a creamy, smooth finish.',
    info: ['Fresh pulled shot', 'Cold fresh milk', 'Served over ice', 'Iced only']
  },
  'V60 Pour Over': {
    emoji: '☕',
    harga: 38000,
    badge: 'Specialty',
    desc: 'Hand-poured with precision. Bright, fruity & floral notes.',
    detail: 'Our V60 pour over is brewed to order using the Hario V60 dripper. We use a 1:15 coffee-to-water ratio, blooming the grounds for 30 seconds before a slow, controlled pour over 3 minutes. The result is a clean, complex cup that changes with every origin we feature.',
    info: ['Brewed to order', '1:15 ratio', '3 min brew time', 'Origin rotates']
  },
  'Cold Brew': {
    emoji: '🧊',
    harga: 35000,
    badge: 'Favorite',
    desc: 'Steeped 18 hours in cold water. Naturally sweet & smooth.',
    detail: 'Our cold brew is made by steeping coarsely ground coffee in cold filtered water for 18 hours at 4°C. This slow, cold extraction produces a concentrate that is naturally sweet, low in acidity, and incredibly smooth — with notes of dark chocolate and subtle fruit.',
    info: ['18 hour steep', 'Served at 4°C', 'Low acidity', 'Iced only']
  },
  'Matcha Latte': {
    emoji: '🍵',
    harga: 35000,
    badge: 'Favorite',
    desc: 'Ceremonial grade matcha whisked into steamed oat milk.',
    detail: 'We use ceremonial grade matcha powder from Uji, Japan — the highest quality available. Each serving is whisked with a small amount of hot water to form a smooth paste before being combined with steamed oat milk for a rich, earthy and calming drink.',
    info: ['Ceremonial grade', 'Uji Japan origin', 'Oat milk default', 'Hot or iced']
  },
  'Dark Chocolate': {
    emoji: '🍫',
    harga: 32000,
    badge: 'Popular',
    desc: 'Rich Belgian dark chocolate melted into steamed milk.',
    detail: 'We use 70% Belgian dark chocolate melted directly into steamed fresh milk. No powder, no syrup — just real chocolate. The result is a deeply rich, indulgent drink with complex cocoa notes and a smooth, velvety finish.',
    info: ['70% Belgian chocolate', 'Real chocolate', 'Steamed fresh milk', 'Hot or iced']
  },
  'Taro Latte': {
    emoji: '💜',
    harga: 35000,
    badge: 'New',
    desc: 'Creamy purple taro root blended with fresh milk.',
    detail: 'Made with real taro root powder sourced from Taiwan, our Taro Latte has a naturally sweet, nutty flavor with a beautiful purple hue. Combined with fresh steamed milk, it is creamy, comforting and visually stunning.',
    info: ['Real taro powder', 'Taiwan sourced', 'Naturally sweet', 'Hot or iced']
  },
  'Brown Sugar Milk': {
    emoji: '🥛',
    harga: 30000,
    badge: 'Best Seller',
    desc: 'Cold fresh milk swirled with homemade brown sugar syrup.',
    detail: 'Our brown sugar syrup is made in-house daily by slow-cooking Indonesian palm sugar until it reaches a rich, caramel-like consistency. Swirled into cold fresh milk, it creates a beautifully layered drink that is sweet, rich and deeply satisfying.',
    info: ['Homemade syrup', 'Indonesian palm sugar', 'Fresh cold milk', 'Iced only']
  },
  'Iced Lemon Tea': {
    emoji: '🍋',
    harga: 25000,
    badge: '',
    desc: 'Freshly brewed Ceylon black tea with squeezed lemon over ice.',
    detail: 'We brew Ceylon black tea fresh every hour and chill it immediately to preserve its bright, crisp flavor. Served over ice with freshly squeezed lemon juice and a touch of honey — it is clean, refreshing and perfect for any time of day.',
    info: ['Ceylon black tea', 'Fresh lemon juice', 'Touch of honey', 'Iced only']
  },
  'Strawberry Milk': {
    emoji: '🍓',
    harga: 30000,
    badge: '',
    desc: 'Fresh strawberry puree blended with cold fresh milk.',
    detail: 'Made with real strawberry puree blended from fresh strawberries daily. Combined with cold fresh milk for a fruity, sweet and refreshing drink that is as delicious as it is beautiful.',
    info: ['Fresh strawberry puree', 'Made daily', 'Cold fresh milk', 'Iced only']
  },
  'Butter Croissant': {
    emoji: '🥐',
    harga: 32000,
    badge: 'Best Seller',
    desc: 'Laminated dough baked fresh every morning.',
    detail: 'Our croissants are made using a traditional French lamination technique — folding butter into the dough 27 times to create hundreds of thin, flaky layers. Baked fresh every morning at 5AM, they are best enjoyed warm within the first few hours.',
    info: ['27 layer lamination', 'Baked at 5AM', 'French technique', 'Best served warm']
  },
  'Banana Cake': {
    emoji: '🍌',
    harga: 28000,
    badge: 'Favorite',
    desc: 'Baked daily with overripe bananas for maximum sweetness.',
    detail: 'We only use overripe bananas — the ones with black spots — because they are sweeter and more flavorful. Combined with brown butter and a touch of cinnamon, our banana cake is moist, dense and deeply satisfying.',
    info: ['Overripe bananas', 'Brown butter', 'Touch of cinnamon', 'Baked daily']
  },
  'Cheese Toast': {
    emoji: '🧀',
    harga: 35000,
    badge: 'New',
    desc: 'Thick sourdough bread toasted golden, topped with melted aged cheddar.',
    detail: 'Thick-cut sourdough bread sourced from a local artisan bakery, toasted in our sandwich press until golden and crispy. Topped with aged cheddar that melts into every crevice. Simple, honest and incredibly satisfying.',
    info: ['Artisan sourdough', 'Aged cheddar', 'Pressed golden', 'Served hot']
  },
  'Blueberry Muffin': {
    emoji: '🫐',
    harga: 28000,
    badge: '',
    desc: 'Tall, domed muffin packed with fresh blueberries & lemon zest.',
    detail: 'Our muffins are made fresh every morning using a recipe that prioritizes a tall, domed top and a moist, tender crumb. Packed with fresh blueberries and brightened with lemon zest — they are the perfect morning treat.',
    info: ['Fresh blueberries', 'Lemon zest', 'Baked every morning', 'Best served warm']
  },
  'Club Sandwich': {
    emoji: '🥪',
    harga: 45000,
    badge: 'Popular',
    desc: 'Triple-decker with grilled chicken, egg & fresh vegetables.',
    detail: 'Three layers of toasted sourdough with grilled seasoned chicken breast, soft-boiled egg, fresh tomato, crisp lettuce and our house aioli. Filling, fresh and satisfying — perfect for lunch.',
    info: ['Grilled chicken', 'Soft boiled egg', 'House aioli', 'Served fresh']
  },
  'Choco Cookies': {
    emoji: '🍪',
    harga: 22000,
    badge: '',
    desc: 'Brown butter cookies loaded with 70% dark chocolate chunks.',
    detail: 'Made with browned butter for a deep, nutty flavor and loaded with 70% dark chocolate chunks that melt into pools of rich chocolate as they bake. Crispy edges, chewy center — the perfect cookie.',
    info: ['Brown butter', '70% dark chocolate', 'Crispy edges', 'Chewy center']
  }
}

function bukaDetailMenu(nama) {
  const menu = dataMenu[nama]
  if (!menu) return

  const existing = document.getElementById('detail-overlay')
  if (existing) existing.remove()

  const overlay = document.createElement('div')
  overlay.id = 'detail-overlay'
  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    z-index: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    backdrop-filter: blur(4px);
    animation: fadeInOverlay 0.3s ease;
  `

  const badgeHtml = menu.badge
    ? `<div style="font-size:11px;font-weight:600;color:#999;background:#f5f5f5;padding:4px 12px;border-radius:100px;display:inline-block;margin-bottom:16px;letter-spacing:1px;text-transform:uppercase;">${menu.badge}</div>`
    : ''

  const infoHtml = menu.info.map(i => `
    <div style="background:#fafaf8;border-radius:12px;padding:12px 16px;font-size:13px;color:#666;font-weight:300;text-align:center;line-height:1.5;">${i}</div>
  `).join('')

  overlay.innerHTML = `
    <div style="background:white;border-radius:28px;padding:40px;max-width:520px;width:100%;max-height:90vh;overflow-y:auto;position:relative;animation:slideUpDetail 0.4s cubic-bezier(0.4,0,0.2,1);">
      <button onclick="tutupDetailMenu()" style="position:absolute;top:20px;right:20px;background:#f5f5f5;border:none;width:36px;height:36px;border-radius:50%;font-size:16px;cursor:pointer;color:#888;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" onmouseover="this.style.background='#1a1a1a';this.style.color='white'" onmouseout="this.style.background='#f5f5f5';this.style.color='#888'">✕</button>

      <div style="font-size:64px;margin-bottom:20px;text-align:center;">${menu.emoji}</div>

      ${badgeHtml}

      <h2 style="font-family:'Fraunces',serif;font-size:32px;font-weight:700;color:#1a1a1a;letter-spacing:-1px;margin-bottom:8px;">${nama}</h2>

      <p style="font-size:15px;color:#999;font-weight:300;line-height:1.7;margin-bottom:20px;">${menu.desc}</p>

      <p style="font-size:14px;color:#666;font-weight:300;line-height:1.9;margin-bottom:28px;padding-top:20px;border-top:1px solid #f5f5f5;">${menu.detail}</p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:28px;">
        ${infoHtml}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:20px;border-top:1px solid #f5f5f5;">
        <div style="font-family:'Fraunces',serif;font-size:28px;font-weight:700;color:#1a1a1a;letter-spacing:-1px;">Rp ${menu.harga.toLocaleString()}</div>
        <button onclick="pesan('${nama}', ${menu.harga}); tutupDetailMenu()" style="background:#1a1a1a;color:white;border:none;border-radius:100px;padding:14px 28px;font-size:14px;font-weight:500;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.background='#333'" onmouseout="this.style.background='#1a1a1a'">+ Add to Order</button>
      </div>
    </div>
  `

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) tutupDetailMenu()
  })

  document.body.appendChild(overlay)
}

function tutupDetailMenu() {
  const overlay = document.getElementById('detail-overlay')
  if (overlay) {
    overlay.style.opacity = '0'
    setTimeout(function() { overlay.remove() }, 300)
  }
}

// =====================
// PROMO
// =====================
function copyKode(kode) {
  navigator.clipboard.writeText(kode).then(function() {
    tampilToast('Kode "' + kode + '" berhasil dicopy!')
  })
}

function updateCountdown() {
  const now = new Date()
  const midnight = new Date()
  midnight.setHours(23, 59, 59, 0)
  const diff = midnight - now

  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  const el = document.getElementById('countdown')
  if (el) {
    el.innerHTML = `
      <div class="countdown-wrap">
        <div class="countdown-label">Ends in</div>
        <div class="countdown-timer">
          <div class="countdown-block">
            <span>${String(hours).padStart(2, '0')}</span>
            <p>hrs</p>
          </div>
          <div class="countdown-sep">:</div>
          <div class="countdown-block">
            <span>${String(minutes).padStart(2, '0')}</span>
            <p>min</p>
          </div>
          <div class="countdown-sep">:</div>
          <div class="countdown-block">
            <span>${String(seconds).padStart(2, '0')}</span>
            <p>sec</p>
          </div>
        </div>
      </div>
    `
  }
}

setInterval(updateCountdown, 1000)
updateCountdown()

// =====================
// KODE PROMO
// =====================
let diskonAktif = 0
let kodeAktif = ''

const daftarPromo = {
  'GOFFE2GET1': { tipe: '2get1', label: 'Buy 2 Get 1 Free' },
  'NEWGOFFE20': { tipe: 'persen', nilai: 20, label: '20% Off' },
  'EARLYGOFFE': { tipe: 'persen', nilai: 30, label: '30% Early Bird' },
  'GOFFEGROUP': { tipe: 'persen', nilai: 25, label: '25% Group Discount' },
  'GOFFEBUNDLE': { tipe: 'nominal', nilai: 25000, label: 'Hemat Rp 25.000' },
  'HAPPYBDAY': { tipe: 'gratis', label: 'Free 1 Drink!' }
}

function pakaiPromo() {
  const input = document.getElementById('promo-input')
  const status = document.getElementById('promo-status')
  const kode = input.value.trim().toUpperCase()

  if (!kode) {
    status.innerHTML = '<div class="promo-status-err">⚠️ Masukkan kode promo dulu!</div>'
    return
  }

  if (daftarPesan.length === 0) {
    status.innerHTML = '<div class="promo-status-err">⚠️ Tambah menu dulu ya!</div>'
    return
  }

  if (!daftarPromo[kode]) {
    status.innerHTML = '<div class="promo-status-err">✕ Kode promo tidak valid!</div>'
    return
  }

  const promo = daftarPromo[kode]
  kodeAktif = kode

  if (promo.tipe === 'persen') {
    diskonAktif = Math.floor(total * promo.nilai / 100)
  } else if (promo.tipe === 'nominal') {
    diskonAktif = Math.min(promo.nilai, total)
  } else if (promo.tipe === '2get1') {
    const hargaTermurah = Math.min(...daftarPesan.map(i => i.harga))
    diskonAktif = hargaTermurah
  } else if (promo.tipe === 'gratis') {
    const hargaTermurah = Math.min(...daftarPesan.map(i => i.harga))
    diskonAktif = hargaTermurah
  }

  status.innerHTML = `<div class="promo-status-ok">✓ ${promo.label} berhasil dipakai!</div>`
  input.disabled = true
  updateCartPanel()
  tampilToast('Promo ' + promo.label + ' aktif!')
}

function hitungTotal() {
  return Math.max(0, total - diskonAktif)
}