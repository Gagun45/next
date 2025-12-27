import {getAllCars} from "@/actions/serverActions";
import {Car} from "@/components/cars/car/Car";

export const Cars = async () => {
    const cars = (await getAllCars()).toReversed()
    return (
        <ul>
            {cars.map((car) => (
                <Car key={car.id} car={car} />
            ))}
        </ul>
    );
};