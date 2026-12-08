import * as migration_20261207_210858_initial_cms from './20261207_210858_initial_cms';
import * as migration_20261207_215108_editorial_media from './20261207_215108_editorial_media';
import * as migration_20261207_231527_speisekarte from './20261207_231527_speisekarte';
import * as migration_20261208_005516_news from './20261208_005516_news';

export const migrations = [
  {
    up: migration_20261207_210858_initial_cms.up,
    down: migration_20261207_210858_initial_cms.down,
    name: '20261207_210858_initial_cms',
  },
  {
    up: migration_20261207_215108_editorial_media.up,
    down: migration_20261207_215108_editorial_media.down,
    name: '20261207_215108_editorial_media',
  },
  {
    up: migration_20261207_231527_speisekarte.up,
    down: migration_20261207_231527_speisekarte.down,
    name: '20261207_231527_speisekarte',
  },
  {
    up: migration_20261208_005516_news.up,
    down: migration_20261208_005516_news.down,
    name: '20261208_005516_news'
  },
];
