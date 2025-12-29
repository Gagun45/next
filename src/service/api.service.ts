import {urls} from "@/constants/urls";
import {ICar} from "@/models/ICar";

export const apiService = {
    getCars: async ():Promise<ICar[]> => {
        const res = await fetch(urls.cars);
        const cars = await res.json() as ICar[];
        return cars
    }
}