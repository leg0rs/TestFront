import {
  Panel,
  PanelHeader,
  Placeholder,
  Group
} from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';


export const Profile = ({ id }) => {
  const routeNavigator = useRouteNavigator();


  return (
    <Panel id={id}>
      <Placeholder stretched>Контент экрана</Placeholder>
    </Panel>
  );
};

Profile.propTypes = {
  id: PropTypes.string.isRequired,
};