'use server'

import {ICar} from "@/models/ICar";
import {carsService} from "@/services/api.service";
import {redirect} from "next/navigation";

export const getAllCars = async ():Promise<ICar[]> => {
    return await carsService.getCars()
}

export const addNewCar = async (formData: FormData):Promise<void> => {
    await carsService.addCar(formData)
    redirect('/cars')
}