import { Adherant } from "./Adherant.entite";

export class Annonce {
  constructor(
    public id?: number,
    public nom?: string,
    public description?: string,
    public lieu?: string,
    public date?: string,
     public image?: string,
    public adherant ?:Adherant
  ) {}
}