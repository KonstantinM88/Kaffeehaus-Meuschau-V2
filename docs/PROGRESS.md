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

## 2026-10-06 — responsive KM brand mark and device icons

- Клиентский KM-знак обрезан по фактическому содержимому и конвертирован в WebP 480×304, 768×486 и 1200×760 с чёрным фоном.
- Все текстовые `KM` placeholders в editorial-блоках заменены responsive `<picture>` с lazy loading.
- Созданы favicon 32×32, Apple Touch Icon 180×180, PWA 192×192/512×512 и отдельная maskable 512×512 версия.
- Иконки подключены через Next.js metadata и web manifest; старый временный SVG удалён.
- Добавлен воспроизводимый скрипт `scripts/process-brand-logo.mjs`; все производные файлы зарегистрированы в asset manifest с SHA-256.

Проверено локально: decoding и точные размеры всех производных assets, Prettier, `git diff --check`, TypeScript, ESLint без предупреждений, 8 unit/component tests, 12 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. E2E отдельно подтверждает выбор WebP 1200 px на desktop и 480 px на mobile, ответы всех icon routes и maskable icon в manifest. Во встроенном браузере при ширине 740 px фактически загружен вариант 768×486, старых `KM` placeholders нет, горизонтального overflow нет; metadata содержит favicon 32/192/512 и Apple Touch Icon. Deployment, push и production publication не выполнялись.

## 2026-10-06 — corrected future header logo

- В переданном широком логотипе исправлено написание названия на `Meuschau` с сохранением чёрно-золотого орнаментального направления и панорамы.
- Сохранены PNG-мастер 3840×1280 и оптимизированная WebP-версия 2400×800; оба файла зарегистрированы в asset manifest с SHA-256.
- Добавлен воспроизводимый скрипт `scripts/prepare-header-logo.mjs` для подготовки производных файлов из утверждённого исходника.
- Логотип подготовлен для будущей замены хедера, но в текущий интерфейс на этом этапе не подключался.

Проверено локально: визуальная читаемость точного написания `KAFFEEHAUS Meuschau`, decoding, форматы и размеры обоих файлов. Deployment, push и production publication не выполнялись.

## 2026-10-06 — responsive header logo integration

- Текстовый логотип в хедере заменён исправленным чёрно-золотым знаком `Kaffeehaus Meuschau`.
- Подготовлены WebP 480×160, 960×320 и 2400×800; браузер выбирает подходящий размер через `srcset`/`sizes` для mobile, tablet, desktop и экранов с высокой плотностью пикселей.
- Зарезервировано корректное соотношение сторон, добавлены доступное название ссылки и alt-текст; высота хедера согласована с новым знаком без изменения footer-логотипа.
- E2E-проверка расширена: контролирует загрузку header logo и доступность всех WebP-маршрутов.

Проверено локально: decoding и точные размеры PNG/WebP, Prettier, `git diff --check`, TypeScript, ESLint, 8 unit/component tests, 12 Playwright tests desktop/mobile, axe без serious/critical нарушений и production build. Во встроенном браузере проверены ширины 390, 740 и 1440 px: responsive WebP загружается, desktop/mobile navigation сохраняется и горизонтального overflow нет. Lighthouse mobile для главной: Performance 90, Accessibility 100, Best Practices 100, SEO 69, FCP 1,1 s, LCP 2,7 s, CLS 0; SEO остаётся ожидаемо сниженным из-за обязательного `noindex`. Deployment, push и production publication не выполнялись.

## 2026-10-06 — unified dark header styling

- Хедер переведён на единый чёрно-графитовый фон, визуально продолжающий фон логотипа; отдельная прямоугольная плашка больше не читается.
- Навигация получила компактный uppercase sans-serif, латунные active/hover-состояния и согласованный ритм; CTA оформлена в латунной палитре с тёмным контрастным текстом.
- Mobile menu button и раскрывающаяся панель приведены к той же тёмной системе; крупная serif-навигация сохранена как editorial-акцент.
- Высота хедера и hero-offset синхронизированы через `--header-height`: 92 px на desktop и 76 px на mobile.

Проверено локально: Prettier, TypeScript, ESLint, 8 unit/component tests, 12 Playwright tests desktop/mobile, axe без serious/critical нарушений и production build. Во встроенном браузере проверены desktop 1440×900 и mobile 390×844, включая раскрытое меню: navigation/CTA видимы, фон стабилен, горизонтального overflow нет. Lighthouse mobile в двух прогонах: Performance 88–92 (финальный 92), Accessibility 100, Best Practices 100, SEO 69, FCP 1,0 s, LCP 3,0 s, CLS 0. Deployment, push и production publication не выполнялись.

## 2026-10-06 — homepage hero hierarchy

