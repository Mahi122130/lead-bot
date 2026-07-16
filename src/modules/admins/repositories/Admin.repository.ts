import {
    AdminModel
}
from "../models/Admin.model";



export class AdminRepository {



async findByTelegramId(
telegramId:number
){


return AdminModel.findOne({

telegramId,

isActive:true

});


}




async create(
data:any
){

return AdminModel.create(
data
);

}


}