import { Statut } from "./statut";
import { User } from "./user";

export interface Candidature {
    id: number;
    nom: string;
    statut: Statut;
    stagiaire: User;
    etablissement: string;
    niveau: string;
    domaine: string;
    dateCreation: Date;
    dateValidation?: Date;

}