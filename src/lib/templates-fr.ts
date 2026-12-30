import type { DayRole, VideoFormat } from "./types";
import type { RoleCopy } from "./templates-en";

export const FR_FORMAT_LABELS: Record<VideoFormat, string> = {
  "talking-head": "Face caméra",
  pov: "POV",
  "green-screen": "Fond vert avec une citation",
  storytime: "Storytime",
  "nobody-tells-you": "Ce que personne ne te dit",
  "duet-stitch": "Idée de duo / stitch",
  carousel: "Carrousel / mode photo",
};

export const FR_FORMAT_NOTES: Record<VideoFormat, string> = {
  "talking-head":
    "Filme-toi à hauteur des yeux, face à une fenêtre, cadré poitrine. Dis l'accroche avant de sourire ou de te présenter.",
  pov: "Ouvre sur le texte à l'écran, comme si la personne vivait déjà la scène. Puis tourne-toi vers la caméra.",
  "green-screen":
    "Place une courte citation ou la couverture derrière toi. Montre une seule ligne pendant que tu parles.",
  storytime:
    "Raconte un petit moment. Pas de leçon dans les 10 premières secondes. Reste stable pour que l'histoire se suive facilement.",
  "nobody-tells-you":
    "Affiche d'abord la phrase à l'écran. Donne trois points courts, une respiration chacun.",
  "duet-stitch":
    "Fais un stitch d'une vidéo courante ou d'une question en commentaire. Réagis en une phrase, puis enseigne.",
  carousel:
    "Utilise le mode photo. Une idée par slide. La première slide est l'accroche. La dernière est l'invitation douce et le prix.",
};

export const FR_ROLE_LABELS: Record<DayRole, string> = {
  pain: "Nommer la douleur",
  mirror: "Montrer le lecteur",
  lesson: "Enseigner une leçon",
  nobody: "Dire ce que personne ne dit",
  practice: "Donner une deuxième étape utile",
  objection: "Répondre à l'objection silencieuse",
  invite: "Inviter sans crier",
};

export const FR_TIMES = [
  "7 h 15, heure WAT",
  "12 h 20, heure WAT",
  "13 h 05, heure WAT",
  "18 h 40, heure WAT",
  "19 h 30, heure WAT",
  "20 h 15, heure WAT",
  "21 h 00, heure WAT",
];

export const FR_DURATION = "Environ 25 à 40 secondes";
export const FR_CAROUSEL_DURATION = "6 slides, environ 20 à 30 secondes de lecture";

