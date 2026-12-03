// Copyright 2026 John Capobianco. Code: Apache-2.0. Original manual text and art: CC BY 4.0.
import { characters, rooms, optionalActivities } from '../../content/spec001/world.json';
import { illustrationBindings as liftPlates } from '../../content/spec001/rooms/R01.json';
import { illustrationBindings as workshopPlates } from '../../content/spec001/rooms/R02.json';
import { illustrationBindings as cavernPlates } from '../../content/spec001/rooms/R04.json';
import { illustrationBindings as gardensPlates } from '../../content/spec001/rooms/R05.json';
import { illustrationBindings as skywellPlates } from '../../content/spec001/rooms/R07.json';
import { illustrationBindings as marketPlates } from '../../content/spec001/rooms/R09.json';
import { records as cast } from '../../content/spec001/characters.json';
import { sources } from '../../content/spec001/sources.json';
import './chapters.css';

export interface ManualChapter {
  id: string;
  title: string;
  section: string;
  render(): HTMLElement;
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function page(...children: HTMLElement[]): HTMLElement {
  const body = element('div');
  body.className = 'manual-notes';
  body.append(...children);
  return body;
}

function paragraph(copy: string): HTMLParagraphElement {
  return element('p', copy);
}

function entries(rows: readonly (readonly [string, string])[]): HTMLElement {
  const list = element('dl');
  for (const [label, text] of rows) {
    const group = element('div');
    group.append(element('dt', label), element('dd', text));
    list.append(group);
  }
  return list;
}

type Plate = { exportPath: string; alt: string };
function plate(binding: Plate, caption: string): HTMLElement {
  const figure = element('figure');
  figure.className = 'notes-plate';
  const image = element('img');
  image.src = import.meta.env.BASE_URL + binding.exportPath.replace(/^public\//, '');
  image.alt = binding.alt;
  image.loading = 'lazy';
  figure.append(image, element('figcaption', caption));
  return figure;
}

function fold(summary: string, ...children: HTMLElement[]): HTMLDetailsElement {
  const details = element('details');
  details.append(element('summary', summary), ...children);
  return details;
}

function home(ids: string[]): string {
  return ids.map(id => rooms.find(room => room.id === id)!.name).join(' · ');
}

function firstSteps(): HTMLElement {
  return page(
    plate(liftPlates[0]!, 'The two lamps on the lift have different jobs. Give each a line of its own in your notebook.'),
    element('p', 'Dear apprentice,'),
    paragraph('Our lift has a perfectly good power lamp and a perfectly silent link. I have left you a satchel. Photon has volunteered to supervise, which is how a firefly says he would like a ride. Bring me two things from the lift. Tell me what you saw and what you still need to find out.'),
    element('p', 'Yours at the workbench, The Titan'),
    element('h3', 'Your first two rooms'),
    entries([
      ['At the Arrival Lift', 'Choose New Adventure. Select Look, then inspect the power indication and the link indication separately. Talk to Photon, or open the apprentice satchel for the reusable inspection kit. Choose Use and inspect the physical path. See what turned up in the Notebook.'],
      ['At the Titan’s Workshop', 'Select Walk and take the workshop exit. Talk to the Titan. Look at the known-good endpoints and the physical path under test. Open Hypotheses in your Notebook, write one idea you could test, and choose Pin hypothesis. Your own words will do.'],
      ['Beyond the workshop', 'Copper, fiber and radio each offer a way to prepare a repair. Follow the one that interests you first. The Shell Market and the Clockworks teach skills all three routes share. Before committing to the Rift, you can go back and try another branch.'],
    ]),
    element('h3', 'A question to take along'),
    paragraph('If someone says “it works,” ask what they tried. A lamp can show power. A test between two endpoints can tell you whether a message arrived. Both answers belong in the notebook.'),
  );
}

function controls(): HTMLElement {
  return page(
    paragraph('Choose what you want to do, then choose the thing you want to do it to. If you can name an object more easily than you can spot it, open Scene for the list of objects and exits.'),
    paragraph('Choose Guides at the top of the game to open this room’s map, the manual or the spoiler walkthrough in a new tab. If you are writing in the Notebook, its Game button offers the same links. Return to the game tab to pick up where you left off.'),
    entries([
      ['Walk · W', 'Pick a clear spot to move there, or pick a named exit to change rooms. A closed exit explains what the path still needs.'],
      ['Look · L', 'Examine a lamp, character, plaque or piece of equipment. Read the description and watch for an observation in Evidence.'],
      ['Talk · T', 'Choose someone in the scene. Advance a line at a time, skip ahead or replay. The important clues survive a skipped conversation.'],
      ['Use · U', 'Operate a bench or apply a selected item to a target. If a target offers several actions, read their names before choosing.'],
      ['Inventory · I', 'Select a tool and choose a scene target. The inventory shows available combinations when ingredients fit a recipe. A selected tool switches you to Use.'],
      ['Notebook · N', 'Find objectives, evidence, hypotheses, maps and your personal notes. The source room stays with each observation.'],
      ['Compendium · C', 'Revisit people and creatures you have discovered. The entries explain their skills, their limits and where you met them.'],
    ]),
    element('h3', 'At the keyboard'),
    paragraph('Use Tab or Shift+Tab between controls and Enter or Space to activate a button. Use the arrow keys within grouped controls. The letter keys above work while focus is in the game controls and outside a text field. Escape closes the current panel or cancels a confirmation.'),
    element('h3', 'Make yourself comfortable'),
    paragraph('Open Settings from the title or Sound and reading during play. Enlarge text up to 200%, turn on sound captions, choose reduced motion, and set music, effects and voice volumes separately. In Scene, Show hotspots reveals the target markers.'),
  );
}

function fieldcraft(): HTMLElement {
  return page(
    paragraph('A good notebook lets the next apprentice repeat your test. Imagine leaving yours on the workbench at the end of a shift. What would a stranger need to know?'),
    plate(workshopPlates[0]!, 'An observation says what you saw. A hypothesis names an idea you can test. Keep both, even when the test changes your mind.'),
    entries([
      ['Name the ends', 'Write down the two endpoints and the path between them. Mark anything the exercise gives you as known good. That defines how far you can take the result.'],
      ['Keep a first reading', 'Look for the source, units and conditions. In Diagnostics, choose Take measurement. A reading belongs to that attempt and setup.'],
      ['Change one thing you can describe', 'Predict what should happen, then make the change. An old reading remains a useful record of what happened before. Its stale label tells you to measure the new setup.'],
      ['Try the same test again', 'Compare like with like. Submit this reading presents your current measurement to the objective. Read the reason if the test still fails. You may have found a different problem.'],
      ['Check what the player needs', 'At the Iron Threshold, measure the repaired link and run the endpoint test separately. Record whether you made a lasting repair, left a working bypass with a limit, or deliberately isolated a fault for later work.'],
    ]),
    fold('When a bench has you stumped',
      paragraph('Open Diagnostics for its hints. The first offers a method, the next a worked step, and the last the solution. Asking for help records the assistance and leaves every valid ending open.')),
  );
}

function sourceList(): HTMLElement {
  const list = element('ul');
  for (const [id, title] of [
    ['S01', 'ITU-T’s physical-layer model'], ['S04', 'Fluke Networks on wiremap tests'],
    ['S06', 'How to calculate an optical power budget'], ['S08', 'Cisco on troubleshooting wireless links'],
  ]) {
    const source = sources.find(entry => entry.id === id)!;
    const link = element('a', title);
    link.href = source.url;
    const item = element('li');
    item.append(link);
    list.append(item);
  }
  return list;
}

function media(): HTMLElement {
  return page(
    paragraph('Start with the path a signal must take. Each medium has a different way of carrying bits and a different way of getting into trouble. All of the numerical limits at these benches belong to the profiles printed in the game.'),
    element('h3', 'Copper carries electrical signals'),
    plate(cavernPlates[0]!, 'Trace the conductor through the Echo Cavern. Where would a signal travel if the metal path ends?'),
    paragraph('Check continuity along every required conductor, the cable length, and what the endpoints support. An open means the path is incomplete. Look for other evidence to locate the break. A repeater receives and regenerates a signal on connected segments. A gap in the conductor still needs a repair.'),
    element('h3', 'Fiber carries light'),
    plate(gardensPlates[0]!, 'The inspection dock gives you a view of the fiber ends while the source is isolated. Use the equipment at the bench.'),
    paragraph('Match the fiber, wavelength, polarity, rate and host support. Then follow the light budget. Subtract the path’s losses from the transmitted level. Compare the result both with the faintest level the receiver can read and the strongest level it can accept. Record the required reserve too.'),
    element('h3', 'Radio crosses open space'),
    plate(skywellPlates[0]!, 'The Skywell scope frames two endpoints. Start by asking what lies between them.'),
    paragraph('Check the path and alignment, then read the settings at both ends. Signal and background noise are separate readings in dBm. Subtract the noise level from the signal level to get the signal-to-noise ratio in dB. A stronger ratio can help reception. A separate test measures what the link can carry.'),
    element('h3', 'Any route needs matching equipment'),
    plate(marketPlates[0]!, 'At the market, a shell that fits is the beginning of an equipment check.'),
    paragraph('Check what the host supports and which operating modes both endpoints share. Compare each occupied port’s demand against its limit, then add the demands at the same delivered-power boundary. A glowing power lamp still leaves the data path to investigate.'),
    fold('Read the engineers’ references', sourceList()),
  );
}

function packet(): HTMLElement {
  return page(
    paragraph('A message looks different from inside the wire. At the lift, examine the message capsule to see two letters of a much larger frame. Follow the highlighted part from its familiar letters to the signal symbols and back.'),
    plate(liftPlates[1]!, 'The cutaway shows just the two bytes that spell NQ. The rest of the frame continues beyond the window.'),
    entries([
      ['Payload', 'The highlighted letters are the part of the message we care about. Each letter here takes a byte, or eight bits.'],
      ['Symbols', 'The bench groups the bits in pairs. Its key assigns each pair to one of four toy levels. A symbol is one choice from that key.'],
      ['Receiver', 'Follow the samples in their numbered order and use the same key to turn them back into bits. Use Step journey for as much thinking time as you like. Replay journey starts the demonstration again.'],
      ['Comparison', 'Compare the recovered bits with the known pattern sent by the bench. If all the highlighted bits match, you have answered one small, precise question. The endpoint service has its own test.'],
    ]),
    fold('An engineer’s margin note',
      paragraph('The positions here show order. They supply no clock interval from which to calculate a bit rate. The toy levels have no voltage scale. The higher realms put these signals in context. Their jobs include framing, forwarding and delivering data to applications.')),
  );
}

function company(): HTMLElement {
  const body = page(
    paragraph('The Titan’s workforce includes a tortoise who tends a post, an eel who keeps accounts and a firefly with an eye for optics. Look or Talk to meet a resident. A discovery opens their entry in your Compendium.'),
    element('h3', 'Inviting a companion'),
    paragraph('Open Party to read a discovered ally’s invitation. Demonstrate the skill they care about at its bench, then invite them. Choose up to two active allies and swap them freely during safe preparation. You can also finish every main route with ordinary tools.'),
    paragraph('To teach an ally, choose Begin practice, perform the demonstration and return to Review lesson. Progress opens a second ability. After changing your preparation, take a fresh reading.'),
    element('h3', 'Portrait register'),
    paragraph('Open a portrait for a character’s story, where to meet them and whether they can join you. The register includes people you may meet late in the episode.'),
  );
  const grid = element('div');
  grid.className = 'notes-register';
  for (const person of characters) {
    const entry = cast.find(record => record.id === person.id)!;
    const portrait = entry.compendium.portraitBinding;
    const details = element('details');
    const label = element('summary');
    const image = element('img');
    image.alt = '';
    image.loading = 'lazy';
    image.width = 72;
    image.height = 72;
    image.src = import.meta.env.BASE_URL + portrait.exportPath.replace(/^public\//, '').replace(/\.webp$/, '-256.webp');
    label.append(image, element('span', person.name));
    const role = person.recruitable ? 'Recruitable companion' : 'Story character';
    details.append(label, paragraph(entry.description), paragraph(role + ' · ' + home(person.roomIds)));
    if (person.recruitable) details.append(paragraph(entry.compendium.recruitmentSummary));
    grid.append(details);
  }
  body.append(grid);
  return body;
}

const detours: Readonly<Record<string, string>> = {
  SQ01: 'The Ancient Tortoise has four marks to deliver. Learn the post’s two-bit alphabet and keep the marks in order for a journal entry.',
  SQ02: 'Audit the Eel’s ledger. Compare the total demand against the delivered supply. File the diagnosis to earn something for the workshop.',
  SQ03: 'Bring two radio readings from different configurations to the diary. Compare what changed and decide what the numbers can tell you about the weather.',
  SQ04: 'Look for three pieces of one old work record. Read each fragment in its own room, then bring the clues together for the maintenance report in your epilogue.',
  MG01: 'Try the loom’s toy alphabet one sample at a time, then read a whole strip. You can take as long as you need.',
  MG02: 'After verifying fiber in the Prism Vault, try an optical case with its own losses, reserve and receiver limits. A correct diagnosis can explain why a plan fails.',
  MG03: 'After verifying radio at the Observatory, make a prediction, compare two configurations and let the new measurements change your mind.',
};

function excursions(): HTMLElement {
  const body = page(paragraph('The repair crew has other interests. You can leave any of these activities and come back to the investigation. Practice and hints are available, and the main story has no score or time requirement.'));
  for (const [kind, title] of [['side-quest', 'Errands and odd jobs'], ['minigame', 'Practice benches']]) {
    body.append(element('h3', title));
    const list = element('dl');
    for (const activity of optionalActivities.filter(entry => entry.kind === kind)) {
      const group = element('div');
      const name = activity.name.replace(/ (in|across) R\d.*$/, '');
      const location = element('span', home(activity.roomIds));
      location.className = 'notes-location';
      const definition = element('dd');
      definition.append(location, paragraph(detours[activity.shortId] ?? activity.benefit));
      group.append(element('dt', name), definition);
      list.append(group);
    }
    body.append(list);
  }
  return body;
}

function saving(): HTMLElement {
  return page(
    paragraph('While you play, your adventure lives in this tab. A bookmark can take you back to the game’s address. A confirmed account save can take you back to your adventure.'),
    entries([
      ['Starting as a guest', 'Choose New Adventure. At the workshop invitation you can choose Continue as guest. Keep the tab open to keep the session. Closing or reloading it loses unsaved guest progress.'],
      ['Putting the notebook away', 'At a safe moment, open Game and choose Save. Sign in with Google or GitHub, review the slot and confirm the action offered. Wait for the game to confirm the save. Return with the same provider and account.'],
      ['One slot per account', 'The slot holds one adventure. If a save is already there, read the summary before confirming replacement. If another tab changed the slot, review the server copy before choosing which progress to keep.'],
      ['Autosave', 'Autosave begins switched off. You may turn it on to update the same slot at safe points. When a save outcome is uncertain, keep your tab open and retry the pending save to check what happened.'],
      ['Continue or Restore Save', 'Review the account slot before loading. Confirming a load replaces the unsaved progress in the tab, including your current notes.'],
      ['Leaving an account', 'Canceling logout keeps your adventure open. Confirming logout clears the tab’s adventure and returns to the title. Save first if you want your latest progress next time.'],
    ]),
    fold('Trying the encounter again',
      paragraph('Retry after a failed encounter, or Continue from the deliberate shutdown ending, returns you to encounter preparation. Equipment and inventory rewind together. Your clues, notes, hint history and outcome record stay in the tab. Earlier measurements become stale. Try a new plan and measure again. The account slot moves only through a later save.')),
  );
}

function glossary(): HTMLElement {
  return page(
    paragraph('A pocket vocabulary for the labels on the benches. The game supplies the units and limits for each exercise.'),
    entries([
      ['Bit · byte', 'A bit is a 0 or a 1. A byte holds eight bits. In the message capsule, one highlighted byte represents one letter.'],
      ['Budget · margin', 'A budget says how much loss a link can afford. The margin is what remains after the expected losses. Check the required reserve and both receiver limits on the optical bench.'],
      ['Continuity', 'A complete conducting path between the points you are testing. A break in a required conductor interrupts it.'],
      ['dB · dBm', 'A decibel (dB) expresses a ratio, such as a loss or the difference between signal and noise. A reading in dBm describes a power level relative to one milliwatt.'],
      ['Endpoint', 'One end of the path you are testing. Name both so another apprentice can repeat the test.'],
      ['Evidence · hypothesis', 'Evidence records what you observed or measured under stated conditions. A hypothesis is an idea about what might explain it.'],
      ['Fresh · stale', 'A fresh reading belongs to the current attempt and setup. A stale reading keeps its place in the history while you take a new one.'],
      ['Medium · PHY', 'A medium carries the signal, like copper, glass or open air. PHY is short for the physical-layer equipment or signaling system that sends and receives it.'],
      ['Mode · negotiation', 'A mode describes how endpoints can operate. It includes a speed and a duplex setting. In full duplex, both ends can send at once. Negotiation finds a mode both support.'],
      ['Physical layer', 'The part of networking that sends and receives signals over a medium. In the game’s seven-realm map, this is Layer 1.'],
      ['Polarity', 'In the optical exercise, light must travel from the transmitter at one end to the receiver at the other. Check which end connects where.'],
      ['Profile', 'The settings, limits and assumptions supplied for one exercise. Check its card before drawing conclusions from a number.'],
      ['Symbol', 'One distinguishable signaling state. In the Clockworks’ toy alphabet each symbol stands for two bits.'],
      ['Watt', 'A unit of power. The market ledger records power available to devices and power they demand at the same boundary.'],
    ]),
  );
}

export const chapters: readonly ManualChapter[] = [
  { id: 'first-steps', title: 'A letter from the lift', section: 'Getting started', render: firstSteps },
  { id: 'controls', title: 'Hands on the controls', section: 'Getting started', render: controls },
  { id: 'fieldcraft', title: 'The apprentice’s notebook', section: 'Fieldcraft', render: fieldcraft },
  { id: 'media', title: 'Wire, light and open air', section: 'Fieldcraft', render: media },
  { id: 'packet', title: 'Inside a message', section: 'Fieldcraft', render: packet },
  { id: 'company', title: 'Company on the road', section: 'The Underworld', render: company },
  { id: 'excursions', title: 'Off the main path', section: 'The Underworld', render: excursions },
  { id: 'saving', title: 'Keeping your place', section: 'Reference', render: saving },
  { id: 'glossary', title: 'Words on the workbench', section: 'Reference', render: glossary },
];
