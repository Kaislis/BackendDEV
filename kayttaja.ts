//creating a class for kayttaja
export class Kayttaja {
    id: number;
    nimi: string;
    salasana: string;
    rooli: string;
    constructor(id: number, nimi: string, salasana: string, rooli: string) {
        this.id = id;
        this.nimi = nimi;
        this.salasana = salasana;
        this.rooli = rooli;
    }}

    function createKayttaja(
        id: number, 
        nimi: string, 
        salasana: string, 
        rooli: string): Kayttaja {
        return new Kayttaja(id, nimi, salasana, rooli);
    }

    function poistaKayttaja(kayttaja: Kayttaja): void {
        //poista kayttaja tietokannasta
    }