import {apiService} from "@/service/api.service";
import {Car} from "@/components/car/Car";

export const Cars = async () => {
    const cars = (await apiService.getCars()).toReversed();
    return (
        <ul>
            {cars.map((car) => (<Car key={car.id} car={car}/>))}
        </ul>
    );
};