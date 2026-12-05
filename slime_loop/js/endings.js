// All artwork, story and characters are original to this game.
export const ENDINGS = [
 {id:'escape',letter:'に',word:'にげる',title:'追いかけてきたのは、友情。',effect:'run',line:'あなたは にげだした！',text:'全力で逃げた。スライムも全力で追ってきた。\n三つの山を越えたところで気づいた。\nこいつ、ずっと仲間になりたそうな顔をしている。',last:'たたかう前に、友だちになった。',hint:'戦わない勇気も、立派な選択。'},
 {id:'throw',letter:'な',word:'なげる',title:'魔王、画面の外で敗北。',effect:'throw',line:'あなたは スライムを なげた！',text:'投げたスライムは、ものすごい放物線を描いた。\nしばらくして、遠くから「ぐわあああ！」。\n魔王を倒したらしい。まだ最初の戦闘なのに。',last:'冒険の予定が、全部なくなった。',hint:'手に持ったものを、遠くへ。'},
 {id:'gift',letter:'あ',word:'あげる',title:'本日の戦闘、おやつ休憩。',effect:'gift',line:'あなたは おべんとうを あげた！',text:'スライムにお弁当をあげたら、半分返してくれた。\nお礼にお茶まで出てきた。どこにしまっていた？\nとりあえず、戦闘は午後からにしよう。',last:'午後になっても、誰も立たなかった。',hint:'ひとり占めするより、おすそ分け。'},
 {id:'lower',letter:'さ',word:'さげる',title:'難易度、下げすぎました。',effect:'lower',line:'あなたは なんいどを さげた！',text:'難易度を下げた。もう少し下げた。もう一段。\nスライムは、ついに水たまりになった。\n攻撃力ゼロ。経験値ゼロ。床だけが少し滑る。',last:'最大の敵は、足元になった。',hint:'高すぎるハードルは、どうする？'},
 {id:'burn',letter:'こ',word:'こげる',title:'勇者の焼き加減、ふつう。',effect:'burn',line:'あなたは こんがり こげた！',text:'なぜか勇者だけが、きれいなきつね色になった。\nスライムは攻撃していない。火も使っていない。\nいい匂いにつられて、村人が集まってきた。',last:'本日のおすすめには、ならなかった。',hint:'トーストを焼きすぎると……。'},
 {id:'bald',letter:'は',word:'はげる',title:'光属性、思わぬところで覚醒。',effect:'shine',line:'あなたの あたまが かがやいた！',text:'強い光が戦場を包んだ。魔法ではない。\n勇者の頭が、太陽をいい角度で反射している。\nスライムはまぶしくて、戦うどころではなかった。',last:'かぶとは、日焼け対策に必要です。',hint:'頭の装備を外したら、意外な輝きが。'},
 {id:'tell',letter:'つ',word:'つげる',title:'スライムへの、重大発表。',effect:'heart',line:'あなたは きもちを つげた！',text:'「ずっと、君のぷるぷるが気になっていました」\nスライムは真っ赤になった。青色だったのに。\n次の瞬間、戦闘曲が結婚行進曲になった。',last:'村長は、祝辞を考え始めた。',hint:'大事な気持ちは、心にしまわずに。'},
 {id:'forest',letter:'し',word:'しげる',title:'戦場、森林保護区になる。',effect:'forest',line:'くさきが いっせいに しげった！',text:'草が伸びた。木も伸びた。きのこまで生えた。\n勇者もスライムも、緑に埋もれて見えなくなった。\n戦闘を再開するには、まず草刈りが必要だ。',last:'冒険の前に、軍手を買いに行こう。',hint:'手入れを忘れた庭は、どうなる？'},
 {id:'finish',letter:'と',word:'とげる',title:'すべてを成し遂げた顔。',effect:'crown',line:'あなたは いぎょうを とげた！',text:'勇者は、とてつもなく達成感のある顔をした。\nなにを成し遂げたのかは、誰も知らない。\nスライムまで拍手しているので、たぶんすごい。',last:'とりあえず、表彰式が始まった。',hint:'目標に向かって進み、ついに成し……。'},
 {id:'bend',letter:'ま',word:'まげる',title:'曲がったのは、世界のほう。',effect:'bend',line:'あなたは せかいを まげた！',text:'剣を曲げるつもりが、地平線が曲がった。\n山はおじぎをし、雲はくるんと丸まった。\nスライムだけは、いつもどおり柔らかかった。',last:'まっすぐ帰れる自信がない。',hint:'まっすぐな棒を、ぐにゃりと。'},
 {id:'undress',letter:'ぬ',word:'ぬげる',title:'軽装備という名の、正装。',effect:'armor',line:'あなたの よろいが ぬげた！',text:'鎧がすぽんと外れ、身軽な旅人になった。\nスライムは急に親しみを感じたようだ。\n重たい装備がなくても、お話はできるらしい。',last:'装備を置いて、散歩に出かけた。',hint:'お風呂に入る前、服はどうなる？'},
 {id:'break',letter:'も',word:'もげる',title:'伝説の剣、持ち手だけ。',effect:'break',line:'つるぎの もちてが もげた！',text:'勇者が剣を構えた瞬間、持ち手だけが取れた。\n伝説の剣は、思っていたより接着剤に頼っていた。\nスライムは、そっと修理屋の地図を差し出した。',last:'勇者一行の次の目的地が決まった。',hint:'つながっていた部分が、ぽろっと取れた。'},
 {id:'eclipse',letter:'か',word:'かげる',title:'ラスボスより先に、日没。',effect:'night',line:'そらが きゅうに かげった！',text:'あたりが暗くなった。ついに魔王が来たのか。\n違った。大きな雲が通っただけだった。\n緊張した反動で、勇者もスライムも眠くなった。',last:'本日の冒険は、ここまで。',hint:'太陽が雲に隠れると、空は……。'},
 {id:'shave',letter:'そ',word:'そげる',title:'戦意が、そげました。',effect:'soft',line:'スライムの せんいが そげた！',text:'やる気に満ちたスライムの、戦意だけがそげた。\nふにゃりと座り込み、散歩の相談を始めた。\n勇者も剣をしまった。平和は意外と柔らかい。',last:'勝敗を決めずに、おひらきになった。',hint:'勢いや意欲を、すっかり失わせる言い方。'},
 {id:'beard',letter:'ひ',word:'ひげる',title:'貫禄だけは、最終形態。',effect:'beard',line:'スライムに りっぱな ひげが！',text:'スライムに、立派なひげが生えた。\nそれだけで歴戦の賢者に見えてくるから不思議だ。\n最初の助言は「まず、よく寝ることじゃ」だった。',last:'たしかに、その通りだった。',hint:'あごに生えるものを、動詞っぽく。'},
 {id:'infinite',letter:'む',word:'むげる',title:'一匹だと思った？',effect:'many',line:'スライムが むげんに ふえた！',text:'一匹が二匹、二匹が四匹。\n気づけば、画面いっぱいのスライムだった。\n経験値を計算する前に、足の踏み場がなくなった。',last:'「むげる」、辞書より先に増えました。',hint:'終わりがないことを、二文字で言うと？'},
 {id:'attach',letter:'す',word:'すげる',title:'武器屋には、まだ内緒。',effect:'hammer',line:'ぼうに スライムを すげた！',text:'落ちていた棒に、スライムをすげてみた。\nぷるぷるハンマーの完成だ。とても柔らかい。\n叩いても痛くなさそうで、平和的な武器ができた。',last:'スライム本人も、ちょっと楽しそう。',hint:'道具の柄を取り付ける、昔ながらの言葉。'},
 {id:'target',letter:'た',word:'たげる',title:'狙う相手を、間違えた。',effect:'target',line:'あなたは メニューを たげった！',text:'勇者はスライムではなく、コマンド欄を狙った。\n画面の外側から「そこは触らないで！」と声がした。\nスライムは、安全地帯で応援していた。',last:'ゲームの枠まで、敵に回した。',hint:'ゲームで、攻撃する相手を決めるときの略語。'},
 {id:'steam',letter:'ゆ',word:'ゆげる',title:'スライム温泉、本日開業。',effect:'spa',line:'あたりに ゆげが たちこめた！',text:'温かい湯気が立ち、地面から温泉が湧いた。\n勇者が鎧を預けると、スライムがタオルをくれた。\nこの戦闘、最初から疲れを取るためだったのかも。',last:'「ゆげる」は、効能ではなく勢いです。',hint:'熱いお風呂の上に、ふわふわ浮かぶもの。'},
 {id:'peace',letter:'わ',word:'わげる',title:'和解の一文字。',effect:'peace',line:'なんだか なごやかな くうきだ！',text:'聞いたことのないコマンドに、二人とも首をかしげた。\nなんとなく場が和んで、なんとなく握手をした。\n言葉が正しくなくても、伝わるものはあるらしい。',last:'これからは、普通に話しかけよう。',hint:'争うのをやめて、仲直りすること。'},
 {id:'unknown',letter:null,word:null,title:'そのコマンド、会議に持ち帰ります。',effect:'confused',line:'スライムは かんがえこんだ！',text:'勇者が叫んだ。スライムは、そっと首をかしげた。\n相談相手も、取扱説明書も、この草原にはない。\n二人はひとまず、休憩することにした。',last:'辞書にない冒険も、悪くない。',hint:'知っている動詞から、思いきり離れてみよう。'}
];
export const BY_ID = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
const byLetter = new Map(ENDINGS.filter(e => e.letter).map(e => [e.letter, e]));
export function graphemes(text) {
 if (typeof Intl.Segmenter === 'function') return [...new Intl.Segmenter('ja', {granularity:'grapheme'}).segment(text)].map(p=>p.segment);
 return Array.from(text.normalize('NFC'));
}
export function parseLetter(value) {
 const normalized = String(value ?? '').normalize('NFKC').normalize('NFC').trim();
 if (!normalized) return {ok:false,error:'一文字入れると、コマンドができあがります。'};
 if (!/[^\p{M}\u200d]/u.test(normalized) || /[\p{Cc}\p{Cf}]/u.test(normalized.replace(/\u200d/g,''))) return {ok:false,error:'画面に見える文字を、一文字入れてください。'};
 if (graphemes(normalized).length !== 1) return {ok:false,error:'入れられるのは、一文字だけです。'};
 const kana = normalized.replace(/[ァ-ヶ]/g, c=>String.fromCharCode(c.charCodeAt(0)-0x60));
 return {ok:true,letter:kana,word:kana+'げる',ending:byLetter.get(kana)||BY_ID.unknown};
}
export function shareText(ending, word, count) {
 return `『スライムが現れた』で${word?'「'+word+'」':'ある一文字'}を選んだら…\n${ending.title}\n結末の図鑑：${count} / ${ENDINGS.length}\n#スライムが現れた #ASOBEAT`;
}
