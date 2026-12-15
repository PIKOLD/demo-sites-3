'use strict'

const find = selector => document.querySelector(selector)
const toggle = find('#toggle')
function menu(open) {
  find('header').classList.toggle('opened',open)
  toggle.setAttribute('aria-expanded',open)
  toggle.setAttribute('aria-label',open ? 'Закрыть меню' : 'Открыть меню')
}
toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (!event.target.closest('#toggle')) menu(false)
})
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) menu(false)
})
matchMedia('(min-width:940px)').onchange = () => menu(false)
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    menu(false)
    toggle.focus()
  }
})

const choices = document.querySelectorAll('.tabs button')
choices.forEach((choice, i) => {
  choice.onclick = () => {
    choices.forEach(button => {
      const active = button === choice
      button.setAttribute('aria-pressed',active)
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active
    })
    find('.fit').href = 'plot.html?size=' + (i ? 'small' : 'large')
    find('nav a[href^="plot.html"]').href = find('.fit').getAttribute('href')
  }
})

const viewer = find('#viewer')
const full = new Image()
let album = [], current = 0
function step(by) {
  current = (current + by + album.length) % album.length
  const shot = album[current].querySelector('img')
  full.alt = shot.alt
  full.src = shot.src
  viewer.querySelector('span').textContent = (current+1) + ' / ' + album.length
}
for (const btn of document.querySelectorAll('[data-zoom]')) {
  btn.onclick = () => {
    album = Array.from(btn.closest('[data-album]').querySelectorAll('[data-zoom]'))
    current = album.indexOf(btn)
    step(0)
    viewer.prepend(full)
    viewer.showModal()
  }
}
viewer.onclick = event => {
  const move = event.target.closest('[data-step]')
  if (move) step(Number(move.dataset.step))
  else if (event.target === viewer || event.target.closest('[data-dismiss]')) viewer.close()
}
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
}
let start
full.ontouchstart = event => { start = event.touches[0].clientX }
full.ontouchend = event => {
  const dx = event.changedTouches[0].clientX - start
  if (Math.abs(dx) > 48) step(dx < 0 ? 1 : -1)
}

if (find('#shed')) {
  const grid = find('.grid'), lot = find('#lot'), shed = find('#shed')
  const x = find('#x'), y = find('#y'), rotate = find('#rotate')
  const small = find('[value=small]'), preview = find('.preview img')
  const msg = find('#message'), status = find('#status')
  const format = n => Number(n.toFixed(1)).toLocaleString('ru-RU')
  const dimensions = (a,b) => format(a) + ' × ' + format(b) + ' м'
  let turned = false
  if (new URLSearchParams(location.search).get('size') === 'small') small.checked = true

  function refresh() {
    const a = Number(x.value), b = Number(y.value)
    const length = small.checked ? 6 : 7, width = small.checked ? 3.6 : 3.5
    const [l,w] = turned ? [width,length] : [length,width]
    const fit = a>=l && b>=w
    const other = small.checked ? (a>=7 && b>=3.5) || (a>=3.5 && b>=7)
      : (a>=6 && b>=3.6) || (a>=3.6 && b>=6)
    const canTurn = a>=w && b>=l
    for (const input of [x,y]) {
      const text = format(+input.value)+' м'
      input.previousElementSibling.textContent = text
      input.setAttribute('aria-valuetext',text)
    }
    // One common scale on both axes, even on wide screens.
    const unit = Math.min((grid.clientWidth-66)/Math.max(a,l),(grid.clientHeight-66)/Math.max(b,w))
    grid.style.backgroundSize = unit+'px '+unit+'px'
    grid.style.backgroundPosition = 'calc(50% + '+unit/2+'px) calc(50% + '+unit/2+'px)'
    lot.style.width = a*unit+'px'
    lot.style.height = b*unit+'px'
    lot.classList.toggle('short',!fit)
    find('#along').textContent = format(a)+' м'
    find('#across').textContent = format(b)+' м'
    shed.style.width = l*unit+'px'
    shed.style.height = w*unit+'px'
    shed.classList.toggle('over',!fit)
    shed.classList.toggle('turned',turned)
    shed.innerHTML = '<span>'+dimensions(l,w)+'</span>'
    const label = shed.firstChild
    if (l<w) label.className='vertical'
    if (Math.max(l,w)*unit < 86) label.textContent = format(length*width)+' м²'
    if (Math.max(l,w)*unit < 58) label.hidden=true
    const spare = (a,b) => a<b ? 'не хватает '+format(b-a)+' м' : a===b ? 'ровно в размер' : 'остаётся '+format(a-b)+' м'
    const heading = fit ? 'Баня помещается' : 'Баня не помещается'
    const hint = !fit && canTurn ? ' Поверните баню на 90°.' : ''
    const option = !fit && !canTurn && other ? '<button class="line" id="alternative">Проверить '+(small.checked?'7 × 3,5':'6 × 3,6')+' м</button>' : ''
    find('#verdict').innerHTML = '<strong>'+heading+' · '+format(length*width)+' м²</strong>По длине '+spare(a,l)+', по ширине '+spare(b,w)+'.'+hint+option
    const alternative = find('#alternative')
    if (alternative) alternative.onclick = () => {
      const target = find('#size input:not(:checked)')
      target.checked = true
      target.focus()
      turned = a < (small.checked?6:7)
      refresh()
    }
    rotate.setAttribute('aria-pressed',turned)
    const src = small.checked?'t745-2.webp':'t757-2.webp'
    if (preview.getAttribute('src')!==src) preview.src = src
    preview.alt = small.checked?'Баня с крыльцом':'Баня с террасой'
    find('.preview a').href='built.html#'+(small.checked?'six':'seven')
    const intro = 'Здравствуйте! Интересует баня '+dimensions(length,width)+'. Свободная площадка '+dimensions(a,b)+'. '
    const orientation = fit ? 'Хочу поставить баню стороной '+format(l)+' м вдоль площадки.' : canTurn ? 'Баня помещается только при повороте. Подойдёт ли такое расположение?' : 'Места мало. Можно ли изменить габариты?'
    msg.textContent = intro + orientation + ' Подскажите стоимость комплектации, условия доставки и что подготовить для установки.'
    find('#wa').href = 'https://wa.me/79137215898?text='+encodeURIComponent(msg.textContent)
    status.textContent = ''
  }
  rotate.onclick = () => { turned = !turned; refresh() }
  find('.controls').oninput = refresh
  refresh()
  new ResizeObserver(refresh).observe(grid)
  find('#copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(msg.textContent)
      status.textContent='Текст скопирован'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(msg)
      const selection = getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent = 'Текст выделен. Выберите «Копировать».'
      if (document.execCommand('copy')) status.textContent='Текст скопирован'
    }
  }
}
