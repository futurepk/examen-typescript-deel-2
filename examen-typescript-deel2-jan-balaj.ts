// Examen TypeScript, deel 2: praktijk
// Naam: Jan Balaj
// Datum: 17/12/2026
//
// Hernoem dit bestand naar examen-typescript-deel2-voornaam-familienaam.ts
//
// Uitvoeren:        npx tsx examen-typescript-deel2-voornaam-familienaam.ts
// Types nakijken:   npx tsc --strict --noEmit --target es2022 examen-typescript-deel2-voornaam-familienaam.ts
//
// Wijzig de gegevens en de testblokken niet.

// ---------- Deel A: Types en data verwerken ----------

// A1: schrijf hier de types Categorie en Bestelling.
// Zolang die types ontbreken, geeft de lijst hieronder een typefout. Dat is normaal.

type Categorie = "friet" | "snack" | "drank";

type Bestelling = {
  id: number;
  klant: string;
  gerecht: string;
  categorie: Categorie;
  prijs: number;
  aantal: number;
  betaald: boolean;
  opmerking?: string;
};

// Gegevens (niet wijzigen)
const bestellingen: Bestelling[] = [
  {
    id: 1,
    klant: "Noor",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 2,
    klant: "Sam",
    gerecht: "Bicky burger",
    categorie: "snack",
    prijs: 5,
    aantal: 1,
    betaald: false,
    opmerking: "zonder ui",
  },
  {
    id: 3,
    klant: "Noor",
    gerecht: "Cola",
    categorie: "drank",
    prijs: 2.5,
    aantal: 2,
    betaald: true,
  },
  {
    id: 4,
    klant: "Lotte",
    gerecht: "Friet klein",
    categorie: "friet",
    prijs: 3,
    aantal: 4,
    betaald: false,
  },
  {
    id: 5,
    klant: "Emir",
    gerecht: "Frikandel",
    categorie: "snack",
    prijs: 2.5,
    aantal: 3,
    betaald: true,
    opmerking: "extra mayo",
  },
  {
    id: 6,
    klant: "Sam",
    gerecht: "Water",
    categorie: "drank",
    prijs: 2,
    aantal: 1,
    betaald: true,
  },
  {
    id: 7,
    klant: "Lotte",
    gerecht: "Kaaskroket",
    categorie: "snack",
    prijs: 3,
    aantal: 2,
    betaald: true,
  },
  {
    id: 8,
    klant: "Jef",
    gerecht: "Friet groot",
    categorie: "friet",
    prijs: 4.5,
    aantal: 1,
    betaald: false,
  },
];

// A2: bedrag

function bedrag(b: Bestelling): number {
  return b.prijs * b.aantal;
}
// A3: openstaand

function openstaand(lijst: Bestelling[]): number[] {
  return lijst
    .filter((b) => !b.betaald)
    .sort((a, b) => bedrag(b) - bedrag(a))
    .map((b) => b.id);
}

// A4: omzet

function omzet(lijst: Bestelling[]): number {
  return lijst.filter((b) => b.betaald).reduce((som, b) => som + bedrag(b), 0);
}

// A5: label

function label(b: Bestelling): string {
  const tekst = `#${b.id} ${b.klant}: ${b.aantal}x ${b.gerecht} (€${bedrag(b).toFixed(2)})`;
  return b.opmerking ? `${tekst} [${b.opmerking}]` : tekst;
}

// ---------- Deel B: Unions, Record, Set en Map ----------

// B1: type Betaling en functie beschrijf

type Betaling =
  | { soort: "cash"; ontvangen: number }
  | { soort: "kaart"; laatste4: string }
  | { soort: "bon"; code: string; waarde: number };

function beschrijf(betaling: Betaling, teBetalen: number): string {
  switch (betaling.soort) {
    case "cash":
      return `Cash: €${(betaling.ontvangen - teBetalen).toFixed(2)} terug`;
    case "kaart":
      return `Kaart eindigend op ${betaling.laatste4}: €${teBetalen.toFixed(2)}`;
    case "bon":
      return `Bon ${betaling.code}: nog €${(teBetalen - betaling.waarde).toFixed(2)} te betalen`;
    default: {
      const nooit: never = betaling;
      return nooit;
    }
  }
}

// B2: omzetPerCategorie

function omzetPerCategorie(lijst: Bestelling[]): Record<Categorie, number> {
  const result: Record<Categorie, number> = { friet: 0, snack: 0, drank: 0 };
  for (const b of lijst) {
    if (b.betaald) result[b.categorie] += bedrag(b);
  }
  return result;
}

// B3: aantalKlanten en stuksPerKlant

function aantalKlanten(lijst: Bestelling[]): number {
  return new Set(lijst.map((b) => b.klant)).size;
}

function stuksPerKlant(lijst: Bestelling[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const b of lijst) {
    map.set(b.klant, (map.get(b.klant) ?? 0) + b.aantal);
  }
  return map;
}

// ---------- Deel C: Klassen ----------

// C1: MenuItem en Gerecht

abstract class MenuItem {
  constructor(
    public naam: string,
    protected basisprijs: number,
  ) {}

  abstract prijs(): number;

  toString(): string {
    return `${this.naam}: €${this.prijs().toFixed(2)}`;
  }
}

class Gerecht extends MenuItem {
  constructor(
    naam: string,
    basisprijs: number,
    private sauzen: string[],
  ) {
    super(naam, basisprijs);
  }

  override prijs(): number {
    return this.basisprijs + this.sauzen.length * 0.8;
  }
}

// C2: Drank

class Drank extends MenuItem {
  constructor(
    naam: string,
    basisprijs: number,
    private statiegeld: boolean,
  ) {
    super(naam, basisprijs);
  }

  override prijs(): number {
    return this.statiegeld ? this.basisprijs + 0.25 : this.basisprijs;
  }

  override toString(): string {
    return this.statiegeld
      ? `${super.toString()} (incl. statiegeld)`
      : super.toString();
  }
}

// C3: Menukaart

class Menukaart {
  private items: MenuItem[] = [];

  voegToe(item: MenuItem): void {
    this.items.push(item);
  }

  aantal(): number {
    return this.items.length;
  }

  totaal(): number {
    return this.items.reduce((som, item) => som + item.prijs(), 0);
  }

  duurste(): MenuItem | undefined {
    if (this.items.length === 0) return undefined;
    return this.items.reduce((max, item) =>
      item.prijs() > max.prijs() ? item : max,
    );
  }

  namen(): string[] {
    return this.items
      .map((item) => item.naam)
      .sort((a, b) => a.localeCompare(b));
  }
}

// ---------- Deel D: Toelichting (schrijf je antwoorden als commentaar) ----------

// D1: AI-logboek

// Prompt 1:

/*geef me enkel de stukken code, per vraag en maak geen fouten. zorg dat alles correct is volgens de opgave. Ik gaf hem een foto mee
van de opgave en het startbestand. */

// Wat ik met het antwoord deed:

/*Per deelvraag bekeek ik de code en keek of ik het wel verstond. Ik dacht ook na of het wel overeenkwam met wat we in de les/groenhuis
zagen zodat de structuur logisch in mekaar zit. Na elk deel controleerde ik of de verwachte uitvoer gelijk was.*/

// Prompt 2:

/* let niet op deel D. controleer of alles juist is. 
let ook op mogelijk fouten wanneer iets wordt ingegeven wat niet mag. 
let op mogelijke valkuilen. de uitvoer moet exact zijn zoals de verwachte uitvoer.
Ik gaf ook fotos van het volledig examen en het nieuwe, ingevulde bestand*/

// Wat ik met het antwoord deed:

/* Ik las de uitvoer die claude gaf en probeerde het te volgen. Volgens hem is de code veilig voor valkuilen en foutieve waardes die 
ingevoerd zouden kunnen worden. Hij gaf ook de zaken mee waarop hij getest heeft zoals foute objecten maken, foute invoer meegeven, foute types etc.

*/

// D2a:

/* In het type Betaling (wat een discriminated union is) heeft elk objecttype een soort en een vaste waarde. Bij soort: "kaart" is dat laatste4:string.
In bescrijf wordt er een switch gebruikt dat de soort controleert (=narrowing). Dus wanneer case: "kaart" dan weet je 
dat je enkel nog naar "kaart" moet kijken en zoals beschreven in Betaling is het dan {soort: "kaart"; laatste4: string} dus daarom bestaat
laatste 4 daar */

// D2b:

/* Cannot creat an instance of an abstract class. MenuItem is een abstracte klasse, daar kan je geen objecten van maken. Een abstracte
klasse dient als soort sjabloon voor de subklasses. In MenuItem wordt beschreven welke velden, functies... de subklasses minsten moeten
hebben of wat ze overerven, zoals bijvoorbeeld de abstracte funtie prijs(), die in MenuItem nog leeg is. */

// ---------- Testblokken ----------
// Haal de commentaartekens /* en */ rond een testblok weg zodra je dat deel af hebt.

console.log("--- Deel A ---");
console.log("A2:", bedrag(bestellingen[0]), bedrag(bestellingen[4]));
console.log("A3:", openstaand(bestellingen));
console.log("A4:", omzet(bestellingen));
console.log("A5a:", label(bestellingen[0]));
console.log("A5b:", label(bestellingen[1]));

console.log("--- Deel B ---");
console.log("B1a:", beschrijf({ soort: "cash", ontvangen: 20 }, 12.5));
console.log("B1b:", beschrijf({ soort: "kaart", laatste4: "4417" }, 9));
console.log("B1c:", beschrijf({ soort: "bon", code: "KERMIS", waarde: 5 }, 12));
console.log("B2:", omzetPerCategorie(bestellingen));
console.log("B3a:", aantalKlanten(bestellingen));
const perKlant = stuksPerKlant(bestellingen);
console.log(
  "B3b:",
  perKlant.get("Lotte"),
  perKlant.get("Sam"),
  perKlant.has("Mila"),
);

console.log("--- Deel C ---");
const friet = new Gerecht("Friet groot", 4.5, ["mayo", "stoofvleessaus"]);
const cola = new Drank("Cola", 2.5, true);
const water = new Drank("Water", 2, false);
console.log("C1a:", friet.prijs(), friet.toString());
console.log("C2a:", cola.prijs(), water.prijs());
console.log("C2b:", cola.toString());
const kaart = new Menukaart();
console.log("C3a:", kaart.duurste());
kaart.voegToe(cola);
kaart.voegToe(friet);
kaart.voegToe(water);
console.log("C3b:", kaart.aantal(), kaart.totaal());
const top = kaart.duurste();
console.log("C3c:", top === undefined ? "leeg" : top.toString());
console.log("C3d:", kaart.namen());

export {};
