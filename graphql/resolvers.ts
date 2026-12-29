// graphql/resolvers.ts
import { db } from "./data";

// تعریف اینترفیس برای اینکه تایپ‌اسکریپت بداند ساختار داده‌ها چگونه است
declare interface WeatherInterface {
  zip: string;
  weather: string;
  tempC: string;
  tempF: string;
  friends: string[];
}

export const resolvers = {
  Query: {
    // این تابع وقتی اجرا می‌شود که کاربر یک Query برای weather بفرستد
    weather: async (_: any, param: WeatherInterface) => {
      // در اینجا ما در آرایه db می‌گردیم تا موردی که zip آن با ورودی برابر است را پیدا کنیم
      // خروجی را به صورت یک آرایه برمی‌گردانیم چون در Schema مشخص شده که خروجی [LocationWeatherType] است
      const result = db.find((item) => item.zip === param.zip);
      return result ? [result] : [];
    },
  },
  Mutation: {
    // این تابع برای تغییر داده‌هاست (اگرچه در اینجا فقط جستجو می‌کند چون دیتابیس ما استاتیک است)
    weather: async (_: any, param: { data: WeatherInterface }) => {
      // توجه کن که در Mutation، داده‌ها داخل شیء data هستند (طبق ساختار input در Schema)
      const result = db.find((item) => item.zip === param.data.zip);
      return result ? [result] : [];
    },
  },
};
