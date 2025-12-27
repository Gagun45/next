import Form from "next/form";
import {addNewCar} from "@/actions/serverActions";

export const AddNewCarForm = () => {
    return (
        <Form action={addNewCar} className={'flex p-4 max-w-64 flex-col gap-2'}>
            <input type={'text'} required name={'brand'} placeholder={'Brand'}/>
            <input type={'number'} min={0} max={1000000} name={'price'} placeholder={'Price'}/>
            <input type={'number'} min={1990} max={2025} name={'year'} placeholder={'Year'}/>
            <button>Add new car</button>
        </Form>
    );
};