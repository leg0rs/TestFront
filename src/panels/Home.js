import { Panel, Button, Group, Cell, Placeholder, ButtonGroup } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import { Icon56EventOutline } from '@vkontakte/icons';
import PropTypes from 'prop-types';

export const Home = ({ id }) => {
  const routeNavigator = useRouteNavigator();

  return (
    <Panel id={id}>

      <Placeholder.Container>
        <Placeholder.Icon>
          <Icon56EventOutline />
        </Placeholder.Icon>
        <Placeholder.Title>Добавляйте свои поездки</Placeholder.Title>
        <Placeholder.Description>
          Здесь будут отображаться Ваши запланированные поездки
        </Placeholder.Description>
        <Placeholder.Actions>
          <ButtonGroup mode="vertical" align="center">
            <Button size="m" onClick={() => routeNavigator.push('userform')}>Запланировать поездку</Button>
            <Button size="m" mode="tertiary">
              Подробнее
            </Button>
          </ButtonGroup>
        </Placeholder.Actions>
      </Placeholder.Container>
    </Panel>
  );
};

Home.propTypes = {
  id: PropTypes.string.isRequired,
  fetchedUser: PropTypes.shape({
    photo_200: PropTypes.string,
    first_name: PropTypes.string,
    last_name: PropTypes.string,
    city: PropTypes.shape({
      title: PropTypes.string,
    }),
  }),
};
