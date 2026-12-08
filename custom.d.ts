type responseItemType = {
  id: string;
  name: string;
};

type WeatherDetailType = {
  zipcode: string;
  weather: string;
  temp?: number; // علامت سوال یعنی این ویژگی "اختیاری" است
};

interface WeatherQueryInterface {
  zipcode: string;
}
