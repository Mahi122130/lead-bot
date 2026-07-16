import {
    ProgressModel,
    IProgress
}
from "../models/Progress.model";



export class ProgressRepository {



async create(
    data:Partial<IProgress>
){

    return ProgressModel.create(
        data
    );

}



async findByUserId(
    userId:string
){

    return ProgressModel.findOne({
        userId
    } as any);

}



async update(
    userId:string,
    data:Partial<IProgress>
){

    return ProgressModel.findOneAndUpdate(

        {
            userId
        } as any,

        data,

        {
            new:true
        }

    );

}


}