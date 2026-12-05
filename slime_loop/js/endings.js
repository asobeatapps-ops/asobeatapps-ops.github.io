// All artwork, story and characters are original to this game.
export const ENDINGS = [
 {id:'escape',letter:'に',title:'追いかけてきたのは、友情。',effect:'run',line:'あなたは にげだした！',text:'全力で逃げた。スライムも全力で追ってきた。\n三つの山を越えたところで気づいた。\nこいつ、ずっと仲間になりたそうな顔をしている。',last:'たたかう前に、友だちになった。',hint:'戦わない勇気も、立派な選択。'},
 {id:'throw',letter:'な',title:'魔王、画面の外で敗北。',effect:'throw',line:'あなたは スライムを なげた！',text:'投げたスライムは、ものすごい放物線を描いた。\nしばらくして、遠くから「ぐわあああ！」。\n魔王を倒したらしい。まだ最初の戦闘なのに。',last:'冒険の予定が、全部なくなった。',hint:'手に持ったものを、遠くへ。'},
 {id:'lower',letter:'さ',title:'難易度、下げすぎました。',effect:'lower',line:'あなたは なんいどを さげた！',text:'難易度を下げた。もう少し下げた。もう一段。\nスライムは、ついに水たまりになった。\n攻撃力ゼロ。経験値ゼロ。床だけが少し滑る。',last:'最大の敵は、足元になった。',hint:'高すぎるハードルは、どうする？'},
 {id:'burn',letter:'こ',title:'勇者の焼き加減、ふつう。',effect:'burn',line:'あなたは こんがり こげた！',text:'なぜか勇者だけが、きれいなきつね色になった。\nスライムは攻撃していない。火も使っていない。\nいい匂いにつられて、村人が集まってきた。',last:'本日のおすすめには、ならなかった。',hint:'トーストを焼きすぎると……。'},
 {id:'tell',letter:'つ',title:'スライムへの、重大発表。',effect:'heart',line:'あなたは きもちを つげた！',text:'「ずっと、君のぷるぷるが気になっていました」\nスライムは真っ赤になった。青色だったのに。\n次の瞬間、戦闘曲が結婚行進曲になった。',last:'村長は、祝辞を考え始めた。',hint:'大事な気持ちは、心にしまわずに。'},
 {id:'bend',letter:'ま',title:'曲がったのは、世界のほう。',effect:'bend',line:'あなたは せかいを まげた！',text:'剣を曲げるつもりが、地平線が曲がった。\n山はおじぎをし、雲はくるんと丸まった。\nスライムだけは、いつもどおり柔らかかった。',last:'まっすぐ帰れる自信がない。',hint:'まっすぐな棒を、ぐにゃりと。'},
 {id:'undress',letter:'ぬ',title:'軽装備という名の、正装。',effect:'armor',line:'あなたの よろいが ぬげた！',text:'鎧がすぽんと外れ、身軽な旅人になった。\nスライムは急に親しみを感じたようだ。\n重たい装備がなくても、お話はできるらしい。',last:'装備を置いて、散歩に出かけた。',hint:'お風呂に入る前、服はどうなる？'},
 {id:'level-up',letter:'あ',title:'敵だけ、レベル99。',effect:'level-up',line:'スライムの レベルが あがった！',text:'レベルを上げた。自分のつもりだった。\n見間違いでなければ、頭の上に「99」が浮いたのはスライムのほう。\n経験豊富になったスライムは、勇者を初心者講習に案内した。',last:'最初の授業は「対象をよく確認しよう」。',hint:'レベルを高くするとき、なんて言う？'},
 {id:'encore',letter:'し',title:'スライム、アンコールに応える。',effect:'concert',line:'スライムは マイクを かまえた！',text:'「しげる」と聞いたスライムは、マイクを手に取った。\nスライムは松崎しげるさんにあやかって、草原じゅうに響く声で歌い出した。\n勇者は剣を置いた。両手で拍手しなきゃいけないから。',last:'アンコールの間だけ、魔王も静かに待っていた。',hint:'草原に響く、歌声の持ち主の名前を思い出してみよう。'},
  {id:'peel',letter:'は',title:'スライム、見切り品になる。',effect:'kanji:reveal:は',
   line:'スライムから 値札がはがれた！',text:'スライムの背中から、ずっと貼りついていた値札が剥げた。\n表は「98G」、裏は「本日半額」。\n勇者がそっとお財布を出すと、スライムは値札だけ置いて逃げた。',
   last:'98Gで買えるのは、思い出だけ。',hint:'古いペンキや塗装が取れるときの「はげる」。'},
  {id:'sharpen',letter:'と',title:'剣より言い訳が鋭い。',effect:'kanji:glow:と',
   line:'勇者は 剣をぴかぴかに研いだ！',text:'草原の石で剣を研げると聞き、勇者は長いこと刃を磨いた。\nぴかぴかになった刃に映ったのは、とっくに帰り支度をしたスライム。\n勇者は「これは戦いの準備じゃなくて掃除です」と、かつてない早口で言った。',
   last:'磨くべきは剣より段取り。',hint:'石を使って刃を鋭くできる。'},
 {id:'break',letter:'も',title:'伝説の剣、持ち手だけ。',effect:'break',line:'つるぎの もちてが もげた！',text:'勇者が剣を構えた瞬間、持ち手だけが取れた。\n伝説の剣は、思っていたより接着剤に頼っていた。\nスライムは、そっと修理屋の地図を差し出した。',last:'勇者一行の次の目的地が決まった。',hint:'つながっていた部分が、ぽろっと取れた。'}
].map(ending=>({...ending,word:ending.letter+'げる'}));
export const BY_ID = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
const byLetter = new Map(ENDINGS.map(e=>[e.letter,e]));
export function parseLetter(value) {
 const letter=String(value??'').trim().normalize('NFC');
 if(!/^[ぁ-ゖ]$/u.test(letter)){
  return {ok:false,error:'ひらがなを一文字だけ入れてください。'};
 }
 const ending=byLetter.get(letter);
 if(!ending)return {ok:false,error:'その文字の結末はありません。別のひらがなを試してください。'};
 return {ok:true,letter,word:ending.word,ending};
}
export function shareText(ending,count) {
 return `『スライムが現れた』で「${ending.word}」を選んだら…\n${ending.title}\n結末の図鑑：${count} / ${ENDINGS.length}\n#スライムが現れた #ASOBEAT`;
}
