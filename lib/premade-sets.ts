import { VocabSet, VocabWord } from './types';
import { ISEE_LOWER_CSV_WORDS } from './isee-lower-csv-words';

function mergeUniqueWords(base: VocabWord[], extra: VocabWord[]): VocabWord[] {
  const byWord = new Map<string, VocabWord>();
  const result: VocabWord[] = [];

  for (const w of base) {
    const key = w.word.trim().toLowerCase();
    if (!byWord.has(key)) {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  for (const w of extra) {
    const key = w.word.trim().toLowerCase();
    const existing = byWord.get(key);
    if (existing) {
      const existingSyns = new Set(existing.synonyms.map((s) => s.toLowerCase()));
      for (const s of w.synonyms) {
        if (!existingSyns.has(s.toLowerCase()) && s.toLowerCase() !== key) {
          existing.synonyms.push(s);
          existingSyns.add(s.toLowerCase());
        }
      }
      if (!existing.definition && w.definition) {
        existing.definition = w.definition;
      }
    } else {
      const copy: VocabWord = { ...w, synonyms: [...w.synonyms] };
      byWord.set(key, copy);
      result.push(copy);
    }
  }

  return result;
}

export const PREMADE_SETS: VocabSet[] = [
  {
    id: 'isee-lower',
    title: 'ISEE Lower Level',
    subtitle: 'Grades 5 – 6 Vocabulary & Synonyms (Full Expanded Set)',
    category: 'isee-lower',
    categoryLabel: 'ISEE Lower',
    description: 'Expanded Lower Level list combining curated ISEE words with the complete 557-word spreadsheet and verbal reasoning synonyms.',
    badgeColor: 'red',
    words: mergeUniqueWords([
      {
        id: 'l-1',
        word: 'adapt',
        synonyms: ["adjust","modify","acclimate","conform"],
        definition: 'adjust; modify',
        partOfSpeech: 'verb',
        example: 'He adapted quickly to new life.',
        antonyms: ["resist","refuse"]
      },
      {
        id: 'l-2',
        word: 'alibi',
        synonyms: ["defense","excuse","justification","explanation"],
        definition: 'proof of being elsewhere',
        partOfSpeech: 'noun',
        example: 'He had a strong alibi.',
        antonyms: ["guilt","confession"]
      },
      {
        id: 'l-3',
        word: 'arid',
        synonyms: ["dry","parched","barren","waterless"],
        definition: 'very dry',
        partOfSpeech: 'adj',
        example: 'The land is arid.',
        antonyms: ["humid","moist","fertile"]
      },
      {
        id: 'l-4',
        word: 'avert',
        synonyms: ["prevent","avoid","deflect","ward off"],
        definition: 'prevent; turn away',
        partOfSpeech: 'verb',
        example: 'He averted his eyes.',
        antonyms: ["cause","invite"]
      },
      {
        id: 'l-5',
        word: 'barter',
        synonyms: ["trade","swap","exchange","traffic"],
        definition: 'ny trade by exchange',
        partOfSpeech: 'verb',
        example: 'They barter goods in the village.',
        antonyms: ["keep","retain"]
      },
      {
        id: 'l-6',
        word: 'brawl',
        synonyms: ["scuffle","fight","fracas","clash"],
        definition: 'noisy fight',
        partOfSpeech: 'noun',
        example: 'brawl broke out at the bar.',
        antonyms: ["peace","harmony"]
      },
      {
        id: 'l-7',
        word: 'civic',
        synonyms: ["municipal","community","public","civil"],
        definition: 'relating to city:community',
        partOfSpeech: 'adj',
        example: 'ivic pride is important.',
        antonyms: ["private","personal"]
      },
      {
        id: 'l-8',
        word: 'debt',
        synonyms: ["obligation","liability","deficit","arrears"],
        definition: 'something owed',
        partOfSpeech: 'noun',
        example: 'He is in debt.',
        antonyms: ["asset","credit"]
      },
      {
        id: 'l-9',
        word: 'deluge',
        synonyms: ["flood","torrent","inundation","downpour"],
        definition: 'a great flood; vy overwhelm',
        partOfSpeech: 'noun',
        example: 'The deluge destroyed the village.',
        antonyms: ["drought","trickle"]
      },
      {
        id: 'l-10',
        word: 'equality',
        synonyms: ["fairness","parity","equity","uniformity"],
        definition: 'being equal',
        partOfSpeech: 'noun',
        example: 'qe strive for social equality.',
        antonyms: ["inequality","disparity"]
      },
      {
        id: 'l-11',
        word: 'equip',
        synonyms: ["outfit","furnish","arm","prepare"],
        definition: 'provide items or skills',
        partOfSpeech: 'verb',
        example: 'The hikers are well equipped.',
        antonyms: ["strip","divest"]
      },
      {
        id: 'l-12',
        word: 'eventually',
        synonyms: ["ultimately","finally","sooner or later","in time"],
        definition: 'finally; in the end',
        partOfSpeech: 'adv',
        example: 'He will succeed eventually.',
        antonyms: ["immediately","never"]
      },
      {
        id: 'l-13',
        word: 'excel',
        synonyms: ["surpass","outdo","shine","transcend"],
        definition: 'be very good at',
        partOfSpeech: 'verb',
        example: 'She excels in math.',
        antonyms: ["fail","lag"]
      },
      {
        id: 'l-14',
        word: 'exchange',
        synonyms: ["interchange","trade","swap","substitution"],
        definition: 'ny give one thing for another',
        partOfSpeech: 'verb',
        example: 'They exchanged gifts.',
        antonyms: ["retention","holding"]
      },
      {
        id: 'l-15',
        word: 'expansion',
        synonyms: ["enlargement","growth","broadening","spread"],
        definition: 'becoming bigger',
        partOfSpeech: 'noun',
        example: 'The business saw rapid expansion.',
        antonyms: ["contraction","reduction"]
      },
      {
        id: 'l-16',
        word: 'expectation',
        synonyms: ["anticipation","hope","assumption","prospect"],
        definition: 'hope; belief that something will happen',
        partOfSpeech: 'noun',
        example: 'xour expectation is reasonable.',
        antonyms: ["doubt","hopelessness"]
      },
      {
        id: 'l-17',
        word: 'exposition',
        synonyms: ["explanation","presentation","exhibition","display"],
        definition: 'detailed explanation or exhibition',
        partOfSpeech: 'noun',
        example: '.here is a book exposition at the fair.',
        antonyms: ["concealment","secrecy"]
      },
      {
        id: 'l-18',
        word: 'extinct',
        synonyms: ["vanished","dead","wiped out","defunct"],
        definition: 'no longer existing',
        partOfSpeech: 'adj',
        example: 'inosaurs are extinct.',
        antonyms: ["extant","living","surviving"]
      },
      {
        id: 'l-19',
        word: 'feat',
        synonyms: ["achievement","accomplishment","triumph","exploit"],
        definition: 'achievement; act',
        partOfSpeech: 'noun',
        example: 'limbing verest is a feat.',
        antonyms: ["failure","blunder"]
      },
      {
        id: 'l-20',
        word: 'forecast',
        synonyms: ["predict","foresee","prophesy","project"],
        definition: 'vy predict future',
        partOfSpeech: 'noun',
        example: 'qhatUs the weather forecast5',
        antonyms: ["hindsight","reminisce"]
      },
      {
        id: 'l-21',
        word: 'former',
        synonyms: ["previous","prior","past","earlier"],
        definition: 'previous; earlier',
        partOfSpeech: 'adj',
        example: 'The former president spoke.',
        antonyms: ["latter","future"]
      },
      {
        id: 'l-22',
        word: 'frail',
        synonyms: ["fragile","delicate","weak","feeble"],
        definition: 'weak; easily broken',
        partOfSpeech: 'adj',
        example: 'The old man is frail.',
        antonyms: ["sturdy","robust","strong"]
      },
      {
        id: 'l-23',
        word: 'frequent',
        synonyms: ["recurring","common","repeated","customary"],
        definition: 'happening often',
        partOfSpeech: 'adj',
        example: 'H am a frequent visitor here.',
        antonyms: ["rare","infrequent"]
      },
      {
        id: 'l-24',
        word: 'fringe',
        synonyms: ["perimeter","edge","border","margin"],
        definition: 'edge; border; marginal',
        partOfSpeech: 'noun',
        example: 'The village is at the fringe of the forest.',
        antonyms: ["center","core"]
      },
      {
        id: 'l-25',
        word: 'frontier',
        synonyms: ["borderland","boundary","edge","wilderness"],
        definition: 'border between countries; limits',
        partOfSpeech: 'noun',
        example: '.echnology is the new frontier.',
        antonyms: ["interior","homeland"]
      },
      {
        id: 'l-26',
        word: 'furious',
        synonyms: ["enraged","livid","infuriated","wrathful"],
        definition: 'very angry; raging',
        partOfSpeech: 'adj',
        example: 'She was furious about the delay.',
        antonyms: ["calm","pleased"]
      },
      {
        id: 'l-27',
        word: 'generation',
        synonyms: ["peer group","age bracket","cohort","era"],
        definition: 'all people born about the same time',
        partOfSpeech: 'noun',
        example: 'The younger generation likes technology.',
        antonyms: ["ancestor","progeny"]
      },
      {
        id: 'l-28',
        word: 'genre',
        synonyms: ["category","class","style","type"],
        definition: 'type; category',
        partOfSpeech: 'noun',
        example: 'Xock is my favorite genre.',
        antonyms: ["amalgam","hybrid"]
      },
      {
        id: 'l-29',
        word: 'gentle',
        synonyms: ["mild","tender","calm","soft-spoken"],
        definition: 'having or showing a mild; kind; or tender temperament or character',
        partOfSpeech: 'adj',
        example: 'She has a gentle manner that puts everyone at ease.',
        antonyms: ["harsh","rough","fierce"]
      },
      {
        id: 'l-30',
        word: 'germinate',
        synonyms: ["sprout","grow","bud","develop"],
        definition: 'start growing',
        partOfSpeech: 'verb',
        example: 'Seeds germinate in spring.',
        antonyms: ["wither","perish"]
      },
      {
        id: 'l-31',
        word: 'historic',
        synonyms: ["momentous","famous","historic","notable"],
        definition: 'important in history',
        partOfSpeech: 'adj',
        example: 'The city is of historic interest.',
        antonyms: ["trivial","ordinary"]
      },
      {
        id: 'l-32',
        word: 'hoist',
        synonyms: ["lift","raise","elevate","heave"],
        definition: 'lift; raise',
        partOfSpeech: 'verb',
        example: 'They hoisted the flag.',
        antonyms: ["lower","drop"]
      },
      {
        id: 'l-33',
        word: 'honorable',
        synonyms: ["noble","principled","respectable","virtuous"],
        definition: 'worthy of respect',
        partOfSpeech: 'adj',
        example: 'She led an honorable life.',
        antonyms: ["dishonorable","corrupt"]
      },
      {
        id: 'l-34',
        word: 'identical',
        synonyms: ["indistinguishable","duplicate","alike","matching"],
        definition: 'exactly alike',
        partOfSpeech: 'adj',
        example: 'The twins are identical in every way.',
        antonyms: ["different","distinct"]
      },
      {
        id: 'l-35',
        word: 'identify',
        synonyms: ["recognize","distinguish","spot","determine"],
        definition: 'recognize; name',
        partOfSpeech: 'verb',
        example: 'Ulease identify yourself.',
        antonyms: ["confuse","overlook"]
      },
      {
        id: 'l-36',
        word: 'idiom',
        synonyms: ["expression","phrase","colloquialism","turn of phrase"],
        definition: 'phrase with special meaning',
        partOfSpeech: 'noun',
        example: '?ick the bucket is an nglish idiom.',
        antonyms: ["literal speech","formalism"]
      },
      {
        id: 'l-37',
        word: 'inaccurate',
        synonyms: ["incorrect","faulty","erroneous","imprecise"],
        definition: 'not correct',
        partOfSpeech: 'adj',
        example: 'The report is inaccurate.',
        antonyms: ["accurate","precise","correct"]
      },
      {
        id: 'l-38',
        word: 'incapable',
        synonyms: ["unable","incompetent","unfit","powerless"],
        definition: 'not able to',
        partOfSpeech: 'adj',
        example: 'He is incapable of lying.',
        antonyms: ["capable","adept","qualified"]
      },
      {
        id: 'l-39',
        word: 'incompetent',
        synonyms: ["inept","unskilled","inexpert","clumsy"],
        definition: 'not skilled',
        partOfSpeech: 'adj',
        example: 'He was fired for being incompetent.',
        antonyms: ["competent","expert","proficient"]
      },
      {
        id: 'l-40',
        word: 'inference',
        synonyms: ["deduction","conclusion","conjecture","assumption"],
        definition: 'conclusion drawn from evidence',
        partOfSpeech: 'noun',
        example: 'qhat inference did you draw5',
        antonyms: ["fact","certainty"]
      },
      {
        id: 'l-41',
        word: 'inhale',
        synonyms: ["breathe in","gasp","draw in","sniff"],
        definition: 'breathe in',
        partOfSpeech: 'verb',
        example: 'Hnhale deeply before diving.',
        antonyms: ["exhale","breathe out"]
      },
      {
        id: 'l-42',
        word: 'inspect',
        synonyms: ["examine","scrutinize","survey","check"],
        definition: 'look at carefully',
        partOfSpeech: 'verb',
        example: 'Ulease inspect your work.',
        antonyms: ["ignore","neglect"]
      },
      {
        id: 'l-43',
        word: 'instant',
        synonyms: ["moment","split-second","flash","immediate"],
        definition: 'adjy immediate; moment',
        partOfSpeech: 'noun',
        example: 'He answered in an instant.',
        antonyms: ["eternity","delay"]
      },
      {
        id: 'l-44',
        word: 'intermediate',
        synonyms: ["middle","midway","transitional","moderate"],
        definition: 'between two levels',
        partOfSpeech: 'adj',
        example: '.his book is for intermediate learners.',
        antonyms: ["beginning","advanced"]
      },
      {
        id: 'l-45',
        word: 'interrupt',
        synonyms: ["disrupt","intrude","disturb","intervene"],
        definition: 'stop temporarily',
        partOfSpeech: 'verb',
        example: 'H apologize for interrupting.',
        antonyms: ["continue","proceed"]
      },
      {
        id: 'l-46',
        word: 'intrude',
        synonyms: ["encroach","trespass","interfere","infringe"],
        definition: 'enter without invitation',
        partOfSpeech: 'verb',
        example: 'Sorry to intrude] but may H ask a question5',
        antonyms: ["withdraw","leave alone"]
      },
      {
        id: 'l-47',
        word: 'issue',
        synonyms: ["matter","subject","topic","problem"],
        definition: 'vy an important topicU to give out',
        partOfSpeech: 'noun',
        example: 'Uollution is a serious issue.',
        antonyms: ["agreement","solution"]
      },
      {
        id: 'l-48',
        word: 'knack',
        synonyms: ["talent","gift","aptitude","flair"],
        definition: 'special skill or talent',
        partOfSpeech: 'noun',
        example: 'She has a knack for painting.',
        antonyms: ["inability","clumsiness"]
      },
      {
        id: 'l-49',
        word: 'knock',
        synonyms: ["rap","strike","tap","pound"],
        definition: 'ny hit a door for attentionU hit',
        partOfSpeech: 'verb',
        example: 'He knocked on the door.',
        antonyms: ["caress","soothe"]
      },
      {
        id: 'l-50',
        word: 'labor',
        synonyms: ["toil","work","effort","exertion"],
        definition: 'vy work; workers',
        partOfSpeech: 'noun',
        example: 'Uhysical labor is tiring.',
        antonyms: ["leisure","rest"]
      },
      {
        id: 'l-51',
        word: 'leisure',
        synonyms: ["free time","recreation","relaxation","repose"],
        definition: 'free time; relaxation',
        partOfSpeech: 'noun',
        example: 'He enjoys reading in his leisure time.',
        antonyms: ["labor","toil","work"]
      },
      {
        id: 'l-52',
        word: 'loathe',
        synonyms: ["detest","abhor","despise","hate"],
        definition: 'hate very much',
        partOfSpeech: 'verb',
        example: 'She loathes injustice.',
        antonyms: ["adore","love","cherish"]
      },
      {
        id: 'l-53',
        word: 'makeshift',
        synonyms: ["temporary","provisional","improvised","substitute"],
        definition: 'temporary substitute',
        partOfSpeech: 'adj',
        example: 'They used a box as a makeshift table.',
        antonyms: ["permanent","finished"]
      },
      {
        id: 'l-54',
        word: 'maternal',
        synonyms: ["motherly","protective","caring","nurturing"],
        definition: 'motherly',
        partOfSpeech: 'adj',
        example: 'She has a strong maternal instinct.',
        antonyms: ["paternal","neglectful"]
      },
      {
        id: 'l-55',
        word: 'meander',
        synonyms: ["wander","zigzag","wind","ramble"],
        definition: 'wander; wind about',
        partOfSpeech: 'verb',
        example: 'The river meanders through the valley.',
        antonyms: ["straighten","rush"]
      },
      {
        id: 'l-56',
        word: 'medium',
        synonyms: ["vehicle","means","channel","average"],
        definition: 'adjy middle size or method',
        partOfSpeech: 'noun',
        example: 'Xadio is a popular medium.',
        antonyms: ["extreme","endpoint"]
      },
      {
        id: 'l-57',
        word: 'mere',
        synonyms: ["bare","simple","plain","modest"],
        definition: 'only; nothing more',
        partOfSpeech: 'adj',
        example: 'HtTs a mere scratch.',
        antonyms: ["grand","substantial"]
      },
      {
        id: 'l-58',
        word: 'metaphor',
        synonyms: ["figure of speech","analogy","symbol","allegory"],
        definition: 'comparison; figure of speech',
        partOfSpeech: 'noun',
        example: '.ime is a river is a metaphor.',
        antonyms: ["literal meaning","fact"]
      },
      {
        id: 'l-59',
        word: 'misunderstand',
        synonyms: ["misinterpret","misconceive","misjudge","confuse"],
        definition: 'interpret wrongly',
        partOfSpeech: 'verb',
        example: 'xou misunderstood my meaning.',
        antonyms: ["understand","comprehend"]
      },
      {
        id: 'l-60',
        word: 'moist',
        synonyms: ["damp","humid","dewy","soggy"],
        definition: 'slightly wet',
        partOfSpeech: 'adj',
        example: 'The cake is nice and moist.',
        antonyms: ["parched","arid","dry"]
      },
      {
        id: 'l-61',
        word: 'narrator',
        synonyms: ["storyteller","chronicler","speaker","relater"],
        definition: 'person telling the story',
        partOfSpeech: 'noun',
        example: 'The narrator describes the scene.',
        antonyms: ["listener","audience"]
      },
      {
        id: 'l-62',
        word: 'numerous',
        synonyms: ["abundant","many","copious","countless"],
        definition: 'very many',
        partOfSpeech: 'adj',
        example: '.here are numerous examples.',
        antonyms: ["few","sparse","scarce"]
      },
      {
        id: 'l-63',
        word: 'nutrition',
        synonyms: ["nourishment","sustenance","food","diet"],
        definition: 'process of eating right food',
        partOfSpeech: 'noun',
        example: 'Good nutrition is essential for children.',
        antonyms: ["starvation","malnutrition"]
      },
      {
        id: 'l-64',
        word: 'obey',
        synonyms: ["comply","heed","follow","conform"],
        definition: 'follow orders',
        partOfSpeech: 'verb',
        example: 'hildren should obey their parents.',
        antonyms: ["disobey","defy","rebel"]
      },
      {
        id: 'l-65',
        word: 'obligation',
        synonyms: ["duty","responsibility","commitment","burden"],
        definition: 'duty; responsibility',
        partOfSpeech: 'noun',
        example: 'He has an obligation to help.',
        antonyms: ["choice","freedom"]
      },
      {
        id: 'l-66',
        word: 'outlook',
        synonyms: ["perspective","viewpoint","attitude","prospect"],
        definition: 'viewU expectancy; perspective',
        partOfSpeech: 'noun',
        example: 'The economic outlook is positive.',
        antonyms: ["blindness","indifference"]
      },
      {
        id: 'l-67',
        word: 'particular',
        synonyms: ["specific","distinct","precise","notable"],
        definition: 'specificU special',
        partOfSpeech: 'adj',
        example: 'H have no particular preference.',
        antonyms: ["general","ordinary"]
      },
      {
        id: 'l-68',
        word: 'passage',
        synonyms: ["corridor","excerpt","transit","pathway"],
        definition: 'part of textU way through',
        partOfSpeech: 'noun',
        example: 'Ulease read the passage aloud.',
        antonyms: ["blockage","dead end"]
      },
      {
        id: 'l-69',
        word: 'patriotism',
        synonyms: ["nationalism","devotion","loyalty","allegiance"],
        definition: 'love of country',
        partOfSpeech: 'noun',
        example: 'He showed great patriotism during wartime.',
        antonyms: ["treason","betrayal"]
      },
      {
        id: 'l-70',
        word: 'persuade',
        synonyms: ["convince","coax","influence","sway"],
        definition: 'convince',
        partOfSpeech: 'verb',
        example: 'H persuaded him to join us.',
        antonyms: ["dissuade","discourage"]
      },
      {
        id: 'l-71',
        word: 'possess',
        synonyms: ["own","hold","control","retain"],
        definition: 'have; own',
        partOfSpeech: 'verb',
        example: 'He possesses great strength.',
        antonyms: ["lack","surrender","lose"]
      },
      {
        id: 'l-72',
        word: 'preliminary',
        synonyms: ["introductory","preparatory","prior","exploratory"],
        definition: 'coming before the main part',
        partOfSpeech: 'adj',
        example: 'The preliminary results look good.',
        antonyms: ["final","concluding"]
      },
      {
        id: 'l-73',
        word: 'realism',
        synonyms: ["pragmatism","practicality","authenticity","truth"],
        definition: 'practical view; art style',
        partOfSpeech: 'noun',
        example: 'The novel is praised for its realism.',
        antonyms: ["idealism","fantasy"]
      },
      {
        id: 'l-74',
        word: 'recover',
        synonyms: ["recuperate","heal","retrieve","regain"],
        definition: 'get better; regain',
        partOfSpeech: 'verb',
        example: 'He recovered from illness.',
        antonyms: ["worsen","lose","deteriorate"]
      },
      {
        id: 'l-75',
        word: 'refuge',
        synonyms: ["sanctuary","shelter","haven","retreat"],
        definition: 'shelter; protection',
        partOfSpeech: 'noun',
        example: 'The cave was their refuge.',
        antonyms: ["exposure","danger"]
      },
      {
        id: 'l-76',
        word: 'reinforce',
        synonyms: ["strengthen","fortify","bolster","support"],
        definition: 'strengthen',
        partOfSpeech: 'verb',
        example: 'The team was reinforced by new members.',
        antonyms: ["weaken","undermine"]
      },
      {
        id: 'l-77',
        word: 'reluctant',
        synonyms: ["hesitant","unwilling","averse","disinclined"],
        definition: 'unwilling',
        partOfSpeech: 'adj',
        example: 'He is reluctant to speak.',
        antonyms: ["eager","willing","enthusiastic"]
      },
      {
        id: 'l-78',
        word: 'remote',
        synonyms: ["distant","isolated","secluded","faraway"],
        definition: 'far away; distant',
        partOfSpeech: 'adj',
        example: 'They live in a remote village.',
        antonyms: ["nearby","accessible"]
      },
      {
        id: 'l-79',
        word: 'replicate',
        synonyms: ["duplicate","copy","clone","reproduce"],
        definition: 'duplicate; repeat',
        partOfSpeech: 'verb',
        example: 'The scientist replicated the experiment.',
        antonyms: ["originate","create"]
      },
      {
        id: 'l-80',
        word: 'republic',
        synonyms: ["democracy","commonwealth","constitutional government","state"],
        definition: 'government by elected reps',
        partOfSpeech: 'noun',
        example: 'France is a republic.',
        antonyms: ["monarchy","tyranny"]
      },
      {
        id: 'l-81',
        word: 'resign',
        synonyms: ["step down","quit","abdicate","relinquish"],
        definition: 'give up job; quit',
        partOfSpeech: 'verb',
        example: 'He resigned from his position.',
        antonyms: ["accept","claim","retain"]
      },
      {
        id: 'l-82',
        word: 'resolute',
        synonyms: ["determined","steadfast","unwavering","persistent"],
        definition: 'determined',
        partOfSpeech: 'adj',
        example: 'She remained resolute.',
        antonyms: ["irresolute","wavering"]
      },
      {
        id: 'l-83',
        word: 'restore',
        synonyms: ["reinstate","repair","revive","rebuild"],
        definition: 'bring back; repair; return',
        partOfSpeech: 'verb',
        example: 'They restored the painting.',
        antonyms: ["destroy","ruin","demolish"]
      },
      {
        id: 'l-84',
        word: 'reveal',
        synonyms: ["disclose","unveil","uncover","divulge"],
        definition: 'make known; show',
        partOfSpeech: 'verb',
        example: 'The magazine revealed the truth.',
        antonyms: ["conceal","hide","mask"]
      },
      {
        id: 'l-85',
        word: 'scarce',
        synonyms: ["rare","sparse","limited","scant"],
        definition: 'not enough; rare',
        partOfSpeech: 'adj',
        example: 'qater is scarce in the desert.',
        antonyms: ["plentiful","abundant"]
      },
      {
        id: 'l-86',
        word: 'stationary',
        synonyms: ["motionless","static","fixed","immobile"],
        definition: 'not moving',
        partOfSpeech: 'adj',
        example: 'The car remained stationary.',
        antonyms: ["moving","mobile","dynamic"]
      },
      {
        id: 'l-87',
        word: 'stock',
        synonyms: ["supply","inventory","store","reserve"],
        definition: 'supplyU shareU vy store',
        partOfSpeech: 'noun',
        example: 'Mur stock is limited.',
        antonyms: ["depletion","exhaustion"]
      },
      {
        id: 'l-88',
        word: 'strive',
        synonyms: ["attempt","endeavor","labor","struggle"],
        definition: 'try hard',
        partOfSpeech: 'verb',
        example: 'qe strive for excellence.',
        antonyms: ["surrender","neglect"]
      },
      {
        id: 'l-89',
        word: 'swarm',
        synonyms: ["throng","horde","multitude","flock"],
        definition: 'vy large groupU move in group',
        partOfSpeech: 'noun',
        example: 'ees swarmed around the hive.',
        antonyms: ["solitude","scatter"]
      },
      {
        id: 'l-90',
        word: 'symbol',
        synonyms: ["emblem","token","representation","insignia"],
        definition: 'sign; representation',
        partOfSpeech: 'noun',
        example: 'The dove is a symbol of peace.',
        antonyms: ["reality","literal"]
      },
      {
        id: 'l-91',
        word: 'trait',
        synonyms: ["characteristic","feature","attribute","quality"],
        definition: 'characteristic; quality',
        partOfSpeech: 'noun',
        example: 'Honesty is a good trait.',
        antonyms: ["anomaly","abnormality"]
      },
      {
        id: 'l-92',
        word: 'triumph',
        synonyms: ["victory","conquest","success","achievement"],
        definition: 'vy victory; succeed',
        partOfSpeech: 'noun',
        example: '.his is a triumph for science.',
        antonyms: ["defeat","failure"]
      },
      {
        id: 'l-93',
        word: 'uneasy',
        synonyms: ["anxious","restless","apprehensive","nervous"],
        definition: 'worried; anxious',
        partOfSpeech: 'adj',
        example: 'She felt uneasy before the exam.',
        antonyms: ["calm","serene","composed"]
      },
      {
        id: 'l-94',
        word: 'unify',
        synonyms: ["unite","merge","consolidate","integrate"],
        definition: 'bring together as one',
        partOfSpeech: 'verb',
        example: 'qe need to unify our efforts.',
        antonyms: ["divide","separate","split"]
      },
      {
        id: 'l-95',
        word: 'unique',
        synonyms: ["singular","unmatched","peerless","one-of-a-kind"],
        definition: 'one of a kind; special',
        partOfSpeech: 'adj',
        example: 'ach painting is unique.',
        antonyms: ["common","ordinary","generic"]
      },
      {
        id: 'l-96',
        word: 'unite',
        synonyms: ["combine","join","connect","ally"],
        definition: 'come together; join',
        partOfSpeech: 'verb',
        example: 'Ueople must unite for peace.',
        antonyms: ["disband","sever","divide"]
      },
      {
        id: 'l-97',
        word: 'unrest',
        synonyms: ["turmoil","disturbance","agitation","upheaval"],
        definition: 'troubled; disturbed state',
        partOfSpeech: 'noun',
        example: '.here was social unrest.',
        antonyms: ["peace","tranquility","calm"]
      },
      {
        id: 'l-98',
        word: 'verdict',
        synonyms: ["judgment","decision","finding","ruling"],
        definition: 'legal decision; judgement',
        partOfSpeech: 'noun',
        example: 'The jury gave a guilty verdict.',
        antonyms: ["accusation","indecision"]
      },
      {
        id: 'l-99',
        word: 'violence',
        synonyms: ["brutality","force","savagery","aggression"],
        definition: 'use of physical force',
        partOfSpeech: 'noun',
        example: 'piolence is not the answer.',
        antonyms: ["peace","gentleness"]
      },
      {
        id: 'l-100',
        word: 'voyage',
        synonyms: ["expedition","journey","cruise","trek"],
        definition: 'long journey by sea or space',
        partOfSpeech: 'noun',
        example: 'The voyage lasted five weeks.',
        antonyms: ["stay","residence"]
      }
    ], ISEE_LOWER_CSV_WORDS)
  }
];

export const AVATAR_CATALOG = [
  // --- COMMON (Tier 1: 0 - 220 Gems) ---
  {
    id: 'default-student',
    name: 'Young Scholar',
    emoji: '🎓',
    price: 0,
    description: 'Starting avatar for all dedicated vocabulary learners.',
    rarity: 'common' as const,
  },
  {
    id: 'cyber-owl',
    name: 'Wisdom Owl',
    emoji: '🦉',
    price: 150,
    description: 'Ancient night-vision wisdom for discerning subtle synonyms.',
    rarity: 'common' as const,
  },
  {
    id: 'eager-pup',
    name: 'Curious Hound',
    emoji: '🐶',
    price: 100,
    description: 'Enthusiastic and relentless in sniffing out elusive vocabulary roots.',
    rarity: 'common' as const,
  },
  {
    id: 'smart-otter',
    name: 'Clever Otter',
    emoji: '🦦',
    price: 120,
    description: 'Playful problem solver who easily cracks tricky antonym puzzles.',
    rarity: 'common' as const,
  },
  {
    id: 'bookish-koala',
    name: 'Pondering Koala',
    emoji: '🐨',
    price: 140,
    description: 'Calm, meditative scholar who reads through hefty glossaries.',
    rarity: 'common' as const,
  },
  {
    id: 'gentle-panda',
    name: 'Scholarly Panda',
    emoji: '🐼',
    price: 160,
    description: 'Balanced intellect and steady patience for long study sessions.',
    rarity: 'common' as const,
  },
  {
    id: 'wise-tortoise',
    name: 'Ancient Tortoise',
    emoji: '🐢',
    price: 180,
    description: 'Slow and steady pace that conquers the most rigorous test prep.',
    rarity: 'common' as const,
  },
  {
    id: 'erudite-feline',
    name: 'Erudite Feline',
    emoji: '🐱',
    price: 200,
    description: 'Nimble mind with razor-sharp perception for multiple-choice traps.',
    rarity: 'common' as const,
  },
  {
    id: 'busy-bee',
    name: 'Lexicon Bee',
    emoji: '🐝',
    price: 220,
    description: 'Buzzing with tireless energy to cross-pollinate meanings and definitions.',
    rarity: 'common' as const,
  },

  // --- RARE (Tier 2: 250 - 540 Gems) ---
  {
    id: 'speed-falcon',
    name: 'Aero Falcon',
    emoji: '🦅',
    price: 250,
    description: 'Lightning-fast reflexes for timed blitz challenges.',
    rarity: 'rare' as const,
  },
  {
    id: 'arctic-wolf',
    name: 'Timber Wolf',
    emoji: '🐺',
    price: 300,
    description: 'Fierce loyalty to daily study streaks in any winter storm.',
    rarity: 'rare' as const,
  },
  {
    id: 'prismatic-chameleon',
    name: 'Prismatic Chameleon',
    emoji: '🦎',
    price: 340,
    description: 'Seamlessly adapts to any context clue and part of speech.',
    rarity: 'rare' as const,
  },
  {
    id: 'deep-sea-octopus',
    name: 'Cephalopod Savant',
    emoji: '🐙',
    price: 380,
    description: 'Eight tentacles multitasking through 4-syllable SAT prefixes.',
    rarity: 'rare' as const,
  },
  {
    id: 'neon-fox',
    name: 'Cunning Fox',
    emoji: '🦊',
    price: 400,
    description: 'Sharp wits and crafty memory for decoding obscure meanings.',
    rarity: 'rare' as const,
  },
  {
    id: 'swift-cheetah',
    name: 'Velocity Cheetah',
    emoji: '🐆',
    price: 420,
    description: 'Blazing velocity for dominating the 60-second synonym blitz.',
    rarity: 'rare' as const,
  },
  {
    id: 'regal-monarch',
    name: 'Regal Lion',
    emoji: '🦁',
    price: 460,
    description: 'Commanding presence and roaring confidence in every word battle.',
    rarity: 'rare' as const,
  },
  {
    id: 'nocturnal-raven',
    name: 'Nocturnal Raven',
    emoji: '🐦‍⬛',
    price: 500,
    description: 'Mysterious avian observer of classical poetry and dramatic texts.',
    rarity: 'rare' as const,
  },
  {
    id: 'noble-stallion',
    name: 'Valiant Stallion',
    emoji: '🐴',
    price: 540,
    description: 'Galloping with tireless endurance through 150-word master decks.',
    rarity: 'rare' as const,
  },

  // --- EPIC (Tier 3: 650 - 1100 Gems) ---
  {
    id: 'word-wizard',
    name: 'Lexicon Mage',
    emoji: '🧙‍♂️',
    price: 650,
    description: 'Conjurer of linguistic mastery and archaic incantations.',
    rarity: 'epic' as const,
  },
  {
    id: 'arcane-sorceress',
    name: 'Spellbound Sorceress',
    emoji: '🧙‍♀️',
    price: 680,
    description: 'Weaver of esoteric syllables and hypnotic definition charms.',
    rarity: 'epic' as const,
  },
  {
    id: 'cybernetic-android',
    name: 'Cybernetic Android',
    emoji: '🤖',
    price: 720,
    description: 'Algorithmic neural engine with infinite vocabulary storage capacity.',
    rarity: 'epic' as const,
  },
  {
    id: 'shadow-shinobi',
    name: 'Silent Shinobi',
    emoji: '🥷',
    price: 780,
    description: 'Strikes with silent accuracy on the hardest vocabulary tests.',
    rarity: 'epic' as const,
  },
  {
    id: 'celestial-unicorn',
    name: 'Starlight Unicorn',
    emoji: '🦄',
    price: 840,
    description: 'Radiant creature illuminating the darkest, most archaic etymologies.',
    rarity: 'epic' as const,
  },
  {
    id: 'cosmic-brain',
    name: 'Cosmic Synapse',
    emoji: '🧠',
    price: 900,
    description: 'Expanded consciousness for flawless vocabulary retention.',
    rarity: 'epic' as const,
  },
  {
    id: 'galactic-voyager',
    name: 'Star Explorer',
    emoji: '👨‍🚀',
    price: 960,
    description: 'Charted uncharted galaxies of literature, science, and rhetoric.',
    rarity: 'epic' as const,
  },
  {
    id: 'thunder-djinn',
    name: 'Storm Elemental',
    emoji: '⚡',
    price: 1050,
    description: 'Unleashes electric rapid-fire recall in head-to-head live showdowns.',
    rarity: 'epic' as const,
  },
  {
    id: 'alchemical-scholar',
    name: 'Master Alchemist',
    emoji: '⚗️',
    price: 1100,
    description: 'Transmutes basic root words into gold-standard standardized test scores.',
    rarity: 'epic' as const,
  },

  // --- LEGENDARY (Tier 4: 1200 - 2800 Gems) ---
  {
    id: 'golden-phoenix',
    name: 'Solar Phoenix',
    emoji: '🔥',
    price: 1200,
    description: 'Rise triumphant with blazing test scores and unstoppable streaks.',
    rarity: 'legendary' as const,
  },
  {
    id: 'valkyrie-warrior',
    name: 'Aegis Valkyrie',
    emoji: '⚔️',
    price: 1500,
    description: 'Legendary defender of lexical truth and grammatical honor.',
    rarity: 'legendary' as const,
  },
  {
    id: 'imperial-dragon',
    name: 'Grand Wyrm',
    emoji: '🐉',
    price: 1750,
    description: 'Ancient beast hoarding centuries of lost idioms and mythological sagas.',
    rarity: 'legendary' as const,
  },
  {
    id: 'deep-space-nebula',
    name: 'Cosmic Entity',
    emoji: '🪐',
    price: 1900,
    description: 'Gravitational singularity of boundless erudition and cosmic knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'diamond-sphinx',
    name: 'Mythic Sphinx',
    emoji: '🦁',
    price: 2000,
    description: 'Master of riddles, words, and eternal lexical knowledge.',
    rarity: 'legendary' as const,
  },
  {
    id: 'chrono-warden',
    name: 'Chrono Archon',
    emoji: '⏳',
    price: 2200,
    description: 'Commands the sands of time, never faltering under timed pressure.',
    rarity: 'legendary' as const,
  },
  {
    id: 'omniscient-oracle',
    name: 'All-Seeing Oracle',
    emoji: '👁️‍🗨️',
    price: 2400,
    description: 'Glimpses every answer before the countdown even finishes.',
    rarity: 'legendary' as const,
  },
  {
    id: 'crown-imperium',
    name: 'Diamond Sovereign',
    emoji: '👑',
    price: 2600,
    description: 'Royalty of rhetoric, ruler of all vocabulary arenas and championships.',
    rarity: 'legendary' as const,
  },
  {
    id: 'master-bard',
    name: 'Immortal Troubadour',
    emoji: '🎭',
    price: 2800,
    description: 'Legendary voice whose verses evoke supreme eloquence and timeless wisdom.',
    rarity: 'legendary' as const,
  }
];

export const TITLE_CATALOG = [
  // Foundations & Early Learner
  { id: 't-1', title: 'Vocab Novice', price: 0, description: 'Default title for beginning learners.' },
  { id: 't-2', title: 'Word Apprentice', price: 60, description: 'Taking first steps on the journey of lexical enrichment.' },
  { id: 't-3', title: 'Synonym Scout', price: 100, description: 'Can spot twin meanings and near-synonyms in seconds.' },
  { id: 't-4', title: 'Definition Detective', price: 150, description: 'Solves complex contextual clues with deductive reasoning.' },
  { id: 't-5', title: 'Root Whisperer', price: 200, description: 'Dissects Latin and Greek affixes with effortless precision.' },

  // Standardized Test Prep & Academic Honors
  { id: 't-6', title: 'ISEE Ace', price: 250, description: 'Has dominated Lower & Middle level standardized entrance exams.' },
  { id: 't-7', title: 'SSAT Strategist', price: 300, description: 'Deciphers challenging analogical and verbal reasoning questions.' },
  { id: 't-8', title: 'Context Clue Connoisseur', price: 400, description: 'Never fooled by subtle connotation differences in reading passages.' },
  { id: 't-9', title: 'Streak Sentinel', price: 450, description: 'Guardian of daily habits and unstoppable weekly study streaks.' },
  { id: 't-10', title: 'SAT Wordsmith', price: 500, description: 'Unfazed by 4-syllable digital SAT reading & writing traps.' },
  { id: 't-11', title: 'ACT Verbal Vanguard', price: 550, description: 'Dominates rapid-fire ACT English and Reading test sections.' },
  { id: 't-12', title: 'GRE Vocabulary Sovereign', price: 750, description: 'Tackles post-graduate verbal reasoning with scholarly swagger.' },
  { id: 't-13', title: 'Lexicographer Laureate', price: 950, description: 'Distinguished authority on linguistic nuances and rare definitions.' },
  { id: 't-14', title: 'Dean of Linguistics', price: 1100, description: 'Academic luminary inspiring peers across the Study Master community.' },

  // Speed, Arcades & Live Arena Competitors
  { id: 't-15', title: 'Blitz Sprinter', price: 350, description: 'Relentless speed demon in timed 60-second synonym challenges.' },
  { id: 't-16', title: 'Tile Match Maestro', price: 600, description: 'Clears memory tile grids in record-shattering split seconds.' },
  { id: 't-17', title: 'Arcade Champion', price: 650, description: 'Master of balloon-popping agility and reflex vocabulary.' },
  { id: 't-18', title: 'Verbal Titan', price: 800, description: 'Master of all word games, multiplayer showdowns, and timed sets.' },
  { id: 't-19', title: 'Live Arena Gladiator', price: 850, description: 'Unbeatable synchronized live arena competitor with lightning speed.' },
  { id: 't-20', title: 'Grand Arena Victor', price: 1200, description: 'Stands undefeated on the live arena podium against all contenders.' },

  // Prestige, Mythic & Supreme Titles
  { id: 't-21', title: 'Rhetoric Virtuoso', price: 1300, description: 'Commands language with persuasive eloquence and poetic flair.' },
  { id: 't-22', title: 'Word Wizard Supreme', price: 1400, description: 'Conjures accurate synonyms out of thin air under extreme pressure.' },
  { id: 't-23', title: 'Lexicon Grandmaster', price: 1500, description: 'Supreme authority on definitions, antonyms, and etymologies.' },
  { id: 't-24', title: 'Polymath Prodigy', price: 1750, description: 'Cross-disciplinary genius traversing science, literature, and history.' },
  { id: 't-25', title: 'Cosmic Philosopher', price: 2000, description: 'Contemplates the deepest metaphysical concepts with crystal clarity.' },
  { id: 't-26', title: 'Omni-Linguistic Deity', price: 2400, description: 'Transcends all languages and tests with effortless omniscience.' },
  { id: 't-27', title: 'Eternal Sphinx of Knowledge', price: 2700, description: 'Ancient guardian of the world’s most enigmatic words and riddles.' },
  { id: 't-28', title: 'The Living Dictionary', price: 3000, description: 'Every definition, nuance, and synonym is etched into your mind.' },
];
