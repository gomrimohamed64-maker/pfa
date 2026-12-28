import { Adherant } from "./Adherant.entite";
import { Annonce } from "./Annonce.entite";
import { Annonces } from "./Annonces.entite";

export class Commentaire {
  constructor(
    public id?: number,
    public adherant?: Adherant,
     public annonce?:Annonce,
    public comment?: string
  ) {}
}
