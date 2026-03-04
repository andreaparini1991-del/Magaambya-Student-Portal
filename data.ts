
import { MagaambyaData } from './types';

const generateBranchMilestones = (
  branchName: string, 
  skills: string[], 
  feat7: string, 
  feat12: string, 
  genFeat8: string, 
  paragonDesc: string
) => {
  const skillStr = skills.join(', ');
  return [
    { lv: 1, title: "Additional Lore", short_description: "Talento Skill extra", extended_description: "Si ottiene il talento Additional Lore in una Lore associata al ramo." },
    { lv: 2, title: "Steeped in History +1", short_description: "Bonus Ricerca", extended_description: "Si ottiene un bonus +1 circostanza a Recall Knowledge sulla Magaambya." },
    { lv: 3, title: "Dedicated Attendant", short_description: "Magaambyan Attendant Dedication", extended_description: "Si ottiene il talento Magaambyan Attendant Dedication." },
    { lv: 4, title: "Skill Feat (Trained)", short_description: "Talento Abilità extra", extended_description: `Si ottiene uno skill feat che richieda il grado Trained in una skill fra ${skillStr}.` },
    { lv: 5, title: "Branch Influence +1", short_description: "Bonus Interazione", extended_description: "Si ottiene un bonus +1 di circostanza su Deception, Diplomacy, Intimidation, e Performance per interagire con membri del ramo." },
    { lv: 6, title: "Skill Increase (Expert)", short_description: "Aumento Abilità", extended_description: `Si ottiene uno Skill Increase aggiuntivo, utilizzabile per aumentare una skill fra ${skillStr}, fino a un massimo di expert.` },
    { lv: 7, title: "First Branch Feat", short_description: feat7, extended_description: `Si ottiene il talento ${feat7} di 6° livello dell'archetipo Magaambyan Attendant. Se si possiede già quel talento, si ottiene un ulteriore talento di classe di 6° livello.` },
    { lv: 8, title: "General Feat", short_description: genFeat8, extended_description: `Si ottiene il General Feat ${genFeat8}. Se si possiede già, si ottiene invece un General Feat di 1° livello a scelta.` },
    { lv: 9, title: "Skill Feat (Expert)", short_description: "Talento Abilità extra", extended_description: `Si ottiene uno skill feat che richieda il grado Trained o Expert in una skill fra ${skillStr}.` },
    { lv: 10, title: "Skill Increase (Master)", short_description: "Aumento Abilità", extended_description: `Si ottiene uno Skill Increase aggiuntivo, utilizzabile per aumentare una skill fra ${skillStr}, fino a un massimo di master.` },
    { lv: 11, title: "Steeped in History +2", short_description: "Bonus Ricerca Avanzato", extended_description: "Si ottiene un bonus +2 circostanza a Recall Knowledge sulla Magaambya." },
    { lv: 12, title: "Second Branch Feat", short_description: feat12, extended_description: `Si ottiene il talento ${feat12} di 10° livello dell'archetipo Magaambyan Attendant. Se si possiede già il talento, si ottiene un Class Feat di 10° livello aggiuntivo.` },
    { lv: 13, title: "Branch Influence +2", short_description: "Bonus Interazione", extended_description: "Si ottiene un bonus +2 di circostanza su Deception, Diplomacy, Intimidation, e Performance per interagire con membri del ramo." },
    { lv: 14, title: "Skill Increase (Master)", short_description: "Aumento Abilità II", extended_description: `Si ottiene uno Skill Increase aggiuntivo, utilizzabile per aumentare una skill fra ${skillStr}, fino a un massimo di master.` },
    { lv: 15, title: "Skill Feat (Master)", short_description: "Talento Abilità extra", extended_description: `Si ottiene uno skill feat che richieda il grado Trained o Expert o Master in una skill fra ${skillStr}.` },
    { lv: 16, title: "Make Your Own Luck", short_description: "Colpo di Fortuna", extended_description: `Una volta al giorno, è possibile ritirare una prova di abilità associata a una skill del ramo (${skillStr}) e prendere il nuovo risultato.` },
    { lv: 17, title: "Branch Influence +3", short_description: "Bonus Interazione", extended_description: "Si ottiene un bonus +3 di circostanza su Deception, Diplomacy, Intimidation, e Performance per interagire con membri del ramo." },
    { lv: 18, title: "Skill Increase (Legendary)", short_description: "Aumento Abilità Finale", extended_description: `Si ottiene uno Skill Increase aggiuntivo, utilizzabile per aumentare una skill fra ${skillStr}, fino a un massimo di legendary.` },
    { lv: 19, title: "Skill Feat (Legendary)", short_description: "Talento Abilità extra", extended_description: `Si ottiene uno skill feat che richieda il grado Trained o Expert o Master o Legendary in una skill fra ${skillStr}.` },
    { lv: 20, title: "Magical Paragon", short_description: "Apice del Potere", extended_description: paragonDesc }
  ];
};

