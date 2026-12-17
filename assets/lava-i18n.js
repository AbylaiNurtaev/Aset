(function(){
  var LANG_KEY = 'lava_lang';
  var CACHE_KEY = 'lava_i18n_cache_v1';
  var SKIP_SELECTOR = 'script,style,noscript,template,svg,code,pre';
  var cache = readCache();
  var glossary = {
    'Пхукет':'Phuket',
    'Паттайя':'Pattaya',
    'Каталог':'Catalog',
    'Застройщики':'Developers',
    'Управление':'Management',
    'Гид':'Guide',
    'Контакты':'Contacts',
    'Главная':'Home',
    'Избранное':'Favorites',
    'Язык':'Language',
    'Город':'City',
    'Тип':'Type',
    'Бюджет':'Budget',
    'Найти':'Find',
    'Получить консультацию':'Get a consultation',
    'Расширенный поиск':'Advanced search',
    'Новостройки от застройщиков':'New builds from developers',
    'НОВОСТРОЙКИ ОТ ЗАСТРОЙЩИКОВ':'NEW BUILDS FROM DEVELOPERS',
    'Пхукет и Паттайя':'Phuket and Pattaya',
    'Апартаменты':'Apartments',
    'Виллы':'Villas',
    'от $70 000':'from $70,000',
    'от $230 000':'from $230,000',
    'Написать нам':'Message us',
    'Перейти к содержимому':'Skip to content',
    'Пхукет, Таиланд':'Phuket, Thailand',
    'рег. № 0835568020879':'Reg. No. 0835568020879',
    'рег. №':'Reg. No.',
    'Разделы':'Sections',
    'Разделы сайта':'Site sections',
    'Связь':'Contact',
    'Ежедневно':'Daily',
    'Ежедневно 9:00–20:00 (GMT+7)':'Daily 9:00-20:00 (GMT+7)',
    'Отвечаем':'We reply',
    'Отвечаем в течение часа в рабочее время':'We reply within an hour during business hours',
    'в течение часа':'within an hour',
    'в рабочее время':'during business hours',
    'Отправить':'Send',
    'Настройки cookie':'Cookie settings',
    'Согласие на обработку данных':'Consent to data processing',
    'Политика конфиденциальности':'Privacy policy',
    'политикой конфиденциальности':'the privacy policy',
    'политикой обработки персональных данных':'the personal data processing policy',
    'Отправляя форму, вы соглашаетесь с политикой конфиденциальности.':'By submitting the form, you agree to the privacy policy.',
    'Нажимая «Отправить», вы соглашаетесь с':'By clicking "Send", you agree to',
    'Информация на сайте не является публичной офертой. Указаны стартовые цены застройщиков; они меняются по мере строительства.':'Information on the site is not a public offer. Starting developer prices are shown; they change as construction progresses.',
    'ВЫБОР ГОРОДА':'CITY SELECTION',
    'Пхукет или Паттайя':'Phuket or Pattaya',
    'Недвижимость на Пхукете':'Property in Phuket',
    'Недвижимость в Паттайе':'Property in Pattaya',
    'Сравнение Пхукета и Паттайи':'Comparison of Phuket and Pattaya',
    'Показатель':'Metric',
    'Море':'Sea',
    'Что строят':'What is being built',
    'Дожди':'Rainfall',
    'Как добираться':'How to get there',
    'Калькулятор':'Calculator',
    'Политика конфиденциальности':'Privacy policy',
    'Политика cookie':'Cookie policy',
    'Согласие на обработку персональных данных':'Consent to personal data processing',
    'Карта сайта':'Sitemap'
    ,'Подбор':'Selection',
    'ПОДБОР':'SELECTION',
    'Недвижимость':'Property',
    'Вопросы':'Questions',
    'ВОПРОСЫ':'QUESTIONS',
    'Проверка':'Due diligence',
    'Законы':'Laws',
    'Деньги':'Money',
    'Деньги и налоги':'Money and taxes',
    'Налоги':'Taxes',
    'Аренда':'Rentals',
    'Словарь терминов':'Glossary',
    'Застройщик':'Developer',
    'Страница застройщика →':'Developer page ->',
    'Проверим документы по конкретному объекту':'We will check documents for a specific property',
    'Пришлите название комплекса — посмотрим форму собственности, доступность иностранной квоты и что запросить у застройщика до бронирования.':'Send the project name and we will check the ownership form, foreign quota availability, and what to request from the developer before booking.',
    'Материал носит справочный характер и не является юридической консультацией. Состав документов и порядок проверки уточняются по конкретному объекту на дату сделки.':'This material is for reference and is not legal advice. The document set and due diligence process are clarified for each property on the transaction date.',
    'Гостиная и кухня':'Living room and kitchen',
    'Спальня':'Bedroom',
    'Спальни':'Bedrooms',
    'СПАЛЬНИ':'BEDROOMS',
    'Спальня 1, 2':'Bedroom 1, 2',
    'Ванная':'Bathroom',
    'Ванная 1, 2':'Bathroom 1, 2',
    'Балкон':'Balcony',
    'Положение':'Position',
    'на этаже':'on the floor',
    'Скачать чертёж PDF':'Download floor plan PDF',
    'Срок сдачи':'Completion date',
    'СДАЧА':'COMPLETION',
    'Площадь':'Area',
    'ПЛОЩАДЬ':'AREA',
    'Площадь юнита, м²':'Unit area, m²',
    'До моря':'To the sea',
    'ДО МОРЯ':'TO SEA',
    'Сдан':'Completed',
    'Сдано':'Completed',
    'Строится':'Under construction',
    'Котлован':'Excavation',
    'Стадия строительства':'Construction stage',
    'Первый взнос':'Down payment',
    'Первый взнос 20%':'Down payment 20%',
    'Кондо':'Condo',
    'Таунхаус':'Townhouse',
    'Вилла':'Villa',
    'Любой':'Any',
    'Любая':'Any',
    'Любые':'Any',
    'Любой тип':'Any type',
    'Любой район':'Any district',
    'Все':'All',
    'Все города':'All cities',
    'Другие районы':'Other districts',
    'Ещё фильтры':'More filters',
    'Сохранить поиск':'Save search',
    'Сохранить':'Save',
    'Сортировка':'Sorting',
    'Сначала дешевле':'Lowest price first',
    'Сначала дороже':'Highest price first',
    'Сначала новые':'Newest first',
    'Показать':'Show',
    'Показать ещё':'Show more',
    'Узнать наличие':'Check availability',
    'Списком':'List',
    'На карте':'On map',
    'Выделить область':'Select area',
    'Не важно':'Does not matter',
    'Район':'District',
    'Районы':'Districts',
    'Дорога':'Road',
    'Загрузка за год':'Annual occupancy',
    'Средняя длительность брони':'Average booking length',
    'Средняя ставка за ночь':'Average nightly rate',
    'Ставка за ночь':'Nightly rate',
    'Сезонность':'Seasonality',
    'Обновлено 27 августа 2026':'Updated August 27, 2026',
    'Насколько страница помогла разобраться?':'How helpful was this page?',
    'Ответ уходит команде, контакты не запрашиваем.':'The answer goes to the team; we do not ask for contacts.',
    'Спасибо — учтём при следующей правке страницы.':'Thank you, we will consider it in the next page update.',
    'Регистрация':'Registration',
    'Основан':'Founded',
    'Банг Тао':'Bang Tao',
    'Патонг':'Patong',
    'Камала':'Kamala',
    'Сурин':'Surin',
    'Карон':'Karon',
    'Ката':'Kata',
    'Равай':'Rawai',
    'Найянг':'Nai Yang',
    'Най Янг':'Nai Yang',
    'Май Кхао':'Mai Khao',
    'Лаян':'Layan',
    'Джомтьен':'Jomtien',
    'Пратамнак':'Pratamnak',
    'Вонгамат':'Wongamat',
    'Наклуа':'Naklua',
    'Банг Сарай':'Bang Saray',
    'На-Джомтьен':'Na Jomtien',
    'Центральная Паттайя':'Central Pattaya',
    'Северная Паттайя':'North Pattaya',
    'Восточная Паттайя':'East Pattaya',
    'Вонгамат, Паттайя':'Wongamat, Pattaya',
    'Джомтьен, Паттайя':'Jomtien, Pattaya',
    'Наклуа, Паттайя':'Naklua, Pattaya',
    'Пхукет · Пхукет':'Phuket · Phuket',
    'Чонбури':'Chonburi',
    'Фото · фасад или бассейн':'Photo · facade or pool',
    'ФОТО · ПХУКЕТ':'PHOTO · PHUKET',
    'ФОТО · ПАТТАЙЯ':'PHOTO · PATTAYA',
    'вертикальный кадр':'vertical shot',
    'Имя':'Name',
    'Имя Фамилия':'First Last name',
    'менеджер Lava Property':'Lava Property manager',
    'Телефон или Telegram':'Phone or Telegram',
    'Что платится один раз, а что каждый год':'What is paid once and what is paid every year',
    'Как перевести средства и получить форму FET':'How to transfer funds and get an FET form',
    'Какие документы смотреть у застройщика до депозита':'Which developer documents to check before the deposit',
    '6 мин':'6 min',
    '8 мин':'8 min',
    '5 минут':'5 minutes',
    '6 минут':'6 minutes',
    '9 минут':'9 minutes',
    'до 500 м':'up to 500 m',
    'до 1 км':'up to 1 km',
    'до 3 км':'up to 3 km',
    'Без площади участка':'No land plot area',
    'Студия':'Studio',
    'Апартаменты от $104 000':'Apartments from $104,000',
    'Апартаменты от $112 000':'Apartments from $112,000',
    'Апартаменты от $71 000':'Apartments from $71,000',
    'Апартаменты от $88 000':'Apartments from $88,000',
    'Апартаменты от $95 000':'Apartments from $95,000'
  };

  function readCache(){
    try{ return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}') || {} }
    catch(e){ return {} }
  }

  function writeCache(){
    try{ localStorage.setItem(CACHE_KEY, JSON.stringify(cache)) }catch(e){}
  }

  function desiredLang(){
    try{ return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ru' }
    catch(e){ return 'ru' }
  }

  function saveOriginal(node, prop){
    var attr = prop === 'text' ? 'data-ru-text' : 'data-ru-' + prop;
    if(!node.getAttribute(attr)) node.setAttribute(attr, prop === 'text' ? node.nodeValue : node.getAttribute(prop));
    return attr;
  }

  function shouldTranslateText(node){
    if(!node.nodeValue || !/[А-Яа-яЁё]/.test(node.nodeValue)) return false;
    if(!node.parentElement || node.parentElement.closest(SKIP_SELECTOR)) return false;
    return node.nodeValue.trim().length > 0;
  }

  function collectTextNodes(root){
    var nodes = [];
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
      acceptNode:function(node){
        return shouldTranslateText(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while(walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function collectAllTextNodes(root){
    var nodes = [];
    var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function textKey(text){
    return text.replace(/\s+/g,' ').trim();
  }

  function restoreRu(){
    document.documentElement.lang = 'ru';
    collectAllTextNodes(document.body).forEach(function(node){
      if(node.__lavaRuText) node.nodeValue = node.__lavaRuText;
    });
    document.querySelectorAll('[data-ru-placeholder]').forEach(function(el){ el.setAttribute('placeholder', el.getAttribute('data-ru-placeholder')) });
    document.querySelectorAll('[data-ru-title]').forEach(function(el){ el.setAttribute('title', el.getAttribute('data-ru-title')) });
    document.querySelectorAll('[data-ru-aria-label]').forEach(function(el){ el.setAttribute('aria-label', el.getAttribute('data-ru-aria-label')) });
    document.querySelectorAll('[data-ru-value]').forEach(function(el){ el.setAttribute('value', el.getAttribute('data-ru-value')) });
    paintLang('ru');
  }

  function normalizeHeader(){
    var navHtml = [
      '<a href="/ru/thailand/phuket/" style="color:inherit">Пхукет <span style="opacity:.6">▾</span></a>',
      '<a href="/ru/thailand/pattaya/" style="color:inherit">Паттайя <span style="opacity:.6">▾</span></a>',
      '<a href="/ru/catalog/" style="color:inherit">Каталог</a>',
      '<a href="/ru/thailand/developers/" style="color:inherit">Застройщики</a>',
      '<a href="/ru/management/" style="color:inherit">Управление</a>',
      '<a href="/ru/guide/" style="color:inherit">Гид</a>',
      '<a href="/ru/contacts/" style="color:inherit">Контакты</a>'
    ].join('');
    document.querySelectorAll('header .nav, header nav.nav, header nav[aria-label]').forEach(function(nav){
      nav.innerHTML = navHtml;
      nav.style.display = 'flex';
      nav.style.gap = '18px';
      nav.style.fontSize = '12px';
      nav.style.alignItems = 'center';
    });
    document.querySelectorAll('.logo').forEach(function(logo){
      logo.href = '/ru/';
      logo.innerHTML = 'LAVA <span>PROPERTY.</span>';
    });
    document.querySelectorAll('.lp-fav,.fav-link').forEach(function(fav){
      fav.href = '/ru/izbrannoe/';
      fav.setAttribute('aria-label','Избранное');
      fav.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7-4.6-7-9.4A4 4 0 0 1 12 8a4 4 0 0 1 7 2.6C19 15.4 12 20 12 20Z"/></svg><span class="lp-fav__n fav-count" id="favCount">0</span>';
    });
    document.querySelectorAll('.cur,.cur-sw').forEach(function(cur){
      cur.innerHTML = '<span>$</span>';
      cur.setAttribute('aria-label', 'Валюта');
    });
    document.querySelectorAll('.lp-lang').forEach(function(el){ renderLangSwitch(el) });
  }

  function renderLangSwitch(el){
    el.innerHTML = '<button type="button" data-lava-lang="ru">RU</button><span class="lp-lang__sep" aria-hidden="true">/</span><button type="button" data-lava-lang="en">EN</button>';
    el.removeAttribute('title');
    el.style.display = 'inline-flex';
    el.style.alignItems = 'center';
    el.style.gap = '5px';
    el.querySelectorAll('button').forEach(function(btn){
      btn.style.border = '0';
      btn.style.background = 'transparent';
      btn.style.color = 'inherit';
      btn.style.font = 'inherit';
      btn.style.padding = '0';
      btn.style.cursor = 'pointer';
    });
  }

  function paintLang(lang){
    document.querySelectorAll('.lp-lang').forEach(function(el){
      if(!el.querySelector('[data-lava-lang]')) renderLangSwitch(el);
      el.querySelectorAll('[data-lava-lang]').forEach(function(btn){
        var active = btn.getAttribute('data-lava-lang') === lang;
        btn.style.opacity = active ? '1' : '.45';
        btn.setAttribute('aria-current', active ? 'true' : 'false');
      });
    });
  }

  function translateKnown(text){
    var key = textKey(text);
    if(glossary[key]) return text.replace(key, glossary[key]);
    var out = text;
    Object.keys(glossary).sort(function(a,b){ return b.length - a.length }).forEach(function(ru){
      if(ru.length < 3) return;
      out = out.split(ru).join(glossary[ru]);
    });
    out = out
      .replace(/от\s+\$/g, 'from $')
      .replace(/за м²/g, 'per m²')
      .replace(/≈\s*([0-9\s\u00a0]+)\s*₽/g, '≈ $1 RUB')
      .replace(/Студия/g, 'Studio')
      .replace(/СДАЧА/g, 'COMPLETION')
      .replace(/ПЛОЩАДЬ/g, 'AREA')
      .replace(/ДО МОРЯ/g, 'TO SEA')
      .replace(/IV кв\./g, 'Q4')
      .replace(/III кв\./g, 'Q3')
      .replace(/II кв\./g, 'Q2')
      .replace(/I кв\./g, 'Q1')
      .replace(/(\d+)\s*кв\.\s*(\d{4})/g, 'Q$1 $2')
      .replace(/м²/g, 'm²')
      .replace(/м\b/g, 'm');
    if(out !== text && !/[А-Яа-яЁё]/.test(out)) return out;
    if(cache[key]) return text.replace(key, cache[key]);
    return null;
  }

  function translateRemote(text){
    var key = textKey(text);
    if(!key) return Promise.resolve(text);
    if(glossary[key]) return Promise.resolve(text.replace(key, glossary[key]));
    if(cache[key]) return Promise.resolve(text.replace(key, cache[key]));
    var url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(key) + '&langpair=ru%7Cen';
    return fetch(url).then(function(r){ return r.ok ? r.json() : null }).then(function(data){
      var translated = data && data.responseData && data.responseData.translatedText;
      if(translated && translated !== key){
        cache[key] = translated;
        writeCache();
        return text.replace(key, translated);
      }
      return text;
    }).catch(function(){ return text });
  }

  function translateAttrs(el, lang){
    ['placeholder','title','aria-label','value'].forEach(function(attr){
      var value = el.getAttribute(attr);
      if(lang === 'ru'){
        var original = el.getAttribute('data-ru-' + attr);
        if(original) el.setAttribute(attr, original);
        return;
      }
      if(!value || !/[А-Яа-яЁё]/.test(value)) return;
      if(!el.getAttribute('data-ru-' + attr)) el.setAttribute('data-ru-' + attr, value);
      var known = translateKnown(value);
      if(known) el.setAttribute(attr, known);
      else translateRemote(value).then(function(out){ el.setAttribute(attr, out) });
    });
  }

  function applyEn(){
    document.documentElement.lang = 'en';
    var nodes = collectTextNodes(document.body);
    nodes.forEach(function(node){
      var parent = node.parentElement;
      if(!parent) return;
      if(!node.__lavaRuText) node.__lavaRuText = node.nodeValue;
      var known = translateKnown(node.nodeValue);
      if(known) node.nodeValue = known;
      else translateRemote(node.nodeValue).then(function(out){ node.nodeValue = out });
    });
    document.querySelectorAll('[placeholder],[title],[aria-label],input[value],button[value]').forEach(function(el){ translateAttrs(el, 'en') });
    paintLang('en');
  }

  function setLang(lang){
    try{ localStorage.setItem(LANG_KEY, lang) }catch(e){}
    if(lang === 'en') applyEn();
    else restoreRu();
  }

  document.addEventListener('click', function(e){
    var btn = e.target.closest('[data-lava-lang]');
    if(!btn) return;
    e.preventDefault();
    setLang(btn.getAttribute('data-lava-lang'));
  });

  document.addEventListener('DOMContentLoaded', function(){
    normalizeHeader();
    setLang(desiredLang());
  });
})();