- Переход от тёмного хедера к hero усилен общей чёрно-латунной палитрой и более спокойным градиентом поверх реальной фотографии помещения.
- Kicker теперь сразу называет продукт и место: `Seminar- & Eventlocation · Merseburg · Meuschau`.
- Lead сокращён до позиционирования и подтверждённых целевых групп; потенциально неоднозначная формулировка `Plätze im Innenbereich` удалена.
- Подтверждённые направление, вместимость и старт мероприятий вынесены в отдельную fact bar; CTA согласованы с новым хедером по шрифту и цвету.
- На mobile fact bar становится частью потока и перестраивается в компактную сетку без перекрытия контента.

Проверено локально: Prettier, TypeScript, ESLint, 8 unit/component tests, 12 Playwright tests desktop/mobile, axe без serious/critical нарушений и production build. Визуально проверены 1440×900, 390×844 и 320×800: основной CTA, вторичная ссылка и все факты видимы, горизонтального overflow нет. Lighthouse mobile: Performance 90, Accessibility 100, Best Practices 100, SEO 69, FCP 1,1 s, LCP 3,0 s, CLS 0; SEO остаётся ожидаемо сниженным из-за обязательного `noindex`. Deployment, push и production publication не выполнялись.

## 2026-10-06 — homepage introduction and three paths

- Intro после hero получил светлый ivory-gradient, латунную типографическую строку и усиленный lead с вертикальным акцентом.
- Заголовок разделён на фактическую и эмоциональную части: `Mehr als ein Café` / `Ein Raum für Menschen`.
- Три сценария переработаны в крупные editorial cards с нумерацией, единым CTA-ритмом и адаптивной компоновкой.
- Основной сценарий `Seminare & Schulungen` выделен тёплым кофейно-ореховым, а не чёрным фоном; две дополнительные карточки остаются светлыми и получают тёмно-оливковое состояние только при hover.
- В коротком описании Wochenendcafé сохранены Frühstück и Brunch как согласованное редакционное направление будущего компактного меню; конкретные блюда и цены пока не заявляются.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 8 unit/component tests, 12 Playwright tests desktop/mobile, axe без serious/critical нарушений и production build. Визуально проверены desktop 1440×900 и mobile 390×844: intro, карточки и их переходы читаются последовательно, горизонтального overflow нет. Светлые поверхности остаются доминирующими, тёмные используются только как функциональные акценты. Lighthouse mobile для главной: Performance 92, Accessibility 100, Best Practices 100, SEO 69; снижение SEO ожидаемо для закрытого от индексации demo. Deployment, push и production publication не выполнялись.

## 2026-10-06 — menu direction clarification

- Frühstück и Brunch возвращены в короткое описание Wochenendcafé на главной как часть будущего предложения выходного дня.
- Зафиксировано разделение: небольшая карта выходного кафе и отдельные предложения фуршетов/питания для семинаров и мероприятий.
- До согласования меню не публикуются вымышленные блюда, цены, граммовки или условия обслуживания.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, production build и отображение обновлённого текста на локальном сервере. Deployment, push и production publication не выполнялись.

## 2026-10-08 — responsive enhanced venue imagery

- Шесть улучшенных PNG сопоставлены с прежними фотографиями помещений и двора и конвертированы в WebP 1448×1086 с удалёнными метаданными.
- Все runtime-ссылки переведены на новые WebP; `next/image` формирует адаптивные `srcset` и `sizes` для desktop и mobile.
- Поскольку обработка заметно меняет отделку, свет и обстановку, изображения честно обозначены как `Visualisierung`; alt-тексты, метаданные и сопровождающие тексты не представляют их как текущее фактическое состояние площадки.
- Источник, статус представления, исходные имена и SHA-256 зафиксированы в asset manifest и content source register.
- После проверки загрузки всех шести замен удалены прежние JPEG и папка `public/uploads/temp` с временными PNG.

Проверено локально: decoding, размеры и SHA-256 всех WebP, отсутствие ссылок на прежние JPEG, Prettier, `git diff --check`, TypeScript, ESLint, 8 unit/component tests, 14 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. Во встроенном браузере проверены `/galerie` при 1440×900 и 390×844: все изображения загружаются, disclosure видим, responsive-источники выбираются и горизонтального overflow нет. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — provisional Speisekarte with opt-in food videos

