import { IUser } from "../models/User.model";


export interface IUserRepository {


    findByTelegramId(
        telegramId:number
    ):Promise<IUser | null>;



    create(
        data:Partial<IUser>
    ):Promise<IUser>;



    update(
        id:string,
        data:Partial<IUser>
    ):Promise<IUser | null>;

}