import { createRouter, type RouterContext } from "remix/router";
import { asyncContext } from 'remix/middleware/async-context'
import { formData } from "remix/middleware/form-data";
import { render } from 'remix/middleware/render'
import { staticFiles } from 'remix/middleware/static'

import controller from './actions/controller.tsx'
import landingController from './actions/landing/controller.tsx'
import projectsController from './actions/projects/controller.tsx'
import projectsNewController from './actions/projects/new/controller.tsx'
import projectsEditController from './actions/projects/edit/controller.tsx'
import albumsController from './actions/albums/controller.tsx'
import albumsEditController from './actions/albums/edit/controller.tsx'

import { assets } from './assets.ts'
import { loadDatabase } from './middleware/database.ts'
import { routes } from './routes.ts'


export const router = createRouter({
  middleware: [asyncContext(), staticFiles("./public", { index: false }), loadDatabase(), formData(), render({assets})],
});

export type AppContext = RouterContext<typeof router>;

declare module "remix" {
  interface RouterTypes {
    context: AppContext;
  }
}

router.map(routes, controller)
router.map(routes.projects, projectsController)
router.map(routes.projects.new, projectsNewController)
router.map(routes.projects.edit, projectsEditController)
router.map(routes.albums, albumsController)
router.map(routes.albums.edit, albumsEditController);
router.map(routes.landing, landingController)

