import {navLayoutContext} from '@servicenow/aiux/aiux-components-nav';
import {i18n} from '@servicenow/aiux/aiux-services';
import {AppTheme} from './theme.js';

export default {
  appTheme: AppTheme,
  applicationLayout: 'aiux-nav-layout',

  setup(ctx) {
    const activeRoute = ctx.app?.routes?.find(route => route.active);

    navLayoutContext.set({
      ...navLayoutContext.get(),
      appTitle: i18n.getMessage('Evangelion UI Monitor'),
      features: {unifiedExperience: true},
      items: [{
        icon: 'dashboard-outline',
        title: i18n.getMessage('Monitor'),
        action: {type: 'navigate', path: '/monitor'},
        active: activeRoute?.route === '/monitor'
      }],
      defaultLogoFull: 'servicenow',
      defaultLogoIcon: 'servicenow'
    });
  },

  teardown() {}
};
