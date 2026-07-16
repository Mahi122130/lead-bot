const uploadSessions =
new Map<number,number>();



export class AdminUploadService {



setDay(
telegramId:number,
day:number
){

uploadSessions.set(
telegramId,
day
);

}



getDay(
telegramId:number
){

return uploadSessions.get(
telegramId
);

}



remove(
telegramId:number
){

uploadSessions.delete(
telegramId
);

}


}