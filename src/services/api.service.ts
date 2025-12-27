import {ICar} from "@/models/ICar";
import {axiosInstance} from "@/services/axios";
import {urls} from "@/constants/urls";

export const carsService = {
    getCars: async (): Promise<ICar[]> => {
        const res = await axiosInstance.get<ICar[]>(urls.cars)
        return res.data
    },
    addCar: async (formData:FormData): Promise<ICar> => {
        const res = await axiosInstance.post<ICar>(urls.cars, formData)
        return res.data
    }
}