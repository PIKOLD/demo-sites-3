(() => {
  const byId = name => document.getElementById(name);
  const team = byId('team'), visit = byId('visit');
  if (!team || !visit || !window.startVisit || !byId('first')) return;
  const ru = document.documentElement.lang.startsWith('ru');
  const line = document.createElement('label');
  line.className = 'tm-pref';
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  const label = document.createElement('span');
  line.append(checkbox,label);
  line.hidden = true;
  byId('first').parentElement.before(line);
  let choices = [];
  const group = byId('group');
  const sync = () => { line.hidden = !choices.includes(group.value); };
  group.addEventListener('change',sync);
  team.querySelectorAll('[data-person]').forEach(button => button.addEventListener('click', () => {
    choices = ['general','facials',...(button.dataset.specialist === 'baira' ? ['technology'] : ['injectables','permanent-makeup'])];
    label.textContent = (ru ? 'Предпочтительный специалист — ' : 'Preferred specialist — ') + button.dataset.person;
    checkbox.checked = true;
    line.hidden = false;
    window.startVisit('general');
  }));
  byId('review').addEventListener('click', () => {
    if (!line.hidden && checkbox.checked) byId('request').append('\n'+label.textContent);
  });
  visit.addEventListener('close', () => { choices = []; checkbox.checked = false; line.hidden = true; });
})();
