import { vocab, type PartOfSpeech } from "./vocab";

export type SentenceCard = {
  id: string;
  jp: string;
  reading: string;
  en: string;
  // Optional: a vocab word the sentence is built around. Word-style decks set
  // this; pure sentence decks (like the Shun course) leave it undefined.
  vocab?: {
    kanji: string;
    reading: string;
    romaji: string;
    meaning: string;
    partOfSpeech: PartOfSpeech;
  };
};

export type Deck = {
  id: string;
  title: string;
  subtitle: string;
  cards: SentenceCard[];
};

const commonWordsCards: SentenceCard[] = vocab.map((v) => ({
  id: v.id,
  jp: v.example.jp,
  reading: v.example.reading,
  en: v.example.en,
  vocab: {
    kanji: v.kanji,
    reading: v.reading,
    romaji: v.romaji,
    meaning: v.meaning,
    partOfSpeech: v.partOfSpeech,
  },
}));

const shunV1Cards: SentenceCard[] = [
  {
    id: "1a",
    jp: "東京から大阪まで新幹線で何時間かかりますか。",
    reading: "とうきょうからおおさかまでしんかんせんでなんじかんかかりますか。",
    en: "How many hours does it take by Shinkansen from Tokyo to Osaka?",
  },
  {
    id: "1b",
    jp: "私の家から友達の家まで歩いて、20分かかります。",
    reading: "わたしのいえからともだちのいえまであるいて、20ぷんかかります。",
    en: "It takes 20 minutes to walk from my house to my friend's house.",
  },
  {
    id: "2a",
    jp: "私は長い時間運転するのが好きじゃないです。",
    reading: "わたしはながいじかんうんてんするのがすきじゃないです。",
    en: "I don't like driving for long periods of time.",
  },
  {
    id: "2b",
    jp: "私の弟は運転するのが下手なので、弟の車に乗りたくないです。",
    reading:
      "わたしのおとうとはうんてんするのがへたなので、おとうとのくるまにのりたくないです。",
    en: "My younger brother is bad at driving, so I don't want to ride in his car.",
  },
  {
    id: "3a",
    jp: "昨日、午後6時に家に帰って、手を洗って、日本語を勉強しました。",
    reading:
      "きのう、ごご6じにいえにかえって、てをあらって、にほんごをべんきょうしました。",
    en: "Yesterday I came home at 6 PM, washed my hands, and studied Japanese.",
  },
  {
    id: "3b",
    jp: "今日は車を洗いに行きました。",
    reading: "きょうはくるまをあらいにいきました。",
    en: "Today I went to wash the car.",
  },
  {
    id: "4a",
    jp: "昨日は風が強かったです。",
    reading: "きのうはかぜがつよかったです。",
    en: "The wind was strong yesterday.",
  },
  {
    id: "4b",
    jp: "私のゲームのキャラクターは今、まだ強くないです。",
    reading: "わたしのゲームのキャラクターはいま、まだつよくないです。",
    en: "My game character isn't strong yet.",
  },
  {
    id: "5a",
    jp: "昨日のチームは弱くなかったです。",
    reading: "きのうのチームはよわくなかったです。",
    en: "Yesterday's team wasn't weak.",
  },
  {
    id: "5b",
    jp: "雨が少し弱くなりました。",
    reading: "あめがすこしよわくなりました。",
    en: "The rain let up a little.",
  },
  {
    id: "6a",
    jp: "昨日24杯ビールを飲みました。",
    reading: "きのう24はいビールをのみました。",
    en: "Yesterday I drank 24 glasses of beer.",
  },
  {
    id: "6b",
    jp: "毎朝、朝ごはんの後、3杯コーヒーを飲みます。",
    reading: "まいあさ、あさごはんのあと、3はいコーヒーをのみます。",
    en: "Every morning after breakfast, I drink 3 cups of coffee.",
  },
  {
    id: "7a",
    jp: "外から、花のいい香りが来ます。",
    reading: "そとから、はなのいいかおりがきます。",
    en: "A nice flower scent is coming in from outside.",
  },
  {
    id: "7b",
    jp: "このコーヒーの香りが大好きです。",
    reading: "このコーヒーのかおりがだいすきです。",
    en: "I love the aroma of this coffee.",
  },
  {
    id: "8a",
    jp: "毎朝、コーヒーを飲んで、公園に運動をしに行きます。",
    reading: "まいあさ、コーヒーをのんで、こうえんにうんどうをしにいきます。",
    en: "Every morning I drink coffee and go to the park to exercise.",
  },
  {
    id: "8b",
    jp: "家で運動するのが好きですか。",
    reading: "いえでうんどうするのがすきですか。",
    en: "Do you like exercising at home?",
  },
  {
    id: "9a",
    jp: "じゃあ、今から日本語のクラスを始めましょう。",
    reading: "じゃあ、いまからにほんごのクラスをはじめましょう。",
    en: "Alright, let's start the Japanese class now.",
  },
  {
    id: "9b",
    jp: "会議を始める前に、昼ごはんを食べてください。",
    reading: "かいぎをはじめるまえに、ひるごはんをたべてください。",
    en: "Please eat lunch before we start the meeting.",
  },
  {
    id: "10a",
    jp: "お皿を洗うのは面倒くさいです。",
    reading: "おさらをあらうのはめんどうくさいです。",
    en: "Washing the dishes is a pain.",
  },
  {
    id: "10b",
    jp: "面倒くさいことはしたくないです。",
    reading: "めんどうくさいことはしたくないです。",
    en: "I don't want to do troublesome things.",
  },
  {
    id: "11a",
    jp: "鶏肉と豚肉とどっちの方がよく食べますか。",
    reading: "とりにくとぶたにくとどっちのほうがよくたべますか。",
    en: "Which do you eat more often, chicken or pork?",
  },
  {
    id: "11b",
    jp: "妻はスーパーに鶏肉を買いに行きました。",
    reading: "つまはスーパーにとりにくをかいにいきました。",
    en: "My wife went to the supermarket to buy chicken.",
  },
  {
    id: "12a",
    jp: "今度、また私の家に来てください。",
    reading: "こんど、またわたしのいえにきてください。",
    en: "Please come to my house again next time.",
  },
  {
    id: "12b",
    jp: "今度、北海道に友達に会いに行きたいです。",
    reading: "こんど、ほっかいどうにともだちにあいにいきたいです。",
    en: "Next time I want to go to Hokkaido to meet a friend.",
  },
  {
    id: "13a",
    jp: "仕事の後、ギターを弾いて、ネットフリックスを見ました。",
    reading: "しごとのあと、ギターをひいて、ネットフリックスをみました。",
    en: "After work I played guitar and watched Netflix.",
  },
  {
    id: "13b",
    jp: "私の友達はかっこよくて、ギターを弾くのが上手です。",
    reading: "わたしのともだちはかっこよくて、ギターをひくのがじょうずです。",
    en: "My friend is cool and great at playing guitar.",
  },
  {
    id: "14a",
    jp: "私は今週末、家でのんびりするつもりです。",
    reading: "わたしはこんしゅうまつ、いえでのんびりするつもりです。",
    en: "This weekend I plan to relax at home.",
  },
  {
    id: "14b",
    jp: "1日中のんびりしたくないです。",
    reading: "1にちじゅうのんびりしたくないです。",
    en: "I don't want to relax all day long.",
  },
  {
    id: "15a",
    jp: "毎週、日曜日に姉と公園に散歩しに行きます。",
    reading: "まいしゅう、にちようびにあねとこうえんにさんぽしにいきます。",
    en: "Every Sunday I go for a walk in the park with my older sister.",
  },
  {
    id: "15b",
    jp: "毎日、散歩することは大切です。",
    reading: "まいにち、さんぽすることはたいせつです。",
    en: "Going for a walk every day is important.",
  },
  {
    id: "16a",
    jp: "今週末、いつもと違うことをするつもりです。",
    reading: "こんしゅうまつ、いつもとちがうことをするつもりです。",
    en: "This weekend I plan to do something different than usual.",
  },
  {
    id: "16b",
    jp: "この電話番号は違いました。",
    reading: "このでんわばんごうはちがいました。",
    en: "This phone number was wrong.",
  },
  {
    id: "17a",
    jp: "私は子供の時、ルーティンを変えたかったです。",
    reading: "わたしはこどものとき、ルーティンをかえたかったです。",
    en: "When I was a child, I wanted to change my routine.",
  },
  {
    id: "17b",
    jp: "先週末は忙しかったので、予定を変えなければいけませんでした。",
    reading:
      "せんしゅうまつはいそがしかったので、よていをかえなければいけませんでした。",
    en: "Last weekend was busy, so I had to change my plans.",
  },
  {
    id: "18a",
    jp: "学生の時、私はもっと自由になりたかったです。",
    reading: "がくせいのとき、わたしはもっとじゆうになりたかったです。",
    en: "When I was a student, I wanted to be more free.",
  },
  {
    id: "18b",
    jp: "今はオンラインで仕事をしているので、自由な時間がたくさんあります。",
    reading:
      "いまはオンラインでしごとをしているので、じゆうなじかんがたくさんあります。",
    en: "I work online now, so I have a lot of free time.",
  },
];

export const decks: Deck[] = [
  {
    id: "common-words",
    title: "Common Japanese Words",
    subtitle: "100 high-frequency JLPT N5/N4 vocabulary in context",
    cards: commonWordsCards,
  },
  {
    id: "shun-v1",
    title: "Shun Course, Volume 1",
    subtitle: "ルーティン · Routine — N5 grammar with example sentences",
    cards: shunV1Cards,
  },
];

export function getDeck(id: string): Deck | undefined {
  return decks.find((d) => d.id === id);
}
