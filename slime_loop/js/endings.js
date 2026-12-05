// All artwork, story and characters are original to this game.
export const ENDINGS = [
 {id:'escape',letter:'逃',reading:'に',title:'追いかけてきたのは、友情。',effect:'run',line:'あなたは にげだした！',text:'全力で逃げた。スライムも全力で追ってきた。\n三つの山を越えたところで気づいた。\nこいつ、ずっと仲間になりたそうな顔をしている。',last:'たたかう前に、友だちになった。',hint:'戦わない勇気も、立派な選択。'},
 {id:'throw',letter:'投',reading:'な',title:'魔王、画面の外で敗北。',effect:'throw',line:'あなたは スライムを なげた！',text:'投げたスライムは、ものすごい放物線を描いた。\nしばらくして、遠くから「ぐわあああ！」。\n魔王を倒したらしい。まだ最初の戦闘なのに。',last:'冒険の予定が、全部なくなった。',hint:'手に持ったものを、遠くへ。'},
 {id:'lower',letter:'下',reading:'さ',title:'難易度、下げすぎました。',effect:'lower',line:'あなたは なんいどを さげた！',text:'難易度を下げた。もう少し下げた。もう一段。\nスライムは、ついに水たまりになった。\n攻撃力ゼロ。経験値ゼロ。床だけが少し滑る。',last:'最大の敵は、足元になった。',hint:'高すぎるハードルは、どうする？'},
 {id:'burn',letter:'焦',reading:'こ',title:'勇者の焼き加減、ふつう。',effect:'burn',line:'あなたは こんがり こげた！',text:'なぜか勇者だけが、きれいなきつね色になった。\nスライムは攻撃していない。火も使っていない。\nいい匂いにつられて、村人が集まってきた。',last:'本日のおすすめには、ならなかった。',hint:'トーストを焼きすぎると……。'},
 {id:'tell',letter:'告',reading:'つ',title:'スライムへの、重大発表。',effect:'heart',line:'あなたは きもちを つげた！',text:'「ずっと、君のぷるぷるが気になっていました」\nスライムは真っ赤になった。青色だったのに。\n次の瞬間、戦闘曲が結婚行進曲になった。',last:'村長は、祝辞を考え始めた。',hint:'大事な気持ちは、心にしまわずに。'},
 {id:'finish',letter:'遂',reading:'と',title:'すべてを成し遂げた顔。',effect:'crown',line:'あなたは いぎょうを とげた！',text:'勇者は、とてつもなく達成感のある顔をした。\nなにを成し遂げたのかは、誰も知らない。\nスライムまで拍手しているので、たぶんすごい。',last:'とりあえず、表彰式が始まった。',hint:'目標に向かって進み、ついに成し……。'},
 {id:'bend',letter:'曲',reading:'ま',title:'曲がったのは、世界のほう。',effect:'bend',line:'あなたは せかいを まげた！',text:'剣を曲げるつもりが、地平線が曲がった。\n山はおじぎをし、雲はくるんと丸まった。\nスライムだけは、いつもどおり柔らかかった。',last:'まっすぐ帰れる自信がない。',hint:'まっすぐな棒を、ぐにゃりと。'},
 {id:'undress',letter:'脱',reading:'ぬ',title:'軽装備という名の、正装。',effect:'armor',line:'あなたの よろいが ぬげた！',text:'鎧がすぽんと外れ、身軽な旅人になった。\nスライムは急に親しみを感じたようだ。\n重たい装備がなくても、お話はできるらしい。',last:'装備を置いて、散歩に出かけた。',hint:'お風呂に入る前、服はどうなる？'},
 {id:'level-up',letter:'上',reading:'あ',title:'敵だけ、レベル99。',effect:'level-up',line:'スライムの レベルが あがった！',text:'レベルを上げた。自分のつもりだった。\n見間違いでなければ、頭の上に「99」が浮いたのはスライムのほう。\n経験豊富になったスライムは、勇者を初心者講習に案内した。',last:'最初の授業は「対象をよく確認しよう」。',hint:'レベルを高くするときの「あげる」は、どんな漢字？'},
 {id:'encore',letter:'上',reading:'あ',after:'level-up',title:'スライム、アンコールに応える。',effect:'concert',line:'スライムは マイクを かまえた！',text:'今度はレベルじゃなく、声を上げた。\nスライムは松崎しげるさんにあやかって、草原じゅうに響く声で歌い出した。\n勇者は剣を置いた。両手で拍手しなきゃいけないから。',last:'アンコールの間だけ、魔王も静かに待っていた。',hint:'レベルを高くしたあと、今度は声を高く。もう一度同じ漢字を試そう。'},
 {id:'tempura',letter:'揚',reading:'あ',title:'空に浮かぶ、天ぷら。',effect:'tempura',line:'あなたは くもを カラッと あげた！',text:'勇者が油を熱すると、ひと切れの雲が空から落ちてきた。\n衣をつけて揚げたら、外はカリッ、中はどこまでも空っぽ。\nスライムが塩を振ると、草原に一瞬だけ粉雪が降った。',last:'星を添えて、空の天ぷら定食。',hint:'油でカラッと仕上げるときの「あげる」は、どんな漢字？'},
  {id:'peel',letter:'剥',reading:'は',title:'スライム、見切り品になる。',effect:'kanji:reveal:剥',
   line:'スライムから 値札がはがれた！',text:'スライムの背中から、ずっと貼りついていた値札が剥げた。\n表は「98G」、裏は「本日半額」。\n勇者がそっとお財布を出すと、スライムは値札だけ置いて逃げた。',
   last:'98Gで買えるのは、思い出だけ。',hint:'古いペンキや塗装が取れるときの「はげる」。'},
  {id:'raise-hand',letter:'挙',reading:'あ',title:'勇者、手を挙げただけなのに。',effect:'kanji:lift:挙',
   line:'勇者が 右手を挙げた！',text:'「戦いを始めたい人」と聞かれたと思って、勇者は右手を挙げた。\n実は「草原の町内会長を引き受ける人」だった。\nスライムはすごい速さで拍手した。投票に来たのは二人だけだ。',
   last:'魔王討伐の前に、来月の回覧板。',hint:'授業で答えたいとき、手をどうする？'},
  {id:'map',letter:'広',reading:'ひろ',title:'地図を広げたら、草原が狭い。',effect:'kanji:spread:広',
   line:'勇者が 地図を広げた！',text:'念のため地図を広げたら、端から端まで草原を覆ってしまった。\nスライムが赤いペンで「ここが現在地」と大きな丸を描いた。\n地図を畳んだら、その丸が鎧にくっきり移っていた。',
   last:'勇者は、歩く現在地になった。',hint:'折りたたんだ地図を開く。'},
  {id:'flag',letter:'掲',reading:'かか',title:'その旗、営業中。',effect:'kanji:lift:掲',
   line:'勇者が 旗を掲げた！',text:'降参のつもりで白い旗を掲げた。裏には「営業中」と大きく書いてあった。\n遠くから魔物が並び始め、スライムはレジ係に。\n勇者は仕方なく、拾った石をお土産として売り始めた。',
   last:'一番人気は、石に見える石。',hint:'旗や看板を、高く見えるところへ。'},
  {id:'offering',letter:'捧',reading:'ささ',title:'伝説に捧げる、五分だけ。',effect:'kanji:glow:捧',
   line:'勇者が 祠に時間を捧げた！',text:'古い祠から「何を捧げますか」と聞かれた。勇者は五分と答えた。\nすると祠から砂時計が出てきて、草原が妙に静かになった。\nスライムは五分間だけ昼寝をし、それから元気に帰っていった。',
   last:'戦闘を終わらせたのは、時間の寄付。',hint:'祠に大切なものをお供えするときの言葉。'},
  {id:'carry',letter:'担',reading:'かつ',title:'町まで運んだのは、スライム。',effect:'kanji:lift:担',
   line:'スライムが 勇者を担いだ！',text:'「これなら担げる」と言った直後、勇者の足が宙に浮いた。\n言ったのはスライムだった。揺れが少なく、乗り心地は意外といい。\n町に着くと、すでに馬車乗り場が「スライム乗り場」に変わっていた。',
   last:'勇者も帰りの切符を買った。',hint:'肩に載せて運ぶことができる。'},
  {id:'pour-tea',letter:'注',reading:'そそ',title:'雨を、お茶に変える係。',effect:'kanji:water:注',
   line:'勇者が 雨水を器に注いだ！',text:'急須を空に向けたら、雨をそのまま湯呑みに注げた。\nなぜか飲み頃で、しかも香ばしい。スライムが雲の中に茶葉を入れていた。\n空を見上げると、次の雲には「おかわり」と書いてあった。',
   last:'雨天決行のお茶会になった。',hint:'液体を別の容器へ移せる。'},
  {id:'inherit',letter:'継',reading:'つ',title:'勇者の後継者、即日決定。',effect:'kanji:reveal:継',
   line:'スライムが 勇者の役目を引き継いだ！',text:'勇者の仕事を継げる人を探すと、スライムが履歴書を出した。\n特技は「狭いところを通る」。短所は「革のよろいが着られない」。\n面接の最後には、勇者のほうがスライムの仕事を紹介されていた。',
   last:'明日から草原で、勇者の登場を待つ。',hint:'先代の役目や家業を受け継ぐことができる。'},
  {id:'swim',letter:'泳',reading:'およ',title:'水深ゼロの平泳ぎ。',effect:'kanji:water:泳',
   line:'スライムが 草の中を泳ぎ出した！',text:'水のない草原で、スライムは見事な平泳ぎを見せた。\n勇者もまねしたが、靴に草の実がいっぱいついた。\n「最初は水のあるところで練習して」と、スライムに真顔で言われた。',
   last:'陸で初めて水泳の補習が決まった。',hint:'水の中を身体で進める。'},
  {id:'hurry',letter:'急',reading:'いそ',title:'最速で、待ち合わせに遅れる。',effect:'kanji:dash:急',
   line:'二人は 全速力で出発した！',text:'「まだ急げる！」と、二人は反対方向へ全速力で駆けた。\n一周して、同じ場所に同時に戻ってきた。\n今度はどちらも譲り合って、日が暮れるまで一歩も進まなかった。',
   last:'所要時間だけは新記録。',hint:'時間に遅れそうなら、まずどうする？'},
  {id:'earn',letter:'稼',reading:'かせ',title:'経験値、時給制。',effect:'kanji:reveal:稼',
   line:'スライムが 求人票を出した！',text:'「この草原なら経験値を稼げる」と、スライムが求人票をくれた。\n仕事内容は、倒されたふりをするスライムに拍手すること。\n一時間後、勇者はレベルが上がった。拍手のレベルが。',
   last:'拍手のおかげで、手袋がすり切れた。',hint:'働いてお金や点数を得られる。'},
  {id:'noise',letter:'騒',reading:'さわ',title:'静かに騒ぐ選手権。',effect:'kanji:spread:騒',
   line:'二人は 身ぶりだけで大騒ぎした！',text:'近くの巣で小鳥が眠っていたので、声を出さずに騒げる方法を考えた。\n勇者は旗を振り、スライムは無言で三回転した。\n小鳥は一度だけ目を開け、「もっと大きく動いて」と羽で合図した。',
   last:'審査員が、いちばん目立ちたがりだった。',hint:'声を出したり暴れたりして、にぎやかにできる。'},
  {id:'guard',letter:'防',reading:'ふせ',title:'防いだのは、雨と気まずさ。',effect:'kanji:shield:防',
   line:'勇者が 盾を傘にした！',text:'最初の一撃に備えた盾へ、ぽつりと雨が落ちた。\n勇者が角度を変えると、勇者とスライムの両方が濡れずに済んだ。\n戦う理由がなくなったので、二人で雨がやむのを待った。',
   last:'盾の初仕事は、雨宿りだった。',hint:'困ったことが起こる前に、食い止められる。'},
  {id:'sharpen',letter:'研',reading:'と',title:'剣より言い訳が鋭い。',effect:'kanji:glow:研',
   line:'勇者は 剣をぴかぴかに研いだ！',text:'草原の石で剣を研げると聞き、勇者は長いこと刃を磨いた。\nぴかぴかになった刃に映ったのは、とっくに帰り支度をしたスライム。\n勇者は「これは戦いの準備じゃなくて掃除です」と、かつてない早口で言った。',
   last:'磨くべきは剣より段取り。',hint:'石を使って刃を鋭くできる。'}
].map(ending=>({...ending,word:ending.letter+'げる'}));
export const BY_ID = Object.fromEntries(ENDINGS.map(e => [e.id, e]));
const byLetter = new Map(ENDINGS.filter(e=>!e.after).map(e=>[e.letter,e]));
const followUps = new Map(ENDINGS.filter(e => e.after).map(e => [e.letter,e]));
export function parseLetter(value, seen=[]) {
 const letter=String(value??'').trim().normalize('NFC');
 if(!/^\p{Unified_Ideograph}$/u.test(letter)){
  return {ok:false,error:'変換を確定して、漢字を一文字だけ入れてください。'};
 }
 const next=followUps.get(letter);
 const ending=next&&seen.includes(next.after)?next:byLetter.get(letter);
 if(!ending)return {ok:false,error:'未収録の漢字です。「〇げる」になる別の漢字を試してください。'};
 return {ok:true,letter,word:ending.word,ending};
}
export function shareText(ending,count) {
 return `『スライムが現れた』で「${ending.word}」を選んだら…\n${ending.title}\n結末の図鑑：${count} / ${ENDINGS.length}\n#スライムが現れた #ASOBEAT`;
}
