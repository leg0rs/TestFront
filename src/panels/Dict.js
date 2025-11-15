import {
  Panel,
  PanelHeader,
  Placeholder,
  Div
} from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';


export const Dict = ({ id }) => {
  const routeNavigator = useRouteNavigator();


  return (
    <Panel id={id}>
      <Placeholder stretched>Контент экрана</Placeholder>
      <Div>sddfgdgdfdgg</Div>
    </Panel>
  );
};

Dict.propTypes = {
  id: PropTypes.string.isRequired,
};