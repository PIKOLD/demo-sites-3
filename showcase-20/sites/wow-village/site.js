/* Wow Village · 14.12.2026 */
(() => {
  'use strict';
  const one = (q, root = document) => root.querySelector(q);
  const all = (q, root = document) => Array.from(root.querySelectorAll(q));
  document.addEventListener('focusin', e => {
    const item = e.target;
    if (!item.matches(':focus-visible') || item.closest('.nav,dialog,.skip')) return;
    const bounds = item.getBoundingClientRect();
    if (bounds.top < one('.nav').offsetHeight || bounds.bottom > innerHeight) {
      item.scrollIntoView({block:'center',behavior:'instant'});
    }
  });
  const menu = one('.menu');
  const nav = one('#links');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('open', open);
    if (open) one('a', nav).focus();
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', () => toggleMenu(false));
  matchMedia('(max-width:1000px)').addEventListener('change', () => toggleMenu(false));
  document.addEventListener('keydown', e => {
    if (!nav.classList.contains('open')) return;
    if (e.key === 'Escape') {
      toggleMenu(false);
      menu.focus();
    }
    if (e.key === 'Tab') {
      const first = one('a',nav);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        menu.focus();
      } else if (!e.shiftKey && document.activeElement === menu) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  for (const btn of all('[data-copy]')) {
    const original = btn.innerHTML;
    let timer;
    btn.setAttribute('aria-live', 'polite');
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;left:0;top:0;opacity:0';
        document.body.append(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        btn.focus({preventScroll:true});
        if (!copied) {
          window.prompt('Скопируйте текст', text);
          return;
        }
      }
      clearTimeout(timer);
      btn.textContent = 'Скопировано';
      btn.classList.add('copied');
      timer = setTimeout(() => {
        btn.innerHTML = original;
        btn.classList.remove('copied');
      }, 2200);
    });
  }

  const viewer = one('#viewer');
  if (!viewer) return;
  const album = [1,10,11,7,13,8,14,4,3,6,9,12,2];
  const descriptions = {
  "1": "Заснеженные ветви и огни на крыльце шале",
  "2": "Вечер в банном чане под соснами",
  "3": "Прихожая с деревянной отделкой и цветочными обоями",
  "4": "Коридор с белой дверью и стеной в листьях",
  "6": "Раковина на деревянной столешнице и зеркало с подсветкой",
  "7": "Стол у окна под высоким скатом крыши",
  "8": "Спальня с зелёной стеной и большим окном",
  "9": "Душевая и окно в ванной",
  "10": "Диван и обеденный стол в гостиной с видом на террасу",
  "11": "Кухня и столовая у панорамных окон",
  "12": "Стиральная машина под столешницей в ванной",
  "13": "Тёплый свет лампы в спальне с видом на заснеженные ветви",
  "14": "Светлая спальня с зелёным покрывалом"
};
  const frame = one('.frame');
  const tiles = all('.tile');
  function showImage(img, id) {
    img.src = 'photos/p' + id + '.jpg';
    img.alt = descriptions[id];
    img.classList.remove('changed');
    requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('changed')));
  }

  const rooms = all('[data-room]');
  rooms.forEach(room => room.addEventListener('click', () => {
    rooms.forEach(other => {
      other.setAttribute('aria-expanded', String(room === other));
      document.getElementById(other.getAttribute('aria-controls')).hidden = other !== room;
    });
    frame.dataset.photo = room.dataset.room;
    showImage(one('img', frame), room.dataset.room);
    if (matchMedia('(max-width:740px)').matches && frame.getBoundingClientRect().top < one('.nav').offsetHeight) {
      frame.scrollIntoView({block:'start'});
    }
  }));
  all('[data-filter]').forEach(filter => filter.addEventListener('click', () => {
    const group = filter.dataset.filter;
    const grid = one('.mosaic');
    all('[data-filter]').forEach(b => b.setAttribute('aria-pressed',String(filter === b)));
    grid.classList.toggle('filtered', group !== '0');
    grid.dataset.group = group;
    tiles.forEach(t => { t.hidden = group !== '0' && t.dataset.group !== group; });
  }));

  let list = album;
  let position = 0;
  function move(by) {
    position = (position + by + list.length) % list.length;
    showImage(one('#full'), list[position]);
    one('#count').textContent = (position + 1) + ' / ' + list.length;
  }
  all('[data-photo]').forEach(btn => btn.addEventListener('click', () => {
    list = tiles.length ? tiles.filter(t => !t.hidden).map(t => Number(t.dataset.photo)) : album;
    position = list.indexOf(Number(btn.dataset.photo));
    move(0);
    viewer.showModal();
  }));
  one('[data-close]').addEventListener('click', () => viewer.close());
  all('[data-step]').forEach(btn => btn.addEventListener('click', () => move(Number(btn.dataset.step))));
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
  let start;
  viewer.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  viewer.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx > 0 ? -1 : 1);
    start = null;
  });
})();
