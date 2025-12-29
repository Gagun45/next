import {urls} from "@/constants/urls";
import {ICar} from "@/models/ICar";
import {INewCar} from "@/models/INewCar";

export const apiService = {
    getCars: async ():Promise<ICar[]> => {
        const res = await fetch(urls.cars);
        const cars = await res.json() as ICar[];
        return cars
    },
    addCar: async (car:INewCar):Promise<ICar> => {
        const res = await fetch(urls.cars, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(car)});
        const newCar = await res.json() as ICar;
        return newCar;
    }
}