/* ゲームの計算だけを行う部分（画面には触らない）。Node からもテストできる。 */
(function (root) {
  'use strict';

  const RARITY = [
    { name: 'なじみ', base: 1 },
    { name: 'ときどき', base: 5 },
    { name: 'めずらしい', base: 25 },
    { name: 'まぼろし', base: 140 },
    { name: 'でんせつ', base: 1500 },
  ];

  const SPECIES = [
    { id: 'suzume', name: 'スズメ', r: 0, note: '人の暮らしのそばが好き。水あびも砂あびもする。' },
    { id: 'mejiro', name: 'メジロ', r: 0, note: '花のみつが大好物。目のまわりの白い輪が目じるし。' },
    { id: 'shijukara', name: 'シジュウカラ', r: 0, note: '胸に黒いネクタイ模様。鳴き声を組み合わせて伝え合う。' },
    { id: 'tsubame', name: 'ツバメ', r: 0, note: '春に南の国から渡ってきて、軒先に泥の巣をつくる。' },
    { id: 'karasu', name: 'カラス', r: 0, area: 7, note: '町でよく見るのは、くちばしの太いハシブトガラス。とてもかしこく、人の顔も見分ける。' },
    { id: 'dobato', name: 'ドバト', r: 0, area: 7, note: '駅や公園でおなじみ。手紙を運んだ伝書鳩と同じ、カワラバトのなかま。' },
    { id: 'uguisu', name: 'ウグイス', r: 1, note: '「ホーホケキョ」で春を告げる。姿はなかなか見せない。' },
    { id: 'yamagara', name: 'ヤマガラ', r: 1, note: '木の実を足でおさえて割る。あちこちに隠してたくわえる。' },
    { id: 'sekirei', name: 'ハクセキレイ', r: 1, note: '長い尾を上下にふりながら、地面をすたすた歩く。' },
    { id: 'ruribitaki', name: 'ルリビタキ', r: 1, note: 'あざやかな青はオスのしるし。青くなるまで数年かかる。' },
    { id: 'kijibato', name: 'キジバト', r: 1, note: '「デデーポッポー」と鳴く山のハト。首の青と白のしま模様が目じるし。' },
    { id: 'kawasemi', name: 'カワセミ', r: 2, note: '水に飛びこんで魚をとる。漢字では「翡翠」とも書く。' },
    { id: 'shimaenaga', name: 'シマエナガ', r: 2, area: 3, note: '北海道でくらす。冬は羽をふくらませてまんまるになる。' },
    { id: 'oshidori', name: 'オシドリ', r: 2, note: '水鳥なのに、巣は木のうろの中。はなやかなのはオス。' },
    { id: 'fukuro', name: 'フクロウ', r: 2, note: '音もなく飛ぶ。暗やみでも耳で獲物の場所がわかる。' },
    { id: 'onaga', name: 'オナガ', r: 2, note: '水色の長い尾をもつカラスのなかま。東日本にすみ、群れで「ゲーイ」と鳴く。' },
    { id: 'raicho', name: 'ライチョウ', r: 3, area: 3, note: '高い山にすむ。冬は雪にまぎれる真っ白な羽になる。' },
    { id: 'tancho', name: 'タンチョウ', r: 3, area: 2, note: '頭の赤いところは羽ではなく皮ふ。つがいで舞をおどる。' },
    { id: 'toki', name: 'トキ', r: 3, note: '翼の内側はうすい朱色。この色を「とき色」とよぶ。' },
    { id: 'ootaka', name: 'オオタカ', r: 3, note: '里の林にすむタカ。すばやく飛んで、ハトなどの鳥をつかまえる。昔から鷹狩りでかつやくした。' },
    { id: 'inuwashi', name: 'イヌワシ', r: 3, area: 3, note: '翼を広げると約2メートル。山の空の王さま。' },
    { id: 'houou', name: 'ほうおう', r: 4, note: 'さとやまの鳥14種と出会うと、舞いおりるという。' },
    // ここからは、ほうおうに出会うと行ける場所の鳥。うみべ
    { id: 'umineko', name: 'ウミネコ', r: 0, area: 1, note: '「ミャーオ」とネコのような声で鳴く。尾の黒い帯が目じるし。' },
    { id: 'chidori', name: 'コチドリ', r: 0, area: 1, note: '目のまわりに金色の輪。けがをしたふりをして、敵を巣から遠ざける。' },
    { id: 'isohiyo', name: 'イソヒヨドリ', r: 1, area: 1, note: '海辺の岩場で、すんだ声でさえずる。青と赤茶色なのはオス。' },
    { id: 'aosagi', name: 'アオサギ', r: 1, area: 2, note: '水辺でじっと動かず、魚が近づくのを待つ。大きなサギのなかま。' },
    { id: 'umiu', name: 'ウミウ', r: 2, area: 1, note: 'もぐって魚をとる名人。長良川などの鵜飼でも活やくする。' },
    { id: 'miyakodori', name: 'ミヤコドリ', r: 2, area: 1, note: '長くて赤いくちばしで、二枚貝をじょうずにこじ開ける。' },
    { id: 'misago', name: 'ミサゴ', r: 3, area: 1, note: '魚をとるタカ。空中でねらいをつけ、足から水に飛びこむ。' },
    { id: 'etopirika', name: 'エトピリカ', r: 3, area: 6, note: '名前はアイヌ語で「くちばしが美しい」。海にもぐって魚をとる。' },
    { id: 'yurikamome', name: 'ユリカモメ', r: 0, area: 1, note: '赤いくちばしと足の、小さなカモメ。冬は白い頭が、夏は黒っぽくなる。' },
    { id: 'koajisashi', name: 'コアジサシ', r: 1, area: 1, note: '空中で止まってねらいをつけ、水に飛びこんで小魚をとる。砂浜に巣をつくる。' },
    { id: 'ahoudori', name: 'アホウドリ', r: 3, area: 1, note: '翼を広げると2メートル以上。ほろびたと思われたあと、伊豆諸島の鳥島で見つかった。' },
    { id: 'seiei', name: 'せいえい', r: 4, area: 1, note: '中国の古い物語の鳥。海をうめようと、小枝や小石をくわえて運びつづける。' },
    // しつげん
    { id: 'magamo', name: 'マガモ', r: 0, area: 2, note: '冬に北の国から渡ってくる。つやつやの緑の頭は、オスのしるし。' },
    { id: 'kaitsuburi', name: 'カイツブリ', r: 0, area: 2, note: 'もぐるのがとても得意。水草を集めて、水に浮かぶ巣をつくる。' },
    { id: 'yoshikiri', name: 'オオヨシキリ', r: 1, area: 2, note: 'ヨシの茎にとまり、「ギョギョシ」とにぎやかに歌う夏の鳥。' },
    { id: 'ooban', name: 'オオバン', r: 1, area: 2, note: '真っ黒な体に白いくちばし。足の指には、泳ぐためのひれがある。' },
    { id: 'ohakucho', name: 'オオハクチョウ', r: 2, area: 2, note: '冬になると、家族で北の国から渡ってくる。くちばしの黄色が目じるし。' },
    { id: 'kounotori', name: 'コウノトリ', r: 3, area: 2, note: '声のかわりに、くちばしをカタカタ鳴らす。一度は日本の空から姿を消した。' },
    { id: 'tageri', name: 'タゲリ', r: 1, area: 2, note: 'ぴんと立ったかんむりと、緑に光る翼。「ミュウ」と子ネコのように鳴く。' },
    { id: 'seitakashigi', name: 'セイタカシギ', r: 2, area: 2, note: 'すらりと長いピンク色の足で、浅い水の中を歩いてえさをさがす。' },
    { id: 'manazuru', name: 'マナヅル', r: 3, area: 2, note: '目のまわりが赤いツル。冬になると、鹿児島県の出水などに渡ってくる。' },
    { id: 'aosagibi', name: 'あおさぎび', r: 4, area: 2, note: '日本の昔話に出てくるサギ。夜になると、体が青白く光るという。' },
    // ゆきやま
    { id: 'uso', name: 'ウソ', r: 0, area: 3, note: '「フィー」と口笛のように鳴く。名前も、口笛をさす昔の言葉から。' },
    { id: 'hoshigarasu', name: 'ホシガラス', r: 0, area: 3, note: '体の白い点が星のよう。ハイマツの実をあちこちにたくわえる。' },
    { id: 'kikuitadaki', name: 'キクイタダキ', r: 1, area: 3, note: '日本でいちばん小さな鳥のなかま。頭に菊の花びらのような黄色い羽。' },
    { id: 'ginzanmashiko', name: 'ギンザンマシコ', r: 2, area: 3, note: '雪の似合う赤い鳥。北国の高い山で、ハイマツの実を食べる。' },
    { id: 'kumagera', name: 'クマゲラ', r: 2, area: 3, note: '日本でいちばん大きなキツツキ。真っ黒な体に、赤いぼうし。' },
    { id: 'shirofukuro', name: 'シロフクロウ', r: 3, area: 3, note: '北極のまわりでくらす、雪のように白いフクロウ。昼間も活動する。' },
    { id: 'iwahibari', name: 'イワヒバリ', r: 0, area: 3, note: '高い山の岩場でくらす。人をあまりこわがらず、近くまで来ることもある。' },
    { id: 'benihiwa', name: 'ベニヒワ', r: 1, area: 3, note: 'おでこの赤が目じるし。冬に群れで北の国から渡ってくる、小さな鳥。' },
    { id: 'oowashi', name: 'オオワシ', r: 3, area: 6, note: '翼を広げると2メートルをこえる、日本で見られる最大級のワシ。大きな黄色いくちばし。' },
    { id: 'kankucho', name: 'かんくちょう', r: 4, area: 3, note: '雪山にすむという伝説の鳥。寒い夜は「明日こそ巣をつくろう」と鳴き、朝には忘れてしまう。' },
    // みなみのしま
    { id: 'shirogashira', name: 'シロガシラ', r: 0, area: 4, note: '沖縄の町や畑でおなじみ。頭の後ろの白い羽が目じるし。' },
    { id: 'kinbato', name: 'キンバト', r: 1, area: 4, note: '南の島の森を歩く小さなハト。翼が緑色にきらきら光る。' },
    { id: 'akahige', name: 'アカヒゲ', r: 1, area: 4, note: '南の島の歌い手。学名は、コマドリと取りちがえて「コマドリ」とつけられた。' },
    { id: 'akashobin', name: 'アカショウビン', r: 2, area: 4, note: '火のように赤いカワセミのなかま。「キョロロロー」と森にひびく。' },
    { id: 'rurikakesu', name: 'ルリカケス', r: 2, area: 4, note: '奄美大島とそのまわりにだけすむ、るり色と栗色の鳥。' },
    { id: 'konohazuku', name: 'リュウキュウコノハズク', r: 2, area: 4, note: '南の島の夜に「コホッ、コホッ」と鳴く、小さなフクロウ。昼は木の葉のかげでねむる。' },
    { id: 'yanbarukuina', name: 'ヤンバルクイナ', r: 3, area: 4, note: '沖縄島の北の森にだけすむ。ほとんど飛べず、すばやく走る。' },
    { id: 'shiroharakuina', name: 'シロハラクイナ', r: 0, area: 4, note: '沖縄では道ばたでも見かける。短い尾をぴくぴくさせて歩く。' },
    { id: 'sankocho', name: 'サンコウチョウ', r: 2, note: '「ツキヒホシ、ホイホイホイ」と鳴くので「三光鳥」。オスは尾がとても長い。' },
    { id: 'kanmuriwashi', name: 'カンムリワシ', r: 3, area: 4, note: '石垣島と西表島にすむワシ。興奮すると、頭の羽がかんむりのように開く。' },
    { id: 'rokku', name: 'ロックちょう', r: 4, area: 4, note: '「千夜一夜物語」に出てくる、とても大きな鳥。ゾウをつかんで飛ぶという。' },
    // ことりのへや
    { id: 'sekisei', name: 'セキセイインコ', r: 0, area: 5, note: 'ふるさとはオーストラリアの草原。大きな群れでくらす。人の言葉をまねる鳥もいる。' },
    { id: 'buncho', name: 'ブンチョウ', r: 0, area: 5, note: 'ふるさとはインドネシアの島。日本では江戸時代から飼われ、「手のり文鳥」でおなじみ。' },
    { id: 'jushimatsu', name: 'ジュウシマツ', r: 0, area: 5, note: '人に飼われるなかで生まれた鳥で、野生にはいない。仲よく寄りそってねむる。' },
    { id: 'kinkacho', name: 'キンカチョウ', r: 1, area: 5, note: 'ほおのオレンジ色はオスのしるし。若いオスは、父親の歌を手本にして歌をおぼえる。' },
    { id: 'kanaria', name: 'カナリア', r: 1, area: 5, note: '歌の名手。名前は、先祖の鳥がすむ大西洋のカナリア諸島から。' },
    { id: 'kozakura', name: 'コザクラインコ', r: 1, area: 5, note: 'ふるさとはアフリカ南西部。メスは、巣の材料を腰の羽にはさんで運ぶ。' },
    { id: 'okame', name: 'オカメインコ', r: 2, area: 5, note: '名前はインコでも、オウムのなかま。冠羽の立て方で、気持ちがわかる。' },
    { id: 'kyukancho', name: 'キュウカンチョウ', r: 2, area: 5, note: '人の声まねがとてもじょうず。目の下から後ろ頭へ、黄色いひだがある。' },
    { id: 'koganemekishiko', name: 'コガネメキシコインコ', r: 1, area: 5, note: '太陽のような黄色とオレンジ色のインコ。名前に「メキシコ」とつくが、ふるさとは南アメリカの北東部。' },
    { id: 'shiroharainko', name: 'シロハラインコ', r: 2, area: 5, note: 'ふるさとはアマゾンの森。あそぶのが大好きで、あおむけにころがったり、ぴょんぴょんはねたりする。' },
    { id: 'haiiroeboshi', name: 'ハイイロエボシドリ', r: 2, area: 5, note: 'アフリカのサバンナの鳥。「グワァーイ」という声が英語の「go away（あっちへ行け）」に聞こえるので、英名は「ゴーアウェイバード」。' },
    { id: 'yomu', name: 'ヨウム', r: 3, area: 5, note: 'アフリカの森にすむ、かしこい鳥。色や数を言葉で答えた「アレックス」が有名。' },
    { id: 'kibatan', name: 'キバタン', r: 3, area: 5, note: 'オーストラリアなどにすむ大きなオウム。黄色い冠羽を、おうぎのように広げる。' },
    { id: 'aoitori', name: 'あおいとり', r: 4, area: 5, note: '遠くまでさがしに行った幸せの青い鳥は、家の中にいた。メーテルリンクの劇のお話。' },
    // きたのうみ
    { id: 'oosegro', name: 'オオセグロカモメ', r: 0, area: 6, note: '北の海辺でいちばんよく見る大きなカモメ。くちばしの赤い点を、ひながつついてごはんをねだる。' },
    { id: 'hojirogamo', name: 'ホオジロガモ', r: 0, area: 6, note: 'ほおの白い丸が目じるし。飛ぶと、翼が「ヒュルヒュル」と笛のように鳴る。' },
    { id: 'shinorigamo', name: 'シノリガモ', r: 1, area: 6, note: '波のあらい岩場が好きなカモ。北日本の山の川で巣をつくるものもいる。' },
    { id: 'himeu', name: 'ヒメウ', r: 1, area: 6, note: '日本でいちばん小さなウ。体は黒く、光があたると緑や紫につやめく。' },
    { id: 'koorigamo', name: 'コオリガモ', r: 2, area: 6, note: '「アオッ、アオナ」と陽気に鳴く。深くもぐるのが得意で、オスは尾がとても長い。' },
    { id: 'keimafuri', name: 'ケイマフリ', r: 2, area: 6, note: '名前はアイヌ語の「足が赤い」から。目のまわりの白いもようが目じるし。' },
    { id: 'umigarasu', name: 'ウミガラス', r: 3, area: 6, note: '「オロローン」と鳴くので、オロロン鳥ともよばれる。日本で巣をつくるのは、北海道の天売島だけ。' },
    { id: 'ojirowashi', name: 'オジロワシ', r: 3, area: 6, note: '白い尾をもつ大きなワシ。冬の海で、流氷にとまって魚をねらう。' },
    { id: 'furi', name: 'フリ', r: 4, area: 6, note: 'アイヌの物語に出てくる、とほうもなく大きな鳥。片ほうの翼だけで七里もあるという。' },
    // まち
    { id: 'mukudori', name: 'ムクドリ', r: 0, area: 7, note: 'オレンジ色のくちばしと足。夕方になると大きな群れで、街路樹に集まってねむる。' },
    { id: 'hiyodori', name: 'ヒヨドリ', r: 0, area: 7, note: '「ヒーヨ、ヒーヨ」とよく通る声。花のみつやくだものなど、あまいものに目がない。' },
    { id: 'jobitaki', name: 'ジョウビタキ', r: 1, area: 7, note: '秋に北の国から渡ってくる。「ヒッヒッ、カッカッ」の声が、火打ち石の音に似ている。' },
    { id: 'kawarahiwa', name: 'カワラヒワ', r: 1, area: 7, note: '「キリリコロロ、ビーン」と鳴く。翼の黄色いもようが目じるしで、ヒマワリの種が好き。' },
    { id: 'wakake', name: 'ワカケホンセイインコ', r: 2, area: 7, note: 'もとはインドやスリランカの鳥。飼われていたものがにげて、東京などの町で群れてくらす。' },
    { id: 'aobazuku', name: 'アオバズク', r: 2, area: 7, note: '青葉のころに南から渡ってくる小さなフクロウ。町の神社の、大きな木のうろで子育てする。' },
    { id: 'chogenbo', name: 'チョウゲンボウ', r: 3, area: 7, note: '空中の一点で止まって、えものをさがす小さなハヤブサ。橋やビルのすきまに巣をつくる。' },
    { id: 'hayabusa', name: 'ハヤブサ', r: 3, area: 7, note: 'えものをめがけて急降下すると、時速300キロをこえる。高いビルを、がけのかわりに使うことも。' },
    { id: 'yatagarasu', name: 'やたがらす', r: 4, area: 7, note: '日本の神話に出てくる三本足のカラス。山でまよった神武天皇に、道をしめしたという。' },

    // のはら
    { id: 'hibari', name: 'ヒバリ', r: 0, area: 8, note: '春の空高くまいあがり、長いあいださえずりつづける。頭の短いかんむりが目じるし。' },
    { id: 'hoojiro', name: 'ホオジロ', r: 0, area: 8, note: 'さえずりは「一筆啓上つかまつりそうろう」と聞きなされる。ほおの白が目じるし。' },
    { id: 'mozu', name: 'モズ', r: 1, area: 8, note: 'ほかの鳥の声をまねるのがじょうず。つかまえた虫を枝にさす「はやにえ」をつくる。' },
    { id: 'tsugumi', name: 'ツグミ', r: 1, area: 8, note: '秋に北の国から渡ってくる。とことこ走っては立ち止まり、胸をはる。' },
    { id: 'kiji', name: 'キジ', r: 2, area: 8, note: '日本の国鳥。オスは「ケーン」と鳴き、翼をはげしく打ち鳴らす。' },
    { id: 'kakkou', name: 'カッコウ', r: 2, area: 8, note: '「カッコウ」と自分の名前を鳴く。ほかの鳥の巣に、こっそりたまごを産む。' },
    { id: 'komimizuku', name: 'コミミズク', r: 3, area: 8, note: '冬の草原に渡ってくるフクロウ。まだ明るいうちから、低くとんでネズミをさがす。' },
    { id: 'shimaaoji', name: 'シマアオジ', r: 3, area: 8, note: '夏の北海道の草原にくる黄色い小鳥。とても数がへり、いまでは出会うのがむずかしい。' },
    { id: 'kinkei', name: 'きんけい', r: 4, area: 8, note: '塚の中にうまっているという、金のニワトリ。元日の朝に鳴き声が聞こえるという。' },

    // たにがわ
    { id: 'kisekirei', name: 'キセキレイ', r: 0, area: 9, note: 'おなかの黄色いセキレイ。長い尾を上下にふりながら、川の石をわたり歩く。' },
    { id: 'kawagarasu', name: 'カワガラス', r: 0, area: 9, note: 'チョコレート色の小鳥。速い流れにもぐって、川底を歩き、虫をつかまえる。' },
    { id: 'misosazai', name: 'ミソサザイ', r: 1, area: 9, note: '10センチほどの小さな体で、おどろくほど大きな声でさえずる。短い尾をぴんと立てる。' },
    { id: 'ooruri', name: 'オオルリ', r: 1, area: 9, note: '谷川の高いこずえで、すんだ声でさえずる。あざやかなるり色なのはオス。' },
    { id: 'komadori', name: 'コマドリ', r: 2, area: 9, note: '「ヒンカラカラ」という声が、馬のいななきに似ているので「駒鳥」。' },
    { id: 'yamasemi', name: 'ヤマセミ', r: 2, area: 9, note: '白黒のまだらと、ぼさぼさのかんむり。カワセミよりずっと大きく、川魚をとる。' },
    { id: 'kumataka', name: 'クマタカ', r: 3, area: 9, note: '深い山の森にすむ大きなタカ。幅の広い翼で、木のあいだをじょうずに飛ぶ。' },
    { id: 'shimafukuro', name: 'シマフクロウ', r: 3, area: 9, note: '北海道の川ぞいの森で魚をとる、世界最大級のフクロウ。アイヌの人々は、村を守る神とうやまった。' },
    { id: 'nue', name: 'ぬえ', r: 4, area: 9, note: '夜の森で「ヒョー、ヒョー」と鳴き、都の人をこわがらせた怪しい鳥。声の正体はトラツグミだという。' },
  ];
  const AREAS = ['さとやま', 'うみべ', 'しつげん', 'ゆきやま', 'みなみのしま', 'ことりのへや', 'きたのうみ', 'まち', 'のはら', 'たにがわ'], AREA_BASE = [1, 40, 80, 150, 280, 480, 700, 1000, 1400, 1900], areaOf = (x) => x.area || 0;
  const baseOf = (id) => RARITY[BY_ID[id].r].base * AREA_BASE[areaOf(BY_ID[id])];
  const BY_ID = Object.fromEntries(SPECIES.map((s) => [s.id, s]));

  const EGGS = [
    { id: 'futsu', name: 'ふつうのたまご', cost: 30, grow: 1.2, time: 20, odds: [75, 23, 2, 0], color: '#f4ead6', spot: '#b98d5e' },
    { id: 'mori', name: 'もりのたまご', cost: 5000, grow: 1.28, time: 180, odds: [12, 60, 27, 1], color: '#b9dba6', spot: '#4f8a4a' },
    { id: 'sora', name: 'そらのたまご', cost: 1e6, grow: 1.34, time: 900, odds: [0, 20, 62, 18], color: '#a9d8f2', spot: '#3c7fb5' },
    { id: 'niji', name: 'にじのたまご', legend: true, cost: 2e8, grow: 1.24, time: 3600, odds: [0, 0, 35, 65], color: '#f7c3d6', spot: '#8b6fd0' },
    { id: 'shio', name: 'しおかぜのたまご', area: 1, cost: 1e9, grow: 1.18, time: 1800, odds: [44, 40, 15, 1], color: '#d5ecee', spot: '#5b93a5' },
    { id: 'oki', name: 'おきのたまご', legend: true, area: 1, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#5d8fc4', spot: '#e9f3fa' },
    { id: 'numa', name: 'あさつゆのたまご', area: 2, cost: 1e9, grow: 1.18, time: 2400, odds: [40, 34, 19, 7], color: '#dfe8b8', spot: '#7f9a4e' },
    { id: 'tsuki', name: 'つきよのたまご', legend: true, area: 2, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#4f5f96', spot: '#f3e9a8' },
    { id: 'yuki', name: 'こなゆきのたまご', area: 3, cost: 1e9, grow: 1.18, time: 2700, odds: [40, 26, 26, 8], color: '#f2f7fb', spot: '#9db8d6' },
    { id: 'aurora', name: 'オーロラのたまご', legend: true, area: 3, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#7fd6c2', spot: '#b08be0' },
    { id: 'minami', name: 'たいようのたまご', area: 4, cost: 1e9, grow: 1.18, time: 3000, odds: [34, 34, 24, 8], color: '#ffd9a0', spot: '#e2703a' },
    { id: 'sango', name: 'サンゴのたまご', legend: true, area: 4, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f58f86', spot: '#fff0e2' },
    { id: 'watage', name: 'わたげのたまご', area: 5, cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#fbeecb', spot: '#8cc06a' },
    { id: 'shiawase', name: 'しあわせのたまご', legend: true, area: 5, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#7db8f0', spot: '#fff3b0' },
    { id: 'ryuhyo', name: 'りゅうひょうのたまご', area: 6, cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#dcebf2', spot: '#4f7fa8' },
    { id: 'hokuto', name: 'ほくとせいのたまご', legend: true, area: 6, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#27406b', spot: '#ffe9a3' },
    { id: 'machi', name: 'まちかどのたまご', area: 7, cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#d9cfc4', spot: '#c9654a' },
    { id: 'asahi', name: 'あさひのたまご', legend: true, area: 7, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f3a03c', spot: '#2b2833' },
    { id: 'tsukushi', name: 'つくしのたまご', area: 8, cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#e6d9a8', spot: '#7d9a45' },
    { id: 'kogane', name: 'こがねのたまご', legend: true, area: 8, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#f2c230', spot: '#c4452f' },
    { id: 'seseragi', name: 'せせらぎのたまご', area: 9, cost: 1e9, grow: 1.18, time: 3300, odds: [40, 34, 19, 7], color: '#c6e4da', spot: '#4f8a80' },
    { id: 'tsukiyo', name: 'ほたるのたまご', legend: true, area: 9, cost: 5e9, grow: 1.22, time: 3600, odds: [0, 24, 46, 30], color: '#3b3663', spot: '#e6d58e' },
  ];
  const EGG_BY_ID = Object.fromEntries(EGGS.map((e) => [e.id, e]));
  const LEGEND_WEIGHT = 20;

  const FACILITIES = [
    { id: 'feeder', name: 'えさ台', cost: 150, grow: 3, max: 40, text: (l) => `木の実の集まり ×${(1.2 ** l).toFixed(2)}` },
    ...AREAS.slice(1).map((n, i) => ({ id: 'feeder' + (i + 2), name: n + 'のえさ台', area: i + 1, cost: 2e8, grow: 2.2, max: 30, text: (l) => `${n}の鳥の木の実 ×${(1.2 ** l).toFixed(2)}` })),
    { id: 'bath', name: '水あび場', cost: 60, grow: 2, max: 25, text: (l) => `なでるたびに、毎秒ぶんの${10 + l * 5}%` },
    { id: 'warm', name: 'ひだまりの巣', cost: 400, grow: 2.4, max: 15, text: (l) => `たまごをあたためる時間 −${Math.round((1 - 0.92 ** l) * 100)}%` },
    { id: 'nest', name: '巣をふやす', cost: 2500, grow: 40, max: 2, text: (l) => `場所ごとに${1 + l}こまであたためられる` },
    { id: 'lantern', name: '夜のあかり', cost: 800, grow: 2.6, max: 10, text: (l) => `留守のあいだ ${4 + l * 2}時間ぶんまで集める` },
  ];
  /* ミニゲーム。full 点で、木の実5分ぶんのごほうびが満額になる */
  const PLAYS = [
    { id: 'nuts', name: '木の実キャッチ', note: '落ちてくる木の実を、かごで受けとめる', full: 50, bird: null },
    { id: 'sky', name: 'ツバメの空の旅', note: '虫を食べながら、木をよけて飛ぶ', full: 800, bird: 'tsubame' },
    { id: 'puff', name: 'おしくらことり', note: '同じ鳥をくっつけて、大きな鳥にそだてる', full: 1500, bird: null, solo: true }, // solo: 遊ぶ鳥をえらばない
  ];
  const PLAY_BY_ID = Object.fromEntries(PLAYS.map((p) => [p.id, p]));
  const PLAY_SEC = 300;

  const FAC_BY_ID = Object.fromEntries(FACILITIES.map((f) => [f.id, f]));

  const TIP_MAX = 3;
  const YOUNG = 5, ADULT = 15, STAR_MAX = 20;

  const VOLUME = 50; // 音量のはじめの値
  function newState(now) {
    return {
      v: 1, nuts: 0, totalEarned: 0,
      feathers: 0,          // 廃止した「わたり」で得た虹の羽。もう増えないが、もっている人の効果は残す
      birds: {},            // id -> { lv }   いまの庭にいる鳥
      dex: {},              // id -> かえした回数
      bought: {},           // たまごごとの購入数
      fac: {},
      nests: [{ egg: 'futsu', left: 5, total: 5 }],
      play: { best: {} },   // ミニゲームの最高点
      keep: 0,              // 自動ごはんが使わずに残しておく、ミニゲームのごほうび
      full: {},             // id -> なでた回数（ごきげんのゲージが満ちた回数）
      swipeTip: 0,          // 「横にはらう」のお手本を見せた回数。一度はらったら TIP_MAX
      areaSeen: 1,          // 開いた知らせを見た場所の数（1は庭だけ）
      auto: false, sound: VOLUME, bgm: VOLUME, last: now, // sound（鳥の声）と bgm は音量。0〜100
    };
  }

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const num = (v, max) => (typeof v === 'number' && isFinite(v) && v > 0 ? Math.min(v, max || 1e300) : 0);
  const int = (v, max) => Math.floor(num(v, max));

  /* 保存データを読む。壊れた値や知らない項目は捨てる。 */
  function sanitize(raw, now) {
    if (!raw || typeof raw !== 'object' || raw.v !== 1) return null;
    const s = newState(now), obj = (o) => (o && typeof o === 'object' ? o : {});
    for (const k of ['nuts', 'totalEarned']) s[k] = num(raw[k]);
    s.feathers = int(raw.feathers);
    for (const sp of SPECIES) {
      const n = int(obj(raw.dex)[sp.id], 1e9); if (n) s.dex[sp.id] = n;
      const pt = raw.full ? int(obj(raw.full)[sp.id], 1e9) : int(num(obj(raw.pats)[sp.id], 1e9) / 25); if (pt) s.full[sp.id] = pt; // pats は手を動かした回数だったころの記録。25回で1回ぶん
      const b = obj(raw.birds)[sp.id];
      if (b) { s.birds[sp.id] = { lv: Math.max(1, int(b.lv, 5000)) }; s.dex[sp.id] = s.dex[sp.id] || 1; }
    }
    for (const e of EGGS) s.bought[e.id] = int(obj(raw.bought)[e.id], 1000);
    for (const f of FACILITIES) s.fac[f.id] = int(obj(raw.fac)[f.id], f.max);
    s.nests = (Array.isArray(raw.nests) ? raw.nests : []).filter((n) => n && has(EGG_BY_ID, n.egg))
      .filter((n, i, all) => all.slice(0, i).filter((m) => sameArea(m, n)).length < nestCount(s))
      .map((n) => { const total = num(n.total, 3600) || EGG_BY_ID[n.egg].time; return { egg: n.egg, total, left: num(n.left, total) }; });
    const pl = obj(raw.play);
    for (const p of PLAYS) s.play.best[p.id] = int(obj(pl.best)[p.id], 1e9);
    s.keep = num(raw.keep, s.nuts); s.swipeTip = int(raw.swipeTip, TIP_MAX); s.areaSeen = Math.max(1, int(raw.areaSeen, AREAS.length) || (raw.seaSeen === true ? 2 : 1)); s.auto = raw.auto === true; for (const k of ['sound', 'bgm']) s[k] = typeof raw[k] === 'number' ? int(raw[k], 100) : raw[k] === false ? 0 : VOLUME; // 前はオン・オフだけだった
    s.last = num(raw.last) || now;
    return s;
  }

  const facLv = (s, id) => s.fac[id] || 0;
  const nestCount = (s) => 1 + facLv(s, 'nest'); // 場所ごとの巣の数
  const nestArea = (n) => areaOf(EGG_BY_ID[n.egg]), sameArea = (a, b) => nestArea(a) === nestArea(b);
  const nestFree = (s, area) => nestCount(s) - s.nests.filter((n) => nestArea(n) === area).length;
  const stars = (s, id) => Math.min(STAR_MAX, Math.max(0, (s.dex[id] || 0) - 1));
  const stage = (lv) => (lv >= ADULT ? 2 : lv >= YOUNG ? 1 : 0);
  const globalMult = (s) => 1.2 ** facLv(s, 'feeder') * (1 + 0.05 * s.feathers);
  const levelPower = (lv) => lv * 1.5 ** Math.floor(lv / 10);
  function birdRate(s, id) {
    const b = s.birds[id]; if (!b) return 0;
    const h = areaOf(BY_ID[id]);
    // まだ開いていない場所の鳥（前はさとやまにいた鳥）は、開くまで、さとやまの鳥と同じだけ集める
    return baseOf(id) / (areaOpen(s, h) ? 1 : AREA_BASE[h]) * levelPower(b.lv) * (1 + 0.25 * stars(s, id)) * globalMult(s) * (h ? 1.2 ** facLv(s, 'feeder' + (h + 1)) : 1);
  }
  const rate = (s) => Object.keys(s.birds).reduce((a, id) => a + birdRate(s, id), 0);
  const tapValue = (s) => 1 + rate(s) * (0.1 + 0.05 * facLv(s, 'bath'));

  const petValue = (s) => tapValue(s) * 20; // じっくりなでて、ごきげんが満ちたとき

  /* なでた回数で決まる、なつき度 */
  const BONDS = [[0, 'はじめまして'], [2, 'なれてきた'], [8, 'なかよし'], [20, 'だいすき'], [50, 'しんゆう']];
  function bond(s, id) {
    const n = s.full[id] || 0; let lv = 0; while (lv < BONDS.length - 1 && n >= BONDS[lv + 1][0]) lv++;
    const next = BONDS[lv + 1]; return { n, lv, name: BONDS[lv][1], next: next ? { left: next[0] - n, name: next[1] } : null };
  }
  /* ゲージが満ちるまで、1回なでた。なつき度が上がったら up が true */
  function pat(s, id) { const a = bond(s, id).lv; s.full[id] = (s.full[id] || 0) + 1; const b = bond(s, id); return { ...b, up: b.lv > a }; }

  function earn(s, n) { s.nuts += n; s.totalEarned += n; }

  const playOpen = (s, id) => (PLAY_BY_ID[id].bird ? !!s.birds[PLAY_BY_ID[id].bird] : Object.keys(s.birds).length > 0);
  /* ミニゲームが終わったとき。遊ぶたびに、点に合わせたごほうびがもらえる */
  function playEnd(s, id, score) {
    const before = s.play.best[id] || 0, isBest = score > before; if (isBest) s.play.best[id] = score;
    let prize = 0;
    if (score > 0) {
      prize = Math.ceil(rate(s) * PLAY_SEC * Math.min(1, score / PLAY_BY_ID[id].full)); earn(s, prize); s.keep = Math.min(s.keep, s.nuts - prize) + prize;
    }
    return { prize, isBest, best: s.play.best[id] || 0 };
  }

  const FEED_GROW = 1.23;
  const feedOne = (s, id) => 10 * baseOf(id) ** 1.2 * FEED_GROW ** (s.birds[id].lv - 1);
  /* want: 回数 または 'max'。{ n, cost } を返す */
  function feedPlan(s, id, want) {
    const c = feedOne(s, id);
    let n = want;
    if (want === 'max') n = Math.max(1, Math.floor(Math.log(s.nuts * (FEED_GROW - 1) / c + 1) / Math.log(FEED_GROW) + 1e-9));
    const total = () => (n === 1 ? c : c * (FEED_GROW ** n - 1) / (FEED_GROW - 1));
    while (want === 'max' && n > 1 && total() > s.nuts) n--; // 端数の誤差で足りなくならないように
    return { n, cost: total() };
  }
  function feed(s, id, want) {
    if (!s.birds[id]) return false;
    const p = feedPlan(s, id, want);
    if (p.cost > s.nuts) return false;
    s.nuts -= p.cost; s.birds[id].lv += p.n; return true;
  }

  const areaOpen = (s, area) => !area || !!s.dex.houou;
  const eggCost = (s, id) => EGG_BY_ID[id].cost * EGG_BY_ID[id].grow ** (s.bought[id] || 0);
  const eggTime = (s, id) => EGG_BY_ID[id].time * 0.92 ** facLv(s, 'warm');
  function buyEgg(s, id) {
    const c = eggCost(s, id);
    if (!areaOpen(s, areaOf(EGG_BY_ID[id])) || nestFree(s, areaOf(EGG_BY_ID[id])) < 1 || c > s.nuts) return false;
    s.nuts -= c; s.bought[id] = (s.bought[id] || 0) + 1;
    const t = eggTime(s, id); s.nests.push({ egg: id, left: t, total: t }); return true;
  }
  /* その場所の、ほかの鳥すべてに出会うと、伝説の鳥がうまれるようになる。さとやまは、鳥がふえても14種でよい */
  const LEGEND_NEED = { 0: 14 };
  const legendReady = (s, area) => { const all = SPECIES.filter((x) => x.r < 4 && areaOf(x) === area); return all.filter((x) => s.dex[x.id]).length >= (LEGEND_NEED[area] || all.length); };
  const oddsOf = (s, eggId) => {
    const o = [...EGG_BY_ID[eggId].odds, EGG_BY_ID[eggId].legend && legendReady(s, areaOf(EGG_BY_ID[eggId])) ? LEGEND_WEIGHT : 0];
    const t = o.reduce((a, b) => a + b, 0); return o.map((x) => x / t);
  };
  function hatch(s, i, rnd) {
    const n = s.nests[i]; if (!n || n.left > 0) return null;
    rnd = rnd || Math.random;
    let x = rnd(), r = 0; const o = oddsOf(s, n.egg);
    while (r < o.length - 1 && (x -= o[r]) >= 0) r++;
    while (!o[r]) r--;
    // まだ出会っていない鳥は出やすくする
    const pool = SPECIES.filter((p) => p.r === r && areaOf(p) === areaOf(EGG_BY_ID[n.egg])).map((p) => ({ p, w: s.dex[p.id] ? 1 : 3 }));
    let y = rnd() * pool.reduce((a, b) => a + b.w, 0), k = 0;
    while (k < pool.length - 1 && (y -= pool[k].w) >= 0) k++;
    const id = pool[k].p.id, isNew = !s.dex[id], joined = !s.birds[id];
    s.nests.splice(i, 1); s.dex[id] = (s.dex[id] || 0) + 1;
    if (joined) s.birds[id] = { lv: 1 };
    return { id, isNew, joined, stars: stars(s, id) };
  }

  const facCost = (s, id) => FAC_BY_ID[id].cost * FAC_BY_ID[id].grow ** facLv(s, id);
  function buyFac(s, id) {
    const c = facCost(s, id);
    if (!areaOpen(s, areaOf(FAC_BY_ID[id])) || facLv(s, id) >= FAC_BY_ID[id].max || c > s.nuts) return false;
    s.nuts -= c; s.fac[id] = facLv(s, id) + 1; return true;
  }

  const offlineCap = (s) => (4 + 2 * facLv(s, 'lantern')) * 3600;
  /* now まで時間を進める。{ elapsed, gained } を返す */
  function advance(s, now) {
    const elapsed = Math.max(0, (now - s.last) / 1000);
    s.last = now;
    const gained = rate(s) * Math.min(elapsed, offlineCap(s));
    earn(s, gained);
    for (const n of s.nests) n.left = Math.max(0, n.left - elapsed);
    s.keep = Math.min(s.keep, s.nuts); // 自分で使ったぶんは減らす
    if (s.auto) {
      for (let i = 0; i < 30; i++) {
        const ids = Object.keys(s.birds).filter((id) => areaOpen(s, areaOf(BY_ID[id]))); if (!ids.length) break; // まだ開いていない場所の鳥にはあげない
        const id = ids.reduce((a, b) => (feedOne(s, b) < feedOne(s, a) ? b : a));
        if (feedOne(s, id) > (s.nuts - s.keep) * 0.1) break; // ごほうびを除いた貯金の、1割までしか使わない
        feed(s, id, 1);
      }
    }
    return { elapsed, gained };
  }

  /* ゲーム内の時間帯。1日が6分で、朝から始まる。[呼び名, 秒数] */
  const DAY = [['asa', 80], ['hiru', 130], ['yu', 60], ['yoru', 90]], DAY_SEC = 360;
  function dayPhase(ms) { let t = (ms / 1000) % DAY_SEC, i = 0; while (t >= DAY[i][1]) t -= DAY[i++][1]; return DAY[i][0]; }

  /* 図鑑の検索。ひらがなとカタカナ、全角と半角のちがいは気にしない。空白で区切ると、すべてに合うものだけ */
  const plain = (t) => t.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96));
  function finder(q) { const words = plain(q).split(/\s+/).filter(Boolean); return (...texts) => words.every((w) => texts.some((t) => plain(t).includes(w))); }

  const UNITS = ['', '万', '億', '兆', '京', '垓', '秭', '穣', '溝', '澗', '正', '載', '極'];
  function fmt(n) {
    if (n < 10000) return n < 10 && n % 1 > 0.05 ? n.toFixed(1) : String(Math.floor(n));
    let i = Math.min(UNITS.length - 1, Math.floor(Math.log10(n) / 4 + 1e-12));
    const x = n / 10000 ** i;
    if (x >= 10000) return n.toExponential(2).replace('+', '');
    const d = x >= 1000 ? 0 : x >= 100 ? 1 : 2, m = 10 ** d;
    return (Math.floor(x * m) / m).toFixed(d) + UNITS[i];
  }
  function fmtTime(sec) {
    sec = Math.ceil(sec);
    const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60;
    return h ? `${h}時間${m}分` : m ? `${m}分${s}秒` : `${s}秒`;
  }

  const Core = { finder, TIP_MAX, VOLUME, RARITY, AREAS, areaOf, areaOpen, SPECIES, BY_ID, EGGS, EGG_BY_ID, FACILITIES, YOUNG, ADULT, STAR_MAX, newState, sanitize, facLv, nestCount, nestArea, nestFree,
    stars, stage, birdRate, rate, tapValue, petValue, BONDS, bond, pat, earn, feedPlan, feed, eggCost, eggTime, buyEgg, oddsOf, hatch, facCost, buyFac,
    PLAYS, PLAY_BY_ID, playOpen, playEnd, offlineCap, advance, DAY_SEC, dayPhase, fmt, fmtTime, legendReady };
  if (typeof module !== 'undefined' && module.exports) module.exports = Core; else root.Core = Core;
})(typeof window !== 'undefined' ? window : globalThis);
