import { ICourseDay } 
from "../models/CourseDay.model";



export interface ICourseRepository{


    findByDay(
        day:number
    ):
    Promise<ICourseDay | null>;



    getAll():
    Promise<ICourseDay[]>;



    create(
        data:Partial<ICourseDay>
    ):
    Promise<ICourseDay>;

}