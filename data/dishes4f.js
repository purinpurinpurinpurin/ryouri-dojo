// 料理カードの追加(電子レンジと火を使わない副菜15品)2026-12-30。分量と時間はサイトを見比べた目安。kcal・vegは見積もり
(function () {
const S = (at, dur, dev, kata, text, why) => { const d = dev === true ? 'fire' : dev === false ? null : dev; return { at, dur, dev: d, fire: d === 'fire', kata, text, why }; };
window.DISHES.push(
// ───────── 電子レンジ ─────────
{ id: 'kf_nasu_ponzu', name: 'なすのポン酢和え', type: 'side', tool: ['renji'], minutes: 14, kcal: 60, veg: 80, protein: false, heavy: false, base: null,
  ingredients: [['なす', '2本(160g)']],
  ratio: null, spoons: [['ポン酢', '大さじ1と1/2'], ['白すりごま', '大さじ1'], ['ごま油', '小さじ1']], cuts: [],
  steps: [S(0, 2, false, 'mise', 'なすのへたを落とし、縦半分に切る。切り口を合わせて元の形に戻し、1本ずつラップでぴったり包む', '包むと、なすの水分が湯気になって中まで蒸せる'),
    S(2, 3, 'renji', 'kaden', '電子レンジ600Wで3分。押してかたい所があれば30秒ずつ足す', 'なすは太さで時間が変わる。指で押してへこめば火が通っている'),
    S(5, 5, false, 'machi', '湯気に気をつけてラップを開き、5分おいて冷ます。その間に大きめの器でポン酢・ごま・ごま油を混ぜる', '冷ます間にたれができる。熱いままだと手でさわれない'),
    S(10, 4, false, 'mise', 'なすを食べやすい太さに手でさき、出た水けを軽くしぼって、たれと和える', '手でさくと切り口がでこぼこになり、たれがよくからむ')] }, // 参考: delishkitchen.tv, pref.nara.jp
{ id: 'kf_moyashi_gomazu', name: 'もやしのごま酢和え', type: 'side', tool: ['renji'], minutes: 11, kcal: 65, veg: 100, protein: false, heavy: false, base: null,
  ingredients: [['もやし', '1袋(200g)']],
  ratio: null, spoons: [['白すりごま', '大さじ2'], ['酢', '大さじ1'], ['醤油', '大さじ1'], ['砂糖', '小さじ1']], cuts: [],
  steps: [S(0, 2, false, 'mise', 'もやしを洗って水けを切り、耐熱容器に広げて、ふんわりラップをする', '平らに広げると、熱が同じように当たる'),
    S(2, 2, 'renji', 'kaden', '電子レンジ600Wで2分。まだ生っぽければ30秒ずつ足す', 'もやしは火の通りが早い。短めにするとシャキシャキが残る'),
    S(4, 5, false, 'awase_saki', 'ざるに広げて5分冷ます。その間にごま・酢・醤油・砂糖を器で混ぜる', '重ねずに広げると早く冷め、余熱でくたっとしない'),
    S(9, 2, false, 'mise', 'もやしの水けを手でしっかりしぼり、食べる直前にたれと和える', 'もやしは水が多い。しぼらないと味がうすまる')] }, // 参考: delishkitchen.tv, macaro-ni.jp, pref.kumamoto.jp
{ id: 'kf_kabocha_salad', name: 'かぼちゃサラダ', type: 'side', tool: ['renji'], minutes: 20, kcal: 135, veg: 105, protein: false, heavy: false, base: null,
  ingredients: [['かぼちゃ', '160g(小さめ1/4個)'], ['玉ねぎ', '1/4個'], ['ツナ缶(水煮)', '1缶(70g)']],
  ratio: null, spoons: [['マヨネーズ', '大さじ1'], ['塩こしょう', '少し']], cuts: ['usugiri', 'hitokuchi'],
  steps: [S(0, 6, false, 'kiru_matome', '玉ねぎを薄切りにして水にさらす。かぼちゃは種を取り、切り口を下にして置いて、2〜3cmの一口大に切る', '平らな面を下にするとぐらつかず、かたいかぼちゃも安全に切れる'),
    S(6, 4, 'renji', 'kaden', 'かぼちゃを耐熱容器に重ならないように並べ、水大さじ1をふる。ふんわりラップをして電子レンジ600Wで4分。竹串がすっと入らなければ30秒ずつ足す', '大きさをそろえて並べると、かたい所が残りにくい'),
    S(10, 2, false, 'mise', '残った水を捨て、熱いうちにフォークで粗くつぶす', '冷めるとかたくなって、つぶしにくい'),
    S(12, 5, false, 'machi', '広げて5分冷ます。その間に玉ねぎの水けをしぼり、ツナの汁を切る', '熱いままだとマヨネーズの油が分かれて、べたっとする'),
    S(17, 3, false, 'mise', '玉ねぎ・ツナ・マヨネーズを混ぜ、塩こしょうで味を整える', 'かぼちゃが甘いので、塩は味を見てから少しだけでいい')] }, // 参考: pref.nara.jp, city.ichikawa.lg.jp, delishkitchen.tv
{ id: 'kf_satsuma_salad', name: 'さつまいもサラダ', type: 'side', tool: ['renji'], minutes: 22, kcal: 240, veg: 25, protein: false, heavy: false, base: null,
  ingredients: [['さつまいも', '1本(200g)'], ['きゅうり', '1/2本'], ['ハム', '2枚']],
  ratio: null, spoons: [['マヨネーズ', '大さじ2'], ['塩', 'ひとつまみ(きゅうりにふる)'], ['こしょう', '少し']], cuts: ['ichou', 'usugiri'],
  steps: [S(0, 4, false, 'nagai_saki', 'さつまいもをよく洗い、皮つきのまま1cm厚さのいちょう切りにして水につける', '時間のかかるいもから始める。皮を残すと色がきれいで、むく手間もない'),
    S(4, 5, false, 'machi', '5分さらす。その間にきゅうりを薄切りにして塩をふり、ハムを1cm角に切る', '水にさらすと、いもの色が黒っぽくなりにくい'),
    S(9, 4, 'renji', 'kaden', 'いもの水を切って耐熱容器に入れ、水大さじ1をふる。ふんわりラップをして電子レンジ600Wで4分。竹串がすっと入らなければ30秒ずつ足す', '水が少しあると湯気で蒸されて、パサパサになりにくい'),
    S(13, 6, false, 'machi', '残った水を捨て、広げて6分冷ます。その間にきゅうりの水けをしっかりしぼる', 'いもが熱いとマヨネーズの油が分かれ、きゅうりもしんなりする'),
    S(19, 3, false, 'mise', '全部をマヨネーズとこしょうで和える。いもは半分くらい形を残す', '形が残っていると、ほくほくした食感を楽しめる')] }, // 参考: delishkitchen.tv, macaro-ni.jp, panasonic.jp
{ id: 'kf_broccoli_tuna', name: 'ブロッコリーとツナのマヨ和え', type: 'side', tool: ['renji'], minutes: 13, kcal: 125, veg: 100, protein: false, heavy: false, base: null,
  ingredients: [['ブロッコリー', '小1株(正味200g)'], ['ツナ缶(水煮)', '1缶(70g)']],
  ratio: null, spoons: [['マヨネーズ', '大さじ1と1/2'], ['醤油', '小さじ1']], cuts: [],
  steps: [S(0, 4, false, 'kiru_matome', 'ブロッコリーを小さめの房に分け、茎は皮を厚めにむいて薄く切る。水をためたボウルでふり洗いする', '房の中には汚れが入りやすい。大きさをそろえると火の通りもそろう'),
    S(4, 2, 'renji', 'kaden', '耐熱容器に入れて水大さじ1をふり、ふんわりラップをして電子レンジ600Wで2分。茎がかたければ30秒ずつ足す', 'ゆでないので、お湯を沸かす時間もコンロもいらない'),
    S(6, 5, false, 'machi', 'ざるにあけて5分冷ます。その間にツナの汁を切り、マヨネーズ・醤油と混ぜる', '水にとらずに冷ますと、水っぽくならない'),
    S(11, 2, false, 'mise', 'ブロッコリーの水けをキッチンペーパーでふき、ツナと和える', '房は水をかかえこむ。ふいておくと味がうすまらない')] }, // 参考: macaro-ni.jp, delishkitchen.tv
{ id: 'kf_horenso_shiraae', name: 'ほうれん草の白和え', type: 'side', tool: ['renji'], minutes: 17, kcal: 85, veg: 50, protein: false, heavy: false, base: null,
  ingredients: [['ほうれん草', '1/2束(100g)'], ['豆腐', '1/2丁(150g)']],
  ratio: null, spoons: [['白すりごま', '大さじ1'], ['砂糖', '小さじ2'], ['醤油', '小さじ1']], cuts: ['zaku'],
  steps: [S(0, 2, 'renji', 'kaden', '豆腐をキッチンペーパーで包んで耐熱皿にのせ、ラップをせずに電子レンジ600Wで2分', '温めると豆腐の水が早く抜ける。重しをして待たなくていい'),
    S(2, 3, false, 'machi', '豆腐を新しいペーパーで包み直して冷ます。その間にほうれん草の根元をよく洗い、ぬれたままラップで包む', '豆腐を冷ます間に次の準備をする。洗った水が湯気になる'),
    S(5, 2, 'renji', 'kaden', 'ほうれん草を電子レンジ600Wで1分30秒。茎がかたければ20秒ずつ足す', '短い時間なら、緑色と歯ごたえが残る'),
    S(7, 5, false, 'kiru_matome', 'すぐ水にとって3分さらす。水けをしぼって3cmのざく切りにし、もう一度しぼる', '水にさらすと、えぐみが抜ける。2回しぼると和えた後に水が出にくい'),
    S(12, 3, false, 'mise', '豆腐をボウルでなめらかになるまでつぶし、ごま・砂糖・醤油を混ぜる', '先に衣に味をつけておくと、むらなくからむ'),
    S(15, 2, false, 'mise', '食べる直前に、ほうれん草を衣と和える', '早く和えると水が出て、味がぼやける')] }, // 参考: buzzfeed.com, delishkitchen.tv, macaro-ni.jp
{ id: 'kf_okura_okaka', name: 'オクラのおかか和え', type: 'side', tool: ['renji'], minutes: 8, kcal: 20, veg: 40, protein: false, heavy: false, base: null,
  ingredients: [['オクラ', '1袋(8本くらい)'], ['かつお節', '小1袋(2〜3g)'], ['塩', '小さじ1/2(こする用。後で洗い流す)']],
  ratio: null, spoons: [['醤油', '小さじ1']], cuts: [],
  steps: [S(0, 3, false, 'mise', 'オクラに塩をまぶし、まな板の上でころがして洗い流す。へたの先を切り、つまようじで1本に2〜3か所穴をあける', '塩でこすると細かい毛が取れる。穴がないと、レンジの中で破裂することがある'),
    S(3, 1, 'renji', 'kaden', '耐熱皿に並べ、ふんわりラップをして電子レンジ600Wで1分。かたければ20秒ずつ足す', '小さい野菜はすぐ熱くなる。短めから始めると、くたっとしない'),
    S(4, 2, false, 'machi', '水にさっとさらして冷まし、水けをふく', '余熱を止めると、きれいな緑色が残る'),
    S(6, 2, false, 'mise', '斜め半分に切り、醤油とかつお節で和える', 'かつお節が水けと醤油を吸って、オクラにからみつく')] }, // 参考: macaro-ni.jp, delishkitchen.tv
{ id: 'kf_asupara_goma', name: 'アスパラのごま和え', type: 'side', tool: ['renji'], minutes: 10, kcal: 35, veg: 50, protein: false, heavy: false, base: null,
  ingredients: [['アスパラガス', '5本(100g)']],
  ratio: null, spoons: [['白すりごま', '大さじ1'], ['醤油', '小さじ1'], ['砂糖', '小さじ1/2']], cuts: [],
  steps: [S(0, 3, false, 'mise', 'アスパラの根元を1cm切り落とし、下から1/3の皮をピーラーでむく。4cmの長さの斜め切りにする', '根元の皮はかたくて、すじが口に残る'),
    S(3, 2, 'renji', 'kaden', '耐熱容器に入れて水大さじ1をふり、ふんわりラップをして電子レンジ600Wで1分30秒。太い所がかたければ20秒ずつ足す', '太さで時間が変わる。一番太い1切れで確かめると失敗しない'),
    S(5, 3, false, 'awase_saki', '水けを切って3分冷ます。その間にごま・醤油・砂糖を混ぜる', '冷ます間に衣ができるので、待つ時間がむだにならない'),
    S(8, 2, false, 'mise', '残った水けをふいて、衣と和える', '水けがあると、ごまが流れてからまない')] }, // 参考: delishkitchen.tv, macaro-ni.jp
{ id: 'kf_harusame_salad', name: '春雨サラダ', type: 'side', tool: ['renji'], minutes: 16, kcal: 175, veg: 35, protein: false, heavy: false, base: null,
  ingredients: [['春雨(乾燥)', '50g'], ['水', '400ml(もどす用)'], ['きゅうり', '1/2本'], ['にんじん', '2cm(20g)'], ['ハム', '2枚']],
  ratio: null, spoons: [['酢', '大さじ1と1/2'], ['醤油', '大さじ1'], ['砂糖', '小さじ2'], ['ごま油', '小さじ1'], ['いりごま', '小さじ1']], cuts: ['sengiri'],
  steps: [S(0, 2, false, 'mise', '深めの耐熱容器に春雨と水を入れ、春雨を水にしずめる。長い春雨は袋の中ではさみで切ってから入れる', '水から出た所はかたいまま残る。深い容器ならふきこぼれにくい'),
    S(2, 5, 'renji', 'kaden', '電子レンジ600Wで5分。その間にきゅうり・にんじん・ハムを千切りにし、大きめの器で調味料を混ぜる', 'レンジが動く5分で、切る仕事と味つけの準備が終わる'),
    S(7, 2, false, 'mise', '熱いので布巾で持って取り出し、1本食べてみる。しんがあれば30秒ずつ足す。よければざるにあけて水で冷ます', '春雨は種類で太さが違うので、食べて確かめるのが確実'),
    S(9, 2, false, 'mise', '春雨の水けをよくしぼり、野菜・ハムといっしょに調味料と和える', '水けが残っていると味がうすまる'),
    S(11, 5, false, 'machi', '冷蔵庫で5分おき、食べる前にもう一度混ぜる', '春雨がたれを吸って、中まで味が入る')] }, // 参考: yomuno.jp, macaro-ni.jp
// ───────── 火も家電も使わない ─────────
{ id: 'kf_kyabetsu_kanikama', name: 'キャベツとかにかまのごま和え', type: 'side', tool: ['none'], minutes: 12, kcal: 80, veg: 100, protein: false, heavy: false, base: null,
  ingredients: [['キャベツ', '1/6個(200g)'], ['かに風味かまぼこ', '5本(50g)'], ['塩', '小さじ1/2(もむ用。後で洗う)']],
  ratio: null, spoons: [['白すりごま', '大さじ1と1/2'], ['醤油', '小さじ1'], ['砂糖', '小さじ1']], cuts: ['hitokuchi'],
  steps: [S(0, 4, false, 'kiru_matome', 'キャベツを小さめの一口大に切り、塩をふって手でもむ', '塩が水を引き出すので、生のままでもかさが減って食べやすい'),
    S(4, 5, false, 'machi', '5分おく。その間にかにかまを手でほぐし、ごま・醤油・砂糖を混ぜる', '待つ間に、残りの準備が全部終わる'),
    S(9, 3, false, 'mise', 'キャベツを水でさっと洗って、しっかりしぼる。かにかまとごまの衣で和える', '洗うと塩からくならない。よくしぼると衣がからむ')] }, // 参考: delishkitchen.tv, macaro-ni.jp
{ id: 'kf_tomato_cheese', name: 'トマトとチーズのサラダ', type: 'side', tool: ['none'], minutes: 6, kcal: 220, veg: 150, protein: false, heavy: false, base: null,
  ingredients: [['トマト', '2個(300g)'], ['モッツァレラチーズ', '1個(100g)'], ['バジルか青じそ', '3〜4枚(あれば)']],
  ratio: null, spoons: [['オリーブオイル', '大さじ1'], ['塩', '小さじ1/4'], ['こしょう', '少し']], cuts: ['hitokuchi'],
  steps: [S(0, 4, false, 'kiru_matome', 'チーズの水けをふいて一口大に切る。次にトマトのへたを取り、同じくらいの大きさに切る', '水けをふくと味がぼやけない。大きさをそろえると、いっしょに口に入る'),
    S(4, 2, false, 'mise', '器に盛り、食べる直前に塩・こしょう・オリーブオイルをかける。バジルか青じそをちぎってのせる', '塩を早くふると、トマトから水が出てしまう')] }, // 参考: allabout.co.jp, macaro-ni.jp, delishkitchen.tv
{ id: 'kf_kyuri_chikuwa', name: 'きゅうりとちくわのごまマヨ和え', type: 'side', tool: ['none'], minutes: 10, kcal: 105, veg: 50, protein: false, heavy: false, base: null,
  ingredients: [['きゅうり', '1本'], ['ちくわ', '2本'], ['塩', '小さじ1/4(きゅうりにふる)']],
  ratio: null, spoons: [['マヨネーズ', '大さじ1'], ['白すりごま', '大さじ1'], ['めんつゆ(3倍濃縮)', '小さじ1']], cuts: ['wa'],
  steps: [S(0, 3, false, 'kiru_matome', 'きゅうりを薄い輪切りにして、塩をもみこむ', '先にきゅうりをすませると、待ち時間にほかの準備ができる'),
    S(3, 5, false, 'machi', '5分おく。その間にちくわを5mm幅の輪切りにし、マヨネーズ・ごま・めんつゆを混ぜる', '塩できゅうりの水が出る。先に出しておけば、後で水っぽくならない'),
    S(8, 2, false, 'mise', 'きゅうりの水けをぎゅっとしぼり、ちくわといっしょに和える', 'ごまも水けを吸ってくれるので、味がまとまる')] }, // 参考: delishkitchen.tv, macaro-ni.jp
{ id: 'kf_serori_asazuke', name: 'セロリとにんじんの浅漬け', type: 'side', tool: ['none'], minutes: 22, kcal: 30, veg: 65, protein: false, heavy: false, base: null,
  ingredients: [['セロリ', '1本(100g)'], ['にんじん', '3cm(30g)']],
  ratio: null, spoons: [['白だし(2倍濃縮)', '大さじ1と1/2'], ['砂糖', '小さじ2'], ['酢', '小さじ1']], cuts: ['sengiri', 'usugiri'],
  steps: [S(0, 4, false, 'kiru_matome', 'セロリはすじを取って5mm幅の斜め薄切り、にんじんは細めの千切りにする', 'にんじんはかたいので、セロリより細くすると同じ時間で味が入る'),
    S(4, 2, false, 'mise', 'ポリ袋に野菜と調味料を入れて、よくもむ。白だしの濃さが違う時は、濃いほど量を減らす', '袋なら少ない調味料でも全体に行きわたり、洗い物も出ない'),
    S(6, 15, false, 'machi', '空気を抜いて口をしばり、冷蔵庫で15分おく。その間に主菜を作る', '空気を抜くと、漬け汁が野菜にぴったりつく'),
    S(21, 1, false, 'mise', '汁けを軽くしぼって盛る', '汁を残して食べると、塩分をとりすぎない')] }, // 参考: macaro-ni.jp, delishkitchen.tv
{ id: 'kf_daikon_jako', name: '大根と水菜のじゃこサラダ', type: 'side', tool: ['none'], minutes: 10, kcal: 80, veg: 140, protein: false, heavy: false, base: null,
  ingredients: [['大根', '6cm(180g)'], ['水菜', '1/2袋(100g)'], ['ちりめんじゃこ', '大さじ2(10g)']],
  ratio: null, spoons: [['酢', '大さじ1'], ['醤油', '小さじ2'], ['ごま油', '小さじ2']], cuts: ['sengiri', 'zaku'],
  steps: [S(0, 5, false, 'kiru_matome', '大根を千切り、水菜を4cmのざく切りにする', '長さをそろえると、いっしょにつまみやすい'),
    S(5, 3, false, 'awase_saki', '野菜を洗って水けをしっかり切る。酢・醤油・ごま油をよく混ぜる', '水けが残っていると、ドレッシングが流れて味がうすくなる'),
    S(8, 2, false, 'mise', '食べる直前に野菜をドレッシングで和え、最後にじゃこをのせる', 'じゃこを後からのせると、しけにくい。じゃこに塩けがあるので醤油は少なめでいい')] }, // 参考: macaro-ni.jp, delishkitchen.tv
{ id: 'kf_tamanegi_okaka', name: '玉ねぎとおかかのサラダ', type: 'side', tool: ['none'], minutes: 16, kcal: 45, veg: 100, protein: false, heavy: false, base: null,
  ingredients: [['玉ねぎ', '1個(200g)'], ['かつお節', '小1袋(2〜3g)']],
  ratio: null, spoons: [['ポン酢', '大さじ1と1/2']], cuts: ['usugiri'],
  steps: [S(0, 4, false, 'kiru_matome', '玉ねぎを縦半分に切り、すじを横に切る向きで、できるだけ薄く切る', 'すじを切ると辛い成分が出やすく、食感もやわらかくなる'),
    S(4, 10, false, 'machi', 'たっぷりの水の中で軽くもみ、10分さらす。1切れ食べて辛ければ5分足す。新玉ねぎなら、さらさなくてもよい', '辛い成分は水にとける。長すぎると風味まで抜けるので、全部で15分までにする'),
    S(14, 2, false, 'mise', 'ざるにあけ、キッチンペーパーで包んで水けをしっかり取る。器に盛ってかつお節をのせ、ポン酢をかける', '水けを取ると、少ないポン酢でも味が決まる')] }, // 参考: delishkitchen.tv, macaro-ni.jp
);
})();
