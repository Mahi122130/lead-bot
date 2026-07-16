import {
    CourseRepository
}
from "../repositories/Course.repository";



const repository =
new CourseRepository();



export class CourseService{


async getDay(
day:number
){

return repository.findByDay(
    day
);

}



async getAll(){

return repository.getAll();

}



}