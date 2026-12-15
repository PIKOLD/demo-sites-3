'use strict'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const checked = name => $('input[name="'+name+'"]:checked').value

// Навигация и просмотр афиш
const toggle = $('#toggle')
function openNav(open) {
  $('header').classList.toggle('opened', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню')
}
toggle.onclick = () => openNav(toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!event.target.closest('#toggle')) openNav(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) openNav(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('header.opened')) {
    openNav(false)
    toggle.focus()
  }
})
for (const button of all('[data-zoom]')) {
  button.onclick = () => {
    const dialog = document.createElement('dialog')
    const img = button.querySelector('img').cloneNode()
    img.loading = 'eager'
    dialog.append(img, $('#reserve .dismiss').cloneNode(true))
    dialog.setAttribute('aria-label', img.alt)
    dialog.onclick = () => dialog.close()
    dialog.onclose = () => dialog.remove()
    document.body.append(dialog)
    dialog.showModal()
  }
}

async function copy(text, source, status) {
  try {
    await navigator.clipboard.writeText(text)
    status.textContent = 'Скопировано'
  } catch {
    const range = document.createRange()
    range.selectNodeContents(source)
    const selection = window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    let copied = false
    try { copied = document.execCommand('copy') } catch {}
    status.textContent = copied ? 'Скопировано' : 'Выделили текст. Выберите «Копировать».'
  }
}

const plans = {
  group: {
    story:'Выберите песню для первого выхода. Для компании попросите столик с видом на сцену.',
    request:'Есть ли столик с видом на сцену для компании друзей?'
  },
  dinner: {
    story:'Закажите стейки или пасту, послушайте живую музыку. Кто выступит в ваш вечер, подскажем по телефону.',
    request:'Хотим поужинать и послушать живую музыку. Есть ли свободный столик?'
  },
  party: {
    story:'В зале поместятся до 70 гостей. Обсудите с нами меню, рассадку и программу праздника.',
    request:'Можно обсудить условия банкета и меню?'
  }
}
const reserve = $('#reserve')
if (reserve) {
  const buttons = all('[data-mode]')
  buttons.forEach((button, index) => {
    button.onclick = () => {
      const mode = button.dataset.mode
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)))
      all('.playbill .photo').forEach((image, i) => {
        image.classList.toggle('chosen', i === index)
      })
      $('#story').textContent = plans[mode].story
      $('#pick').href = 'night.html?mode=' + mode
    }
  })
  all('[data-book]').forEach(a => {
    a.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || !reserve.showModal) return
      event.preventDefault()
      const mode = $('[data-mode][aria-pressed=true]').dataset.mode
      $('#mode input[value='+mode+']').checked = true
      populateDates()
      updateBooking()
      reserve.showModal()
      reserve.scrollTop = 0
    }
  })
  $('#reserve .dismiss').onclick = () => reserve.close()
  reserve.onclick = event => {
    if (event.target !== reserve) return
    const box = reserve.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) reserve.close()
  }
}

// Даты и часы считаем по местному времени заведения, в том числе для гостей из других городов.
let localHour = 0
const dates = $('#date')
function populateDates() {
  const old = dates.value
  const clock = new Intl.DateTimeFormat('en-US', {
    year:'numeric', month:'numeric', day:'numeric', hour:'numeric',
    hourCycle:'h23', timeZone:'Europe/Volgograd'
  })
  const today = Object.fromEntries(clock.formatToParts().map(t => [t.type, Number(t.value)]))
  localHour = today.hour
  dates.replaceChildren()
  for (let offset = localHour >= 23 ? 1 : 0; offset < 23; offset++) {
    const date = new Date(today.year, today.month - 1, today.day + offset, 12)
    if (date.getDay() > 0 && date.getDay() < 4) continue
    const name = date.toLocaleDateString('ru-RU', {weekday:'long',day:'numeric',month:'long',year:'numeric'})
    const option = new Option(name, date.toDateString())
    option.dataset.today = String(offset === 0)
    option.selected = option.value === old
    dates.add(option)
  }
}
function updateBooking() {
  const option = dates.selectedOptions[0]
  const count = $('#count').value
  $('.scale output').value = count
  all('#hour input').forEach(input => {
    input.disabled = option.dataset.today === 'true' && Number(input.value) <= localHour
  })
  if ($('#hour :checked').disabled) $('#hour input:enabled').checked = true
  const hour = checked('hour')
  $('#time').textContent = hour === '19'
    ? 'В Telegram открытие указано в 19:00, в 2ГИС — в 20:00. Уточните время по телефону.'
    : 'Четверг — воскресенье, до 03:00. Свободные столы уточняйте по телефону.'
  const text = 'Здравствуйте! Планируем вечер в Караоке-Театре (' + option.text + ', к ' + hour + ':00). Гостей — ' + count + '. ' +
    plans[checked('mode')].request + ' Какая будет программа?' + (hour === '19' ? ' Будет ли уже открыт зал?' : '')
  $('#message').textContent = text
  $('#status').textContent = ''
  $('#wa').href = 'https://wa.me/79093843333?text=' + encodeURIComponent(text)
}
if (dates) {
  const mode = new URLSearchParams(location.search).get('mode')
  if (Object.hasOwn(plans, mode)) $('#mode input[value='+mode+']').checked = true
  populateDates()
  updateBooking()
  $('.booking').addEventListener('input', updateBooking)
  $('#copy').onclick = () => copy($('#message').textContent, $('#message'), $('#status'))
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      populateDates()
      updateBooking()
    }
  })
}

