import { Adherant } from "./Adherant.Entite";
import { Annonces } from "./Annonces.Entite";

export class Commentaire {
  constructor(
    public id?: number,
    public comment?: string,
    public adherant?: Adherant,
    public annonces?: Annonces
  ) {}
}