export const FR_ROLES: Record<DayRole, RoleCopy> = {
  pain: {
    hooks: {
      warm: [
        "Si c'est toi, {audience}, reste vingt secondes.",
        "{promise}. J'ai écrit {title} pour ce sentiment-là.",
        "Ce n'est pas de la paresse. Le mois est juste mal rangé.",
      ],
      bold: [
        "Arrête de scroller si {promise} est encore en suspens.",
        "C'est pour {audience}. Les autres peuvent continuer.",
        "Ton plan actuel ne marche pas. Dis-le simplement.",
      ],
      motivational: [
        "Tu peux changer cette semaine. Commence par la phrase que tu évites.",
        "{audience} : {promise}, c'est plus proche que tu ne le crois aujourd'hui.",
        "Une vidéo honnête. Puis une petite décision.",
      ],
      playful: [
        "Sois honnête. Le mois t'a encore humilié ?",
        "Si {audience} avait un groupe, ce serait le message épinglé.",
        "J'ai fait un petit livre pour un problème très bruyant.",
      ],
    },
    onScreen: {
      warm: ["C'est pour toi", "Reste 20 secondes", "Tu n'es pas en retard"],
      bold: ["Dis-le simplement", "Arrête de scroller", "Le vrai problème"],
      motivational: ["Cette semaine peut changer", "Commence ici", "Un pas honnête"],
      playful: ["Le mois a encore gagné", "Message épinglé", "Un petit problème bruyant"],
    },
    scripts: {
      warm: [
        "0–2 s : Regarde la caméra et dis l'accroche. Ne te présente pas encore.\n3–12 s : Nomme le lecteur : « C'est pour {audience}. »\n13–28 s : Dis la douleur avec des mots simples : {promise}. Ajoute une ligne du résumé : {blurb}\n29–40 s : « J'ai mis les étapes dans {title}. Tu n'as pas à tout démêler seul. »\nFin : Montre la bio. « Si tu veux le livre, le lien est là. »",
        "0–2 s : Texte à l'écran d'abord, puis ton visage.\n3–15 s : « Beaucoup de gens que j'écoute en ont assez de ça : {promise}. »\n16–30 s : Décris une soirée ordinaire où le problème apparaît. Reste concret, pas dramatique.\n31–42 s : « {title}, c'est le petit guide que j'aurais aimé recevoir. » Fin douce, sans forcer.",
      ],
      bold: [
        "0–2 s : Lance l'accroche sans saluer.\n3–10 s : « Si tu es {audience}, écoute. »\n11–25 s : Nomme le prix de l'attente : temps, argent ou paix. Relie-le à {promise}.\n26–38 s : « J'ai écrit {title} parce que les conseils vagues ne suffisaient pas. »\nFin : « Lien en bio si tu veux les étapes. »",
        "0–2 s : « Voici la phrase que les gens évitent. »\n3–18 s : Lis la promesse à voix haute : {promise}.\n19–32 s : Donne une raison nette pour laquelle les conseils habituels échouent.\n33–42 s : Montre la couverture une seconde. Appel doux seulement.",
      ],
      motivational: [
        "0–2 s : Accroche, puis une respiration.\n3–14 s : « {audience}, tu as le droit de vouloir ça : {promise}. »\n15–30 s : Dis qu'un ebook court ne change pas une vie en une nuit, et qu'une prochaine étape claire compte quand même.\n31–42 s : « {title}, c'est cette étape. Lien en bio si tu le veux. »",
        "0–2 s : Commence au milieu d'une pensée.\n3–16 s : Répète la douleur sans honte.\n17–32 s : Offre un espoir pratique : une habitude, une page, une soirée.\n33–42 s : Nomme le livre et le lien en bio.",
      ],
      playful: [
        "0–2 s : Accroche légère, puis un petit sourire.\n3–14 s : « Si tu es {audience}, tu connais déjà l'intrigue. »\n15–28 s : Une blague sur la situation, puis le fond : {promise}.\n29–40 s : « J'ai écrit {title} pour que la blague ne soit plus toute l'histoire. »\nFin : « Lien en bio, sans pression. »",
        "0–2 s : Texte à l'écran, puis un regard caméra.\n3–18 s : Décris le problème comme un ami qui taquine la situation, pas la personne.\n19–32 s : Une phrase sincère du résumé : {blurb}\n33–42 s : Invitation douce vers le livre.",
      ],
    },
    captions: {
      warm: [
        "Si ça te parle, beaucoup de gens vivent ça aussi.\n\n{promise}.\n\nJ'ai écrit {title} pour {audience}. C'est {priceLabel}.\nSi tu veux les étapes, le livre est ici :\n{link}",
        "Un mot calme pour {audience}.\n\n{blurb}\n\n{title} coûte {priceLabel}. Le lien est ici si tu le veux :\n{link}",
      ],
      bold: [
        "Si les anciens conseils n'ont rien bougé, essaie un plan plus clair.\n\n{promise}.\n\n{title} — {priceLabel}.\n{link}",
        "Pour {audience}, qui en a assez de tourner autour du même problème.\n\n{title} est prêt quand tu l'es.\n{link}",
      ],
      motivational: [
        "Tu n'as pas besoin d'un lundi parfait. Tu as besoin d'une prochaine étape.\n\n{promise}.\n\n{title} coûte {priceLabel}.\n{link}",
        "Enregistre ceci si tu veux une semaine plus calme.\n\nLe livre, c'est {title}.\n{link}",
      ],
      playful: [
        "Si le mois a encore gagné, voici le plan de revanche.\n\n{title} coûte {priceLabel}, et le lien est juste ici :\n{link}",
        "Pas de drame. Juste un livre court pour {audience}.\n\n{promise}.\n{link}",
      ],
    },
  },
  mirror: {
    hooks: {
      warm: [
        "POV : tu es {audience}, et la journée en demande déjà trop.",
        "Cette histoire est petite. Si tu la reconnais, le livre a été écrit avec toi en tête.",
        "Je ne parle pas à tout le monde. Je parle à {audience}.",
      ],
      bold: [
        "Si tu répètes « c'est la vie », regarde ça.",
        "POV : le conseil a été écrit pour quelqu'un qui a une autre semaine.",
        "{audience}, voici la partie que les gens font semblant de ne pas voir.",
      ],
      motivational: [
        "POV : tu décides que cette semaine ne ressemblera pas à la précédente.",
        "Tu connais déjà le problème. Voici le lecteur pour qui j'ai écrit.",
        "{promise} commence quand tu arrêtes d'appeler ça normal.",
      ],
      playful: [
        "POV : tu ouvres l'appli bancaire et tu la refermes aussitôt.",
        "Dis-moi que tu es {audience} sans me le dire.",
        "C'est une fatigue très précise. Si tu sais, tu sais.",
      ],
    },
    onScreen: {
      warm: ["POV : ta semaine", "Écrit avec toi en tête", "Une petite histoire vraie"],
      bold: ["Pas tout le monde. Toi.", "Arrête d'appeler ça normal", "La partie qu'on saute"],
      motivational: ["Cette semaine peut différer", "Tu le sais déjà", "Commence par le vrai"],
      playful: ["Ouvre. Referme.", "Si tu sais, tu sais", "Fatigue très précise"],
    },
    scripts: {
      warm: [
        "0–2 s : Mets la ligne POV à l'écran.\n3–16 s : Raconte une courte scène de la semaine du lecteur. Des détails qui collent à {audience}.\n17–30 s : « C'est pour cette personne que j'ai écrit {title}. » Lis une ligne du résumé.\n31–42 s : « Si c'est toi, le livre est dans ma bio. »",
        "0–2 s : « Laisse-moi te dire pour qui c'est. »\n3–20 s : Décris le lecteur sans flatterie : occupé, prudent, fatigué des conseils génériques.\n21–34 s : Nomme la promesse : {promise}.\n35–42 s : Fin douce.",
      ],
      bold: [
        "0–2 s : Texte POV, puis un regard direct.\n3–15 s : « Les conseils génériques ratent souvent {audience}. »\n16–30 s : Donne un exemple de conseil joli qui échoue dans la vraie vie.\n31–42 s : « {title} est écrit pour la semaine que tu as vraiment. » Lien en bio.",
        "0–2 s : Accroche.\n3–18 s : Liste deux signes que la personne est le lecteur.\n19–32 s : « Si les deux sont vrais, arrête de collectionner les conseils et suis un plan court. »\n33–42 s : Nomme le livre.",
      ],
      motivational: [
        "0–2 s : Accroche POV.\n3–16 s : Montre le lecteur au moment difficile de la journée.\n17–30 s : « Tu peux vouloir plus que survivre. {promise}. »\n31–42 s : Invite vers le livre sans promettre de magie.",
        "0–2 s : « Ce n'est pas un discours. C'est un miroir. »\n3–22 s : Décris le lecteur en trois temps courts.\n23–36 s : « {title} te rejoint là. »\n37–42 s : Lien en bio.",
      ],
      playful: [
        "0–2 s : Texte POV léger.\n3–18 s : Joue le petit moment, puis laisse tomber la blague.\n19–32 s : « C'est le lecteur. {audience}. »\n33–42 s : « Le livre, c'est {title}. Lien en bio si tu le veux. »",
        "0–2 s : « Dis-moi que tu te reconnais. »\n3–20 s : Deux signes drôles et vrais.\n21–34 s : Deviens sincère : {blurb}\n35–42 s : Appel doux.",
      ],
    },
    captions: {
      warm: [
        "POV : une semaine normale pour {audience}.\n\n{blurb}\n\nSi tu t'es vu ici, {title} coûte {priceLabel}.\n{link}",
        "J'ai écrit ceci pour un lecteur précis, pas pour tout le monde.\n\n{audience}.\n\n{link}",
      ],
      bold: [
        "Si les conseils génériques te ratent, le problème vient peut-être du conseil.\n\n{title} est pour {audience}.\n{link}",
        "Arrête d'appeler un schéma difficile « la vie ».\n\n{promise}.\n{link}",
      ],
      motivational: [
        "Tu peux te reconnaître et quand même choisir une autre semaine.\n\n{title} — {priceLabel}.\n{link}",
        "Pour le lecteur fatigué qui essaie encore.\n\n{link}",
      ],
      playful: [
        "Si tu as ouvert l'appli et que tu l'as refermée, cette légende est pour toi.\n\n{title} coûte {priceLabel}.\n{link}",
        "Un lecteur très précis. Un livre court. Pas de long discours.\n\n{link}",
      ],
    },
  },
  lesson: {
    hooks: {
      warm: [
        "Une leçon de {title} : {lesson}.",
        "Si tu n'essaies qu'une chose cette semaine, essaie ça.",
        "J'aurais aimé qu'on me dise ça plus tôt, calmement.",
      ],
      bold: [
        "Fais ça avant d'acheter un autre conseil.",
        "La leçon est simple. La faire, c'est le travail.",
        "{lesson}. C'est toute la vidéo.",
      ],
      motivational: [
        "Cette habitude est assez petite pour commencer aujourd'hui.",
        "Tu n'as pas besoin d'une nouvelle personnalité. Tu as besoin de cette leçon.",
        "Enregistre. Puis fais-le une fois avant dimanche.",
      ],
      playful: [
        "Leçon gratuite. Le livre a le reste, mais prends déjà celle-ci.",
        "Je donne la partie utile d'abord. Oui, exprès.",
        "Petite leçon. Un peu agaçante. Bizarrement efficace.",
      ],
    },
    onScreen: {
      warm: ["Une leçon", "Essaie une fois", "Commence petit"],
      bold: ["Fais ça d'abord", "Simple, pas facile", "Toute la vidéo"],
      motivational: ["Commence aujourd'hui", "Une habitude", "Avant dimanche"],
      playful: ["Leçon gratuite", "Prends celle-ci", "Petit mais utile"],
    },
    scripts: {
      warm: [
        "0–2 s : Dis la leçon comme accroche.\n3–12 s : « C'est une idée de {title}. »\n13–30 s : Explique cette leçon avec des mots ordinaires : {lesson}. Donne un exemple qui colle à {audience}.\n31–42 s : « Le livre déroule le reste. Lien en bio si tu le veux. »",
        "0–2 s : « Essaie ça une fois. »\n3–18 s : Enseigne ceci : {lesson}.\n19–32 s : Dis ce qui bloque d'habitude, sans gronder.\n33–42 s : Invitation douce.",
      ],
      bold: [
        "0–2 s : Pas d'intro. Pose la leçon.\n3–16 s : {lesson}.\n17–30 s : Dis exactement quand le faire cette semaine.\n31–42 s : « Si tu veux les autres leçons, {title} coûte {priceLabel}. Lien en bio. »",
        "0–2 s : Accroche.\n3–20 s : Enseigne l'étape. Coupe chaque phrase en trop.\n21–34 s : « N'attends pas de te sentir prêt. »\n35–42 s : Lien en bio.",
      ],
      motivational: [
        "0–2 s : Accroche.\n3–14 s : « Tu peux commencer aujourd'hui. »\n15–30 s : Enseigne ceci et nomme les 10 premières minutes : {lesson}.\n31–42 s : Encourage un essai, puis parle du livre.",
        "0–2 s : « Enregistre ceci. »\n3–22 s : La leçon, plus une raison pour laquelle ça marche pour {audience}.\n23–36 s : « Petit ne veut pas dire faible. »\n37–42 s : Appel doux.",
      ],
      playful: [
        "0–2 s : Accroche légère.\n3–16 s : Enseigne ceci comme un ami, pas comme un séminaire : {lesson}.\n17–30 s : Une blague, puis le concret.\n31–42 s : « Le reste est dans {title}. Lien en bio. »",
        "0–2 s : « Extrait gratuit. »\n3–24 s : Une leçon, un exemple, un avertissement contre le trop-compliqué.\n25–40 s : Invitation douce.",
      ],
    },
    captions: {
      warm: [
        "Une leçon du livre :\n{lesson}.\n\n{title} a le reste. C'est {priceLabel}.\n{link}",
        "Essaie ceci une fois cette semaine.\n\n{lesson}.\n\nSi tu veux le guide court complet :\n{link}",
      ],
      bold: [
        "Fais ça avant de collectionner d'autres conseils.\n\n{lesson}.\n\n{title} — {priceLabel}.\n{link}",
        "Leçon simple. Semaine réelle.\n\n{link}",
      ],
      motivational: [
        "Assez petit pour commencer aujourd'hui :\n{lesson}.\n\nLe livre est ici si tu veux le reste :\n{link}",
        "Enregistre la leçon. Puis fais-la une fois.\n\n{title} coûte {priceLabel}.\n{link}",
      ],
      playful: [
        "Leçon gratuite, sans mur d'email.\n\n{lesson}.\n\nLe reste est dans {title} :\n{link}",
        "Petit pas. Prends-le.\n\n{link}",
      ],
    },
  },
  nobody: {
    hooks: {
      warm: [
        "Ce que personne ne dit à {audience}.",
        "Trois vérités calmes. Ensuite j'arrête de parler.",
        "Personne ne le dit à voix haute, alors je le dis.",
      ],
      bold: [
        "Ce que personne ne te dit, parce que la version douce se vend mieux.",
        "Si tu n'entends que les jolis conseils, écoute aussi ça.",
        "Trois choses. Sans décoration.",
      ],
      motivational: [
        "Personne ne te le dit, et c'est la partie qui aide.",
        "La vérité utile est souvent moins glamour.",
        "Trois choses que j'aurais aimé entendre plus tôt.",
      ],
      playful: [
        "Ce que personne ne te dit, épisode : la vraie vie.",
        "La brochure a sauté ces trois lignes.",
        "Impopulaire, mais ton futur toi hochera la tête.",
      ],
    },
    onScreen: {
      warm: ["Personne ne le dit", "3 vérités calmes", "Dis-le simplement"],
      bold: ["Sans décoration", "La version douce se vend", "Écoute aussi ça"],
      motivational: ["La vérité utile", "Moins glamour", "J'aurais aimé l'entendre"],
      playful: ["La brochure a sauté ça", "Édition vraie vie", "Ton futur toi hochera"],
    },
    scripts: {
      warm: [
        "0–2 s : À l'écran : « Ce que personne ne te dit. »\n3–12 s : Point 1 : {lesson}.\n13–22 s : Point 2 : {lessonAlt}.\n23–32 s : Point 3 : {lessonThird}.\n33–42 s : « J'ai rassemblé les étapes dans {title}. Lien en bio si tu les veux au même endroit. »",
        "0–2 s : Accroche.\n3–28 s : Présente les trois leçons comme des choses qu'on apprend tard.\n29–40 s : Fin douce, sans faire peur.",
      ],
      bold: [
        "0–2 s : Accroche nette.\n3–30 s : Trois points, sans histoire entre les deux : {lesson}. {lessonAlt}. {lessonThird}.\n31–42 s : « {title}, c'est la version courte à garder. Lien en bio. »",
        "0–2 s : « Le joli conseil a sauté ça. »\n3–32 s : Trois leçons franches.\n33–42 s : Prix si tu veux, lien en bio.",
      ],
      motivational: [
        "0–2 s : Accroche.\n3–30 s : Trois leçons, chacune finie par « tu peux t'entraîner à ça ».\n31–42 s : Présente le livre comme un compagnon, pas comme un sauvetage.",
        "0–2 s : « La vérité utile. »\n3–34 s : Enseigne les trois points assez lentement pour une capture d'écran.\n35–42 s : Appel doux.",
      ],
      playful: [
        "0–2 s : Accroche légère.\n3–30 s : Compte trois leçons sur tes doigts. Garde chacune courte.\n31–42 s : « Si tu veux les notes écrites, le livre c'est {title}. »",
        "0–2 s : « Brochure contre vraie vie. »\n3–32 s : Trois vérités, ton léger, fond sérieux.\n33–42 s : Lien en bio.",
      ],
    },
    captions: {
      warm: [
        "Ce que personne ne dit à {audience} :\n1. {lesson}\n2. {lessonAlt}\n3. {lessonThird}\n\n{title} coûte {priceLabel}.\n{link}",
        "Trois vérités calmes, écrites.\n\nLe livre est ici si tu veux le guide complet :\n{link}",
      ],
      bold: [
        "Sans décoration :\n{lesson}\n{lessonAlt}\n{lessonThird}\n\n{title} — {priceLabel}.\n{link}",
        "Si tu n'enregistres qu'un post cette semaine, prends le plus utile.\n\n{link}",
      ],
      motivational: [
        "La partie qui aide est souvent simple.\n\n{lesson}\n{lessonAlt}\n\n{link}",
        "Trois choses à pratiquer.\n\n{title} coûte {priceLabel}.\n{link}",
      ],
      playful: [
        "La brochure a sauté ça.\n\n{lesson}\n{lessonAlt}\n{lessonThird}\n\n{link}",
        "Impopulaire, pratique, court.\n\n{title} : {link}",
      ],
    },
  },
  practice: {
    hooks: {
      warm: [
        "Voici la deuxième étape, une fois que la première paraît possible.",
        "Une leçon pratique de {title} : {lessonAlt}.",
        "Tu n'as pas besoin d'un cadre parfait. Tu as besoin d'une soirée répétable.",
      ],
      bold: [
        "Le premier conseil ne suffit pas. Fais ça ensuite.",
        "{lessonAlt}. Mets cette leçon dans l'agenda.",
        "Arrête de collectionner. Pratique celui-ci.",
      ],
      motivational: [
        "Le progrès, c'est souvent un deuxième petit pas.",
        "Si la première leçon a tenu, voici la suite.",
        "Tu peux construire une semaine autour d'une action répétable.",
      ],
      playful: [
        "Partie deux, parce que la partie une était trop facile à approuver.",
        "La suite que personne n'a demandée, sauf ton agenda.",
        "Encore une leçon gratuite. Je suis suspicieusement généreux.",
      ],
    },
    onScreen: {
      warm: ["L'étape suivante", "Rends-le répétable", "Deuxième leçon"],
      bold: ["Fais ça ensuite", "Dans l'agenda", "Pratique, ne collectionne pas"],
      motivational: ["Deuxième petit pas", "La suite", "Construis la semaine"],
      playful: ["Partie deux", "Générosité suspecte", "Hocher la tête ne suffit pas"],
    },
    scripts: {
      warm: [
        "0–2 s : Accroche.\n3–12 s : Rappelle la première leçon en une phrase : {lesson}.\n13–30 s : Enseigne ceci avec un exemple : {lessonAlt}.\n31–42 s : « {title} met les étapes dans l'ordre. Lien en bio. »",
        "0–2 s : « Deuxième étape. »\n3–28 s : Déroule la pratique lentement.\n29–40 s : Invitation douce.",
      ],
      bold: [
        "0–2 s : Accroche.\n3–18 s : {lessonAlt}. Dis quand le faire.\n19–32 s : Nomme l'excuse utilisée pour sauter l'étape.\n33–42 s : Lien du livre en bio. Prix : {priceLabel}.",
        "0–2 s : « Ensuite. »\n3–30 s : Une pratique, une date cette semaine, pas de théorie en plus.\n31–42 s : Appel doux.",
      ],
      motivational: [
        "0–2 s : Accroche.\n3–16 s : Note qu'ils sont restés, sans en faire trop.\n17–32 s : Enseigne ceci : {lessonAlt}.\n33–42 s : « Garde le livre près de toi si tu veux la suite du chemin. »",
        "0–2 s : « La suite. »\n3–34 s : La leçon, plus une façon simple de la répéter.\n35–42 s : Lien en bio.",
      ],
      playful: [
        "0–2 s : Accroche légère.\n3–18 s : Annonce la partie deux, puis enseigne ceci : {lessonAlt}.\n19–32 s : Un exemple pratique.\n33–42 s : « Les notes sont dans {title}. Lien en bio. »",
        "0–2 s : Accroche.\n3–30 s : Leçon, blague, répète l'action.\n31–42 s : Invitation douce.",
      ],
    },
    captions: {
      warm: [
        "L'étape après la première leçon :\n{lessonAlt}.\n\n{title} coûte {priceLabel}.\n{link}",
        "Rends-le répétable.\n\n{blurb}\n\n{link}",
      ],
      bold: [
        "Fais ça ensuite :\n{lessonAlt}.\n\n{title} — {priceLabel}.\n{link}",
        "Collectionner des conseils n'est pas la même chose que d'en pratiquer un.\n\n{link}",
      ],
      motivational: [
        "Un deuxième petit pas compte encore.\n\n{lessonAlt}.\n\n{link}",
        "Construis la semaine autour d'une action.\n\n{title} coûte {priceLabel}.\n{link}",
      ],
      playful: [
        "Partie deux, promise par personne.\n\n{lessonAlt}.\n\n{link}",
        "Encore une leçon gratuite. La série complète est dans le livre.\n\n{link}",
      ],
    },
  },
  objection: {
    hooks: {
      warm: [
        "Si tu te dis « je sais déjà ça », reste pour la réponse honnête.",
        "L'objection silencieuse, c'est souvent le temps, l'argent, ou « ce n'est pas pour moi ».",
        "Tu peux poser la question difficile. Moi, je la poserais.",
      ],
      bold: [
        "« Je le ferai plus tard », c'est comme ça que le même mois revient.",
        "Si le prix est la question, voici la réponse simple.",
        "Fais un stitch si on t'a dit qu'un ebook court ne peut pas aider.",
      ],
      motivational: [
        "Le doute est normal. Le laisser sans réponse, c'est un choix.",
        "Tu n'as pas besoin de plus de motivation. Tu as besoin d'une réponse juste.",
        "Si tu attends de te sentir prêt, cette vidéo est la pause.",
      ],
      playful: [
        "Je réponds au commentaire que tu étais trop poli pour écrire.",
        "Oui, j'ai vu le visage « c'est juste du bon sens ».",
        "Prix, temps, et « peut-être plus tard ». On fait les trois vite.",
      ],
    },
    onScreen: {
      warm: ["La réponse honnête", "Temps, argent ou doute", "Pose la question"],
      bold: ["Plus tard coûte cher", "Réponse simple sur le prix", "Un livre court peut aider"],
      motivational: ["Le doute est normal", "Une réponse juste", "Prêt est un sentiment"],
      playful: ["Le commentaire non écrit", "Visage bon sens", "Trois objections, une vidéo"],
    },
    scripts: {
      warm: [
        "0–2 s : Accroche.\n3–14 s : Nomme l'objection : « Peut-être que je sais déjà ça. »\n15–28 s : Réponds avec douceur : savoir et faire, ce n'est pas pareil. Pointe cette leçon : {lesson}.\n29–38 s : « {title} coûte {priceLabel}. C'est un guide court, pas une nouvelle vie. »\n39–42 s : Lien en bio.",
        "0–2 s : « Si l'argent est l'inquiétude. »\n3–20 s : Dis le prix clairement : {priceLabel}. Compare-le à une dépense impulsive, sans humilier.\n21–34 s : Dis pour qui le livre n'est pas fait, pour garder la confiance.\n35–42 s : Appel doux.",
      ],
      bold: [
        "0–2 s : Prépare un stitch ou un duo. Si tu n'as pas de clip, dis l'objection face caméra.\n3–16 s : Répète l'objection en une ligne.\n17–30 s : Réponds avec {promise} et le prix {priceLabel}.\n31–42 s : « Si ce n'est pas pour toi, continue. Si c'est pour toi, lien en bio. »",
        "0–2 s : Accroche.\n3–22 s : Traite « plus tard » et « trop cher » en deux temps.\n23–36 s : « Un livre court que tu utilises bat un long plan que tu repousses. »\n37–42 s : Lien en bio.",
      ],
      motivational: [
        "0–2 s : Accroche.\n3–16 s : « Le doute veut dire que tu prends ça au sérieux. »\n17–30 s : Réponds à l'objection « je ne suis pas prêt ». Offre une leçon gratuite : {lesson}.\n31–42 s : Invite vers le livre si la personne veut le chemin complet.",
        "0–2 s : « Une réponse juste. »\n3–28 s : Temps, prix, et adéquation. Deux phrases par réponse.\n29–42 s : Fin douce.",
      ],
      playful: [
        "0–2 s : Accroche.\n3–14 s : Lis un commentaire imaginaire : « Ce n'est pas juste du bon sens ? »\n15–28 s : « Le bon sens est courant. Le faire un mardi, non. » Puis {lessonAlt}.\n29–40 s : Prix et lien, ton léger.",
        "0–2 s : « Trois objections. »\n3–32 s : Temps, argent, adéquation. Réponses courtes.\n33–42 s : « Encore curieux ? {title} est dans ma bio. »",
      ],
    },
    captions: {
      warm: [
        "Si tu te demandes si c'est pour toi, c'est une question juste.\n\n{title} coûte {priceLabel}. C'est pour {audience}.\n{link}",
        "Savoir et faire, ce n'est pas pareil.\n\n{lesson}.\n\n{link}",
      ],
      bold: [
        "Réponse simple : le livre coûte {priceLabel}.\n\nSi « plus tard » est le plan, le mois va se répéter.\n{link}",
        "Pas pour tout le monde. Pour {audience}.\n\n{link}",
      ],
      motivational: [
        "Le doute est normal. Tu peux quand même faire un pas.\n\n{title} — {priceLabel}.\n{link}",
        "Essaie d'abord une leçon :\n{lesson}.\n\nLe guide complet :\n{link}",
      ],
      playful: [
        "Je réponds au commentaire que tu n'as pas écrit.\n\n{title} coûte {priceLabel}.\n{link}",
        "Le bon sens est courant. Le mardi, c'est la partie difficile.\n\n{link}",
      ],
    },
  },
  invite: {
    hooks: {
      warm: [
        "Si cette semaine de vidéos ressemblait à ta semaine, le livre est prêt.",
        "Pas de compte à rebours. Juste un endroit clair pour prendre {title}.",
        "Je laisse le lien ici, et je te laisse tranquille.",
      ],
      bold: [
        "Si tu as regardé et que tu veux encore les étapes, les voici.",
        "Les conseils gratuits s'arrêtent ici. Le plan ordonné est dans le livre.",
        "{title} coûte {priceLabel}. C'est l'offre.",
      ],
      motivational: [
        "Tu as déjà fait le plus dur : tu as fait attention.",
        "Si tu veux un compagnon pour les sept prochains jours, c'est celui-ci.",
        "Commence par le livre, ou commence par une leçon. Dans les deux cas, commence.",
      ],
      playful: [
        "Dernière vidéo de la semaine. Je ne vais pas chanter.",
        "Le lien est ici. Ma dignité aussi est intacte.",
        "Si tu as enregistré les leçons, le livre en est la version rangée.",
      ],
    },
    onScreen: {
      warm: ["Le livre est prêt", "Lien en bio", "Pas de compte à rebours"],
      bold: ["Voici l'offre", "Le plan ordonné", "{priceLabel}"],
      motivational: ["Tu as fait attention", "Les 7 prochains jours", "Commence quelque part"],
      playful: ["Dernière de la semaine", "Le lien, puis la paix", "La version rangée"],
    },
    scripts: {
      warm: [
        "0–2 s : Accroche.\n3–14 s : Rappelle pour qui est le livre : {audience}.\n15–28 s : Rappelle la promesse : {promise}. Dis le prix une fois : {priceLabel}.\n29–40 s : « Le lien est dans ma bio et dans la légende. Si ce n'est pas pour toi, c'est très bien. »\nFin : Montre la couverture une seconde.",
        "0–2 s : « Une fin douce. »\n3–22 s : Remercie pour la semaine. Répète une leçon : {lesson}.\n23–36 s : Invite à prendre {title}.\n37–42 s : Montre la bio.",
      ],
      bold: [
        "0–2 s : Accroche.\n3–16 s : « Tu as les leçons gratuites. Le livre les met dans l'ordre. »\n17–30 s : Titre, lecteur, prix. Pas d'adjectifs en trop.\n31–42 s : « Lien en bio. Si tu achètes, commence par la leçon une le jour même. »",
        "0–2 s : Affiche le prix à l'écran.\n3–24 s : Pour qui c'est, pour qui ce n'est pas.\n25–38 s : Lien d'achat et bio.\n39–42 s : Arrête de parler.",
      ],
      motivational: [
        "0–2 s : Accroche.\n3–16 s : « L'attention est un début. La pratique est le reste. »\n17–30 s : Invite à utiliser {title} la semaine suivante.\n31–42 s : Prix, lien, et une phrase d'encouragement qui reste honnête.",
        "0–2 s : « Commence quelque part. »\n3–20 s : Deux chemins : essaie {lesson} aujourd'hui, ou prends le livre.\n21–36 s : Lien en bio.\n37–42 s : Termine sur la promesse.",
      ],
      playful: [
        "0–2 s : Accroche légère.\n3–16 s : Résume la semaine en trois temps rapides.\n17–30 s : « La version rangée, c'est {title}, {priceLabel}. »\n31–42 s : Lien en bio. Un signe de la main. Fin.",
        "0–2 s : « Pas de chanson. »\n3–24 s : Une blague, puis une invitation claire.\n25–38 s : La légende a le lien.\n39–42 s : Sortie.",
      ],
    },
    captions: {
      warm: [
        "Si cette semaine t'a parlé, {title} est prêt.\n\n{promise}.\n\n{priceLabel}. Lien :\n{link}",
        "Pas de compte à rebours. Juste le livre, si tu le veux.\n\n{title} pour {audience}.\n{link}",
      ],
      bold: [
        "{title} coûte {priceLabel}.\n\nLes conseils gratuits étaient l'extrait. Le plan ordonné, c'est le livre.\n{link}",
        "Si tu veux les étapes, les voici.\n\n{link}",
      ],
      motivational: [
        "Tu as fait attention. Ça compte.\n\n{title} peut t'accompagner les sept prochains jours.\n{priceLabel}.\n{link}",
        "Commence par une leçon, ou commence par le livre.\n\n{link}",
      ],
      playful: [
        "Dernier post de la semaine. Le lien, puis la paix.\n\n{title} — {priceLabel}.\n{link}",
        "La version rangée des leçons est dans le livre.\n\n{link}",
      ],
    },
  },
};
