import { useState } from 'react';
import {
  View,
  SplitLayout,
  SplitCol,
  ScreenSpinner,
  Tabs,
  TabsItem,
  Group,
  Epic,
  Separator,
  FixedLayout,
  Spacing,
} from '@vkontakte/vkui';
import {
  Icon28HomeOutline,
  Icon28UserCircleOutline,
  Icon28BookOutline,
} from '@vkontakte/icons';
import { useActiveVkuiLocation, useRouteNavigator } from '@vkontakte/vk-mini-apps-router';

import { Profile, Home, UserForm, Dict, Oauth } from './panels';
import { DEFAULT_VIEW, DEFAULT_VIEW_PANELS } from './routes';

export const App = () => {
  const {
    panel: activePanel = DEFAULT_VIEW_PANELS.HOME,
    view: activeView = DEFAULT_VIEW.HOME,
  } = useActiveVkuiLocation();
  const [popout, setPopout] = useState();
  const routeNavigator = useRouteNavigator();

  const handleTabClick = (viewId) => {
    switch (viewId) {
      case DEFAULT_VIEW.HOME:
        routeNavigator.push('/');
        break;
      case DEFAULT_VIEW.DICT:
        routeNavigator.push('/dict');
        break;
      case DEFAULT_VIEW.PROFILE:
        routeNavigator.push('/profile');
        break;
      default:
        routeNavigator.push('/');
    }
  };

  return (
    <SplitLayout popout={popout}>
      <SplitCol style={{ height: '100%' }}>
        <FixedLayout vertical="top" style={{ paddingBottom: '8px' }}>
          <Group mode="plain" style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}>
            <Tabs layoutFillMode="shrinked" mode="secondary">
              <TabsItem
                selected={activeView === DEFAULT_VIEW.HOME}
                onClick={() => handleTabClick(DEFAULT_VIEW.HOME)}
                before={<Icon28HomeOutline />}
              >
                Главная
              </TabsItem>
              <TabsItem
                selected={activeView === DEFAULT_VIEW.DICT}
                onClick={() => handleTabClick(DEFAULT_VIEW.DICT)}
                before={<Icon28BookOutline />}
              >
                Памятка
              </TabsItem>
              <TabsItem
                selected={activeView === DEFAULT_VIEW.PROFILE}
                onClick={() => handleTabClick(DEFAULT_VIEW.PROFILE)}
                before={<Icon28UserCircleOutline />}
              >
                Профиль
              </TabsItem>
            </Tabs>
          </Group>
        </FixedLayout>

        {/* Отступ под фиксированную шапку */}
        <div style={{ paddingTop: '72px' }}>
          <Epic activeStory={activeView} tabbar={null}>
            <View id={DEFAULT_VIEW.HOME} activePanel={activePanel}>
              <Home id={DEFAULT_VIEW_PANELS.HOME} />
              <UserForm id={DEFAULT_VIEW_PANELS.USERFORM} />
              <Oauth id={DEFAULT_VIEW_PANELS.OAUTH} />
            </View>
            <View id={DEFAULT_VIEW.DICT} activePanel={activePanel}>
              <Dict id={DEFAULT_VIEW_PANELS.DICT} />
            </View>
            <View id={DEFAULT_VIEW.PROFILE} activePanel={activePanel}>
              <Profile id={DEFAULT_VIEW_PANELS.PROFILE} />
            </View>
          </Epic>
        </div>
      </SplitCol>
    </SplitLayout>
  );
};