'use client'

import {useForm} from "react-hook-form";
import {joiResolver} from "@hookform/resolvers/joi";
import {newCarValidator} from "@/validators/NewCarValidator";
import {INewCar} from "@/models/INewCar";
import {addCar} from "@/actions/server.actions";
import {useRouter} from "next/navigation";

export const NewCarForm = () => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<INewCar>({mode: 'all', resolver: joiResolver(newCarValidator)})
    const onSubmit = async (data: INewCar) => {
        await addCar(data)
        router.push("/cars")
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className={'flex flex-col max-w-64 border p-2 space-y-2'}>
            <input type="text" placeholder={'Brand'} {...register('brand')}/>
            {errors.brand && <p className={'text-red-400'}>{errors.brand.message}</p>}
            <input type="number" placeholder={'Price'} {...register('price')}/>
            {errors.price && <p className={'text-red-400'}>{errors.price.message}</p>}
            <input type="number" placeholder={'Year'} {...register('year')}/>
            {errors.year && <p className={'text-red-400'}>{errors.year.message}</p>}
            <button>Add car</button>
        </form>
    );
};