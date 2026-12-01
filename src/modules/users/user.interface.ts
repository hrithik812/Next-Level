export interface IUser{
    name:string;
    email:string;
    age?:number|null;
    password:string; 
    is_active?:boolean;
    role?:string;
}