- Добавлен самостоятельный маршрут `/speisekarte` и пункт `Menü` в desktop/mobile/footer navigation; со страницы Wochenendcafé добавлена прямая ссылка на новую карту.
- Из пользовательского проекта `D:\projects\neue-liebe-v2\neue-liebe-v2` по явному разрешению перенесены шесть подходящих блюд, референсные цены и 18 WebP/WebM-файлов. Runtime, API, БД, админка, бренд и зависимости Neue Liebe не переносились.
- Контент оформлен через типизированный `CafeMenu` и `ContentRepository.getCafeMenu()`, поэтому будущая БД сможет заменить локальный источник без переписывания страницы.
- Реализованы фильтры `Alle / Frühstück & Brunch / Kleine Gerichte / Zum Teilen`, адаптивная editorial-сетка, responsive WebP и запуск WebM только по явному нажатию. Одновременно активно только одно видео.
- Страница использует преимущественно светлые ivory/cream поверхности; глубокий olive применяется локально для активных фильтров и элементов управления.
- Ассортимент и цены маркированы как `Vorläufige Auswahl`, каждое food-изображение — `Beispielabbildung`; Menu/Product JSON-LD намеренно не добавлялся до подтверждения клиента.
- Отдельный блок описывает направления питания мероприятий: Kaffeepause, herzhafter Empfang и individuelles Buffet без вымышленных фиксированных пакетов или цен.
- Источник, права, размеры, байты и SHA-256 каждого перенесённого media asset зарегистрированы в manifest; открытые вопросы дополнены финальным меню, аллергенами, production-правами на медиа и условиями buffet/catering.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 9 unit/component tests, 16 Playwright tests на desktop/mobile, axe без serious/critical нарушений и production build. Responsive preview создан для `/speisekarte` при 1440×1000 и 390×844; фильтры, видео, навигация и отсутствие horizontal overflow проверены. Lighthouse mobile для `/speisekarte`: Performance 92, Accessibility 100, Best Practices 100, SEO 69, FCP 1,0 s, LCP 3,3 s, CLS 0; SEO ожидаемо снижен из-за обязательного `noindex`. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — interactive menu preview on the homepage

- Перед блоком планирования добавлено светлое превью из трёх позиций: Bauernfrühstück, Brezelknusper mit Obazda и Herzhaftes Genussbrett. Оно показывает Frühstück, небольшое блюдо и формат для общего стола, не заменяя полную Speisekarte.
- Контент выбирается из `ContentRepository.getCafeMenu()`; отдельные дублирующие menu-данные или новые зависимости не добавлялись.
- Каждая карточка сохраняет `Beispielabbildung`, весь блок — `Vorläufige Auswahl`, пояснение о предварительных ценах и ссылки на `/speisekarte`.
- WebM не присутствует в DOM и не загружается до нажатия. После действия видео воспроизводится без звука и inline; запуск другой карточки останавливает предыдущую.
- Desktop использует одну крупную и две компактные карточки, mobile — последовательную светлую колонку. После визуальной проверки цена в узких карточках вынесена на отдельную строку, чтобы не пересекаться с длинным названием.

Проверено локально под Node.js 24.19.0: Prettier, `git diff --check`, TypeScript, ESLint, 9 unit/component tests, production build и 16 Playwright tests на desktop/mobile; axe не обнаружил serious/critical нарушений. Отдельно проверены запуск видео, остановка предыдущего ролика, отсутствие horizontal overflow и композиция при desktop и 390×844. Lighthouse mobile для обновлённой главной: Performance 90, Accessibility 100, Best Practices 100, SEO 69, FCP 1,3 s, LCP 3,1 s, CLS 0; SEO ожидаемо снижен из-за обязательного `noindex`. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — phase-one digital Eventplaner

- На главной добавлен трёхэтапный Eventplaner: Anlass/Termin, Dauer/Personenzahl и Verpflegung/Hofbereich/Technik. Справа на desktop и последовательно на mobile обновляется живая сводка.
- `Anfrage übernehmen` переносит только значения из общих типизированных allowlists в `/anfrage`; неизвестные или некорректные URL-параметры отбрасываются.
- Форма заявки стала управляемой, инициализируется переданными параметрами и повторяет сводку перед контактными полями. Существующая локальная валидация и подтверждаемый пользователем `mailto:` сохранены без изменения API-контракта.
- Интерфейс не обещает свободную дату и не называет планирование бронированием. Данные не сохраняются и не отправляются на этапе Eventplaner; реальный календарь, БД, CRM и server-side e-mail остаются вне текущего scope.
- Новых runtime-зависимостей не добавлено. Мобильная и desktop-композиция проверены во встроенном браузере; горизонтального overflow при 390×844 нет.

Проверено локально под Node.js 24.19.0: Prettier, `git diff --check`, TypeScript, ESLint, 11 unit/component tests, production build и 18 Playwright tests на desktop/mobile; axe не обнаружил serious/critical нарушений. Во встроенном браузере проверены заполненный Eventplaner и перенесённая заявка при desktop и 390×844, горизонтального overflow нет. Lighthouse mobile для обновлённой главной: Performance 90, Accessibility 100, Best Practices 100, SEO 69, FCP 1,4 s, LCP 3,2 s, CLS 0; SEO ожидаемо снижен из-за обязательного `noindex`. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — Eventplaner responsive presentation pass

