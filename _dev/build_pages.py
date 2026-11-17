#!/usr/bin/env python3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ARROW = ''


def wrap(title, desc, active, main, scripts=None):
    scripts = scripts or []
    tags = "\n    ".join(
        f'<script src="{s}" defer></script>'
        for s in ["js/chrome.js", "js/polish.js", *scripts]
    )
    return f"""<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="{desc}" />
    <title>{title}</title>
    <link rel="icon" href="assets/favicon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter+Tight:wght@400;450;500&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="css/design-system.css?v=8" />
    <link rel="stylesheet" href="css/home.css?v=8" />
  </head>
  <body>
    <div class="noise" aria-hidden="true"></div>
    <a class="sr-only" href="#main">Перейти к содержанию</a>
    <header data-chrome="header" data-active="{active}"></header>
    <main id="main">
{main}
    </main>
    <footer data-chrome="footer"></footer>
    {tags}
  </body>
</html>
"""


def cta(title, btn="Заполнить бриф", href="contact.html"):
    return f"""      <section class="page-cta section--pad-m">
        <div class="container" data-appear>
          <h2 class="display h2 page-cta__title">{title}</h2>
          <a class="btn btn--solid" href="{href}">{btn}</a>
        </div>
      </section>"""


def write(name, html):
    (ROOT / name).write_text(html, encoding="utf-8")
    print("wrote", name)


