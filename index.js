const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PLAYERS = [
  'Яна', 'Серёжа', 'Настя', 'Надя', 'Лёша',
  'Оля', 'Вася', 'Миша', 'Арина', 'Денис'
];

const QUESTIONS = [
  {
    "q": "В какой стране на Новый год принято съедать 12 виноградин под бой курантов?",
    "options": [
      "Испания",
      "Италия",
      "Франция",
      "Греция"
    ],
    "correct": 0
  },
  {
    "q": "Какой символ по восточному календарю наступает в 2027 году?",
    "options": [
      "Огненная Лошадь",
      "Огненная Коза (Овца)",
      "Деревянная Змея",
      "Земляная Обезьяна"
    ],
    "correct": 1
  },
  {
    "q": "В каком году впервые показали фильм «Ирония судьбы, или С лёгким паром!»?",
    "options": [
      "1973",
      "1976",
      "1979",
      "1981"
    ],
    "correct": 1
  },
  {
    "q": "Из какого фильма фраза: «Какая гадость эта ваша заливная рыба!»?",
    "options": [
      "Карнавальная ночь",
      "Чародеи",
      "Ирония судьбы",
      "Джентльмены удачи"
    ],
    "correct": 2
  },
  {
    "q": "Где в России находится официальная резиденция Деда Мороза?",
    "options": [
      "Кострома",
      "Великий Устюг",
      "Суздаль",
      "Архангельск"
    ],
    "correct": 1
  },
  {
    "q": "Сколько раз бьют кремлёвские куранты в новогоднюю ночь?",
    "options": [
      "10 раз",
      "12 раз",
      "24 раза",
      "60 раз"
    ],
    "correct": 1
  },
  {
    "q": "В какой стране на Новый год выбрасывают старую мебель из окон?",
    "options": [
      "Италия",
      "Германия",
      "Бразилия",
      "Швеция"
    ],
    "correct": 0
  },
  {
    "q": "Как зовут «коллегу» Деда Мороза в Финляндии?",
    "options": [
      "Пер-Ноэль",
      "Йоулупукки",
      "Синтерклаас",
      "Баббо Натале"
    ],
    "correct": 1
  },
  {
    "q": "Какой главный ингредиент отличает советский оливье от оригинала с рябчиками?",
    "options": [
      "Варёная колбаса",
      "Зелёный горошек",
      "Картофель",
      "Свежий огурец"
    ],
    "correct": 0
  },
  {
    "q": "Какой цитрус стал главным новогодним ароматом в России?",
    "options": [
      "Грейпфрут",
      "Мандарин",
      "Лайм",
      "Помело"
    ],
    "correct": 1
  },
  {
    "q": "Какой город официально считается родиной Снегурочки?",
    "options": [
      "Кострома",
      "Ярославль",
      "Вологда",
      "Суздаль"
    ],
    "correct": 0
  },
  {
    "q": "В какой город по ошибке улетел Женя Лукашин в «Иронии судьбы»?",
    "options": [
      "Киев",
      "Ленинград",
      "Минск",
      "Свердловск"
    ],
    "correct": 1
  },
  {
    "q": "На какой улице жили и Женя в Москве, и Надя в Ленинграде?",
    "options": [
      "3-я улица Строителей",
      "1-я улица Мечтателей",
      "2-я улица Советская",
      "4-я улица Тверская"
    ],
    "correct": 0
  },
  {
    "q": "Какую песню исполнила Людмила Гурченко в фильме «Карнавальная ночь»?",
    "options": [
      "«Пять минут»",
      "«Три белых коня»",
      "«Снежинка»",
      "«Звенит январская вьюга»"
    ],
    "correct": 0
  },
  {
    "q": "Сколько длится лекция о жизни на Марсе в фильме «Карнавальная ночь» по словам лектора?",
    "options": [
      "40 минут",
      "15 минут",
      "5 минут",
      "1 час"
    ],
    "correct": 0
  },
  {
    "q": "Как звали директора Дома культуры в «Карнавальной ночи»?",
    "options": [
      "Огурцов",
      "Помидоров",
      "Кабачков",
      "Баклажанов"
    ],
    "correct": 0
  },
  {
    "q": "Из какого фильма песня «Три белых коня»?",
    "options": [
      "Чародеи",
      "Морозко",
      "Джентльмены удачи",
      "Иван Васильевич меняет профессию"
    ],
    "correct": 0
  },
  {
    "q": "В каком городе происходит действие фильма «Один дома» (первая часть)?",
    "options": [
      "Нью-Йорк",
      "Чикаго",
      "Бостон",
      "Лос-Анджелес"
    ],
    "correct": 1
  },
  {
    "q": "Куда улетела семья Маккалистеров, забыв Кевина в первой части «Один дома»?",
    "options": [
      "В Лондон",
      "В Париж",
      "В Рим",
      "Во Флориду"
    ],
    "correct": 1
  },
  {
    "q": "Как звали двух грабителей в фильме «Один дома»?",
    "options": [
      "Гарри и Марв",
      "Том и Джерри",
      "Билл и Боб",
      "Джек и Сэм"
    ],
    "correct": 0
  },
  {
    "q": "Кто автор сказки «Щелкунчик и Мышиный король»?",
    "options": [
      "Эрнст Теодор Амадей Гофман",
      "Братья Гримм",
      "Ханс Кристиан Андерсен",
      "Шарль Перро"
    ],
    "correct": 0
  },
  {
    "q": "Кто написал музыку к балету «Щелкунчик»?",
    "options": [
      "Пётр Чайковский",
      "Сергей Прокофьев",
      "Николай Римский-Корсаков",
      "Михаил Глинка"
    ],
    "correct": 0
  },
  {
    "q": "Кто автор сказки «Снежная королева»?",
    "options": [
      "Ханс Кристиан Андерсен",
      "Шарль Перро",
      "Астрид Линдгрен",
      "Туве Янссон"
    ],
    "correct": 0
  },
  {
    "q": "Как звали мальчика, которого похитила Снежная королева?",
    "options": [
      "Кай",
      "Ганс",
      "Нильс",
      "Оле"
    ],
    "correct": 0
  },
  {
    "q": "Какое слово должен был сложить Кай из льдинок в замке Снежной королевы?",
    "options": [
      "Вечность",
      "Счастье",
      "Любовь",
      "Зима"
    ],
    "correct": 0
  },
  {
    "q": "В каком году в России впервые официально отметили Новый год 1 января по указу Петра I?",
    "options": [
      "1700",
      "1699",
      "1703",
      "1721"
    ],
    "correct": 0
  },
  {
    "q": "Какой напиток является основой классического глинтвейна?",
    "options": [
      "Красное вино",
      "Белое вино",
      "Коньяк",
      "Шампанское"
    ],
    "correct": 0
  },
  {
    "q": "Какой рыбный салат с майонезом и свёклой является главным конкурентом оливье на новогоднем столе?",
    "options": [
      "Сельдь под шубой",
      "Мимоза",
      "Крабовый",
      "Цезарь"
    ],
    "correct": 0
  },
  {
    "q": "Из какой рыбы чаще всего готовят классический салат «Мимоза»?",
    "options": [
      "Сайра или горбуша (консервы)",
      "Сёмга слабосолёная",
      "Треска отварная",
      "Щука"
    ],
    "correct": 0
  },
  {
    "q": "Как называется традиционный английский рождественский десерт, который перед подачей обливают бренди и поджигают?",
    "options": [
      "Плам-пудинг",
      "Тирамису",
      "Штрудель",
      "Чизкейк"
    ],
    "correct": 0
  },
  {
    "q": "Сколько оленей в классической упряжке Санта-Клауса вместе с Рудольфом?",
    "options": [
      "9",
      "8",
      "12",
      "6"
    ],
    "correct": 0
  },
  {
    "q": "Какая особенность отличает оленя Рудольфа от остальных оленей Санты?",
    "options": [
      "Светящийся красный нос",
      "Золотые рога",
      "Крылья",
      "Синие копыта"
    ],
    "correct": 0
  },
  {
    "q": "Какой цвет шубы изначально был у славянского Деда Мороза до появления красной?",
    "options": [
      "Синий или белый",
      "Зелёный",
      "Жёлтый",
      "Фиолетовый"
    ],
    "correct": 0
  },
  {
    "q": "Кто написал стихотворение «В лесу родилась ёлочка»?",
    "options": [
      "Раиса Кудашева",
      "Агния Барто",
      "Самуил Маршак",
      "Корней Чуковский"
    ],
    "correct": 0
  },
  {
    "q": "Кто написал музыку к песне «В лесу родилась ёлочка»?",
    "options": [
      "Леонид Бекман",
      "Александра Пахмутова",
      "Владимир Шаинский",
      "Исаак Дунаевский"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране на Новый год в храмах бьют в колокола ровно 108 раз?",
    "options": [
      "Япония",
      "Китай",
      "Таиланд",
      "Южная Корея"
    ],
    "correct": 0
  },
  {
    "q": "Какая страна первой в мире встречает Новый год?",
    "options": [
      "Кирибати (остров Рождества)",
      "Япония",
      "Австралия",
      "Новая Зеландия"
    ],
    "correct": 0
  },
  {
    "q": "Какой цвет будет главным цветом стихии Огненной Козы в 2027 году?",
    "options": [
      "Красный и золотой",
      "Синий и чёрный",
      "Зелёный",
      "Серый"
    ],
    "correct": 0
  },
  {
    "q": "Какое дерево в Древнем Египте украшали на зимнее солнцестояние вместо ёлки?",
    "options": [
      "Пальму",
      "Кипарис",
      "Оливу",
      "Баобаб"
    ],
    "correct": 0
  },
  {
    "q": "Как называется популярный итальянский рождественский кекс с изюмом и цукатами?",
    "options": [
      "Панеттоне",
      "Круассан",
      "Панна-котта",
      "Канноли"
    ],
    "correct": 0
  },
  {
    "q": "В каком советском мультфильме волк и заяц поют песню «Расскажи, Снегурочка, где была»?",
    "options": [
      "Ну, погоди! (выпуск 8)",
      "Зима в Простоквашино",
      "Дед Мороз и лето",
      "Умка"
    ],
    "correct": 0
  },
  {
    "q": "Какую песню пел кот Матроскин в мультфильме «Зима в Простоквашино»?",
    "options": [
      "«Кабы не было зимы»",
      "«Песенка крокодила Гены»",
      "«Чунга-Чанга»",
      "«Облака»"
    ],
    "correct": 0
  },
  {
    "q": "Почему в «Зиме в Простоквашино» папа и дядя Фёдор не поехали на курорт в Сочи?",
    "options": [
      "Мама не смогла надеть все свои платья",
      "Сломался «Запорожец»",
      "Не было билетов на поезд",
      "Заболел Шарик"
    ],
    "correct": 0
  },
  {
    "q": "Что подарил Шарик Матроскину на Новый год в «Зиме в Простоквашино»?",
    "options": [
      "Фоторужьё",
      "Кеды",
      "Шарф",
      "Валенки"
    ],
    "correct": 0
  },
  {
    "q": "В каком советском фильме мужик пошёл в лес за ёлкой, но «маловато будет»?",
    "options": [
      "Падал прошлогодний снег",
      "Пластилиновая ворона",
      "Жил-был пёс",
      "Вовка в Тридевятом царстве"
    ],
    "correct": 0
  },
  {
    "q": "Как звали главного героя в фильме «Гринч — похититель Рождества» с Джимом Керри?",
    "options": [
      "Гринч",
      "Скрудж",
      "Джек",
      "Эбенезер"
    ],
    "correct": 0
  },
  {
    "q": "Какого цвета мех у Гринча?",
    "options": [
      "Зелёный",
      "Синий",
      "Фиолетовый",
      "Белый"
    ],
    "correct": 0
  },
  {
    "q": "Как звали скрягу из повести Чарльза Диккенса «Рождественская песнь»?",
    "options": [
      "Эбенезер Скрудж",
      "Оливер Твист",
      "Дэвид Копперфильд",
      "Мистер Пиквик"
    ],
    "correct": 0
  },
  {
    "q": "В каком городе находится знаменитый Рокфеллер-центр, где ставят главную ёлку Нью-Йорка?",
    "options": [
      "Нью-Йорк (Манхэттен)",
      "Вашингтон",
      "Сан-Франциско",
      "Сиэтл"
    ],
    "correct": 0
  },
  {
    "q": "В каком веке в Европе появилась традиция украшать рождественскую ель стеклянными шарами?",
    "options": [
      "В XIX веке",
      "В XV веке",
      "В XX веке",
      "В XII веке"
    ],
    "correct": 0
  },
  {
    "q": "Из-за неурожая какого фрукта в Германии придумали первые стеклянные ёлочные шары?",
    "options": [
      "Яблок",
      "Груш",
      "Апельсинов",
      "Слив"
    ],
    "correct": 0
  },
  {
    "q": "Какой газ образует пузырьки в шампанском?",
    "options": [
      "Углекислый газ",
      "Кислород",
      "Азот",
      "Гелий"
    ],
    "correct": 0
  },
  {
    "q": "Какая средняя скорость вылета пробки из бутылки шампанского?",
    "options": [
      "Около 40 км/ч",
      "Около 5 км/ч",
      "Около 150 км/ч",
      "Около 300 км/ч"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране на Новый год принято разбивать тарелки о двери друзей на удачу?",
    "options": [
      "Дания",
      "Мексика",
      "Турция",
      "Польша"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране на Новый год носят красное нижнее бельё для привлечения удачи и любви?",
    "options": [
      "Италия и Испания",
      "Норвегия",
      "Канада",
      "Япония"
    ],
    "correct": 0
  },
  {
    "q": "Как называется популярный безалкогольный напиток, который ассоциируется с новогодней рекламой грузовиков?",
    "options": [
      "Coca-Cola",
      "Sprite",
      "Fanta",
      "Тархун"
    ],
    "correct": 0
  },
  {
    "q": "В каком городе находится главная ёлка России — Кремлёвская ёлка?",
    "options": [
      "Москва",
      "Санкт-Петербург",
      "Казань",
      "Сочи"
    ],
    "correct": 0
  },
  {
    "q": "Какое животное было символом уходящего 2026 года?",
    "options": [
      "Огненная Лошадь",
      "Деревянная Змея",
      "Зелёный Дракон",
      "Водяной Кролик"
    ],
    "correct": 0
  },
  {
    "q": "Сколько дней длится февраль в 2027 году?",
    "options": [
      "28 дней",
      "29 дней",
      "30 дней",
      "31 день"
    ],
    "correct": 0
  },
  {
    "q": "Какой праздник в России отмечают в ночь с 13 на 14 января?",
    "options": [
      "Старый Новый год",
      "День Снегурочки",
      "Зимнее солнцестояние",
      "Крещение"
    ],
    "correct": 0
  },
  {
    "q": "Какой фрукт обычно кладут в бокал шампанского, чтобы он красиво всплывал и опускался?",
    "options": [
      "Виноградину или клубнику",
      "Яблоко",
      "Банан",
      "Киви"
    ],
    "correct": 0
  },
  {
    "q": "Что нужно успеть сделать в России под бой курантов, чтобы желание сбылось?",
    "options": [
      "Написать на бумажке, сжечь, бросить пепел в шампанское и выпить",
      "Прыгнуть со стула 12 раз",
      "Съесть 12 мандаринов",
      "Обнять холодильник"
    ],
    "correct": 0
  },
  {
    "q": "Как звали трёх богатырей в новогоднем мультфильме «Три богатыря и принцесса Египта»?",
    "options": [
      "Илья Муромец, Добрыня Никитич, Алёша Попович",
      "Святогор, Микула, Вольга",
      "Садко, Руслан, Фарлаф",
      "Емеля, Иван, Данила"
    ],
    "correct": 0
  },
  {
    "q": "Какой волшебный предмет помогает Деду Морозу замораживать реки и творить чудеса?",
    "options": [
      "Посох",
      "Волшебная палочка",
      "Меч-кладенец",
      "Кольцо"
    ],
    "correct": 0
  },
  {
    "q": "На чём передвигается русский Дед Мороз в классических сказках?",
    "options": [
      "На тройке белых лошадей",
      "На оленях",
      "На печи",
      "На ковре-самолёте"
    ],
    "correct": 0
  },
  {
    "q": "Какая песня группы ABBA стала одним из главных мировых хитов на Новый год?",
    "options": [
      "Happy New Year",
      "Dancing Queen",
      "Mamma Mia",
      "Waterloo"
    ],
    "correct": 0
  },
  {
    "q": "Кто поёт легендарную рождественскую песню «All I Want for Christmas Is You»?",
    "options": [
      "Мэрайя Кэри",
      "Уитни Хьюстон",
      "Селин Дион",
      "Бритни Спирс"
    ],
    "correct": 0
  },
  {
    "q": "Кто исполняет хит «Last Christmas» (в составе дуэта Wham!)?",
    "options": [
      "Джордж Майкл",
      "Элтон Джон",
      "Фредди Меркьюри",
      "Робби Уильямс"
    ],
    "correct": 0
  },
  {
    "q": "Какая советская группа исполняла песню «Снег кружится»?",
    "options": [
      "Пламя",
      "Самоцветы",
      "Песняры",
      "Земляне"
    ],
    "correct": 0
  },
  {
    "q": "Кто поёт песню «Новогодние игрушки» («Новогодние игрушки, свечи и хлопушки в нём»)?",
    "options": [
      "Аркадий Хоралов",
      "Юрий Антонов",
      "Лев Лещенко",
      "Игорь Николаев"
    ],
    "correct": 0
  },
  {
    "q": "Какая группа поёт песню «Новый год к нам мчится, скоро всё случится»?",
    "options": [
      "Дискотека Авария",
      "Руки Вверх!",
      "Иванушки International",
      "Звери"
    ],
    "correct": 0
  },
  {
    "q": "Какой персонаж в фильме «Чародеи» говорил: «Вижу цель, не вижу препятствий»?",
    "options": [
      "Иван Пухов",
      "Аполлон Сатанеев",
      "Алёна Санина",
      "Кира Шемаханская"
    ],
    "correct": 0
  },
  {
    "q": "Как в фильме «Чародеи» назывался институт, где создавали волшебные палочки?",
    "options": [
      "НУИНУ",
      "НИИЧАВО",
      "НИИМФ",
      "ВНИИХТ"
    ],
    "correct": 0
  },
  {
    "q": "Какой зверёк помог Настеньке и Ивану в советской сказке «Морозко»?",
    "options": [
      "Медведь (и старичок-боровичок)",
      "Волк",
      "Лиса",
      "Заяц"
    ],
    "correct": 0
  },
  {
    "q": "Как звали избалованную сводную сестру Настеньки в фильме «Морозко»?",
    "options": [
      "Марфушенька-душенька",
      "Варвара-краса",
      "Алёнушка",
      "Василиса"
    ],
    "correct": 0
  },
  {
    "q": "Что требовала Марфушенька у Морозко под ёлкой в фильме «Морозко»?",
    "options": [
      "Жениха и приданого побольше",
      "Хрустальные туфельки",
      "Полцарства",
      "Самобранку"
    ],
    "correct": 0
  },
  {
    "q": "В каком году вышел первый фильм серии «Ёлки» от Тимура Бекмамбетова?",
    "options": [
      "2010",
      "2007",
      "2013",
      "2015"
    ],
    "correct": 0
  },
  {
    "q": "Какая теория легла в основу сюжета первого фильма «Ёлки»?",
    "options": [
      "Теория шести рукопожатий",
      "Эффект бабочки",
      "Закон Мерфи",
      "Принцип домино"
    ],
    "correct": 0
  },
  {
    "q": "Какое атмосферное явление представляет собой замерзшие кристаллы воды шестиугольной формы?",
    "options": [
      "Снежинка",
      "Град",
      "Иней",
      "Роса"
    ],
    "correct": 0
  },
  {
    "q": "Сколько лучей у классической природной снежинки?",
    "options": [
      "6",
      "4",
      "8",
      "5"
    ],
    "correct": 0
  },
  {
    "q": "Какой химический элемент даёт зелёный цвет в новогодних фейерверках?",
    "options": [
      "Барий",
      "Натрий",
      "Калий",
      "Железо"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране изобрели первые фейерверки и петарды?",
    "options": [
      "Китай",
      "Индия",
      "Египет",
      "Германия"
    ],
    "correct": 0
  },
  {
    "q": "Как называется тонкая блестящая лента для украшения новогодней ёлки?",
    "options": [
      "Мишура или дождик",
      "Серпантин",
      "Гирлянда",
      "Конфетти"
    ],
    "correct": 0
  },
  {
    "q": "Что вылетает из новогодней хлопушки вместе с громким хлопком?",
    "options": [
      "Конфетти и серпантин",
      "Бенгальские огни",
      "Снежки",
      "Мыльные пузыри"
    ],
    "correct": 0
  },
  {
    "q": "В честь кого названы бенгальские огни?",
    "options": [
      "Исторической области Бенгалия в Индии",
      "Бенгальского тигра",
      "Учёного Бенгала",
      "Города Бенгази"
    ],
    "correct": 0
  },
  {
    "q": "Какой предмет обычно вешают на макушку новогодней ёлки в России?",
    "options": [
      "Красную звезду или пику",
      "Шляпу",
      "Колокольчик",
      "Шишку"
    ],
    "correct": 0
  },
  {
    "q": "Как называется узор, который мороз рисует на оконных стёклах?",
    "options": [
      "Морозные узоры (дендриты)",
      "Акварель",
      "Гравюра",
      "Витраж"
    ],
    "correct": 0
  },
  {
    "q": "Какое созвездие лучше всего видно зимой в Северном полушарии и напоминает охотника с поясом из трёх звёзд?",
    "options": [
      "Орион",
      "Большая Медведица",
      "Кассиопея",
      "Лира"
    ],
    "correct": 0
  },
  {
    "q": "Какая самая яркая звезда ночного зимнего неба находится в созвездии Большого Пса?",
    "options": [
      "Сириус",
      "Полярная звезда",
      "Вега",
      "Альтаир"
    ],
    "correct": 0
  },
  {
    "q": "В каком месяце в России отмечают День рождения Деда Мороза?",
    "options": [
      "18 ноября",
      "31 декабря",
      "1 января",
      "25 декабря"
    ],
    "correct": 0
  },
  {
    "q": "Почему Днём рождения Деда Мороза выбрали именно 18 ноября?",
    "options": [
      "В Великом Устюге в этот день вступают в силу первые зимние морозы",
      "В этот день написали первую сказку о нём",
      "Это день зимнего солнцестояния",
      "Так решили на голосовании"
    ],
    "correct": 0
  },
  {
    "q": "Как зовут французского Деда Мороза?",
    "options": [
      "Пер-Ноэль",
      "Санта-Клаус",
      "Йоулупукки",
      "Бефана"
    ],
    "correct": 0
  },
  {
    "q": "Кто в Италии приносит подарки послушным детям на метле в ночь на 6 января?",
    "options": [
      "Фея Бефана",
      "Снегурочка",
      "Золушка",
      "Мэри Поппинс"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране на Новый год принято прыгать через 7 волн в океане и загадывать 7 желаний?",
    "options": [
      "Бразилия",
      "Россия",
      "Швейцария",
      "Монголия"
    ],
    "correct": 0
  },
  {
    "q": "Какое блюдо в Японии обязательно едят на Новый год — длинную гречневую лапшу тосикоси-соба?",
    "options": [
      "Лапшу (символ долголетия)",
      "Пельмени",
      "Блины",
      "Пиццу"
    ],
    "correct": 0
  },
  {
    "q": "В какой стране на Новый год дарят друг другу пустые чемоданы или бегают с чемоданом вокруг дома, чтобы много путешествовать?",
    "options": [
      "Колумбия (и страны Латинской Америки)",
      "Финляндия",
      "Египет",
      "Австрия"
    ],
    "correct": 0
  },
  {
    "q": "Какой головной убор обязательно носят и Санта-Клаус, и его помощники-эльфы?",
    "options": [
      "Красный колпак с белым помпоном",
      "Цилиндр",
      "Кепку",
      "Ушанку"
    ],
    "correct": 0
  },
  {
    "q": "Из какого материала делают классического снеговика?",
    "options": [
      "Из трёх снежных комов",
      "Из льда",
      "Из ваты",
      "Из дерева"
    ],
    "correct": 0
  },
  {
    "q": "Что традиционно вставляют снеговику вместо носа?",
    "options": [
      "Морковку",
      "Огурец",
      "Картошку",
      "Шишку"
    ],
    "correct": 0
  },
  {
    "q": "Какое главное пожелание говорят друг другу в России ровно в полночь под звон бокалов?",
    "options": [
      "«С Новым годом! С новым счастьем!»",
      "«С лёгким паром!»",
      "«Доброе утро!»",
      "«Приятного аппетита!»"
    ],
    "correct": 0
  }
];

let state = {
  phase: 'LOBBY',
  round: 0,
  totalRounds: QUESTIONS.length,
  scores: Object.fromEntries(PLAYERS.map(name => [name, 0])),
  takenNames: {},
  activePlayer: null,
  blockedPlayers: [],
  currentQuestion: null,
  hostMessage: 'Каждый сам за себя! Подключайтесь с телефонов, выбирайте имя и жмите «Начать игру» на ТВ.',
  timer: 0
};

let roundTimeout = null;
let countdownInterval = null;

function broadcastState() {
  io.emit('state', {
    ...state,
    players: PLAYERS,
    occupiedNames: Object.values(state.takenNames),
    currentQuestion: state.currentQuestion ? {
      q: state.currentQuestion.q,
      options: state.currentQuestion.options,
      correct: state.phase === 'RESULT' ? state.currentQuestion.correct : null
    } : null
  });
}

function clearTimers() {
  if (roundTimeout) clearTimeout(roundTimeout);
  if (countdownInterval) clearInterval(countdownInterval);
}

function startNextRound() {
  clearTimers();
  if (state.round >= QUESTIONS.length) {
    state.phase = 'GAME_OVER';
    const sorted = Object.entries(state.scores).sort((a, b) => b[1] - a[1]);
    state.hostMessage = 'Игра окончена! Победитель — ' + sorted[0][0] + ' (' + sorted[0][1] + ' очков)!';
    broadcastState();
    return;
  }
  state.round += 1;
  state.activePlayer = null;
  state.blockedPlayers = [];
  state.currentQuestion = QUESTIONS[state.round - 1];
  state.phase = 'COUNTDOWN';
  state.timer = 3;
  state.hostMessage = 'Раунд ' + state.round + ' из ' + state.totalRounds + '. Приготовьте пальцы!';
  broadcastState();

  countdownInterval = setInterval(() => {
    state.timer -= 1;
    if (state.timer <= 0) {
      clearInterval(countdownInterval);
      state.phase = 'BUZZ_OPEN';
      state.hostMessage = 'Внимание на вопрос на ТВ! Кто быстрее нажмёт — тот отвечает!';
      broadcastState();
    } else {
      broadcastState();
    }
  }, 1000);
}

const HTML_PAGE = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Новогодняя битва 2027 (100 вопросов)</title>
  <script src="/socket.io/socket.io.js"></script>
  <style>
    * { box-sizing: border-box; font-family: system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: linear-gradient(135deg, #0b132b, #1c2541); color: #fff; min-height: 100vh; display: flex; flex-direction: column; }
    .container { max-width: 1100px; margin: 0 auto; padding: 16px; width: 100%; flex: 1; display: flex; flex-direction: column; }
    .ai-host { background: rgba(255,255,255,0.1); border-left: 5px solid #ffd166; padding: 14px 18px; border-radius: 12px; font-size: 1.15rem; margin-bottom: 18px; }
    .ai-badge { font-size: 0.75rem; text-transform: uppercase; color: #ffd166; font-weight: bold; display: block; margin-bottom: 4px; }
    .tv-question { background: #fff; color: #111; padding: 26px; border-radius: 20px; font-size: 1.8rem; font-weight: 800; text-align: center; margin-bottom: 20px; }
    .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px; }
    .option-card { background: rgba(255,255,255,0.12); padding: 18px; border-radius: 14px; font-size: 1.3rem; font-weight: 600; border: 2px solid rgba(255,255,255,0.2); }
    .option-card.correct { background: #06d6a0; color: #052e22; border-color: #06d6a0; }
    .leaderboard { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 8px; margin-top: auto; }
    .player-score { background: rgba(0,0,0,0.35); padding: 10px 12px; border-radius: 10px; display: flex; justify-content: space-between; font-size: 1rem; }
    .player-score.online { border-left: 4px solid #06d6a0; }
    .player-score.active { background: #ffd166; color: #000; font-weight: bold; }
    .btn { border: none; border-radius: 16px; font-weight: 800; cursor: pointer; color: #fff; }
    .btn:active { transform: scale(0.96); }
    .btn-start { background: #06d6a0; color: #052e22; padding: 18px 32px; font-size: 1.3rem; align-self: center; }
    .name-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .name-btn { background: #3a506b; padding: 16px; font-size: 1.15rem; }
    .name-btn:disabled { opacity: 0.35; }
    .buzzer-btn { width: 100%; flex: 1; min-height: 260px; border-radius: 28px; font-size: 2rem; background: #ef476f; box-shadow: 0 10px 0 #9e1b3b; text-transform: uppercase; }
    .buzzer-btn:disabled { background: #4a5568; box-shadow: none; color: #a0aec0; }
    .phone-opt { background: #118ab2; padding: 18px; font-size: 1.15rem; width: 100%; margin-bottom: 10px; text-align: left; }
    .mode-switch { text-align: right; margin-bottom: 10px; font-size: 0.9rem; }
    .mode-switch a { color: #ffd166; }
  </style>
</head>
<body>
  <div class="container" id="app"></div>
  <script>
    const socket = io();
    const isTV = window.location.pathname.includes('/tv');
    let myName = localStorage.getItem('ny_player_name') || null;
    let currentState = null;

    socket.on('connect', () => { if (!isTV && myName) socket.emit('select_name', myName); });
    socket.on('state', (state) => {
      currentState = state;
      if (!isTV && myName && !state.occupiedNames.includes(myName)) socket.emit('select_name', myName);
      render();
    });

    function selectName(name) {
      myName = name;
      localStorage.setItem('ny_player_name', name);
      socket.emit('select_name', name);
    }

    function render() {
      if (!currentState) return;
      const app = document.getElementById('app');

      if (isTV) {
        let centerHtml = '';
        if (currentState.phase === 'LOBBY' || currentState.phase === 'GAME_OVER') {
          centerHtml = '<button class="btn btn-start" onclick="socket.emit(\'start_game\')">🎄 Начать игру (' + currentState.occupiedNames.length + '/10 в игре)</button>';
        } else if (currentState.phase === 'COUNTDOWN') {
          centerHtml = '<div class="tv-question">Раунд ' + currentState.round + ' из ' + currentState.totalRounds + ': старт через ' + currentState.timer + '...</div>';
        } else if (currentState.currentQuestion) {
          const letters = ['A', 'B', 'C', 'D'];
          const optsHtml = currentState.currentQuestion.options.map((opt, idx) => {
            const isCorrect = currentState.phase === 'RESULT' && idx === currentState.currentQuestion.correct;
            return '<div class="option-card ' + (isCorrect ? 'correct' : '') + '">' + letters[idx] + '. ' + opt + '</div>';
          }).join('');
          centerHtml = '<div class="tv-question"><div style="font-size:1rem;color:#666;margin-bottom:8px;">Раунд ' + currentState.round + ' из ' + currentState.totalRounds + (currentState.phase === 'ANSWERING' ? ' • Осталось ' + currentState.timer + ' сек.' : '') + '</div>' + currentState.currentQuestion.q + '</div><div class="options-grid">' + optsHtml + '</div>';
        }

        const scoresHtml = currentState.players.map(p => {
          const online = currentState.occupiedNames.includes(p);
          const active = currentState.activePlayer === p;
          return '<div class="player-score ' + (online ? 'online' : '') + ' ' + (active ? 'active' : '') + '"><span>' + p + '</span><strong>' + currentState.scores[p] + '</strong></div>';
        }).join('');

        app.innerHTML = '<div class="mode-switch"><a href="/">Режим телефона</a> • <a href="#" onclick="socket.emit(\'skip_round\')">Пропустить вопрос</a> • <a href="#" onclick="socket.emit(\'reset_game\')">Сброс</a></div><div class="ai-host"><span class="ai-badge">🤖 ИИ-Ведущий (Каждый сам за себя)</span>' + currentState.hostMessage + '</div>' + centerHtml + '<div class="leaderboard">' + scoresHtml + '</div>';
        return;
      }

      if (!myName || !currentState.occupiedNames.includes(myName)) {
        const buttons = currentState.players.map(name => {
          const taken = currentState.occupiedNames.includes(name);
          return '<button class="btn name-btn" ' + (taken ? 'disabled' : '') + ' onclick="selectName(\'' + name + '\')">' + name + (taken ? ' (занято)' : '') + '</button>';
        }).join('');
        app.innerHTML = '<div class="mode-switch"><a href="/tv">Открыть режим Телевизора 📺</a></div><h2>Кто ты из компании?</h2><div class="name-grid">' + buttons + '</div>';
        return;
      }

      let phoneContent = '';
      const isBlocked = currentState.blockedPlayers && currentState.blockedPlayers.includes(myName);

      if (currentState.phase === 'ANSWERING' && currentState.activePlayer === myName && currentState.currentQuestion) {
        const letters = ['A', 'B', 'C', 'D'];
        phoneContent = '<h3>Твой ход! Выбери ответ (' + currentState.timer + ' сек.):</h3>' + currentState.currentQuestion.options.map((opt, idx) =>
          '<button class="btn phone-opt" onclick="socket.emit(\'submit_answer\', ' + idx + ')">' + letters[idx] + '. ' + opt + '</button>'
        ).join('');
      } else {
        const canBuzz = currentState.phase === 'BUZZ_OPEN' && !isBlocked;
        let btnText = 'Жди команду на ТВ...';
        if (isBlocked) btnText = '🚫 Ты уже отвечал в этом раунде';
        else if (canBuzz) btnText = '🔥 ЖМИ ПЕРВЫМ!';
        else if (currentState.phase === 'ANSWERING') btnText = 'Отвечает ' + currentState.activePlayer + '...';
        else if (currentState.phase === 'COUNTDOWN') btnText = 'Приготовься: ' + currentState.timer;
        phoneContent = '<button class="btn buzzer-btn" ' + (canBuzz ? '' : 'disabled') + ' onclick="socket.emit(\'buzz\')">' + btnText + '</button>';
      }

      app.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><strong>Игрок: ' + myName + ' (' + currentState.scores[myName] + ' очк.)</strong><a href="#" style="color:#ffd166;font-size:0.9rem;" onclick="localStorage.removeItem(\'ny_player_name\');location.reload();">Сменить имя</a></div><div class="ai-host" style="font-size:1rem;"><span class="ai-badge">🤖 ИИ-Ведущий</span>' + currentState.hostMessage + '</div>' + phoneContent;
    }
  </script>
</body>
</html>`;

app.get('/', (req, res) => res.send(HTML_PAGE));
app.get('/tv', (req, res) => res.send(HTML_PAGE));

io.on('connection', (socket) => {
  broadcastState();

  socket.on('select_name', (name) => {
    if (!PLAYERS.includes(name)) return;
    if (Object.values(state.takenNames).includes(name) && state.takenNames[socket.id] !== name) return;
    state.takenNames[socket.id] = name;
    broadcastState();
  });

  socket.on('start_game', () => {
    if (state.phase === 'LOBBY' || state.phase === 'GAME_OVER') {
      state.round = 0;
      state.scores = Object.fromEntries(PLAYERS.map(n => [n, 0]));
      startNextRound();
    }
  });

  socket.on('skip_round', () => {
    if (state.phase !== 'LOBBY' && state.phase !== 'GAME_OVER') {
      startNextRound();
    }
  });

  socket.on('buzz', () => {
    if (state.phase !== 'BUZZ_OPEN') return;
    const playerName = state.takenNames[socket.id];
    if (!playerName || state.blockedPlayers.includes(playerName)) return;

    state.phase = 'ANSWERING';
    state.activePlayer = playerName;
    state.timer = 15;
    state.hostMessage = '⚡ Первым нажал(а) ' + playerName + '! 15 секунд на ответ!';
    broadcastState();

    countdownInterval = setInterval(() => {
      state.timer -= 1;
      if (state.timer <= 0) {
        clearInterval(countdownInterval);
        handleAnswer(-1);
      } else {
        broadcastState();
      }
    }, 1000);
  });

  socket.on('submit_answer', (optionIndex) => {
    if (state.phase !== 'ANSWERING' || state.takenNames[socket.id] !== state.activePlayer) return;
    clearInterval(countdownInterval);
    handleAnswer(optionIndex);
  });

  function handleAnswer(optionIndex) {
    const isCorrect = optionIndex === state.currentQuestion.correct;
    const currentPlayer = state.activePlayer;

    if (isCorrect) {
      state.phase = 'RESULT';
      state.scores[currentPlayer] += 100;
      state.hostMessage = '🎉 Верно, ' + currentPlayer + '! +100 очков!';
      broadcastState();
      roundTimeout = setTimeout(startNextRound, 4500);
      return;
    }

    state.scores[currentPlayer] = Math.max(0, state.scores[currentPlayer] - 50);
    state.blockedPlayers.push(currentPlayer);
    const activeCount = Object.keys(state.takenNames).length;

    if (state.blockedPlayers.length >= activeCount && activeCount > 0) {
      state.phase = 'RESULT';
      state.hostMessage = '❌ Никто не угадал! Правильный ответ подсвечен зелёным.';
      broadcastState();
      roundTimeout = setTimeout(startNextRound, 4500);
    } else {
      state.phase = 'BUZZ_OPEN';
      state.activePlayer = null;
      const reason = optionIndex === -1 ? 'Время вышло у ' : 'Ошибка у ';
      state.hostMessage = '❌ ' + reason + currentPlayer + ' (-50 очков)! Остальные — ЖМИТЕ ПЕРВЫМИ!';
      broadcastState();
    }
  }

  socket.on('reset_game', () => {
    clearTimers();
    state.phase = 'LOBBY';
    state.round = 0;
    state.scores = Object.fromEntries(PLAYERS.map(n => [n, 0]));
    state.activePlayer = null;
    state.blockedPlayers = [];
    state.currentQuestion = null;
    state.hostMessage = 'Игра сброшена. Готовы к новой битве!';
    broadcastState();
  });

  socket.on('disconnect', () => {
    delete state.takenNames[socket.id];
    broadcastState();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('Server running on port ' + PORT));
