const one = (selector, node = document) => node.querySelector(selector)
const all = (selector, node = document) => [...node.querySelectorAll(selector)]
const params = new URLSearchParams(location.search)
const rub = thousands => (1000 * thousands).toLocaleString('ru-RU') + ' ₽'
const active = (buttons, index) => buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === index))

const burger = one('.burger')
function menu(open) {
  burger.setAttribute('aria-expanded', open)
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню')
}
burger.onclick = () => menu(burger.getAttribute('aria-expanded') !== 'true')
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
    menu(false)
    burger.focus()
  }
})
document.addEventListener('click', e => {
  if (!e.target.closest('.burger')) menu(false)
  const photo = e.target.closest('[data-full]')
  if (photo) {
    const img = one('#light img')
    img.src = photo.dataset.full || one('img', photo).src
    img.alt = one('img', photo)?.alt || photo.getAttribute('aria-label')
    one('#light').showModal()
  }
  if (e.target.closest('[data-close]') || e.target.matches('dialog,#light img')) e.target.closest('dialog').close()
})

function request(message) {
  one('#q').textContent = message
  one('#draft').href = 'https://wa.me/79275227601?text=' + encodeURIComponent(message)
  one('#status').textContent = 'Проверьте текст и отправьте его в WhatsApp.'
}
one('#copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(one('#q').textContent)
    one('#status').textContent = 'Текст скопирован'
  } catch {
    getSelection().selectAllChildren(one('#q'))
    one('#status').textContent = 'Текст выделен. Выберите «Копировать».'
  }
}
const storageKey = 'avangard:dec26'
const ids = new Set()
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (Array.isArray(saved)) saved.filter(id => Number.isInteger(id) && id >= 0 && id < 12).slice(0, 3).forEach(id => ids.add(id))
} catch {}
function updateSaved() {
  all('[data-count]').forEach(b => {
    b.textContent = ids.size
    b.classList.toggle('selected', ids.size > 0)
  })
  one('.garage').setAttribute('aria-label', 'Моя стоянка, машин ' + ids.size)
  all('.save').forEach(b => {
    const car = b.closest('article').dataset
    const saved = ids.has(+car.index)
    const action = saved ? 'Убрать со стоянки' : ids.size === 3 ? 'Заменить первую машину на стоянке' : 'На мою стоянку'
    b.setAttribute('aria-pressed', saved)
    b.setAttribute('aria-label', action + ', ' + car.name)
    b.title = action
  })
  if (one('#saved')) comparison()
}
function toggle(id) {
  if (ids.has(id)) ids.delete(id)
  else {
    if (ids.size === 3) ids.delete([...ids][0])
    ids.add(id)
  }
  try { localStorage.setItem(storageKey, JSON.stringify([...ids])) } catch {}
  updateSaved()
}
all('.save').forEach(b => b.onclick = () => toggle(+b.closest('article').dataset.index))

