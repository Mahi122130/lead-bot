import {
    AdminRepository
}
from "../repositories/Admin.repository";



const repository =
new AdminRepository();




export class AdminService {



async isAdmin(
telegramId:number
){


const admin =
await repository.findByTelegramId(
    telegramId
);



return !!admin;


}



async createAdmin(
data:any
){

return repository.create(
data
);


}


}