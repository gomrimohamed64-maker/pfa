import { Adherant } from "./Adherant.Entite";

export class Annonces {
  constructor(
    public id?: number,
    public nom?: string,
    public description?: string,
    public lieu?: string,
    public date?: string,
    public image?: string,
    public adherant?: Adherant
  ) {}
}