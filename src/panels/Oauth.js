import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Group,
  FormItem,
  Input,
  Button,
  FormStatus,
  Link,
} from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import { useState } from 'react';
import axios from 'axios';

export const Oauth = ({ id }) => {
  const routeNavigator = useRouteNavigator();

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.currentTarget;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(''); // очищаем ошибку при новом вводе
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Заполните все поля');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Замените URL на ваш эндпоинт авторизации
      const response = await axios.post('https://team-13-71a05cwm.hack.prodcontest.ru/api/login', {
        email: form.email,
        password: form.password,
      });

      console.log('Успешный вход:', response.data);

      // Сохраните токен, если нужно
      // localStorage.setItem('authToken', response.data.token);

      // Перенаправление в профиль
      routeNavigator.push('/profile');
    } catch (err) {
      console.error('Ошибка входа:', err);
      if (err.response?.status === 401) {
        setError('Неверный email или пароль');
      } else if (err.response?.status === 400) {
        setError('Некорректный формат email');
      } else {
        setError('Не удалось подключиться к серверу');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Panel id={id}>
      <PanelHeader before={<PanelHeaderBack onClick={() => routeNavigator.back()} />}>
        Вход
      </PanelHeader>

      <Group>
        {error && (
          <FormStatus mode="error" header="Ошибка">
            {error}
          </FormStatus>
        )}

        <form onSubmit={handleSubmit}>
          <FormItem top="Email или телефон">
            <Input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="example@email.com или +79991234567"
              type="text"
            />
          </FormItem>

          <FormItem top="Пароль">
            <Input
              name="password"
              value={form.password}
              onChange={handleChange}
              type="password"
              placeholder="••••••••"
            />
          </FormItem>

          <FormItem>
            <Button
              size="l"
              stretched
              type="submit"
              loading={loading}
            >
              Войти
            </Button>
          </FormItem>
        </form>

        <FormItem>
          <Link href="#" onClick={() => alert('Восстановление пароля (заглушка)')}>
            Забыли пароль?
          </Link>
        </FormItem>
      </Group>
    </Panel>
  );
};

Oauth.propTypes = {
  id: PropTypes.string.isRequired,
};