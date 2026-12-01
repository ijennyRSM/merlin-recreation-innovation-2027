import rawActivities from './activities.json';
export type Day='Monday'|'Tuesday'|'Wednesday'|'Thursday'|'Friday'|'Saturday'|'Sunday';
export type Activity={id:string;name:string;days:Day[];start:string;end:string;audience:string[];category:string;location:string;price?:string;priceStatus?:'unconfirmed'|'complimentary';capacity?:string;reservation?:boolean;series?:string;stamp?:boolean;stampDays?:Day[];membership?:string;note?:string;description:string;interests:string[]};
export const activities=rawActivities as Activity[];
export default activities;