INDEX = f"""
      <section class="hero">
        <div class="container hero__grid">
          <div class="hero__copy" data-appear="fast">
            <div class="hero__corners">
              <span class="eyebrow">(Дизайн-бюро)</span>
              <span class="eyebrow">Instagram с нуля</span>
              <span class="status"><span class="status__dot" aria-hidden="true"></span> Принимаем проекты</span>
            </div>
            <h1 class="display h1 text-dual hero__title">
              <span class="is-dim">Instagram,</span> который отражает ваш профессиональный уровень
            </h1>
            <p class="hero__lead">Разрабатываем визуальное оформление профиля с нуля</p>
            <div class="actions">
              <a class="btn btn--solid" href="contact.html">Заполнить бриф</a>
              <a class="btn" href="works.html">Смотреть работы</a>
            </div>
          </div>
          <div class="hero__visual" data-appear="slow">
            <span class="ghost-num hero__ghost" aria-hidden="true">01</span>
            <div class="photo photo--45">
              <span class="photo__ph">[ЗАМЕНИТЬ ФОТО]<br />mockup профиля</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--pad-l">
        <div class="container manifesto-wrap" data-appear>
          <p class="manifesto" data-manifesto>
            <span class="word">Не</span>
            <span class="word">просто</span>
            <span class="word">красивая</span>
            <span class="word">лента,</span>
            <span class="word">а</span>
            <span class="word">продуманная</span>
            <span class="word">визуальная</span>
            <span class="word">коммуникация</span>
            <span class="word">специалиста.</span>
          </p>
          <p class="manifesto-note">Instagram для экспертов: от концепции до готового профиля.</p>
        </div>
      </section>

      <section class="section section--cream section--pad-m">
        <div class="container">
          <div class="section__head" data-appear>
            <div>
              <p class="eyebrow">(Задача)</p>
              <h2 class="display h2">Что даёт оформление</h2>
            </div>
          </div>
          <div class="task-grid" data-appear="slow">
            <article class="task-item"><p class="task-item__num">01</p><p class="task-item__text">Формирует профессиональное впечатление о специалисте</p></article>
            <article class="task-item"><p class="task-item__num">02</p><p class="task-item__text">Выстраивает доверие потенциальных клиентов</p></article>
            <article class="task-item"><p class="task-item__num">03</p><p class="task-item__text">Эстетично презентует услуги и процедуры</p></article>
            <article class="task-item"><p class="task-item__num">04</p><p class="task-item__text">Создаёт узнаваемый и целостный образ страницы</p></article>
          </div>
        </div>
      </section>

      <section class="section section--offwhite section--pad-xl">
        <div class="container">
          <div class="section__head" data-appear>
            <div>
              <p class="section-num">01 / 04</p>
              <h2 class="display h2">Что входит в работу</h2>
            </div>
          </div>
          <div class="split" data-appear>
            <div class="split__media">
              <span class="ghost-num split__ghost ghost-num--fill" aria-hidden="true">01</span>
              <div class="photo photo--34"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
            </div>
            <div class="split__copy">
              <p class="eyebrow">(Анализ)</p>
              <h3 class="h3">Анализ и подготовка</h3>
              <p class="lead">Подробный бриф. Изучение направления и целевой аудитории. Определение визуального позиционирования. Подбор референсов.</p>
              <a class="btn" href="services-instagram.html">Что входит в оформление</a>
            </div>
          </div>
          <div class="split split--flip" data-appear="slow">
            <div class="split__media">
              <span class="ghost-num split__ghost" aria-hidden="true">02</span>
              <div class="photo photo--45"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
            </div>
            <div class="split__copy">
              <p class="eyebrow">(Профиль)</p>
              <h3 class="h3">Оформление профиля</h3>
              <p class="lead">Разработка аватарки. Оформление шапки профиля. До 6 обложек актуальных Stories.</p>
              <a class="btn" href="services-instagram.html">Смотреть состав</a>
            </div>
          </div>
          <div class="split" data-appear>
            <div class="split__media">
              <span class="ghost-num split__ghost ghost-num--fill" aria-hidden="true">03</span>
              <div class="photo photo--11"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
            </div>
            <div class="split__copy">
              <p class="eyebrow">(Концепция)</p>
              <h3 class="h3">Визуальная концепция</h3>
              <p class="lead">Цветовая палитра. Типографика. Графические элементы. Единая стилистика профиля.</p>
              <a class="btn" href="services-instagram.html">Перейти к услуге</a>
            </div>
          </div>
          <div class="split split--flip" data-appear="fast">
            <div class="split__media">
              <span class="ghost-num split__ghost" aria-hidden="true">04</span>
              <div class="photo photo--wide"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
            </div>
            <div class="split__copy">
              <p class="eyebrow">(Контент)</p>
              <h3 class="h3">Дизайн контента</h3>
              <p class="lead">Визуал первых 9 публикаций. Обложки Reels. 3 шаблона Stories.</p>
              <a class="btn" href="services-instagram.html">Смотреть состав</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--pad-m">
        <div class="container">
          <div class="section__head" data-appear>
            <div>
              <p class="eyebrow">(Работы)</p>
              <h2 class="display h2">Визуальный подход в проектах</h2>
            </div>
            <p class="lead">Примеры визуального стиля</p>
          </div>
          <div class="works-row" data-appear="slow">
            <a class="work-card" href="work-case.html">
              <div class="photo photo--45"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
              <h3 class="work-card__title">[ЗАМЕНИТЬ] название проекта</h3>
              <p class="work-card__meta">[ЗАМЕНИТЬ] ниша</p>
            </a>
            <a class="work-card" href="work-case.html">
              <div class="photo photo--34"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
              <h3 class="work-card__title">[ЗАМЕНИТЬ] короткое имя</h3>
              <p class="work-card__meta">[ЗАМЕНИТЬ] ниша · тип работы</p>
            </a>
            <a class="work-card" href="work-case.html">
              <div class="photo photo--11"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
              <h3 class="work-card__title">[ЗАМЕНИТЬ] ещё один кейс</h3>
              <p class="work-card__meta">[ЗАМЕНИТЬ]</p>
            </a>
          </div>
          <div class="section-actions" data-appear>
            <a class="btn" href="works.html">Все работы</a>
          </div>
        </div>
      </section>

      <section class="section section--cream section--pad-l">
        <div class="container">
          <div class="section__head" data-appear>
            <div>
              <p class="eyebrow">(Процесс)</p>
              <h2 class="display h2">От идеи до готового профиля</h2>
            </div>
          </div>
          <div class="process-rows" data-appear>
            <div class="process-row"><span class="process-row__num">01</span><div><p class="process-row__title">Брифинг</p><p class="process-row__text">Знакомство с проектом, задачами и пожеланиями.</p></div></div>
            <div class="process-row"><span class="process-row__num">02</span><div><p class="process-row__title">Анализ</p><p class="process-row__text">Изучение направления и подбор референсов.</p></div></div>
            <div class="process-row"><span class="process-row__num">03</span><div><p class="process-row__title">Концепция</p><p class="process-row__text">Разработка визуального направления.</p></div></div>
            <div class="process-row"><span class="process-row__num">04</span><div><p class="process-row__title">Согласование</p><p class="process-row__text">Обсуждение и утверждение концепции.</p></div></div>
            <div class="process-row"><span class="process-row__num">05</span><div><p class="process-row__title">Дизайн</p><p class="process-row__text">Создание всех согласованных элементов.</p></div></div>
            <div class="process-row"><span class="process-row__num">06</span><div><p class="process-row__title">Передача</p><p class="process-row__text">Предоставление готовых материалов.</p></div></div>
          </div>
        </div>
      </section>

      <section class="section section--pad-s">
        <div class="container" data-appear>
          <div class="section__head">
            <div>
              <p class="eyebrow">(Стоимость)</p>
              <h2 class="display h2">Стоимость</h2>
            </div>
          </div>
          <article class="price-panel">
            <p class="eyebrow">(Тариф)</p>
            <h3 class="h3 price-panel__name">Комплексное оформление Instagram с нуля</h3>
            <p class="price-panel__amount">15&nbsp;000&nbsp;₽</p>
            <a class="btn" href="contact.html">Обсудить</a>
            <ul class="price-panel__list">
              <li><span>01</span><span>Анализ и брифинг</span></li>
              <li><span>02</span><span>Разработка визуальной концепции</span></li>
              <li><span>03</span><span>Оформление профиля</span></li>
              <li><span>04</span><span>До 6 обложек Highlights</span></li>
              <li><span>05</span><span>Визуал первых 9 публикаций</span></li>
              <li><span>06</span><span>Обложки Reels</span></li>
              <li><span>07</span><span>3 шаблона Stories</span></li>
            </ul>
          </article>
        </div>
      </section>

      <section class="section section--pad-m">
        <div class="container" data-appear="slow">
          <div class="extra-banner">
            <div>
              <p class="eyebrow">(Дополнительно)</p>
              <h2 class="h3">Визуальная система для дальнейшего ведения</h2>
              <p class="lead">Чтобы ваш Instagram всегда сохранял единый стиль. Если вы планируете вести страницу сами или передать её SMM-специалисту, мы можем дополнительно разработать комплект редактируемых шаблонов.</p>
            </div>
            <a class="btn" href="services-templates.html">Обсудить комплект</a>
          </div>
        </div>
      </section>

      <section class="section final section--pad-xl">
        <div class="container" data-appear>
          <h2 class="display h1 final__title">Начнём?</h2>
          <p class="final__text">Ваш профиль — первое впечатление о вашем профессионализме. Мы начинаем с изучения вашего проекта, подробно разбираем пожелания и задачи, разрабатываем визуальную концепцию и согласовываем её с вами.</p>
          <a class="btn btn--solid" href="contact.html">Заполнить бриф</a>
        </div>
        <div class="marquee" aria-hidden="true">
          <div class="marquee__track">
            <span>IAM. design bureau · Instagram с нуля · Визуальная концепция · Дизайн профиля ·</span>
            <span>IAM. design bureau · Instagram с нуля · Визуальная концепция · Дизайн профиля ·</span>
          </div>
        </div>
      </section>
"""