export const magaambyaData: MagaambyaData = {
  "branches": [
    {
      "id": "cascade",
      "name": "Portatori della Cascata",
      "description": "Portatori della visione teorica e dei sogni, risolvono l'impossibile attraverso l'immaginazione.",
      "skills": ["Arcana", "Occultism", "Religion"],
      "milestones": generateBranchMilestones(
        "Portatori della Cascata",
        ["Arcana", "Occultism", "Religion"],
        "Cascade Bearer Spellcasting",
        "Dreamer's Call",
        "Canny Acumen",
        "Nulla è al di là della vostra immaginazione. Una volta al giorno, potete lanciare qualsiasi incantesimo comune di 7° livello dalle liste degli incantesimi arcani, divini, occulti o primordiali senza spendere uno slot incantesimo. Quando lo fai, usi la tua competenza di incantatore per i tuoi incantesimi Halcyon."
      )
    },
    {
      "id": "emerald",
      "name": "Rami di Smeraldo",
      "description": "Tessitori di legami e cameratismo, ponti tra l'accademia e il mondo esterno.",
      "skills": ["Deception", "Diplomacy", "Society"],
      "milestones": generateBranchMilestones(
        "Rami di Smeraldo",
        ["Deception", "Diplomacy", "Society"],
        "Emerald Scholar",
        "Social Chameleon",
        "Incredible Initiative",
        "Potete estendere il vostro nascondiglio ben oltre l'uso originale previsto, creando una speciale dimora extradimensionale in cui riposare con i vostri alleati, ospitare diplomatici in visita e altro ancora. In qualsiasi momento, si può spendere 1 minuto per entrare ed espandere il proprio nascondiglio in una magnifica dimora; rimane in questa forma finché non si esce, a quel punto espelle tutti gli ospiti rimasti e diventa un normale nascondiglio con il nome di Nascondiglio dei Rami di Smeraldo."
      )
    },
    {
      "id": "rain",
      "name": "Scrittori della Pioggia",
      "description": "Scribi dell'adattabilità, fluiscono attraverso le avversità come acqua nel deserto.",
      "skills": ["Medicine", "Nature", "Survival"],
      "milestones": generateBranchMilestones(
        "Scrittori della Pioggia",
        ["Medicine", "Nature", "Survival"],
        "Rain Scribe Spellcasting",
        "Adaptability",
        "Toughness",
        "Siete in grado di adattarvi a quasi tutte le situazioni. Si può sopravvivere al freddo e al caldo estremo senza subire danni. Ci si muove alla massima velocità su terreni difficili e su terreni più difficili e non si subiscono danni da terreni pericolosi. Quando si usa Rain-Scribe Mobility, si eliminano gli effetti di tutti e tre i tipi di terreno dagli spazi in cui si entra per 1 round."
      )
    },
    {
      "id": "tempest",
      "name": "Maghi del Sole Tempestoso",
      "description": "Guerrieri del sole, pronti a difendere la pace con il coraggio e la magia.",
      "skills": ["Intimidation", "Performance"],
      "milestones": generateBranchMilestones(
        "Maghi del Sole Tempestoso",
        ["Intimidation", "Performance"],
        "Storm Sun Spellcasting",
        "Tempest-Sun Shielding",
        "Fleet",
        "Avete il coraggio e la magia di proteggere tutti i vostri alleati dal male. Quando usate Tempest-Sun Shielding, potete scegliere di ridurre il danno da attivazione per voi e per tutti gli alleati entro 9 piedi di quattro volte il livello dell'incantesimo, invece di ridurre il danno da attivazione per voi o un singolo alleato di quattro volte il livello dell'incantesimo."
      )
    },
    {
      "id": "uzunjati",
      "name": "Uzunjati",
      "description": "Custodi delle storie e della saggezza ancestrale tramandata dai tempi di Jatembe.",
      "skills": ["Crafting", "Lore"],
      "milestones": generateBranchMilestones(
        "Uzunjati",
        ["Crafting", "Lore"],
        "Uzunjati Storytelling",
        "Uzunjati Recollection",
        "Prescient Planner",
        "Conosci un numero sorprendente di storie e le intrecci in una narrazione coerente. Quando si usa il Uzunjati Recollection, si usa Recall Knowledge tre volte invece di una, ciascuna con un bonus di circostanza di +2. Guadagni anche un bonus di circostanza +2 alle prove di abilità di Uzunjati Storytelling grazie all'accattivante narrazione combinata."
      )
    }
  ],
  "generalProgression": [],
  "library": {
    "magaambyan_dedication": { "name": "Magaambyan Attendant Dedication", "effect_summary": "Accesso all'archetipo dell'Attendente." }
  },
  "activities": [
    { 
      "name": "Sgobbare", 
      "rule_summary": "Sostieni gli Esami due volte in rami nei quali sei rimasto indietro negli studi, al costo di affaticarti.", 
      "requirements": "Il vostro livello di ramo primario o secondario è di 2 o più livelli inferiore al limite.",
      "extended_description": "Rendendosi conto di essere indietro con gli studi, ci si prepara più di quanto si dovrebbe. Si sostengono due volte gli esami. Tuttavia, lo studio extra ha un prezzo: finché si studia, all'inizio di ogni giorno di avventura, si deve superare una prova di Resistenza a DC 8 o si è affaticati quel giorno.", 
      "icon_hint": "book-open" 
    },
    { 
      "name": "Socializzare", 
      "rule_summary": "Cerchi di stringere amicizie con i tuoi compagni di studio.", 
      "extended_description": "Si cerca di fare amicizia con i compagni di corso. Scegli fino a 3 bersagli e tenta una prova di abilità anticancer ogni bersaglio.\n\n**Successo Critico:** Aumentate di 2 unità il livello di relazione.\n**Successo:** Aumenta di 1 il livello di relazione.\n**Fallimento:** Nessun effetto.\n**Fallimento Critico:** Il livello di relazione si riduce di 1.", 
      "icon_hint": "users" 
    },
    { 
      "name": "Studiare", 
      "rule_summary": "Prepari l'esame studiando a fondo un'area tematica.", 
      "extended_description": "Dai tutto te stesso agli studi. Scegliete il vostro ramo e tentate una prova di abilità associata.\n\n**Successo Critico:** Tira due volte per qualsiasi prova durante l'esame e usa il migliore.\n**Successo:** Ottieni un bonus di circostanza +1 durante l'esame.\n**Fallimento:** Nessun bonus.\n**Fallimento Critico:** Tira due volte durante l'esame e usa il peggiore.", 
      "icon_hint": "scroll" 
    },
    { 
      "name": "Studio in Gruppo", 
      "rule_summary": "Formate un gruppo per studiare e aiutarvi a vicenda.", 
      "extended_description": "Ogni partecipante tenta una prova di abilità. I successi critici alzano il grado di tutti, i fallimenti critici lo abbassano.", 
      "icon_hint": "sparkles" 
    },
    { 
      "name": "Sostenere gli Esami", 
      "rule_summary": "Dimostra ciò che hai imparato in questo semestre.", 
      "extended_description": "Scegli un Corso e il ramo corrispondente. Se non hai studiato, la DC è Incredibilmente Difficile.", 
      "icon_hint": "scroll" 
    }
  ],
  "students": [
    { "name": "Chizire", "branchId": "cascade", "bonus_perk": "Ben riposato: Chizire trova sempre un posto per riposare, anche se è socialmente inappropriato. Quando si Sgobba, tirare due volte la prova contro l'affaticamento e usare il risultato migliore", "personality_tag": "Pigro ma geniale", "image_ref": "https://pathfinderwiki.com/w/images/thumb/5/5e/Chizire.png/250px-Chizire.png", "notable_skills": ["Crafting", "Deception", "Diplomacy", "Nature"] },
    { "name": "Mariama", "branchId": "cascade", "bonus_perk": "Temperamento bipolare: Mariama è nota per il suo approccio imprevedibile agli incontri sociali. Se si fallisce una prova di abilità di Socializzare, si può ripetere il tiro e usare il nuovo risultato; questo è un effetto di fortuna.", "personality_tag": "La Calamità Irriverente", "image_ref": "https://pathfinderwiki.com/w/images/thumb/6/66/Mariama_Sohn.png/250px-Mariama_Sohn.png", "notable_skills": ["Deception", "Intimidation", "Occultism", "Religion"] },
    { "name": "Ignaci", "branchId": "emerald", "bonus_perk": "Conoscenza sicura: Ignaci possiede un vasto patrimonio di conoscenze, anche se le sue fonti sono spesso discutibili. Quando si Studia in Gruppo, ci si può focalizzare su due abilità invece che su una, entrambe con una penalità di -2.", "personality_tag": "L'Alchimista Lucido", "image_ref": "https://pathfinderwiki.com/w/images/thumb/2/22/Ignaci_Ahlatt.png/250px-Ignaci_Ahlatt.png", "notable_skills": ["Crafting", "Society", "Stealth", "Thievery"] },
    { "name": "Tzeniwe", "branchId": "emerald", "bonus_perk": "Attendente devoto: Tzwenize si impegna costantemente per creare un ambiente confortevole e piacevole. Finché Tzeniwe fa parte del vostro Gruppo di Studio, ogni partecipante ottiene un bonus di circostanza di +1.", "personality_tag": "La Madre Protettiva", "image_ref": "https://pathfinderwiki.com/w/images/thumb/6/62/Tzeniwe.png/250px-Tzeniwe.png", "notable_skills": ["Crafting", "Diplomacy", "Performance", "Society"] },
    { "name": "Anchor Root", "branchId": "rain", "bonus_perk": "Custode d'ossa in addestramento: La natura ansiosa di Anchor Root le impone di prepararsi sempre al peggiore degli scenari possibili. Si può ripetere un test per Studiare in Gruppo; è un effetto di fortuna.", "personality_tag": "Ansiosa custode d'ossa", "image_ref": "https://pathfinderwiki.com/w/images/thumb/4/47/Anchor_Root.png/250px-Anchor_Root.png", "notable_skills": ["Nature", "Occultism", "Stealth", "Survival"] },
    { "name": "Haibram", "branchId": "rain", "bonus_perk": "Vai forte o vai a casa: Haibram non ha la disciplina necessaria per studiare costantemente, anche se sa quando tagliare i ponti. Quando si Sgobba, si può sostenere gli esami tre volte anziché due, ma la prova di difficoltà contro l'affaticamento aumenta a 12.", "personality_tag": "Esuberante ed impulsivo", "image_ref": "https://pathfinderwiki.com/w/images/thumb/3/3d/Haibram_Fuadjot.png/250px-Haibram_Fuadjot.png", "notable_skills": ["Arcana", "Athletics", "Intimidation", "Survival"] },
    { "name": "Esi", "branchId": "tempest", "bonus_perk": "Modello di Ruolo: Esi non manca mai di difendere coloro che hanno bisogno del suo aiuto. Quando si riceve Tutoraggio da Esi, si aumenta il bonus di stato a +2 se si è maestri nella prova che si tenta, e a +3 se si è leggendari.", "personality_tag": "Modello di virtù", "image_ref": "https://pathfinderwiki.com/w/images/thumb/c/c5/Esi_Djue.png/250px-Esi_Djue.png", "notable_skills": ["Arcana", "Athletics", "Diplomacy", "Society"] },
    { "name": "Noxolo", "branchId": "uzunjati", "bonus_perk": "Passato travagliato: Sebbene Noxolo sia spesso presa dal suo passato, sa come rimanere ottimista anche nelle situazioni peggiori. Quando si Studia in un Gruppo, si può trattare i fallimenti critici come fallimenti.", "personality_tag": "La Custode dei Morti", "image_ref": "https://pathfinderwiki.com/w/images/thumb/c/c2/Noxolo.png/250px-Noxolo.png", "notable_skills": ["Deception", "Medicine", "Performance", "Religion"] },
    { "name": "Okoro", "branchId": "uzunjati", "bonus_perk": "Routine Senghor: Okoro è noto per la sua coerenza e la sua routine, non deviando mai dal suo percorso. Quando si studia in gruppo, si trattano sia i fallimenti che i successi critici come successi.", "personality_tag": "Il Cantastorie Solare", "image_ref": "https://pathfinderwiki.com/w/images/thumb/d/d4/Okoro_Obu.png/250px-Okoro_Obu.png", "notable_skills": ["Athletics", "Diplomacy", "Performance", "Occultism"] }
  ],
  "curriculum": {
    "Corsi Generali": [
      { "subject": "Piani del Multiverso", "skills": "Arcana, Occultism, Religion", "master": "Lesedi", "year": 1 },
      { "subject": "Sulle Essence II", "skills": "Arcana, Nature, Occultism, Religion", "master": "Ot, Ulawa", "year": 1 },
      { "subject": "Paradigmi Magici e Teoria Magica Avanzata (Gradi 3-4)", "skills": "Arcana, Occultism, Society", "master": "Ot", "year": 1 },
      { "subject": "Flussi di Etere e Risonanza Planare", "skills": "Arcana, Occultism, Religion", "master": "Lesedi", "year": 2 },
      { "subject": "Sulle Essence III: Sintesi Elementale", "skills": "Arcana, Nature, Occultism", "master": "Ot, Ulawa", "year": 2 },
      { "subject": "Etica della Magia e Responsabilità Sociale", "skills": "Diplomacy, Society, Legal Lore", "master": "Janatimo", "year": 2 }
    ],
    "Corsi per Portatori della Cascata": [
      { "subject": "Origini del Multiverso e Rapporti fra le Divinità", "skills": "Arcana, Occultism, Religion", "master": "Lesedi", "year": 1 },
      { "subject": "Creature Extraplanari e i loro Capricci", "skills": "Arcana, Occultism, Nature", "master": "Lesedi", "year": 1 },
      { "subject": "Trattati delle Tradizione e Struttura della Magia", "skills": "Arcana, Occultism, Society", "master": "Ot", "year": 1 },
      { "subject": "Gradi di Incantesimo e Geometria Avanzati", "skills": "Arcana, Occultism, Religion", "master": "Ot", "year": 1 },
      { "subject": "Teologia Comparata delle Distese di Mwangi", "skills": "Religion, Occultism, Society", "master": "Lesedi", "year": 2 },
      { "subject": "Geometria Sacra e Sigilli di Confinamento", "skills": "Arcana, Occultism, Crafting", "master": "Ot", "year": 2 },
      { "subject": "Analisi dei Flussi Magici nelle Linee di Forza", "skills": "Arcana, Nature, Occultism", "master": "Koride", "year": 2 },
      { "subject": "Ermeneutica dei Testi di Jatembe", "skills": "Arcana, Religion, Academia Lore", "master": "Janatimo", "year": 2 }
    ],
    "Corsi per Rami di Smeraldo": [
      { "subject": "Dalla Savana alla Giungla: Le Tribù Zenj", "skills": "Diplomacy, Society, Mwangi Tribes Lore", "master": "Cerqyris*", "year": 1 },
      { "subject": "Società segrete: I Leoni Luminosi di Mzali", "skills": "Diplomacy, Society, Mzali Lore", "master": "Cerqyris*", "year": 1 },
      { "subject": "La Rivoluzione Vidrica e le Potenze Straniere", "skills": "Deception, Diplomacy, Religion", "master": "Zuma", "year": 1 },
      { "subject": "L'occhio di Abendego e la Caduta del Popolo Lirgeni", "skills": "Diplomacy, Occultism, Religion", "master": "Zuma", "year": 1 },
      { "subject": "Geopolitica del Mare Interno e Relazioni Estere", "skills": "Diplomacy, Society, Politics Lore", "master": "Cerqyris", "year": 2 },
      { "subject": "Protocolli Diplomatici con le Corti Fatate", "skills": "Diplomacy, Nature, Performance", "master": "Cerqyris", "year": 2 },
      { "subject": "Economia della Ricostruzione a Vidrian", "skills": "Society, Merchant Lore, Diplomacy", "master": "Zuma", "year": 2 },
      { "subject": "Mediazione Culturale nelle Terre Inondate", "skills": "Diplomacy, Religion, Medicine", "master": "Zuma", "year": 2 }
    ],
    "Corsi per Scrittori della Pioggia": [
      { "subject": "Le Rovine di Kho", "skills": "Survival, Stealth, Kho Lore", "master": "Mezitani", "year": 1 },
      { "subject": "La Terza grande Città: Il mistero dell'improvvisa scomparsa di Bloodsalt", "skills": "Nature, Stealth, Bloodsalt Lore", "master": "Mezitani", "year": 1 },
      { "subject": "Habitat naturali nelle Terre Inondate", "skills": "Nature, Survival, Yamasa Lore", "master": "Ulawa", "year": 1 },
      { "subject": "Malattie e Veleni", "skills": "Medicine, Survival, Crafting", "master": "Ulawa", "year": 1 },
      { "subject": "Archeologia Magica: Recupero dei Manufatti Shory", "skills": "Arcana, Stealth, Thievery", "master": "Mezitani", "year": 2 },
      { "subject": "Navigazione Astrale e Orientamento Selvaggio", "skills": "Survival, Nature, Astronomy Lore", "master": "Mezitani", "year": 2 },
      { "subject": "Botanica Alchemica e Antidoti Avanzati", "skills": "Nature, Medicine, Crafting", "master": "Ulawa", "year": 2 },
      { "subject": "Tracciamento di Creature Infette dal Vuoto", "skills": "Survival, Nature, Medicine", "master": "Ulawa", "year": 2 }
    ],
    "Corsi per Maghi del Sole Tempestoso": [
      { "subject": "Tecniche Complesse di Tian Xia", "skills": "Performance, Acrobatics, Athletics", "master": "Ayuwari", "year": 1 },
      { "subject": "Eseguire Attacchi non Letali con Vigore", "skills": "Intimidation, Acrobatics, Athletics", "master": "Ayuwari", "year": 1 },
      { "subject": "L'Impero Shory I", "skills": "Intimidation, Arcana, Society", "master": "Tahenkot", "year": 1 },
      { "subject": "Voli Magici", "skills": "Performance, Acrobatics, Arcana", "master": "Tahenkot", "year": 1 },
      { "subject": "Tattiche di Combattimento Aereo", "skills": "Acrobatics, Athletics, Warfare Lore", "master": "Ayuwari", "year": 2 },
      { "subject": "Psicologia della Paura e Comando in Battaglia", "skills": "Intimidation, Diplomacy, Society", "master": "Ayuwari", "year": 2 },
      { "subject": "Ingegneria Militare degli Antichi Shory", "skills": "Crafting, Arcana, Architecture Lore", "master": "Tahenkot", "year": 2 },
      { "subject": "Manovre Evasive e Proiezione di Forza", "skills": "Acrobatics, Athletics, Arcana", "master": "Tahenkot", "year": 2 }
    ],
    "Corsi per Uzunjati": [
      { "subject": "Storia dell'Impero Mzali I: Il Consiglio di Mwanyisa", "skills": "Mzali Lore, Religion, Society", "master": "Ahassunu", "year": 1 },
      { "subject": "La Diplomazia dietro i Movimenti Abolizionisti", "skills": "Anthusis Lore, Diplomacy, Society", "master": "Ahassunu", "year": 1 },
      { "subject": "Le maschere dei Dieci Guerrieri Magici", "skills": "Crafting, Academia Lore, Society", "master": "Nhyira", "year": 1 },
      { "subject": "Design e Architettura Magaambyane", "skills": "Crafting, Architecture Lore, Society", "master": "Nhyira", "year": 1 },
      { "subject": "L'Arte del Racconto come Strumento Educativo", "skills": "Performance, Diplomacy, Library Lore", "master": "Janatimo", "year": 2 },
      { "subject": "Mitologia Comparata: Jatembe e i Dieci Guerrieri", "skills": "Religion, Society, Storytelling Lore", "master": "Janatimo", "year": 2 },
      { "subject": "Simbolismo Rituale nelle Maschere Cerimoniali", "skills": "Crafting, Religion, Occultism", "master": "Nhyira", "year": 2 },
      { "subject": "Conservazione dei Manoscritti e Restauro Magico", "skills": "Crafting, Library Lore, Society", "master": "Nhyira", "year": 2 }
    ],
    "Corsi Elettivi": [
      { "subject": "Allevamento e cura degli insetti", "skills": "Nature, Survival, Insects Lore", "master": "Ulawa", "year": 1 },
      { "subject": "Tatuaggi Tribali Magici", "skills": "Crafting, Occultism, Tattoo Lore", "master": "Zuma", "year": 1 },
      { "subject": "Le Meraviglie di Alkenstar", "skills": "Arcana, Crafting, Occultism", "master": "Mezitani", "year": 1 },
      { "subject": "Musica Mbira di Nantambu", "skills": "Diplomacy, Performance, Society", "master": "Ot", "year": 1 },
      { "subject": "La Verità dei Nomi", "skills": "Deception, Diplomacy, Society", "master": "Fernstone*", "year": 1 },
      { "subject": "Arti e Teatro di Nantambu", "skills": "Performance, Art Lore, Theater Lore", "master": "Nhyira, Zuma", "year": 1 },
      { "subject": "Entomologia Applicata e Seta Magica", "skills": "Nature, Crafting, Insects Lore", "master": "Ulawa", "year": 2 },
      { "subject": "Tatuaggi Protettivi e Sigilli Epidermici", "skills": "Crafting, Occultism, Medicine", "master": "Zuma", "year": 2 },
      { "subject": "Meccanica degli Automi di Alkenstar", "skills": "Crafting, Arcana, Engineering Lore", "master": "Mezitani", "year": 2 },
      { "subject": "Composizione Armonica per Strumenti Mbira", "skills": "Performance, Society, Art Lore", "master": "Ot", "year": 2 },
      { "subject": "L'Etica del Segreto e la Manipolazione dell'Informazione", "skills": "Deception, Stealth, Society", "master": "Fernstone", "year": 2 },
      { "subject": "Drammaturgia e Retorica Avanzata", "skills": "Performance, Deception, Society", "master": "Janatimo, Zuma", "year": 2 },
      { "subject": "Speciale Jix: Divergenze Materiche nella Necrosofia Applicata: Verso un Rituale di Trascendenza Fisica.", "skills": "Arcana, Occultism, Religion", "master": "Ot", "year": 2 }
    ]
  },
  "standardDCs": {
    0: 14, 1: 15, 2: 16, 3: 18, 4: 19, 5: 20, 6: 22, 7: 23, 8: 24, 9: 26, 10: 27,
    11: 28, 12: 30, 13: 31, 14: 32, 15: 34, 16: 35, 17: 36, 18: 38, 19: 39, 20: 40
  },
  "dcAdjustments": {
    "Standard": 0,
    "Difficile": 2,
    "Molto Difficile": 5,
    "Incredibilmente Difficile": 10
  }
};
