import {db} from "./data";
import Weather from "@/pages/components/weather";

interface WeatherInterface {
    zip: string;
    weather: string;
    tempC: string;
    tempF: string;
    friends: string[];
    info: string | null;
}

export const resolvers = {
    Query: {
        weather: async (_: any, param: WeatherInterface) => {
            return[db.find(item => item.zip === param.zip)];
        }
    },
    LocationWeatherType: {
        friends: (parent: WeatherInterface) => {
            return parent.friends
                .map((zip) => db.find(item => item.zip === zip))
                .filter(Boolean);
        }
    },
    Mutation: {
        weather: async (_: any, param: {data : WeatherInterface}) => {
            return[db.find(item => item.zip === param.data.zip)];
        }
    }
};