- Исправлен прямой переход на `#eventplaner`: блок учитывает высоту sticky-хедера и больше не скрывает верх заголовка, как на исходном скриншоте небольшого ноутбука.
- Ограничен максимальный размер главного заголовка, увеличена читаемость подписей и значений сводки, уплотнены вертикальные интервалы на коротких desktop-экранах.
- При ширине до 1180 px форма и сводка складываются последовательно; при 760 px поля и управление переходят в одну колонку; для 320–380 px предусмотрены отдельные компактные отступы и подписи шагов.
- Поля каждого двухколоночного шага выровнены по верхней линии: поясняющий текст даты больше не растягивает соседний `select`, подписи совпадают по высоте, а оба элемента управления имеют одинаковую высоту 54 px.
- Добавлен E2E responsive matrix для 320, 390, 768, 1024, 1180, 1181, 1366 и 1920 px. Она проверяет anchor-offset, отсутствие page-level horizontal overflow, правильное положение сводки и симметрию первых двух полей.

Проверено локально под Node.js 24.19.0: Prettier, `git diff --check`, TypeScript, ESLint, 11 unit/component tests, production build и 19 успешных Playwright tests на desktop/mobile; один дублирующий mobile-запуск viewport matrix намеренно пропущен. Axe не обнаружил serious/critical нарушений. Во встроенном браузере визуально проверены 320×800, 768×900, 1366×768 и 1920×1000. Lighthouse mobile: Performance 92, Accessibility 100, Best Practices 100, SEO 69, FCP 1,2 s, LCP 3,1 s, CLS 0; SEO ожидаемо снижен обязательным `noindex`. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — direct inquiry delivery foundation

- Основная форма больше не создаёт `mailto:`-черновик: она отправляет проверенные данные непосредственно в `POST /api/inquiries` и показывает успешную передачу только после положительного результата delivery-adapter.
- Добавлен server-only Nodemailer 10.0.16 и отдельный `src/lib/inquiry-delivery.ts`. Hostinger SMTP настроен через environment (`smtp.hostinger.com`, TLS 465 по умолчанию); адрес посетителя используется в `Reply-To`, HTML экранируется, персональные данные не логируются.
- Безопасный режим `INQUIRY_DELIVERY_MODE=preview` валидирует полный запрос без SMTP-соединения. `.env.local` заполнен demo placeholders и исключён из Git; `.env.example` документирует все необходимые значения. Реальный режим включается только после замены параметров и установки `INQUIRY_DELIVERY_MODE=smtp`.
- Сохранены ограничения origin, payload size, rate limit, honeypot и Zod. БД, CRM, persistent drafts и автоматическое бронирование не добавлялись.
- Обновлены consent/privacy copy, CTA и E2E: посетителю больше не предлагается обязательный переход в почтовую программу; обычный e-mail остаётся альтернативным каналом связи.

Проверено локально под Node.js 24.21.0: production build, TypeScript, ESLint, 13 unit/component tests, 19 успешных Playwright tests desktop/mobile и один намеренный skip viewport matrix. Axe не обнаружил serious/critical нарушений. Тестовый POST вернул `delivery: preview`; SMTP-соединение и реальная отправка не выполнялись. Во встроенном браузере проверены desktop 1440×1000, mobile 390×844 и итоговый status после формы. Lighthouse mobile для `/anfrage`: Performance 86, Accessibility 100, Best Practices 100, SEO 69, FCP 0,9 s, LCP 2,9 s, CLS 0; SEO ожидаемо снижен обязательным `noindex`. `npm audit --omit=dev`: 0 vulnerabilities. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — stable Next.js 16.4 update

- Next.js и `eslint-config-next` обновлены синхронно с 16.3.8 до стабильной 16.4.0; React / React DOM сохранены на актуальной 19.3.0.
- Playwright обновлён с 1.63.0 до 1.64.0, установлен соответствующий Chromium 156 для локального E2E.
- Cache Components, Partial Prefetching и experimental-флаги 16.4 не включались: это отдельная архитектурная миграция, а не безопасное dependency-only обновление существующего приложения.
- TypeScript 7, ESLint 10, jsdom 30 и `@testing-library/jest-dom` 7 оставлены вне этого этапа как major-миграции без найденной production-необходимости.
- Production dependency audit чистый. Полный audit по-прежнему показывает 5 high только в ESLint dev-цепочке из-за `braces 3.0.3`; исправленного релиза нет, а `npm audit fix --force` предлагает несовместимый откат `eslint-config-next` до 14.2.35 и не применялся.

