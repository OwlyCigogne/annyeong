# Annyeong

Une application pour apprendre le coréen en français, depuis zéro. Elle marche dans le navigateur, sans compte, et garde la progression sur l'appareil.

- **Apprendre** : 10 leçons de hangeul (l'alphabet coréen), puis 17 leçons pour parler. Chaque point est expliqué avant d'être demandé.
- **Réviser** : les mots et les phrases reviennent de plus en plus tard quand ils sont sus (1, 3, 7, 14, 30 puis 90 jours), avec des questions de plus en plus difficiles. Ce qui est raté va dans « Mes difficultés ».
- **Ta pagode** : chaque lettre, mot ou phrase dont on se souvient un autre jour ajoute un étage à la pagode de l’accueil.
- **Jouer** : servir les clients d’un pojangmacha à l’oreille (8 niveaux : quantités, changements d’avis, devinettes, monnaie à rendre, jusqu’à trois clients pressés) et reconnaître des sons en une minute.
- **Tout le reste** : tableau du hangeul avec le tracé, dialogues, liste des mots, réglages.

Les leçons suivent les thèmes habituels du niveau débutant (TOPIK I). Ce n'est pas une liste officielle.

## Fabriquer la page

Les textes, les dessins et le code sont dans `src/`. Après un changement :

    bash outils/construire.sh

`index.html` et le dossier `sons/` suffisent pour faire marcher l'application.

## Les sons

Le nom d'un fichier de `sons/` est une empreinte du texte et de la voix (fonction `fichier` dans `src/ecran.js`). La fonction `tousLesSons()` donne la liste complète.

- La plupart sont des **voix artificielles**, fabriquées avec [Supertonic 2](https://huggingface.co/Supertone/supertonic-2) de Supertone (code sous licence MIT, modèle sous licence OpenRAIL-M).
- 20 mots sont dits par de **vraies personnes** : des enregistrements [Lingua Libre](https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-kor) publiés sur Wikimedia Commons en CC0 (domaine public), raccourcis et mis au même volume. Par 호로조 : 개, 거기, 고기, 고양이, 공항, 구, 금요일, 꽃, 나무, 너, 넷, 눈, 빵, 살. Par CHK2605 : 가방, 가족, 감사합니다, 기차, 병, 비.

Au pojangmacha, une commande est un assemblage de morceaux enregistrés en entier (« 김밥 두 줄하고 », « 물 한 병 주세요. »), collés seulement là où on fait une pause en parlant.

Si un fichier manque, l'application essaie la voix coréenne de l'appareil. S'il n'y en a pas, elle le dit.

## Polices

Lilita One, Jua, Noto Sans KR et Rubik, chargées depuis Google Fonts (licence SIL Open Font).

L’image de partage `partage.png` (1200 × 630) se refait en ouvrant `outils/partage.html` avec le serveur d’essai et en photographiant la page à cette taille.
