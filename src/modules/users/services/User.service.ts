import { UserRepository } from "../repositories/User.repository";


export class UserService {

    private userRepository: UserRepository;


    constructor(){

        this.userRepository = new UserRepository();

    }


    async findOrCreateUser(
        data:{
            telegramId:number;
            telegramUsername?:string;
        }
    ){

        const existingUser =
            await this.userRepository.findByTelegramId(
                data.telegramId
            );


        if(existingUser){

            return {
                exists:true,
                user:existingUser
            };

        }


        return {
            exists:false,
            user:null
        };

    }


}