import vkBridge, { parseURLSearchParamsForGetLaunchParams } from '@vkontakte/vk-bridge';
import { useAdaptivity, useAppearance, useInsets } from '@vkontakte/vk-bridge-react';
import { AdaptivityProvider, ConfigProvider, AppRoot, useScrollLock } from '@vkontakte/vkui';
import { RouterProvider } from '@vkontakte/vk-mini-apps-router';
import '@vkontakte/vkui/dist/vkui.css';

import { transformVKBridgeAdaptivity } from './utils';
import { router } from './routes';
import NotFound from './components/PageNotFound';
import { App } from './App';

export const AppConfig = () => {
  const vkBridgeAppearance = useAppearance() || undefined;
  const vkBridgeInsets = useInsets() || undefined;
  const adaptivity = transformVKBridgeAdaptivity(useAdaptivity());
  const { vk_platform } = parseURLSearchParamsForGetLaunchParams(window.location.search);

  const isDesktop = vk_platform === 'desktop_web';

  return (
    <ConfigProvider
      colorScheme={vkBridgeAppearance}
      platform={isDesktop ? 'vkcom' : undefined}
      isWebView={vkBridge.isWebView()}
      hasCustomPanelHeaderAfter={true}
    >
      <AdaptivityProvider {...adaptivity}>
        <AppRoot mode="full" safeAreaInsets={vkBridgeInsets}>
          <div
            style={{
              maxWidth: '700px',
              margin: '0 auto',
              height: '100%',
            }}
          >
            <RouterProvider router={router} notFound={<NotFound />}>
              <App />
            </RouterProvider>
          </div>
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
};