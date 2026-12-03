import {defineCliConfig} from 'sanity/cli'
import {project} from './project'

export default defineCliConfig({api: project})
