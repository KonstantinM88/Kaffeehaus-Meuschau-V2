# Stack baseline

Проверенный baseline перенесён из KLOTZ на 05.10.2026 и фиксируется exact versions:

- Node.js 24 LTS for full QA;
- Next.js 16.3.8;
- React / React DOM 19.3.0;
- TypeScript 6.0.3;
- Zod 4.6.5;
- ESLint 9.39.5 + eslint-config-next 16.3.8;
- Vitest 5.0.3;
- Playwright 1.63.0 + axe 4.13.0;
- Lighthouse 13.5.0 (dev-only, запуск под Node.js 24 LTS);
- Prettier 3.9.9.

Patch-линия повторно сверена с npm registry 05.10.2026. TypeScript 7, ESLint 10 и другие major-обновления не приняты без подтверждённой совместимости текущей toolchain.

Prisma and Neon are intentionally absent from the demo runtime. Future database phase should recheck stable compatibility before adding Prisma, `@prisma/client`, `@prisma/adapter-pg` and `pg`.

Do not introduce Tailwind, Framer Motion, an icon library or a CMS SDK merely to copy Waldschlösschen UI. Prefer project CSS and browser APIs.
