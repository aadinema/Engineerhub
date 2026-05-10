import { Router } from 'express'
import authRoutes from './auth.routes.js'
import contentRoutes from './content.routes.js'
import healthRoutes from './health.routes.js'
import leadRoutes from './lead.routes.js'
import observabilityRoutes from './observability.routes.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/auth', authRoutes)
router.use('/leads', leadRoutes)
router.use('/contact', leadRoutes)
router.use('/content', contentRoutes)
router.use('/observability', observabilityRoutes)

export default router
