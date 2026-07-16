import { IUserRepository } from "./IUser.repository";

import {
    UserModel,
    IUser
}
from "../models/User.model";



export class UserRepository
implements IUserRepository {



async findByTelegramId(
    telegramId:number
){

    return UserModel.findOne({
        telegramId
    });

}



async create(
    data:Partial<IUser>
){

    return UserModel.create(data);

}



async update(
    id:string,
    data:Partial<IUser>
){

    return UserModel.findByIdAndUpdate(
        id,
        data,
        {
            new:true
        }
    );

}


}