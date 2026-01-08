import { Role } from "./role";

export interface User {
    id:number;
    nom:string;
    email:string;
    password:string;
    tel:string;
    role:Role;
    dateCreation:Date;
    actif:boolean;
}