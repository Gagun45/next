'use server'

import {ICar} from "@/models/ICar";
import {carsService} from "@/services/api.service";

export const getAllCars = async ():Promise<ICar[]> => {
    return await carsService.getCars()
}