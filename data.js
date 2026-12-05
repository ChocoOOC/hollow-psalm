export const RAW='https://raw.githubusercontent.com/ChocoOOC/hollow-psalm-images/main/';
export const EXPRESSIONS=['Neutral','Happy','Confident','Angry','Furious','Sad','Crying','Afraid','Terrified','Shocked','Suspicious','Thinking','Determined','Exhausted','In pain','Unhinged'];
// Only public, opening-state summaries. The short exchanges below are original promotional dialogue.
export const WITNESSES=[
{id:'seraphine_valcrest',name:'Seraphine Valcrest',age:29,role:'Fallen paladin',soul:'Valiant',place:'Old Pilgrim Quarter',temper:'Disciplined · guarded · protective',goal:'Find her missing sister and the truth behind a massacre.',desc:'Silver armour worn by weather, not ceremony. A faded burgundy mantle. She has come to Veyr with questions that a uniform cannot answer.',quote:'Do not mistake obedience for innocence.',omens:['Who is a letter for, when its recipient cannot be found?','If an order is lawful, why must its record be sealed?','Can a sword protect what it cannot name?'],opinions:[['Garrick','She carries her discipline like a second blade.'],['Lucien','A broken emblem does not settle a question of faith.']]},
{id:'morganna_veyl',name:'Morganna Veyl',age:34,role:'Occult professor',soul:'Enlightened',place:'Cathedral records annex',temper:'Patient · self-assured · inquisitive',goal:'Study the Name in the cathedral’s surviving records.',desc:'Ink, wine-dark lining, an old silver clasp. The professor observes before she speaks. Her patience should not be confused with hesitation.',quote:'An unanswered question is not an invitation to stop.',omens:['Which weighs more: a page, or what was omitted?','What does a signature promise to remember?','Who is observing the observer?'],opinions:[['Aldric','She will correct the footnotes while the room falls down.'],['Elara','Knowledge is not the same thing as permission.']]},
{id:'elara_morwen',name:'Elara Morwen',age:27,role:'Plague surgeon',soul:'Compassionate',place:"Saint’s Infirmary",temper:'Compassionate · analytical · stubborn',goal:'Follow the trail of a missing patient.',desc:'A physician’s coat, a practical satchel, hands accustomed to difficult work. Elara asks who needs help before she asks whether help is safe.',quote:'Tell me where it hurts. We can argue afterwards.',omens:['What remains of a patient when a record disappears?','Can a cure be called mercy without consent?','Who keeps the empty bed ready?'],opinions:[['Morganna','Her objections are rarely careless.'],['Aldric','She asks the question I sometimes ask too late.']]},
{id:'vesper_rook',name:'Vesper Rook',age:25,role:'Infiltrator',soul:'Shadowed',place:'Crownless Ward',temper:'Witty · watchful · fiercely independent',goal:'Watch Cassian D’Arvayne under contract.',desc:'An uneven black fringe and a glance that measures the exits. She gives the impression of having arrived a moment before anyone noticed her.',quote:'You saw someone. That does not mean you saw me.',omens:['Whose hand is missing from the contract?','What is the price of leaving a line unsigned?','If a door is open, who expected you?'],opinions:[['Rowan','She notices the tracks she chooses not to leave.'],['Seraphine','I would rather know where she stands.']]},
{id:'isolde_noctis',name:'Isolde Noctis',age:31,role:'Blind prophetess',soul:'Hollow',place:'Cemetery of Unspoken Names',temper:'Gentle · reserved · unsettlingly direct',goal:'Understand the visions that brought her to Veyr.',desc:'Pale hair across a sightless eye; beads beneath an ivory robe. Isolde listens carefully, and speaks of possibilities with a caution others often neglect.',quote:'A warning is not a promise.',omens:['If a voice has no name, how do you know who called?','When two futures disagree, which one is the warning?','What does silence ask you to repeat?'],opinions:[['Lucien','Her certainty ends where a lesser prophet’s begins.'],['Rowan','She listens without claiming she knows.']]},
{id:'garrick_thorn',name:'Garrick Thorn',age:38,role:'Former executioner',soul:'Tormented',place:'Ashen Gate',temper:'Stoic · practical · burdened',goal:'Investigate wrongful executions through Veyr’s records.',desc:'Blackened armour, a weathered axe, a beard caught by the candlelight. Garrick has little use for comforting words that cost the speaker nothing.',quote:'A name is not a verdict.',omens:['Who reads a list after the court is gone?','When the sentence ends, does the name remain?','What would it cost to put the axe down?'],opinions:[['Seraphine','He understands the weight of an order.'],['Elara','Quiet is not the same thing as unfeeling.']]},
{id:'lucien_ardent',name:'Lucien Ardent',age:32,role:'Excommunicated priest',soul:'Devoted',place:'Cathedral precinct',temper:'Reflective · compassionate · defiant',goal:'Seek restricted scripture in the cathedral precinct.',desc:'A faded red stole and a broken sun pendant. Exile has not extinguished his faith; it has made his questions less convenient.',quote:'Faith should survive a question.',omens:['Who hears a confession when the booth is empty?','Can a broken symbol still bear witness?','What was the margin too narrow to contain?'],opinions:[['Seraphine','He has not mistaken the institution for its ideals.'],['Isolde','He still listens after the prayer is over.']]},
{id:'aldric_fen',name:'Aldric Fen',age:26,role:'Alchemist & engineer',soul:'Curious',place:'Weeping Market',temper:'Inventive · impatient · irreverent',goal:'Improvise his way through the market, gathering reagents and parts.',desc:'Round spectacles, soot-dark gloves, an apron with too many pockets. Aldric approaches broken things as problems; not everyone finds that reassuring.',quote:'It is not a failure until I understand it.',omens:['Which part of a formula is the warning?','When a machine is silent, what is it waiting for?','How many attempts fit inside the word almost?'],opinions:[['Morganna','Brilliance is not a substitute for reading the whole page.'],['Elara','I ask him to explain before he opens the vial.']]},
{id:'rowan_blackwood',name:'Rowan Blackwood',age:30,role:'Grave hunter',soul:'Solitary',place:'Outer wall, near the Ashen Gate',temper:'Cautious · dry-humoured · guarded',goal:'Check an old escape route at the city’s edge.',desc:'A green hood, a worn crossbow, a long pause before an answer. He studies the ground as if a path might remember something its traveller does not.',quote:'A way out is not the same as a safe way out.',omens:['Can a path remember what a traveller cannot?','What is missing from the space between two footsteps?','Who decides what an escape costs?'],opinions:[['Vesper','He looks for the thing everyone else walked past.'],['Isolde','A silence can be a question.']]},
{id:'cassian_darvayne',name:"Cassian D’Arvayne",age:24,role:'Dispossessed noble',soul:'Ambitious',place:"Crownless Ward, near House D’Arvayne",temper:'Charismatic · proud · calculating',goal:'Recover access to his family’s archive.',desc:'A tailored black coat in a city that no longer honours appearances. Cassian wears his family’s name carefully; the city has a long memory for names.',quote:'Inheritance is not the same thing as ownership.',omens:['What does a house remember about its heirs?','Can a key recognise a hand that refuses it?','Who inherits the blank page?'],opinions:[['Morganna','An archive is more useful open than admired.'],['Aldric','He makes a locked door sound like a social occasion.']]}
];
const WITNESS_IMAGE_IDS=Object.freeze({"seraphine_valcrest":"01","morganna_veyl":"02","elara_morwen":"03","vesper_rook":"04","isolde_noctis":"05","garrick_thorn":"06","lucien_ardent":"07","aldric_fen":"08","rowan_blackwood":"09","cassian_darvayne":"10"});
export function portrait(id,slot=1){if(!Object.hasOwn(WITNESS_IMAGE_IDS,id)||!Number.isInteger(slot)||slot<1||slot>16)throw Error('Unregistered witness expression');return RAW+'ch/'+WITNESS_IMAGE_IDS[id]+'_E'+String(slot).padStart(2,'0')+'.png'}
export const WHISPERS=[
  "The Cathedral has one stair it does not light.",
  "In Veyr the bread is counted twice.",
  "The Choir sings with empty bellies. Ask them why.",
  "Since the Severance, who answers the last prayer?",
  "If a voice says your full name, it learned it somewhere.",
  "Seven days. Count them before the bells count for you.",
  "The Ashen Gate admits questions more readily than answers.",
  "A Mark is not a letter of safe conduct.",
  "The Golden Martyr’s stone hands hold no bread.",
  "A locked cathedral stair is still a stair. It is not a promise.",
  "The Weeping Market measures hunger by the loaf.",
  "Keepers of Silence: ask what they choose not to repeat.",
  "Rain finds every gap in the Crownless Ward.",
  "Who keeps the names that the cemetery cannot speak?",
  "Do the quarantine bells sound different from the other side?",
  "At Saint’s Infirmary, an empty bed is still counted.",
  "The Starved Choir knows the weight of an empty bowl.",
  "Who records a prayer returned after the Severance?",
  "The Cathedral’s locked stair has no welcome carved above it.",
  "Seven Days. The city has not told you what to count.",
  "Who folded the sister’s letter before it reached Veyr?",
  "A name struck from a sentence is not an acquittal.",
  "A contract in the Crownless Ward has room for an absent signature.",
  "The Name is not the same as the word written for it.",
  "The Infirmary keeps records. Who keeps the missing patient?",
  "Which cathedral shelf is too holy to be opened?",
  "The old escape route begins with a question about the wall.",
  "In the market, an empty vial can still cost you.",
  "House D’Arvayne has more locks than welcoming hands.",
  "Is a vision of Veyr a warning, or an invitation?",
  "Count the condemned by their names, not their number.",
  "Who locked the scripture away from the prayer?",
  "The Ashen Gate has heard men call retreat a pilgrimage.",
  "Does a Mark choose a witness, or only name one?",
  "The bells do not agree on what deserves mourning.",
  "A crust of bread makes a poor offering to certainty."
];
export const SEALED={descent:['The Descent','The surveyor’s lower folio is covered in ink. Brenn keeps a candle beside the first seal.'],calendar:['The Ashen Calendar','The dates are entered. Their margins remain sealed.'],city:['The City of Veyr','Rain has swollen the ledger shut. The surface streets wait beyond this seal.'],days:['The Seven Days','The calendar is wax-sealed. Count the bells; do not mistake them for an answer.'],notices:['Notices & Rumours','The notices have not yet been nailed to this board. Listen before you repeat what you hear.'],survive:['How to Survive','Keep your water close and your last crust closer. The primer remains under seal.'],archive:['The Archive','Seven torn verses. The binding is still closed.']};
