import dayjs from "dayjs";


export class UnlockService {



isDayUnlocked(
registrationDate:Date,
dayNumber:number
){


const today =
dayjs();



const registered =
dayjs(
registrationDate
);



const daysPassed =
today.diff(
registered,
"day"
);



return daysPassed >= dayNumber - 1;


}





getUnlockDate(
registrationDate:Date,
dayNumber:number
){


return dayjs(
registrationDate
)
.add(
dayNumber - 1,
"day"
)
.toDate();


}


}