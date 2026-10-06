# Progress

## 2026-10-05 — project start

Authorized scope: create a new independent demo at `D:\projects\Kaffeehaus-Meuschau`. Database, Prisma, Neon, CMS and CRM are intentionally excluded. Deployment and push are not authorized.

Planned milestone: German responsive presentation demo using the six approved venue photographs, typed local content, independent design, honest demo form, adapted menu concept, noindex technical SEO and reproducible QA.

## 2026-10-05 — presentation demo implemented

- Созданы 11 публичных маршрутов, API demo-form, robots, sitemap и web manifest.
- Реализован независимый `Saale-Salon` design system, responsive navigation, event-first positioning, menu concept и честная demo-форма без отправки/хранения.
- Шесть реальных фото клиента зарегистрированы в asset manifest; вымышленные фото, цены, отзывы, часы и оснащение не добавлялись.
- Типизированный local repository готов к замене на Prisma/Neon repository в отдельной фазе.
- Пройдено: Prettier, TypeScript, ESLint, 7 unit/component tests, 10 Playwright tests desktop/mobile, axe без serious/critical violations, production build и smoke-проверка маршрутов/noindex.
- Lighthouse 13.5.0 mobile: Performance 91–94 в двух прогонах (финальный 91), Accessibility 100, Best Practices 100, SEO 69; в финальном прогоне FCP 1,1 s, LCP 2,1 s, CLS 0. SEO снижен ожидаемо, потому что demo сознательно закрыто `noindex`.
- `npm audit --omit=dev`: 0 vulnerabilities. Полный audit показывает 5 high только в dev-цепочке ESLint (`fast-glob`/`micromatch`/`braces`); предлагаемый npm forced fix требует отката `eslint-config-next`, поэтому не применён.
- Локальный Node.js 22.14 ниже project engine `>=22.19`; Lighthouse успешно запущен через временный Node.js 24.21.0. Для дальнейшей разработки рекомендован Node.js 24 LTS.
- Выполнен визуальный review главной, Wochenendcafé/menu и формы на desktop/mobile; screenshots сохраняются в ignored `artifacts/previews` и не удаляются Playwright-очисткой `test-results`.

Не выполнялись: deployment, push, production publication, DB/CRM/CMS, analytics и реальная e-mail-отправка.

## 2026-10-05 — presentation polish

- Главная, mobile navigation, Wochenendcafé и путь к заявке повторно проверены во встроенном браузе при viewport 390 px; horizontal overflow нет.
- Из формы и схемы удалён неподтверждённый верхний предел `250` гостей.
- Добавлены безопасные JSON-LD `WebSite`, навигация и `BreadcrumbList`; неподтверждённые business-данные не добавлены.
- В mobile navigation добавлен `aria-current` для текущей страницы.

## 2026-10-06 — content enrichment

- Полностью сопоставлены текущие тексты с клиентским Grundkonzept от 25.09.2026 и перепиской от 02.10.2026.
- Расширен немецкий контент главной, страниц семинаров, мероприятий, помещений, цен, Wochenendcafé, FAQ и заявки.
- Добавлены целевые группы, сценарии использования, этапы запроса и вопросы планирования; формулировки усилены для локального поиска по Merseburg-Meuschau без keyword stuffing.
- Неподтверждённые техника, catering, использование кухни и двора, цены, доступность, парковка, часы и правила не превращены в обещания. Концепты Brunch, Kochabende и Weinverkostungen обозначены как находящиеся в разработке.
- Реестр источников дополнен картой происхождения публичного контента; обнаруженное расхождение `Saalehaus` / `Kaffeehaus` внесено в открытые вопросы.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 7 unit/component tests, 10 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. Обновлённые главная, Seminare, Feiern, Räume, Wochenendcafé, FAQ и Anfrage просмотрены во встроенном браузере; горизонтального overflow нет. Lighthouse mobile для главной: Performance 93, Accessibility 100, Best Practices 100, SEO 69, FCP 1,1 s, LCP 2,7 s, CLS 0. SEO остаётся ожидаемо сниженным из-за обязательного `noindex` демо. Deployment, push и production publication не выполнялись.

## 2026-10-06 — homepage conversion path

- На главной добавлен самостоятельный блок из трёх шагов: передача исходных данных, личное согласование рамок и знакомство с помещениями.
- Добавлено FAQ-превью из четырёх подтверждённых ответов со ссылкой на полную FAQ-страницу; неподтверждённые ответы в превью не попадают.
- Текст подчёркивает квалифицированную персональную заявку и не создаёт ложного впечатления автоматической резервации или гарантированной доступности даты.
- Для новых блоков добавлены самостоятельные responsive-стили и e2e-проверки их присутствия на главной.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 7 unit/component tests, 10 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. Во встроенном браузере проверены композиция обоих блоков, отсутствие горизонтального overflow и раскрытие FAQ. Lighthouse mobile для обновлённой главной: Performance 95, Accessibility 100, Best Practices 100, SEO 69, FCP 1,0 s, LCP 2,5 s, CLS 0. SEO остаётся ожидаемо сниженным из-за обязательного `noindex` демо. Deployment, push и production publication не выполнялись.

## 2026-10-06 — product voice and qualified inquiry

- Публичные тексты переведены с языка demo/концепции на язык практически готовой площадки; единая честная граница — мероприятия с весны 2027 года.
- Обновлены главная, editorial pages, Wochenendcafé, FAQ, Anfrage, footer, manifest, legal placeholders и 404; слова `Demo`, `Präsentationsmodus` и `Präsentationsentwurf` удалены из публичного UI.
- Форма расширена полями типа и даты мероприятия, продолжительности, количества гостей, техники, питания, использования двора, контакта и сообщения.
- Введены общие типизированные списки допустимых значений для UI и Zod-валидации; неизвестные значения отклоняются.
- После проверки создаётся заполненное письмо для `info@kaffeehaus-meuschau.de`. Отправка происходит только после подтверждения пользователем в почтовой программе; база данных и серверная почта не подключались.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 8 unit/component tests, 10 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. Во встроенном браузере проверены отсутствие публичных demo-формулировок, адаптивная компоновка новых полей, полный сценарий валидации и содержимое `mailto:` со сроком, техникой, питанием и двором. Lighthouse mobile для главной: Performance 93, Accessibility 100, Best Practices 100, SEO 69, FCP 1,1 s, LCP 2,7 s, CLS 0. SEO остаётся ожидаемо сниженным из-за обязательного `noindex` демо. Deployment, push и production publication не выполнялись.