write(
    "index.html",
    wrap(
        "IAM. design bureau — Instagram, который отражает ваш уровень",
        "IAM. design bureau — визуальное оформление Instagram с нуля для экспертов.",
        "",
        INDEX,
    ),
)

write(
    "404.html",
    wrap(
        "Страница не найдена — IAM.",
        "Страница не найдена.",
        "",
        f"""
      <section class="page-hero">
        <div class="container" data-appear>
          <p class="eyebrow">(404)</p>
          <h1 class="display h1 page-hero__title">Здесь пусто</h1>
          <p class="page-hero__lead">Такой страницы нет. Вернитесь на главную или заполните бриф.</p>
          <div class="page-hero__actions">
            <a class="btn btn--solid" href="index.html">На главную</a>
            <a class="btn" href="contact.html">Заполнить бриф</a>
          </div>
        </div>
      </section>
""",
    ),
)

# Remaining pages abbreviated builders
PAGES = {
    "services-instagram.html": (
        "Instagram с нуля — IAM. design bureau",
        "Комплексное оформление Instagram с нуля, 15 000 ₽.",
        "services",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Услуга)</p>
        <h1 class="display h1 page-hero__title">Instagram с нуля</h1>
        <p class="page-hero__lead">Комплексное оформление. Разработка визуальной концепции и дизайн профиля.</p>
        <p class="service-card__price">15&nbsp;000&nbsp;₽</p>
        <div class="page-hero__actions">
          <a class="btn btn--solid" href="contact.html">Заполнить бриф</a>
          <a class="btn" href="services.html">Все услуги</a>
        </div>
      </div></section>
      <section class="section section--cream section--pad-l"><div class="container" data-appear>
        <div class="content-block"><h2 class="content-block__title">Для кого подходит</h2><p class="lead">[ЗАМЕНИТЬ] в КП пример только косметолог</p></div>
        <div class="content-block"><h2 class="content-block__title">Что входит</h2>
          <div class="process-rows">
            <div class="process-row"><span class="process-row__num">01</span><div><p class="process-row__title">Анализ и подготовка</p><p class="process-row__text">Подробный бриф. Изучение направления и целевой аудитории. Определение визуального позиционирования. Подбор референсов.</p></div></div>
            <div class="process-row"><span class="process-row__num">02</span><div><p class="process-row__title">Оформление профиля</p><p class="process-row__text">Разработка аватарки. Оформление шапки профиля. До 6 обложек актуальных Stories.</p></div></div>
            <div class="process-row"><span class="process-row__num">03</span><div><p class="process-row__title">Визуальная концепция</p><p class="process-row__text">Цветовая палитра. Типографика. Графические элементы. Единая стилистика профиля.</p></div></div>
            <div class="process-row"><span class="process-row__num">04</span><div><p class="process-row__title">Дизайн контента</p><p class="process-row__text">Визуал первых 9 публикаций. Обложки Reels. 3 шаблона Stories.</p></div></div>
          </div>
        </div>
        <div class="content-block"><h2 class="content-block__title">Что получите в результате</h2><p class="lead">Профиль с единой визуальной концепцией: аватарка, шапка, обложки Highlights, первые 9 публикаций, обложки Reels и 3 шаблона Stories.</p></div>
      </div></section>
"""
        + cta("Заказать оформление"),
        [],
    ),
    "services-templates.html": (
        "Система шаблонов — IAM. design bureau",
        "Редактируемые шаблоны для ведения Instagram.",
        "services",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Услуга)</p>
        <h1 class="display h1 page-hero__title">Визуальная система для дальнейшего ведения</h1>
        <p class="page-hero__lead">Чтобы ваш Instagram всегда сохранял единый стиль. Если вы планируете вести страницу сами или передать её SMM-специалисту, мы можем дополнительно разработать комплект редактируемых шаблонов.</p>
        <div class="page-hero__actions"><a class="btn btn--solid" href="contact.html">Обсудить комплект</a></div>
      </div></section>
      <section class="section section--pad-m"><div class="container split-page" data-appear>
        <div><h2 class="content-block__title">Возможный состав</h2><ul class="bullet-list"><li>Информационные публикации</li><li>Экспертные посты</li><li>Карусели</li><li>Услуги и процедуры</li><li>Отзывы клиентов</li><li>Stories: анонсы, новости, экспертный контент</li><li>Обложки Reels</li></ul></div>
        <div><h2 class="content-block__title">В результате вы получите</h2><ul class="bullet-list"><li>Готовую систему шаблонов в едином стиле</li><li>Редактируемые макеты для самостоятельного использования</li><li>Возможность создавать публикации без дизайна с нуля</li><li>Сохранение целостности профиля независимо от того, кто ведёт страницу</li><li>Основу для дальнейшего развития визуальной коммуникации</li></ul><p class="lead">Состав и стоимость комплекта определяются индивидуально.</p></div>
      </div></section>
"""
        + cta("Соберём комплект под ваш профиль", "Обсудить комплект"),
        [],
    ),
    "works.html": (
        "Работы — IAM. design bureau",
        "Работы дизайн-бюро IAM.",
        "works",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Работы)</p><h1 class="display h1 page-hero__title">Работы</h1>
        <p class="page-hero__lead">Примеры визуального стиля в проектах бюро.</p>
      </div></section>
      <section class="section section--pad-l"><div class="container">
        <div class="filters" data-works-filter data-appear>
          <button class="filter-btn is-active" type="button" data-filter="all">Все</button>
          <button class="filter-btn" type="button" data-filter="beauty">Красота и здоровье</button>
          <button class="filter-btn" type="button" data-filter="sport">Спорт</button>
          <button class="filter-btn" type="button" data-filter="photo">Фото</button>
          <button class="filter-btn" type="button" data-filter="fashion">Fashion</button>
        </div>
        <p class="eyebrow">[ЗАМЕНИТЬ] уточнить фильтры при необходимости</p>
        <div class="works-row" data-appear="slow">
          <a class="work-card" href="work-case.html" data-work-card data-niche="beauty"><div class="photo photo--45"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h2 class="work-card__title">[ЗАМЕНИТЬ] название проекта</h2><p class="work-card__meta">[ЗАМЕНИТЬ] ниша</p></a>
          <a class="work-card" href="work-case.html" data-work-card data-niche="sport"><div class="photo photo--34"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h2 class="work-card__title">[ЗАМЕНИТЬ] короткое имя</h2><p class="work-card__meta">[ЗАМЕНИТЬ] ниша · тип работы</p></a>
          <a class="work-card" href="work-case.html" data-work-card data-niche="fashion"><div class="photo photo--wide"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h2 class="work-card__title">[ЗАМЕНИТЬ] ещё один кейс</h2><p class="work-card__meta">[ЗАМЕНИТЬ]</p></a>
        </div>
      </div></section>
