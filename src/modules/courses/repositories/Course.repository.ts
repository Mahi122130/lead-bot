import {
    CourseDayModel,
    ICourseDay
}
from "../models/CourseDay.model";


import {
    ICourseRepository
}
from "./ICourse.repository";



export class CourseRepository
implements ICourseRepository{


async findByDay(
    day:number
){

return CourseDayModel.findOne({

    dayNumber:day,

    isActive:true

});


}



async getAll(){

return CourseDayModel.find()
.sort({

dayNumber:1

});

}




async create(
data:Partial<ICourseDay>
){

return CourseDayModel.create(
    data
);

}


}