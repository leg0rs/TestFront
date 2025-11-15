import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Placeholder
} from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';


export const Oauth = ({ id }) => {
  const routeNavigator = useRouteNavigator();


  return (
    <Panel id={id}>
      <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
        Вход
      </PanelHeader>
      <Placeholder stretched>Контент экрана</Placeholder>
    </Panel>
  );
};

Oauth.propTypes = {
  id: PropTypes.string.isRequired,
};