Проверено локально под Node.js 24.21.0: Prettier, `git diff --check`, TypeScript, ESLint, 13 unit/component tests, production build Next.js 16.4.0 с 20 маршрутами и 19 успешных Playwright tests desktop/mobile при одном намеренном skip viewport matrix. Axe не обнаружил serious/critical нарушений. Во встроенном браузере проверены главная на desktop и `/anfrage` при 390×844: интерфейс загружается, форма доступна и горизонтального overflow нет. Deployment, commit, push и production publication не выполнялись.

## 2026-10-08 — desktop courtyard framing

- Для широкой карточки Hofbereich на главной добавлен отдельный desktop-фокус по нижнему краю изображения: в кадре теперь видны столы, стулья и покрытие двора вместо преимущественно верхней части здания.
- Правило действует только от 761 px; mobile сохраняет центральное кадрирование и прежнюю вертикальную композицию.
- E2E главной закрепляет `object-position: 50% 100%` на desktop и `50% 50%` на mobile.

Проверено локально под Node.js 24.21.0: Prettier, `git diff --check`, TypeScript, ESLint, 13 unit/component tests, production build Next.js 16.4.0 и 19 успешных Playwright tests desktop/mobile при одном намеренном skip viewport matrix. Axe не обнаружил serious/critical нарушений. Во встроенном браузере при 1440×900 подтверждены видимые столы, стулья и пол, desktop `object-position: 50% 100%`, отсутствие horizontal overflow; при 390×844 сохранён mobile `50% 50%` без overflow. Deployment, commit, push и production publication не выполнялись.

## 2026-10-09 — LOFT-редизайн «Werkhalle»

- `globals.css` переписан на новой системе токенов (бетон, сталь, медь), все классы, адаптивный контракт Eventplaner 1180/760 px и проверяемые E2E свойства сохранены.
- Self-hosted Archivo variable (`src/app/fonts/`, лицензия OFL рядом) подключён через `next/font/local`; исправлен баг с `font: inherit` на `body`.
- Hero главной: стальное окно 4×3 (mobile 3×2) с последовательным «включением света», факты вынесены в нижнюю шину; хедер и мобильное меню на стали, логотип через `mix-blend-mode: lighten`.
- Сценарии — линия суток вместо псевдонумерации; галерейный тизер в стальной раме; финальный CTA на медной плашке; «27» как отлитая в бетоне цифра.
- Удалены декоративные номера в мобильном меню, галерее, табах Wochenendcafé и форматах буфета; заменены надписи с middle dot на главной.
- Поля планировщика и формы получили фиксированную высоту, чтобы date/select совпадали по высоте с новым шрифтом.
- Fragment-переходы к секциям переведены в точный режим без smooth-анимации при активном `:target`: это сохраняет требуемый отступ Eventplaner под sticky-header после загрузки Archivo.

Проверено локально под Node.js 24.21.0: Prettier, `git diff --check`, TypeScript, ESLint, 13 unit/component tests, production build Next.js 16.4.0 с 20 маршрутами и 19 Playwright tests desktop/mobile при одном намеренном skip viewport matrix. Axe не обнаружил serious/critical нарушений; E2E подтвердил responsive-контракт и отсутствие horizontal overflow на покрытых маршрутах. Интерактивный визуальный обзор 1440/1024/390 px не выполнен, потому что встроенный Browser в текущей сессии недоступен. Deployment, commit, push и production publication не выполнялись.

## 2026-10-09 — scroll-motion «Ein Gang durch die Halle»

- Hero получил сцену `.home-hero__stage`: фото покрывает всю сцену и обрезается до окна через clip-path; на desktop сцена удерживается ~90svh, окно раскрывается на весь зал, переплёт уходит, текст растворяется.
- Галерейный тизер заменён на Rundgang: все шесть визуализаций в стальной раме; на desktop с поддержкой scroll-timeline — закреплённая горизонтальная прогулка (340svh) с глубиной и полосой прогресса, иначе — swipe-лента с scroll-snap и фокусируемой областью.
- Добавлены: полоса прогресса под хедером, прорисовка линии суток и маркеров, трафаретное проявление заголовков, диафрагма и параллакс фото (главная, editorial-страницы, галерея), каскад карточек меню, медная заливка шагов планирования и «27», раскатка финального CTA, отъезд hero на внутренних страницах.
- Все эффекты — CSS scroll-driven animations без JS; отключаются при `prefers-reduced-motion` и в браузерах без поддержки.