"""
        + cta("Хотите такой же уровень визуала"),
        ["js/works-filter.js"],
    ),
    "work-case.html": (
        "Кейс — IAM. design bureau",
        "Кейс IAM. design bureau.",
        "works",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Кейс)</p><h1 class="display h1 page-hero__title">[ЗАМЕНИТЬ] название</h1>
        <p class="page-hero__lead">[ЗАМЕНИТЬ] ниша · что делали · срок</p>
      </div></section>
      <section class="section section--pad-m"><div class="container split-page" data-appear>
        <div>
          <div class="content-block"><h2 class="content-block__title">Задача</h2><p class="lead">[ЗАМЕНИТЬ]</p></div>
          <div class="content-block"><h2 class="content-block__title">Решение</h2><p class="lead">[ЗАМЕНИТЬ]</p></div>
          <div class="content-block"><h2 class="content-block__title">Результат</h2><p class="lead">[ЗАМЕНИТЬ]</p></div>
          <div class="content-block"><h2 class="content-block__title">Отзыв</h2><p class="lead">[ЗАМЕНИТЬ]</p></div>
        </div>
        <div class="photo photo--45"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div>
      </div></section>
      <section class="section section--pad-s"><div class="container actions">
        <a class="btn" href="works.html">Все работы</a>
        <a class="btn btn--solid" href="contact.html">Заполнить бриф</a>
      </div></section>
""",
        [],
    ),
    "process.html": (
        "Как мы работаем — IAM. design bureau",
        "Этапы работы IAM. design bureau.",
        "process",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Процесс)</p><h1 class="display h1 page-hero__title">Как мы работаем</h1>
        <p class="page-hero__lead">От идеи до готового профиля — шесть этапов.</p>
      </div></section>
      <section class="section section--pad-l"><div class="container" data-appear>
        <div class="process-rows">
          <div class="process-row"><span class="process-row__num">01</span><div><p class="process-row__title">Брифинг</p><p class="process-row__text">Знакомство с проектом, задачами и пожеланиями.</p></div></div>
          <div class="process-row"><span class="process-row__num">02</span><div><p class="process-row__title">Анализ</p><p class="process-row__text">Изучение направления и подбор референсов.</p></div></div>
          <div class="process-row"><span class="process-row__num">03</span><div><p class="process-row__title">Концепция</p><p class="process-row__text">Разработка визуального направления.</p></div></div>
          <div class="process-row"><span class="process-row__num">04</span><div><p class="process-row__title">Согласование</p><p class="process-row__text">Обсуждение и утверждение концепции.</p></div></div>
          <div class="process-row"><span class="process-row__num">05</span><div><p class="process-row__title">Дизайн</p><p class="process-row__text">Создание всех согласованных элементов.</p></div></div>
          <div class="process-row"><span class="process-row__num">06</span><div><p class="process-row__title">Передача</p><p class="process-row__text">Предоставление готовых материалов.</p></div></div>
        </div>
      </div></section>
      <section class="section section--cream section--pad-m"><div class="container split-page" data-appear>
        <div><h2 class="content-block__title">Что понадобится от вас</h2><p class="lead">[ЗАМЕНИТЬ]</p></div>
        <div><h2 class="content-block__title">Правила работы</h2><p class="lead">[ЗАМЕНИТЬ] коммуникация, правки, оплата, сроки, передача файлов</p></div>
      </div></section>
