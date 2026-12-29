// 問題IDと選択肢の英文をキーにする。出題時のシャッフルに依存しない。
const GRAMMAR_FEEDBACK = {
  "PERF-L4-001": {
    "reason": "映画が始まったのが先、私たちの到着が後。到着した時点ですでに起きていたことを had already started で伝えます。",
    "choices": {
      "has already started": "The movie has already started. なら「今、映画はもう始まっているよ」。この文で振り返る時点は、今ではなく we arrived（私たちが着いたとき）です。",
      "starts": "The movie starts at six. なら上映予定を伝えます。過去の到着時にすでに始まっていたことは表せません。",
      "is starting": "The movie is starting. なら「今ちょうど始まるところ」。到着したときには始まったあと、という順番が変わります。"
    },
    "clock": true
  },
  "PERF-L4-003": {
    "reason": "鍵を家に置いてきたあとで、中に入れないと気づきました。過去の couldn’t get in より前の出来事を had left で示します。",
    "choices": {
      "have left": "I have left my key at home. は、今ここで「鍵を置いてきちゃった」と困っているときの表現です。",
      "leave": "I leave my key at home. ならふだんの習慣。入れなかった日の一度の出来事とは意味が変わります。",
      "leaving": "leaving は動作の途中を表す形です。I leaving だけでは文の動詞になりません。"
    },
    "clock": true
  },
  "PERF-L4-004": {
    "reason": "バスが来た時点で、それまでの1時間ずっと待っていました。had been waiting は過去のある時まで続いた動作を表します。",
    "choices": {
      "wait": "They wait here every morning. なら「いつもここで待つ」という習慣です。",
      "have waited": "We have waited for an hour. は今を基準に「もう1時間待った」。本文の基準はバスが来た過去の時点です。",
      "are waiting": "They are waiting. なら今まさに待っている場面。過去の到着時までの長さは伝わりません。"
    },
    "clock": true
  },
  "PERF-L4-005": {
    "reason": "「気づいた」ときには、すでに2回間違えていました。気づくより前の経験を had made にします。",
    "choices": {
      "makes": "He makes the same mistake. なら、ふだん同じ間違いをするという話になります。",
      "has made": "He has made the same mistake twice. は今までの回数を報告する言い方。今回は「当時すでに2回」を伝えます。",
      "making": "making だけでは he に続く述語になりません。進行中と言いたいときは He was making a mistake. のように be 動詞も使います。"
    },
    "cue": "彼が気づいた時点で、すでに2回間違えていました。",
    "clock": true
  },
  "PERF-L4-006": {
    "reason": "来年を基準に振り返ると、ここで働いた期間が10年になります。will have worked は未来の時点までに積み重なる期間を表せます。",
    "choices": {
      "will work": "I will work here for ten years. は「これから10年間ここで働く」という予定にも読めます。ここでは、すでに働いてきた期間を来年まで数えます。",
      "have worked": "I have worked here for ten years. なら、今でちょうど10年。来年を基準にしていません。",
      "worked": "I worked here for ten years. は過去に働いた期間をひとまとまりで話す言い方です。"
    },
    "cue": "今もここで働いていて、来年で勤続10年になります。",
    "clock": true
  },
  "PERF-L4-007": {
    "reason": "未来の到着を基準に「そのときには夕食が済んだ状態」を will have finished で表します。",
    "choices": {
      "will be finishing": "We will be finishing dinner. なら「そのころには食べ終わるところ」。まだ最後のひと口が残っているかもしれません。",
      "finish": "We finish dinner at seven. なら普段の習慣。今回は特定の到着時までの完了を伝えます。",
      "had finished": "We had finished dinner when you arrived. なら過去の到着を振り返る文です。ここはこれからの話です。"
    },
    "cue": "これから相手が着くころには、もう食べ終わっています。",
    "clock": true
  },
  "PERF-L4-101": {
    "reason": "9時に電話が来る時点には宿題が済んでいる、という見込みです。未来の基準点までの完了は will have finished で表します。",
    "choices": {
      "have finished": "I have finished my homework. なら「今、もう終わっている」。9時までの見込みとは違います。",
      "had finished": "I had finished my homework by nine. なら過ぎた9時を振り返っています。",
      "was finishing": "I was finishing my homework at nine. なら過去の9時に仕上げていた途中です。"
    },
    "clock": true
  },
  "TENSE-L3-002": {
    "reason": "last summer で「いつ行ったか」が過去に定まっています。旅行を一つの過去の出来事として went で伝えます。",
    "choices": {
      "go": "I go to Okinawa every summer. なら習慣。去年の一度の旅行には went を使います。",
      "have gone": "She has gone to Okinawa. は「沖縄に行って、今はここにいない」。last summer は終了した時期なので、ここでの現在完了とは合いません。",
      "have been": "I have been to Okinawa. は「沖縄に行ったことがある」。経験を今から振り返る言い方で、去年の夏と時期を特定するなら went です。"
    },
    "clock": true
  },
  "PERF-L3-002": {
    "reason": "Have you ever ...? は「今まで一度でも？」という経験の質問。be の過去分詞 been を使い、have been to で訪れた経験を表します。",
    "choices": {
      "be": "be は原形です。have のあとで経験を表すには過去分詞が必要です。",
      "was": "was は過去形。I was in Kyoto last week. なら「先週そこにいた」と時期を限定できます。Have you ever was とは言いません。",
      "being": "being は -ing 形。Have you ever been to Kyoto? の been の位置には置けません。"
    },
    "clock": true
  },
  "PERF-L3-003": {
    "reason": "2015年に始まり、今まで住み続けている期間です。has に live の過去分詞 lived を続けます。",
    "choices": {
      "live": "live は原形。They live in Tokyo. なら今の住まいを言えますが、has live とは言いません。",
      "living": "継続を強調する She has been living in Tokyo since 2015. も自然です。ただし、この空欄の前には been がありません。",
      "lives": "She lives in Tokyo. は今の住まい。has lives と動詞を重ねる形にはできません。"
    },
    "clock": true
  },
  "PERF-L3-005": {
    "reason": "否定文の最後の yet は、終わると見込んでいるのに「今のところまだ」という意味になります。",
    "choices": {
      "already": "already は「もう」。They have already finished. は「もう終えた」で、今回の「まだ終えていない」と反対です。",
      "ever": "ever は「これまでに一度でも」。Have they ever finished early? のように経験を尋ねられます。",
      "just": "just は「たった今」。They have just finished. なら「たった今終えた」という別の状況です。"
    },
    "cue": "終わる予定ですが、今のところまだです。",
    "clock": true
  },
  "PRPG-L3-001": {
    "reason": "過去に始まった動作が、今まで続いてきたことに注目しています。have / has been + 動詞の -ing 形を使います。",
    "choices": {
      "rain": "rain は原形です。has/have been のあとで動作の継続を伝えるには raining にします。",
      "rained": "rained は過去形・過去分詞の形です。been のあとで「ずっと〜している」と伝えるには動作を -ing にします。",
      "rains": "rains は he や she などを主語にした現在形。been の直後に、そのまま現在形を続けることはできません。"
    },
    "clock": true
  },
  "PRPG-L3-003": {
    "reason": "過去に始まった動作が、今まで続いてきたことに注目しています。have / has been + 動詞の -ing 形を使います。",
    "choices": {
      "wait": "wait は原形です。has/have been のあとで動作の継続を伝えるには waiting にします。",
      "waited": "waited は過去形・過去分詞の形です。been のあとで「ずっと〜している」と伝えるには動作を -ing にします。",
      "waits": "waits は he や she などを主語にした現在形。been の直後に、そのまま現在形を続けることはできません。"
    },
    "clock": true
  },
  "PRPG-L3-004": {
    "reason": "過去に始まった動作が、今まで続いてきたことに注目しています。have / has been + 動詞の -ing 形を使います。",
    "choices": {
      "work": "work は原形です。has/have been のあとで動作の継続を伝えるには working にします。",
      "worked": "worked は過去形・過去分詞の形です。been のあとで「ずっと〜している」と伝えるには動作を -ing にします。",
      "works": "works は he や she などを主語にした現在形。been の直後に、そのまま現在形を続けることはできません。"
    },
    "clock": true
  },
  "PASS-L5-001": {
    "reason": "開館から今までに人々が訪れてきました。博物館は訪れる側ではなく訪問を受ける側なので has been visited です。",
    "choices": {
      "has": "The museum has visited ... だと、博物館自身がどこかを訪れたという能動の形になります。",
      "is": "The museum is visited every day. は現在の習慣。開館から今までの期間をまとめるには has been visited を使います。",
      "was": "The museum was visited yesterday. なら過去の訪問。since it opened から今までの積み重ねを表す形が必要です。"
    },
    "clock": true
  },
  "PERF-L4-010": {
    "reason": "橋ができてから今までの修理を2回と数えています。橋は修理される側なので、完了と受け身を合わせて has been repaired です。",
    "choices": {
      "is repairing": "is repairing は今何かを修理している側を主語にする形。橋自身が修理していることになります。",
      "repaired": "repaired だけだと受け身になりません。They repaired the bridge twice. なら作業した人を主語にできます。",
      "has repaired": "has repaired は「何かを修理してきた」。修理された物を主語にするには been が必要です。"
    },
    "clock": true
  },
  "PASS-L5-002": {
    "reason": "at the moment は今この瞬間。道路は作業を受ける側なので is being repaired で「今修理中」です。",
    "choices": {
      "is": "The road is repaired every spring. は定期的な修理。今作業中と言うには being を入れます。",
      "has been": "The road has been repaired. は「もう修理が済んだ」。今も工事中という場面とは違います。",
      "was": "The road was repaired yesterday. は過去の修理。今の作業を実況する形ではありません。"
    },
    "clock": true
  },
  "PASS-L5-003": {
    "reason": "手紙はすでに送られた状態で、主語 letters は複数。have been sent が合います。",
    "choices": {
      "has": "has been sent は The letter has been sent. のような単数の主語に使います。",
      "are": "The letters are sent every Friday. なら習慣。are already been sent とは言いません。",
      "were": "The letters were sent yesterday. なら過去の発送。were already been sent とは言いません。"
    },
    "clock": true
  },
  "PASS-L5-004": {
    "reason": "家が建てられた年を in 1990 と特定しています。単数の house に過去の受け身 was built を合わせます。",
    "choices": {
      "has been": "The house has been built. は「今は完成している」と結果に注目します。in 1990 と終了した時期を指定するなら通常は was built です。",
      "is": "is built は現在形。建設が1990年に起きたと伝える時点と合いません。",
      "were": "were built は The houses were built in 1990. のように主語が複数の場合の形です。"
    },
    "clock": true
  },
  "PASS-L6-001": {
    "reason": "未来の期限までに建設が済んでいる見込みです。橋は建設される側なので、未来完了の受け身 will have been built を使います。",
    "choices": {
      "will have built": "will have built は建てた側の形。建てられる橋を主語にするには been built です。",
      "will be building": "will be building はそのとき建設の途中で、主語は作業する側です。",
      "is built": "is built は現在形。来年末までに建設が済むという見込みを示すには未来完了を使います。"
    },
    "clock": true
  },
  "PASS-L6-101": {
    "reason": "未来の期限までに修理が済んでいる見込みです。車は修理される側なので、未来完了の受け身 will have been repaired を使います。",
    "choices": {
      "will have repaired": "will have repaired は修理をした側。Your car 自身が修理したことになります。",
      "had been repaired": "had been repaired なら過去の時点ですでに修理済みだったという話です。明日の5時は未来です。",
      "is repairing": "is repairing は今修理している側。車は修理を受けます。"
    },
    "clock": true
  },
  "PASS-L6-102": {
    "reason": "未来の期限までに発表が済んでいる見込みです。受賞者は発表される側なので、未来完了の受け身 will have been announced を使います。",
    "choices": {
      "will have announced": "will have announced は何かを発表した側の形。ここで主語になっているのは発表される受賞者です。",
      "have been announced": "have been announced は今すでに発表された状態。来週の見込みとは基準が違います。",
      "were announced": "were announced は過去に発表があったときの形です。"
    },
    "clock": true
  },
  "TENSE-L2-005": {
    "reason": "電話が来た瞬間に、すでに別の動作が進行中でした。過去進行形は、その瞬間を動作の内側から描きます。",
    "choices": {
      "watch": "watch は現在形。ふだんテレビを見るという習慣なら使えます。",
      "watched": "単純過去なら、電話をきっかけにテレビを見るという出来事としても読めます。すでにその最中だったと明確にするには was + -ing です。",
      "am watching": "am + -ing は今している最中です。電話があったのは過去です。"
    },
    "cue": "電話が鳴る前からしていて、鳴った瞬間もその最中でした。"
  },
  "TENSE-L3-001": {
    "reason": "電話が来た瞬間に、すでに別の動作が進行中でした。過去進行形は、その瞬間を動作の内側から描きます。",
    "choices": {
      "take": "take は現在形。ふだんシャワーを浴びるという習慣なら使えます。",
      "took": "単純過去なら、電話をきっかけにシャワーを浴びるという出来事としても読めます。すでにその最中だったと明確にするには was + -ing です。",
      "am taking": "am + -ing は今している最中です。電話があったのは過去です。"
    },
    "cue": "電話が鳴る前からしていて、鳴った瞬間もその最中でした。"
  },
  "VBL-L4-101": {
    "reason": "休憩するために、続けていた仕事を中断します。stop working は「仕事をするのをやめる」です。",
    "choices": {
      "to work": "stop to work は「作業するために、していたことを止める」。We stopped to take a break. なら休むことが目的です。",
      "be working": "be working は進行中の形。stop の直後には be を直接置けません。",
      "worked": "worked は過去形・過去分詞。「していたことをやめる」は stop + -ing です。"
    }
  },
  "VBL-L4-006": {
    "reason": "昨年のパーティーで会った記憶があります。remember doing は、すでにしたことを思い出す表現です。",
    "choices": {
      "to meet": "remember to meet は「忘れずに会う」。Remember to meet him at the station. ならこれからの約束について言えます。",
      "meet": "meet は原形。remember と動詞の原形を直接並べてこの意味にはできません。",
      "met": "met は過去形。I remember that I met him. なら主語を含む節を続けられます。"
    }
  },
  "VBL-L4-007": {
    "reason": "これから出かける人へのお願いです。forget to lock は「鍵をかけるべきなのに忘れる」。Don’t をつけて念を押します。",
    "choices": {
      "locking": "forget locking は「鍵をかけたという記憶を忘れる」。これからする用事を忘れないで、という意味とは時間の向きが違います。",
      "lock": "用事を伝えるには forget to lock の to が必要です。",
      "locked": "locked は鍵がかかった状態や過去の動作。forget の直後でこれからの用事を表す形ではありません。"
    }
  },
  "VERB-L2-005": {
    "reason": "楽しんでいる活動を enjoy の後ろに置くときは -ing 形にします。音楽を「聴く」は listen to music です。",
    "choices": {
      "listen": "listen は原形。I listen to music every day. なら習慣を言えますが、enjoy の目的語には listening を使います。",
      "to listen": "to listen は want to listen のようにこれからしたい行為を示せます。enjoy は活動を -ing 形で受けます。",
      "listened": "listened は過去形。過去に聴いて楽しんだなら I enjoyed listening to music. と enjoy の方を過去形にします。"
    }
  },
  "MODAL-L4-001": {
    "reason": "今の驚いた様子を根拠に、それより前に知らせを聞いたと推測しています。must have heard なら「聞いたに違いない」です。",
    "choices": {
      "must hear": "He must hear the news. は「彼はその知らせを聞く必要がある」など、これから聞くことを表せます。すでに聞いたという推測には have heard が必要です。",
      "must heard": "must に過去形 heard を直接つなぐことはできません。must の直後は原形です。",
      "must hearing": "must hearing とは言いません。今聞いている最中の推測なら must be listening to ... のように言えます。"
    }
  },
  "MODAL-L4-002": {
    "reason": "then you would have passed から、試験はすでに終わっています。should have studied は過去にできなかったことへの助言・後悔です。",
    "choices": {
      "should study": "You should study harder. はこれからの勉強への助言です。すでに終わった試験には戻れません。",
      "should studying": "should の直後には原形が必要です。should studying とは言いません。",
      "must study": "You must study harder. は今後に向けた強い義務で、過去への後悔とは違います。"
    }
  },
  "MODAL-L4-003": {
    "reason": "今ここにいないことから、すでに帰った可能性を考えています。may have gone は「帰ったかもしれない」です。",
    "choices": {
      "may go": "She may go home. は「これから帰るかもしれない」。帰る動作を今より前に置くには have gone です。",
      "may went": "may の直後には原形を置きます。went と続けず、may have gone とします。",
      "may going": "going だけを may に続けることはできません。She may be going home. なら今帰っている途中かもしれません。"
    }
  },
  "MODAL-L4-004": {
    "reason": "会議の途中で退出したのを見ました。過去について「全部に出たはずがない」と推測するので can’t have attended です。",
    "choices": {
      "can't attend": "He can’t attend the meeting. は出席できない事情を今から述べる形で、過去に出席したかの推測とは違います。",
      "mustn't attend": "He mustn’t attend. は出席してはいけないという禁止です。",
      "can't attending": "can’t の直後には原形が必要です。attending を直接は続けません。"
    }
  },
  "MODAL-L4-005": {
    "reason": "ケーキは実際に買ってあり、余っています。needn’t have bought は「買ったけれど、買う必要はなかった」です。",
    "choices": {
      "didn't need buy": "一般動詞の need を didn’t と使う場合は didn’t need to buy です。その形だけでは、実際に買ったかは決まりません。",
      "mustn't buy": "mustn’t buy は「買ってはいけない」という禁止です。",
      "needn't buy": "needn’t buy は「これから買う必要はない」。もう買ったことは伝わりません。"
    }
  },
  "MOD-L5-002": {
    "reason": "知らせるべきだったのは過去。should have told は「もっと早く言ってほしかった」という気持ちを伝えます。",
    "choices": {
      "must": "must have told は「言ったに違いない」という推測。言ってくれなかったことを残念がる意味とは違います。",
      "can": "can は能力などを表します。ここで伝えたい過去の行動への不満は should have told です。",
      "will": "will have told は未来のある時点で言い終えている見込みなどを表せます。過去への不満は示せません。"
    }
  },
  "MOD-L6-001": {
    "reason": "知らせるべきだったのは過去。should have told は「もっと早く言ってほしかった」という気持ちを伝えます。",
    "choices": {
      "must": "must have told は「言ったに違いない」という推測。言ってくれなかったことを残念がる意味とは違います。",
      "would": "would have told は、条件がそろえば言っただろうという仮定に使えます。",
      "can": "can は能力などを表します。ここでは、実際にはしてくれなかったことに対する不満を表します。"
    }
  },
  "VRB-L5-001": {
    "reason": "「〜のように見える」と判断するのは今で、「読んだ」のはそれより前です。to have + 過去分詞で、その時間差を表します。",
    "choices": {
      "to read": "to read は読む習慣などを表せます。今回はもう読み終えているようだ、という意味です。",
      "reading": "seems reading とはつなげません。読んでいる途中に見えるなら seems to be reading です。",
      "to be read": "to be read は「読まれる」という受け身で、本を読んだのは彼のほうです。"
    }
  },
  "VRB-L5-004": {
    "reason": "「〜のように見える」と判断するのは今で、「会議に出そびれた」のはそれより前です。to have + 過去分詞で、その時間差を表します。",
    "choices": {
      "to miss": "to miss は昨日の欠席を今より前に置く形ではありません。to have missed なら、その前後関係が明確です。",
      "missing": "appears missing では、昨日の会議に出そびれたようだ、という意味を表せません。",
      "to be missed": "to be missed は「惜しまれる」などの受け身。彼が会議に出そびれたという動作とは異なります。"
    }
  },
  "PERF-L6-001": {
    "reason": "「〜のように見える」と判断するのは今で、「聞いた」のはそれより前です。to have + 過去分詞で、その時間差を表します。",
    "choices": {
      "to hear": "to hear だけなら、今聞こえる様子とも取れます。もう聞いたことを表すには to have heard を使います。",
      "to hearing": "不定詞の to の直後には原形を置きます。hearing は置けません。",
      "having heard": "seems の直後に having heard は続けません。seems to have heard で、聞いた時を判断より前に置きます。"
    }
  },
  "VRB-L5-002": {
    "reason": "今うわさされているのは、若いころに名歌手だったという過去のことです。to have been は is said より前の状態を指します。",
    "choices": {
      "to be": "She is said to be a great singer. は今の彼女への評判として使えます。",
      "being": "is said being とは続けません。She is said to be ... のように不定詞を続けます。",
      "to been": "been は過去分詞です。to のすぐあとに置かず、過去を振り返るなら to have been にします。"
    }
  },
  "PERF-L6-003": {
    "reason": "信じられているのは今、名歌手だったのは若いころです。to have been は、信じる時点より前の状態を表します。",
    "choices": {
      "to be": "to be なら現在も名歌手だという意味に使えます。今回は in her youth が過去を示します。",
      "being": "is believed に being をそのまま続ける形では、この内容を表せません。",
      "having been": "having been は She is proud of having been ... のように使えます。is believed のあとには to have been を続けます。"
    }
  },
  "VRB-L5-003": {
    "reason": "長い間待たせてしまったことを今わびています。to have kept は待たせた時間を、謝る時点から振り返る形です。",
    "choices": {
      "to keeping": "不定詞の to に続くのは原形です。keeping を使うなら I’m sorry for keeping you waiting. と言えます。",
      "keeping": "I’m sorry keeping ... とはつなげません。keeping を使う自然な形は sorry for keeping ... です。",
      "to be kept": "to be kept waiting は「自分が待たされる」側の表現。今回は私が相手を待たせました。"
    }
  },
  "PERF-L6-002": {
    "reason": "今誇りに感じているのは、若いころの留学経験です。of は前置詞で、having studied がその前の経験をひとまとまりにします。",
    "choices": {
      "study": "of の後ろには名詞の働きをする形が必要です。study を動詞の原形のままは置けません。",
      "to have studied": "She is proud to have studied abroad. なら自然です。問題文では proud のあとにすでに of があります。",
      "to study": "proud to study と言うことはできますが、of to study と前置詞と不定詞は重ねません。"
    }
  },
  "PERF-L6-004": {
    "reason": "山頂に着いたのは昨日で、それが今伝えられています。to have reached は伝聞の時点より前の到達です。",
    "choices": {
      "to reach": "to reach だけでは、昨日すでに到達したという時間の前後が表せません。",
      "reaching": "are said reaching とは言いません。今近づいているなら are said to be approaching ... などと言えます。",
      "having reached": "are said のあとに having reached は続けません。不定詞 to have reached を使います。"
    }
  },
  "BE-L1-001": {
    "choices": {
      "is": "is は he・she・it や1人の名前に合わせる形です。She is my sister. のように使います。",
      "are": "are は you・we・they などに合わせる形です。They are here. のように使います。",
      "be": "be は原形です。I want to be a teacher. や Be careful. では使えますが、この文では主語に合わせた現在形が必要です。"
    }
  },
  "BE-L1-002": {
    "choices": {
      "am": "am を使うのは I のときです。I am a student. のように使います。",
      "are": "are は you・we・they などに合わせる形です。They are here. のように使います。",
      "be": "be は原形です。I want to be a teacher. や Be careful. では使えますが、この文では主語に合わせた現在形が必要です。"
    }
  },
  "BE-L1-003": {
    "choices": {
      "is": "is は he・she・it や1人の名前に合わせる形です。She is my sister. のように使います。",
      "am": "am を使うのは I のときです。I am a student. のように使います。",
      "be": "be は原形です。I want to be a teacher. や Be careful. では使えますが、この文では主語に合わせた現在形が必要です。"
    }
  },
  "VERB-L1-001": {
    "choices": {
      "goes": "goes は he・she・it などに合わせる現在形。この主語には go を使います。",
      "going": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "gone": "過去分詞は have と組み合わせて完了を表せます。ここでは主語に続けて習慣を述べています。"
    }
  },
  "VERB-L1-002": {
    "choices": {
      "studies": "studies は he・she・it などに合わせる現在形。この主語には study を使います。",
      "studying": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "to study": "to 不定詞は「〜すること」などを表す形。この文では、主語がふだん何をするかを述べる動詞が必要です。"
    }
  },
  "VERB-L1-003": {
    "choices": {
      "lives": "lives は he・she・it などに合わせる現在形。この主語には live を使います。",
      "living": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "to live": "to 不定詞は「〜すること」などを表す形。この文では、主語がふだん何をするかを述べる動詞が必要です。"
    }
  },
  "TENSE-L1-001": {
    "choices": {
      "play": "play は I や they と一緒なら使えます。ここでは主語が三人称単数なので plays です。",
      "playing": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "to play": "to 不定詞は「〜すること」などを表す形。この文では、主語がふだん何をするかを述べる動詞が必要です。"
    }
  },
  "TENSE-L1-003": {
    "choices": {
      "go": "go は I や they と一緒なら使えます。ここでは主語が三人称単数なので goes です。",
      "going": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "gone": "過去分詞は have と組み合わせて完了を表せます。ここでは主語に続けて習慣を述べています。"
    }
  },
  "TENSE-L1-004": {
    "choices": {
      "do": "do は I や they と一緒なら使えます。ここでは主語が三人称単数なので does です。",
      "doing": "動作の途中を表すなら be 動詞と組み合わせます。-ing 形だけでは、この文の述語になりません。",
      "done": "過去分詞は have と組み合わせて完了を表せます。ここでは主語に続けて習慣を述べています。"
    }
  },
  "COMP-L1-001": {
    "choices": {
      "big": "これは性質をそのまま述べる形です。「もう一方より」と程度に差をつけるには比較級にします。",
      "biggest": "最上級は集団の中で「いちばん」と言う形。この文の than は、二つを取り出して比べる合図です。",
      "more big": "長い形容詞なら more interesting のように比べます。この形容詞はふつう語尾を -er にします。"
    }
  },
  "COMP-L1-002": {
    "choices": {
      "small": "これは性質をそのまま述べる形です。「もう一方より」と程度に差をつけるには比較級にします。",
      "smallest": "最上級は集団の中で「いちばん」と言う形。この文の than は、二つを取り出して比べる合図です。",
      "more small": "長い形容詞なら more interesting のように比べます。この形容詞はふつう語尾を -er にします。"
    }
  },
  "COMP-L1-003": {
    "choices": {
      "tall": "これは性質をそのまま述べる形です。「もう一方より」と程度に差をつけるには比較級にします。",
      "tallest": "最上級は集団の中で「いちばん」と言う形。この文の than は、二つを取り出して比べる合図です。",
      "more tall": "長い形容詞なら more interesting のように比べます。この形容詞はふつう語尾を -er にします。"
    }
  },
  "COMP-L1-004": {
    "choices": {
      "old": "これは性質をそのまま述べる形です。「もう一方より」と程度に差をつけるには比較級にします。",
      "oldest": "最上級は集団の中で「いちばん」と言う形。この文の than は、二つを取り出して比べる合図です。",
      "more old": "長い形容詞なら more interesting のように比べます。この形容詞はふつう語尾を -er にします。"
    }
  },
  "COMP-L1-005": {
    "choices": {
      "new": "これは性質をそのまま述べる形です。「もう一方より」と程度に差をつけるには比較級にします。",
      "newest": "最上級は集団の中で「いちばん」と言う形。この文の than は、二つを取り出して比べる合図です。",
      "more new": "長い形容詞なら more interesting のように比べます。この形容詞はふつう語尾を -er にします。"
    }
  },
  "SUBJ-L3-001": {
    "reason": "今は思うようにできないことへの願いです。wish のあとでは could を使って、現実の能力から距離を置きます。",
    "choices": {
      "can": "I can ... は今実際にできるということ。実現したいけれど今はできない、という願いには I wish I could ... が合います。",
      "will": "will はこれからの見込みや意志を表せますが、今の能力が違ったらという願いには合いません。",
      "am": "am の直後に動詞の原形は置けません。I am able to ... なら実際にできることを表せます。"
    }
  },
  "SUBJ-L4-003": {
    "reason": "今は思うようにできないことへの願いです。wish のあとでは could を使って、現実の能力から距離を置きます。",
    "choices": {
      "can": "I can ... は今実際にできるということ。実現したいけれど今はできない、という願いには I wish I could ... が合います。",
      "will": "will はこれからの見込みや意志を表せますが、今の能力が違ったらという願いには合いません。",
      "am": "am の直後に動詞の原形は置けません。I am able to ... なら実際にできることを表せます。"
    }
  },
  "SUBJ-L3-003": {
    "choices": {
      "have": "I have more free time. は実際に余裕が増えたという報告。I wish I had ... なら、今は時間が足りない気持ちです。",
      "has": "has は he や she に合わせる形。I には使えません。",
      "having": "having のみでは I の述語になりません。"
    }
  },
  "SUBJ-L3-004": {
    "choices": {
      "have": "If I have time, I’ll help. なら時間ができる可能性を残した申し出です。今は時間がない前提で想像するので had を選びます。",
      "has": "has は三人称単数の主語に合わせます。I には使えません。",
      "will have": "will have はこれから持つという予測。今の現実と違う条件を想像する形ではありません。"
    }
  },
  "SUBJ-L3-002": {
    "choices": {
      "am": "I am ... は現実にそうだと述べる形。ここでは、現実と違う立場を想像して were を使います。",
      "will be": "I will be ... は将来そうなるという予測です。ここで想像するのは今とは違う立場です。",
      "be": "be は原形です。この if 節には主語に続く動詞の形が必要です。"
    }
  },
  "SUBJ-L4-001": {
    "choices": {
      "am": "I am ... は現実にそうだと述べる形。ここでは、現実と違う立場を想像して were を使います。",
      "will be": "I will be ... は将来そうなるという予測です。ここで想像するのは今とは違う立場です。",
      "be": "be は原形です。この if 節には主語に続く動詞の形が必要です。"
    }
  },
  "SUBJ-L5-001": {
    "choices": {
      "would catch": "would catch なら今後の結果を想像できます。ここでは、もう出てしまった列車に「間に合っていただろう」と過去の結果を想像します。",
      "will catch": "will catch はこれから間に合うという予測。終わった出来事の別の結果は would have caught です。",
      "had caught": "had caught は過去のある時点より前に乗ったという事実の形。仮定の結果には would have caught を使います。"
    },
    "cue": "列車はすでに出てしまい、彼女は間に合いませんでした。"
  },
  "SUBJ-L5-002": {
    "choices": {
      "knows": "knows は今知っていること。ここでは、そのとき実際には知らなかったという過去の条件を変えて考えます。",
      "has known": "has known は今まで知っていたこと。過去の場面で「もし知っていたら」なら had known です。",
      "would know": "would know は仮定の結果に使えます。ここは if の中で過去の条件を示す部分です。"
    }
  },
  "SUBJ-L5-003": {
    "choices": {
      "have": "have は今持っているという形。電話をかけられなかった当時に番号を持っていたら、と考えています。",
      "have had": "have had は今から過去を振り返ります。今回は過去の電話の機会を基準にします。",
      "would have": "would have は仮定の結果側に使います。had had の最初の had は助動詞、次は「持つ」の過去分詞です。"
    }
  },
  "SUBJ-L5-004": {
    "choices": {
      "would": "would gone とは言えません。今後の話なら would go、過去の実現しなかった結果なら would have gone です。",
      "had": "had gone は過去のある時点で実際に出かけていたという形。ここは招かれていた場合の仮の結果です。",
      "will have": "will have gone は未来のある時点までには出かけているという見込み。終わったパーティーを仮定するには would を使います。"
    }
  },
  "SUBJ-L5-005": {
    "choices": {
      "works": "works は現在の習慣。ここでは終わった試験の前に、違う勉強のしかたをしていたら、と考えています。",
      "has worked": "has worked は今までの実績。過去に実現しなかった条件には had worked を使います。",
      "would work": "would work は仮定の結果に使えます。ここは if の中で試験前の条件を示す部分です。"
    }
  },
  "SUBJ-L6-005": {
    "choices": {
      "would have felt": "would have felt は過去の時点で体調が違ったという想像。文末の now が示すのは今の体調です。",
      "will feel": "will feel はこれから実際に良くなるという見込みです。昨夜飲まなかった薬の効果を想像する文では would を使います。",
      "felt": "felt だけなら過去に実際に感じたこと。ここで言いたいのは今の仮の結果です。"
    }
  },
  "SUBJ-L6-103": {
    "choices": {
      "listened": "I listened to her advice last week. は実際に助言を聞いたという報告。ここでは聞かなかったことを今悔やんでいます。",
      "have listened": "have listened は今に関わる経験。過ぎた週の行動をやり直せたら、という wish では had listened です。",
      "would listen": "would listen は今後聞く意志や行動に関わる形。last week の行動への後悔には合いません。"
    }
  },
  "REL-L3-001": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。",
      "whose": "「その人・物の」という所有関係を表し、直後に名詞を伴います。",
      "where": "「そこで」に当たる場所のつながりを示します。"
    }
  },
  "REL-L3-002": {
    "choices": {
      "who": "人を表し、後ろの節で主語などの役割を担います。",
      "who's": "who is または who has の短縮形です。この文はこの位置に新たな is や has を必要としません。",
      "whom": "人を表す目的格です。後ろの節で動詞や前置詞の目的語になります。"
    }
  },
  "REL-L3-003": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。",
      "where": "「そこで」に当たる場所のつながりを示します。",
      "what": "「〜すること・もの」まで表すので、直前に先行詞を置くこの形には使いません。"
    }
  },
  "REL-L3-004": {
    "choices": {
      "where": "「そこで」に当たる場所のつながりを示します。",
      "whose": "「その人・物の」という所有関係を表し、直後に名詞を伴います。",
      "when": "「そのとき」に当たる時間のつながりを示します。"
    }
  },
  "REL-L3-005": {
    "choices": {
      "who": "人を表し、後ろの節で主語などの役割を担います。",
      "what": "「〜すること・もの」まで表すので、直前に先行詞を置くこの形には使いません。",
      "where": "「そこで」に当たる場所のつながりを示します。"
    }
  },
  "REL-L3-006": {
    "choices": {
      "who": "人を表し、後ろの節で主語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "where": "「そこで」に当たる場所のつながりを示します。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。"
    }
  },
  "REL-L3-007": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは場所の関係です。",
      "who": "人を表し、後ろの節で主語などの役割を担います。 ここで補うのは場所の関係です。",
      "when": "「そのとき」に当たる時間のつながりを示します。 ここで補うのは場所の関係です。"
    }
  },
  "REL-L3-008": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは時の関係です。",
      "where": "「そこで」に当たる場所のつながりを示します。 ここで補うのは時の関係です。",
      "who": "人を表し、後ろの節で主語などの役割を担います。 ここで補うのは時の関係です。"
    }
  },
  "REL-L4-001": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは場所の関係です。",
      "who": "人を表し、後ろの節で主語などの役割を担います。 ここで補うのは場所の関係です。",
      "when": "「そのとき」に当たる時間のつながりを示します。 ここで補うのは場所の関係です。"
    }
  },
  "REL-L4-002": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは時の関係です。",
      "where": "「そこで」に当たる場所のつながりを示します。 ここで補うのは時の関係です。",
      "why": "理由のつながりを表し、the reason why ... のように使います。 ここで補うのは時の関係です。"
    }
  },
  "REL-L4-003": {
    "choices": {
      "where": "「そこで」に当たる場所のつながりを示します。 ここで補うのは理由の関係です。",
      "when": "「そのとき」に当たる時間のつながりを示します。 ここで補うのは理由の関係です。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは理由の関係です。"
    }
  },
  "REL-L4-004": {
    "choices": {
      "where": "「そこで」に当たる場所のつながりを示します。 ここで補うのは時の関係です。",
      "why": "理由のつながりを表し、the reason why ... のように使います。 ここで補うのは時の関係です。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは時の関係です。"
    }
  },
  "REL-L4-005": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは場所の関係です。",
      "who": "人を表し、後ろの節で主語などの役割を担います。 ここで補うのは場所の関係です。",
      "when": "「そのとき」に当たる時間のつながりを示します。 ここで補うのは場所の関係です。"
    }
  },
  "REL-L4-006": {
    "choices": {
      "who": "人を表し、後ろの節で主語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "whom": "人を表す目的格です。後ろの節で動詞や前置詞の目的語になります。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。"
    }
  },
  "REL-L5-004": {
    "choices": {
      "that": "コンマの後ろから、分かっている人や物について説明を付け足す用法には that を使えません。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。",
      "whom": "人を表す目的格です。後ろの節で動詞や前置詞の目的語になります。"
    }
  },
  "REL-L5-005": {
    "choices": {
      "that": "コンマの後ろから、分かっている人や物について説明を付け足す用法には that を使えません。",
      "what": "「〜すること・もの」まで表すので、直前に先行詞を置くこの形には使いません。",
      "where": "「そこで」に当たる場所のつながりを示します。"
    }
  },
  "REL-L5-006": {
    "choices": {
      "what": "what は「〜すること」自体を表します。ここではコンマの後ろで、試験に受かったという文全体を受けます。",
      "that": "コンマの後ろから、分かっている人や物について説明を付け足す用法には that を使えません。",
      "who": "人を表し、後ろの節で主語などの役割を担います。"
    }
  },
  "REL-L6-005": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 ここで補うのは理由の関係です。",
      "how": "方法や様子を表す語です。「なぜそうしたか」という理由とは問いが違います。 ここで補うのは理由の関係です。",
      "where": "「そこで」に当たる場所のつながりを示します。 ここで補うのは理由の関係です。"
    }
  },
  "REL-L4-101": {
    "choices": {
      "who": "人を表し、後ろの節で主語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "whom": "人を表す目的格です。後ろの節で動詞や前置詞の目的語になります。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。"
    }
  },
  "REL-L4-102": {
    "choices": {
      "which": "物や事柄に対応し、後ろの節で主語や目的語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "that": "限定して説明するときは名詞と節をつなげますが、ここでは用法が異なります。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。",
      "who": "人を表し、後ろの節で主語などの役割を担います。 この文では、空欄のすぐ後ろの名詞が誰・何に属するかを示します。"
    }
  },
  "SYN-L5-005": {
    "reason": "電話があった昨夜が基準です。彼の宿題はその時点ですでに済んでいたので、had already finished と報告します。",
    "choices": {
      "has": "He has already finished his homework. と彼の様子を今報告するなら自然です。ここで話しているのは昨夜の電話の時点です。",
      "have": "have は he に対応しません。今の話なら he has、過去の電話を基準にするなら he had です。",
      "will have": "will have finished は未来のある時までに終わるという見込みです。昨夜すでに終わっていたという報告には had を使います。"
    },
    "clock": true
  },
  "NOSO-L6-001": {
    "choices": {
      "I had arrived": "I had arrived はふつうの語順です。否定的な No sooner を先頭に出すと、had が主語 I より前に出ます。",
      "I arrived": "I arrived home. は、一度の過去の出来事の報告。ここで問う過去完了の倒置には had と過去分詞が必要です。",
      "had I arrive": "had I と主語の順序は合っていますが、had のあとには過去分詞 arrived を置きます。"
    }
  },
  "NOSO-L6-002": {
    "choices": {
      "we had reached": "We had reached ... はふつうの過去完了の語順。Hardly を先頭に出すと had を主語の前に出します。",
      "we reached": "We reached the station. は普通の過去形。ここでは、駅に着くやいなや電車が出たという前後関係を過去完了の倒置で示します。",
      "did we reach": "did we reach は単純過去の倒置の形です。ここで指定された過去完了の倒置は had we reached です。"
    },
    "cue": "「駅に着くやいなや」を過去完了の倒置で表します。"
  },
  "NOSO-L6-101": {
    "choices": {
      "I had entered": "I had entered はふつうの語順。Scarcely が文の先頭に来るため、had が主語より前に出ます。",
      "I entered": "I entered は普通の過去形です。入るなり話し声が止んだという順番を過去完了の倒置で表します。",
      "have I entered": "have I entered は現在完了の語順。みんなが話をやめた過去の瞬間を振り返るため、had を使います。"
    }
  },
  "SUBJ-L6-101": {
    "choices": {
      "could have bought": "could have bought は過去に買えた可能性。ここで想像する結果は now、つまり今買えるかどうかです。",
      "can buy": "can buy は現実に今買えるという能力や可能性。実際には若いころ十分に貯金しなかった前提なので could を使います。",
      "bought": "bought は実際に買ったという過去の出来事です。今の仮の可能性とは違います。"
    }
  },
  "SUBJ-L6-102": {
    "choices": {
      "speak": "I speak better English. は現在の能力の報告。実際とは違う英語力を想像するので spoke と距離を置きます。",
      "have spoken": "have spoken は今までに話した経験などを表します。ここで想像するのは、当時も今も続く能力の違いです。",
      "would speak": "would speak は仮定に対する結果側で使えます。ここは if の中で実際と違う能力を仮定する部分です。"
    },
    "cue": "当時も今も、自分の英語力がもっと高ければと思っています。"
  },
  "MOD-L5-001": {
    "reason": "彼女が来なかったので、忘れたに違いないと推測しています。",
    "choices": {
      "can": "過去の一回の出来事を「〜に違いない」と肯定的に推測するには must have ... を使います。Can she have forgotten? なら「忘れたのだろうか」という問いになります。",
      "should": "should have + 過去分詞は「〜したはずだ」という予想や、「〜すべきだった」という振り返りを表せます。",
      "would": "would have forgotten は、ある条件なら忘れていただろうという仮定などに使えます。今回の手がかりから強く推測する意味とは違います。"
    },
    "cue": "彼女が来なかったので、忘れたに違いないと推測しています。"
  },
  "MOD-L5-003": {
    "reason": "ほとんど勉強していなかったので、受かったはずがないと話し手は考えています。",
    "choices": {
      "must": "must have + 過去分詞は「きっと〜した」。話し手がかなり確かだと考えているときの言い方です。",
      "should": "should have + 過去分詞は「〜したはずだ」という予想や、「〜すべきだった」という振り返りを表せます。",
      "would": "would have forgotten は、ある条件なら忘れていただろうという仮定などに使えます。今回の手がかりから強く推測する意味とは違います。"
    },
    "cue": "ほとんど勉強していなかったので、受かったはずがないと話し手は考えています。"
  },
  "MOD-L5-004": {
    "reason": "乗り遅れた可能性はあるけれど、確信はありません。",
    "choices": {
      "must": "must have + 過去分詞は「きっと〜した」。話し手がかなり確かだと考えているときの言い方です。",
      "can't": "can’t have + 過去分詞は「〜したはずがない」。その出来事があった可能性を強く否定します。",
      "should": "should have + 過去分詞は「〜したはずだ」という予想や、「〜すべきだった」という振り返りを表せます。"
    },
    "cue": "乗り遅れた可能性はあるけれど、確信はありません。"
  },
  "MOD-L6-002": {
    "reason": "ぬれた地面を見て、昨夜雨が降ったに違いないと推測しています。",
    "choices": {
      "should": "should have + 過去分詞は「〜したはずだ」という予想や、「〜すべきだった」という振り返りを表せます。",
      "can't": "can’t have + 過去分詞は「〜したはずがない」。その出来事があった可能性を強く否定します。",
      "need": "need have rained では、ぬれた地面から雨を推測する意味になりません。必要性と推測は別の意味です。"
    },
    "cue": "ぬれた地面を見て、昨夜雨が降ったに違いないと推測しています。"
  },
  "MOD-L6-003": {
    "reason": "事故現場にいなかったので、目撃したはずがないと考えています。",
    "choices": {
      "must": "must have + 過去分詞は「きっと〜した」。話し手がかなり確かだと考えているときの言い方です。",
      "should": "should have + 過去分詞は「〜したはずだ」という予想や、「〜すべきだった」という振り返りを表せます。",
      "may": "may have + 過去分詞は「〜したかもしれない」。可能性を残す言い方です。"
    },
    "cue": "事故現場にいなかったので、目撃したはずがないと考えています。"
  },
  "PROG-L1-001": {
    "choices": {
      "sleep": "sleep は I や they の習慣に使う現在形。the baby にも、「今この瞬間」にも合いません。",
      "sleeps": "The baby sleeps a lot. ならふだんの様子。Look! は目の前の動作を指しています。",
      "sleeping": "sleeping だけでは主語に続く述語になりません。is sleeping とします。"
    }
  },
  "PROG-L1-003": {
    "choices": {
      "swim": "They swim here every day. は習慣。今回は今泳いでいる最中です。",
      "swims": "swims は単数の he や she の形。複数の they には使いません。",
      "swimming": "動作を進行中として伝えるには、swimming の前に are が必要です。"
    },
    "cue": "今、目の前で泳いでいる最中です。"
  },
  "PROG-L1-004": {
    "choices": {
      "writes": "She writes letters. なら習慣です。今ペンを動かしている場面を描くには is writing です。",
      "write": "write は I write などで使う現在形。she にそのままは続きません。",
      "writing": "writing だけでは文の述語にならないため、is を添えます。"
    },
    "cue": "今まさに書いているところです。"
  },
  "MODAL-L1-001": {
    "choices": {
      "cans": "能力の can は主語によって語尾を変えません。",
      "to can": "to can は能力を表す不定詞になりません。「できるように」なら to be able to です。",
      "am can": "am と can をこの順には重ねません。I can swim. で能力を表せます。"
    }
  },
  "MODAL-L1-003": {
    "choices": {
      "cans": "助動詞 can に三単現の -s は付けません。",
      "to can": "能力を表す can の直前に to は置けません。",
      "can to": "can のあとには to を付けず、直接 fly を続けます。"
    }
  },
  "MODAL-L1-005": {
    "choices": {
      "Do": "Do you swim? は普段泳ぐかを尋ね、Yes, I do. と答えます。",
      "Are": "Are you swimming? なら今泳いでいるかを尋ねます。Are you swim? とは言いません。",
      "Is": "is は you に合わず、Is you swim? という形にもできません。"
    }
  },
  "WH-L1-001": {
    "choices": {
      "Who": "Who は人の身元を尋ねます。名前の中身を聞く定番の形は What is your name? です。",
      "Where": "Where は場所を尋ねるので、Ken という名前は答えになりません。",
      "When": "When は時を尋ねます。返答は日付や時刻ではなく名前です。"
    }
  },
  "WH-L1-002": {
    "choices": {
      "What": "What は何かを尋ねます。In Osaka. は物ではなく場所の答えです。",
      "When": "When は「いつ」。住む場所を尋ねるには where です。",
      "Who": "Who は「だれ」。返答は人名ではなく地名です。"
    }
  },
  "WH-L1-004": {
    "choices": {
      "What": "What old ...? とは言いません。年齢という程度を how old で尋ねます。",
      "Who": "Who は人物を尋ねます。十二歳という答えは人物の名前ではありません。",
      "Where": "Where は場所を尋ねます。十二歳は場所ではありません。"
    }
  },
  "PRON-L1-002": {
    "choices": {
      "he": "He likes me. なら he は好く側の主語。ここでは like の対象です。",
      "his": "his は「彼の／彼のもの」。ここではトム本人が好きと言っています。",
      "he's": "he’s は he is や he has の短縮形で、動詞の目的語にはなりません。"
    }
  },
  "PRON-L1-003": {
    "choices": {
      "my": "my bag のように、my のあとには持ち物の名詞が必要です。",
      "me": "me は「私を・私に」。持ち主を表す「私のもの」は mine です。",
      "I": "I は「私は」と主語になる形で、所有を表しません。"
    }
  },
  "IMP-L1-001": {
    "choices": {
      "Opens": "opens は He opens the door. のような三人称単数の説明です。",
      "Opening": "Opening the door は行動の名前などに使えますが、ここでは相手に直接頼んでいます。",
      "To open": "to open は目的などを表す不定詞で、この形だけで普通の依頼にはなりません。"
    }
  },
  "IMP-L1-002": {
    "choices": {
      "Not": "Not be late. は通常の否定命令の文になりません。Don’t + 原形を使います。",
      "Doesn't": "doesn’t は he などが「〜しない」と説明するときの形です。",
      "No": "No smoking. のような掲示には使えますが、No be late. とは言いません。"
    }
  },
  "PLURAL-L1-002": {
    "choices": {
      "box": "box は箱1個。three に合わせて複数形にします。",
      "boxs": "box は x で終わるので、語尾は -s だけでなく -es です。",
      "boxies": "子音字 + y の語を複数にするときの -ies は box には使いません。"
    }
  },
  "ART-L1-001": {
    "choices": {
      "a": "a banana のように子音の音の前では a。apple の最初の音には an を使います。",
      "two": "two apples なら2個。単数の apple は two の後ろに置けません。",
      "many": "many apples ならたくさん。many の後ろには複数形が必要です。"
    }
  },
  "TENSE-L2-001": {
    "choices": {
      "go": "I go to the park. は習慣など。yesterday の一度の行動には過去形が必要です。",
      "gone": "gone は過去分詞。have gone のように使えますが、I gone だけとは言いません。",
      "going": "going は進行中の形。I was going ... なら「向かっている途中だった」です。"
    }
  },
  "TENSE-L2-003": {
    "choices": {
      "Do": "Do you see Tom? なら普段会うかなど、現在についての質問です。",
      "Does": "does は現在の単数主語用で、you や last week に合いません。",
      "Are": "Are you seeing Tom? のように進行形を作れますが、Are you see ...? とは言いません。"
    }
  },
  "TENSE-L2-006": {
    "choices": {
      "are playing": "are playing は今の実況。昨日の3時には were playing です。",
      "play": "They play soccer. は普段するスポーツを述べる形です。",
      "plays": "plays は三人称単数の現在形で、they にも昨日の時点にも合いません。"
    }
  },
  "TENSE-L2-007": {
    "choices": {
      "are": "What are you doing? は今の行動を尋ねます。ここでは過去のその時を指します。",
      "was": "was は I や he などに対応。you の過去の be 動詞は were です。",
      "did": "did を使えば What did you do?。doing がある進行形には were を使います。"
    }
  },
  "TENSE-L2-008": {
    "choices": {
      "am": "I am visiting ... なら訪問予定を言えますが、am visit とは言いません。",
      "was": "was は過去の be 動詞で、was visit という形にはなりません。",
      "do": "I do visit ... は訪問することを強調する現在形。今回の将来の意志を表す形は will visit です。"
    }
  },
  "TENSE-L2-009": {
    "choices": {
      "will going to": "will を使うなら will rain。will going to とはつなげません。",
      "are going to": "are going to は they などの主語に使います。ここは単数の it です。",
      "go to": "go to は普通「〜へ行く」。空模様から予想する It is going to rain. の is が必要です。"
    }
  },
  "TENSE-L2-010": {
    "choices": {
      "is": "She is twelve. なら今12歳。is be と続ける形はありません。",
      "was": "She was twelve. なら過去の年齢。was be とは言いません。",
      "does": "一般動詞を強調する does と be をここで重ねることはできません。"
    }
  },
  "MODAL-L2-001": {
    "choices": {
      "do": "You do ... は行動を強調できますが、ここで図書館の規則を示すのは must です。",
      "are": "You are quiet. は静かな状態の説明です。are be quiet とは言いません。",
      "have": "義務を表す have の形は have to be quiet。選択肢には to がありません。"
    }
  },
  "MODAL-L2-002": {
    "choices": {
      "may": "may は「走ってもよい」という許可にもなります。危険だから禁止する意図と逆です。",
      "can": "can は「走れる・走ってよい」。禁止を伝えるには must not です。",
      "should": "should は「走ったほうがよい」という助言になってしまいます。"
    }
  },
  "MODAL-L2-003": {
    "choices": {
      "Do": "Do I open ...? は手順を尋ねる場面などで使えます。相手に許可を求めるなら May I ...? です。",
      "Am": "Am I opening ...? なら進行中の行動の質問です。Am I open the window? とは言いません。",
      "Will": "Will I ...? は自分がすることになるかという予測の問いです。"
    }
  },
  "MODAL-L2-004": {
    "choices": {
      "must not": "must not は「家にいてはいけない」という禁止になります。",
      "shouldn't": "shouldn’t は「家にいないほうがよい」という逆の助言です。",
      "are": "You are staying home. なら予定などを言えますが、are stay とは言いません。"
    }
  },
  "MODAL-L2-005": {
    "choices": {
      "has to": "has to は単数の he や she の場合。Students は複数です。",
      "are": "are bringing なら持ってくる途中などを表せますが、are bring とは言いません。",
      "do": "Students do bring ... は実際に持ってくると強調する形。持参する義務を伝えるには have to です。"
    },
    "cue": "教科書は毎日持参する決まりです。"
  },
  "MODAL-L2-006": {
    "choices": {
      "must not": "must not は禁止などを表し、ここで言いたい「家にいるかもしれない」という可能性とは異なります。",
      "will not": "will not は「いないだろう」と否定する形。今いる可能性を残したい場面です。",
      "is": "She is at home. は断定。is be at home とは言いません。"
    }
  },
  "MODAL-L2-007": {
    "choices": {
      "must": "must make は作る義務などを表します。ここで言いたいのは腕前です。",
      "may": "may make は作るかもしれないという可能性など。作る能力を示すなら can です。",
      "should": "should make は作ったほうがよいという助言など。腕前そのものは伝わりません。"
    },
    "cue": "料理する腕前について伝えます。"
  },
  "VERB-L2-001": {
    "choices": {
      "study": "I study English. は事実。want に「したい行動」を続けるときは to を挟みます。",
      "studying": "studying は活動を名詞のようにまとめる形。自分がこれからしたいことは want to study です。",
      "studied": "studied は過去形など。want のあとに直接置いて自分の希望にはできません。"
    }
  },
  "VERB-L2-002": {
    "choices": {
      "buy": "went to the store buy ... と二つの動詞を並べるだけでは、行く目的になりません。",
      "buying": "buying は買っている行為を描けますが、買うために行ったという目的には to buy を使います。",
      "bought": "bought を使って実際に買ったと続けるなら went to the store and bought ... です。"
    }
  },
  "VERB-L2-003": {
    "choices": {
      "do": "work I must do なら文で説明できます。homework do と原形だけを後ろに置けません。",
      "doing": "doing homework は「宿題をしていること」。ここではこれからする宿題を説明します。",
      "did": "did は過去に済ませた行動。これからするべき宿題の意味には合いません。"
    }
  },
  "VERB-L2-004": {
    "choices": {
      "be": "hopes の直後に be の原形を直接続けることはできません。",
      "being": "hopes being a doctor とは言いません。将来の希望は hopes to be です。",
      "was": "was は以前そうだったという過去形で、これからの希望を表しません。"
    }
  },
  "VERB-L2-006": {
    "choices": {
      "Study": "Study English! は「勉強しなさい」という命令になります。ここでは学ぶ活動が文の主語です。",
      "To studying": "不定詞なら To study English ... です。to のすぐあとに studying は置けません。",
      "Studied": "studied は過去形・過去分詞で、ここで「学ぶこと」という主語にはなりません。"
    }
  },
  "VERB-L2-007": {
    "choices": {
      "play": "play は原形。前置詞 at のあとで行動を名詞のように扱うには playing です。",
      "to play": "good at to play と前置詞のあとに不定詞は続けられません。",
      "played": "played は過去形・過去分詞で、得意な活動を表すこの位置には合いません。"
    }
  },
  "VERB-L2-008": {
    "choices": {
      "go": "提案で How about ...? に行動を続けるなら、go の原形を going にします。",
      "to go": "How about to go ...? とは言いません。about は前置詞です。",
      "went": "went は過去の行動。今夜これからすることを提案しています。"
    }
  },
  "SYN-L2-001": {
    "choices": {
      "that": "that は内容を導けますが、母の帰宅とテレビを見ていた時の関係を示しません。",
      "if": "if は「もし帰宅したら」という条件になります。ここでは実際に帰宅した時の出来事です。",
      "so": "so は「だから」と結果を示します。テレビを見ていたために母が帰宅したという意味になってしまいます。"
    }
  },
  "SYN-L2-002": {
    "choices": {
      "but": "but は予想に反する内容をつなぎます。ここでは雨が家にいた理由です。",
      "or": "or は二者択一などを示します。家にいたことと雨は選択肢ではありません。",
      "that": "that は内容を導けますが、この位置で「〜なので」という理由は表せません。"
    }
  },
  "SYN-L2-003": {
    "choices": {
      "if": "if は「〜かどうか」など。ここでは優しいと思う、という考えの中身を述べます。",
      "when": "when は「〜するとき」。彼が優しいという判断の中身を示す接続詞ではありません。",
      "because": "because は理由を示し、「優しいから考える」という別のつながりになります。"
    }
  },
  "SYN-L2-004": {
    "choices": {
      "I": "I は贈る側などの主語の形。ここでは受け取る人です。",
      "my": "my は my friend のように名詞を修飾します。人をそのまま表す形ではありません。",
      "mine": "mine は「私のもの」で、受け取る人を表しません。"
    }
  },
  "SYN-L2-006": {
    "choices": {
      "he": "he は呼ぶ側の主語に使います。ここでは呼ばれる相手です。",
      "his": "his は「彼の・彼のもの」。呼ぶ対象の本人は him です。",
      "he's": "he’s は he is などの短縮形です。call の目的語にはできません。"
    }
  },
  "SYN-L2-008": {
    "choices": {
      "is": "is は単数用。many books は何冊もの本です。",
      "am": "am は I に合わせる形です。",
      "was": "was は過去の単数形です。過去の複数なら were です。"
    }
  },
  "SYN-L2-009": {
    "choices": {
      "Are": "Are there any bottles? のように複数の物を尋ねる形です。milk はここでは数えない名詞です。",
      "Do": "存在を尋ねる There is ... の疑問文では is を前に移し、do は使いません。",
      "Does": "does は一般動詞の疑問文に使えますが、ここで尋ねるのは be 動詞を使った存在です。"
    }
  },
  "PASV-L3-001": {
    "choices": {
      "builds": "builds は寺が何かを建てる側の現在形。寺は建てられた側です。",
      "built": "built だけでは受け身になりません。They built the temple. なら建てた人が主語です。",
      "is building": "is building は今まさに建てている側。400年前に建てられた話です。"
    }
  },
  "PASV-L3-002": {
    "choices": {
      "speaks": "English speaks ... だと言語自身が話す側になってしまいます。",
      "spoke": "spoke は話した側の過去形。英語が各地で話されている事実とは違います。",
      "speaking": "speaking は -ing 形だけで、この文の受け身の述語にはなりません。"
    }
  },
  "PASV-L3-003": {
    "choices": {
      "made": "My mother made these cookies. なら能動文。クッキーを主語にするには were を添えます。",
      "are making": "are making は今作っている側。クッキーは作られた物です。",
      "make": "make は作る側の現在形で、by my mother の役割と合いません。"
    }
  },
  "PART-L3-001": {
    "choices": {
      "play": "girl play と原形を置くだけでは、女の子を後ろから説明できません。",
      "plays": "plays を述語にすると is my sister と述語が二つになります。who plays ... なら自然です。",
      "played": "played は過去形など。ピアノを弾いている本人を説明するには playing です。"
    }
  },
  "PART-L3-002": {
    "choices": {
      "write": "write は書く側の原形。本は書かれた物です。",
      "wrote": "wrote は過去形。a book someone wrote ... のように書いた人を補えば使えます。",
      "writing": "writing は書いている側を描き、本自体が書き手になってしまいます。"
    }
  },
  "PART-L3-003": {
    "choices": {
      "stand": "stand を名詞の直後にそのまま置いて、立っている少年とは言えません。",
      "stood": "stood は過去形。the boy who stood there なら過去にそこに立った少年です。",
      "stands": "stands を使うなら the boy who stands ... のように節を作ります。"
    }
  },
  "BINF-L3-001": {
    "choices": {
      "washed": "washed は過去形ですが、過去という情報はすでに made が担います。",
      "to wash": "受け身の I was made to wash ... なら to が要ります。能動の made me には原形です。",
      "washing": "washing は動作中の様子。make + 人に何かをさせる形には原形が続きます。"
    }
  },
  "BINF-L3-002": {
    "choices": {
      "to go": "受け身の He was seen to go ... と異なり、能動の saw him のあとに to は置きません。",
      "gone": "gone は過去分詞で、彼が部屋に入っていく動作を最初から捉える形にはなりません。",
      "goes": "goes は he が主語の現在形。ここでは saw him に続く原形です。"
    }
  },
  "BINF-L3-003": {
    "choices": {
      "to help": "let me to help とは言いません。許す・させる let のあとでは to を挟みません。",
      "helps": "helps は he helps などの形。let me に続く動作は原形です。",
      "helping": "helping は活動・進行の形。ここでは let + 人 + 原形です。"
    }
  },
  "VOCAB-L1-001": {
    "choices": {
      "tall": "tall は「背が高い」。背丈と全体の大きさでは比べる軸が違います。",
      "long": "long は長さを表す「長い」です。",
      "old": "old は年齢や古さを表し、大きさの反対ではありません。"
    }
  },
  "VOCAB-L1-002": {
    "choices": {
      "big": "big は大きさを表します。",
      "happy": "happy は気持ちが「幸せな」という意味です。",
      "fast": "fast は速さを表し、温度は表しません。"
    }
  },
  "VOCAB-L1-003": {
    "choices": {
      "apple": "apple はリンゴという果物です。",
      "table": "table は家具のテーブルです。",
      "color": "color は色の種類で、犬が属する生き物の分類ではありません。"
    }
  },
  "VOCAB-L1-004": {
    "choices": {
      "milk": "milk は飲む牛乳。図書館で読むものにはなりません。",
      "shoe": "shoe は履く靴です。",
      "door": "door は開閉するドアで、読む本とは別です。"
    }
  },
  "VOCAB-L1-005": {
    "choices": {
      "January": "January は月の名前「1月」です。",
      "Winter": "Winter は季節の「冬」です。",
      "Red": "Red は色の「赤」です。"
    }
  },
  "VOCAB-L1-006": {
    "choices": {
      "chair": "chair は座る椅子です。",
      "grass": "grass は草そのものを表します。",
      "stone": "stone は石で、毎朝飲む飲み物ではありません。"
    }
  },
  "VOCAB-L1-007": {
    "choices": {
      "left": "left は「左」。反対は right です。",
      "open": "open は「開いた」で、方向を表しません。",
      "fast": "fast は「速い」。反対は slow です。"
    }
  },
  "VOCAB-L1-008": {
    "choices": {
      "animal": "animal は動物。バナナは植物の果実です。",
      "color": "color は色そのもの。yellow は色ですが、banana は果物です。",
      "day": "day は一日という時間です。"
    }
  },
  "VOCAB-L2-001": {
    "choices": {
      "station": "station は駅。ここで伝えたい勤務先は病院です。",
      "library": "library は図書館。医療を行う施設を指す単語ではありません。",
      "kitchen": "kitchen は台所で、病院という建物の名前ではありません。"
    },
    "cue": "姉が勤務する病院について話しています。"
  },
  "VOCAB-L2-002": {
    "choices": {
      "water": "water は水。蛇口を閉めるなら turn off the tap と言います。",
      "music": "music は音楽。止めるなら turn off the music が自然です。",
      "color": "color は色で、寒さを防ぐために閉めるものではありません。"
    }
  },
  "VOCAB-L2-003": {
    "choices": {
      "somewhere": "somewhere はどこかという場所。食べたい物そのものを指すのは something です。",
      "someone": "someone は誰かという人を指します。",
      "sometimes": "sometimes はときどきという頻度です。"
    }
  },
  "VOCAB-L2-004": {
    "choices": {
      "countries": "countries は国。Japanese や French はここでは言語名です。",
      "subjects": "subjects は学校の科目など。speak の対象として言語を挙げています。",
      "animals": "animals は動物で、話せる言語の数とはつながりません。"
    }
  },
  "VOCAB-L2-005": {
    "choices": {
      "time": "five days at a time なら「一度に5日間」。ここは毎週の通学日数です。",
      "year": "five days a year だと「年間5日」という別の日数です。",
      "hour": "five days an hour では1時間に5日という単位になり、意図に合いません。"
    },
    "cue": "普段、1週間のうち何日通学するかを説明します。"
  },
  "VOCAB-L2-006": {
    "choices": {
      "early": "early は「早い」で、寝不足で疲れた状態は表しません。",
      "clean": "clean は「清潔な」。睡眠不足から来る状態とは違います。",
      "short": "short は長さや背が低いことを表します。短かったのは睡眠時間で、ここでは自分の疲れを伝えます。"
    }
  },
  "VOCAB-L3-001": {
    "choices": {
      "library": "library は図書館です。今回は医師が勤める病院の名前を問うています。",
      "station": "station は駅などの施設です。",
      "bakery": "bakery はパン店です。"
    },
    "cue": "医師である兄の勤務先が病院だと伝えます。"
  },
  "VOCAB-L3-002": {
    "choices": {
      "take off": "take off はコートを脱ぐこと。寒さに備えて着る動作と反対です。",
      "give up": "give up は諦める、手放すという意味です。",
      "look for": "look for は探すこと。見つけたコートに袖を通す動作は put on です。"
    }
  },
  "VOCAB-L3-003": {
    "choices": {
      "hungry": "hungry はおなかがすいていること。ここでの訴えは疲れです。",
      "happy": "happy はうれしい気持ちです。",
      "angry": "angry は怒った気持ち。tired は体の疲れです。"
    },
    "cue": "寝不足による疲れを訴えています。"
  },
  "VOCAB-L3-004": {
    "choices": {
      "lazy": "lazy は怠けがちな様子。人に親切にする性質とは違います。",
      "boring": "boring は退屈させることです。",
      "dirty": "dirty は汚れた状態です。"
    }
  },
  "VOCAB-L3-005": {
    "choices": {
      "do": "do homework のように作業を行うときに使います。決断を下す組み合わせは make a decision です。",
      "put": "put は置く動作。決断を下すとは言えません。",
      "say": "say は言葉を発する動作。決断すること自体とは違います。"
    }
  },
  "VOCAB-L3-006": {
    "choices": {
      "terrible": "terrible はひどい天気。出かけたくなる好天とは逆です。",
      "cloudy": "cloudy は曇り。好天で気持ちがいいという評価自体は表しません。",
      "rainy": "rainy は雨の天気。晴れて気持ちいいという場面と合いません。"
    },
    "cue": "ピクニックにぴったりの、気持ちのよい天気です。"
  },
  "VOCAB-L4-001": {
    "choices": {
      "give in": "give in は降参すること。give in to temptation なら誘惑に負ける、です。",
      "give off": "give off はにおいや光などを発することです。",
      "give out": "give out は配る、尽きるなどの意味。喫煙をやめるという意味にはなりません。"
    }
  },
  "VOCAB-L4-002": {
    "choices": {
      "came across": "come across は偶然見つけること。自分でアイデアを考え出すのは come up with です。",
      "came down with": "come down with は病気にかかるときに使います。",
      "came over": "come over は人が立ち寄るなどの意味です。"
    },
    "cue": "チームが自分たちで新しい案を考え出しました。"
  },
  "VOCAB-L4-003": {
    "choices": {
      "call on": "call on は人を訪問する、人に求めるなどの意味です。",
      "call out": "call out は声を上げることなど。試合の中止を表しません。",
      "call up": "call up は電話をかける、呼び出すなどの意味です。"
    }
  },
  "VOCAB-L4-004": {
    "choices": {
      "of": "famous と理由をつなぐ組み合わせは famous for です。famous of its temples とは言いません。",
      "as": "famous as a temple town なら「寺の町として有名」。寺が有名な理由なら for です。",
      "with": "with は一緒にいることなどを表します。何で有名かを示す標準の形は for です。"
    }
  },
  "VOCAB-L4-005": {
    "choices": {
      "amount": "amount は量。数える products なら a large number of は使えますが、種類の幅とは違います。",
      "number": "a large number of products は製品の数が多いこと。a wide range of は種類の幅です。",
      "piece": "a piece of ... は一片・一個の意味。品ぞろえの広さを表せません。"
    }
  },
  "VOCAB-L4-006": {
    "choices": {
      "spend": "spend は時間やお金を費やすこと。消灯で節電するなら save です。",
      "waste": "waste electricity は電気を無駄にするという逆の意味です。",
      "pay": "pay for electricity は電気代を払うこと。消費量を抑えることは save です。"
    }
  },
  "VOC-L5-001": {
    "choices": {
      "boring": "boring は退屈させるという意味。夢中になったという評価と逆です。",
      "confusing": "confusing は分かりにくいこと。強く引き込むという意味はありません。",
      "tiring": "tiring は疲れさせること。魅力があって読まずにいられないとは違います。"
    }
  },
  "VOC-L5-002": {
    "choices": {
      "shallow": "shallow は表面的で浅いという逆の意味です。",
      "narrow": "narrow は範囲が狭いこと。深く理解しているという評価とは別です。",
      "hollow": "hollow は中身がない、うわべだけのことです。"
    }
  },
  "VOC-L5-003": {
    "choices": {
      "remained": "remained は以前の状態のまま。天気が急に変わった場面と逆です。",
      "continued": "continued は続いたこと。雨が降り出した変化を伝える語ではありません。",
      "stayed": "stayed sunny なら晴れたままでした。変化を示すには changed です。"
    }
  },
  "VOC-L5-004": {
    "choices": {
      "do": "do は作業の実行。a decision と組みにして「決める」と言うときは make です。",
      "put": "put は置くという動作です。",
      "have": "have a decision は決定がすでにある状態にも読めます。今決断を下すのは make a decision です。"
    }
  },
  "VOC-L5-005": {
    "choices": {
      "take": "take notice of は「気に留める」。attention と to を使う組み合わせは pay attention to です。",
      "make": "make は作ること。make attention to とは言いません。",
      "do": "do は作業を行うこと。注意を向ける定型表現では pay を使います。"
    }
  },
  "VOC-L5-006": {
    "choices": {
      "did": "do work は作業をすること。進歩を遂げる表現は make progress です。",
      "took": "took a step は一歩踏み出したこと。took progress とは言いません。",
      "got": "got better は向上したこと。progress を使うなら made progress が自然です。"
    }
  },
  "VOC-L5-007": {
    "choices": {
      "detailed": "detailed は細部まで詳しいこと。不明瞭という意味とは違います。",
      "strict": "strict は厳しいこと。厳しさと明確さは別です。",
      "urgent": "urgent は急を要すること。分かりにくいとは限りません。"
    }
  },
  "VOC-L5-008": {
    "choices": {
      "cancel": "cancel は取りやめること。postpone では実施時期を後にずらします。",
      "attend": "attend は参加することです。",
      "finish": "finish は終えることです。"
    }
  },
  "VOCB-L6-001": {
    "choices": {
      "cancel": "cancel は会議を取りやめること。来週に日程を移すことを明示するなら postpone です。",
      "attend": "attend は会議に出席することです。",
      "promote": "promote は宣伝する・促進するなどの意味です。"
    }
  },
  "VOCB-L6-002": {
    "choices": {
      "pessimistic": "pessimistic は悲観的。失敗しても前向きでいるという意味と逆です。",
      "anxious": "anxious は不安を感じること。よい結果を期待する態度とは違います。",
      "reluctant": "reluctant は気が進まないこと。将来を明るく見ることではありません。"
    },
    "cue": "うまくいかなかった後も、将来を前向きに考えていました。"
  },
  "VOCB-L6-003": {
    "choices": {
      "confusing": "confusing は分かりにくいこと。聞き手を納得させる力とは違います。",
      "trivial": "trivial は取るに足りないという意味です。",
      "vague": "vague は曖昧なこと。この場面で問う説得力は compelling です。"
    }
  },
  "VOCB-L6-004": {
    "choices": {
      "put off": "put off は先延ばしにすること。変化を起こすのとは方向が違います。",
      "call off": "call off は中止することです。",
      "take after": "take after は親などに似ていることです。"
    }
  },
  "VOCB-L6-005": {
    "choices": {
      "shallow": "shallow は知識が浅いという逆の意味です。",
      "vague": "vague はぼんやりして不確かなことです。",
      "narrow": "narrow は対象範囲が狭いこと。全体にわたって詳しいという評価とは違います。"
    },
    "cue": "フランス語に幅広く精通していることを伝えます。"
  },
  "VOCB-L6-006": {
    "choices": {
      "conflict": "conflict は対立そのもの。交渉で折り合った結果とは違います。",
      "dispute": "dispute は論争や争い。双方が譲った合意は compromise です。",
      "failure": "failure は失敗。ここで到達したのは妥協による合意です。"
    }
  },
  "VOCAB-L4-101": {
    "choices": {
      "make": "make an effort は努力すること。頼み事をする表現は do someone a favor です。",
      "give": "give me a hand なら「手を貸して」。a favor には do を組み合わせます。",
      "take": "take a favor では相手のために頼みを聞くという意味になりません。"
    }
  },
  "VOCAB-L4-102": {
    "choices": {
      "obvious": "obvious は明白なこと。理解できないほどややこしいのは confusing です。",
      "simple": "simple は単純なことです。",
      "helpful": "helpful は役に立つこと。説明そのものの分かりにくさを表しません。"
    }
  },
  "VOCAB-L4-103": {
    "choices": {
      "accepted": "accepted は招待を受け入れたという逆の意味です。",
      "received": "received は招待が届いたこと。参加を断ったかどうかまでは分かりません。",
      "expected": "expected は招待を予想していたことです。"
    },
    "cue": "誘われましたが都合がつかず、参加を断りました。"
  },
  "MOD-L3-001": {
    "choices": {
      "may": "may は許可。静かにしてもよい、では規則としての義務を伝えません。",
      "can": "can は可能・許可。静かにできることと、そうする義務は別です。",
      "will": "will は予測や意志。図書館の規則そのものを示すのは must です。"
    }
  },
  "MOD-L3-002": {
    "choices": {
      "must not": "must not は休んではいけないという禁止です。",
      "don't have to": "don’t have to は休む必要がないという意味です。",
      "were": "were は過去の be 動詞で、were take と続けられません。"
    }
  },
  "MOD-L3-003": {
    "choices": {
      "must": "must は行く義務がある、という逆の意味です。",
      "have to": "have to は行かなければならない、です。",
      "should": "should は行ったほうがよいという助言。行く必要がないとは違います。"
    }
  },
  "MOD-L3-004": {
    "choices": {
      "Must": "Must you ...? は「どうしてもあなたが〜しなければならないの？」と義務を問います。",
      "Should": "Should you ...? は相手がそうすべきかを尋ねる形です。",
      "May": "許可を尋ねるなら May I ...?。相手に塩を取ってと頼むには Could you ...? です。"
    }
  },
  "MOD-L3-101": {
    "choices": {
      "has to": "has to は he・she などに使います。主語は I です。",
      "having to": "I having to ... だけでは文の述語がありません。",
      "have": "have だけでは義務になりません。to cook と続けます。"
    }
  },
  "MOD-L3-102": {
    "choices": {
      "must": "must touch は触らなくてはいけないという逆の意味です。",
      "have to": "have to touch は触る義務があることです。",
      "may": "may touch は触ってもよいという許可です。"
    }
  },
  "MOD-L3-103": {
    "choices": {
      "shouldn't": "shouldn’t は予約しないほうがよいという助言です。",
      "haven't": "haven’t に動詞の原形 book は続きません。",
      "are": "are booking なら予約中。are book とは言いません。"
    }
  },
  "MOD-L3-104": {
    "choices": {
      "should": "should stay up は夜更かしを勧めることになります。",
      "aren't": "aren’t に原形 stay を直接は続けません。",
      "haven't": "haven’t stayed up なら夜更かしをしていないという報告で、助言ではありません。"
    }
  },
  "MOD-L3-105": {
    "choices": {
      "must": "must buy は買わなければならないという義務です。",
      "have to": "have to buy も買う必要があるという意味です。",
      "should": "should buy は購入を勧めます。無料なので必要ないと伝えるなら don’t have to です。"
    }
  },
  "MOD-L3-106": {
    "choices": {
      "must": "must はそれ自体が助動詞なので doesn’t must とは重ねません。",
      "has to": "主語が she でも三単現は doesn’t が示すので、後ろは has ではなく have です。",
      "having to": "doesn’t の後ろは原形です。having は置けません。"
    }
  },
  "MOD-L3-107": {
    "choices": {
      "May": "May I ...? は自分がしてよいかを尋ねる形。相手にゆっくり話してと頼む文です。",
      "Should": "Should you ...? は相手がそうすべきかを尋ねます。",
      "Must": "Must you ...? は相手にその必要があるかを問い、丁寧な依頼とは響きが違います。"
    }
  },
  "MOD-L3-108": {
    "choices": {
      "May you open": "May you ... は願いを表すことはありますが、相手にドアを開けてと頼む普通の形ではありません。",
      "Must you open": "Must you open ...? は開ける必要があるのかという問いです。",
      "Are you open": "Are you open ...? では open を動詞の原形として目的語の the door に続けられません。"
    }
  },
  "IQ-L3-001": {
    "choices": {
      "is he": "Where is he? は単独の質問。文の中に置くと where he is の語順になります。",
      "does he": "Where does he live? なら住む場所を尋ねられます。does he だけではここで必要な「いる」を表せません。",
      "he does": "he does は行為についての形。今どこにいるかは he is です。"
    }
  },
  "IQ-L3-002": {
    "choices": {
      "is it": "What time is it? は直接の質問。Do you know ...? の中は it is です。",
      "does it": "does it には行動を表す動詞などが要ります。時刻は be 動詞で尋ねます。",
      "it does": "it does は何かをすること。時刻を指すのは it is です。"
    }
  },
  "IQ-L3-003": {
    "choices": {
      "were you": "Why were you late? は直接の質問。Tell me why ... のあとでは主語が先です。",
      "was you": "疑問文の語順になっており、was も you に合いません。",
      "you was": "you に対応する過去の be 動詞は were です。"
    }
  },
  "IQ-L3-004": {
    "choices": {
      "what": "what は「何を」。she likes music はすでに目的語 music がある文です。",
      "that": "that は内容を述べる語。好きかどうか、という未解決の問いには if が合います。",
      "who": "who は「誰」。この節は主語 she と目的語 music がそろっています。"
    }
  },
  "IQ-L3-005": {
    "choices": {
      "is the station": "Where is the station? は直接の質問。Can you tell me ... の中では the station is です。",
      "does the station": "does は一般動詞の問いに使います。駅がどこにあるかは be 動詞で表します。",
      "the station does": "the station does は駅が何をするかという形で、場所を表せません。"
    }
  },
  "TENSE-L3-003": {
    "choices": {
      "helping": "I helping ... だけでは文の述語がありません。",
      "helped": "helped はすでに手伝ったという過去の報告です。",
      "am help": "am helping なら今手伝っているところ。am help とは言いません。"
    }
  },
  "TENSE-L3-004": {
    "choices": {
      "cook": "I cook dinner. は習慣の説明。今話せない理由は料理の最中だからです。",
      "cooked": "cooked は過去に料理したという意味です。",
      "was cooking": "was cooking は過去のある時点で料理中だったことです。"
    }
  },
  "TENSE-L3-101": {
    "choices": {
      "rains": "It rains ... は雨が降る習慣・傾向など。目の前の雲からの予想には is going to rain が合います。",
      "rained": "rained はもう降ったという過去の話です。",
      "has rained": "has rained は今までに降ったこと。soon はこれからの見込みです。"
    }
  },
  "TENSE-L3-102": {
    "choices": {
      "Do you go": "Do you go ...? は習慣などの問いで、普通は Yes, I do. と答えます。",
      "Will you": "Will you visit ...? なら未来の疑問文ですが、空欄の直後にはすでに to があり、返事も I am です。",
      "Did you go": "Did you go ...? は過去の質問。next month と Yes, I am. に合いません。"
    }
  },
  "VBL-L4-001": {
    "choices": {
      "Feel": "Feel tired. は命令として読めます。ここは彼女が早く寝た理由を添える部分です。",
      "Felt": "She felt tired. なら独立した文です。先頭に Felt tired, と置いて彼女の動作は表せません。",
      "To feel": "To feel tired は「疲れを感じるために」という目的になります。"
    }
  },
  "VBL-L4-002": {
    "choices": {
      "Writing": "Writing ... では本が書いている側になってしまいます。",
      "Write": "Write ... は書きなさいという命令にも読めます。",
      "To write": "To write ... は書く目的を表します。本がやさしく書かれているという受け身にはなりません。"
    }
  },
  "VBL-L4-004": {
    "choices": {
      "Not known": "Not known は「知られていない」という受け身。知らなかったのは彼自身です。",
      "Don't know": "Don’t know は分詞の形ではありません。独立した文なら He didn’t know ... です。",
      "Knowing not": "分詞の句全体を否定する not は通常 knowing の前に置きます。"
    }
  },
  "PART-L6-001": {
    "choices": {
      "Not known": "Not known は人から知られていない状態。ここでは本人が何を言うべきか分からないのです。",
      "Don't know": "Don’t know はこの位置で主語を共有する分詞の句になりません。",
      "Not to know": "Not to know は不定詞。知らなかったので黙っていたという理由を添えるなら Not knowing ... です。"
    }
  },
  "SUBJ-L4-002": {
    "choices": {
      "rains": "If it rains, we’ll stay home. は実際に降る可能性を考える条件。ここは今の仮の状況です。",
      "has rained": "has rained は今までに降ったこと。今降っていたら、という想像ではありません。",
      "rain": "主語 it の現在形でも rains です。ここで指定された仮定では rained を使います。"
    },
    "cue": "今は降っていません。もし今降っていたら、と想像しています。"
  },
  "SUBJ-L4-004": {
    "choices": {
      "will": "will は現実の申し出や見込み。実際には時間が足りない場合の仮の結果は would です。",
      "can": "can は今できる能力。想像の条件なら could や would が合います。",
      "am": "am help とは言いません。am helping なら現在進行中です。"
    }
  },
  "SUBJ-L4-005": {
    "choices": {
      "is knowing": "know は通常、知っている状態を表し、この意味では is knowing と進行形にしません。",
      "has known": "has known は今まで知っていたという経験・継続。実際にはそうでもないのに、という距離を表しません。",
      "know": "主語 he に原形 know は合いません。ここでは知っているかのように振る舞うため knew です。"
    }
  },
  "SUBJ-L4-006": {
    "choices": {
      "win": "If you win ... なら現実に当たる場合を想定する形。What would you do ...? は仮の想像を求めています。",
      "have won": "have won はすでに当たったこと。ここでは想像上の当選です。",
      "would win": "if 節で条件を置くのは won。would はその条件のもとで何をするか、という結果側に使います。"
    }
  },
  "SUBJ-L5-006": {
    "choices": {
      "am": "I am rich. は現実の状態。ここでは実際とは違う条件を想像しています。",
      "will be": "will be rich は将来お金持ちになる予測です。",
      "have been": "have been rich は今までの経験や継続で、今の仮の条件ではありません。"
    }
  },
  "SYN-L4-001": {
    "choices": {
      "does he live": "Where does he live? は直接尋ねる語順です。",
      "lives he": "通常の英語では lives he と一般動詞を主語の前に置きません。",
      "he does live": "he does live は「確かに住んでいる」と強調する形。強調せず住所を尋ねるなら he lives です。"
    },
    "cue": "特に強調せず、彼がどこに住んでいるか尋ねます。"
  },
  "SYN-L4-002": {
    "choices": {
      "happily": "happily は「幸せそうに」という動作の様子です。人がどういう状態になったかには happy を使います。",
      "happiness": "happiness は「幸福」という名詞。ここは everyone の状態を表す形容詞です。",
      "to happy": "happy は動詞ではないため to happy という不定詞にはなりません。"
    }
  },
  "SYN-L4-003": {
    "choices": {
      "can you": "can you? と肯定を重ねると、驚きや新しい情報への反応などに響きます。いつもの確認の「泳げるよね？」には can’t you? です。",
      "don't you": "don’t は一般動詞に対応します。本文の助動詞は can です。",
      "aren't you": "aren’t は be 動詞に対応します。この文には can があります。"
    },
    "cue": "泳げると知っていて、「泳げるよね？」と念を押します。"
  },
  "SYN-L4-004": {
    "choices": {
      "How": "How beautiful this garden is! なら形容詞を前に出します。ここは a beautiful garden という名詞のまとまりです。",
      "Which": "Which はどの庭かを選ぶ問いで、感嘆を表しません。",
      "Very": "very は形容詞を強めますが、Very a beautiful garden ... とは並べません。"
    }
  },
  "REL-L5-001": {
    "choices": {
      "That": "That he said ... と内容を表すなら、彼が何を言ったかを別に置く必要があります。what は said の目的語の役割も果たします。",
      "Which": "which ならどれを選んだのかという問いなど。ここでは「彼が言ったこと」全体が主語です。",
      "Who": "who は人。ここでは言った人でなく、発言の中身が驚かせました。"
    }
  },
  "REL-L5-002": {
    "choices": {
      "that": "the thing that I wanted ... なら that の前に名詞が要ります。what はその名詞の意味も含みます。",
      "which": "which は通常、前の名詞を説明するか、どれかを尋ねます。ここは「伝えたかったこと」です。",
      "whose": "whose は所有を表し、ここで「〜するもの」をまとめる働きはありません。"
    }
  },
  "REL-L5-003": {
    "choices": {
      "which": "which を関係詞として使うなら、説明される名詞が必要です。",
      "whom": "whom は人を表す目的格。感謝しているのはしてくれた行為です。",
      "that": "that だけには「こと・もの」の意味は含まれません。what you did で行為全体を指します。"
    }
  },
  "VRB-L5-005": {
    "choices": {
      "Seeing": "Seeing ... とすると直後の主語 the town が丘から見ている側になります。",
      "To see": "To see ... は見る目的。ここでは町が丘から見られたときの姿です。",
      "See": "See ... と原形を置くと命令などに読め、町を受け身で説明できません。"
    }
  },
  "SYN-L5-001": {
    "choices": {
      "which": "which は物などを指します。強調しているのは人の John です。",
      "what": "what は「〜するもの・こと」を含む語で、It was John ... の強調をつなぐ語ではありません。",
      "whose": "whose を使うなら後ろに所有される名詞が要ります。ここは broke の主語を補います。"
    }
  },
  "SYN-L5-002": {
    "choices": {
      "what": "what は「〜したこと」。yesterday という強調した時を残りの文とつなぐ働きには合いません。",
      "which": "which は名詞の役割を補います。I met her は主語・動詞・目的語がそろっています。",
      "where": "where は場所のつながりを表し、yesterday は時です。"
    }
  },
  "SYN-L5-003": {
    "choices": {
      "what": "what は「〜するもの」まで含み、すでに置いた music と重なります。",
      "who": "who が指すのは人。music は人ではありません。",
      "whom": "whom は人の目的格。ここで補いたいのは helps の主語です。"
    }
  },
  "SYN-L5-004": {
    "choices": {
      "is": "is は今疲れている状態。今回はその夜疲れて寝たという過去の話です。",
      "has been": "has been は今までの状態を振り返る形。就寝したあの夜の状態には was が合います。",
      "will be": "will be はこれから疲れるという予測で、その夜すでに寝た理由になりません。"
    },
    "cue": "その夜疲れていた、と当時の様子を報告しています。"
  },
  "SYN-L5-006": {
    "choices": {
      "will": "will は今から見た未来。過去に聞いた時点から翌日を見た予定を報告するには would です。",
      "shall": "shall は主に一人称での申し出などに使います。they の過去時点の予定には合いません。",
      "can": "can は能力・可能性。来るつもりだという当時の予定そのものとは違います。"
    },
    "cue": "パーティーはもう終わっています。彼らが当時言っていた予定を振り返ります。"
  },
  "MODAL-L1-002": {
    "choices": {
      "plays": "主語が he でも can に続く動詞に -s は付けません。",
      "playing": "今している最中なら be + -ing。can のすぐ後ろで能力を述べる形は原形です。",
      "played": "過去の能力を伝えるなら could + 原形。can に過去形を直接つなげません。"
    }
  },
  "MODAL-L1-004": {
    "choices": {
      "speaks": "主語が he でも can に続く動詞に -s は付けません。",
      "speaking": "今している最中なら be + -ing。can のすぐ後ろで能力を述べる形は原形です。",
      "spoke": "過去の能力を伝えるなら could + 原形。can に過去形を直接つなげません。"
    }
  },
  "MODAL-L1-006": {
    "choices": {
      "comes": "主語が he でも can に続く動詞に -s は付けません。",
      "coming": "今している最中なら be + -ing。can のすぐ後ろで能力を述べる形は原形です。",
      "came": "過去の能力を伝えるなら could + 原形。can に過去形を直接つなげません。"
    }
  },
  "COMP-L2-004": {
    "choices": {
      "taller": "これは二つの程度に差があるときの比較級。as ... as では原級を挟みます。",
      "tallest": "これは一番を表す最上級で、同じ程度かを比べる形には入りません。",
      "more tall": "more で差を付けず、as と as の間に元の形をそのまま置きます。"
    }
  },
  "COMP-L2-005": {
    "choices": {
      "heavier": "これは二つの程度に差があるときの比較級。as ... as では原級を挟みます。",
      "heaviest": "これは一番を表す最上級で、同じ程度かを比べる形には入りません。",
      "more heavy": "more で差を付けず、as と as の間に元の形をそのまま置きます。"
    }
  },
  "COMP-L2-006": {
    "choices": {
      "faster": "これは二つの程度に差があるときの比較級。as ... as では原級を挟みます。",
      "fastest": "これは一番を表す最上級で、同じ程度かを比べる形には入りません。",
      "more fast": "more で差を付けず、as と as の間に元の形をそのまま置きます。"
    }
  },
  "COMP-L4-002": {
    "choices": {
      "very": "very fast のように原級を強めます。比較級の差が大きいと言うなら much や far です。",
      "more": "すでに比較級になっています。もう一度 more を付けず、差を much や far で強めます。",
      "so": "so fast のように原級を強められます。比較級を強調するなら so much faster のように much が必要です。"
    }
  },
  "CMP-L5-002": {
    "choices": {
      "very": "very fast のように原級を強めます。比較級の差が大きいと言うなら much や far です。",
      "more": "すでに比較級になっています。もう一度 more を付けず、差を much や far で強めます。",
      "so": "so fast のように原級を強められます。比較級を強調するなら so much faster のように much が必要です。"
    }
  },
  "CMP-L6-001": {
    "choices": {
      "very": "very fast のように原級を強めます。比較級の差が大きいと言うなら much や far です。",
      "more": "すでに比較級になっています。もう一度 more を付けず、差を much や far で強めます。",
      "so": "so fast のように原級を強められます。比較級を強調するなら so much faster のように much が必要です。"
    }
  },
  "CMP-L6-101": {
    "choices": {
      "very": "very fast のように原級を強めます。比較級の差が大きいと言うなら much や far です。",
      "more": "すでに比較級になっています。もう一度 more を付けず、差を much や far で強めます。",
      "too": "too hot は「暑すぎる」。比較の差の大きさを言うには much hotter です。"
    }
  },
  "COMP-L2-001": {
    "choices": {
      "interesting": "interesting は「面白い」と述べる元の形。than で程度の差を表すには more が必要です。",
      "most interesting": "most interesting は集団の中で一番という最上級です。",
      "interestingest": "interesting の比較級・最上級は通常 -er や -est でなく more・most を前に置きます。"
    }
  },
  "COMP-L2-002": {
    "choices": {
      "tall": "tall は身長が高いという性質だけを述べます。than で差を示すには taller です。",
      "tallest": "tallest は集団の中で一番背が高いことです。",
      "more tall": "tall は短い形容詞なので、普通の身長比較では taller を使います。"
    }
  },
  "COMP-L2-003": {
    "choices": {
      "high": "high は単に高いという性質で、日本の中の一番を示しません。",
      "higher": "higher は二つの高さを比べる形。ここは日本の山の中で一番という意味です。",
      "most high": "この意味での high の最上級は通常 highest です。"
    }
  },
  "COMP-L2-007": {
    "choices": {
      "exciting": "exciting はわくわくするという性質で、三つの中で一番とは示しません。",
      "more exciting": "more exciting は二つを比べる形。ここでは三つの中の一番です。",
      "excitingest": "excitingest は通常の最上級ではありません。most exciting とします。"
    }
  },
  "COMP-L2-008": {
    "choices": {
      "good": "good は形容詞。「より好き」は like ... better than ... という言い方です。",
      "best": "best は「一番好き」。than に続くもう一つとの比較には better です。",
      "well": "well は比較する前の形。二つの好みを比べるなら better です。"
    }
  },
  "COMP-L4-001": {
    "choices": {
      "old": "three years old は「3歳」。3歳年上と言うなら three years older です。",
      "oldest": "oldest は一番年上の人を示す形です。",
      "the older": "the older of the two なら「2人のうち年上のほう」。年齢差をそのまま述べるここでは the を挟みません。"
    }
  },
  "COMP-L4-003": {
    "choices": {
      "better": "better だけでも比較級ですが、「すればするほど」の二つ目にも the が必要です。",
      "the best": "the best は一番という最上級。練習に応じて少しずつ上達する関係は比較級で表します。",
      "good": "good は程度の変化を示さない原級です。"
    }
  },
  "COMP-L4-004": {
    "choices": {
      "sooner": "sooner は「より早く」ですが、対応する後半にも the を置きます。",
      "the soonest": "the soonest は最も早い時点。二つの変化を連動させるには比較級です。",
      "soon": "soon は「すぐに」で、早さの変化を比べません。"
    }
  },
  "COMP-L4-005": {
    "choices": {
      "high": "high は単に高いという原級。than の前では比較級です。",
      "highest": "highest は集団の中の一番を示す形で、than と組みません。",
      "as high": "as high を使えば as high as Mt. Fuji。ここは後ろが than です。"
    }
  },
  "CMP-L5-001": {
    "choices": {
      "much": "much は量が多いこと。「読めば読むほど」という量の増加には比較級 more が必要です。",
      "most": "most は最多という上限で、二つの量が一緒に増える比較級の形ではありません。",
      "many": "many は books のような複数の名詞に添えられますが、ここで read の程度が増すことは表せません。"
    }
  },
  "CMP-L5-003": {
    "choices": {
      "other": "other cities なら複数形。other city と単数をそのままは置けません。",
      "all": "all cities なら複数形が必要で、東京自身も集合から除く必要があります。",
      "some": "some city は「ある都市」。ほかのどの都市よりも大きいという意味にはなりません。"
    },
    "cue": "東京と日本のほかのすべての都市を一つずつ比べます。"
  },
  "CMP-L5-004": {
    "choices": {
      "possibly": "possibly は副詞です。as soon as you possibly can のように動詞と使えます。",
      "can": "as soon as I can のように主語を置けば使えますが、ここでは can の主語がありません。",
      "you": "as soon as you can なら自然です。you だけでは何ができるかを示す動詞が欠けます。"
    }
  },
  "SUBJ-L6-001": {
    "choices": {
      "If": "If it had not been for ... なら自然です。問題文の it の後ろに had がないので、先頭に Had を置く倒置です。",
      "Were": "今の仮定なら Were it not for ...。ここは been と過去の仮の結果が続きます。",
      "Should": "Should it ... には動詞の原形が要ります。過去に助けてもらったことを振り返る形ではありません。"
    }
  },
  "SUBJ-L6-002": {
    "choices": {
      "If": "If I were in your position ... なら自然です。この文では I の後ろに動詞がないので Were を前に出します。",
      "Had": "Had I been in your position ... なら過去の仮定。選択肢を入れるだけでは been がありません。",
      "Should": "Should I be ... とするなら be が必要です。ここでは現実と違う今の立場を仮定します。"
    }
  },
  "SUBJ-L6-003": {
    "choices": {
      "Did": "Did you need ...? は過去の必要を尋ねる疑問文です。",
      "Were": "Were you to need ... なら仮定を表せますが、この空欄では to が足りません。",
      "Had": "Had you needed ... なら過去の仮定。本文にあるのは原形 need です。"
    }
  },
  "SUBJ-L6-004": {
    "choices": {
      "Did": "Did に続くのは原形 know。known は過去分詞です。",
      "Have": "Have I known ...? では、過去の事実と違う条件を示す if 節の代わりになりません。",
      "If": "If I had known ... なら自然です。ここでは I と known の間に had がないので、Had I known ... とします。"
    }
  },
  "SUBJ-L6-006": {
    "choices": {
      "have": "I have more time. は実際に時間がある状態。wish の中の had は今は足りないという願いです。",
      "will have": "will have はこれから持つという予測で、今の状況が違ったらという意味とは異なります。",
      "would have": "would have は条件つきの結果などに使います。単に今の持ち時間がもっとあればという願いには had が自然です。"
    }
  },
  "REL-L6-001": {
    "choices": {
      "Whomever": "whomever は目的格。ここで空欄が担うのは wins の主語です。",
      "Whatever": "whatever は物事に使います。選挙に勝つ人を指すのは whoever です。",
      "However": "however は方法や程度の表現で、人を表す主語にはなりません。"
    }
  },
  "REL-L6-002": {
    "choices": {
      "Whoever": "whoever は「誰が〜しても」。ここで尋ねるのは起こる出来事です。",
      "However": "however は「どんなに・どんなやり方で」などで、happens の主語がなくなります。",
      "Whichever": "whichever は決まった候補のどれか。ここは起こりうること全般を指します。"
    }
  },
  "REL-L6-003": {
    "choices": {
      "Whatever": "whatever は物事を表す語。「どんなに一生懸命」という程度を hard と組んで表すのは however です。",
      "Whichever": "whichever はどれを選ぶかを表し、努力の程度は表しません。",
      "Whoever": "whoever は誰が行うかを示します。ここでは行う人はすでに you です。"
    }
  },
  "REL-L6-004": {
    "choices": {
      "wherever": "wherever は「どこであっても」。3種類のデザートのうちどれを選ぶかには使えません。",
      "whoever": "whoever は選ぶ人や誰かを指し、デザートを指しません。",
      "however": "however は方法や程度を表し、「選んだ一つ」を指しません。"
    }
  },
  "INV-L6-001": {
    "choices": {
      "I have seen": "I have never seen ... なら普通の語順。Never を文頭に出すと have が主語より前に出ます。",
      "I had seen": "I had seen は過去を基準とする普通の語順。ここは Never を前に出し、今までの経験を述べています。",
      "have I saw": "have I の語順は合っていますが、have のあとに過去形 saw は置けません。過去分詞は seen です。"
    }
  },
  "INV-L6-002": {
    "choices": {
      "he was": "He was so exhausted that ... は普通の語順。程度を強調して So exhausted を前に出すと was he になります。",
      "he is": "現在形 is は fell という過去の出来事に合わず、倒置もできていません。",
      "was him": "was の後ろに移っても、彼は文の主語なので him ではなく he です。"
    }
  },
  "INAN-L6-001": {
    "choices": {
      "protected": "protected us from ... は害から「守った」。ここで言いたいのは雪が外出を妨げたことです。",
      "avoided": "avoid は人が行為などを避ける語。avoided us from going out とは言いません。",
      "refused": "refuse to go は「行くのを断る」。雪が人の外出を阻んだ形は prevent 人 from ... です。"
    },
    "cue": "大雪のせいで外出できなかった、と伝えます。"
  },
  "INAN-L6-002": {
    "choices": {
      "arrived": "We arrived at the station. なら到着した人を主語にします。arrived us to とは言いません。",
      "reached": "We reached the station. なら自然。reached us to the station という並びはできません。",
      "went": "We went to the station. なら人が移動します。walk を主語に went us to とはできません。"
    }
  },
  "CAUS-L6-001": {
    "choices": {
      "to rewrite": "受け身の The students were made to rewrite ... なら to が要ります。能動の made the students には原形です。",
      "rewriting": "rewriting は書き直している途中の形。make + 人 + 動作による使役には原形を続けます。",
      "rewritten": "rewritten は書き直された物を述べる過去分詞。書き直すのは生徒自身です。"
    }
  },
  "CAUS-L6-002": {
    "choices": {
      "understand": "make myself understand は「自分に理解させる」という能動の読み。ここで伝えたいのは相手に自分の言うことを分かってもらうことです。",
      "understanding": "understanding は理解している側を表します。ここでは理解される側から言います。",
      "to understand": "make + 人 + 原形の形にも to は置きません。この文で求める意味には過去分詞 understood です。"
    }
  },
  "GER-L6-001": {
    "choices": {
      "to cry": "It’s no use ... の後ろで「〜してもむだ」と行為を示す標準の形は -ing です。",
      "cry": "cry という原形だけでは no use に続く活動を表せません。",
      "cried": "cried はすでに泣いたという過去形など。ここは泣く行為一般を表します。"
    }
  },
  "CMP-L6-002": {
    "choices": {
      "more successful": "more successful は比較級ですが、「努力すればするほど」の後半を導く the が欠けています。",
      "the most successful": "the most successful は一番という意味で、努力とともに変わる程度を表しません。",
      "as successful": "as successful は同等比較で使います。ここでは二つの変化を比較級どうしでつなげます。"
    }
  },
  "CMP-L6-003": {
    "choices": {
      "so large as": "so large as は否定文などで現れます。肯定の倍数表現の基本形は three times as large as です。",
      "as large": "as large だけでは後ろの比較対象を導く二つ目の as が抜けます。",
      "large as": "large as では大きさを比べる最初の as がありません。"
    }
  },
  "CMP-L6-004": {
    "choices": {
      "most precious": "most precious は最上級。後ろに than を取るのは比較級です。",
      "precious": "precious は元の形で、than を使った差を表せません。",
      "as precious": "同程度なら as precious as。本文の後ろは than です。"
    }
  },
  "CMP-L6-005": {
    "choices": {
      "so fast": "肯定の同等比較には as fast as を使います。not so fast as は否定文で使えます。",
      "faster": "faster than なら兄より速いこと。ここは後ろの as と組んで同じ速さを表します。",
      "more fast": "more fast は通常の比較級ではなく、同じ速さを表す形でもありません。"
    }
  },
  "MOD-L6-004": {
    "choices": {
      "would": "would は昔繰り返した動作の描写などに使えますが、would to be とはせず、昔あったという状態には used to be が合います。",
      "use": "過去の習慣・状態を述べる肯定文の形は used to です。",
      "was used": "was used to + 名詞・動名詞は「〜に慣れていた」。ここでは昔映画館があったと言っています。"
    }
  },
  "PASS-L6-002": {
    "choices": {
      "be dealt": "deal with a problem の with は受け身でも残ります。dealt だけだとこの問題に対処する意味になりません。",
      "deal with": "deal with は対処する側の形。問題は対処される側です。",
      "dealt with": "must のあとに過去分詞だけは置けません。受け身にする be が要ります。"
    }
  },
  "PRON-L1-101": {
    "choices": {
      "She": "She は文の主語です。名前が誰のものかを表すには Her name です。",
      "Hers": "Hers は「彼女のもの」と単独で使います。直後に name は付けません。",
      "Him": "Him は彼を・彼にで、所有も姉妹という人物も表せません。"
    }
  },
  "IMP-L1-101": {
    "choices": {
      "Is": "is は He is careful. のように人の様子を説明する形です。",
      "Are": "are は You are careful. のような説明。呼びかけや注意には原形 Be が必要です。",
      "Do": "careful は形容詞なので、Do careful. とは言えません。"
    }
  },
  "PLURAL-L1-101": {
    "choices": {
      "child": "child は子ども一人です。",
      "childs": "child は -s を付ける規則変化ではなく children になります。",
      "childrens": "children はすでに複数形です。さらに -s は付けません。"
    }
  },
  "PLURAL-L1-102": {
    "choices": {
      "country": "country は国一つ。many のあとには複数形が必要です。",
      "countrys": "country は子音字 + y で終わるので、y を i に変えて -es を付けます。",
      "countryes": "y を残して -es を付けるのでなく、-ies にします。"
    }
  },
  "ART-L1-101": {
    "choices": {
      "A": "A dog’s name ... だとまだ特定していない犬を持ち出す響きです。今回はすでに紹介した犬です。",
      "An": "dog は子音の音で始まるので an は使えません。",
      "Two": "2匹なら two dogs のように複数です。ここでは先ほどの1匹を指します。"
    }
  },
  "ART-L1-102": {
    "choices": {
      "a": "hour の h は発音せず、母音の音で始まるため an です。",
      "two": "two hours なら2時間。hour は複数形にする必要があります。",
      "many": "many hours なら何時間も、という意味で複数形が必要です。"
    }
  },
  "SYN-L2-101": {
    "choices": {
      "gives": "give me joy は「喜びをくれる」。give me happy のように形容詞だけは続きません。",
      "tells": "tell me a story は「話を聞かせる」。me happy で私の気分を変える意味にはなりません。",
      "takes": "take me home は「私を家に連れていく」。幸せな状態にするには make を使います。"
    }
  },
  "SYN-L2-102": {
    "choices": {
      "is": "is は今そこにあること。ten years ago は過去を指します。",
      "are": "are は現在で複数の物に対応します。",
      "were": "were は過去でも複数に使う形。ここでは木が1本です。"
    }
  },
  "SYN-L4-101": {
    "choices": {
      "bored": "bored は退屈を感じる側。ここでは映画が見る人を退屈させることを述べます。",
      "bore": "bore は動詞など。very のあとで映画の性質を示すには boring を使います。",
      "boringly": "boringly は動作を修飾する副詞。映画がどういうものかを述べる語は形容詞です。"
    }
  },
  "SYN-L4-102": {
    "choices": {
      "stay": "The window stays open. なら窓が開いたままでいること。stay the window open とは言いません。",
      "remain": "The window remains open. なら自然ですが、人に窓をその状態にしておくよう頼むなら leave を使います。",
      "become": "become open なら主語自身の状態が変化します。「窓を開けたままにする」の形ではありません。"
    }
  },
  "SYN-L4-103": {
    "choices": {
      "isn't he": "isn’t he? は He is ... に対応します。本文の述語は一般動詞 lives です。",
      "hasn't he": "hasn’t he? は完了形などの has に対応します。この文に has はありません。",
      "won't he": "won’t he? は will に対応します。ここでは現在の居住地の確認です。"
    }
  },
  "SYN-L4-104": {
    "choices": {
      "haven't you": "通常の念押しでは、本文が haven’t と否定なので、後ろを肯定の have you? にします。",
      "did you": "did you? は単純過去の確認。本文は have eaten の現在完了です。",
      "do you": "do you? は一般動詞の現在形の確認です。ここでは have を受けます。"
    }
  },
  "SYN-L4-105": {
    "choices": {
      "What": "What a kind sister ...! のように名詞を強調するなら What。kind という形容詞を先頭で強調するなら How です。",
      "Which": "Which は「どれ」という選択で、親切さへの感嘆を表しません。",
      "Very": "very kind は形容詞のまとまりですが、Very kind your sister is! はこの感嘆文の語順になりません。"
    }
  },
  "SYN-L4-106": {
    "choices": {
      "exciting a game": "感嘆文 What の後ろの語順は「冠詞 + 形容詞 + 名詞」です。",
      "exciting game": "game はここでは数える単数名詞なので冠詞が必要です。",
      "so exciting game": "so exciting a game という別の語順はありますが、so exciting game の並びでは冠詞が欠けます。"
    }
  },
  "SUBJ-L6-104": {
    "choices": {
      "stops": "stops は現在の習慣など。今も降り続ける雨に「やんでくれたら」と望む形は would stop です。",
      "will stop": "I hope it will stop raining. なら今後への希望。wish のあとで変化を願うこの形には would が合います。",
      "has stopped": "has stopped はもうやんだ状態。今はまだ雨が降っているので願っているのです。"
    }
  },
  "INV-L6-101": {
    "choices": {
      "I realized": "I realized ... は普通の語順。否定的な Not until ... を先頭に出したので主節も倒置します。",
      "I did realize": "I did realize ... は気づいたことを強調する語順で、倒置ではありません。",
      "realized I": "一般動詞 realize 自体を主語の前に置かず、過去を示す did を前に出します。"
    }
  },
  "INAN-L6-101": {
    "choices": {
      "caused": "cause someone to change なら自然。ここは change の前に to がありません。",
      "forced": "force someone to change なら強制を表せますが、to が要ります。",
      "got": "get someone to change なら働きかけて変えさせること。これにも to が必要です。"
    }
  },
  "CAUS-L6-101": {
    "choices": {
      "fix": "have someone fix my watch なら人に修理してもらう能動の形。ここは my watch が先で、時計は修理される側です。",
      "to fix": "I have a watch to fix. は修理するべき時計があること。店で直してもらった出来事とは違います。",
      "fixing": "fixing だと時計が修理する側になってしまいます。物が受けた行為には fixed です。"
    }
  },
  "GER-L6-101": {
    "choices": {
      "hear": "look forward to の to は前置詞です。不定詞のように hear の原形は続けません。",
      "be heard": "be heard は聞いてもらう側。ここでは自分が相手からの便りを受け取ることを楽しみにしています。",
      "have heard": "have heard はすでに聞いたこと。前置詞 to のあとで楽しみな行為を表すには hearing です。"
    }
  },
  "GER-L6-102": {
    "choices": {
      "to tell": "There is no way to tell ... なら自然ですが、There is no to tell ... とは言いません。",
      "tell": "There is no telling ... はこれから起きることは分からないという定型表現で、原形にはしません。",
      "told": "told は過去形・過去分詞で、「予測することはできない」の定型の -ing の位置には合いません。"
    }
  },
  "CMP-L6-102": {
    "choices": {
      "so": "so difficult はとても難しいこと。「さらに難しい」と比較級を強めるには even more difficult です。",
      "too": "too difficult は難しすぎること。比較の差がさらに大きいという意味とは違います。",
      "such": "such a difficult exam なら名詞全体を強めます。such more difficult とは言いません。"
    }
  },
  "CMP-L6-103": {
    "choices": {
      "Earlier": "「早く起きるほど」を後半の the more ... と対応させるには、前半にも the が要ります。",
      "The earliest": "the earliest は一番早いという最上級で、二つの変化が連動する表現ではありません。",
      "The more early": "early の比較級は earlier です。the more early とは普通言いません。"
    }
  },
  "CMP-L6-104": {
    "choices": {
      "I like more": "I like it more は単独なら自然ですが、ここでは対応する the more を後半の先頭に置きます。",
      "more I like": "more だけでは the more ..., the more ... という対応になりません。",
      "the more like I": "the more の後ろは主語 I、動詞 like の順です。"
    }
  },
  "CMP-L6-105": {
    "choices": {
      "as longer as": "as ... as の間には比較級 longer でなく原級 long が入ります。",
      "long as": "twice long as では最初の as が抜けています。",
      "the longest as": "the longest は一番長いこと。2倍という長さの比率は twice as long as です。"
    }
  },
  "CMP-L6-106": {
    "choices": {
      "as books many as": "many は数を表し、books の前に置きます。",
      "more many books than": "more many と二重に数の比較を示す形にはできません。",
      "books as many as": "数を含むまとまりは as many books as の順です。books を最初には置きません。"
    }
  },
  "CMP-L6-107": {
    "choices": {
      "other lake": "other lakes なら複数形。ほかのどの湖よりもという意味は any other lake です。",
      "all lake": "all lakes なら複数形が必要で、琵琶湖自身も比較から除きます。",
      "any other of lake": "any other of lake という語順にはなりません。other が単数の lake を直接修飾します。"
    }
  },
  "CMP-L6-108": {
    "choices": {
      "Anyone": "anyone runs faster では「だれでも彼より速い」となり、彼が一番という説明に合いません。",
      "Everyone": "everyone なら全員が彼より速いという逆の説明になります。",
      "Someone": "someone なら彼より速い人が少なくとも一人いることになります。"
    }
  },
  "CMP-L6-109": {
    "choices": {
      "larger": "larger を使うなら larger than ...。後ろが as の比較ではありません。",
      "the largest": "the largest は一番大きいこと。二つの部屋の同等比較には使いません。",
      "large": "not large as では標準的な同等比較の最初の as または so がありません。"
    }
  },
  "CMP-L6-110": {
    "choices": {
      "sooner": "sooner は比較級。as ... as possible の間には原級を置きます。",
      "soonest": "soonest は最上級で、この二つの as の間には入りません。",
      "the soonest": "the soonest は最も早い時を指せますが、「できるだけ早く」の定型では soon を使います。"
    }
  },
  "MOD-L6-101": {
    "choices": {
      "would": "would often visit Kyoto なら繰り返した動作。以前の居住状態と今を対比するには used to live が自然です。",
      "am used to": "am used to living ... は今その生活に慣れていること。to のあとには living が必要です。",
      "was used to": "was used to living ... は当時その生活に慣れていたこと。以前住んでいたという事実とは別です。"
    }
  },
  "MOD-L6-102": {
    "choices": {
      "used": "昔の習慣の形は used to play です。ここに used だけ入れると to が欠けます。",
      "are used to": "are used to playing ... は今遊び慣れていること。原形 play は続けません。",
      "have": "have often played なら今までに何度も遊んだ経験。本文は play の原形で、子どものころを振り返っています。"
    }
  },
  "PASS-L6-103": {
    "choices": {
      "spoken": "someone spoke to me の to は、話しかけられた人を主語にしても残ります。",
      "spoke to": "was の後ろの受け身に必要なのは過去形 spoke でなく過去分詞 spoken です。",
      "speaking to": "I was speaking to a stranger. なら私が話す側です。ここは by a stranger で相手が話す側です。"
    }
  },
  "PASS-L6-104": {
    "choices": {
      "put": "put だけには会議を延期する意味はありません。put off が一組です。",
      "putting off": "was putting off は延期する側が動作中だったこと。会議は延期された側です。",
      "puts off": "puts off は三人称単数の現在形。was のあとで受け身を作るのは過去分詞 put です。"
    }
  }
};