Проверено локально под Node.js 24.21.0: чистый `npm ci`, Prettier, `git diff --check`, TypeScript, ESLint, 13 unit/component tests, production build Next.js 16.4.0 с 20 маршрутами и 19 Playwright tests desktop/mobile при одном намеренном skip viewport matrix. Axe не обнаружил serious/critical нарушений; E2E подтвердил отсутствие horizontal overflow на покрытых маршрутах. Все публичные маршруты и служебные endpoints отвечают 200, Rundgang строится из всех шести `galleryImages` и сохраняет disclosure-надписи, а CSS содержит `prefers-reduced-motion`/`@supports` guards. Интерактивный покадровый обзор прокрутки 1440×900 и 390×844, reduced-motion и Firefox fallback не выполнен, потому что встроенный Browser в текущей сессии недоступен. Deployment, push и production publication не выполнялись.

## 2026-10-09 — исправление «шага сквозь окно» для ноутбуков и телефонов

- Удержание и раскрытие окна hero включаются с высоты окна 500 px (раньше 700 px); hero-типографика и отступы масштабируются по `svh`.
- Запасной вариант для очень низких окон больше не смещает переплёт относительно фото.
- Мобильный сценарий до 900 px: закреплённое окно раскрывается на весь экран, текст hero проходит поверх зала; Rundgang закреплён и на телефоне.
- Целевые размеры визуальной проверки: 1920×1080, 1440×900, 1350×600, 1280×620, 1024×700 и 390×844.

Проверено локально: Prettier, `git diff --check`, TypeScript, ESLint, 13 unit/component tests, production build и 19 Playwright tests desktop/mobile при одном намеренном skip; axe не обнаружил serious/critical нарушений. Интерактивный визуальный обзор целевых размеров, прокрутки и reduced-motion не выполнен, потому что расширение Browser и native host в текущей среде недоступны; по явному решению пользователя работа продолжена без этого sign-off.

## 2026-12-07 — обновление безопасности перед интеграцией Payload

- Next.js и `eslint-config-next` обновлены с 16.4.0 до 16.5.1. React и React DOM обновлены с 19.3.0 до 19.3.1. Версия Next.js входит в диапазон совместимости `@payloadcms/next` 3.94.2.
- Для устранения остальных замечаний аудита обновлены Nodemailer до 10.6.4, Zod до 4.6.7, Lighthouse до 13.7.0 и затронутые транзитивные пакеты. Полный `npm audit` снизился с 17 до 0 известных уязвимостей в отчёте. `npm audit --omit=dev` также показывает 0.
- Под Node.js 24.23.0 прошли чистая установка `npm ci`, production build с 20 сгенерированными страницами, TypeScript, ESLint, Prettier, `git diff --check` и 13 unit/component tests. Playwright desktop/mobile: 19 passed и один предусмотренный skip дублирующей viewport matrix. Axe не обнаружил serious/critical нарушений. Проверены `noindex`, robots, sitemap и заявка в режиме `preview`.
- Главная и `/seminare-tagungen` визуально проверены в Chromium при 1440×900 и 390×844. Lighthouse 13.7.0 выполнил аудит локальной главной.
- Этап выполнен локально. Payload, БД и инфраструктура относятся к отдельному этапу.

## 2026-12-07 — переменные для онлайн-демо Payload

- В `.env.example` и локальном `.env.local` подготовлены `DATABASE_URL` для приложения и `DATABASE_URL_DIRECT` для миграций. Локальный `PAYLOAD_SECRET` сгенерирован и хранится в исключённом из Git файле. Строки Neon добавит пользователь после создания отдельной базы демо.
- В README указаны параметры Hostinger для `https://saaleweb-demo.de` и режим заявок `preview`. Проверено, что существующие локальные значения сохранились и `.env.local` исключён из Git. Подключение Neon, установка Payload и деплой относятся к следующему этапу.

## 2026-12-07 — Payload подключён к Neon и проверен в браузере

- Установлен Payload 3.94.2 с PostgreSQL и немецкой админкой на `/admin`. Проверены pooled и direct URL. На выделенную базу применена миграция, импортированы `/seminare-tagungen`, `/feiern-events`, `/raeume-ausstattung` и `/preise-pakete`. Повторный запуск `cms:migrate` и `cms:seed` не меняет готовые документы.
- В Chromium проверены вход, сохранение черновика и публикация изменений существующей страницы, а также создание и публикация новой страницы под отдельным URL. До публикации новый URL возвращает 404 и запись отсутствует в гостевой выдаче API. После публикации страница открывается на desktop и mobile с существующим шаблоном и подписью `Visualisierung`. Исходный заголовок восстановлен, тестовая страница удалена.
- Локальный аккаунт редактора создан до развёртывания. Данные входа сохранены в игнорируемом `.env.payload-demo.local`. Открыто показанный ранее `PAYLOAD_SECRET` заменён. Для локальной проверки использован `http://localhost:3100` через переменную окружения процесса, в `.env` сохранён домен Hostinger.
- Проверены production build, typecheck, ESLint, Prettier, 13 unit/component tests и 19 проверок Playwright desktop/mobile при одном предусмотренном skip. Axe не обнаружил serious/critical нарушений на проверенных публичных страницах. Проверены `noindex`, robots, sitemap и заявка в режиме `preview`. Полный и production-аудит npm показывают 0 известных уязвимостей.
- Развёртывание на Hostinger и публичная проверка `saaleweb-demo.de` запланированы отдельным этапом.