"""
        + cta("Готовы начать работу"),
        [],
    ),
    "pricing.html": (
        "Стоимость — IAM. design bureau",
        "Стоимость оформления Instagram в IAM.",
        "pricing",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Стоимость)</p><h1 class="display h1 page-hero__title">Стоимость</h1>
        <p class="page-hero__lead">Тариф на комплексное оформление Instagram с нуля.</p>
      </div></section>
      <section class="section section--pad-m"><div class="container" data-appear>
        <article class="price-panel">
          <p class="eyebrow">(Тариф)</p>
          <h2 class="h3 price-panel__name">Комплексное оформление Instagram с нуля</h2>
          <p class="price-panel__amount">15&nbsp;000&nbsp;₽</p>
          <a class="btn" href="contact.html">Обсудить</a>
          <ul class="price-panel__list">
            <li><span>01</span><span>Анализ и брифинг</span></li>
            <li><span>02</span><span>Разработка визуальной концепции</span></li>
            <li><span>03</span><span>Оформление профиля</span></li>
            <li><span>04</span><span>До 6 обложек Highlights</span></li>
            <li><span>05</span><span>Визуал первых 9 публикаций</span></li>
            <li><span>06</span><span>Обложки Reels</span></li>
            <li><span>07</span><span>3 шаблона Stories</span></li>
          </ul>
        </article>
        <div class="extra-banner">
          <div><p class="eyebrow">(Дополнительно)</p><h2 class="h3">Система шаблонов</h2><p class="lead">Стоимость определяется индивидуально.</p></div>
          <a class="btn" href="services-templates.html">Обсудить комплект</a>
        </div>
        <p class="eyebrow">[ЗАМЕНИТЬ] условия оплаты</p>
      </div></section>
"""
        + cta("Рассчитаем задачу под ваш запрос"),
        [],
    ),
    "about.html": (
        "О бюро — IAM. design bureau",
        "О дизайн-бюро IAM.",
        "about",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(О бюро)</p><h1 class="display h1 page-hero__title">О бюро</h1>
        <p class="page-hero__lead">Создаём визуал, который работает на образ вашего бренда.</p>
      </div></section>
      <section class="section section--pad-l"><div class="container" data-appear>
        <p class="lead about-lead">Наша цель — создать оформление, которое отражает ваш профессиональный уровень. Мы начинаем с изучения проекта, разбираем пожелания и задачи, разрабатываем визуальную концепцию и согласовываем её с вами.</p>
      </div></section>
      <section class="section section--cream section--pad-m"><div class="container">
        <div class="section__head" data-appear>
          <div><p class="eyebrow">(Команда)</p><h2 class="display h2">Команда</h2></div>
          <p class="eyebrow">[ЗАМЕНИТЬ] имена, роли, фото</p>
        </div>
        <div class="team-grid" data-appear="slow">
          <article class="team-card"><div class="photo photo--11"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h3 class="team-card__name">[ЗАМЕНИТЬ] имя</h3><p class="team-card__role">[ЗАМЕНИТЬ] роль</p></article>
          <article class="team-card"><div class="photo photo--34"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h3 class="team-card__name">[ЗАМЕНИТЬ] имя</h3><p class="team-card__role">[ЗАМЕНИТЬ] роль</p></article>
          <article class="team-card"><div class="photo photo--45"><span class="photo__ph">[ЗАМЕНИТЬ ФОТО]</span></div><h3 class="team-card__name">[ЗАМЕНИТЬ] имя</h3><p class="team-card__role">[ЗАМЕНИТЬ] роль</p></article>
        </div>
      </div></section>
"""
        + cta("Давайте познакомимся через бриф"),
        [],
    ),
    "faq.html": (
        "Вопросы и ответы — IAM. design bureau",
        "FAQ IAM. design bureau.",
        "faq",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(FAQ)</p><h1 class="display h1 page-hero__title">Вопросы и ответы</h1>
      </div></section>
      <section class="section section--pad-m"><div class="container" data-appear>
        <div class="faq-list">
          <details class="faq-item"><summary>Что нужно от меня?</summary><div class="faq-item__body">Мы начинаем с подробного брифа: знакомимся с проектом, задачами и пожеланиями.</div></details>
          <details class="faq-item"><summary>Как проходит работа?</summary><div class="faq-item__body">Брифинг → Анализ → Концепция → Согласование → Дизайн → Передача.</div></details>
          <details class="faq-item"><summary>Можно ли вести профиль самостоятельно после оформления?</summary><div class="faq-item__body">Да. Если вы планируете вести страницу сами или передать её SMM-специалисту, мы можем разработать комплект редактируемых шаблонов.</div></details>
          <details class="faq-item"><summary>Сколько занимает работа?</summary><div class="faq-item__body">[ЗАМЕНИТЬ]</div></details>
          <details class="faq-item"><summary>Сколько правок включено?</summary><div class="faq-item__body">[ЗАМЕНИТЬ]</div></details>
          <details class="faq-item"><summary>Как происходит оплата?</summary><div class="faq-item__body">[ЗАМЕНИТЬ]</div></details>
          <details class="faq-item"><summary>Можно ли заказать только часть работы?</summary><div class="faq-item__body">[ЗАМЕНИТЬ]</div></details>
        </div>
      </div></section>
"""
        + cta("Остались вопросы — напишите в брифе"),
        [],
    ),
    "contact.html": (
        "Заполнить бриф — IAM. design bureau",
        "Форма брифа IAM. design bureau.",
        "contact",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Контакты)</p><h1 class="display h1 page-hero__title">Заполнить бриф</h1>
        <p class="page-hero__lead">Расскажите о проекте — мы свяжемся и обсудим задачи.</p>
      </div></section>
      <section class="section section--pad-l"><div class="container contact-layout">
        <div data-appear>
          <div class="form-success" data-brief-success tabindex="-1">
            <p class="eyebrow">(Отправлено)</p>
            <h2 class="h3">Спасибо. Мы напишем вам в течение [ЗАМЕНИТЬ].</h2>
            <a class="btn" href="index.html">На главную</a>
          </div>
          <form class="brief-form" data-brief-form novalidate>
            <div class="form-field"><label for="name">Имя</label><input id="name" name="name" type="text" autocomplete="name" data-required /><span class="form-error">Как к вам обращаться?</span></div>
            <div class="form-field"><label for="instagram">Ник в Instagram</label><input id="instagram" name="instagram" type="text" placeholder="@username" data-required /><span class="form-error">Нужен ник в Instagram</span></div>
            <div class="form-field"><label for="sphere">Сфера деятельности</label><input id="sphere" name="sphere" type="text" data-required /><span class="form-error">Укажите сферу</span></div>
            <div class="form-field"><label for="need">Что нужно</label><select id="need" name="need" data-required><option value="">Выберите вариант</option><option>Instagram с нуля</option><option>Система шаблонов</option><option>Другое</option></select><span class="form-error">Выберите, что нужно</span></div>
            <div class="form-field"><label for="refs">Ссылки на референсы</label><textarea id="refs" name="refs"></textarea></div>
            <div class="form-field"><label for="deadline">Желаемые сроки</label><input id="deadline" name="deadline" type="text" /></div>
            <div class="form-field"><label for="contact">Контакт для связи (Telegram / WhatsApp / e-mail)</label><input id="contact" name="contact" type="text" data-required /><span class="form-error">Куда написать?</span></div>
            <button class="btn btn--solid" type="submit">Отправить</button>
          </form>
        </div>
        <aside class="aside-box" data-appear="slow">
          <p class="eyebrow">(Связь)</p>
          <a href="https://www.instagram.com/iamdsgn_/" target="_blank" rel="noopener noreferrer">Instagram @iamdsgn_</a>
          <span>[ЗАМЕНИТЬ] мессенджер</span>
          <span>[ЗАМЕНИТЬ] e-mail</span>
        </aside>
      </div></section>
