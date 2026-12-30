/** What machines can do of the work of people. */
import type { Indicator } from './indicator';

export const MACHINES = [
  {
    id: 'ai_preparedness',
    unit: 'index',
    by: '',
    topic: 'labour',
    need: 'app',
    what: 'How ready a country is for AI (IMF AI Preparedness Index), 0 to 1',
  },
  {
    id: 'robot_exposure',
    unit: 'index',
    by: 'occupation',
    topic: 'labour',
    need: 'app',
    what: 'How much of the working time of an occupation goes to tasks that robots shown today can do, 0 to 1',
  },
  {
    id: 'automation_exposure',
    unit: 'index',
    by: 'occupation',
    topic: 'labour',
    need: 'app',
    what: 'How exposed the work is to automation and AI, 0 to 1',
  },
] as const satisfies readonly Indicator[];
