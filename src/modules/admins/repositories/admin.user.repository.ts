
import {
    UserModel
}
from "../../users/models/User.model";



export class AdminUserRepository {



async findAll(){


return await UserModel
.find()
.sort({
createdAt:-1
});


}




async count(){


return await UserModel.countDocuments();


}



}