const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const currentMonth = +new Intl.DateTimeFormat('en', { month:'numeric', timeZone:'Asia/Shanghai' }).format(new Date());
const storageKey = 'wander-china-v1';
const themeOptions = {
  nature: [['','都可以'],['山','山川'],['海','海洋'],['草','草原'],['盆','盆地']],
  culture: [['','都可以'],['史','历史遗址'],['馆','博物馆'],['古','古镇老街']],
  season: []
};
const popular = ['北京','成都','西安','杭州','厦门','青岛','三亚','哈尔滨','大理'];
const cityIcons = { 山:'⛰️', 海:'🌊', 草:'🌿', 盆:'🌄', 史:'🏯', 馆:'🏛️', 古:'🏮', 暖:'🌴', 雪:'❄️', 沙:'🏜️' };
const avatars = { girl:'👧', boy:'👦' };
const form = { mode:'nature', lastCategory:'nature', theme:'', region:'', seasonStyle:'', month:currentMonth, days:5, count:3, chosen:[] };
let avatar = 'girl';
let trip = null;
let traveling = false;

function setPressed(selector, value, key) {
  $$(selector).forEach(button => button.setAttribute('aria-pressed', String(button.dataset[key] === value)));
}
function formMessage(message = '') {
  $('#form-message').textContent = message;
  $('#form-message').hidden = !message;
}
function resolvePlace(value, list) {
  const key = value.trim().replace(/\s/g,'').replace(/市$|自治州$|地区$|盟$/,'');
  const alias = { 西双版纳:'景洪', 海拉尔:'呼伦贝尔', 延边:'延吉', 红原:'阿坝', 康巴什:'鄂尔多斯', 锡林浩特:'锡林郭勒', 吐鲁番市:'吐鲁番', 黔西南:'兴义' };
  return Object.hasOwn(list,key) ? key : Object.hasOwn(alias,key) && Object.hasOwn(list,alias[key]) ? alias[key] : '';
}
function updateCounts() {
  const count = $('#count');
  const manual = form.mode === 'cities';
  const limit = Math.min(form.days, 6);
  form.count = Math.min(form.count, limit);
  count.disabled = manual;
  count.innerHTML = manual ? '<option>' + (form.chosen.length ? form.chosen.length + ' 个城市' : '待选择') + '</option>' :
    Array.from({length:limit}, (_,index)=> '<option value="' + (index+1) + '">' + (index+1) + ' 个城市</option>').join('');
  if (!manual) count.value = form.count;
}
function updatePreferences() {
  setPressed('[data-mode]', form.mode === 'cities' ? 'cities' : 'recommend', 'mode');
  setPressed('[data-category]', form.mode, 'category');
  setPressed('[data-region]', form.region, 'region');
  setPressed('[data-winter]', form.seasonStyle, 'winter');
  $('#recommend-panel').hidden = form.mode === 'cities';
  $('#manual-panel').hidden = form.mode !== 'cities';
  $('#winter-panel').hidden = !seasons[3].months.includes(form.month);
  const topics = themeOptions[form.mode] || [];
  $('#themes').hidden = !topics.length;
  if ($('#themes').dataset.category !== form.mode) {
    $('#themes').dataset.category = form.mode;
    $('#themes').innerHTML = topics.map(([key,label]) =>
      '<button class="chip" type="button" data-theme="' + key + '">' + label + '</button>').join('');
  }
  setPressed('[data-theme]',form.theme,'theme');
}
function updateSeasons() {
  const season = seasonOf(form.month);
  setPressed('[data-season]', season.id, 'season');
  $('#season-note').textContent = season.note;
}
function updateChosen() {
  $('#selected-cities').innerHTML = form.chosen.map(name =>
    '<button class="chip" aria-pressed="true" data-remove="' + name + '" aria-label="移除' + name + '" type="button">' + name + ' ×</button>').join('');
  $$('#popular-cities button').forEach(button => button.setAttribute('aria-pressed', String(form.chosen.includes(button.dataset.add))));
  updateCounts();
}
function refreshForm() {
  $('#month').value = form.month;
  $('#days').value = form.days;
  updatePreferences();
  updateSeasons();
  updateChosen();
}
function toggleDestination(name, canRemove = false) {
  if (!name) return formMessage('这个目的地暂未收录。请从输入建议中选择城市。');
  if (form.chosen.includes(name)) {
    if (canRemove) form.chosen = form.chosen.filter(city => city !== name);
    else return formMessage(name + '已在目的地列表中。');
  } else {
    if (form.chosen.length >= 6) return formMessage('每次最多可以添加 6 个城市。');
    form.chosen.push(name);
  }
  formMessage();
  updateChosen();
}
function addFromInput() {
  const field = $('#destination');
  if (!field.value.trim()) {
    formMessage('请输入想去的城市，或点选下方的热门城市。');
    field.focus();
    return;
  }
  const name = resolvePlace(field.value,cities);
  const before = form.chosen.length;
  toggleDestination(name);
  if (form.chosen.length > before) field.value = '';
  field.focus();
}
function saveTrip() {
  try { localStorage.setItem(storageKey, JSON.stringify({trip,avatar,form,origin:$('#origin').value})); } catch {}
}
function loadTrip() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (!saved?.trip || !Object.hasOwn(origins,saved.trip.origin) || !saved.trip.names?.length ||
        saved.trip.names.some(name => !Object.hasOwn(cities,name)) || !seasonOf(saved.trip.month) ||
        !saved.trip.stay || saved.trip.stay.length !== saved.trip.names.length ||
        !Number.isInteger(saved.trip.checked) || saved.trip.checked < 0 || saved.trip.checked > saved.trip.names.length) return;
    trip = saved.trip;
    if (Object.hasOwn(avatars,saved.avatar)) avatar = saved.avatar;
    if (saved.form) Object.assign(form,saved.form);
    $('#origin').value = saved.origin || trip.origin;
  } catch {}
}
function scrollToElement(id) {
  const element = $(id);
  element.scrollIntoView({block:'start'});
  const link = $('nav a[href="' + id + '"]');
  if (link) {
    $$('nav a').forEach(item => item.classList.toggle('nav-active',item === link));
  }
}
function displayTrip(nextTrip) {
  if (!nextTrip.names.length) return formMessage('暂时没有符合这些条件的城市，请调整偏好后再试。');
  if (traveling) return formMessage('小人正在路上，抵达后就能生成新路线。');
  trip = nextTrip;
  saveTrip();
  renderTrip();
  scrollToElement('#trip');
}
function destinationIcon(city) {
  if ([12,1,2].includes(trip.month)) {
    if (city.tags.includes('雪')) return cityIcons.雪;
    if (city.tags.includes('暖')) return cityIcons.暖;
  }
  return cityIcons[trip.theme && city.tags.includes(trip.theme) ? trip.theme : city.tags[0]] || '📍';
}
function activeStop() { return Math.min(trip.checked,trip.names.length-1); }
function stopStatus() {
  const count = trip.checked;
  if (count === trip.names.length) return '🏁 已到终点 · ' + trip.names.at(-1) + ' · 全部打卡完成';
  return '📍 当前在' + trip.names[count] + '，可以打卡这一站。';
}
const ctripTrain = { url:'https://trains.ctrip.com/', label:'携程查车次' };
const ctripTickets = {
  高铁: ctripTrain,
  火车: ctripTrain,
  飞机: { url:'https://flights.ctrip.com/online/channel/domestic', label:'携程查航班' }
};
function renderTrip() {
  if (!trip) return;
  const season = seasonOf(trip.month);
  $('#trip-content').hidden = false;
  $('#trip-empty').hidden = true;
  $('#edit-trip').hidden = false;
  $('#trip-subtitle').textContent = [trip.origin + '出发', ...trip.names].join(' → ');
  $('#route-map').dataset.season = season.id;
  $('#trip-tags').innerHTML = '<span class="tag">' + season.icon + ' ' + trip.month + ' 月 · ' + season.name +
    '</span><span class="tag">' + trip.days + ' 天 · ' + trip.names.length + ' 个城市</span>' +
    (trip.theme ? '<span class="tag peach">' + themeNames[trip.theme] + '</span>' : '');
  setPressed('[data-avatar]',avatar,'avatar');
  const track = $('#map-track');
  const previousScroll = $('#map-scroll').scrollLeft;
  track.innerHTML = '<div class="map-node"><span class="map-dot" aria-hidden="true">🏠</span><strong>' + trip.origin + '</strong><small>起点</small></div>';
  $('#stop-list').innerHTML = '';
  $('#check-count').textContent = '已打卡 ' + trip.checked + ' / ' + trip.names.length;
  let day = 1;
  const longLegs = [];
  trip.names.forEach((name,index) => {
    const city = cities[name];
    const from = trip.names[index-1] || trip.origin;
    const leg = ride(origins[from],city);
    const ticket = ctripTickets[leg.mode];
    const ticketLink = ticket ?
      '<a class="ticket-link" href="' + ticket.url + '" target="_blank" rel="noopener noreferrer" aria-label="' +
      ticket.label + '，' + from + '到' + name + '，在新标签页打开">' + ticket.label + ' <span aria-hidden="true">↗</span></a>' : '';
    const icon = destinationIcon(city);
    const done = index < trip.checked;
    const dayEnd = day + trip.stay[index] - 1;
    const dayLabel = day === dayEnd ? '第 ' + day + ' 天' : '第 ' + day + '–' + dayEnd + ' 天';
    const placeLabel = index === trip.names.length-1 ? '终点' : '第 ' + (index+1) + ' 站';
    if (leg.cost >= 4.5 && trip.stay[index] === 1) longLegs.push(name);
    track.insertAdjacentHTML('beforeend',
      '<div class="map-leg" aria-label="' + leg.mode + '"><span aria-hidden="true">' + leg.icon + '</span><small aria-hidden="true">' + leg.mode + '</small></div>' +
      '<button type="button" class="map-node ' + (done ? 'done' : index === trip.checked ? 'current' : '') + '" data-node="' + index +
      '" aria-label="查看' + name + '景点和美食"><span class="map-dot" aria-hidden="true">' + (done ? '✅' : icon) +
      '</span><strong>' + name + '</strong><small>' + placeLabel + '</small></button>');
    $('#stop-list').insertAdjacentHTML('beforeend',
      '<article class="stop-card ' + (done?'done':index === trip.checked?'active':'') + '">' +
      '<button class="stop-details" type="button" data-detail="' + index + '" aria-label="查看' + name + '景点和美食">' +
      '<strong class="stop-title"><span aria-hidden="true">' + icon + '</span>' + name + '<small class="stop-days">' + dayLabel + '</small></strong>' +
      '<span class="stop-ride">' + leg.icon + ' ' + from + ' → ' + name + ' · ' + leg.note + '</span>' +
      '<span class="stop-more">看景点和美食 →</span></button>' +
      '<div class="stop-actions">' + ticketLink +
      '<button type="button" class="check-button' + (done?' is-done':'') + '" data-check="' + index + '"' + (index !== trip.checked?' disabled':'') + '>' +
      (done?'✓ 已打卡':index === trip.checked?'⚑ 打卡这一站':'等上一站打卡') + '</button></div></article>');
    day = dayEnd + 1;
  });
  track.insertAdjacentHTML('beforeend','<div class="traveler" id="traveler" aria-hidden="true">' + avatars[avatar] + '</div>');
  const advice = [];
  if (trip.mode !== 'cities' && trip.theme && trip.names.some(name => !cities[name].tags.includes(trip.theme)))
    advice.push('部分城市按距离和季节补足，行程中不一定每站都符合「' + themeNames[trip.theme] + '」。');
  if (trip.mode !== 'cities' && trip.seasonStyle && seasons[3].months.includes(trip.month) &&
      trip.names.some(name => !cities[name].tags.includes(trip.seasonStyle)))
    advice.push('部分城市和冬季偏好不同，可换区域或减少城市数，查看更集中的线路。');
  if (trip.mode === 'cities' && trip.names.some(name => !cities[name].months.includes(trip.month)))
    advice.push('按你选定的城市排行程。' + trip.names.filter(name => !cities[name].months.includes(trip.month)).join('、') +
      '在 ' + trip.month + ' 月不属于本站推荐时段。');
  if (longLegs.length) advice.push('抵达' + longLegs.join('、') + '的路程较长，建议把当天留给交通和附近的景点。');
  $('#trip-advice').textContent = advice.join(' ');
  $('#trip-advice').hidden = !advice.length;
  $('#map-status').textContent = stopStatus();
  $('#completion').hidden = trip.checked < trip.names.length;
  $('#map-scroll').scrollLeft = previousScroll;
  positionTraveler(activeStop());
}
function positionTraveler(index) {
  const traveler = $('#traveler');
  const node = $('[data-node="' + index + '"]');
  if (!node || !traveler) return 0;
  const offset = node.offsetLeft + node.offsetWidth / 2;
  traveler.style.left = offset + 'px';
  traveler.style.top = '6px';
  traveler.style.transform = 'translateX(-50%)';
  return offset;
}
function showCity(index) {
  const city = cities[trip.names[index]];
  const shade = city.months.includes(trip.month) ? trip.month + ' 月适合安排游览。' :
    '本站推荐月份为 ' + city.months.join('、') + ' 月。';
  $('#dialog-content').innerHTML =
    '<div class="dialog-top"><span class="heading-icon" aria-hidden="true">' + destinationIcon(city) + '</span>' +
    '<div><h2 id="dialog-title">' + city.name + '</h2><p>' + city.province + ' · 第 ' + (index+1) + ' 站</p></div>' +
    '<button class="secondary" type="button" id="close-dialog" autofocus>关闭 ×</button></div>' +
    '<div class="dialog-block"><h3>📍 推荐景点</h3><ul>' + city.spots.map(spot => '<li>' + spot + '</li>').join('') + '</ul></div>' +
    '<div class="dialog-block food"><h3>🍜 推荐美食</h3><ul>' + city.foods.map(food => '<li>' + food + '</li>').join('') + '</ul></div>' +
    '<p class="dialog-note">' + shade + ' 季节性景点请以当天开放安排为准。</p>';
  const dialog = $('#city-dialog');
  if (!dialog.open) dialog.showModal();
}
async function checkIn(index) {
  if (!trip || traveling || index !== trip.checked) return;
  const next = index+1;
  if (next < trip.names.length) {
    traveling = true;
    $('[data-check="' + index + '"]').disabled = true;
    const leg = ride(cities[trip.names[index]],cities[trip.names[next]]);
    $('#map-status').textContent = '已打卡' + trip.names[index] + '，正在前往' + trip.names[next] + '…';
    const traveler = $('#traveler');
    const fromLeft = positionTraveler(index);
    const toNode = $('[data-node="' + next + '"]');
    const toLeft = toNode.offsetLeft + toNode.offsetWidth / 2;
    traveler.classList.add('riding');
    traveler.innerHTML = '<span class="rider-head">' + avatars[avatar] + '</span><span class="rider-vehicle">' + leg.icon + '</span>';
    const scroller = $('#map-scroll');
    const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    trip.checked = next;
    saveTrip();
    scrollToElement('#route-map');
    scroller.scrollTo({left:toLeft-scroller.clientWidth/2,behavior:motion ? 'smooth':'instant'});
    if (motion) {
      const lift = leg.mode === '飞机' ? 21 : 8;
      const animation = traveler.animate([
        { transform:'translateX(-50%) translate(0,0)' },
        { transform:'translateX(-50%) translate(' + (toLeft-fromLeft)*.52 + 'px,-' + lift + 'px)', offset:.52 },
        { transform:'translateX(-50%) translate(' + (toLeft-fromLeft) + 'px,0)' }
      ], { duration:1050, easing:'ease-in-out', fill:'forwards' });
      try { await animation.finished; } catch {}
    }
    traveling = false;
  }
  trip.checked = next;
  saveTrip();
  renderTrip();
  if (document.activeElement === document.body) {
    const nextControl = $('[data-check="' + next + '"]') || $('[data-detail="' + index + '"]');
    nextControl.focus({preventScroll:true});
  }
}

