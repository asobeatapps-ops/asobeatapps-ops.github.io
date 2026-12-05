// All artwork, story and characters are original to this game.
export const ENDINGS = [
 {id:'escape',letter:'に',word:'にげる',title:'追いかけてきたのは、友情。',effect:'run',line:'あなたは にげだした！',text:'全力で逃げた。スライムも全力で追ってきた。\n三つの山を越えたところで気づいた。\nこいつ、ずっと仲間になりたそうな顔をしている。',last:'たたかう前に、友だちになった。',hint:'戦わない勇気も、立派な選択。'},
 {id:'throw',letter:'な',word:'なげる',title:'魔王、画面の外で敗北。',effect:'throw',line:'あなたは スライムを なげた！',text:'投げたスライムは、ものすごい放物線を描いた。\nしばらくして、遠くから「ぐわあああ！」。\n魔王を倒したらしい。まだ最初の戦闘なのに。',last:'冒険の予定が、全部なくなった。',hint:'手に持ったものを、遠くへ。'},
 {id:'gift',letter:'あ',word:'あげる',title:'本日の戦闘、おやつ休憩。',effect:'gift',line:'あなたは おべんとうを あげた！',text:'スライムにお弁当をあげたら、半分返してくれた。\nお礼にお茶まで出てきた。どこにしまっていた？\nとりあえず、戦闘は午後からにしよう。',last:'午後になっても、誰も立たなかった。',hint:'ひとり占めするより、おすそ分け。'},
 {id:'lower',letter:'さ',word:'さげる',title:'難易度、下げすぎました。',effect:'lower',line:'あなたは なんいどを さげた！',text:'難易度を下げた。もう少し下げた。もう一段。\nスライムは、ついに水たまりになった。\n攻撃力ゼロ。経験値ゼロ。床だけが少し滑る。',last:'最大の敵は、足元になった。',hint:'高すぎるハードルは、どうする？'},
 {id:'burn',letter:'こ',word:'こげる',title:'勇者の焼き加減、ふつう。',effect:'burn',line:'あなたは こんがり こげた！',text:'なぜか勇者だけが、きれいなきつね色になった。\nスライムは攻撃していない。火も使っていない。\nいい匂いにつられて、村人が集まってきた。',last:'本日のおすすめには、ならなかった。',hint:'トーストを焼きすぎると……。'},
 {id:'bald',letter:'は',word:'はげる',title:'光属性、思わぬところで覚醒。',effect:'shine',line:'あなたの あたまが かがやいた！',text:'強い光が戦場を包んだ。魔法ではない。\n勇者の頭が、太陽をいい角度で反射している。\nスライムはまぶしくて、戦うどころではなかった。',last:'かぶとは、日焼け対策に必要です。',hint:'頭の装備を外したら、意外な輝きが。'},
 {id:'tell',letter:'つ',word:'つげる',title:'スライムへの、重大発表。',effect:'heart',line:'あなたは きもちを つげた！',text:'「ずっと、君のぷるぷるが気になっていました」\nスライムは真っ赤になった。青色だったのに。\n次の瞬間、戦闘曲が結婚行進曲になった。',last:'村長は、祝辞を考え始めた。',hint:'大事な気持ちは、心にしまわずに。'},
 {id:'forest',letter:'し',alias:'茂',word:'しげる',title:'戦場、森林保護区になる。',effect:'forest',line:'くさきが いっせいに しげった！',text:'草が伸びた。木も伸びた。きのこまで生えた。\n勇者もスライムも、緑に埋もれて見えなくなった。\n戦闘を再開するには、まず草刈りが必要だ。',last:'去り際、茂みの奥からマイクの音がした。',hint:'手入れを忘れた庭は、どうなる？'},
 {id:'finish',letter:'と',word:'とげる',title:'すべてを成し遂げた顔。',effect:'crown',line:'あなたは いぎょうを とげた！',text:'勇者は、とてつもなく達成感のある顔をした。\nなにを成し遂げたのかは、誰も知らない。\nスライムまで拍手しているので、たぶんすごい。',last:'とりあえず、表彰式が始まった。',hint:'目標に向かって進み、ついに成し……。'},
 {id:'bend',letter:'ま',word:'まげる',title:'曲がったのは、世界のほう。',effect:'bend',line:'あなたは せかいを まげた！',text:'剣を曲げるつもりが、地平線が曲がった。\n山はおじぎをし、雲はくるんと丸まった。\nスライムだけは、いつもどおり柔らかかった。',last:'まっすぐ帰れる自信がない。',hint:'まっすぐな棒を、ぐにゃりと。'},
 {id:'undress',letter:'ぬ',word:'ぬげる',title:'軽装備という名の、正装。',effect:'armor',line:'あなたの よろいが ぬげた！',text:'鎧がすぽんと外れ、身軽な旅人になった。\nスライムは急に親しみを感じたようだ。\n重たい装備がなくても、お話はできるらしい。',last:'装備を置いて、散歩に出かけた。',hint:'お風呂に入る前、服はどうなる？'},
 {id:'break',letter:'も',word:'もげる',title:'伝説の剣、持ち手だけ。',effect:'break',line:'つるぎの もちてが もげた！',text:'勇者が剣を構えた瞬間、持ち手だけが取れた。\n伝説の剣は、思っていたより接着剤に頼っていた。\nスライムは、そっと修理屋の地図を差し出した。',last:'勇者一行の次の目的地が決まった。',hint:'つながっていた部分が、ぽろっと取れた。'},
 {id:'eclipse',letter:'か',word:'かげる',title:'ラスボスより先に、日没。',effect:'night',line:'そらが きゅうに かげった！',text:'あたりが暗くなった。ついに魔王が来たのか。\n違った。大きな雲が通っただけだった。\n緊張した反動で、勇者もスライムも眠くなった。',last:'本日の冒険は、ここまで。',hint:'太陽が雲に隠れると、空は……。'},
 {id:'unknown',letter:null,word:null,title:'そのコマンド、会議に持ち帰ります。',effect:'confused',line:'スライムは かんがえこんだ！',text:'勇者が叫んだ。スライムは、そっと首をかしげた。\n相談相手も、取扱説明書も、この草原にはない。\n二人はひとまず、休憩することにした。',last:'辞書にない冒険も、悪くない。',hint:'知っている動詞から、思いきり離れてみよう。'},
 {id:'encore',letter:'し',after:'forest',word:'しげる',title:'スライム、アンコールに応える。',effect:'concert',line:'スライムは マイクを かまえた！',text:'今度の「しげる」は、茂るじゃなくて松崎しげる。\nスライムはその名にあやかって、草原じゅうに響く声で歌い出した。\n勇者は剣を置いた。両手で拍手しなきゃいけないから。',last:'アンコールの間だけ、魔王も静かに待っていた。',hint:'草木が茂ったあと、もう一度同じ声をかけてみよう。'},
 {id:'level-up',letter:'上',word:'上げる',title:'敵だけ、レベル99。',effect:'level-up',line:'スライムの レベルが あがった！',text:'レベルを上げた。自分のつもりだった。\n見間違いでなければ、頭の上に「99」が浮いたのはスライムのほう。\n経験豊富になったスライムは、勇者を初心者講習に案内した。',last:'最初の授業は「対象をよく確認しよう」。',hint:'レベルを高くするときの「あげる」は、どんな漢字？'},
 {id:'tempura',letter:'揚',word:'揚げる',title:'空に浮かぶ、天ぷら。',effect:'tempura',line:'あなたは くもを カラッと あげた！',text:'勇者が油を熱すると、ひと切れの雲が空から落ちてきた。\n衣をつけて揚げたら、外はカリッ、中はどこまでも空っぽ。\nスライムが塩を振ると、草原に一瞬だけ粉雪が降った。',last:'星を添えて、空の天ぷら定食。',hint:'油でカラッと仕上げるときの「あげる」は、どんな漢字？'}
];
export const BY_ID = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
const byLetter = new Map(ENDINGS.filter(e => e.letter && !e.after).flatMap(e =>
 e.alias ? [[e.letter,e],[e.alias,e]] : [[e.letter,e]]
));
const followUps = new Map(ENDINGS.filter(e => e.after).map(e => [e.letter,e]));
export function graphemes(text) {
 if (typeof Intl.Segmenter === 'function') return [...new Intl.Segmenter('ja', {granularity:'grapheme'}).segment(text)].map(p=>p.segment);
 return Array.from(text.normalize('NFC'));
}
export function parseLetter(value, seen=[]) {
 const normalized = String(value ?? '').normalize('NFKC').normalize('NFC').trim();
 if (!normalized) return {ok:false,error:'一文字入れると、コマンドができあがります。'};
 if (!/[^\p{M}\u200d]/u.test(normalized) || /[\p{Cc}\p{Cf}]/u.test(normalized.replace(/\u200d/g,''))) return {ok:false,error:'画面に見える文字を、一文字入れてください。'};
 if (graphemes(normalized).length !== 1) return {ok:false,error:'入れられるのは、一文字だけです。'};
 const kana = normalized.replace(/[ァ-ヶ]/g, c=>String.fromCharCode(c.charCodeAt(0)-0x60));
 const next=followUps.get(kana);
 const ending=next&&seen.includes(next.after)?next:byLetter.get(kana)||BY_ID.unknown;
 return {ok:true,letter:kana,word:ending.word,ending};
}
export function shareText(ending, word, count) {
 return `『スライムが現れた』で${word?'「'+word+'」':'ある一文字'}を選んだら…\n${ending.title}\n結末の図鑑：${count} / ${ENDINGS.length}\n#スライムが現れた #ASOBEAT`;
}
