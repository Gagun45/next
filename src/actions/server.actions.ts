'use server'

import {INewCar} from "@/models/INewCar";
import {apiService} from "@/service/api.service";
import {revalidatePath} from "next/cache";

export const addCar = async (car: INewCar) => {
    const addedCar = await apiService.addCar(car);
    revalidatePath('/cars')
    return addedCar;
}