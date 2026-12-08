import { MainConfig } from '@/interfaces/MainConfig'

// projects
import { Project_QuickPictureViewer } from './projects/quick-picture-viewer'
import { Project_PlainColor } from './projects/plain-color'
import { Project_QuickColorPicker } from './projects/quick-color-picker'
import { Project_PlainBudget } from './projects/plain-budget'

export const mainConfig: MainConfig = {
  url: 'https://moduleart.github.io',
  title: 'ModuleArt',
  description: 'Best apps with love',
  csProjects: [Project_PlainBudget],
  osProjects: [Project_PlainColor, Project_QuickPictureViewer, Project_QuickColorPicker],
}
