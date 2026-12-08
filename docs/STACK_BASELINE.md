# Stack baseline

Проверенный baseline перенесён из KLOTZ на 05.10.2026 и фиксируется exact versions:

- Node.js 24 LTS for full QA (24.22.3+ for Payload);
- Next.js 16.5.1;
- React / React DOM 19.3.1;
- TypeScript 6.0.3;
- Zod 4.6.7;
- Nodemailer 10.6.4 for server-only SMTP delivery;
- ESLint 9.39.5 + eslint-config-next 16.5.1;
- Vitest 5.0.3;
- Playwright 1.64.0 + axe 4.13.0;
- Lighthouse 13.7.0 (dev-only, запуск под Node.js 24 LTS);
- Prettier 3.9.9;
- Payload и `@payloadcms/db-postgres`, `@payloadcms/next`, `@payloadcms/translations`, `@payloadcms/ui` 3.94.2;
- GraphQL 16.15.0 как peer dependency Payload, GraphQL endpoint выключен;
- Sharp 0.35.6 для преобразования загрузок медиатеки в WebP.
- `react-markdown` 10.1.0 для серверного вывода новостей из Markdown.

Стабильные версии сверены с npm registry 07.12.2026. Next.js и его ESLint-конфигурация обновлены синхронно до 16.5.1, React и React DOM — до 19.3.1. Next.js 16.5.1 входит в диапазон `>=16.4.5 <17.0.0`, объявленный `@payloadcms/next` 3.94.2. Cache Components и опции Partial Prefetching требуют отдельного решения по модели кеширования.

Обновление от 07.12.2026 закрывает замечания npm-аудита обновлением Nodemailer, Zod, Lighthouse и затронутых транзитивных зависимостей в совместимых диапазонах. Полный `npm audit` и `npm audit --omit=dev` показывают 0 известных уязвимостей на эту дату. npm отмечает окончание поддержки ESLint 9. Переход на ESLint 10 требует отдельной проверки совместимости правил и плагинов.

Payload хранит редакционные страницы, `/speisekarte` и аккаунты админки в отдельной базе Neon PostgreSQL через `@payloadcms/db-postgres`. Для миграций используется прямое подключение. Совместимые версии `dompurify` и `esbuild` зафиксированы для уязвимых транзитивных зависимостей Payload. FAQ, галерея и содержимое главной остаются в типизированных файлах.

Do not introduce Tailwind, Framer Motion, an icon library or a CMS SDK merely to copy Waldschlösschen UI. Prefer project CSS and browser APIs.
