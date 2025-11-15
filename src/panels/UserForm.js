import {
  Panel,
  RadioGroup,
  FormItem,
  Radio,
  Select,
  Button,
  FormLayoutGroup,
  Group,
  DateInput,
  CellButton,
  useTodayDate,
  ChipsInput,
  FormStatus,
} from "@vkontakte/vkui";
import { useRouteNavigator } from "@vkontakte/vk-mini-apps-router";
import PropTypes from "prop-types";
import { useState } from "react";
import axios from "axios";

export const UserForm = ({ id }) => {
  const routeNavigator = useRouteNavigator();
  const today = useTodayDate();

  const [formData, setFormData] = useState({
    startDate: null,
    endDate: null,
    destinationType: "country",
    countryCity: "",
    companions: "alone",
    childrenAges: [],
    transport: "",
    timeZone: "",
  });

  const [errors, setErrors] = useState({
    startDate: "",
    endDate: "",
    dateRange: "",
    startDatePast: "",
    endDatePast: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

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
      startDate: "",
      endDate: "",
      dateRange: "",
      startDatePast: "",
      endDatePast: "",
    };
    let isValid = true;

    if (!formData.startDate) {
      newErrors.startDate = "Укажите дату начала";
      isValid = false;
    }

    if (!formData.endDate) {
      newErrors.endDate = "Укажите дату окончания";
      isValid = false;
    }

    if (formData.startDate) {
      const start = new Date(formData.startDate);
      start.setHours(0, 0, 0, 0);
      const todayZero = new Date(today);
      todayZero.setHours(0, 0, 0, 0);
      if (start < todayZero) {
        newErrors.startDatePast = "Дата начала не может быть в прошлом";
        isValid = false;
      }
    }

    if (formData.endDate) {
      const end = new Date(formData.endDate);
      end.setHours(0, 0, 0, 0);
      const todayZero = new Date(today);
      todayZero.setHours(0, 0, 0, 0);
      if (end < todayZero) {
        newErrors.endDatePast = "Дата окончания не может быть в прошлом";
        isValid = false;
      }
    }

    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(0, 0, 0, 0);

      if (start > end) {
        newErrors.dateRange = "Дата начала не может быть позже даты окончания";
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError("");

    // Преобразуем возрасты детей в числа, фильтруем некорректные значения
    const childrenAgesNumbers = formData.childrenAges
      .map((age) => {
        const ageStr = String(age).trim();
        const num = Number(ageStr);
        return ageStr === "" || isNaN(num) ? null : num;
      })
      .filter((age) => age !== null && age >= 0 && age <= 150);

    const payload = {
      ...formData,
      childrenAges: childrenAgesNumbers, // теперь это массив чисел
      startDate: formData.startDate
        ? formData.startDate.toISOString().split("T")[0]
        : null,
      endDate: formData.endDate
        ? formData.endDate.toISOString().split("T")[0]
        : null,
      timeZone: formData.timeZone || null,
    };

    try {
      const response = await axios.post(
        "https://team-13-71a05cwm.hack.prodcontest.ru/api/form",
        { ...payload, userid: localStorage.getItem("userid") },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log(response.data);
      routeNavigator.back();
    } catch (e) {
      console.error(e);
      if (e.response) {
        setSubmitError(
          `Ошибка сервера: ${e.response.status} - ${
            e.response.data.message || "Неизвестная ошибка"
          }`
        );
      } else if (e.request) {
        setSubmitError("Ошибка сети: не удается подключиться к серверу");
      } else {
        setSubmitError("Произошла ошибка при отправке запроса");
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
            status={
              errors.startDate || errors.startDatePast ? "error" : "default"
            }
            bottom={
              errors.startDate || errors.startDatePast || "* Обязательное поле"
            }
          >
            <DateInput
              value={formData.startDate}
              onChange={(value) => handleDateChange("startDate", value)}
              mindate={today}
            />
          </FormItem>
          <FormItem
            top="Дата конца поездки"
            status={
              errors.endDatePast || errors.dateRange ? "error" : "default"
            }
            bottom={errors.endDatePast || errors.dateRange || ""}
          >
            <DateInput
              value={formData.endDate}
              onChange={(value) => handleDateChange("endDate", value)}
              mindate={today}
            />
          </FormItem>
        </FormLayoutGroup>

        <FormLayoutGroup mode="horizontal" segmented>
          <FormItem top="Куда едем">
            <Select
              name="destinationType"
              value={formData.destinationType}
              onChange={handleInputChange}
              options={[
                { value: "country", label: "По стране" },
                { value: "abroad", label: "За границу" },
              ]}
            />
          </FormItem>

          <FormItem
            top={
              formData.destinationType === "country"
                ? "Город или регион"
                : "Страна назначения"
            }
          >
            {formData.destinationType === "country" ? (
              <Select
                name="timeZone"
                value={formData.timeZone}
                onChange={handleInputChange}
                placeholder="Начните вводить город"
                searchable
                options={[
                  { value: "", label: "Не указано" },
                  {
                    value: "UTC+2",
                    label: "Калининград, Балтийск, Советск, Черняховск",
                  },
                  {
                    value: "UTC+3",
                    label:
                      "Москва, Санкт-Петербург, Нижний Новгород, Казань, Воронеж, Сочи",
                  },
                  {
                    value: "UTC+4",
                    label:
                      "Самара, Саратов, Ульяновск, Тольятти, Пенза, Оренбург",
                  },
                  {
                    value: "UTC+5",
                    label:
                      "Екатеринбург, Челябинск, Тюмень, Курган, Магнитогорск",
                  },
                  {
                    value: "UTC+6",
                    label: "Омск, Новосибирск, Томск, Барнаул, Кемерово",
                  },
                  {
                    value: "UTC+7",
                    label: "Красноярск, Новокузнецк, Абакан, Горно-Алтайск",
                  },
                  {
                    value: "UTC+8",
                    label: "Иркутск, Улан-Удэ, Ангарск, Братск",
                  },
                  {
                    value: "UTC+9",
                    label: "Якутск, Хабаровск, Благовещенск, Чита",
                  },
                  {
                    value: "UTC+10",
                    label: "Владивосток, Находка, Уссурийск, Артём",
                  },
                  {
                    value: "UTC+11",
                    label: "Магадан, Южно-Сахалинск, Южно-Курильск",
                  },
                  {
                    value: "UTC+12",
                    label: "Петропавловск-Камчатский, Анадырь, Эгвекинот",
                  },
                ]}
              />
            ) : (
              <Select
                name="timeZone"
                value={formData.timeZone}
                onChange={handleInputChange}
                placeholder="Начните вводить страну"
                searchable
                options={[
                  { value: "", label: "Не выбрано" },
                  {
                    value: "UTC+1",
                    label:
                      "Португалия, Испания, Франция, Германия, Италия, Польша, Чехия, Тунис, Марокко",
                  },
                  {
                    value: "UTC+2",
                    label:
                      "Греция, Финляндия, Болгария, Египет, ЮАР, Украина, Румыния",
                  },
                  {
                    value: "UTC+3",
                    label:
                      "Турция, Армения, Грузия, Абхазия, Саудовская Аравия, Катар",
                  },
                  { value: "UTC+4", label: "ОАЭ, Оман, Азербайджан, Сейшелы" },
                  {
                    value: "UTC+5",
                    label: "Казахстан, Узбекистан, Пакистан, Мальдивы",
                  },
                  { value: "UTC+5.5", label: "Индия, Шри-Ланка" },
                  {
                    value: "UTC+7",
                    label: "Таиланд, Вьетнам, Камбоджа, Индонезия (запад)",
                  },
                  {
                    value: "UTC+8",
                    label: "Китай, Сингапур, Малайзия, Филиппины, Бруней",
                  },
                  {
                    value: "UTC+9",
                    label: "Япония, Южная Корея, Монголия, Индонезия (центр)",
                  },
                  {
                    value: "UTC+10",
                    label: "Австралия (Брисбен), Папуа – Новая Гвинея",
                  },
                  {
                    value: "UTC+11",
                    label: "Австралия (Сидней), Новая Каледония, Вануату",
                  },
                  { value: "UTC+12", label: "Новая Зеландия, Фиджи" },
                  {
                    value: "UTC-3",
                    label: "Аргентина, Бразилия (восток), Уругвай, Чили",
                  },
                  {
                    value: "UTC-4",
                    label: "Доминикана, Венесуэла, Боливия, Кюрасао",
                  },
                  {
                    value: "UTC-5",
                    label:
                      "США (восток), Канада (восток), Куба, Колумбия, Перу, Эквадор",
                  },
                  {
                    value: "UTC-6",
                    label:
                      "США (центр), Канада (центр), Мексика, Гватемала, Гондурас",
                  },
                  {
                    value: "UTC-7",
                    label: "США (горы), Канада (Альберта), Мексика (Чиуауа)",
                  },
                  {
                    value: "UTC-8",
                    label: "США (запад), Канада (Брит. Колумбия)",
                  },
                  { value: "UTC-9", label: "США (Аляска)" },
                  { value: "UTC-10", label: "США (Гавайи), Таити" },
                ]}
              />
            )}
          </FormItem>
        </FormLayoutGroup>

        <FormItem top="Состав">
          <Select
            name="companions"
            value={formData.companions}
            onChange={handleInputChange}
            options={[
              { value: "alone", label: "Один" },
              { value: "friends", label: "С друзьями / близкими" },
              { value: "children", label: "С детьми" },
            ]}
          />
        </FormItem>

        {formData.companions === "children" && (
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

        <FormItem top="Вид транспорта">
          <RadioGroup
            mode="horizontal"
            value={formData.transport}
            onChange={handleInputChange}
          >
            <Radio name="transport" value="plane">
              Самолет
            </Radio>
            <Radio name="transport" value="train">
              Поезд
            </Radio>
            <Radio name="transport" value="car">
              Автомобиль
            </Radio>
          </RadioGroup>
          <CellButton
            style={{ marginTop: "12px" }}
            onClick={() => {
              setFormData((prev) => ({ ...prev, transport: "" }));
            }}
          >
            Убрать транспорт
          </CellButton>
        </FormItem>
        {/* {!showTransport ? (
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
)} */}
        {/* {!showTimeZone ? (
  <CellButton onClick={() => setShowTimeZone(true)}>
    Указать часовой пояс
  </CellButton>
) : (
  <FormLayoutGroup
    mode="horizontal"
    segmented
    removable
    onRemove={() => setShowTimeZone(false)}
  >
    <FormItem top="Часовой пояс (поиск по городам)">
      <Select
        name="timeZone"
        value={formData.timeZone}
        onChange={handleInputChange}
        placeholder="Начните вводить город"
        searchable
        options={[
          { value: '', label: 'Не указано' },
          { value: 'UTC+2', label: 'Калининград, Балтийск, Советск, Черняховск' },
          { value: 'UTC+3', label: 'Москва, Санкт-Петербург, Нижний Новгород, Казань, Воронеж, Сочи' },
          { value: 'UTC+4', label: 'Самара, Саратов, Ульяновск, Тольятти, Пенза, Оренбург' },
          { value: 'UTC+5', label: 'Екатеринбург, Челябинск, Тюмень, Курган, Магнитогорск' },
          { value: 'UTC+6', label: 'Омск, Новосибирск, Томск, Барнаул, Кемерово' },
          { value: 'UTC+7', label: 'Красноярск, Новокузнецк, Абакан, Горно-Алтайск' },
          { value: 'UTC+8', label: 'Иркутск, Улан-Удэ, Ангарск, Братск' },
          { value: 'UTC+9', label: 'Якутск, Хабаровск, Благовещенск, Чита' },
          { value: 'UTC+10', label: 'Владивосток, Находка, Уссурийск, Артём' },
          { value: 'UTC+11', label: 'Магадан, Южно-Сахалинск, Южно-Курильск' },
          { value: 'UTC+12', label: 'Петропавловск-Камчатский, Анадырь, Эгвекинот' },
        ]}
      />
    </FormItem>
  </FormLayoutGroup>
)} */}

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