$('#month').innerHTML = Array.from({length:12},(_,i)=>'<option value="' + (i+1) + '">' + (i+1) + ' 月</option>').join('');
$('#days').innerHTML = Array.from({length:30},(_,i)=>'<option value="' + (i+1) + '">' + (i+1) + ' 天</option>').join('');
$('#destination-list').innerHTML = Object.keys(cities).map(name => '<option value="' + name + '"></option>').join('');
$('#origin-list').innerHTML = Object.keys(origins).map(name => '<option value="' + name + '"></option>').join('');
$('#popular-cities').innerHTML = popular.map(name => '<button type="button" class="chip" data-add="' + name + '">' + name + '</button>').join('');
$('#season-list').innerHTML = seasons.map(season =>
  '<button type="button" class="season-item" data-season="' + season.id + '"><span class="season-mark" aria-hidden="true">' + season.icon +
  '</span><span class="season-copy"><strong>' + season.name + ' · ' + season.idea + '</strong><small>' + season.places +
  '</small></span><span class="season-range">' + season.range + '</span></button>').join('');
loadTrip();
refreshForm();
renderTrip();

$('#plan-form').addEventListener('click',event => {
  const button = event.target.closest('button[type="button"]');
  if (!button) return;
  const action = button.dataset;
  formMessage();
  if ('mode' in action) {
    if (form.mode !== 'cities') form.lastCategory = form.mode;
    form.mode = action.mode === 'cities' ? 'cities' : form.lastCategory;
    updateCounts();
  } else if ('category' in action) {
    if (form.mode !== action.category) form.theme = '';
    form.mode = form.lastCategory = action.category;
  } else if ('theme' in action) {
    form.theme = action.theme;
  } else if ('region' in action) {
    form.region = action.region;
  } else if ('winter' in action) {
    form.seasonStyle = action.winter;
  } else if ('origin' in action) {
    $('#origin').value = action.origin;
    $('#origin').focus({preventScroll:true});
  } else if ('add' in action || 'remove' in action) {
    toggleDestination(action.add || action.remove, true);
    if ('remove' in action) $('#destination').focus();
  } else if (button.id === 'add-city') {
    addFromInput();
  }
  updatePreferences();
});
$('#plan-form').addEventListener('change',event => {
  const field = event.target.id;
  if (!['month','days','count'].includes(field)) return;
  form[field] = +event.target.value;
  if (field === 'month') {
    updateSeasons();
    updatePreferences();
  }
  if (field === 'days') updateCounts();
  formMessage();
});
$('#destination').addEventListener('keydown',event => {
  if (event.key !== 'Enter' || event.isComposing) return;
  event.preventDefault();
  addFromInput();
});
$('#plan-form').addEventListener('submit',event => {
  event.preventDefault();
  formMessage();
  const input = $('#origin');
  const origin = resolvePlace(input.value,origins);
  if (!origin) {
    formMessage('这个出发地暂未收录。请选择输入建议中的城市，或填写附近可出发的城市。');
    input.focus();
    return;
  }
  const destination = $('#destination');
  if (form.mode === 'cities' && destination.value.trim()) {
    const city = resolvePlace(destination.value,cities);
    if (!city || (!form.chosen.includes(city) && form.chosen.length >= 6)) {
      toggleDestination(city);
      destination.focus();
      return;
    }
    if (!form.chosen.includes(city)) toggleDestination(city);
    destination.value = '';
  }
  if (form.mode === 'cities' && !form.chosen.length) {
    formMessage('请至少添加一个目的地。');
    $('#destination').focus();
    return;
  }
  if (form.mode === 'cities' && form.chosen.length > form.days) {
    formMessage('旅行天数少于城市数。请增加天数，或移除一些城市。');
    $('#days').focus();
    return;
  }
  input.value = origin;
  displayTrip(planTrip(origin,form));
});
$('#season-list').addEventListener('click',event => {
  const button = event.target.closest('[data-season]');
  if (!button) return;
  const season = seasons.find(item=>item.id === button.dataset.season);
  form.month = season.months.includes(form.month) ? form.month : season.pick;
  refreshForm();
  formMessage();
});
$('#demo').addEventListener('click',() => {
  if (traveling) return;
  Object.assign(form,{mode:'cities',theme:'',region:'',seasonStyle:'',month:4,days:5,count:3,chosen:['苏州','杭州','绍兴']});
  $('#origin').value = '上海';
  $('#destination').value = '';
  refreshForm();
  formMessage();
  displayTrip(planTrip('上海',form));
});
$('#edit-trip').addEventListener('click',()=>scrollToElement('#planner'));
$('.nav nav').addEventListener('click',event => {
  const link = event.target.closest('a');
  if (!link) return;
  $$('nav a').forEach(item => item.classList.toggle('nav-active',item === link));
});
$('#trip').addEventListener('click',event => {
  const button = event.target.closest('button');
  if (!button) return;
  const action = button.dataset;
  if ('avatar' in action) {
    avatar = action.avatar;
    setPressed('[data-avatar]',avatar,'avatar');
    const rider = traveling ? $('#traveler .rider-head') : $('#traveler');
    if (rider) rider.textContent = avatars[avatar];
    saveTrip();
  } else if ('node' in action || 'detail' in action) {
    showCity(+(action.node ?? action.detail));
  } else if ('check' in action) {
    checkIn(+action.check);
  }
});
$('#city-dialog').addEventListener('click',event => {
  if (event.target.id === 'close-dialog' || event.target.id === 'city-dialog') $('#city-dialog').close();
});
window.addEventListener('resize',()=>{ if (trip && !traveling) positionTraveler(activeStop()); });