## 2026-12-07 — визуальный редактор и загрузка WebP на диск

- Добавлен защищённый `/redaktion/[slug]`. Кнопка `Seite bearbeiten` видна вошедшему редактору. По клику на первый экран или секцию открываются поля заголовка, текста, изображения и alt-текста. Изменения видны в предпросмотре, затем сохраняются в черновик или публикуются через Payload.
- В Neon применена добавочная миграция медиатеки и связей с редакционными страницами. Sharp переводит загрузки из JPEG, PNG и WebP в WebP и создаёт файлы шириной 480, 768, 1200 и 1600 px без увеличения исходника. Браузер выбирает нужный вариант через `srcset`. Гостю доступны файлы, связанные с опубликованными страницами. Файлы хранятся на диске, метаданные и связи — в Neon.
- Chromium подтвердил вход, правки первого экрана и секции, загрузку JPEG, декодирование всех пяти файлов WebP, сохранение черновика и публикацию с открытой панелью. Гостевой запрос к изображению черновика вернул 403, конфликт с устаревшей версией вернул 409. Опубликованная страница и редактор проверены на desktop и mobile. Axe не обнаружил serious/critical нарушений в панели. Тестовые страница и файлы удалены.
- Прошли production build, TypeScript, ESLint, 13 unit/component tests и 19 проверок Playwright desktop/mobile при одном предусмотренном skip. Prettier, `git diff --check` и оба npm-аудита прошли. Проверки выполнены локально с Neon. Права записи и сохранность каталога `PAYLOAD_MEDIA_DIR` на Hostinger предстоит подтвердить при деплое.
- В форме страницы Payload действие предпросмотра подписано `Seite bearbeiten` и расположено рядом с `Entwurf speichern`. Chromium подтвердил видимость кнопки на desktop и mobile, переход в новую вкладку и открытие полей первого экрана.
- В визуальный редактор добавлено действие `Eckdaten bearbeiten` непосредственно на блоке с вместимостью, форматом и периодом начала приёма мероприятий. Метка и значение каждой строки редактируются в боковой панели. На временной странице проверены прямой клик по значению, редактирование, добавление новой строки, скрытие правок до публикации и результат после публикации. Проверены desktop, mobile и axe. Временная страница удалена.
- Списки с галочками открываются прямым кликом и через `Aufzählung bearbeiten`. В боковой панели можно изменить, добавить или удалить пункты. В Chromium проверены открытие списка на странице `seminare-tagungen`, предпросмотр, сохранение черновика и публикация на временной странице. Проверены desktop, mobile и axe. Временная страница удалена.
- Финальный блок с приглашением к заявке открывается кликом на блок и кнопкой `Kontaktbereich bearbeiten`. Заголовок и текст сохраняются в существующие поля Payload. Пустые поля выводят стандартный текст. На `seminare-tagungen` проверены открытие панели и доступность ссылки на форму, на временной странице проверены предпросмотр, черновик, публикация и сброс полей. Проверены Chromium desktop, mobile и axe. Временная страница удалена.
- В верхней панели редактора добавлена кнопка `Zurück zu Payload`, которая открывает ту же запись в админке. При несохранённых правках редактор просит подтвердить выход. В Chromium проверены переход с прямой ссылки и из отдельной вкладки, отмена выхода и отображение кнопки при ширине 320 px.

## 2026-12-08 — Speisekarte в визуальном редакторе

- Добавочная миграция применена к выделенной Neon. `cms:seed` импортировал страницу, три категории, шесть блюд, исходные тексты, цены и ссылки на изображения и видео. Пятый документ доступен через `Seiten` и `/redaktion/speisekarte`.
- Редактор открывает поля первого экрана, вступления, категорий, карточек, предложений по питанию и контактного блока. Можно добавить или удалить блюда и категории, выбрать существующий комплект медиа или загрузить фото. Новые фото проходят существующую конвертацию WebP. Меню использует общий механизм черновиков и публикации.
- Chromium подтвердил создание категории и блюда, предпросмотр цены, перезагрузку черновика и запрет гостевого доступа к фото из черновика. После публикации гость получил WebP в карточке. Проверены переходы из Payload и со страницы, desktop, mobile и axe. Исходное меню восстановлено, тестовое изображение удалено.

## 2026-12-08 — немецкая и русская админка

