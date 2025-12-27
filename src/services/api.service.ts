import {ICar} from "@/models/ICar";
import {axiosInstance} from "@/services/axios";

export const carsService = {
    getCars: async (): Promise<ICar[]> => {
        const res = await axiosInstance.get<ICar[]>('/cars')
        return res.data
    }
}