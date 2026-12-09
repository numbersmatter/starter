import { createController } from 'remix/router'

import { routes } from '../../routes.ts'
import { LandingPage } from './landing-page.tsx'

export default createController(routes.landing,{
  actions : {
    index(context){
      return context.render(<LandingPage />)
    }
  }
})
