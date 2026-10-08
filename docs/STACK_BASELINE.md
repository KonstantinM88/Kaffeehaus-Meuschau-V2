# Stack baseline

Проверенный baseline перенесён из KLOTZ на 05.10.2026 и фиксируется exact versions:

- Node.js 24 LTS for full QA;
- Next.js 16.4.0;
- React / React DOM 19.3.0;
- TypeScript 6.0.3;
- Zod 4.6.5;
- Nodemailer 10.0.16 for server-only SMTP delivery;
- ESLint 9.39.5 + eslint-config-next 16.4.0;
- Vitest 5.0.3;
- Playwright 1.64.0 + axe 4.13.0;
- Lighthouse 13.5.0 (dev-only, запуск под Node.js 24 LTS);
- Prettier 3.9.9.

Stable-линия повторно сверена с npm registry 08.10.2026. Next.js и его ESLint-конфигурация обновлены синхронно до 16.4.0; React / React DOM 19.3.0 уже соответствуют этому релизу. Cache Components и Partial Prefetching не включаются автоматически: для существующего приложения это отдельная миграция модели кеширования, а не обязательная часть обновления framework.

TypeScript 7, ESLint 10, jsdom 30, `@testing-library/jest-dom` 7 и другие major-обновления не приняты без отдельной проверки совместимости и необходимости. `npm audit --omit=dev` должен оставаться чистым. Полный audit может показывать advisory `GHSA-vfj7-8cjw-p6xm` в ESLint-only цепочке `@next/eslint-plugin-next → fast-glob → micromatch → braces`; исправленной версии `braces` пока нет, а предлагаемый forced fix откатывает `eslint-config-next` до несовместимой линии Next.js 14 и не применяется.

Prisma and Neon are intentionally absent from the demo runtime. Future database phase should recheck stable compatibility before adding Prisma, `@prisma/client`, `@prisma/adapter-pg` and `pg`.

Do not introduce Tailwind, Framer Motion, an icon library or a CMS SDK merely to copy Waldschlösschen UI. Prefer project CSS and browser APIs.