function ownCar() {
  const model = one('[name="vehicle"]').value.trim()
  const year = one('[name="year"]').value
  const km = one('[name="mileage"]').value
  const description = [model, year && year + ' г.', km && 'пробег ' + Number(km).toLocaleString('ru-RU') + ' км'].filter(Boolean)
  return description.length ? ' Мой автомобиль — ' + description.join(', ') + '.' : ''
}
function matches(c, max, km = Infinity) {
  return +c.price <= max && +c.km <= km &&
    ['make','box','wheels'].every(key => !one('#' + key).value || c[key] === one('#' + key).value)
}
if (one('.floor')) {
  const vehicles = all('.vehicle'), names = all('.caption a')
  let current = 0, start, ignoreClick = false
  function show(step) {
    current = (current + step + vehicles.length) % vehicles.length
    vehicles.forEach((el, i) => el.hidden = names[i].hidden = i !== current)
  }
  all('[data-step]').forEach(b => b.onclick = () => show(+b.dataset.step))
  one('.stage').onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
    e.preventDefault()
    show(e.key === 'ArrowLeft' ? -1 : 1)
    if (e.target.closest('.vehicle')) one('.vehicle:not([hidden]) button').focus({preventScroll:true})
    if (e.target.closest('.caption')) one('.caption a:not([hidden])').focus({preventScroll:true})
  }
  const floor = one('.floor')
  floor.ontouchstart = e => {start = e.touches[0]; ignoreClick = false}
  floor.ontouchend = e => {
    if (!start) return
    const dx = e.changedTouches[0].clientX - start.clientX
    if (Math.abs(dx) > Math.max(36, Math.abs(e.changedTouches[0].clientY - start.clientY))) {
      ignoreClick = true
      show(dx < 0 ? 1 : -1)
    }
  }
  floor.onclick = e => {if (ignoreClick) e.stopPropagation(); ignoreClick = false}
  const modes = all('.modes button')
  modes.forEach((button,i) => button.onclick = () => {
    active(modes,i)
    one('#search').hidden = i === 1
    one('#trade').hidden = i === 0
  })
  const inventory = one('#search').dataset.stock
  const records = JSON.parse(inventory)
  const find = () => {
    const count = records.filter(c => matches(c,+one('#max').value)).length
    one('#search button span').textContent = count ? 'Показать ' + count + ' авто' : 'Нет совпадений'
    one('#search button').disabled = !count
  }
  one('#search').onchange = find
  find()
  one('#trade').onsubmit = e => {
    e.preventDefault()
    request('Здравствуйте! Хочу обменять машину в «Авангарде».' + ownCar() + ' Когда можно приехать на оценку и какие есть варианты обмена?')
    one('#tradeRequest').showModal()
  }
}
const articles = all('.park article')
const budget = one('#money')
function comparison() {
  const chosen = [...ids].map(id => one('#auto' + id))
  const space = one('#saved')
  space.replaceChildren()
  for (const article of chosen) {
    const c = article.dataset
    const delta = budget.value - c.price
    const item = document.createElement('div')
    item.className = 'savedcar'
    item.innerHTML = `<img src="${one('img', article).src}" alt=""><div><h3>${c.name}, ${c.year}</h3>
      <strong>${rub(c.price)}</strong><small>${delta < 0 ? 'Сверх бюджета' : 'Остаток'} ${rub(Math.abs(delta))}</small>
      <small>${one('.specs small',article).innerHTML}</small></div><button aria-label="Убрать ${c.name}">${one('.burger .close').outerHTML}</button>`
    one('button',item).onclick = () => toggle(+c.index)
    space.append(item)
  }
  one('.ask').hidden = one('.balance').hidden = !ids.size
  one('#budget').value = budget.value
  one('#balance').textContent = rub(budget.value)
  request('Здравствуйте! Ищу машину до ' + rub(budget.value) + '. В архиве интересуют ' +
    chosen.map(a => a.dataset.name + ' ' + a.dataset.year + ' г.').join(', ') + '. Какие похожие автомобили есть сейчас?')
  tray()
}
function tray() {
  one('.tray').hidden = !ids.size || one('#my').getBoundingClientRect().top < innerHeight ||
    one('#filters').getBoundingClientRect().bottom > innerHeight
}
if (budget) {
  const filters = ['make','km','box','wheels']
  for (const key of filters) {
    const select = one('#' + key)
    if ([...select.options].some(o => o.value === params.get(key))) select.value = params.get(key)
  }
  budget.value = params.get('max') || 3600
  if (params.has('manual')) one('#box').value = 'MT'
  if (params.has('awd')) one('#wheels').value = 'Полный'
  function filter(sync = true) {
    if (sync && location.protocol !== 'file:') {
      const query = new URLSearchParams()
      filters.forEach(key => {
        const field = one('#' + key)
        if (field.selectedIndex > 0) query.set(key,field.value)
      })
      if (+budget.value < 3600) query.set('max',budget.value)
      history.replaceState(null,'',location.pathname + (query.size ? '?' + query : '') + location.hash)
    }
    one('#limit').textContent = rub(budget.value)
    articles.forEach(a => a.hidden = !matches(a.dataset,+budget.value,+one('#km').value))
    const count = articles.filter(a => !a.hidden).length
    one('#found').textContent = 'Найдено ' + count
    one('#feedback').hidden = count > 0
    comparison()
  }
  one('#reset').onclick = () => {
    filters.forEach(key => one('#'+key).selectedIndex = 0)
    budget.value = 3600
    filter()
  }
  one('#filters').oninput = filter
  one('#budget').oninput = e => {
    const y = e.target.getBoundingClientRect().y
    budget.value = e.target.value
    filter()
    window.scrollBy({top:e.target.getBoundingClientRect().y-y,behavior:'instant'})
  }
  one('#sort').onchange = e => {
    const key = e.target.value
    const ordered = key === 'date' ? articles : [...articles].sort((a,b) =>
      (a.dataset[key] - b.dataset[key]) * (key === 'year' ? -1 : 1))
    one('.stock').append(...ordered)
  }
  addEventListener('scroll',tray,{passive:true})
  addEventListener('resize',tray)
  filter(false)
}
if (one('#task')) {
  const options = [
    ['Обмен по Trade-in','Расскажите о своей машине и о том, на какую хотите пересесть. Обсудим оценку и доплату.','Хочу обменять автомобиль. Как проходит оценка и от чего зависит доплата?'],
    ['Срочный выкуп','Предложите машину напрямую салону. Согласуйте время осмотра и уточните, что взять с собой.','Интересует срочный выкуп. Когда можно показать машину, какие документы нужны и как проходит расчёт?'],
    ['Комиссионная продажа','Мы займёмся продажей вашей машины. До передачи обсудим срок размещения и сумму, которую вы получите.','Хочу оставить машину на комиссию. Подскажите условия размещения, размер комиссии и сроки выплаты.'],
    ['Привоз под заказ','Автоброкер поможет с подбором за границей, в том числе на аукционе. Укажите модель и комплектацию.','Интересует подбор авто за границей. Из каких стран возможен привоз и что входит в расчёт до Волгограда?'],
    ['Автокредит','Выберите машину и уточните у менеджера, какие условия покупки в кредит доступны.','Интересует покупка в кредит. Как узнать размер взноса и ежемесячного платежа?'],
    ['Тест-драйв','Уточните, есть ли нужная модель на площадке, и договоритесь о времени поездки.','Хочу записаться на тест-драйв. Когда можно приехать и какие документы взять?']
  ]
  const buttons = all('[data-way]'), wanted = one('[name="wanted"]')
  const titles = JSON.parse(wanted.dataset.models)
  wanted.value = titles[params.get('car')] || ''
  let way
  function message() {
    const target = wanted.value.trim()
    request('Здравствуйте! ' + options[way][2] + (way < 3 ? ownCar() : '') +
      (target && !wanted.parentElement.hidden ? ' Ищу ' + target + '.' : ''))
  }
  function change(i) {
    way = i
    active(buttons,i)
    one('#task').textContent = options[i][0]
    one('#why').textContent = options[i][1]
    one('#details').hidden = i >= 3
    wanted.parentElement.hidden = i === 1 || i === 2
    message()
  }
  buttons.forEach((b,i) => b.onclick = () => {
    history.replaceState(null,'','?way='+i)
    change(i)
  })
  all('.servicebody input').forEach(field => field.oninput = message)
  change(buttons[+params.get('way')] ? +params.get('way') : 0)
}
updateSaved()
const garageView = one('.garage-view')
if (garageView) garageView.ontoggle = async () => {
  if (!garageView.open) return
  try { await import('./model.js?v=atelier2') }
  catch { garageView.hidden = true }
}
