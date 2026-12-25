# www.arielext.org

The personal site of Lucien Immink:

| Page          | Content                                  |
| :------------ | :--------------------------------------- |
| `/`           | Landing page                             |
| `/talk-list/` | Talks given at conferences and meetups   |
| `/sessions/`  | Sessions available for events            |
| `/projects/`  | Personal open-source projects            |

`pnpm run deploy` builds the site and copies it to the root of the web share. Other
folders there, such as `cast/` of JSMusicDB, are left alone.

Site generated using [astro](https://astro.build/)

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |
