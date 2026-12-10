// Auftragsarbeiten: Beispiele und Texte. Preise gibt es hier bewusst nicht – jedes Stück wird einzeln angefragt und bepreist.
import totoro from '../assets/photos/auftrag-totoro-schale.jpg';
import puertoRico from '../assets/photos/auftrag-puerto-rico-schale.jpg';
import hund from '../assets/photos/auftrag-hund-schale.jpg';
import onePiece from '../assets/photos/auftrag-onepiece-teller.jpg';
import frosch from '../assets/photos/auftrag-frosch-fliese.jpg';
import spiderman from '../assets/photos/auftrag-spiderman-tasse.jpg';
import spidermanRueck from '../assets/photos/auftrag-spiderman-tasse-rueckseite.jpg';
import wunsch from '../assets/photos/auftrag-wunsch-tasse.jpg';

export const auftragExamples = [
  { id: 'hund', src: hund, caption: 'Porträt als Schale', alt: 'Schale mit gemaltem Porträt einer französischen Bulldogge und dem Schriftzug Chérie' },
  { id: 'totoro', src: totoro, caption: 'Schale mit Totoro und Kirschblüten', alt: 'Grüne Schale, innen bemalt mit Totoro, kleinen weißen Wesen und rosa Kirschblüten' },
  { id: 'spiderman', src: spiderman, caption: 'Tasse in Rot und Gold', alt: 'Rote Tasse mit gelbem Henkel, bemalt mit Spider-Man und gelbem Schriftzug' },
  { id: 'puerto-rico', src: puertoRico, caption: 'Schale voller Erinnerungen', alt: 'Helle Schale, innen bemalt mit Flagge, Sonne, Chili, Papaya, Limette, Schildkröte und Seestern' },
  { id: 'one-piece', src: onePiece, caption: 'Teller mit Lieblingsfigur', alt: 'Teller mit gemalter Anime-Figur mit Strohhut, die Nudeln isst, und dem Spruch You will always be my One Piece' },
  { id: 'frosch', src: frosch, caption: 'Fliese mit Frosch', alt: 'Quadratische Fliese mit einem grünen Frosch vor orangem Hintergrund' },
  { id: 'spiderman-rueck', src: spidermanRueck, caption: 'Die Rückseite derselben Tasse', alt: 'Rückseite der roten Tasse mit schwarzem Spinnen-Symbol und dem Spruch With great power comes great responsibility' },
  { id: 'wunsch', src: wunsch, caption: 'Tasse mit Schrift und bemaltem Henkel', alt: 'Cremefarbene Tasse mit schwarzer Schrift, roten Farbspritzern und einem bemalten Henkel' },
] as const;

export const auftragSteps = [
  { title: 'Idee schicken', text: 'Schreib uns per Instagram oder E-Mail, welches Motiv du dir wünschst und wie das Stück aussehen soll – gern mit Foto oder Vorlage.' },
  { title: 'Preis erfahren', text: 'Je nach Aufwand sagen wir dir den Preis vorab. Du weißt also vorher, was dein Wunschstück kostet.' },
  { title: 'Charly macht dein Stück', text: 'Charly übernimmt alles: Sie malt dein Motiv von Hand, glasiert und brennt das Stück. Wie lange das dauert, hängt vom Motiv ab.' },
] as const;

export const auftragChecklist = [
  'Dein Motiv oder deine Idee – gern mit Foto oder Vorlage',
  'Welches Stück es sein soll (z. B. Tasse, Teller, Schale, Fliese)',
  'Ein Text, Name oder Spruch, falls du einen möchtest',
  'Wann du das Stück ungefähr brauchst, wenn es einen Anlass gibt',
] as const;

export const auftragTemplate = [
  'Hallo Lieblingsstück-Team,',
  '',
  'ich möchte gern ein Stück nach meinem Wunsch anfertigen lassen.',
  '',
  'Motiv / Idee (gern mit Foto oder Vorlage):',
  'Gewünschtes Stück (z. B. Tasse, Teller, Schale):',
  'Text / Name / Spruch (falls gewünscht):',
  'Wann ich es ungefähr brauche:',
  'Name und Telefonnummer:',
  '',
  'Viele Grüße',
].join('\n');
