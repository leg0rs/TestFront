import {
  createHashRouter
} from '@vkontakte/vk-mini-apps-router';

export const DEFAULT_ROOT = 'default_root';

export const DEFAULT_VIEW = {
  HOME: 'home',
  DICT: 'dict',
  PROFILE: 'profile',
};

export const DEFAULT_VIEW_PANELS = {
  HOME: 'home',
  USERFORM: 'userform',
  DICT: 'dict',
  PROFILE: 'profile',
  OAUTH: 'oauth',
};

export const router = createHashRouter([
  {
    path: '/',
    panel: DEFAULT_VIEW_PANELS.HOME,
  },
  {
    path: '/userform',
    panel: DEFAULT_VIEW_PANELS.USERFORM,
    view: DEFAULT_VIEW.USERFORM,
  },
  {
    path: '/profile',
    panel: DEFAULT_VIEW_PANELS.PROFILE,
    view: DEFAULT_VIEW.PROFILE,
  },
  {
    path: '/oauth',
    panel: DEFAULT_VIEW_PANELS.OAUTH,
    view: DEFAULT_VIEW.HOME,
  },
  {
    path: '/dict',
    panel: DEFAULT_VIEW_PANELS.DICT,
    view: DEFAULT_VIEW.DICT,
  }
]);
