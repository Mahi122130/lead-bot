import {
    UnlockService
}
from "./Unlock.service";



const unlockService =
new UnlockService();



export class DashboardService {



generateDays(
registrationDate:Date
){


return [

1,2,3,4,5,6,7

].map(
(day)=>{


return {


day,


unlocked:
unlockService.isDayUnlocked(
registrationDate,
day
),



unlockDate:
unlockService.getUnlockDate(
registrationDate,
day
)


}



});


}


}