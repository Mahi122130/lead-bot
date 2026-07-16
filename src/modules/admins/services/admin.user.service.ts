import {
    AdminUserRepository
}
from "../repositories/admin.user.repository";



const repository =
new AdminUserRepository();



export class AdminUserService {



async getUsers(){


return await repository.findAll();


}




async getTotalUsers(){


return await repository.count();


}



}