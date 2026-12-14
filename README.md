# Réduction de l'impact écologique du service numérique d'une plateforme de stockage de fichiers.
## Choix du sujet

Face à l'explosion du volume de données personnelles et professionnelles, le recours au stockage cloud (Google Drive, Mega, etc.) est devenu incontournable lorsque les supports physiques saturent. Nous avons choisi d'étudier ces plateformes de stockage de fichiers en raison de leur omniprésence : éducation (partage de cours, notes), santé (gestion et échange de dossiers médicaux) ou administrations publiques (centralisation de données sensibles selon les droits d'accès). Toutefois, cette demande croissante exige une mise à niveau constante des infrastructures, entraînant une hausse de leur empreinte écologique. L'objectif de notre travail est donc de proposer une plateforme dont l'impact environnemental est moindre.

## Utilité sociale

La capacité à stocker, à préserver, à classifier et à sécuriser des informations ainsi que des documents est de façon indiscutable utile à la société. Historiquement, les documents qui ont réussi à nous parvenir malgré les années sont une preuve de la nécessité d'archiver des textes et ouvrages.
Malgré cela, suite à l'arrivée d'Internet, le stockage d'information est paradoxalement plus difficile à garantir, en partie dûe à sa nature temporaire, à sa difficulté d'accès, ainsi qu'à la nature de son stockage : c'est la Dégradation des données.
Les disques durs, disquettes et bandes magnétiques se dégradent au fur et à mesure de leur utilisation, ainsi que suite à une exposition à des températures élevées. Cela provoque une dégradation ainsi qu'une corruption des données sur le long termes. Les CD/DVD peuvent également se dégrader suite à de mauvaises conditions de stockage telles que de l'humidité.

Cela cause encourage à également propager les données pour empêcher leur dégradation, notamment par le biais d'Internet : plus une donnée vraie est accessible, plus elle a de chances de perdurer dans le temps.
Cependant, cette solution a également des points faibles : attaques, empoisonnement des données, fake news, et l'arrivée de l'IA qui peuvent également répandre de fausses informations. [(source: IBM)](https://www.ibm.com/fr-fr/think/topics/data-poisoning)

Certaines mesures sont entreprises pour permettre l'archivage d'Internet (Internet Archive, concept de Lost Media, communautés d'historiens) et simplifier la préservation de documents et sites webs, mais ils se heurtent également à des problèmes.
[(source: Learn & Work EcoSystem Library)](https://learnworkecosystemlibrary.com/topics/digital-decay-internet-poisoning-and-digital-archiving/)

## Effets de la numérisation

La numérisation de documents et les solutions de type Drive sur le Cloud n'ont pas vraiment remplacé une solution existante avant Internet, dans le sens où la création de documents de façon numérique n'a pas eu besoin de services de ce type pour exister. Il n'est pas non plus possible de quantifier l'utilisation de ce type de services directement pour en tirer des conclusions (est-ce que les utilisateurs les utilisent de façon très efficace pour stocker et partager des fichiers d'importance capitale ou bient stockent-ils des fichiers non-utilisés ou redondants?). Nous pouvons simplement quantifier l'impact écologique actuel des solutions informatiques proposant ce services, que nous savons être conséquentes.

Nous pouvons toutefois instaurer des mesures afin de s'assurer que les utilisateurs en font bon usage : Limiter les documents inactifs, Optimiser la taille, Promouvoir l'efficacité (taille / information)

## Scénarios d'usage et impacts

Pour ces scénarios d'utilisation, nous prendrons pour hypothèses que l'utilisateur utilise très souvent la plateforme et y dépose des fichiers et dossiers plutôt volumineux pour certains. Nous avons donc deux cas de consultation : 
1. La consultation d'un fichier.
2. La Navigation dans l'aborescence d'un fichier.

### Scénario : "Utilisation de la rubrique 'Fichiers récents'""
1. L'utilisateur accède à la page d'accueil, sur la rubrique "fichiers récents" et ouvre un fichier.
2. L'utilisateur ferme le fichier et retourne à l'écran d'accueil / le dossier du fichier (selon les sites).

### Scénario : "Navigation dans l'aborescence de fichiers"
1. L'utilisateur accède à la page d'accueil et ouvre sur un dossier.
2. L'utilisateur accède au dossier et ouvre un sous-dossier.
3. L'utilisateur ouvre un des fichiers du sous-dossier.
4. L'utilisateur revient au dossier initialement ouvert.

## Impact de l'exécution des scénarios auprès de différents services concurrents

L'EcoIndex d'une page (de A à G) est calculé (sources : [EcoIndex](https://www.ecoindex.fr/comment-ca-marche/), [Octo](https://blog.octo.com/sous-le-capot-de-la-mesure-ecoindex), [GreenIT](https://github.com/cnumr/GreenIT-Analysis/blob/acc0334c712ba68939466c42af1514b5f448e19f/script/ecoIndex.js#L19-L44)) en fonction du positionnement de cette page parmi les pages mondiales concernant :

- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.

Analysons l'impact écologique de l'exécution de ces scénarios chez des applications concurrentes : **MEGA**, **Google Drive**, et **Dropbox**.

| Service | Score (sur 100) | Classe | Détail des mesures
| --- | --: | --: | --:
| Dropbox | ? | F 🟪 | [(source)](https://github.com/UTT-GL03/EcoDrive/tree/main/benchmark/Dropbox/scenarios)
| MEGA| ? | F 🟪 | [(source)](https://github.com/UTT-GL03/EcoDrive/tree/main/benchmark/MEGA/scenarios)
| Google Drive | ? | G ⬛ | [(source)](https://github.com/UTT-GL03/EcoDrive/tree/main/benchmark/Google%20Drive/scenarios)

Les résultats de l'exécution de ces scénarios sur les solutions concurrentes sélectionnées révelent que les scores obtenus tirent vers le bas et sont très mauvais : en cause, un nombre de requêtes HTTP élevées, un nombre d'éléments dans le DOM très élevé, et des pages lourdes en général.

## Modèle économique
Le modèle économique d'un service de ce type peut encourager la pollution et les abus, ou bien aider le modèle à concevoir une utilisation écologique et respectueuse de l'environnement.

Parmi les services concurrents étudiés, tous proposent un espace de stockage aux utilisateurs bénéficiant du forfait gratuit, mais proposent également des abonnements mensuels ou annuels qui offrent de nombreux avantages : Espace de stockage accru, gestion d'équipes, sécurité & encryption, et, plus récemment, des services tels que MEGA et Google One proposent un écosystème de services liés (VPN, Gestionnaire de mots de passes, etc.), ayant pour objectif de fidéliser l'utilisateur en l'incitant à les utiliser, et donc de ne pas payer pour uns seul service (le stockage en ligne), mais pour un florilège de services plus ou moins utiles, à prix réduit.

Après étude des prix des abonnements proposés, comparés au prix à l'employeur du salaire médian (source: URSSAF, 2025), voici le nombre d'abonnements requis : 


| Prix de l'abonnement | Quantité requise 
| --- | --: | 
| 2€ | 1754 
| 5€ | 702
| 8€ | 439

Le financement par le biais d'abonnement est assez fructueux comparé à des méthodes de financements plus énergivores et moins rentables telles que la publicité, et des méthodes plus instables telles que les appels au dons.

Puisque les services analysés proposent des modèles économiques de type freemium, c'est également celui que nous avons choisi d'adopter, en investissant dans l'achat d'architectures réseaux et de stockage à perte initialement, mais en espérant savoir fidéliser des utilisateurs et batîr une communaté récurrente qui pourra financer le service sur le long terme.

## Maquettage de l'interface et échantillon de données
Déterminer des maquettes, et objets métier à partir de services similaires et très simple, car le principe est très reconnu, et repose sur les arborescences de fichier, qui est également simple à mettre en place.

![Maquette des types de page](./docs/maquette.png)
__Fig.1__: Maquette de l'interface du prototype.

Les ressources Web possédant une représentation sur notre application sont des types suivants:

Les dossiers, avec une HTTP-URI du type `/folder/Folder_3`
Les fichiers avec une HTTP-URI du type `/file/Folder_3/Richmond_Tomiatech`

La racine est représentée par un `/`, comme sur Linux (home).

Pour des raisons de respect des droits d'auteurs, nous utilisons des données générées (avec [`dummy-json`](https://dummyjson.com)).
Bien que fictives, ces données correspondent à la structure des services concurrents : les articles comportent un titre possiblement long, un auteur et une rubrique (voir [modèle de données](https://github.com/UTT-GL03/EcoDrive/blob/main/sampledata3_files.hbs)).

## Implémentation du scénario prioritaire

### Étape de prototypage : Données chargées de manière statique

Pour cette première version du prototype (`v1.0.0`) :

- l'échantillon de données est encore chargé dans le code de manière statique,
- les fonctionnalités implémentées ne sont que celles nécessaires pour suivre le scénario prioritaire ("Consulter le drive").

Ce scénario nécessite de pouvoir naviguer entre deux types de page : la racine de l'utilisateur, les sous-dossiers et d'accéder à un fichier.

## Limitation du nombre d'éléments affichés

Les dossiers contenant beaucoup de fichiers surchargent le serveur, en le forçant à effectuer des requêtes couteuses. Ce qui empire la situation, est que rentabiliser cette requête dépend d'à quel point l'utilisateur retourne dans le dossier chargé, afin de mettre à profit le cache construit suite à la requête et à l'affichage de la page web.

La pagination est ainsi une bonne alternative et solution à ce problème, qui permet à l'utilisateur de trouver le fichier qu'il recherche en limitant au maximum les coûts de requête, mais également à l'encourager à filtrer ses dossiers et à les trier. 

![More](./docs/pagination.png)
__Fig.4__: Chargement progressif (à la demande) des éléments du Drive (copie d'écran).

|                 | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)       | screen (Wh) | total (Wh)   |
| --------------- | ---------- | ---------- | --------- | ------------------ | ----------- | ------------ | 
| Navigateur      | 0,00096    | 0,000047   |   0,0     | 0,0020             |    0,067    | 0,070        |
| Serveur Web     | 0,0000056  | 0,0000031  | 0,0       | 0,0020             | 0,0         | 0,0020       |
| Base de données | 0,00012    | 0,000052   | 0,0       | 0,000012           | 0,0         | 0,0013       |



Les ressources web de notre application seront : 
* Le dossier racine de l'utilisateur avec une HTTP-URI : `/` (Repreésentations différentes selon si des messages exceptionnels sont affichés).
* La visualisation d'un dossier  `/{idDossier}` (Représentation unique).
Nous allons utiliser la librairie dummy-json ainsi que npm afin de générer des données factices en grand nombre, et libres de droit.
