import {FC} from "react";
import {ICar} from "@/models/ICar";

type Props = { car: ICar };
export const Car :FC<Props>= ({car:{id,brand}}) => {
    return (
        <li>
            {id} - {brand}
        </li>
    );
};