export class Contact{
    constructor(
        public id ?: number,
        public nom ?: string,
        public email ?: string,
        public telephone ?:number,
        public sujet ?:string,
        public msg?: string
    ){}
}