- По умолчанию открывается немецкий интерфейс. Настройки аккаунта Payload предлагают Deutsch и Русский. Выбор сохраняется в браузере и применяется к визуальному редактору. Переведены названия коллекций, подписи полей, элементы редактирования и сообщения сохранения.
- Проверен первый вход с русским языком браузера, переключение в обе стороны, сохранение выбора после перезагрузки и русские подписи в редакторе меню на телефоне. Сохранение черновика проверено на временной странице. Временная страница удалена.

## 2026-12-08 — отдельный раздел управления меню

- Добавлен `/admin/menu` по образцу управления меню в Neue Liebe. В разделе есть фильтр блюд, формы редактирования категорий и блюд, выбор и предпросмотр фото, выбор существующего короткого видео вместе с примером изображения. Сохранённые формы обновляют общий черновик `/speisekarte`, отдельное действие публикует его.
- В Chromium проверены вход, добавление и удаление блюда и категории, перенос блюда в другую категорию, правка цены, загрузка WebP и отклонение устаревшей версии. Черновик виден в визуальном редакторе и скрыт от гостя. Проверены публикация, немецкий интерфейс на компьютере, русский интерфейс на телефоне при ширине 320 px и axe. Исходное меню восстановлено, тестовое изображение удалено.

## 2026-12-08 — Preise & Pakete в шапке сайта

- Ссылка на `/preise-pakete` добавлена после `Galerie` в навигацию шапки. Мобильное меню прокручивается, если пункты не помещаются по высоте. Проверены переход, подсветка активного пункта и адаптивность на desktop и mobile. Сборка, axe и Playwright прошли, один сценарий пропущен по конфигурации.

## 2026-12-08 — новости и публикация об открытии

- Добавлены `Aktuelles` в навигации, список `/news` и страница статьи. Добавочная миграция применена к выделенной Neon. `cms:seed` опубликовал в локальном демо новость о запланированном открытии 1 марта 2027 года и индивидуальной скидке до 30% для первых пяти клиентов с подтверждённой бронью.
- В Payload добавлена коллекция `Nachrichten` со списком, формой Markdown по образцу Neue Liebe, вкладками обложки и SEO, версиями и защищённым предпросмотром. NewsArticle, canonical и noindex проверены на локальном сайте.
- Баннер создан встроенным ImageGen, оптимизирован до WebP 1600×900 и помечен `KI-Visualisierung`. Проверены Chromium desktop и mobile, axe, создание статьи в админке, предпросмотр, публикация, доступ к WebP и отделение новой редакции от опубликованной статьи. Временная статья и её загруженная обложка удалены.

## 2026-12-08 — оформление списка новостей

- Переработана карточка главной новости. На широком экране текст находится в тёмном блоке слева, фотография занимает соседнюю колонку. На узком экране обложка сохраняет пропорцию 16:9 над текстом. Проверены восемь размеров от 320 до 1440 px, переход в статью и axe. В Playwright добавлена проверка, что области текста и обложки расположены отдельно.

## 2026-12-08 — предпросмотр новости в Payload

- Под текстом статьи отображается форматированный Markdown. Во вкладке обложки видны выбранный файл из проекта или медиатеки и отметка о визуализации. Вкладка `Seitenvorschau` показывает статью в шаблоне сайта с текущим текстом и обложкой до сохранения, в том числе при создании новости.
- В Chromium проверены существующая и новая новости, форматирование Markdown, предпросмотр локального файла в диалоге загрузки, WebP в предпросмотре статьи, защита неопубликованной обложки и отсутствие правок у гостя до публикации. Проверены русский интерфейс на телефоне, noindex и axe. Тестовое изображение удалено.

## 2026-12-08 — визуальный редактор новостей

- Кнопка `Seite bearbeiten` в форме Payload и ссылка на опубликованной статье открывают визуальный редактор для вошедшего администратора. Заголовок, дата, краткий текст, Markdown и обложка редактируются в боковой панели и сразу видны в шаблоне статьи.
- Редактор использует общую панель действий страниц и меню. Сохранение черновика и публикация работают с версиями новости в Payload. Загрузка обложек использует существующую конвертацию в WebP.
- В Chromium проверены запуск из Payload, редактирование кликом по заголовку, Markdown, клавиатура и axe. На временной записи проверены загрузка WebP, сохранение черновика, отклонение устаревшей версии и публикация. Проверены русский интерфейс на телефоне, возврат к записи и открытие редакторов страниц и меню. Тестовые запись и изображение удалены.

## 2026-12-08 — команда сборки Hostinger

- Скрипт `npm run build` запускает Webpack. Та же команда в hPanel обходит требование Turbopack к нативному SWC на сервере Hostinger. Локальная сборка прошла проверку TypeScript и сгенерировала все десять статических страниц.
