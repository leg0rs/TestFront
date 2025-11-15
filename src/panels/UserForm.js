import {
  Panel,
  PanelHeader,
  PanelHeaderBack,
  FormItem,
  Input,
  Select,
  Button,
  FormLayoutGroup,
  Group,
  DateInput,
  CellButton,
  useTodayDate,
  ChipsInput,
  FormStatus,
} from '@vkontakte/vkui';
import { useRouteNavigator } from '@vkontakte/vk-mini-apps-router';
import PropTypes from 'prop-types';
import { useState } from 'react';
import axios from 'axios';


export const UserForm = ({ id }) => {
  const routeNavigator = useRouteNavigator();
  const today = useTodayDate();

  const [formData, setFormData] = useState({
    startDate: null,
    endDate: null,
    destinationType: 'country',
    countryCity: '',
    companions: 'alone',
    childrenAges: [],
    transport: '',
    timeZone: '',
  });

  const [errors, setErrors] = useState({
    startDate: '',
    endDate: '',
    dateRange: '',
    startDatePast: '',
    endDatePast: '',
  });

  const [showTransport, setShowTransport] = useState(false);
  const [showTimeZone, setShowTimeZone] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleDateChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.currentTarget;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleChipsInputChange = (value) => {
    setFormData((prev) => ({ ...prev, childrenAges: value }));
  };


  const validate = () => {
    const newErrors = {
      startDate: '',
      endDate: '',
      dateRange: '',
      startDatePast: '',
      endDatePast: '',
    };
    let isValid = true;

    if (!formData.startDate) {
      newErrors.startDate = 'Укажите дату начала';
      isValid = false;
    }

    if (!formData.endDate) {
      newErrors.endDate = 'Укажите дату окончания';
      isValid = false;
    }

    if (formData.startDate) {
      const start = new Date(formData.startDate);
      start.setHours(0, 0, 0, 0);
      const todayZero = new Date(today);
      todayZero.setHours(0, 0, 0, 0);
      if (start < todayZero) {
        newErrors.startDatePast = 'Дата начала не может быть в прошлом';
        isValid = false;
      }
    }

    if (formData.endDate) {
      const end = new Date(formData.endDate);
      end.setHours(0, 0, 0, 0);
      const todayZero = new Date(today);
      todayZero.setHours(0, 0, 0, 0);
      if (end < todayZero) {
        newErrors.endDatePast = 'Дата окончания не может быть в прошлом';
        isValid = false;
      }
    }

    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);

      if (start > end) {
        newErrors.dateRange = 'Дата начала не может быть позже даты окончания';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError('');

    // Преобразуем возрасты детей в числа, фильтруем некорректные значения
    const childrenAgesNumbers = formData.childrenAges
      .map((age) => {
        const ageStr = String(age).trim();
        const num = Number(ageStr);
        return ageStr === '' || isNaN(num) ? null : num;
      })
      .filter((age) => age !== null && age >= 0 && age <= 150);

    const payload = {
      ...formData,
      childrenAges: childrenAgesNumbers, // теперь это массив чисел
      startDate: formData.startDate ? formData.startDate.toISOString().split('T')[0] : null,
      endDate: formData.endDate ? formData.endDate.toISOString().split('T')[0] : null,
      timeZone: formData.timeZone || null,
    };

    try {
      const response = await axios.post(
        "https://team-13-71a05cwm.hack.prodcontest.ru/api/form",
        payload,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      console.log(response.data);
      routeNavigator.back();
    } catch (e) {
      console.error(e);
      if (e.response) {
        setSubmitError(
          `Ошибка сервера: ${e.response.status} - ${e.response.data.message || 'Неизвестная ошибка'}`
        );
      } else if (e.request) {
        setSubmitError('Ошибка сети: не удается подключиться к серверу');
      } else {
        setSubmitError('Произошла ошибка при отправке запроса');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Panel id={id}>
      <Group>
        {submitError && (
          <FormStatus mode="error" header="Ошибка">
            {submitError}
          </FormStatus>
        )}

        <FormLayoutGroup mode="horizontal">
          <FormItem
            top="Дата начала поездки *"
            status={errors.startDate || errors.startDatePast ? 'error' : 'default'}
            bottom={errors.startDate || errors.startDatePast || '* Обязательное поле'}
          >
            <DateInput
              value={formData.startDate}
              onChange={(value) => handleDateChange('startDate', value)}
              mindate={today}
            />
          </FormItem>
          <FormItem
            top="Дата конца поездки"
            status={errors.endDatePast || errors.dateRange ? 'error' : 'default'}
            bottom={errors.endDatePast || errors.dateRange || ''}
          >
            <DateInput
              value={formData.endDate}
              onChange={(value) => handleDateChange('endDate', value)}
              mindate={today}
            />
          </FormItem>
        </FormLayoutGroup>

        <FormLayoutGroup mode="vertical" segmented>
          <FormItem top="Куда едем">
            <Select
              name="destinationType"
              value={formData.destinationType}
              onChange={handleInputChange}
              options={[
                { value: 'country', label: 'По стране' },
                { value: 'abroad', label: 'За границу' },
              ]}
            />
          </FormItem>

          <FormItem>
            <Input
              name="countryCity"
              value={formData.countryCity}
              onChange={handleInputChange}
              placeholder="Например: Италия, Рим"
            />
          </FormItem>
        </FormLayoutGroup>

        <FormItem top="Состав">
          <Select
            name="companions"
            value={formData.companions}
            onChange={handleInputChange}
            options={[
              { value: 'alone', label: 'Один' },
              { value: 'friends', label: 'С друзьями / близкими' },
              { value: 'children', label: 'С детьми' },
            ]}
          />
        </FormItem>

        {formData.companions === 'children' && (
          <FormItem top="Возраст детей (по желанию)">
            <ChipsInput
              placeholder="Укажите возраст детей через запятую"
              name="childrenAges"
              value={formData.childrenAges}
              onChange={handleChipsInputChange}
              delimiter=","
            />
          </FormItem>
        )}

        {!showTransport ? (
          <CellButton onClick={() => setShowTransport(true)}>Указать вид транспорта</CellButton>
        ) : (
          <FormLayoutGroup
            mode="horizontal"
            segmented
            removable
            onRemove={() => setShowTransport(false)}
          >
            <FormItem top="Вид транспорта (по желанию)">
              <Select
                name="transport"
                value={formData.transport}
                onChange={handleInputChange}
                options={[
                  { value: '', label: 'Не указано' },
                  { value: 'plane', label: 'Самолет' },
                  { value: 'train', label: 'Поезд' },
                  { value: 'car', label: 'Автомобиль' },
                ]}
              />
            </FormItem>
          </FormLayoutGroup>
        )}

        {!showTimeZone ? (
          <CellButton onClick={() => setShowTimeZone(true)}>Указать часовой пояс</CellButton>
        ) : (
          <FormLayoutGroup
            mode="horizontal"
            segmented
            removable
            onRemove={() => setShowTimeZone(false)}
          >
            <FormItem top="Часовой пояс места назначения (по желанию)">
              <Select
                name="timeZone"
                value={formData.timeZone}
                onChange={handleInputChange}
                placeholder="Выберите часовой пояс"
                options={[
                  { value: '', label: 'Не указано' },
                  { value: 'UTC', label: 'UTC' },
                  { value: 'UTC+1', label: 'UTC+1 (Берлин, Париж)' },
                  { value: 'UTC+2', label: 'UTC+2 (Киев, Хельсинки)' },
                  { value: 'UTC+3', label: 'UTC+3 (Москва, Стамбул)' },
                  { value: 'UTC+4', label: 'UTC+4 (Дубай, Баку)' },
                  { value: 'UTC+5', label: 'UTC+5 (Ташкент, Екатеринбург)' },
                  { value: 'UTC+8', label: 'UTC+8 (Пекин, Сингапур)' },
                  { value: 'UTC+9', label: 'UTC+9 (Токио, Сеул)' },
                  { value: 'UTC-5', label: 'UTC-5 (Нью-Йорк, Богота)' },
                  { value: 'UTC-8', label: 'UTC-8 (Лос-Анджелес, Ванкувер)' }
                ]}
              />
            </FormItem>
          </FormLayoutGroup>
        )}

        <FormItem>
          <Button
            size="l"
            stretched
            onClick={handleSubmit}
            loading={submitting}
          >
            Сохранить
          </Button>
        </FormItem>
      </Group>
    </Panel>
  );
};

UserForm.propTypes = {
  id: PropTypes.string.isRequired,
};