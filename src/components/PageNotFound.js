import { Panel, Placeholder, Button } from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import NotFoundImage from '../assets/notFoundImage.svg';

export const NotFound = ({ id }) => {
  const routeNavigator = useRouteNavigator();

  return (
    <Panel id={id}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
      }}>
        <Placeholder.Container>
          <Placeholder.Icon>
            <img src={NotFoundImage} alt='Upps! Страница не найдена' />
          </Placeholder.Icon>
          <Placeholder.Title>Страница не найдена</Placeholder.Title>
          <Placeholder.Description>
            Здесь могла бы быть какая-то интересная информация.<br />Увы(
          </Placeholder.Description>
          <Placeholder.Actions>
            <Button size="m" mode='secondary' onClick={() => routeNavigator.push('/')}>
              Вернуться к Задачам
            </Button>
          </Placeholder.Actions>
        </Placeholder.Container>
      </div>
    </Panel>
  );
};

export default NotFound;