if ($('#song')) {
  const list = $('#list'), input = $('#track'), result = $('#result')
  let tracks = []
  try {
    const saved = JSON.parse(sessionStorage.getItem('karaokeSongs') || '[]')
    if (Array.isArray(saved)) tracks = saved.filter(t => Array.isArray(t) && t.length === 2 && t.every(v => typeof v === 'string'))
  } catch {}
  const describe = ([title,voice], index) => (index+1) + '. ' + title + ' / ' + voice
  const controls = [
    ['Выше', -1, 'M5 15L12 8L19 15'],
    ['Ниже', 1, 'M5 8L12 15L19 8'],
    ['Удалить', 0, 'M6 6L18 18M18 6L6 18']
  ]
  function render() {
    list.replaceChildren()
    tracks.forEach((track,index) => {
      const row = document.createElement('li')
      const name = document.createElement('span')
      name.textContent = describe(track,index)
      const moves = document.createElement('div')
      moves.className = 'moves'
      for (const [label,dir,path] of controls) {
        const b = document.createElement('button')
        b.innerHTML = '<svg aria-hidden="true" class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+path+'"/></svg>'
        b.setAttribute('aria-label', label + ' — ' + track[0])
        b.disabled = index+dir < 0 || index+dir >= tracks.length
        b.onclick = () => {
          tracks.splice(index,1)
          if (dir) tracks.splice(index+dir,0,track)
          render()
          const next = list.children[Math.min(index+dir, tracks.length-1)]
          const same = next?.querySelector('button[aria-label^="'+ label +'"]:enabled')
          const target = same || next?.querySelector('button:enabled') || input
          target.focus()
          result.textContent = dir ? 'Песня перемещена на место ' + (index+dir+1) : 'Песня удалена'
        }
        moves.append(b)
      }
      row.append(name,moves)
      list.append(row)
    })
    $('#random').disabled = tracks.length < 2
    $('#empty').hidden = Boolean(tracks.length)
    $('#counter').textContent = 'Песен — ' + tracks.length
    $('#take').disabled = !tracks.length
    result.textContent = ''
    try { sessionStorage.setItem('karaokeSongs', JSON.stringify(tracks)) } catch {}
  }
  input.oninput = () => input.setCustomValidity('')
  $('#song').onsubmit = event => {
    event.preventDefault()
    const title = input.value.trim()
    if (!title) {
      input.setCustomValidity('Введите название песни')
      input.reportValidity()
      return
    }
    tracks.push([title,checked('voice')])
    input.value = ''
    render()
    result.textContent = 'Песня добавлена. Всего в списке — ' + tracks.length
    if (innerWidth < 760) {
      input.blur()
      $('#counter').scrollIntoView({block:'center'})
    } else input.focus()
  }
  $('#take').onclick = () => copy(tracks.map(describe).join('\n'), list, result)
  $('#random').onclick = () => {
    const before = tracks[0]
    for (let j = tracks.length-1; j > 0; j--) {
      const k = Math.floor(Math.random() * (j+1))
      ;[tracks[k],tracks[j]] = [tracks[j],tracks[k]]
    }
    if (tracks[0] === before) tracks.push(tracks.shift())
    render()
    result.textContent = 'Теперь первой звучит «' + tracks[0][0] + '»'
  }
  render()
}