""",
        ["js/brief-form.js"],
    ),
}

for name, (title, desc, active, main, scripts) in PAGES.items():
    write(name, wrap(title, desc, active, main, scripts))

# ensure services.html from earlier is fine; rebuild it too
write(
    "services.html",
    wrap(
        "Услуги — IAM. design bureau",
        "Услуги IAM. design bureau: Instagram с нуля и система шаблонов.",
        "services",
        f"""
      <section class="page-hero"><div class="container" data-appear>
        <p class="eyebrow">(Услуги)</p><h1 class="display h1 page-hero__title">Услуги</h1>
        <p class="page-hero__lead">Визуальное оформление Instagram и система для дальнейшего ведения профиля.</p>
      </div></section>
      <section class="section section--pad-m"><div class="container">
        <div class="service-cards" data-appear>
          <article class="service-card">
            <h2 class="service-card__name">Instagram с нуля</h2>
            <p class="service-card__text">Комплексное оформление: концепция и дизайн профиля</p>
            <p class="service-card__price">15&nbsp;000&nbsp;₽</p>
            <a class="btn" href="services-instagram.html">Перейти к услуге</a>
          </article>
          <article class="service-card service-card--alt">
            <p class="eyebrow">(Дополнительно)</p>
            <h2 class="service-card__name">Система шаблонов</h2>
            <p class="service-card__text">Редактируемые макеты для самостоятельного ведения профиля</p>
            <p class="service-card__price">Стоимость определяется индивидуально</p>
            <a class="btn" href="services-templates.html">Обсудить комплект</a>
          </article>
        </div>
        <p class="eyebrow" data-appear>[ЗАМЕНИТЬ] другие услуги</p>
      </div></section>
"""
        + cta("Готовы обсудить задачу"),
    ),
)

# append utility CSS if missing
css = ROOT / "css" / "home.css"
extra = """
.price-panel__name { max-width: 16ch; margin-top: 0.75rem; }
.page-cta__title { margin-bottom: 1.5rem; }
.split__copy .h3 { margin-top: 0.75rem; }
.split__copy .lead { margin: 1rem 0 1.5rem; }
.section__head .h2 { margin-top: 0.75rem; }
.extra-banner .h3 { margin-top: 0.75rem; max-width: 18ch; }
.extra-banner .lead { margin-top: 1rem; }
.about-lead { max-width: 40rem; font-size: clamp(1.2rem, 2.4vw, 1.75rem); line-height: 1.45; color: var(--fg); }
.extra-banner { margin-top: 2.5rem; }
.service-card__price { margin-top: 0.35rem; }
"""
text = css.read_text(encoding="utf-8")
if ".page-cta__title" not in text:
    css.write_text(text + "\n" + extra, encoding="utf-8")

print("build complete")
