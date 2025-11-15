import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Group,
  Cell,
  Avatar,
  Button,
  Banner,
  Spinner,
} from '@vkontakte/vkui';
import { useEffect, useState } from 'react';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import bridge from '@vkontakte/vk-bridge';
import PropTypes from 'prop-types';

export const Profile = ({ id }) => {
  const routeNavigator = useRouteNavigator();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  if (loading) {
    return (
      <Panel id={id}>
        <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
          Профиль
        </PanelHeader>
        {/* <Group>
          <Spinner size="large" style={{ marginTop: 32 }} />
        </Group> */}
      </Panel>
    );
  }

  if (error) {
    return (
      <Panel id={id}>
        <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
          Профиль
        </PanelHeader>
        <Group>
          <Banner mode="error" header="Ошибка">
            {error}
          </Banner>
        </Group>
      </Panel>
    );
  }

  return (
    <Panel id={id}>
      <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
        Профиль
      </PanelHeader>
      <Group>
        <Cell
          subtitle={`ID: ${user.id}`}
          style={{ marginBottom: 24 }}
        >
          {user.first_name} {user.last_name}
        </Cell>

        <Button
          size="l"
          mode="outline"
          stretched
          onClick={noop}
        >
          Выйти
        </Button>
      </Group>
    </Panel>
  );
};

Profile.propTypes = {
  id: PropTypes.string.isRequired,
};