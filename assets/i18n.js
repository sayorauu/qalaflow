/* QalaFlow — RU/KK/EN. The site is written in Russian; in Kazakh or English mode every Russian text node and
   attribute is looked up here: exact phrases first, then patterns for text with numbers, times and stop names. */
(function(){
  'use strict';
  var EN = {
    // chrome
    'Главная':'Home', 'Карта давки':'Crowd map', 'Без давки':'Avoid crowds', 'Для города':'For the city', 'QR-таблички':'QR signs',
    'подключение…':'connecting…', 'онлайн':'online', 'нет связи с сервером':'server offline', 'Разделы сайта':'Site sections',
    'QalaFlow — на главную':'QalaFlow — home', 'Астана':'Astana', 'данные об остановках ©':'stop data ©', 'участники OpenStreetMap':'OpenStreetMap contributors',
    'Отметки о давке оставляют пассажиры':'Crowding reports come from passengers', 'Тёмная тема':'Dark theme', 'Светлая тема':'Light theme',
    'Сменить язык':'Change language', 'Меню':'Menu',
    // titles
    'QalaFlow — давка на остановках Астаны':'QalaFlow — crowding at Astana bus stops', 'Карта давки — QalaFlow':'Crowd map — QalaFlow',
    'Остановка без давки — QalaFlow':'Avoid crowds — QalaFlow', 'Для города — QalaFlow':'For the city — QalaFlow', 'QR-таблички — QalaFlow':'QR signs — QalaFlow',
    // levels & counts
    'Давка':'Crowded', 'Тесно':'Busy', 'Есть места':'Seats available', 'Нет отметок':'No reports', 'отметок нет':'no reports',
    'Остановка без названия':'Unnamed stop', 'только что':'just now', 'давка':'crowded', 'бывает тесно':'can be busy', 'спокойно':'calm', 'есть места':'seats available',
    'обычно давка':'usually crowded', 'обычно есть места':'usually seats available', 'обычно спокойно':'usually calm', 'автобусы ходят реже, данных нет':'fewer buses run now, no data',
    'выходные':'weekends', 'будни':'weekdays', 'не влезли':'couldn’t board', 'ждут':'waiting', 'Остановка не найдена':'Stop not found',
    'Геолокация недоступна в этом браузере':'Geolocation is not available in this browser',
    'Не удалось определить местоположение. Разрешите доступ к геолокации или найдите остановку по названию.':'Could not get your location. Allow location access or search for the stop by name.',
    'Не получилось отправить':'Could not send', 'Ошибка сервера':'Server error', 'Нет связи с сервером.':'No connection to the server.',
    // home
    'ясно':'clear', 'облачно':'cloudy', 'туман':'fog', 'морось':'drizzle', 'дождь':'rain', 'снег':'snow', 'гроза':'thunderstorm', 'ощущается как':'feels like', 'ветер':'wind', 'км/ч':'km/h', 'Сильный мороз: на остановках никто не пропускает автобус, поэтому давка сильнее обычного. Если можно, выходите раньше.':'Hard frost: nobody lets a bus go by, so crowding is worse than usual. Leave earlier if you can.', 'Снег и ветер: автобусы задерживаются, интервалы длиннее, на остановках собирается больше людей.':'Snow and wind: buses run late, gaps are longer and more people gather at stops.', 'Мороз: люди садятся в первый же автобус, в час пик теснее обычного.':'Frost: people take the first bus that comes, so rush hour is busier than usual.', 'Дождь: больше людей едут на автобусе, в час пик теснее.':'Rain: more people take the bus, rush hour is busier.', 'Учитывайте погоду в резерве: в мороз и снег пассажиры не пропускают автобусы, отказов в посадке больше.':'Plan reserve buses for the weather: in frost and snow passengers don’t let buses go by, so more people are refused boarding.', 'Поделиться':'Share', '♿ Не смог сесть: коляска, костыли':'♿ Couldn’t board: wheelchair, crutches', 'Отправить':'Send', 'Скачать картинку':'Download image', 'Закрыть':'Close', 'человек сегодня не влезли в автобус на остановке':'people couldn’t get on a bus today at the stop', 'Сегодня здесь пока никто не жаловался':'No complaints here today so far', 'Чаще всего не влезали в:':'Most often couldn’t get on:', 'ждали автобус больше 25 минут':'waited over 25 minutes for a bus', 'Не влезли в автобус? Отметьте это:':'Couldn’t get on the bus? Report it:', 'ПРИМЕР ДАННЫХ':'SAMPLE DATA', 'человек сегодня не влезли в автобус':'people couldn’t get on a bus today', 'сегодня отметок о давке нет':'no crowding reports today', 'маломобильных не смогли сесть: коляска, костыли':'people with limited mobility couldn’t board: wheelchair, crutches', 'Установить приложение':'Install the app', 'На iPhone: «Поделиться» → «На экран «Домой»», и QalaFlow откроется как приложение.':'On iPhone: Share → Add to Home Screen, and QalaFlow opens like an app.',
    'ответ сайта':'the site’s answer', 'ответ сайта: отметок нет':'the site’s answer: no reports', 'Пример данных':'Sample data', 'Часть отметок придумана для показа':'Some reports are made up for the demo', 'Выключить':'Turn off', 'Показать пример данных':'Show sample data', 'Выключить пример':'Turn off sample',
    'обновлено':'updated', 'отметок за час':'reports in the hour', 'остановок с давкой':'crowded stops',
    'Пока спокойно, свежих отметок о давке нет.':'All calm, no fresh crowding reports.', 'Открыть карту давки →':'Open the crowd map →',
    'остановок из OpenStreetMap':'stops from OpenStreetMap', 'Без регистрации':'No sign-up', 'Работает без интернета':'Works without internet',
    'Не влезли в автобус — отметьте это. QalaFlow показывает давку на остановках Астаны, помогает найти остановку без толпы и подсказывает городу, где не хватает автобусов.':'Couldn’t get on the bus? Report it. QalaFlow shows crowding at Astana bus stops, helps you find a stop without a crowd and tells the city where buses are missing.',
    'Городской автобус №25 отъезжает от остановки в Астане зимой, у павильона ждут люди':'City bus No. 25 leaving a stop in Astana in winter, people waiting at the shelter',
    'Астана · общественный транспорт':'Astana · public transport', 'Не влезли в автобус? Отметьте это за':'Couldn’t get on the bus? Report it in', 'два клика':'two taps',
    'QalaFlow собирает отметки пассажиров в живую карту давки. Пассажир находит остановку без толпы, а город видит, где не хватает автобусов.':'QalaFlow turns passenger reports into a live crowd map. Passengers find a stop without a crowd, and the city sees where buses are missing.',
    'Отметить давку':'Report crowding', 'Найти остановку без давки':'Find a stop without crowds', 'Фото: Ilya Varlamov,':'Photo: Ilya Varlamov,', 'Фото: Matti Blume,':'Photo: Matti Blume,',
    'Мои остановки':'My stops', 'Как сейчас на ваших остановках':'How your stops look right now',
    'Сохраните остановки у дома и работы. Здесь будет видно, есть ли там давка сейчас и когда она обычно бывает.':'Save the stops near home and work. You’ll see here whether they are crowded now and when they usually are.',
    'Выбрать на карте':'Pick on the map', 'Сейчас в Астане':'Right now in Astana', 'Что отмечают пассажиры':'What passengers report', 'Открыть карту давки':'Open the crowd map',
    'отметок за последний час':'reports in the last hour', 'человек не влезли в автобус за час':'people couldn’t board in the last hour', 'остановок с давкой за 30 минут':'crowded stops in the last 30 minutes',
    'остановок Астаны на карте':'Astana stops on the map', 'Где давка за последние 30 минут':'Where it’s crowded in the last 30 minutes', 'Пока никто не отметил давку.':'Nobody has reported crowding yet.',
    'Стоите на остановке и не можете сесть? Отметьте это: так город узнает о проблеме.':'Standing at a stop and can’t get on? Report it so the city learns about the problem.',
    'Отметить свою остановку':'Report your stop', 'Карта остановок с отметками о давке':'Map of stops with crowding reports', 'Разделы':'Sections', 'Для пассажиров и города':'For passengers and the city',
    'Пассажиру':'For passengers', 'Отметьте, что не влезли, ждёте больше 25 минут или сели свободно. Там же прогноз давки по часам.':'Report that you couldn’t board, have waited over 25 minutes or got a seat. The hourly crowd forecast is there too.',
    'Открыть карту →':'Open the map →', 'Остановка без давки':'Stop without crowds', 'Укажите, откуда и куда едете. Подскажем, на какой соседней остановке сейчас свободнее.':'Tell us where you are going from and to. We’ll show which nearby stop is less crowded now.',
    'Подобрать →':'Find one →', 'Акимату и активистам':'For the akimat and activists', 'Таблички для остановок: пассажир сканирует QR и сразу отмечает давку именно здесь, без поиска.':'Signs for bus stops: a passenger scans the QR code and reports crowding at that exact stop, no searching.',
    'Сделать таблички →':'Make signs →', 'Акимату и автопаркам':'For the akimat and bus fleets', 'Дашборд для города':'City dashboard',
    'Отказы в посадке по маршрутам и остановкам и подсказка, с какого маршрута перебросить автобусы.':'Boarding refusals by route and stop, plus which route to move buses from.', 'Открыть дашборд →':'Open the dashboard →',
    'Отзывы':'Reviews', 'Что говорят пассажиры':'What passengers say',
    'Сервис только запускается. Карточки с пометкой «Пример» показывают, какие отзывы мы ожидаем. Настоящие отзывы появляются здесь сразу после отправки и стоят первыми.':'The service is just launching. Cards marked “Example” show the kind of reviews we expect. Real reviews appear here right after they are sent and are shown first.',
    'Пример':'Example',
    'Утром у ЭКСПО три автобуса подряд прошли битком. Открыла карту, а в 5 минутах пешком соседняя остановка зелёная. Доехала на 20 минут раньше.':'In the morning at EXPO three buses in a row went by packed. I opened the map, and a stop 5 minutes’ walk away was green. I got there 20 minutes earlier.',
    'Айгерим':'Aigerim', 'студентка':'student', 'Прогноз показал, что у меня давка с 08:00 до 08:40. Теперь выхожу в 07:45 и сажусь спокойно, без толкучки.':'The forecast showed my stop is crowded from 08:00 to 08:40. Now I leave at 07:45 and get on calmly, no pushing.',
    'Ерлан':'Yerlan', 'инженер, Есильский район':'engineer, Yesil district', 'Каждое утро отмечаю «не влез в №12». Приятно, что это не жалоба в пустоту: видно, сколько нас таких на одной остановке.':'Every morning I report “couldn’t get on No. 12”. It’s good that it isn’t shouting into the void: you can see how many of us there are at one stop.',
    'Дана':'Dana', 'офис-менеджер':'office manager', 'Повесили QR-табличку на остановке у нашего ЖК. Соседи отмечают давку прямо с остановки, ничего не ищут.':'We put a QR sign at the stop by our housing complex. Neighbours report crowding right from the stop without searching.',
    'Марат':'Marat', 'председатель ОСИ':'head of the residents’ association', 'Впервые видим отказы в посадке по часам. По валидаторам маршрут выглядел нормальным, а люди просто не могли зайти.':'For the first time we see boarding refusals by hour. By the validators the route looked fine, but people simply couldn’t get on.',
    'Диспетчер автопарка':'Bus fleet dispatcher', 'для города':'for the city', 'Сохранила остановки у дома и у школы. Главная сразу показывает, где сейчас тесно, а где можно ехать.':'I saved the stops near home and school. The home page shows right away where it’s busy and where I can go.',
    'Сауле':'Saule', 'учитель':'teacher', 'А':'A', 'Е':'Y', 'Д':'D', 'М':'M', 'С':'S',
    'Ваш отзыв':'Your review', 'Помог ли QalaFlow? Что улучшить?':'Did QalaFlow help? What should we improve?', 'Имя (необязательно)':'Name (optional)', 'Например, Айгерим':'For example, Aigerim',
    'Отправить отзыв':'Send review', 'пассажир':'passenger', 'Отзывы оставляют пользователи QalaFlow.':'Reviews are written by QalaFlow users.', 'Спасибо! Отзыв опубликован.':'Thank you! Your review is published.',
    'Бело-зелёный городской автобус едет по улице в Есильском районе Астаны мимо торгового центра':'A white and green city bus driving past a shopping centre in the Yesil district of Astana',
    'Зачем это городу':'Why the city needs it', 'Валидатор видит только тех, кто зашёл в автобус':'A validator only sees people who got on the bus',
    'Автопарки считают пассажиров по оплатам. Человек, который не смог зайти в переполненный салон, ничего не оплатил, и в статистике его нет. QalaFlow делает этот потерянный спрос видимым.':'Bus fleets count passengers by payments. Someone who couldn’t get into a packed bus paid nothing, so they are not in the statistics. QalaFlow makes this lost demand visible.',
    'Пассажир отмечает проблему':'A passenger reports the problem', 'Выбирает остановку и номер автобуса, в который не влез.':'They pick the stop and the bus they couldn’t get on.',
    'Отметки складываются в карту и прогноз':'Reports add up to a map and a forecast', 'Остальные видят давку и знают, в какое время её лучше избежать.':'Others see the crowding and know what time to avoid.',
    'Диспетчер получает рекомендацию':'The dispatcher gets a recommendation', 'С какого маршрута, где есть свободные места, перебросить автобусы на перегруженный.':'Which route with free seats to move buses from to the overloaded one.',
    'Отметить':'Report',
    // map
    'Нет моей остановки? Добавить на карту':'My stop is missing? Add it to the map', 'Нет моей остановки — добавить на карту':'My stop is missing — add it to the map', 'Новая остановка':'New stop', 'Где стоит остановка?':'Where is the stop?', 'Нажмите на карте точно на место остановки. Точку можно перетащить.':'Tap the map exactly where the stop is. You can drag the point.', 'Поставить там, где я сейчас':'Put it where I am now', 'Название остановки':'Stop name', 'Например, ТРЦ Хан Шатыр':'For example, Khan Shatyr mall', 'Как на табличке остановки. Если таблички нет — по ближайшему зданию или улице.':'As on the stop sign. If there is no sign, name it after the nearest building or street.', 'Добавить остановку':'Add stop', 'Отмена':'Cancel', 'Точка стоит. Если нужно, перетащите её точнее, затем напишите название.':'The point is set. Drag it to be more precise if needed, then type the name.', 'Сначала нажмите на карте, где стоит остановка.':'First tap the map where the stop is.', 'Напишите название остановки, хотя бы 3 буквы.':'Type the stop name, at least 3 letters.', 'На этом месте уже есть остановка, выбрали её. Можно отметить давку.':'There is already a stop at this spot, so we picked it. You can report crowding.', 'Остановка добавлена, её видят все. Теперь можно отметить давку.':'Stop added, everyone can see it. Now you can report crowding.', 'Нет связи с сервером. Остановку можно добавить только с интернетом.':'No connection to the server. A stop can only be added online.', 'добавлена пассажиром':'added by a passenger', 'Поставьте точку на карте':'Put a point on the map', 'Точка за пределами Астаны':'The point is outside Astana', 'Напишите название остановки, хотя бы 3 буквы':'Type the stop name, at least 3 letters', 'Сейчас нельзя добавить новую остановку':'A new stop can’t be added right now', 'Вы уже добавили остановку минуту назад':'You already added a stop a minute ago',
    'Серые точки — 1185 реальных остановок Астаны. Цветные — отметки пассажиров за последние 30 минут: красные и жёлтые — давка, зелёные — есть места.':'Grey dots are 1185 real Astana bus stops. Coloured ones are passenger reports from the last 30 minutes: red and yellow mean crowding, green means seats available.',
    'Найти остановку по названию':'Find a stop by name', 'Найти остановку':'Find a stop', 'Найти остановку рядом со мной':'Find a stop near me',
    'Сервер отметок недоступен: отметки сохраняются только на этом устройстве.':'The reports server is unavailable: reports are saved on this device only.',
    'Давка за последние 30 минут':'Crowding in the last 30 minutes', 'Пока никто не отметил давку. Выберите свою остановку на карте и отметьте, если не смогли сесть.':'Nobody has reported crowding yet. Pick your stop on the map and report it if you couldn’t get on.',
    'Остановка':'Stop', 'В мои остановки':'Save to my stops', 'В моих остановках':'In my stops', 'Отметить сейчас':'Report now', 'Автобус №':'Bus No.',
    'Не влез в автобус':'Couldn’t get on', 'Жду больше 25 мин':'Waiting over 25 min', 'Сел, есть места':'Got on, seats free', 'Прогноз на сегодня':'Today’s forecast',
    'Соседние остановки, до 7 минут пешком':'Nearby stops, up to 7 minutes’ walk', 'Других остановок поблизости нет.':'No other stops nearby.', 'Подобрать остановку без давки':'Find a stop without crowds',
    'Карта остановок Астаны':'Map of Astana bus stops', 'За 30 минут здесь никто не отмечал проблем':'Nobody reported problems here in the last 30 minutes',
    'Загружаю историю отметок…':'Loading report history…', 'Укажите номер автобуса, в котором были места.':'Enter the number of the bus that had free seats.',
    'Укажите номер автобуса, в который не смогли сесть.':'Enter the number of the bus you couldn’t get on.', 'Номер маршрута: до трёх цифр, например 12 или 21А.':'Route number: up to three digits, e.g. 12 or 21A.',
    'Определяю…':'Locating…', 'Вы здесь':'You are here', 'Вы на этой остановке. Укажите номер автобуса и нажмите нужную кнопку.':'You are at this stop. Enter the bus number and press a button.',
    // route
    'Городской автобус Yutong маршрута №35 на остановке в Астане, рядом идут пешеходы':'Yutong city bus on route No. 35 at a stop in Astana, pedestrians walking by',
    'Маршрут без давки':'Trip without crowds', 'На какой остановке сейчас свободнее':'Which stop is less crowded right now',
    'Укажите, откуда и куда едете. Мы сравним вашу остановку с соседними в пределах 7 минут пешком по свежим отметкам пассажиров и откроем маршрут в Яндекс Картах от лучшей из них.':'Tell us where you are going from and to. We compare your stop with neighbours within a 7-minute walk using fresh passenger reports and open a route in Yandex Maps from the best one.',
    'Откуда — ваша остановка':'From — your stop', 'Например, Назарбаев Университет':'For example, Nazarbayev University', 'Я здесь':'I’m here', 'Куда':'To', 'Остановка назначения':'Destination stop',
    'Точку назначения можно поставить и кликом по карте.':'You can also set the destination by clicking the map.', 'ИИ-помощник':'AI assistant',
    'Учитывает все отметки и отзывы пассажиров, историю давки в это время и загрузку маршрутов по городу.':'Uses all passenger reports and reviews, crowding history for this time and route load across the city.',
    'Спросить ИИ':'Ask AI', 'Спросить ещё раз':'Ask again', 'Остановки рядом с вами':'Stops near you', 'Отметки за последние 30 минут. Нажмите, чтобы выбрать другую.':'Reports from the last 30 minutes. Tap to pick another one.',
    'Маршрут на транспорте в Яндекс Картах':'Public transport route in Yandex Maps',
    'QalaFlow знает, где давка. Расписание и пересадки строит Яндекс Карты: ссылка откроется в новой вкладке.':'QalaFlow knows where it’s crowded. Yandex Maps builds the timetable and transfers; the link opens in a new tab.',
    'Как считаем':'How we calculate',
    'Для каждой остановки в радиусе 520 м смотрим отметки «не влез» и «жду больше 25 минут» за последние 30 минут. Предлагаем ту, где давки меньше и которая не уводит вас в обратную сторону.':'For every stop within 520 m we look at “couldn’t get on” and “waiting over 25 minutes” reports from the last 30 minutes. We suggest the one with less crowding that doesn’t take you the wrong way.',
    'Карта: ваша остановка, соседние остановки и точка назначения':'Map: your stop, nearby stops and the destination', 'Рекомендация':'Recommendation', 'Садитесь на своей остановке':'Board at your own stop',
    'Давка на всех соседних остановках.':'All nearby stops are crowded.', 'Посмотрите прогноз на':'Check the forecast on the', 'карте давки':'crowd map',
    ': возможно, через 20–30 минут станет свободнее.':': it may get less crowded in 20–30 minutes.', 'ваша':'yours', 'вы здесь':'you are here', 'Вы':'You', 'точка на карте':'point on the map', 'Точка на карте':'Point on the map',
    'Анализирую отметки и отзывы…':'Analysing reports and reviews…', 'Лучше:':'Better:', 'Избегать:':'Avoid:', 'Уверенность':'Confidence', 'низкая':'low', 'средняя':'medium', 'высокая':'high',
    'учтено отметок за 30 минут':'reports from the last 30 minutes used',
    'Пока ИИ не подключён, рекомендация выше считается по правилам: меньше жалоб за 30 минут, ближе пешком.':'Until the AI is connected, the recommendation above follows simple rules: fewer complaints in 30 minutes, shorter walk.',
    'Сначала выберите свою остановку.':'Pick your stop first.', 'Рядом с вами нет остановок Астаны из нашей базы.':'There are no Astana stops from our database near you.',
    'Там':'There', 'На вашей остановке':'At your stop',
    // city
    'Для акимата и автопарков':'For the akimat and bus fleets', 'Дашборд невидимого спроса':'Hidden demand dashboard',
    'Где пассажиры не могут сесть, а где автобусы едут со свободными местами. Всё посчитано из отметок пассажиров и обновляется каждые 30 секунд.':'Where passengers can’t get on, and where buses run with free seats. Everything is calculated from passenger reports and refreshes every 30 seconds.',
    'Сводка за период':'Summary for the period', 'Период':'Period', 'Последний час':'Last hour', '3 часа':'3 hours', '24 часа':'24 hours', '7 дней':'7 days', 'Скачать CSV':'Download CSV',
    'отказов в посадке — потерянные поездки':'boarding refusals — lost trips', 'ожиданий дольше 25 минут':'waits over 25 minutes', 'раз сели свободно':'times got a free seat',
    'перегруженных маршрутов':'overloaded routes', 'остановок с жалобами':'stops with complaints', 'Что сделать диспетчеру':'What the dispatcher should do',
    'За выбранный период перегруженных маршрутов нет.':'No overloaded routes in the selected period.',
    'Маршрут перегружен, если на нём от 5 отказов или ожиданий за период. Резерв — маршрут, где пассажиры отмечали свободные места и не было отказов. С резерва предлагаем перебросить 1 автобус, при 20 и более отказах — 2.':'A route is overloaded at 5 or more refusals or long waits in the period. A reserve route is one where passengers reported free seats and no refusals. We suggest moving 1 bus from the reserve, or 2 at 20+ refusals.',
    'Загрузка маршрутов':'Route load', 'Маршрут':'Route', 'Не влезли':'Couldn’t board', 'Ждут':'Waiting', 'Сели свободно':'Got a seat', 'Состояние':'Status',
    'За выбранный период нет отметок с номером маршрута.':'No reports with a route number in the selected period.', 'Остановки с жалобами':'Stops with complaints', 'Жалоб за период нет.':'No complaints in this period.',
    'Отметки по часам, последние 24 часа':'Reports by hour, last 24 hours', 'Число отметок по часам за последние 24 часа':'Number of reports per hour over the last 24 hours',
    'Карта остановок с жалобами за период':'Map of stops with complaints in the period', 'не указан':'not given', 'Перегружен':'Overloaded', 'Есть резерв':'Has spare capacity', 'Норма':'Normal',
    'Отметок за сутки пока нет':'No reports in the last 24 hours', 'Выпустить резервный автобус на':'Add a reserve bus to',
    'не влез':'couldn’t get on', 'ждёт >25 мин':'waiting >25 min', 'сел, есть места':'got on, seats free',
    'время':'time', 'остановка':'stop', 'широта':'latitude', 'долгота':'longitude', 'тип':'type', 'маршрут':'route',
    // qr
    'Для акимата, автопарков и активистов':'For the akimat, bus fleets and activists', 'QR-таблички для остановок':'QR signs for bus stops',
    'Повесьте табличку на остановке. Пассажир сканирует QR телефоном и сразу попадает на эту остановку: остаётся выбрать номер автобуса и нажать кнопку.':'Put a sign at the stop. A passenger scans the QR code with their phone and lands on that stop: they only need to pick the bus number and press a button.',
    'Добавить остановку':'Add a stop', 'Название остановки':'Stop name', 'Добавить остановки с жалобами за 7 дней':'Add stops with complaints from the last 7 days', 'Адрес сайта в QR-коде':'Website address in the QR code',
    'Сейчас сайт открыт на вашем компьютере, и QR будут работать только на нём. Когда сайт будет опубликован, впишите сюда его адрес.':'The site is running on your computer now, so the QR codes only work there. Once the site is published, enter its address here.',
    'Распечатать':'Print', 'Очистить':'Clear', 'На лист A4 помещаются две таблички.':'Two signs fit on an A4 sheet.',
    'Найдите остановку в форме или добавьте сразу все остановки, где пассажиры жаловались за последнюю неделю.':'Find a stop with the form or add every stop with passenger complaints from the last week at once.',
    'Убрать табличку':'Remove sign', 'Не влезли в автобус?':'Couldn’t get on the bus?', 'Ждёте больше 25 минут? Отметьте это: город увидит, где не хватает автобусов.':'Waited over 25 minutes? Report it: the city will see where buses are missing.',
    'Наведите камеру':'Point your camera', 'Номер автобуса':'Bus number', 'Нажмите кнопку':'Press the button', 'без регистрации':'no sign-up',
    'Сначала добавьте хотя бы одну остановку.':'Add at least one stop first.', 'За неделю жалоб пока не было. Добавьте остановки вручную.':'No complaints this week yet. Add stops manually.', 'Добавлено остановок':'Stops added',
    // ai page
    'ИИ-помощник — QalaFlow':'AI assistant — QalaFlow', 'Нейросеть на ваших данных':'A neural network on your data',
    'ИИ-помощник подскажет, где сесть без давки':'The AI assistant tells you where to board without crowds',
    'Он сравнивает вашу остановку с соседними по отметкам пассажиров, истории давки в это время, загрузке маршрутов по городу и отзывам, а потом объясняет совет простыми словами.':'It compares your stop with nearby ones using passenger reports, crowding history for this time, route load across the city and reviews, then explains its advice in plain words.',
    'Проверяю ИИ…':'Checking the AI…', 'Куда (необязательно)':'To (optional)', 'Что ИИ учтёт прямо сейчас':'What the AI will use right now',
    'отметок пассажиров за 30 минут':'passenger reports in 30 minutes', 'маршрутов с отметками за час':'routes with reports in the last hour', 'отзывов пользователей':'user reviews', 'остановок в базе':'stops in the database',
    'ИИ не придумывает расписание и время в пути: он опирается только на эти данные. Если их мало, он так и скажет.':'The AI doesn’t make up timetables or travel times: it relies only on this data. If there is too little, it will say so.',
    'Выберите свою остановку':'Pick your stop', 'ИИ сравнит её с остановками в пределах 7 минут пешком и скажет, где сейчас свободнее и какие автобусы лучше выбрать.':'The AI compares it with stops within a 7-minute walk and tells you where it’s less crowded now and which buses to take.',
    'ИИ думает':'The AI is thinking', 'Собираю отметки на соседних остановках':'Collecting reports at nearby stops', 'Смотрю, когда здесь обычно давка':'Checking when it’s usually crowded here',
    'Сравниваю загрузку маршрутов по городу':'Comparing route load across the city', 'Нейросеть формулирует совет':'The neural network is writing its advice',
    'Обычно ответ приходит за 10–40 секунд. Сразу после запуска сайта первый ответ может занять до 2 минут: модель загружается в память.':'An answer usually takes 10–40 seconds. Right after the site starts, the first one can take up to 2 minutes while the model loads into memory.',
    'с':'s', 'Совет ИИ':'AI advice', 'Маршрут в Яндекс Картах':'Route in Yandex Maps', 'Отметить давку здесь':'Report crowding here', 'Учтено отметок за 30 минут':'Reports from the last 30 minutes used',
    'ИИ сейчас недоступен':'The AI is unavailable right now', 'Пока можно подобрать остановку по правилам на странице':'Meanwhile you can pick a stop by simple rules on the page',
    'ИИ подключён':'AI connected', 'бесплатно':'free', 'ИИ не подключён: см. AI-SETUP.md':'AI not connected: see AI-SETUP.md', 'Спросить ИИ →':'Ask AI →',
    'Нейросеть сравнит остановки по всем отметкам, истории давки и отзывам и объяснит совет простыми словами.':'The neural network compares stops using all reports, crowding history and reviews and explains its advice in plain words.',
    'Нейросеть сравнит остановки рядом по всем отметкам, истории давки и отзывам и объяснит, где сесть.':'The neural network compares nearby stops using all reports, crowding history and reviews and tells you where to board.',
    'Карта: ваша остановка, соседние и рекомендованная':'Map: your stop, nearby stops and the recommended one',
    // chat
    'Чат с ИИ-помощником':'Chat with the AI assistant', 'ИИ-помощник QalaFlow':'QalaFlow AI assistant', 'Новый чат':'New chat', 'Спросите про давку на остановке…':'Ask about crowding at a stop…',
    'Ваш вопрос':'Your question', 'Отправить':'Send', 'Остановить':'Stop', 'ИИ может ошибаться. Он отвечает только по отметкам пассажиров QalaFlow.':'The AI can make mistakes. It answers only from QalaFlow passenger reports.',
    'Enter — отправить, Shift+Enter — новая строка':'Enter to send, Shift+Enter for a new line', 'Моя остановка':'My stop', 'Убрать остановку':'Remove stop',
    'ИИ будет отвечать про эту остановку и соседние. Остановку можно и просто назвать в вопросе.':'The AI will answer about this stop and its neighbours. You can also just name a stop in your question.',
    'Что ИИ видит сейчас':'What the AI sees now', 'Карта остановок, о которых говорит ИИ':'Map of the stops the AI is talking about',
    'Здравствуйте! Я ИИ-помощник QalaFlow. Спросите, где сейчас свободнее, когда обычно давка на вашей остановке или какие маршруты перегружены. Отвечаю на русском, қазақша и in English.':'Hello! I’m the QalaFlow AI assistant. Ask me where it’s less crowded now, when your stop is usually crowded, or which routes are overloaded. I answer in English, Russian and Kazakh.',
    'Где сейчас свободнее рядом со мной?':'Where is it less crowded near me right now?', 'Когда обычно давка на моей остановке?':'When is my stop usually crowded?', 'Какие маршруты сейчас перегружены?':'Which routes are overloaded right now?', 'Где давка прямо сейчас?':'Where is it crowded right now?',
    'ИИ не дал ответа. Попробуйте переформулировать вопрос.':'The AI gave no answer. Try rephrasing your question.', 'ответ за':'answered in', 'Остановлено':'Stopped',
    'Подождите пару секунд перед новым вопросом':'Wait a couple of seconds before asking again', 'Напишите вопрос':'Please type a question',
    // in-browser AI
    'ИИ на этом устройстве':'AI on this device',
    'Быстрый':'Fast',
    '≈1 ГБ · для телефонов':'≈1 GB · for phones',
    'Точнее':'More accurate',
    '≈1,8 ГБ · для компьютеров':'≈1.8 GB · for computers',
    'ИИ загружен и работает без интернета':'The AI is loaded and works offline',
    'Загрузить ИИ на устройство':'Download AI to this device',
    'Включить ИИ':'Turn on AI',
    'Нейросеть скачивается в браузер один раз. Потом ИИ работает прямо на вашем устройстве, даже без интернета, и ничего не отправляет на сервер.':'The neural network downloads into your browser once. After that the AI runs right on your device, even offline, and sends nothing to a server.',
    'Удалить ИИ с устройства':'Remove AI from this device',
    'ИИ не загружен на это устройство':'The AI is not downloaded to this device',
    'ИИ работает на вашем устройстве и может ошибаться. Он отвечает только по отметкам пассажиров QalaFlow.':'The AI runs on your device and can make mistakes. It answers only from QalaFlow passenger reports.',
    'Сначала загрузите ИИ на устройство: кнопка «Загрузить ИИ на устройство» справа. Это нужно сделать один раз.':'First download the AI to your device with the “Download AI to this device” button on the right. You only need to do this once.',
    'на устройстве':'on device',
    'ИИ не смог ответить. Попробуйте ещё раз или выберите «Быстрый» вариант.':'The AI couldn’t answer. Try again or choose the “Fast” option.',
    'работает без интернета':'works offline',
    'загружаю ИИ':'loading AI',
    'это устройство не поддерживает ИИ в браузере':'this device doesn’t support in-browser AI',
    'Этот браузер не поддерживает WebGPU, поэтому ИИ здесь не запустится. Он работает в Chrome или Edge на компьютере, в Chrome на новых Android-телефонах и в Safari на iPhone и Mac с системой версии 26 и новее.':'This browser doesn’t support WebGPU, so the AI can’t run here. It works in Chrome or Edge on computers, in Chrome on newer Android phones, and in Safari on iPhone and Mac running version 26 or later.',
    'из памяти устройства':'from device memory',
    'скачиваю нейросеть, это нужно один раз':'downloading the neural network, only needed once',
    'Не получилось загрузить ИИ:':'Could not load the AI:',
    'офлайн':'offline',
    'Чтобы я заработал на этом устройстве, загрузите нейросеть. Это нужно один раз, около 1 ГБ, лучше по Wi-Fi.':'To make me work on this device, download the neural network. It’s a one-time download of about 1 GB, best over Wi-Fi.',
    'Сохраните остановки у дома и работы':'Save the stops near home and work',
    'Здесь будет видно, есть ли там давка сейчас и когда она обычно бывает.':'You’ll see whether they are crowded now and when they usually are.',
    'Давка на остановках Астаны по отметкам пассажиров: помогает людям сесть свободно, а городу — увидеть, где не хватает автобусов.':'Crowding at Astana bus stops from passenger reports: helping people get a seat and the city see where buses are missing.',
    'Работает офлайн':'Works offline',
    'ИИ на устройстве':'AI on device',
    'Пассажирам':'For passengers',
    'Городу':'For the city',
    'Данные':'Data',
    'Остановки: участники OpenStreetMap':'Stops: OpenStreetMap contributors',
    'Фото: Wikimedia Commons':'Photos: Wikimedia Commons',
    '© 2026 QalaFlow · Астана':'© 2026 QalaFlow · Astana',
    'Сделано для хакатона':'Made for a hackathon',
    // server messages
    'Неверный формат запроса':'Invalid request format', 'Не выбрана остановка':'No stop selected', 'Такой остановки нет':'No such stop', 'Неизвестный тип отметки':'Unknown report type',
    'Номер маршрута: до трёх цифр и, при необходимости, буква':'Route number: up to three digits and an optional letter', 'Вы уже отправили такую отметку минуту назад':'You already sent this report a minute ago',
    'Напишите хотя бы пару предложений':'Please write at least a couple of sentences', 'Вы уже отправили отзыв минуту назад':'You already sent a review a minute ago',
    'Не выбрана ваша остановка':'Your stop is not selected', 'Неверная точка назначения':'Invalid destination', 'Точка назначения вне Астаны':'The destination is outside Astana',
    'Подождите несколько секунд перед новым вопросом':'Wait a few seconds before asking again', 'Не установлен пакет anthropic: выполните pip install -r requirements.txt':'The anthropic package is not installed: run pip install -r requirements.txt',
    'Ключ Anthropic API не задан или неверен':'The Anthropic API key is missing or invalid', 'У ключа Anthropic API нет доступа к модели':'The Anthropic API key has no access to the model',
    'ИИ-помощник перегружен, попробуйте через минуту':'The AI assistant is busy, try again in a minute', 'Нет связи с сервисом ИИ':'No connection to the AI service',
    'ИИ-помощник не смог ответить на этот запрос':'The AI assistant could not answer this request', 'Ответ ИИ оборвался, попробуйте ещё раз':'The AI answer was cut off, try again',
    'ИИ вернул ответ в неверном формате':'The AI returned an answer in the wrong format', 'Ollama не запущена: откройте приложение Ollama и попробуйте снова':'Ollama is not running: open the Ollama app and try again',
    'ИИ-помощник не настроен: запустите Ollama или задайте ключ Anthropic API (см. AI-SETUP.md)':'The AI assistant is not set up: start Ollama or set an Anthropic API key (see AI-SETUP.md)'
  };

  function n(s){ return String(s).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); }
  // Patterns for text with numbers, times and names: each returns {en, kk}
  function X(m, f){ return f(m); }
  var P = [
    [/^(\d+) не влезли$/, function(m){ return {en:m[1] + ' couldn’t board', kk:m[1] + ' адам сыймады'}; }],
    [/^(\d+) с коляской или на костылях$/, function(m){ return {en:m[1] + ' with a wheelchair or crutches', kk:m[1] + ' адам арбамен немесе балдақпен'}; }],
    [/^(\d+) ждут >25 мин$/, function(m){ return {en:m[1] + ' waiting >25 min', kk:m[1] + ' адам 25 минуттан көп күтуде'}; }],
    [/^(\d+) ждут$/, function(m){ return {en:m[1] + ' waiting', kk:m[1] + ' адам күтуде'}; }],
    [/^(\d+) сели свободно$/, function(m){ return {en:m[1] + ' got a seat', kk:m[1] + ' адам еркін отырды'}; }],
    [/^(\d+) (не влезли|ждут|есть места)$/, function(m){ return {en:m[1] + ' ' + t(m[2]), kk:m[1] + ' ' + t(m[2])}; }],
    [/^(\d+) не влезли, (\d+) ждут больше 25 минут$/, function(m){ return {en:m[1] + ' couldn’t board, ' + m[2] + ' waiting over 25 minutes', kk:m[1] + ' адам сыймады, ' + m[2] + ' адам 25 минуттан көп күтуде'}; }],
    [/^(\d+) мин назад$/, function(m){ return {en:m[1] + ' min ago', kk:m[1] + ' мин бұрын'}; }],
    [/^(\d+) мин пешком$/, function(m){ return {en:m[1] + ' min walk', kk:'жаяу ' + m[1] + ' мин'}; }],
    [/^(\d+) мин пешком от вас$/, function(m){ return {en:m[1] + ' min walk from you', kk:'сізден жаяу ' + m[1] + ' мин'}; }],
    [/^(\d+) мин$/, function(m){ return {en:m[1] + ' min', kk:m[1] + ' мин'}; }],
    [/^маршруты по данным OSM: (.+)$/, function(m){ return {en:'routes in OSM: ' + m[1], kk:'OSM бойынша бағыттар: ' + m[1]}; }],
    [/^последняя (.+)$/, function(m){ return {en:'last ' + t(m[1]), kk:'соңғысы ' + t(m[1])}; }],
    [/^обновлено в (.+)$/, function(m){ return {en:'updated at ' + m[1], kk:m[1] + ' жаңартылды'}; }],
    [/^Отметка отправлена в (.+)\. Спасибо!$/, function(m){ return {en:'Report sent at ' + m[1] + '. Thank you!', kk:'Белгі ' + m[1] + ' жіберілді. Рахмет!'}; }],
    [/^Сейчас (.+)\.$/, function(m){ return {en:'Now: ' + t(m[1]) + '.', kk:'Қазір: ' + t(m[1]) + '.'}; }],
    [/^Давка обычно (\S+)–(\S+)\. Выходите до (\S+) или идите на соседнюю остановку\.$/, function(m){ return {en:'Usually crowded ' + m[1] + '–' + m[2] + '. Leave before ' + m[3] + ' or walk to a nearby stop.', kk:'Әдетте ' + m[1] + '–' + m[2] + ' аралығында тығыз. ' + m[3] + ' дейін шығыңыз немесе көрші аялдамаға барыңыз.'}; }],
    [/^Давка обычно (\S+)–(\S+)\.$/, function(m){ return {en:'Usually crowded ' + m[1] + '–' + m[2] + '.', kk:'Әдетте ' + m[1] + '–' + m[2] + ' аралығында тығыз.'}; }],
    [/^Прогноз появится, когда здесь наберётся 5 отметок \(сейчас (\d+)\)\.$/, function(m){ return {en:'The forecast appears once this stop has 5 reports (now ' + m[1] + ').', kk:'Мұнда 5 белгі жиналғанда болжам шығады (қазір ' + m[1] + ').'}; }],
    [/^Для прогноза нужно хотя бы 5 отметок на этой остановке в (будни|выходные), сейчас (\d+)\. Каждая отметка делает прогноз точнее\.$/, function(m){ return {en:'A forecast needs at least 5 reports at this stop on ' + t(m[1]) + '; there are ' + m[2] + ' now. Every report makes it more accurate.', kk:'Болжам үшін бұл аялдамада ' + t(m[1]) + ' кемінде 5 белгі керек, қазір ' + m[2] + '. Әр белгі болжамды дәлірек етеді.'}; }],
    [/^По (\d+) отметкам за (\d+) (будних дней|выходных дней)\. Рамкой выделено текущее время\.$/, function(m){ var wd = m[3] === 'будних дней'; return {en:'Based on ' + m[1] + ' reports over ' + m[2] + ' ' + (wd ? 'weekdays' : 'weekend days') + '. The outlined bar is the current time.', kk:m[2] + ' ' + (wd ? 'жұмыс күніндегі' : 'демалыс күніндегі') + ' ' + m[1] + ' белгі бойынша. Жиектелгені — қазіргі уақыт.'}; }],
    [/^(\d\d:\d\d) — (.+)$/, function(m){ return {en:m[1] + ' — ' + t(m[2]), kk:m[1] + ' — ' + t(m[2])}; }],
    [/^За последние 30 минут давку не отмечали ни на «(.+)», ни на соседних остановках\.$/, function(m){ return {en:'In the last 30 minutes nobody reported crowding at “' + m[1] + '” or at nearby stops.', kk:'Соңғы 30 минутта «' + m[1] + '» аялдамасында да, көрші аялдамаларда да тығыздық белгіленбеді.'}; }],
    [/^«(.+)»: (.+)\. На соседних остановках не лучше\.$/, function(m){ return {en:'“' + m[1] + '”: ' + t(m[2]) + '. Nearby stops are no better.', kk:'«' + m[1] + '»: ' + t(m[2]) + '. Көрші аялдамаларда да жақсы емес.'}; }],
    [/^Пройдите (\d+) мин до «(.+)»$/, function(m){ return {en:'Walk ' + m[1] + ' min to “' + m[2] + '”', kk:'«' + m[2] + '» аялдамасына дейін ' + m[1] + ' мин жүріңіз'}; }],
    [/^Садитесь на «(.+)»$/, function(m){ return {en:'Board at “' + m[1] + '”', kk:'«' + m[1] + '» аялдамасынан отырыңыз'}; }],
    [/^ответ сгенерирован ИИ \((.+)\), проверяйте по ситуации\.$/, function(m){ return {en:'AI-generated answer (' + m[1] + '), check against what you see.', kk:'Жауапты ЖИ жасады (' + m[1] + '), жағдайға қарап тексеріңіз.'}; }],
    [/^Перебросить (\d+) автобуса?$/, function(m){ return {en:'Move ' + m[1] + (m[1] === '1' ? ' bus' : ' buses'), kk:m[1] + ' автобусты ауыстыру'}; }],
    [/^(\d+) не влезли, (\d+) ждали дольше 25 минут на (\d+) остановк(?:е|ах)\. (.+)$/, function(m){
      var rest = m[4], r = /^На №(\S+) пассажиры (\d+) раза? сели свободно, отказов нет\.$/.exec(rest), none = rest === 'Маршрутов со свободными местами по отметкам нет.';
      return {
        en:m[1] + ' couldn’t board, ' + m[2] + ' waited over 25 minutes at ' + m[3] + ' stop' + (m[3] === '1' ? '' : 's') + '. ' + (r ? 'On No. ' + r[1] + ' passengers got a free seat ' + r[2] + ' time' + (r[2] === '1' ? '' : 's') + ', no refusals.' : none ? 'No routes with free seats in the reports.' : rest),
        kk:m[3] + ' аялдамада ' + m[1] + ' адам сыймады, ' + m[2] + ' адам 25 минуттан ұзақ күтті. ' + (r ? '№' + r[1] + ' бағытында жолаушылар ' + r[2] + ' рет еркін отырды, бас тарту болған жоқ.' : none ? 'Белгілер бойынша бос орны бар бағыт жоқ.' : rest)}; }],
    [/^ИИ-помощник не настроен: (.+)$/, function(m){ return {en:'The AI assistant is not set up: ' + m[1], kk:'ЖИ-көмекші бапталмаған: ' + m[1]}; }],
    [/^Обновите пакет anthropic (.+)$/, function(m){ return {en:'Update the anthropic package ' + m[1], kk:'anthropic пакетін жаңартыңыз ' + m[1]}; }],
    [/^Сервис ИИ ответил ошибкой (\d+)$/, function(m){ return {en:'The AI service returned error ' + m[1], kk:'ЖИ сервисі ' + m[1] + ' қатесін қайтарды'}; }],
    [/^Модель (.+) не скачана: выполните ollama pull (.+)$/, function(m){ return {en:'Model ' + m[1] + ' is not downloaded: run ollama pull ' + m[2], kk:m[1] + ' моделі жүктелмеген: ollama pull ' + m[2] + ' орындаңыз'}; }],
    [/^Отзыв$/, function(){ return {en:'Review', kk:'Пікір'}; }]
  ];
  function t(s){
    var key = n(s);
    if(!key || !/[А-Яа-яЁё]/.test(key)) return s;
    if(Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for(var i = 0; i < P.length; i++){ var m = P[i][0].exec(key); if(m) return P[i][1](m)[lang]; }
    if(key.indexOf(' · ') !== -1) return key.split(' · ').map(t).join(' · ');
    var c = key.indexOf(': ');
    if(c > 0) return t(key.slice(0, c)) + ': ' + t(key.slice(c + 2));
    if(/[.!]$/.test(key)){ var b = t(key.slice(0, -1)); if(b !== key.slice(0, -1)) return b + key.slice(-1); }
    return s;
  }
  function node(el){
    // Never touch page code, styles, what people type, or parts marked as not for translation
    var p = el.parentNode;
    if(!p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT|CODE|PRE)$/.test(p.nodeName) || (p.closest && p.closest('[data-noi18n]'))) return;
    var v = el.nodeValue, out = t(v);
    if(n(out) === n(v)) return; // nothing to translate; writing the same text again would re-trigger the observer
    var next = v.match(/^\s*/)[0] + n(out) + v.match(/\s*$/)[0];
    if(next !== v) el.nodeValue = next;
  }
  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  function walk(root){
    if(root.nodeType === 3){ node(root); return; }
    if(root.nodeType !== 1 || root.closest && root.closest('script,style,textarea,noscript,[data-noi18n]')) return;
    ATTRS.forEach(function(a){ if(root.hasAttribute && root.hasAttribute(a)){ var v = root.getAttribute(a), o = t(v); if(n(o) !== n(v)) root.setAttribute(a, n(o)); } });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {acceptNode:function(x){
      if(x.nodeType === 1) return /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(x.nodeName) || x.hasAttribute('data-noi18n') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      return NodeFilter.FILTER_ACCEPT; }});
    var x; while((x = w.nextNode())){
      if(x.nodeType === 3) node(x);
      else ATTRS.forEach(function(a){ if(x.hasAttribute(a)){ var v = x.getAttribute(a), o = t(v); if(n(o) !== n(v)) x.setAttribute(a, n(o)); } });
    }
  }

  var stored = null;
  try { stored = localStorage.getItem('qf_lang'); } catch(e){}
  var nav = (navigator.language || 'ru').toLowerCase();
  var lang = /^(ru|en|kk)$/.test(stored || '') ? stored : (nav.indexOf('kk') === 0 ? 'kk' : nav.indexOf('ru') === 0 ? 'ru' : 'en');
  var DICT = lang === 'kk' ? (window.QF_KK || {}) : EN;
  document.documentElement.lang = lang;
  window.QF_I18N = {
    lang: lang,
    locale: lang === 'en' ? 'en-GB' : lang === 'kk' ? 'kk-KZ' : 'ru-RU',
    t: function(s){ return lang === 'ru' ? s : t(s); },
    set: function(l){ try { localStorage.setItem('qf_lang', l); } catch(e){} location.reload(); },
    start: function(){
      if(lang === 'ru') return;
      document.title = t(document.title);
      walk(document.body);
      new MutationObserver(function(list){
        list.forEach(function(m){
          if(m.type === 'characterData') node(m.target);
          else if(m.type === 'attributes') walk(m.target);
          else m.addedNodes.forEach(walk);
        });
      }).observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS});
    }
  };
})();
