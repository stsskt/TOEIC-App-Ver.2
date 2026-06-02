/* TOEIC 文脈学習データ
   各エントリ: {word, meaning, pos, level, ex:[{en, ja}, ...]}
   ex は複数ストック。アプリが毎回ランダムに1文を選ぶ（速読＆文脈学習）。
   単語を追加したい場合は、このファイルの WORDS 配列に同じ形式で追記してください。 */
const WORDS = [
/* ===== Lv.400 ===== */
{word:"tragedy",meaning:"悲劇",pos:"名",level:"Lv.400",ex:[
 {en:"The factory fire was a tragedy that the whole town mourned for years.",ja:"その工場火災は、町全体が長年悼んだ悲劇だった。"},
 {en:"Losing the contract at the last minute felt like a tragedy to the sales team.",ja:"土壇場で契約を失ったことは、営業チームにとって悲劇のように感じられた。"}]},
{word:"courage",meaning:"勇気",pos:"名",level:"Lv.400",ex:[
 {en:"It took great courage for her to present the bold proposal to the board.",ja:"その大胆な提案を役員会に示すには、彼女に大きな勇気が必要だった。"},
 {en:"The manager praised the intern's courage in pointing out the error.",ja:"部長は、ミスを指摘したインターンの勇気を称賛した。"}]},
{word:"punish",meaning:"〜を罰する",pos:"動",level:"Lv.400",ex:[
 {en:"The company does not punish employees for reporting safety concerns.",ja:"その会社は、安全上の懸念を報告した従業員を罰することはない。"},
 {en:"Late submissions will be punished with a reduction in the final score.",ja:"提出が遅れると、最終得点の減点という形で罰せられる。"}]},
{word:"punishment",meaning:"罰則",pos:"名",level:"Lv.400",ex:[
 {en:"The punishment for violating the policy is a written warning.",ja:"その規定に違反した場合の罰則は、書面による警告である。"},
 {en:"Critics argued that the punishment was too severe for a minor mistake.",ja:"批評家は、軽微なミスに対して罰則が厳しすぎると主張した。"}]},
{word:"discrimination",meaning:"差別",pos:"名",level:"Lv.400",ex:[
 {en:"The new policy aims to eliminate discrimination in the hiring process.",ja:"新しい方針は、採用過程における差別をなくすことを目指している。"},
 {en:"Employees received training on how to prevent workplace discrimination.",ja:"従業員は、職場での差別を防ぐ方法について研修を受けた。"}]},
{word:"come up with",meaning:"〜を思いつく",pos:"熟",level:"Lv.400",ex:[
 {en:"The team came up with a creative solution to reduce shipping costs.",ja:"チームは輸送費を削減する独創的な解決策を思いついた。"},
 {en:"Can you come up with a few ideas before tomorrow's meeting?",ja:"明日の会議までにいくつかアイデアを思いつけますか。"}]},
{word:"put off",meaning:"〜を延期する",pos:"熟",level:"Lv.400",ex:[
 {en:"They decided to put off the launch until the software was fully tested.",ja:"彼らはソフトが十分にテストされるまで発売を延期することにした。"},
 {en:"The meeting was put off because several members were absent.",ja:"数名のメンバーが欠席したため、会議は延期された。"}]},
{word:"hold off on",meaning:"〜を延期する／保留にする",pos:"熟",level:"Lv.400",ex:[
 {en:"Let's hold off on the decision until we receive the final figures.",ja:"最終的な数字を受け取るまで、その決定は保留にしよう。"},
 {en:"The client asked us to hold off on production for a week.",ja:"顧客は私たちに、生産を一週間保留にするよう求めた。"}]},
{word:"bring up",meaning:"〜を育てる／話題に出す",pos:"熟",level:"Lv.400",ex:[
 {en:"She brought up an important point during the budget discussion.",ja:"彼女は予算の議論中に重要な点を話題に出した。"},
 {en:"He was brought up in a small town near the coast.",ja:"彼は海岸近くの小さな町で育てられた。"}]},
{word:"deal with",meaning:"〜を処理する／対処する",pos:"熟",level:"Lv.400",ex:[
 {en:"Our support team deals with hundreds of inquiries every day.",ja:"私たちのサポートチームは毎日何百もの問い合わせに対処している。"},
 {en:"The manager knows how to deal with difficult customers calmly.",ja:"その部長は難しい顧客に冷静に対処する方法を知っている。"}]},
{word:"in charge of",meaning:"〜を担当している",pos:"熟",level:"Lv.400",ex:[
 {en:"Ms. Tanaka is in charge of the overseas marketing division.",ja:"田中さんは海外マーケティング部門を担当している。"},
 {en:"Who is in charge of arranging the venue for the conference?",ja:"会議の会場手配は誰が担当していますか。"}]},
{word:"on behalf of",meaning:"〜を代表して",pos:"熟",level:"Lv.400",ex:[
 {en:"On behalf of the entire staff, I would like to thank our retiring director.",ja:"全スタッフを代表して、退任する役員に感謝を申し上げます。"},
 {en:"She signed the agreement on behalf of the company.",ja:"彼女は会社を代表してその契約に署名した。"}]},
/* ===== Lv.500 ===== */
{word:"rest",meaning:"残り",pos:"名",level:"Lv.500",ex:[
 {en:"You can finish the rest of the report after lunch.",ja:"報告書の残りは昼食後に仕上げてかまいません。"},
 {en:"The rest of the shipment will arrive next week.",ja:"出荷分の残りは来週到着する予定です。"}]},
{word:"attempt",meaning:"〜を試みる",pos:"動",level:"Lv.500",ex:[
 {en:"The engineers attempted to repair the system before the deadline.",ja:"技術者たちは締め切り前にシステムを修理しようと試みた。"},
 {en:"This is her second attempt to pass the certification exam.",ja:"これは彼女が資格試験に合格しようとする二度目の試みだ。"}]},
{word:"indeed",meaning:"本当に、確かに",pos:"副",level:"Lv.500",ex:[
 {en:"The results were indeed better than anyone had expected.",ja:"その結果は、確かに誰もが予想したより良かった。"},
 {en:"Thank you very much indeed for your prompt response.",ja:"迅速なご対応に本当に感謝いたします。"}]},
{word:"obtain",meaning:"〜を獲得する",pos:"動",level:"Lv.500",ex:[
 {en:"You must obtain written approval before purchasing the equipment.",ja:"その機器を購入する前に、書面による承認を得なければならない。"},
 {en:"The firm obtained the rights to distribute the product in Asia.",ja:"その会社はアジアで製品を流通させる権利を獲得した。"}]},
{word:"conduct",meaning:"行為／〜を行う",pos:"名・動",level:"Lv.500",ex:[
 {en:"The company will conduct a survey to measure customer satisfaction.",ja:"その会社は顧客満足度を測る調査を行う予定だ。"},
 {en:"Employees are expected to follow the code of conduct at all times.",ja:"従業員は常に行動規範に従うことが求められる。"}]},
{word:"commendable",meaning:"賞賛に値する",pos:"形",level:"Lv.500",ex:[
 {en:"The volunteers showed a commendable level of dedication.",ja:"そのボランティアたちは賞賛に値する献身ぶりを見せた。"},
 {en:"Her effort to reduce waste was truly commendable.",ja:"廃棄物を減らそうとする彼女の努力は実に賞賛に値した。"}]},
{word:"relative",meaning:"相対的な／親戚",pos:"形・名",level:"Lv.500",ex:[
 {en:"The relative cost of shipping has decreased over the past year.",ja:"輸送の相対的なコストは過去一年で下がった。"},
 {en:"The two products differ greatly in their relative quality.",ja:"その二つの製品は相対的な品質で大きく異なる。"}]},
{word:"apart from",meaning:"〜から離れて、〜を除いて",pos:"熟",level:"Lv.500",ex:[
 {en:"Apart from a few typos, the document is ready to be sent.",ja:"いくつかの誤字を除けば、その書類は送付できる状態だ。"},
 {en:"Apart from the CEO, no one knew about the merger.",ja:"CEOを除いて、誰も合併について知らなかった。"}]},
{word:"eventually",meaning:"結局は、いずれは",pos:"副",level:"Lv.500",ex:[
 {en:"After several delays, the project was eventually completed.",ja:"数回の遅れの後、その計画は結局完了した。"},
 {en:"The new policy will eventually apply to all branches.",ja:"新方針はいずれ全支店に適用される。"}]},
{word:"failure",meaning:"失敗",pos:"名",level:"Lv.500",ex:[
 {en:"The failure of the first prototype taught the team valuable lessons.",ja:"最初の試作品の失敗は、チームに貴重な教訓を与えた。"},
 {en:"Failure to submit the form on time may delay your application.",ja:"書類を期限内に提出しないと、申請が遅れる可能性がある。"}]},
{word:"refuse",meaning:"〜を断る",pos:"動",level:"Lv.500",ex:[
 {en:"The supplier refused to lower the price any further.",ja:"その供給業者はこれ以上の値下げを断った。"},
 {en:"She refused the offer because the terms were unclear.",ja:"条件が不明確だったため、彼女はその申し出を断った。"}]},
{word:"refusal",meaning:"拒否",pos:"名",level:"Lv.500",ex:[
 {en:"His refusal to compromise delayed the negotiations.",ja:"妥協を拒否した彼の態度が交渉を遅らせた。"},
 {en:"The bank's refusal of the loan surprised the applicants.",ja:"銀行による融資の拒否は申請者たちを驚かせた。"}]},
{word:"opposite",meaning:"反対側の",pos:"形",level:"Lv.500",ex:[
 {en:"The new office is located on the opposite side of the street.",ja:"新しいオフィスは通りの反対側にある。"},
 {en:"Their opinions on the matter were completely opposite.",ja:"その件に関する彼らの意見は完全に反対だった。"}]},
{word:"opposition",meaning:"反対",pos:"名",level:"Lv.500",ex:[
 {en:"The proposal met strong opposition from the residents.",ja:"その提案は住民から強い反対にあった。"},
 {en:"Despite some opposition, the plan was finally approved.",ja:"いくらかの反対にもかかわらず、計画はついに承認された。"}]},
{word:"as opposed to",meaning:"〜とは対照的に",pos:"熟",level:"Lv.500",ex:[
 {en:"We chose to lease the equipment, as opposed to buying it.",ja:"私たちはその機器を購入するのとは対照的に、リースを選んだ。"},
 {en:"This model uses electricity, as opposed to the older gas version.",ja:"この型は、旧来のガス式とは対照的に電気を使う。"}]},
{word:"consist of",meaning:"〜から成る",pos:"熟",level:"Lv.500",ex:[
 {en:"The committee consists of five members from different departments.",ja:"その委員会は異なる部署の5名のメンバーから成る。"},
 {en:"The package consists of a manual, a charger, and a warranty card.",ja:"そのパッケージは説明書、充電器、保証書から成る。"}]},
{word:"belief",meaning:"信念",pos:"名",level:"Lv.500",ex:[
 {en:"There is a strong belief that remote work improves productivity.",ja:"在宅勤務が生産性を高めるという強い信念がある。"},
 {en:"Contrary to popular belief, the product is not difficult to install.",ja:"一般的な思い込みに反して、その製品の設置は難しくない。"}]},
{word:"suspect",meaning:"〜を怪しむ",pos:"動",level:"Lv.500",ex:[
 {en:"Managers suspected that the figures had been reported incorrectly.",ja:"管理職は数字が誤って報告されたのではないかと怪しんだ。"},
 {en:"We suspect the delay was caused by a shipping error.",ja:"その遅れは出荷ミスによるものだと私たちは疑っている。"}]},
{word:"suspicious",meaning:"疑い深い、怪しい",pos:"形",level:"Lv.500",ex:[
 {en:"The accountant became suspicious of the unusual transactions.",ja:"その会計士は異常な取引を怪しいと感じ始めた。"},
 {en:"Please report any suspicious activity to the security desk.",ja:"不審な行動を見かけたら警備受付に報告してください。"}]},
{word:"predict",meaning:"〜を予測する",pos:"動",level:"Lv.500",ex:[
 {en:"Analysts predict that demand will rise sharply next quarter.",ja:"アナリストは来四半期に需要が急増すると予測している。"},
 {en:"It is hard to predict how customers will react to the change.",ja:"顧客がその変更にどう反応するか予測するのは難しい。"}]},
{word:"prediction",meaning:"予測、予報",pos:"名",level:"Lv.500",ex:[
 {en:"The weather prediction forced the organizers to move the event indoors.",ja:"天気予報により、主催者はイベントを屋内に移さざるを得なかった。"},
 {en:"Her sales prediction turned out to be remarkably accurate.",ja:"彼女の売上予測は驚くほど正確だと判明した。"}]},
{word:"assert",meaning:"〜を主張する",pos:"動",level:"Lv.500",ex:[
 {en:"The spokesperson asserted that the company had done nothing wrong.",ja:"広報担当者は、会社は何も悪いことをしていないと主張した。"},
 {en:"She asserted her right to review the contract before signing.",ja:"彼女は署名前に契約を確認する権利を主張した。"}]},
{word:"insist on",meaning:"〜を主張する、〜にこだわる",pos:"熟",level:"Lv.500",ex:[
 {en:"The client insisted on receiving a detailed estimate first.",ja:"その顧客はまず詳細な見積もりを受け取ることにこだわった。"},
 {en:"He insisted on paying for the entire team's lunch.",ja:"彼はチーム全員の昼食代を払うと言い張った。"}]},
{word:"declare",meaning:"〜を宣言する",pos:"動",level:"Lv.500",ex:[
 {en:"The chairman declared the meeting officially open.",ja:"議長は会議の正式な開会を宣言した。"},
 {en:"Travelers must declare any goods that exceed the duty-free limit.",ja:"旅行者は免税の上限を超える品物を申告しなければならない。"}]},
{word:"absence",meaning:"欠席、不在",pos:"名",level:"Lv.500",ex:[
 {en:"In the absence of the manager, the assistant ran the meeting.",ja:"部長が不在の間、助手が会議を進行した。"},
 {en:"Her frequent absences began to affect the team's schedule.",ja:"彼女の頻繁な欠席はチームの予定に影響し始めた。"}]},
{word:"habit",meaning:"癖、習慣",pos:"名",level:"Lv.500",ex:[
 {en:"Checking email first thing in the morning is a common habit.",ja:"朝一番にメールを確認するのはよくある習慣だ。"},
 {en:"He has a habit of arriving ten minutes early to every meeting.",ja:"彼はどの会議にも10分早く着く癖がある。"}]},
{word:"passage",meaning:"一節、通路",pos:"名",level:"Lv.500",ex:[
 {en:"Read the following passage and answer the questions below.",ja:"次の一節を読み、下の問いに答えなさい。"},
 {en:"The passage between the two buildings is closed for repairs.",ja:"二つの建物の間の通路は修理のため閉鎖されている。"}]},
{word:"disappoint",meaning:"〜を失望させる",pos:"動",level:"Lv.500",ex:[
 {en:"The slow service disappointed many of the regular customers.",ja:"遅いサービスは多くの常連客を失望させた。"},
 {en:"We were disappointed to learn that the event had been canceled.",ja:"イベントが中止になったと知り、私たちは失望した。"}]},
{word:"defeat",meaning:"〜を打ち負かす",pos:"動",level:"Lv.500",ex:[
 {en:"The startup defeated several larger rivals to win the contract.",ja:"そのスタートアップは複数の大手競合を打ち負かして契約を勝ち取った。"},
 {en:"A lack of funding eventually defeated the ambitious project.",ja:"資金不足が結局その野心的な計画を頓挫させた。"}]},
{word:"severe",meaning:"厳しい、深刻な",pos:"形",level:"Lv.500",ex:[
 {en:"Severe weather caused delays at the airport all afternoon.",ja:"悪天候が午後中ずっと空港で遅延を引き起こした。"},
 {en:"The factory faces severe penalties for ignoring the regulations.",ja:"その工場は規則を無視したことで厳しい罰則に直面している。"}]},
{word:"put up with",meaning:"〜を我慢する",pos:"熟",level:"Lv.500",ex:[
 {en:"Commuters have had to put up with delays for several weeks.",ja:"通勤者は数週間にわたり遅延を我慢しなければならなかった。"},
 {en:"I can't put up with the constant noise from the construction site.",ja:"建設現場からの絶え間ない騒音には我慢できない。"}]},
{word:"carry out",meaning:"〜を実行する",pos:"熟",level:"Lv.500",ex:[
 {en:"The team carried out a thorough inspection of the equipment.",ja:"チームはその機器の徹底的な点検を実行した。"},
 {en:"The instructions must be carried out exactly as written.",ja:"指示は書かれている通り正確に実行されなければならない。"}]},
{word:"go through",meaning:"〜を経験する／調べる",pos:"熟",level:"Lv.500",ex:[
 {en:"Please go through the report and mark any errors you find.",ja:"報告書に目を通し、見つけた誤りに印をつけてください。"},
 {en:"The company went through a difficult period during the recession.",ja:"その会社は不況の間、厳しい時期を経験した。"}]},
{word:"comply with",meaning:"〜に従う",pos:"熟",level:"Lv.500",ex:[
 {en:"All vendors must comply with the new safety standards.",ja:"すべての業者は新しい安全基準に従わなければならない。"},
 {en:"Failure to comply with the rules may result in a fine.",ja:"規則に従わない場合、罰金が科されることがある。"}]},
{word:"be subject to",meaning:"〜の影響を受ける、〜の対象となる",pos:"熟",level:"Lv.500",ex:[
 {en:"All prices are subject to change without prior notice.",ja:"すべての価格は予告なく変更される場合があります。"},
 {en:"Imported goods may be subject to additional taxes.",ja:"輸入品は追加の税金の対象となることがある。"}]},
{word:"in accordance with",meaning:"〜に従って",pos:"熟",level:"Lv.500",ex:[
 {en:"The refund was processed in accordance with company policy.",ja:"返金は会社の方針に従って処理された。"},
 {en:"Please install the device in accordance with the manual.",ja:"説明書に従って機器を設置してください。"}]},
{word:"run into",meaning:"〜に遭遇する、偶然出会う",pos:"熟",level:"Lv.500",ex:[
 {en:"We ran into several problems while updating the software.",ja:"ソフトの更新中にいくつかの問題に遭遇した。"},
 {en:"I ran into a former colleague at the trade show.",ja:"展示会で以前の同僚に偶然出会った。"}]},
{word:"sort out",meaning:"〜を整理する、解決する",pos:"熟",level:"Lv.500",ex:[
 {en:"Let's sort out the schedule before the project begins.",ja:"計画が始まる前に予定を整理しておこう。"},
 {en:"The IT team quickly sorted out the login issue.",ja:"ITチームはログインの問題を素早く解決した。"}]},
{word:"reach out to",meaning:"〜に連絡を取る",pos:"熟",level:"Lv.500",ex:[
 {en:"Feel free to reach out to me if you have any questions.",ja:"ご質問があれば、お気軽に私にご連絡ください。"},
 {en:"The recruiter reached out to several promising candidates.",ja:"採用担当者は有望な候補者数名に連絡を取った。"}]},
{word:"on short notice",meaning:"急に、直前の通知で",pos:"熟",level:"Lv.500",ex:[
 {en:"Thank you for covering the shift on such short notice.",ja:"こんなに急なのにシフトを代わってくれてありがとう。"},
 {en:"It is hard to book a venue on short notice.",ja:"直前の予約で会場を取るのは難しい。"}]},
{word:"by all means",meaning:"是非とも",pos:"熟",level:"Lv.500",ex:[
 {en:"By all means, let us know if the schedule needs adjusting.",ja:"予定の調整が必要なら、是非お知らせください。"},
 {en:"\"May I see the samples?\" \"By all means.\"",ja:"「サンプルを見てもいいですか」「是非どうぞ」"}]},
{word:"for the time being",meaning:"当分の間",pos:"熟",level:"Lv.500",ex:[
 {en:"For the time being, we will continue using the old system.",ja:"当分の間、私たちは旧システムを使い続ける。"},
 {en:"The position will remain vacant for the time being.",ja:"その職は当分の間、空席のままとなる。"}]},
{word:"by and large",meaning:"全般的に",pos:"熟",level:"Lv.500",ex:[
 {en:"By and large, the feedback from customers has been positive.",ja:"全般的に、顧客からの反応は好意的だった。"},
 {en:"The new layout is, by and large, an improvement.",ja:"新しい配置は、全般的に見て改善されている。"}]},
{word:"in due time",meaning:"そのうちに、しかるべき時に",pos:"熟",level:"Lv.500",ex:[
 {en:"You will receive the results in due time.",ja:"結果はしかるべき時にお届けします。"},
 {en:"The matter will be resolved in due time.",ja:"その件はそのうちに解決されるだろう。"}]},
{word:"address",meaning:"〜に対処する、取り組む",pos:"動",level:"Lv.500",ex:[
 {en:"The report addresses the main concerns raised by investors.",ja:"その報告書は投資家が挙げた主な懸念に対処している。"},
 {en:"We need to address the staffing shortage immediately.",ja:"私たちは人手不足にすぐ対処する必要がある。"}]},
{word:"at a glance",meaning:"一目で",pos:"熟",level:"Lv.500",ex:[
 {en:"The dashboard shows all key figures at a glance.",ja:"そのダッシュボードは主要な数字を一目で表示する。"},
 {en:"At a glance, the two reports look almost identical.",ja:"一目見たところ、その二つの報告書はほぼ同じに見える。"}]},
{word:"a good deal of",meaning:"たくさんの〜",pos:"熟",level:"Lv.500",ex:[
 {en:"The renovation required a good deal of planning.",ja:"その改修にはかなりの計画が必要だった。"},
 {en:"She spent a good deal of time reviewing the contract.",ja:"彼女は契約の確認にかなりの時間を費やした。"}]},
{word:"a handful of",meaning:"一握りの〜、少数の〜",pos:"熟",level:"Lv.500",ex:[
 {en:"Only a handful of employees attended the optional seminar.",ja:"任意のセミナーに出席したのはほんの一握りの従業員だった。"},
 {en:"A handful of clients account for most of our revenue.",ja:"少数の顧客が当社の収益の大半を占めている。"}]},
{word:"in order to",meaning:"〜するために",pos:"熟",level:"Lv.500",ex:[
 {en:"In order to reduce costs, the firm switched suppliers.",ja:"コストを削減するために、その会社は供給業者を変更した。"},
 {en:"You must register in order to access the online materials.",ja:"オンライン資料にアクセスするには登録が必要だ。"}]},
{word:"allow for",meaning:"〜を考慮に入れる",pos:"熟",level:"Lv.500",ex:[
 {en:"The schedule allows for possible shipping delays.",ja:"その予定は起こりうる配送の遅れを考慮に入れている。"},
 {en:"Be sure to allow for extra time during rush hour.",ja:"ラッシュアワーには余分な時間を必ず見込んでおきなさい。"}]},
{word:"regardless of",meaning:"〜にかかわらず",pos:"熟",level:"Lv.500",ex:[
 {en:"The store offers free delivery regardless of order size.",ja:"その店は注文の大きさにかかわらず送料無料を提供している。"},
 {en:"Regardless of the weather, the event will go ahead.",ja:"天候にかかわらず、そのイベントは実施される。"}]},
{word:"set out",meaning:"〜に出発する、着手する",pos:"熟",level:"Lv.500",ex:[
 {en:"The committee set out to improve workplace safety.",ja:"その委員会は職場の安全を改善することに着手した。"},
 {en:"They set out early to avoid the morning traffic.",ja:"朝の渋滞を避けるため、彼らは早く出発した。"}]},
{word:"at the expense of",meaning:"〜を犠牲にして",pos:"熟",level:"Lv.500",ex:[
 {en:"The company cut prices at the expense of its profit margin.",ja:"その会社は利益率を犠牲にして価格を下げた。"},
 {en:"He finished the project quickly, but at the expense of quality.",ja:"彼は計画を早く終えたが、品質を犠牲にした。"}]},
/* ===== Lv.600 ===== */
{word:"confident",meaning:"確信して、自信のある",pos:"形",level:"Lv.600",ex:[
 {en:"The director is confident that sales will recover next quarter.",ja:"取締役は来四半期に売上が回復すると確信している。"},
 {en:"She gave a confident presentation to the potential investors.",ja:"彼女は出資候補者たちに自信を持ってプレゼンを行った。"}]},
{word:"harm",meaning:"〜を害する",pos:"動",level:"Lv.600",ex:[
 {en:"Negative reviews can seriously harm a company's reputation.",ja:"否定的なレビューは会社の評判を大きく害することがある。"},
 {en:"The chemicals were stored carefully so as not to harm workers.",ja:"その薬品は作業員を害さないよう慎重に保管された。"}]},
{word:"pale",meaning:"青ざめた、淡い",pos:"形",level:"Lv.600",ex:[
 {en:"The walls were painted a pale shade of blue.",ja:"壁は淡い青色に塗られていた。"},
 {en:"He turned pale when he saw the revised figures.",ja:"修正された数字を見て、彼は青ざめた。"}]},
{word:"fortune",meaning:"運、財産",pos:"名",level:"Lv.600",ex:[
 {en:"The founder made a fortune by investing early in technology.",ja:"創業者は技術に早くから投資して財産を築いた。"},
 {en:"By good fortune, the shipment arrived just in time.",ja:"幸運にも、その荷物はちょうど間に合って届いた。"}]},
{word:"admission",meaning:"入場、入会",pos:"名",level:"Lv.600",ex:[
 {en:"Admission to the trade fair is free for registered guests.",ja:"その見本市への入場は、登録した招待客は無料だ。"},
 {en:"Admission to the program requires two years of experience.",ja:"そのプログラムへの入会には2年の経験が必要だ。"}]},
{word:"cattle",meaning:"牛",pos:"名",level:"Lv.600",ex:[
 {en:"The ranch raises cattle for both meat and dairy.",ja:"その牧場は食肉と乳製品の両方のために牛を飼育している。"},
 {en:"Rising feed prices have affected cattle farmers nationwide.",ja:"飼料価格の上昇は全国の畜牛農家に影響を与えた。"}]},
{word:"quit",meaning:"〜をやめる",pos:"動",level:"Lv.600",ex:[
 {en:"He quit his job to start his own consulting firm.",ja:"彼は自分のコンサル会社を始めるために仕事をやめた。"},
 {en:"Several employees quit after the merger was announced.",ja:"合併が発表された後、数名の従業員が退職した。"}]},
{word:"generous",meaning:"気前がいい、寛大な",pos:"形",level:"Lv.600",ex:[
 {en:"The company offers a generous benefits package to new hires.",ja:"その会社は新入社員に手厚い福利厚生を提供している。"},
 {en:"Thanks to a generous donation, the library was renovated.",ja:"気前のよい寄付のおかげで、図書館は改装された。"}]},
{word:"tribe",meaning:"部族",pos:"名",level:"Lv.600",ex:[
 {en:"The museum exhibit focuses on the customs of local tribes.",ja:"その博物館の展示は地元の部族の風習に焦点を当てている。"},
 {en:"Researchers studied how the tribe managed its resources.",ja:"研究者たちはその部族が資源をどう管理したか調査した。"}]},
{word:"popularity",meaning:"人気",pos:"名",level:"Lv.600",ex:[
 {en:"The product gained popularity after a celebrity endorsed it.",ja:"その製品は有名人が推薦した後に人気を得た。"},
 {en:"The app's popularity grew rapidly among young users.",ja:"そのアプリの人気は若いユーザーの間で急速に高まった。"}]},
{word:"mud",meaning:"泥",pos:"名",level:"Lv.600",ex:[
 {en:"Heavy rain left the construction site covered in mud.",ja:"大雨で建設現場は泥だらけになった。"},
 {en:"Please wipe the mud off your boots before entering.",ja:"入る前にブーツの泥を拭き取ってください。"}]},
{word:"bark",meaning:"吠える、樹皮",pos:"動・名",level:"Lv.600",ex:[
 {en:"The dog barked loudly whenever a delivery truck arrived.",ja:"配達トラックが来るたびにその犬は大きく吠えた。"},
 {en:"The tea is made from the bark of a tropical tree.",ja:"そのお茶は熱帯の木の樹皮から作られる。"}]},
{word:"ancestor",meaning:"先祖",pos:"名",level:"Lv.600",ex:[
 {en:"His ancestors founded the trading company over a century ago.",ja:"彼の先祖は一世紀以上前にその商社を設立した。"},
 {en:"The exhibit traces the ancestors of the modern computer.",ja:"その展示は現代のコンピュータの源流をたどっている。"}]},
{word:"rub",meaning:"〜をこする",pos:"動",level:"Lv.600",ex:[
 {en:"She rubbed the lens gently with a soft cloth.",ja:"彼女は柔らかい布でレンズをそっとこすった。"},
 {en:"Rub the polish into the surface until it shines.",ja:"表面が光るまで磨き剤をこすり込みなさい。"}]},
{word:"quarrel",meaning:"喧嘩、口論",pos:"名",level:"Lv.600",ex:[
 {en:"A minor quarrel between two departments delayed the project.",ja:"二つの部署間の小さな口論が計画を遅らせた。"},
 {en:"They settled their quarrel and resumed working together.",ja:"彼らは口論を収め、再び協力して働き始めた。"}]},
{word:"concern",meaning:"〜に関係する、懸念",pos:"動・名",level:"Lv.600",ex:[
 {en:"This memo concerns the new parking regulations.",ja:"この連絡は新しい駐車規則に関するものだ。"},
 {en:"Safety remains the main concern of the management team.",ja:"安全は経営陣の主な懸念であり続けている。"}]},
{word:"matter",meaning:"物質、事柄",pos:"名",level:"Lv.600",ex:[
 {en:"The lab analyzed the unknown matter found in the sample.",ja:"研究所は試料から見つかった未知の物質を分析した。"},
 {en:"This is a matter that requires immediate attention.",ja:"これはすぐに対応が必要な事柄だ。"}]},
{word:"account",meaning:"説明、口座",pos:"名",level:"Lv.600",ex:[
 {en:"She gave a detailed account of what happened at the meeting.",ja:"彼女は会議で起きたことを詳しく説明した。"},
 {en:"Please log in to your account to view the invoice.",ja:"請求書を見るにはアカウントにログインしてください。"}]},
{word:"take into account",meaning:"〜を考慮に入れる",pos:"熟",level:"Lv.600",ex:[
 {en:"The plan takes into account the needs of part-time staff.",ja:"その計画はパートタイム職員の要望を考慮に入れている。"},
 {en:"We must take shipping costs into account when setting prices.",ja:"価格設定の際には輸送費を考慮に入れなければならない。"}]},
{word:"account for",meaning:"〜を占める、説明する",pos:"熟",level:"Lv.600",ex:[
 {en:"Online sales account for nearly half of total revenue.",ja:"オンライン販売が総収益のほぼ半分を占めている。"},
 {en:"Can you account for the difference in these two reports?",ja:"この二つの報告書の違いを説明できますか。"}]},
{word:"on account of",meaning:"〜のために、〜が理由で",pos:"熟",level:"Lv.600",ex:[
 {en:"The flight was delayed on account of bad weather.",ja:"悪天候のためにその便は遅れた。"},
 {en:"The store closed early on account of the power outage.",ja:"停電のために店は早く閉まった。"}]},
{word:"describe",meaning:"〜を描写する",pos:"動",level:"Lv.600",ex:[
 {en:"Please describe the problem in as much detail as possible.",ja:"できるだけ詳しくその問題を説明してください。"},
 {en:"The brochure describes each room and its facilities.",ja:"そのパンフレットは各部屋と設備を説明している。"}]},
{word:"certain",meaning:"ある〜、確かな",pos:"形",level:"Lv.600",ex:[
 {en:"Certain items are not eligible for the discount.",ja:"一部の商品は割引の対象外だ。"},
 {en:"We are not yet certain about the final launch date.",ja:"私たちは最終的な発売日についてまだ確信がない。"}]},
{word:"certainly",meaning:"確かに",pos:"副",level:"Lv.600",ex:[
 {en:"This is certainly the best proposal we have received.",ja:"これは確かに私たちが受け取った中で最良の提案だ。"},
 {en:"\"Could you send the file again?\" \"Certainly.\"",ja:"「ファイルを再送してもらえますか」「もちろんです」"}]},
{word:"apply",meaning:"〜を適用する、申し込む",pos:"動",level:"Lv.600",ex:[
 {en:"The discount applies only to online purchases.",ja:"その割引はオンライン購入にのみ適用される。"},
 {en:"You can apply for the position through our website.",ja:"その職にはウェブサイトを通じて応募できる。"}]},
{word:"applicable",meaning:"適用できる",pos:"形",level:"Lv.600",ex:[
 {en:"Please pay any applicable taxes at the time of purchase.",ja:"購入時に該当する税金をお支払いください。"},
 {en:"The warranty is applicable only to the original buyer.",ja:"その保証は最初の購入者にのみ適用される。"}]},
{word:"application",meaning:"申し込み、応用",pos:"名",level:"Lv.600",ex:[
 {en:"Your application has been received and is under review.",ja:"あなたの申し込みは受理され、審査中です。"},
 {en:"The software has many applications in the medical field.",ja:"そのソフトは医療分野で多くの応用がある。"}]},
{word:"firm",meaning:"会社、堅い",pos:"名・形",level:"Lv.600",ex:[
 {en:"The law firm hired three new associates this spring.",ja:"その法律事務所は今春3名の新人を雇った。"},
 {en:"The manager took a firm stance during the negotiations.",ja:"部長は交渉中に断固とした態度を取った。"}]},
{word:"firmly",meaning:"堅固に、しっかりと",pos:"副",level:"Lv.600",ex:[
 {en:"Make sure the cap is firmly attached before shipping.",ja:"発送前に蓋がしっかり取り付けられているか確認しなさい。"},
 {en:"She firmly believes that customer service comes first.",ja:"彼女は顧客サービスが第一だと固く信じている。"}]},
{word:"particularly",meaning:"特に",pos:"副",level:"Lv.600",ex:[
 {en:"Sales were particularly strong in the Asian market.",ja:"売上はアジア市場で特に好調だった。"},
 {en:"The instructions are particularly important for new users.",ja:"その説明は新規ユーザーにとって特に重要だ。"}]},
{word:"stuff",meaning:"物、〜に詰める",pos:"名・動",level:"Lv.600",ex:[
 {en:"Please move your stuff off the shared desk by Friday.",ja:"金曜までに共用机からあなたの荷物をどけてください。"},
 {en:"The envelope was stuffed with promotional flyers.",ja:"その封筒には宣伝チラシが詰め込まれていた。"}]},
{word:"determine",meaning:"〜を決定する、判断する",pos:"動",level:"Lv.600",ex:[
 {en:"The survey will help determine which features to add.",ja:"その調査はどの機能を追加するか判断する助けになる。"},
 {en:"Inspectors will determine whether the building is safe.",ja:"検査官がその建物が安全かどうかを判断する。"}]},
{word:"significant",meaning:"重要な、著しい",pos:"形",level:"Lv.600",ex:[
 {en:"There was a significant increase in online orders last year.",ja:"昨年、オンライン注文が著しく増加した。"},
 {en:"The merger will have a significant impact on the industry.",ja:"その合併は業界に大きな影響を与えるだろう。"}]},
{word:"gain",meaning:"〜を得る",pos:"動",level:"Lv.600",ex:[
 {en:"The company gained a strong foothold in the European market.",ja:"その会社は欧州市場で強い足場を得た。"},
 {en:"Employees can gain new skills through the training program.",ja:"従業員は研修制度を通じて新しい技能を得られる。"}]},
{word:"argue",meaning:"〜を論じる、主張する",pos:"動",level:"Lv.600",ex:[
 {en:"The report argues that remote work boosts efficiency.",ja:"その報告書は在宅勤務が効率を高めると主張している。"},
 {en:"Critics argue that the policy will raise costs.",ja:"批評家はその方針がコストを上げると論じている。"}]},
{word:"specific",meaning:"明確な、特定の",pos:"形",level:"Lv.600",ex:[
 {en:"Please give specific examples to support your claim.",ja:"主張を裏付ける具体的な例を挙げてください。"},
 {en:"The instructions apply only to specific models.",ja:"その説明は特定の機種にのみ当てはまる。"}]},
{word:"specify",meaning:"〜を明示する",pos:"動",level:"Lv.600",ex:[
 {en:"Please specify your preferred delivery date in the form.",ja:"フォームに希望の配達日を明記してください。"},
 {en:"The contract specifies the responsibilities of each party.",ja:"その契約は各当事者の責任を明示している。"}]},
{word:"associate",meaning:"〜を連想する、同僚",pos:"動・名",level:"Lv.600",ex:[
 {en:"Customers associate the brand with high quality.",ja:"顧客はそのブランドを高品質と結びつけて考える。"},
 {en:"She introduced me to her associates at the firm.",ja:"彼女は私を会社の同僚たちに紹介した。"}]},
{word:"aspect",meaning:"側面",pos:"名",level:"Lv.600",ex:[
 {en:"Cost is just one aspect of the decision.",ja:"コストはその決定の一側面にすぎない。"},
 {en:"The training covers every aspect of customer service.",ja:"その研修は顧客サービスのあらゆる側面を扱う。"}]},
{word:"treat",meaning:"〜を扱う、治療する",pos:"動",level:"Lv.600",ex:[
 {en:"All complaints are treated as confidential.",ja:"すべての苦情は機密として扱われる。"},
 {en:"The clinic treats hundreds of patients each week.",ja:"その診療所は毎週何百人もの患者を治療する。"}]},
{word:"assume",meaning:"〜と思い込む、引き受ける",pos:"動",level:"Lv.600",ex:[
 {en:"Don't assume that the client has read the entire contract.",ja:"顧客が契約全文を読んだと思い込まないように。"},
 {en:"She will assume the role of department head next month.",ja:"彼女は来月、部長の役割を引き受ける。"}]},
{word:"assumption",meaning:"仮定、思い込み",pos:"名",level:"Lv.600",ex:[
 {en:"The forecast is based on the assumption of steady growth.",ja:"その予測は着実な成長という仮定に基づいている。"},
 {en:"We should test that assumption before investing.",ja:"投資する前にその仮定を検証すべきだ。"}]},
{word:"distribution",meaning:"配布、流通",pos:"名",level:"Lv.600",ex:[
 {en:"The company improved its distribution network last year.",ja:"その会社は昨年、流通網を改善した。"},
 {en:"Distribution of the new catalog will begin next week.",ja:"新しいカタログの配布は来週始まる。"}]},
{word:"distribute",meaning:"〜を配布する",pos:"動",level:"Lv.600",ex:[
 {en:"Handouts will be distributed at the start of the seminar.",ja:"配布資料はセミナー開始時に配られる。"},
 {en:"The firm distributes its products across three continents.",ja:"その会社は三大陸に製品を流通させている。"}]},
{word:"appropriate",meaning:"適切な",pos:"形",level:"Lv.600",ex:[
 {en:"Please choose appropriate attire for the client meeting.",ja:"顧客との会議にふさわしい服装を選んでください。"},
 {en:"It is appropriate to confirm the order in writing.",ja:"注文を書面で確認するのが適切だ。"}]},
{word:"proper",meaning:"適切な、正しい",pos:"形",level:"Lv.600",ex:[
 {en:"Follow the proper procedure when filing a complaint.",ja:"苦情を申し立てる際は正しい手順に従いなさい。"},
 {en:"Proper storage extends the shelf life of the product.",ja:"適切な保管は製品の保存期間を延ばす。"}]},
{word:"properly",meaning:"適切に",pos:"副",level:"Lv.600",ex:[
 {en:"Make sure the form is filled out properly before submitting.",ja:"提出前にフォームが正しく記入されているか確認しなさい。"},
 {en:"The machine will not work properly without maintenance.",ja:"その機械は整備しないと正しく動かない。"}]},
{word:"federal",meaning:"連邦政府の",pos:"形",level:"Lv.600",ex:[
 {en:"The project received federal funding for research.",ja:"その計画は研究のために連邦政府の資金を受けた。"},
 {en:"Companies must comply with federal labor regulations.",ja:"企業は連邦の労働規則を守らなければならない。"}]},
{word:"procedure",meaning:"手続き、手順",pos:"名",level:"Lv.600",ex:[
 {en:"Employees must follow the safety procedure at all times.",ja:"従業員は常に安全手順に従わなければならない。"},
 {en:"The return procedure is explained on the receipt.",ja:"返品手続きはレシートに説明されている。"}]},
{word:"alternative",meaning:"二者択一の、代替の",pos:"形・名",level:"Lv.600",ex:[
 {en:"The company is exploring alternative energy sources.",ja:"その会社は代替エネルギー源を模索している。"},
 {en:"If the flight is full, we will offer an alternative.",ja:"その便が満席なら、代替案をご提案します。"}]},
{word:"decline",meaning:"傾く、減少する、断る",pos:"動",level:"Lv.600",ex:[
 {en:"Sales declined sharply during the off-season.",ja:"売上は閑散期に急激に減少した。"},
 {en:"He politely declined the invitation to the conference.",ja:"彼は会議への招待を丁重に断った。"}]},
{word:"conflict",meaning:"矛盾する、対立",pos:"動・名",level:"Lv.600",ex:[
 {en:"The two reports conflict on several key figures.",ja:"その二つの報告書はいくつかの重要な数字で矛盾している。"},
 {en:"A scheduling conflict forced us to reschedule the call.",ja:"予定の重複で、私たちは電話を組み直さざるを得なかった。"}]},
{word:"adopt",meaning:"〜を採用する",pos:"動",level:"Lv.600",ex:[
 {en:"The board adopted a new policy on remote work.",ja:"役員会は在宅勤務に関する新方針を採用した。"},
 {en:"Many firms have adopted this software for accounting.",ja:"多くの会社が会計用にこのソフトを採用している。"}]},
{word:"entire",meaning:"全体の",pos:"形",level:"Lv.600",ex:[
 {en:"The entire staff attended the year-end celebration.",ja:"全スタッフが年末の祝賀会に出席した。"},
 {en:"It took an entire week to install the new system.",ja:"新システムの導入には丸一週間かかった。"}]},
{word:"circumstance",meaning:"状況、事情",pos:"名",level:"Lv.600",ex:[
 {en:"Under no circumstances should the door be left unlocked.",ja:"いかなる状況でもそのドアを施錠せず放置してはならない。"},
 {en:"The deadline may change depending on the circumstances.",ja:"締め切りは状況によって変わるかもしれない。"}]},
{word:"consequence",meaning:"結果、影響",pos:"名",level:"Lv.600",ex:[
 {en:"Ignoring the warning could have serious consequences.",ja:"その警告を無視すると深刻な結果を招きかねない。"},
 {en:"As a consequence of the strike, deliveries were delayed.",ja:"ストの結果として、配達が遅れた。"}]},
{word:"consequently",meaning:"結果的に",pos:"副",level:"Lv.600",ex:[
 {en:"Demand rose sharply, and consequently prices increased.",ja:"需要が急増し、結果的に価格が上がった。"},
 {en:"The supplier was late; consequently, production stopped.",ja:"供給業者が遅れ、結果として生産が止まった。"}]},
{word:"apparently",meaning:"見たところ、どうやら",pos:"副",level:"Lv.600",ex:[
 {en:"Apparently, the shipment was sent to the wrong address.",ja:"どうやら荷物は間違った住所に送られたようだ。"},
 {en:"The system is apparently down for maintenance.",ja:"システムはどうやら整備のため停止しているようだ。"}]},
{word:"commit",meaning:"〜を犯す、専念する",pos:"動",level:"Lv.600",ex:[
 {en:"The company is committed to reducing its carbon footprint.",ja:"その会社は炭素排出量の削減に専念している。"},
 {en:"He committed several hours each week to the project.",ja:"彼は毎週数時間をその計画に費やした。"}]},
{word:"threat",meaning:"脅威、脅迫",pos:"名",level:"Lv.600",ex:[
 {en:"Cyberattacks pose a growing threat to businesses.",ja:"サイバー攻撃は企業にとって増大する脅威だ。"},
 {en:"The new competitor is a real threat to our market share.",ja:"その新規競合は当社の市場シェアにとって本当の脅威だ。"}]},
{word:"acquire",meaning:"〜を得る、買収する",pos:"動",level:"Lv.600",ex:[
 {en:"The corporation acquired a smaller rival last month.",ja:"その企業は先月、小規模なライバルを買収した。"},
 {en:"Employees can acquire useful skills on the job.",ja:"従業員は仕事を通じて役立つ技能を身につけられる。"}]},
{word:"acquisition",meaning:"取得、買収",pos:"名",level:"Lv.600",ex:[
 {en:"The acquisition will expand the firm's product line.",ja:"その買収は会社の製品ラインを拡大する。"},
 {en:"Data acquisition is the first step of the analysis.",ja:"データの取得が分析の最初の段階だ。"}]},
{word:"recall",meaning:"〜を思い出す、回収する",pos:"動",level:"Lv.600",ex:[
 {en:"I can't recall the exact date of the last meeting.",ja:"前回の会議の正確な日付を思い出せない。"},
 {en:"The manufacturer recalled the product due to a defect.",ja:"製造業者は欠陥のためその製品を回収した。"}]},
{word:"convince",meaning:"〜を確信させる、説得する",pos:"動",level:"Lv.600",ex:[
 {en:"The data convinced the board to approve the budget.",ja:"そのデータは役員会に予算承認を確信させた。"},
 {en:"She convinced her manager to extend the deadline.",ja:"彼女は部長を説得して締め切りを延ばしてもらった。"}]},
{word:"oppose",meaning:"〜に反対する",pos:"動",level:"Lv.600",ex:[
 {en:"Local residents opposed the construction of the factory.",ja:"地元住民はその工場の建設に反対した。"},
 {en:"Several board members opposed the proposed merger.",ja:"数名の役員が提案された合併に反対した。"}]},
{word:"definition",meaning:"定義",pos:"名",level:"Lv.600",ex:[
 {en:"The manual provides a clear definition of each term.",ja:"そのマニュアルは各用語の明確な定義を示している。"},
 {en:"By definition, a deadline is a fixed point in time.",ja:"定義上、締め切りとは定められた時点のことだ。"}]},
{word:"largely",meaning:"主に、大部分は",pos:"副",level:"Lv.600",ex:[
 {en:"The success was largely due to careful planning.",ja:"その成功は主に入念な計画によるものだった。"},
 {en:"The report is largely based on customer feedback.",ja:"その報告書は主に顧客の意見に基づいている。"}]},
{word:"complain",meaning:"不平を言う",pos:"動",level:"Lv.600",ex:[
 {en:"Several customers complained about the slow delivery.",ja:"数名の顧客が配達の遅さについて苦情を言った。"},
 {en:"He complained that the instructions were unclear.",ja:"彼は説明が分かりにくいと不平を言った。"}]},
{word:"permit",meaning:"〜を許可する、許可証",pos:"動・名",level:"Lv.600",ex:[
 {en:"Visitors are not permitted to enter the lab without a badge.",ja:"来訪者はバッジなしで研究室に入ることを許可されない。"},
 {en:"You need a permit to park in this area.",ja:"この区域に駐車するには許可証が必要だ。"}]},
{word:"permission",meaning:"許可",pos:"名",level:"Lv.600",ex:[
 {en:"You must obtain permission before using the photos.",ja:"その写真を使う前に許可を得なければならない。"},
 {en:"Permission to access the server was granted yesterday.",ja:"サーバーへのアクセス許可は昨日付与された。"}]},
{word:"guarantee",meaning:"〜を保証する",pos:"動",level:"Lv.600",ex:[
 {en:"We guarantee delivery within three business days.",ja:"私たちは3営業日以内の配達を保証する。"},
 {en:"The product comes with a two-year guarantee.",ja:"その製品には2年間の保証が付いている。"}]},
{word:"confidence",meaning:"自信、信頼",pos:"名",level:"Lv.600",ex:[
 {en:"The team completed the task with great confidence.",ja:"チームは大きな自信を持ってその作業を終えた。"},
 {en:"The results boosted investor confidence in the firm.",ja:"その結果は会社に対する投資家の信頼を高めた。"}]},
{word:"blame",meaning:"〜を非難する",pos:"動",level:"Lv.600",ex:[
 {en:"Don't blame the staff for a system error.",ja:"システムの誤りでスタッフを責めてはいけない。"},
 {en:"The delay was blamed on a shortage of materials.",ja:"その遅れは材料不足のせいにされた。"}]},
{word:"frequently",meaning:"よく、頻繁に",pos:"副",level:"Lv.600",ex:[
 {en:"This question is frequently asked by new customers.",ja:"この質問は新規顧客からよく寄せられる。"},
 {en:"The bus to the airport runs frequently during the day.",ja:"空港行きのバスは日中頻繁に運行している。"}]},
{word:"frequency",meaning:"頻度",pos:"名",level:"Lv.600",ex:[
 {en:"The frequency of the deliveries increased over the holidays.",ja:"配達の頻度は休暇中に増えた。"},
 {en:"We reduced the frequency of maintenance to cut costs.",ja:"コスト削減のため整備の頻度を減らした。"}]},
{word:"critic",meaning:"批評家",pos:"名",level:"Lv.600",ex:[
 {en:"Critics praised the design for its simplicity.",ja:"批評家たちはそのデザインの簡潔さを称賛した。"},
 {en:"Even harsh critics admitted the service had improved.",ja:"厳しい批評家でさえサービスが改善したと認めた。"}]},
{word:"accommodation",meaning:"宿泊施設、適応",pos:"名",level:"Lv.600",ex:[
 {en:"The company arranges accommodation for visiting clients.",ja:"その会社は来訪する顧客の宿泊施設を手配する。"},
 {en:"Reasonable accommodation is provided for all employees.",ja:"すべての従業員に合理的な配慮が提供される。"}]},
{word:"symptom",meaning:"兆候、症状",pos:"名",level:"Lv.600",ex:[
 {en:"Declining morale is often a symptom of poor management.",ja:"士気の低下はしばしば不十分な経営の兆候だ。"},
 {en:"The error message is a symptom of a deeper problem.",ja:"そのエラー表示はより深い問題の兆候だ。"}]},
{word:"accuse",meaning:"〜を非難する、告発する",pos:"動",level:"Lv.600",ex:[
 {en:"The supplier was accused of breaking the agreement.",ja:"その供給業者は契約違反で非難された。"},
 {en:"She accused the report of misrepresenting the data.",ja:"彼女はその報告書がデータを歪めていると非難した。"}]},
{word:"consistent",meaning:"首尾一貫した、矛盾のない",pos:"形",level:"Lv.600",ex:[
 {en:"The brand maintains a consistent image across all stores.",ja:"そのブランドは全店舗で一貫したイメージを保っている。"},
 {en:"His explanation was consistent with the records.",ja:"彼の説明は記録と矛盾していなかった。"}]},
{word:"existence",meaning:"存在",pos:"名",level:"Lv.600",ex:[
 {en:"The firm has been in existence for over fifty years.",ja:"その会社は50年以上存在している。"},
 {en:"Few employees were aware of the policy's existence.",ja:"その方針の存在に気づいていた従業員はほとんどいなかった。"}]},
{word:"accompany",meaning:"〜に同行する、付随する",pos:"動",level:"Lv.600",ex:[
 {en:"A manager will accompany the inspectors during the tour.",ja:"見学中、管理職が検査官に同行する。"},
 {en:"Each order is accompanied by a detailed invoice.",ja:"各注文には詳細な請求書が付随する。"}]},
{word:"bother",meaning:"〜を悩ます、わざわざ〜する",pos:"動",level:"Lv.600",ex:[
 {en:"The constant alerts bothered the entire team.",ja:"絶え間ない通知がチーム全体を悩ませた。"},
 {en:"Don't bother printing it; I can read it on screen.",ja:"わざわざ印刷しなくていい。画面で読めるから。"}]},
{word:"phase out",meaning:"〜を段階的に廃止する",pos:"熟",level:"Lv.600",ex:[
 {en:"The company will phase out the older models next year.",ja:"その会社は来年、旧型を段階的に廃止する。"},
 {en:"Paper forms are being phased out in favor of digital ones.",ja:"紙の書式はデジタル版に移行して段階的に廃止されつつある。"}]},
{word:"tap into",meaning:"〜を活用する、開拓する",pos:"熟",level:"Lv.600",ex:[
 {en:"The firm hopes to tap into the growing Asian market.",ja:"その会社は成長するアジア市場を開拓したいと考えている。"},
 {en:"The campaign taps into customers' desire for convenience.",ja:"そのキャンペーンは顧客の利便性への欲求を活用している。"}]},
{word:"brush up on",meaning:"〜を勉強し直す",pos:"熟",level:"Lv.600",ex:[
 {en:"She brushed up on her presentation skills before the pitch.",ja:"彼女はプレゼン前に発表技術を磨き直した。"},
 {en:"I need to brush up on my French before the trip.",ja:"旅行前にフランス語を勉強し直す必要がある。"}]},
{word:"cut back on",meaning:"〜を削減する",pos:"熟",level:"Lv.600",ex:[
 {en:"The company cut back on travel expenses this year.",ja:"その会社は今年、出張費を削減した。"},
 {en:"We should cut back on unnecessary printing.",ja:"私たちは不要な印刷を減らすべきだ。"}]},
{word:"narrow down",meaning:"〜を絞り込む",pos:"熟",level:"Lv.600",ex:[
 {en:"We narrowed down the candidates to three finalists.",ja:"私たちは候補者を3名の最終選考に絞り込んだ。"},
 {en:"Let's narrow down the options before the meeting.",ja:"会議の前に選択肢を絞り込もう。"}]},
{word:"open up to",meaning:"〜に心を開く",pos:"熟",level:"Lv.600",ex:[
 {en:"New employees gradually opened up to their team.",ja:"新入社員は次第にチームに心を開いた。"},
 {en:"He finally opened up to his mentor about his concerns.",ja:"彼はついに指導役に自分の悩みを打ち明けた。"}]},
{word:"step down",meaning:"辞任する",pos:"熟",level:"Lv.600",ex:[
 {en:"The CEO announced that she would step down in June.",ja:"CEOは6月に辞任すると発表した。"},
 {en:"He stepped down as chairman after ten years.",ja:"彼は10年務めた後、会長を辞任した。"}]},
{word:"resign",meaning:"辞職する",pos:"動",level:"Lv.600",ex:[
 {en:"The manager resigned to pursue other opportunities.",ja:"その部長は他の機会を求めて辞職した。"},
 {en:"She resigned from the committee due to time constraints.",ja:"彼女は時間的制約のため委員会を辞めた。"}]},
{word:"keep track of",meaning:"〜を記録する、把握する",pos:"熟",level:"Lv.600",ex:[
 {en:"Use this app to keep track of your expenses.",ja:"経費を記録するにはこのアプリを使いなさい。"},
 {en:"It's hard to keep track of so many deadlines.",ja:"こんなに多くの締め切りを把握するのは難しい。"}]},
{word:"bring about",meaning:"〜を引き起こす",pos:"熟",level:"Lv.600",ex:[
 {en:"The new manager brought about major changes.",ja:"新しい部長は大きな変化を引き起こした。"},
 {en:"Automation brought about a rise in productivity.",ja:"自動化は生産性の向上をもたらした。"}]},
{word:"lay out",meaning:"〜を並べる、説明する",pos:"熟",level:"Lv.600",ex:[
 {en:"The proposal lays out a clear timeline for the project.",ja:"その提案は計画の明確な工程表を示している。"},
 {en:"She laid out the samples neatly on the table.",ja:"彼女はサンプルをテーブルにきれいに並べた。"}]},
{word:"map out",meaning:"〜を計画する",pos:"熟",level:"Lv.600",ex:[
 {en:"The team mapped out a strategy for the product launch.",ja:"チームは製品発売の戦略を綿密に計画した。"},
 {en:"Let's map out the steps before we begin.",ja:"始める前に手順を計画しておこう。"}]},
{word:"opt out of",meaning:"〜から脱退する、不参加を選ぶ",pos:"熟",level:"Lv.600",ex:[
 {en:"Employees may opt out of the optional insurance plan.",ja:"従業員は任意の保険制度への不参加を選べる。"},
 {en:"You can opt out of marketing emails at any time.",ja:"宣伝メールはいつでも配信停止できる。"}]},
{word:"rule out",meaning:"〜を除外する",pos:"熟",level:"Lv.600",ex:[
 {en:"Investigators have not ruled out a technical fault.",ja:"調査員は技術的な不具合の可能性を除外していない。"},
 {en:"We can't rule out the option of outsourcing.",ja:"外注という選択肢を除外することはできない。"}]},
{word:"set aside",meaning:"〜を確保する、取っておく",pos:"熟",level:"Lv.600",ex:[
 {en:"The company set aside funds for employee training.",ja:"その会社は従業員研修のために資金を確保した。"},
 {en:"Please set aside some time to review the draft.",ja:"草案を確認する時間を取っておいてください。"}]},
{word:"track down",meaning:"〜を追跡する、突き止める",pos:"熟",level:"Lv.600",ex:[
 {en:"It took hours to track down the source of the error.",ja:"その誤りの原因を突き止めるのに数時間かかった。"},
 {en:"We finally tracked down the missing shipment.",ja:"私たちはついに行方不明の荷物を突き止めた。"}]},
{word:"turn to",meaning:"〜に頼る",pos:"熟",level:"Lv.600",ex:[
 {en:"Many customers turn to online reviews before buying.",ja:"多くの顧客は購入前にオンラインのレビューに頼る。"},
 {en:"When in doubt, turn to the user manual.",ja:"迷ったときは取扱説明書を頼りなさい。"}]},
{word:"in retrospect",meaning:"振り返ってみると",pos:"熟",level:"Lv.600",ex:[
 {en:"In retrospect, we should have tested the product longer.",ja:"振り返ってみると、製品をもっと長くテストすべきだった。"},
 {en:"In retrospect, the decision was the right one.",ja:"今振り返れば、その決定は正しかった。"}]},
{word:"in full swing",meaning:"調子よく進んで、最盛期で",pos:"熟",level:"Lv.600",ex:[
 {en:"By noon, the trade show was in full swing.",ja:"正午までに、見本市は最高潮に達していた。"},
 {en:"Preparations for the launch are now in full swing.",ja:"発売の準備は今や本格的に進んでいる。"}]},
{word:"a wealth of",meaning:"豊富な〜",pos:"熟",level:"Lv.600",ex:[
 {en:"The report offers a wealth of useful information.",ja:"その報告書は豊富な有益情報を提供している。"},
 {en:"She brings a wealth of experience to the team.",ja:"彼女はチームに豊富な経験をもたらす。"}]},
{word:"a backlog of",meaning:"未処理の〜、たまった〜",pos:"熟",level:"Lv.600",ex:[
 {en:"The team is working through a backlog of orders.",ja:"チームは未処理の注文を片づけているところだ。"},
 {en:"A backlog of emails greeted her after the vacation.",ja:"休暇明けに、たまったメールが彼女を待っていた。"}]},
{word:"in proportion to",meaning:"〜に比例して",pos:"熟",level:"Lv.600",ex:[
 {en:"The bonus increases in proportion to sales.",ja:"賞与は売上に比例して増える。"},
 {en:"Costs rose in proportion to the size of the project.",ja:"コストは計画の規模に比例して増加した。"}]},
{word:"aside from",meaning:"〜は別として、〜のほかに",pos:"熟",level:"Lv.600",ex:[
 {en:"Aside from a minor delay, the event went smoothly.",ja:"小さな遅れを別とすれば、イベントは順調に進んだ。"},
 {en:"Aside from the manager, everyone supported the plan.",ja:"部長を除いて、全員がその計画を支持した。"}]},
{word:"in pursuit of",meaning:"〜を追求して",pos:"熟",level:"Lv.600",ex:[
 {en:"The firm expanded overseas in pursuit of new markets.",ja:"その会社は新市場を求めて海外に進出した。"},
 {en:"In pursuit of efficiency, they automated the process.",ja:"効率を追求して、彼らはその工程を自動化した。"}]},
{word:"without exception",meaning:"例外なく",pos:"熟",level:"Lv.600",ex:[
 {en:"All staff, without exception, must complete the training.",ja:"全職員は例外なく研修を修了しなければならない。"},
 {en:"Every form was checked without exception.",ja:"すべての書式が例外なく確認された。"}]},
/* ===== Lv.700 ===== */
{word:"distinguish",meaning:"〜を区別する",pos:"動",level:"Lv.700",ex:[
 {en:"It can be hard to distinguish the original from the copy.",ja:"本物と複製を区別するのは難しいことがある。"},
 {en:"The brand distinguishes itself through excellent customer service.",ja:"そのブランドは優れた顧客サービスで自らを際立たせている。"}]},
{word:"distinction",meaning:"区別、優秀さ",pos:"名",level:"Lv.700",ex:[
 {en:"There is an important distinction between the two contracts.",ja:"その二つの契約の間には重要な区別がある。"}]},
{word:"distinct",meaning:"個別の、はっきりした",pos:"形",level:"Lv.700",ex:[
 {en:"The product has a distinct advantage over its competitors.",ja:"その製品は競合より明確な優位性を持っている。"}]},
{word:"distinctive",meaning:"独特の",pos:"形",level:"Lv.700",ex:[
 {en:"The packaging has a distinctive design that stands out on shelves.",ja:"その包装は棚で目立つ独特のデザインだ。"}]},
{word:"sufficient",meaning:"十分な",pos:"形",level:"Lv.700",ex:[
 {en:"Please make sure there is sufficient stock before the sale.",ja:"セール前に十分な在庫があるか確認してください。"},
 {en:"The budget is not sufficient to cover all the expenses.",ja:"その予算は全ての経費を賄うには十分でない。"}]},
{word:"occupy",meaning:"〜を占有する",pos:"動",level:"Lv.700",ex:[
 {en:"The marketing team occupies the entire third floor.",ja:"マーケティングチームが3階全体を占有している。"}]},
{word:"restrict",meaning:"〜を制限する",pos:"動",level:"Lv.700",ex:[
 {en:"Access to the lab is restricted to authorized staff.",ja:"その研究室への立ち入りは許可された職員に制限されている。"}]},
{word:"confine",meaning:"〜を制限する、限定する",pos:"動",level:"Lv.700",ex:[
 {en:"Please confine your comments to the topic of the meeting.",ja:"発言は会議の議題に限定してください。"}]},
{word:"intellectual",meaning:"知性的な、知的財産の",pos:"形",level:"Lv.700",ex:[
 {en:"The company protects its intellectual property carefully.",ja:"その会社は知的財産を慎重に保護している。"}]},
{word:"submit",meaning:"〜を提出する",pos:"動",level:"Lv.700",ex:[
 {en:"Please submit your report by the end of the day.",ja:"今日中に報告書を提出してください。"},
 {en:"All applications must be submitted online.",ja:"すべての申請はオンラインで提出しなければならない。"}]},
{word:"abandon",meaning:"〜を見捨てる、断念する",pos:"動",level:"Lv.700",ex:[
 {en:"The company abandoned the project due to rising costs.",ja:"その会社はコスト増加のため計画を断念した。"}]},
{word:"convert",meaning:"〜を変える、転換する",pos:"動",level:"Lv.700",ex:[
 {en:"They converted the old warehouse into office space.",ja:"彼らは古い倉庫をオフィス空間に変えた。"}]},
{word:"unlikely",meaning:"ありそうもない",pos:"形",level:"Lv.700",ex:[
 {en:"It is unlikely that the shipment will arrive before Friday.",ja:"その荷物が金曜より前に届くのはありそうもない。"}]},
{word:"eliminate",meaning:"〜を除去する",pos:"動",level:"Lv.700",ex:[
 {en:"The new process eliminates several unnecessary steps.",ja:"新しい工程はいくつかの不要な手順を取り除く。"}]},
{word:"perceive",meaning:"〜に気づく、認識する",pos:"動",level:"Lv.700",ex:[
 {en:"Customers perceive the brand as reliable and modern.",ja:"顧客はそのブランドを信頼できて現代的だと認識している。"}]},
{word:"interpret",meaning:"〜を解釈する、通訳する",pos:"動",level:"Lv.700",ex:[
 {en:"The data can be interpreted in more than one way.",ja:"そのデータは複数の解釈ができる。"}]},
{word:"devote",meaning:"〜を捧げる",pos:"動",level:"Lv.700",ex:[
 {en:"She devoted years to developing the new technology.",ja:"彼女は新技術の開発に何年も捧げた。"}]},
{word:"persuade",meaning:"〜を説得する",pos:"動",level:"Lv.700",ex:[
 {en:"The presentation persuaded investors to fund the startup.",ja:"そのプレゼンは投資家にスタートアップへの出資を決意させた。"}]},
{word:"steady",meaning:"着実な、安定した",pos:"形",level:"Lv.700",ex:[
 {en:"The firm has shown steady growth over the past five years.",ja:"その会社は過去5年間、着実な成長を示してきた。"}]},
{word:"substance",meaning:"物質、本質",pos:"名",level:"Lv.700",ex:[
 {en:"The lab tested the sample for harmful substances.",ja:"研究所はその試料に有害物質がないか検査した。"}]},
{word:"portion",meaning:"部分、一部",pos:"名",level:"Lv.700",ex:[
 {en:"A large portion of the budget goes to research.",ja:"予算の大部分が研究に充てられている。"}]},
{word:"gradually",meaning:"だんだん、徐々に",pos:"副",level:"Lv.700",ex:[
 {en:"Sales increased gradually after the redesign.",ja:"デザイン刷新の後、売上は徐々に増加した。"}]},
{word:"remarkable",meaning:"注目すべき、驚くべき",pos:"形",level:"Lv.700",ex:[
 {en:"The team made remarkable progress in just one month.",ja:"チームはわずか1ヶ月で目覚ましい進歩を遂げた。"}]},
{word:"dependent",meaning:"依存している",pos:"形",level:"Lv.700",ex:[
 {en:"The schedule is dependent on the supplier's delivery date.",ja:"その予定は供給業者の配達日に依存している。"}]},
{word:"exceed",meaning:"〜を越える、上回る",pos:"動",level:"Lv.700",ex:[
 {en:"This quarter's profits exceeded all expectations.",ja:"今四半期の利益はあらゆる予想を上回った。"}]},
{word:"excess",meaning:"過剰、超過",pos:"名",level:"Lv.700",ex:[
 {en:"Any excess materials should be returned to the warehouse.",ja:"余分な材料は倉庫に返却すること。"}]},
{word:"disturb",meaning:"〜を妨害する、邪魔する",pos:"動",level:"Lv.700",ex:[
 {en:"Please do not disturb the staff during the inspection.",ja:"検査中は職員の邪魔をしないでください。"}]},
{word:"interrupt",meaning:"〜を中断する、遮る",pos:"動",level:"Lv.700",ex:[
 {en:"A power failure interrupted the online meeting.",ja:"停電がオンライン会議を中断させた。"}]},
{word:"anxiety",meaning:"不安",pos:"名",level:"Lv.700",ex:[
 {en:"The reorganization caused some anxiety among employees.",ja:"その組織再編は従業員の間に多少の不安を引き起こした。"}]},
{word:"anxious",meaning:"心配して、切望して",pos:"形",level:"Lv.700",ex:[
 {en:"Managers were anxious about meeting the tight deadline.",ja:"管理職は厳しい締め切りに間に合うか心配していた。"}]},
{word:"admire",meaning:"〜を賞賛する",pos:"動",level:"Lv.700",ex:[
 {en:"Colleagues admire her ability to stay calm under pressure.",ja:"同僚は重圧の中でも冷静でいられる彼女の能力を称賛している。"}]},
{word:"abstract",meaning:"抽象的な、要約",pos:"形・名",level:"Lv.700",ex:[
 {en:"The proposal is still too abstract to evaluate.",ja:"その提案はまだ抽象的すぎて評価できない。"}]},
{word:"composition",meaning:"構成、組成",pos:"名",level:"Lv.700",ex:[
 {en:"The composition of the committee changes every year.",ja:"その委員会の構成は毎年変わる。"}]},
{word:"bury",meaning:"〜を埋める",pos:"動",level:"Lv.700",ex:[
 {en:"The key figures were buried deep in the long report.",ja:"重要な数字は長い報告書の奥に埋もれていた。"}]},
{word:"tendency",meaning:"傾向",pos:"名",level:"Lv.700",ex:[
 {en:"There is a tendency for sales to dip in the summer.",ja:"夏に売上が落ち込む傾向がある。"}]},
{word:"dismiss",meaning:"〜を退ける、解雇する",pos:"動",level:"Lv.700",ex:[
 {en:"The manager dismissed the complaint without investigating.",ja:"部長は調査もせずその苦情を退けた。"}]},
{word:"embarrass",meaning:"〜に恥ずかしい思いをさせる",pos:"動",level:"Lv.700",ex:[
 {en:"The typo on the cover embarrassed the whole team.",ja:"表紙の誤字はチーム全体に恥ずかしい思いをさせた。"}]},
{word:"accomplish",meaning:"〜を達成する",pos:"動",level:"Lv.700",ex:[
 {en:"We accomplished our annual target two months early.",ja:"私たちは年間目標を2ヶ月早く達成した。"}]},
{word:"consumption",meaning:"消費",pos:"名",level:"Lv.700",ex:[
 {en:"Energy consumption fell after the new system was installed.",ja:"新システム導入後、エネルギー消費は減少した。"}]},
{word:"expense",meaning:"出費、経費",pos:"名",level:"Lv.700",ex:[
 {en:"Please submit your travel expenses by the end of the month.",ja:"月末までに出張経費を提出してください。"}]},
{word:"expenditure",meaning:"支出",pos:"名",level:"Lv.700",ex:[
 {en:"The company reduced its marketing expenditure this year.",ja:"その会社は今年マーケティング支出を削減した。"}]},
{word:"neglect",meaning:"〜を無視する、怠る",pos:"動",level:"Lv.700",ex:[
 {en:"Routine maintenance should never be neglected.",ja:"定期的な整備は決して怠ってはならない。"}]},
{word:"destruction",meaning:"破壊",pos:"名",level:"Lv.700",ex:[
 {en:"The storm caused widespread destruction in the region.",ja:"その嵐は地域に広範な破壊をもたらした。"}]},
{word:"controversial",meaning:"議論の余地のある",pos:"形",level:"Lv.700",ex:[
 {en:"The new pricing policy proved highly controversial.",ja:"新しい価格政策は非常に物議を醸した。"}]},
{word:"nerve",meaning:"神経、度胸",pos:"名",level:"Lv.700",ex:[
 {en:"It took some nerve to question the director's decision.",ja:"取締役の決定に異を唱えるにはいくらか度胸が要った。"}]},
{word:"grain",meaning:"穀物、粒",pos:"名",level:"Lv.700",ex:[
 {en:"The company exports grain to several countries.",ja:"その会社は数か国に穀物を輸出している。"}]},
{word:"organ",meaning:"器官、機関",pos:"名",level:"Lv.700",ex:[
 {en:"The committee acts as the main decision-making organ.",ja:"その委員会は主要な意思決定機関として機能する。"}]},
{word:"resume",meaning:"〜を再開する",pos:"動",level:"Lv.700",ex:[
 {en:"Production will resume once the repairs are complete.",ja:"修理が完了し次第、生産を再開する。"}]},
{word:"cruel",meaning:"残酷な",pos:"形",level:"Lv.700",ex:[
 {en:"The critics were unusually cruel about the new design.",ja:"批評家たちは新しいデザインに対して異例なほど辛辣だった。"}]},
{word:"neat",meaning:"きちんとした",pos:"形",level:"Lv.700",ex:[
 {en:"She keeps her desk neat and well organized.",ja:"彼女は机をきちんと整頓している。"}]},
{word:"diameter",meaning:"直径",pos:"名",level:"Lv.700",ex:[
 {en:"The pipe has a diameter of about ten centimeters.",ja:"その管は直径約10センチだ。"}]},
{word:"conservation",meaning:"保護、保存",pos:"名",level:"Lv.700",ex:[
 {en:"The firm supports several wildlife conservation projects.",ja:"その会社はいくつかの野生生物保護事業を支援している。"}]},
{word:"confess",meaning:"〜を白状する",pos:"動",level:"Lv.700",ex:[
 {en:"He confessed that he had missed the deadline.",ja:"彼は締め切りに間に合わなかったことを白状した。"}]},
{word:"intensive",meaning:"集中的な",pos:"形",level:"Lv.700",ex:[
 {en:"New hires undergo an intensive two-week training program.",ja:"新入社員は集中的な2週間の研修を受ける。"}]},
{word:"offend",meaning:"〜の感情を害する",pos:"動",level:"Lv.700",ex:[
 {en:"The advertisement offended some long-time customers.",ja:"その広告は一部の長年の顧客の気分を害した。"}]},
{word:"offender",meaning:"違反者、犯人",pos:"名",level:"Lv.700",ex:[
 {en:"Repeat offenders may have their accounts suspended.",ja:"繰り返し違反する者はアカウントを停止されることがある。"}]},
{word:"enthusiastic",meaning:"熱狂的な",pos:"形",level:"Lv.700",ex:[
 {en:"The audience was enthusiastic about the new product.",ja:"聴衆は新製品に熱狂的だった。"}]},
{word:"exaggerate",meaning:"〜を誇張する",pos:"動",level:"Lv.700",ex:[
 {en:"The ad exaggerates the benefits of the supplement.",ja:"その広告はサプリの効能を誇張している。"}]},
{word:"seldom",meaning:"滅多に〜しない",pos:"副",level:"Lv.700",ex:[
 {en:"The director seldom attends routine meetings.",ja:"その取締役は定例会議に滅多に出席しない。"}]},
{word:"vague",meaning:"曖昧な",pos:"形",level:"Lv.700",ex:[
 {en:"The instructions were too vague to follow.",ja:"その説明は曖昧すぎて従えなかった。"}]},
{word:"sacred",meaning:"神聖な",pos:"形",level:"Lv.700",ex:[
 {en:"The site is considered sacred by the local community.",ja:"その場所は地域社会から神聖視されている。"}]},
{word:"litter",meaning:"〜を散らかす、ごみ",pos:"動・名",level:"Lv.700",ex:[
 {en:"Visitors are asked not to litter in the park.",ja:"来訪者は公園でごみを散らかさないよう求められている。"}]},
{word:"fossil",meaning:"化石",pos:"名",level:"Lv.700",ex:[
 {en:"The company is reducing its reliance on fossil fuels.",ja:"その会社は化石燃料への依存を減らしている。"}]},
{word:"acquaintance",meaning:"知人",pos:"名",level:"Lv.700",ex:[
 {en:"He learned about the job through a business acquaintance.",ja:"彼は仕事上の知人を通じてその求人を知った。"}]},
{word:"herd",meaning:"群れ",pos:"名",level:"Lv.700",ex:[
 {en:"The ranch manages a large herd of cattle.",ja:"その牧場は大きな牛の群れを管理している。"}]},
{word:"coincidence",meaning:"偶然の一致",pos:"名",level:"Lv.700",ex:[
 {en:"It was no coincidence that sales rose after the campaign.",ja:"キャンペーン後に売上が伸びたのは偶然ではなかった。"}]},
{word:"correspond",meaning:"一致する、文通する",pos:"動",level:"Lv.700",ex:[
 {en:"The figures correspond exactly to last year's records.",ja:"その数字は昨年の記録と正確に一致する。"}]},
{word:"anticipation",meaning:"予想、期待",pos:"名",level:"Lv.700",ex:[
 {en:"Staff were hired in anticipation of higher demand.",ja:"需要増を見越して職員が雇われた。"}]},
{word:"in anticipation of",meaning:"〜を見越して",pos:"熟",level:"Lv.700",ex:[
 {en:"They stocked up in anticipation of the holiday rush.",ja:"彼らは年末の混雑を見越して在庫を増やした。"}]},
{word:"migrate",meaning:"移住する、移行する",pos:"動",level:"Lv.700",ex:[
 {en:"The team migrated all the data to the new server.",ja:"チームは全データを新しいサーバーに移行した。"}]},
{word:"deceive",meaning:"〜を欺く",pos:"動",level:"Lv.700",ex:[
 {en:"The misleading label was designed to deceive buyers.",ja:"その誤解を招く表示は買い手を欺くために作られた。"}]},
{word:"digest",meaning:"〜を消化する、要約",pos:"動・名",level:"Lv.700",ex:[
 {en:"It takes time to digest such a detailed report.",ja:"これほど詳細な報告書を理解するには時間がかかる。"}]},
{word:"extinction",meaning:"絶滅",pos:"名",level:"Lv.700",ex:[
 {en:"The charity works to protect species from extinction.",ja:"その慈善団体は種を絶滅から守る活動をしている。"}]},
{word:"fasten",meaning:"〜を締める、留める",pos:"動",level:"Lv.700",ex:[
 {en:"Please fasten the lid securely before shipping.",ja:"発送前に蓋をしっかり締めてください。"}]},
{word:"indispensable",meaning:"絶対必要な",pos:"形",level:"Lv.700",ex:[
 {en:"Her experience makes her indispensable to the team.",ja:"彼女の経験は、彼女をチームに不可欠な存在にしている。"}]},
{word:"primate",meaning:"霊長類",pos:"名",level:"Lv.700",ex:[
 {en:"The documentary focuses on primates in the rainforest.",ja:"そのドキュメンタリーは熱帯雨林の霊長類に焦点を当てている。"}]},
{word:"pessimistic",meaning:"悲観的な",pos:"形",level:"Lv.700",ex:[
 {en:"Analysts were pessimistic about the company's outlook.",ja:"アナリストはその会社の見通しに悲観的だった。"}]},
{word:"extinguish",meaning:"〜を消す",pos:"動",level:"Lv.700",ex:[
 {en:"Staff quickly extinguished the small fire in the kitchen.",ja:"職員は厨房の小さな火をすぐに消し止めた。"}]},
{word:"wasteful",meaning:"無駄な",pos:"形",level:"Lv.700",ex:[
 {en:"Printing every email is wasteful and unnecessary.",ja:"すべてのメールを印刷するのは無駄で不要だ。"}]},
{word:"provision",meaning:"供給、規定",pos:"名",level:"Lv.700",ex:[
 {en:"The contract contains a provision about late delivery.",ja:"その契約には配達遅延に関する規定が含まれている。"}]},
{word:"quote",meaning:"〜を引用する、見積もる",pos:"動",level:"Lv.700",ex:[
 {en:"The supplier quoted a price of two dollars per unit.",ja:"その供給業者は1個2ドルの価格を提示した。"}]},
{word:"definitely",meaning:"確実に、間違いなく",pos:"副",level:"Lv.700",ex:[
 {en:"We will definitely meet the deadline this time.",ja:"今回は間違いなく締め切りに間に合わせます。"}]},
{word:"yield",meaning:"〜を産み出す、譲る",pos:"動",level:"Lv.700",ex:[
 {en:"The investment yielded a substantial return.",ja:"その投資はかなりの利益を生み出した。"}]},
{word:"respectively",meaning:"各々に、それぞれ",pos:"副",level:"Lv.700",ex:[
 {en:"The two branches earned 5 and 8 million dollars respectively.",ja:"その二支店はそれぞれ500万ドルと800万ドルを稼いだ。"}]},
{word:"representation",meaning:"表現、代表",pos:"名",level:"Lv.700",ex:[
 {en:"The chart is a clear representation of the sales data.",ja:"その図は売上データを分かりやすく表現している。"}]},
{word:"somewhat",meaning:"やや、いくぶん",pos:"副",level:"Lv.700",ex:[
 {en:"The results were somewhat lower than expected.",ja:"その結果は予想よりやや低かった。"}]},
{word:"glance",meaning:"ちらっと見る、一瞥",pos:"動・名",level:"Lv.700",ex:[
 {en:"She glanced at the report before the meeting.",ja:"彼女は会議の前に報告書にちらっと目を通した。"}]},
{word:"interpretation",meaning:"解釈",pos:"名",level:"Lv.700",ex:[
 {en:"The clause is open to more than one interpretation.",ja:"その条項は複数の解釈ができる。"}]},
{word:"incorporate",meaning:"〜を取り入れる、法人化する",pos:"動",level:"Lv.700",ex:[
 {en:"We incorporated customer feedback into the new design.",ja:"私たちは顧客の意見を新しいデザインに取り入れた。"}]},
{word:"peer",meaning:"同僚、同等の者",pos:"名",level:"Lv.700",ex:[
 {en:"New employees learn a lot from their more experienced peers.",ja:"新入社員は経験豊富な同僚から多くを学ぶ。"}]},
{word:"virtually",meaning:"事実上、ほとんど",pos:"副",level:"Lv.700",ex:[
 {en:"The two proposals are virtually identical.",ja:"その二つの提案は事実上同じだ。"}]},
{word:"sustain",meaning:"〜を維持する、支える",pos:"動",level:"Lv.700",ex:[
 {en:"It is difficult to sustain such rapid growth.",ja:"これほど急速な成長を維持するのは難しい。"}]},
{word:"compensation",meaning:"補償、報酬",pos:"名",level:"Lv.700",ex:[
 {en:"Customers received compensation for the delayed orders.",ja:"顧客は遅れた注文に対して補償を受けた。"}]},
{word:"moderate",meaning:"適度な、穏やかな",pos:"形",level:"Lv.700",ex:[
 {en:"The plan calls for a moderate increase in spending.",ja:"その計画は支出の適度な増加を求めている。"}]},
{word:"amendment",meaning:"改正、修正",pos:"名",level:"Lv.700",ex:[
 {en:"The board approved an amendment to the policy.",ja:"役員会はその方針の修正を承認した。"}]},
{word:"privilege",meaning:"特権",pos:"名",level:"Lv.700",ex:[
 {en:"Members enjoy the privilege of early access to sales.",ja:"会員はセールに早く参加できる特権を享受する。"}]},
{word:"prompt",meaning:"機敏な、迅速な",pos:"形",level:"Lv.700",ex:[
 {en:"Thank you for your prompt reply to our inquiry.",ja:"私たちの問い合わせへの迅速なお返事に感謝します。"}]},
{word:"prescribe",meaning:"〜を処方する、規定する",pos:"動",level:"Lv.700",ex:[
 {en:"The manual prescribes a specific cleaning procedure.",ja:"そのマニュアルは特定の清掃手順を規定している。"}]},
{word:"administrative",meaning:"管理の、行政上の",pos:"形",level:"Lv.700",ex:[
 {en:"She handles the administrative tasks for the department.",ja:"彼女は部署の管理業務を担当している。"}]},
{word:"pregnant",meaning:"妊娠している",pos:"形",level:"Lv.700",ex:[
 {en:"The company offers flexible hours for pregnant employees.",ja:"その会社は妊娠中の従業員に柔軟な勤務時間を提供している。"}]},
{word:"prominent",meaning:"卓越した、目立つ",pos:"形",level:"Lv.700",ex:[
 {en:"The logo appears in a prominent place on the website.",ja:"そのロゴはサイトの目立つ場所に表示される。"}]},
{word:"vessel",meaning:"船、容器",pos:"名",level:"Lv.700",ex:[
 {en:"The cargo vessel docked early in the morning.",ja:"その貨物船は早朝に入港した。"}]},
{word:"diagnosis",meaning:"診断",pos:"名",level:"Lv.700",ex:[
 {en:"The technician's diagnosis of the fault was correct.",ja:"技術者の故障診断は正しかった。"}]},
{word:"duration",meaning:"持続、期間",pos:"名",level:"Lv.700",ex:[
 {en:"The warranty covers the entire duration of the lease.",ja:"その保証はリース全期間を対象とする。"}]},
{word:"compel",meaning:"〜を強いる",pos:"動",level:"Lv.700",ex:[
 {en:"Rising costs compelled the firm to raise prices.",ja:"コスト上昇がその会社に値上げを強いた。"}]},
{word:"foster",meaning:"〜を育成する、促進する",pos:"動",level:"Lv.700",ex:[
 {en:"The program fosters collaboration between departments.",ja:"その制度は部署間の協力を促進する。"}]},
{word:"installation",meaning:"設置、設備",pos:"名",level:"Lv.700",ex:[
 {en:"The installation of the new system took two days.",ja:"新システムの設置に2日かかった。"}]},
{word:"halt",meaning:"停止する、〜を止める",pos:"動",level:"Lv.700",ex:[
 {en:"Production was halted after a fault was discovered.",ja:"不具合が見つかった後、生産は停止された。"}]},
{word:"lean",meaning:"無駄のない、もたれる",pos:"形・動",level:"Lv.700",ex:[
 {en:"The company adopted a lean approach to cut waste.",ja:"その会社は無駄を省くため効率重視の方式を採用した。"}]},
{word:"legislation",meaning:"立法、法律",pos:"名",level:"Lv.700",ex:[
 {en:"New legislation requires clearer product labeling.",ja:"新しい法律はより明確な製品表示を義務づけている。"}]},
{word:"legitimate",meaning:"合法な、正当な",pos:"形",level:"Lv.700",ex:[
 {en:"The complaint raised a legitimate safety concern.",ja:"その苦情は正当な安全上の懸念を提起した。"}]},
{word:"implication",meaning:"影響、示唆",pos:"名",level:"Lv.700",ex:[
 {en:"The decision has serious financial implications.",ja:"その決定は深刻な財務上の影響を持つ。"}]},
{word:"pension",meaning:"年金",pos:"名",level:"Lv.700",ex:[
 {en:"The company contributes to each employee's pension.",ja:"その会社は各従業員の年金に拠出している。"}]},
{word:"infection",meaning:"感染",pos:"名",level:"Lv.700",ex:[
 {en:"Strict hygiene rules help prevent infection.",ja:"厳格な衛生規則は感染の予防に役立つ。"}]},
{word:"trail",meaning:"痕跡、小道",pos:"名",level:"Lv.700",ex:[
 {en:"The audit followed the paper trail of every transaction.",ja:"監査はすべての取引の書類の痕跡をたどった。"}]},
{word:"advocate",meaning:"提唱者、〜を提唱する",pos:"名・動",level:"Lv.700",ex:[
 {en:"She is a strong advocate of flexible working hours.",ja:"彼女は柔軟な勤務時間の強力な提唱者だ。"}]},
{word:"induce",meaning:"〜を引き起こす、勧誘する",pos:"動",level:"Lv.700",ex:[
 {en:"Lower prices induced more customers to buy.",ja:"値下げはより多くの顧客に購入を促した。"}]},
{word:"embrace",meaning:"〜を受け入れる、抱きしめる",pos:"動",level:"Lv.700",ex:[
 {en:"The company embraced remote work during the pandemic.",ja:"その会社はパンデミック中に在宅勤務を受け入れた。"}]},
{word:"stake",meaning:"利害関係、出資",pos:"名",level:"Lv.700",ex:[
 {en:"The investor holds a 20 percent stake in the firm.",ja:"その投資家は会社の20%の出資持分を保有している。"}]},
{word:"assembly",meaning:"組み立て、集会",pos:"名",level:"Lv.700",ex:[
 {en:"The assembly of each unit takes about an hour.",ja:"各装置の組み立てには約1時間かかる。"}]},
{word:"exploit",meaning:"〜を活用する、搾取する",pos:"動",level:"Lv.700",ex:[
 {en:"The startup exploited a gap in the market.",ja:"そのスタートアップは市場の隙間を巧みに活用した。"}]},
{word:"inspector",meaning:"検査官",pos:"名",level:"Lv.700",ex:[
 {en:"An inspector visited the factory to check safety.",ja:"検査官が安全確認のため工場を訪れた。"}]},
{word:"suspend",meaning:"〜を一時停止する、つるす",pos:"動",level:"Lv.700",ex:[
 {en:"Service was suspended temporarily for maintenance.",ja:"整備のためサービスは一時的に停止された。"}]},
{word:"devoted",meaning:"献身的な",pos:"形",level:"Lv.700",ex:[
 {en:"She is a devoted employee with an excellent record.",ja:"彼女は優れた実績を持つ献身的な従業員だ。"}]},
{word:"steadily",meaning:"着実に",pos:"副",level:"Lv.700",ex:[
 {en:"The customer base has grown steadily since the launch.",ja:"顧客基盤は発売以来着実に拡大している。"}]},
{word:"acceptance",meaning:"受理、受け入れ",pos:"名",level:"Lv.700",ex:[
 {en:"You will receive an acceptance letter within a week.",ja:"1週間以内に受理通知が届きます。"}]},
{word:"lasting",meaning:"長く続く、永続的な",pos:"形",level:"Lv.700",ex:[
 {en:"The training had a lasting effect on productivity.",ja:"その研修は生産性に長く続く効果をもたらした。"}]},
{word:"fraction",meaning:"破片、ごく一部",pos:"名",level:"Lv.700",ex:[
 {en:"The repair cost only a fraction of a new machine.",ja:"修理費は新しい機械のほんの一部で済んだ。"}]},
{word:"grasp",meaning:"〜を把握する、つかむ",pos:"動",level:"Lv.700",ex:[
 {en:"New staff quickly grasped the basics of the system.",ja:"新人はそのシステムの基礎をすぐに把握した。"}]},
{word:"stall",meaning:"露店、行き詰まる",pos:"名・動",level:"Lv.700",ex:[
 {en:"Negotiations stalled over the issue of pricing.",ja:"交渉は価格の問題で行き詰まった。"}]},
{word:"inevitably",meaning:"必然的に",pos:"副",level:"Lv.700",ex:[
 {en:"Delays inevitably increase the overall cost.",ja:"遅延は必然的に全体のコストを増やす。"}]},
{word:"preliminary",meaning:"予備的な",pos:"形",level:"Lv.700",ex:[
 {en:"The preliminary results look very promising.",ja:"予備的な結果は非常に有望に見える。"}]},
{word:"endorse",meaning:"〜を支持する、推薦する",pos:"動",level:"Lv.700",ex:[
 {en:"A well-known athlete endorsed the new product.",ja:"有名な選手がその新製品を推薦した。"}]},
{word:"thoroughly",meaning:"徹底的に",pos:"副",level:"Lv.700",ex:[
 {en:"Each device is thoroughly tested before shipping.",ja:"各機器は出荷前に徹底的に検査される。"}]},
{word:"pledge",meaning:"誓約、〜を誓う",pos:"名・動",level:"Lv.700",ex:[
 {en:"The company made a pledge to reduce emissions.",ja:"その会社は排出量を削減すると誓約した。"}]},
{word:"deliberately",meaning:"意図的に",pos:"副",level:"Lv.700",ex:[
 {en:"The design was deliberately kept simple.",ja:"そのデザインは意図的に簡素に保たれた。"}]},
{word:"substantially",meaning:"実質的に、大幅に",pos:"副",level:"Lv.700",ex:[
 {en:"Costs were substantially reduced after the change.",ja:"その変更の後、コストは大幅に削減された。"}]},
{word:"strand",meaning:"〜を立ち往生させる",pos:"動",level:"Lv.700",ex:[
 {en:"Hundreds of passengers were stranded by the storm.",ja:"嵐により数百人の乗客が足止めされた。"}]},
{word:"motive",meaning:"動機",pos:"名",level:"Lv.700",ex:[
 {en:"The investigators questioned the supplier's motive.",ja:"調査員はその供給業者の動機を疑問視した。"}]},
{word:"fraud",meaning:"詐欺",pos:"名",level:"Lv.700",ex:[
 {en:"The bank uses software to detect fraud.",ja:"その銀行は詐欺を検知するソフトを使っている。"}]},
{word:"spectacular",meaning:"壮観な、目覚ましい",pos:"形",level:"Lv.700",ex:[
 {en:"The product launch was a spectacular success.",ja:"その製品発売は目覚ましい成功だった。"}]},
{word:"defect",meaning:"欠点、欠陥",pos:"名",level:"Lv.700",ex:[
 {en:"Any product with a defect can be returned for free.",ja:"欠陥のある製品はすべて無料で返品できる。"}]},
{word:"bulk",meaning:"容積、大部分",pos:"名",level:"Lv.700",ex:[
 {en:"The store offers discounts for bulk purchases.",ja:"その店は大量購入に割引を提供している。"}]},
{word:"harsh",meaning:"厳しい、不快な",pos:"形",level:"Lv.700",ex:[
 {en:"The equipment is built to withstand harsh conditions.",ja:"その機器は過酷な条件に耐えるよう作られている。"}]},
{word:"capitalize on",meaning:"〜を活用する、利益に変える",pos:"熟",level:"Lv.700",ex:[
 {en:"The firm capitalized on the growing demand for eco products.",ja:"その会社は環境製品への需要の高まりをうまく活用した。"}]},
{word:"draw on",meaning:"〜を利用する、頼る",pos:"熟",level:"Lv.700",ex:[
 {en:"She drew on her years of experience to solve the issue.",ja:"彼女は長年の経験を活かしてその問題を解決した。"}]},
{word:"circle back to",meaning:"〜に後で戻る",pos:"熟",level:"Lv.700",ex:[
 {en:"Let's circle back to that topic after the break.",ja:"その話題には休憩の後で戻りましょう。"}]},
{word:"come down to",meaning:"〜に行き着く、要は〜だ",pos:"熟",level:"Lv.700",ex:[
 {en:"The decision comes down to cost and quality.",ja:"その決定は結局、コストと品質に行き着く。"}]},
{word:"contend with",meaning:"〜に対処する、立ち向かう",pos:"熟",level:"Lv.700",ex:[
 {en:"The team had to contend with a very tight deadline.",ja:"チームは非常に厳しい締め切りに対処しなければならなかった。"}]},
{word:"cut ties with",meaning:"〜との関係を断つ",pos:"熟",level:"Lv.700",ex:[
 {en:"The company cut ties with the unreliable supplier.",ja:"その会社は信頼できない供給業者との関係を断った。"}]},
{word:"delve into",meaning:"〜を掘り下げる",pos:"熟",level:"Lv.700",ex:[
 {en:"The report delves into the causes of the decline.",ja:"その報告書は売上低下の原因を掘り下げている。"}]},
{word:"expand on",meaning:"〜を詳述する",pos:"熟",level:"Lv.700",ex:[
 {en:"Could you expand on your last point?",ja:"最後の論点をもう少し詳しく説明してもらえますか。"}]},
{word:"drive up",meaning:"〜を押し上げる",pos:"熟",level:"Lv.700",ex:[
 {en:"The shortage of materials drove up production costs.",ja:"材料不足が生産コストを押し上げた。"}]},
{word:"enter into",meaning:"〜を開始する、結ぶ",pos:"熟",level:"Lv.700",ex:[
 {en:"The two firms entered into a long-term agreement.",ja:"その二社は長期契約を結んだ。"}]},
{word:"figure prominently in",meaning:"〜で重要な役割を担う",pos:"熟",level:"Lv.700",ex:[
 {en:"Safety figures prominently in the company's new strategy.",ja:"安全は会社の新戦略で重要な位置を占めている。"}]},
{word:"file for",meaning:"〜を申請する",pos:"熟",level:"Lv.700",ex:[
 {en:"The company filed for a patent on the new design.",ja:"その会社は新しいデザインの特許を申請した。"}]},
{word:"follow up on",meaning:"〜を再確認する、追って対応する",pos:"熟",level:"Lv.700",ex:[
 {en:"I'll follow up on your request by tomorrow.",ja:"あなたのご依頼には明日までに追って対応します。"}]},
{word:"give rise to",meaning:"〜を引き起こす",pos:"熟",level:"Lv.700",ex:[
 {en:"The new policy gave rise to several complaints.",ja:"新しい方針はいくつかの苦情を引き起こした。"}]},
{word:"hammer out",meaning:"〜をまとめる、決着させる",pos:"熟",level:"Lv.700",ex:[
 {en:"The two sides hammered out a compromise after hours of talks.",ja:"両者は数時間の協議の末、妥協案をまとめた。"}]},
{word:"key in on",meaning:"〜に注目する",pos:"熟",level:"Lv.700",ex:[
 {en:"The analysis keys in on customer retention.",ja:"その分析は顧客の維持に注目している。"}]},
{word:"make up for",meaning:"〜を補う、埋め合わせる",pos:"熟",level:"Lv.700",ex:[
 {en:"Strong online sales made up for slow store traffic.",ja:"好調なオンライン販売が店舗の客足の鈍さを補った。"}]},
{word:"pass on to",meaning:"〜に伝える、引き継ぐ",pos:"熟",level:"Lv.700",ex:[
 {en:"Please pass the message on to the rest of the team.",ja:"そのメッセージをチームの他のメンバーに伝えてください。"}]},
{word:"push for",meaning:"〜を強く求める",pos:"熟",level:"Lv.700",ex:[
 {en:"Employees are pushing for more flexible hours.",ja:"従業員はより柔軟な勤務時間を強く求めている。"}]},
{word:"set forth",meaning:"〜を述べる、提示する",pos:"熟",level:"Lv.700",ex:[
 {en:"The guidelines set forth the rules for remote work.",ja:"そのガイドラインは在宅勤務の規則を定めている。"}]},
{word:"explain away",meaning:"〜を言い逃れる",pos:"熟",level:"Lv.700",ex:[
 {en:"He tried to explain away the missing funds.",ja:"彼は不足した資金について言い逃れようとした。"}]},
{word:"at face value",meaning:"額面通りに",pos:"熟",level:"Lv.700",ex:[
 {en:"Don't take the sales figures at face value.",ja:"その売上数字を額面通りに受け取ってはいけない。"}]},
{word:"at your earliest convenience",meaning:"ご都合がつき次第",pos:"熟",level:"Lv.700",ex:[
 {en:"Please reply at your earliest convenience.",ja:"ご都合がつき次第、ご返信ください。"}]},
{word:"by no means",meaning:"決して〜ない",pos:"熟",level:"Lv.700",ex:[
 {en:"The task is by no means complete.",ja:"その作業は決して終わってはいない。"}]},
{word:"from this point on",meaning:"今後",pos:"熟",level:"Lv.700",ex:[
 {en:"From this point on, all reports must be filed online.",ja:"今後、すべての報告書はオンラインで提出すること。"}]},
{word:"in a broader sense",meaning:"広い意味で",pos:"熟",level:"Lv.700",ex:[
 {en:"In a broader sense, the policy affects everyone.",ja:"広い意味では、その方針は全員に影響する。"}]},
{word:"in a timely manner",meaning:"適時に",pos:"熟",level:"Lv.700",ex:[
 {en:"Please respond to inquiries in a timely manner.",ja:"問い合わせには適時に対応してください。"}]},
{word:"in large part",meaning:"大部分は",pos:"熟",level:"Lv.700",ex:[
 {en:"The success was in large part due to teamwork.",ja:"その成功は大部分がチームワークによるものだった。"}]},
{word:"attribute to",meaning:"〜に因ると考える",pos:"熟",level:"Lv.700",ex:[
 {en:"The growth is attributed to strong online marketing.",ja:"その成長は強力なオンラインマーケティングによるとされている。"}]},
{word:"in turn",meaning:"順番に、その結果",pos:"熟",level:"Lv.700",ex:[
 {en:"Each member will present in turn.",ja:"各メンバーが順番に発表する。"}]},
{word:"on a case-by-case basis",meaning:"個々に応じて",pos:"熟",level:"Lv.700",ex:[
 {en:"Requests are reviewed on a case-by-case basis.",ja:"依頼は個別に審査される。"}]},
{word:"over an extended period",meaning:"長期間にわたって",pos:"熟",level:"Lv.700",ex:[
 {en:"The data was collected over an extended period.",ja:"そのデータは長期間にわたって収集された。"}]},
{word:"to an extent",meaning:"ある程度まで",pos:"熟",level:"Lv.700",ex:[
 {en:"The complaint is justified to an extent.",ja:"その苦情はある程度は正当だ。"}]},
{word:"a barrage of",meaning:"〜の連発、集中",pos:"熟",level:"Lv.700",ex:[
 {en:"The company faced a barrage of customer complaints.",ja:"その会社は顧客からの苦情の集中砲火に直面した。"}]},
{word:"as part of",meaning:"〜の一環として",pos:"熟",level:"Lv.700",ex:[
 {en:"As part of the renovation, the lobby was expanded.",ja:"改修の一環として、ロビーが拡張された。"}]},
{word:"at the discretion of",meaning:"〜の裁量で",pos:"熟",level:"Lv.700",ex:[
 {en:"Refunds are issued at the discretion of the manager.",ja:"返金は店長の裁量で行われる。"}]},
{word:"for the duration of",meaning:"〜の期間中",pos:"熟",level:"Lv.700",ex:[
 {en:"Parking is free for the duration of the event.",ja:"そのイベントの期間中、駐車は無料だ。"}]},
{word:"in view of",meaning:"〜を考慮して",pos:"熟",level:"Lv.700",ex:[
 {en:"In view of the delays, the deadline was extended.",ja:"遅延を考慮して、締め切りが延長された。"}]},
{word:"bounce back from",meaning:"〜から回復する",pos:"熟",level:"Lv.700",ex:[
 {en:"The company bounced back from a difficult year.",ja:"その会社は困難な一年から立ち直った。"}]},
{word:"run out of",meaning:"〜を使い果たす",pos:"熟",level:"Lv.700",ex:[
 {en:"The store ran out of the popular item within hours.",ja:"その店は人気商品を数時間で売り切った。"}]},
{word:"carry through",meaning:"〜をやり通す",pos:"熟",level:"Lv.700",ex:[
 {en:"She carried the plan through despite the obstacles.",ja:"彼女は障害にもかかわらず計画をやり通した。"}]},
{word:"iron out",meaning:"〜を解決する、調整する",pos:"熟",level:"Lv.700",ex:[
 {en:"We need to iron out a few details before signing.",ja:"署名する前にいくつかの細部を調整する必要がある。"}]},
{word:"step in",meaning:"〜に介入する",pos:"熟",level:"Lv.700",ex:[
 {en:"A senior manager stepped in to resolve the dispute.",ja:"上級管理職が紛争を解決するために介入した。"}]},
{word:"draw the line at",meaning:"〜で一線を引く、限度とする",pos:"熟",level:"Lv.700",ex:[
 {en:"The company draws the line at unpaid overtime.",ja:"その会社は無給残業を限度として認めない。"}]},
{word:"keep up with",meaning:"〜についていく、遅れずに追う",pos:"熟",level:"Lv.700",ex:[
 {en:"It is hard to keep up with rapid changes in technology.",ja:"急速な技術の変化についていくのは難しい。"}]},
{word:"back out of",meaning:"〜から手を引く",pos:"熟",level:"Lv.700",ex:[
 {en:"The investor backed out of the deal at the last minute.",ja:"その投資家は土壇場で取引から手を引いた。"}]},
{word:"be in line with",meaning:"〜に合致している",pos:"熟",level:"Lv.700",ex:[
 {en:"The results are in line with our forecast.",ja:"その結果は私たちの予測に合致している。"}]},
{word:"adhere to",meaning:"〜を忠実に守る",pos:"熟",level:"Lv.700",ex:[
 {en:"All staff must adhere to the safety guidelines.",ja:"全職員は安全指針を忠実に守らなければならない。"}]},
{word:"look into",meaning:"〜を調査する",pos:"熟",level:"Lv.700",ex:[
 {en:"We will look into the cause of the delay.",ja:"私たちはその遅延の原因を調査します。"}]},
/* ===== 前置詞・接続詞・接続副詞 ===== */
{word:"during",meaning:"〜の間（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The office is closed during the national holidays.",ja:"そのオフィスは祝日の間は閉まっている。"}]},
{word:"while",meaning:"〜する間、〜する一方で（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Please take notes while the speaker is presenting.",ja:"発表者が話している間、メモを取ってください。"}]},
{word:"because of",meaning:"〜が理由で（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The event was postponed because of the storm.",ja:"その行事は嵐のために延期された。"}]},
{word:"due to",meaning:"〜が理由で（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The delay was due to a shortage of staff.",ja:"その遅れは人手不足が原因だった。"}]},
{word:"owing to",meaning:"〜が理由で（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Owing to high demand, the item is out of stock.",ja:"需要が高いため、その商品は在庫切れだ。"}]},
{word:"because",meaning:"〜なので（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We rescheduled the meeting because the client was late.",ja:"顧客が遅れたので、私たちは会議を組み直した。"}]},
{word:"since",meaning:"〜なので、〜して以来（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Since the system was updated, errors have decreased.",ja:"システムが更新されて以来、エラーは減少した。"}]},
{word:"despite",meaning:"〜にもかかわらず（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Despite the rain, the outdoor event went ahead.",ja:"雨にもかかわらず、その屋外行事は実施された。"}]},
{word:"in spite of",meaning:"〜にもかかわらず（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In spite of the delay, the project finished on budget.",ja:"遅れにもかかわらず、計画は予算内で終わった。"}]},
{word:"notwithstanding",meaning:"〜にもかかわらず（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Notwithstanding the risks, the firm approved the plan.",ja:"リスクにもかかわらず、その会社は計画を承認した。"}]},
{word:"although",meaning:"〜だが（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Although the price is high, the quality justifies it.",ja:"価格は高いが、品質がそれに見合っている。"}]},
{word:"even though",meaning:"〜だが、たとえ〜でも（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Even though it was late, the team finished the report.",ja:"遅い時間だったが、チームは報告書を仕上げた。"}]},
{word:"before",meaning:"〜の前に（前置詞・接続詞）",pos:"前・接",level:"前置詞・接続詞",ex:[
 {en:"Please review the contract before you sign it.",ja:"署名する前に契約を確認してください。"}]},
{word:"after",meaning:"〜の後に（前置詞・接続詞）",pos:"前・接",level:"前置詞・接続詞",ex:[
 {en:"We will discuss the budget after the presentation ends.",ja:"プレゼンが終わった後に予算について話し合います。"}]},
{word:"until",meaning:"〜までずっと（前置詞・接続詞）",pos:"前・接",level:"前置詞・接続詞",ex:[
 {en:"The offer is valid until the end of the month.",ja:"その特典は月末までずっと有効だ。"}]},
{word:"unless",meaning:"〜しない限り（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"The order will ship today unless it is canceled.",ja:"取り消されない限り、その注文は本日発送される。"}]},
{word:"as soon as",meaning:"〜するとすぐに（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We'll notify you as soon as the item is back in stock.",ja:"商品が再入荷次第、すぐにお知らせします。"}]},
{word:"once",meaning:"いったん〜すると（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Once the form is submitted, it cannot be changed.",ja:"いったんフォームを提出すると、変更できない。"}]},
{word:"whether",meaning:"〜かどうか（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Please confirm whether you can attend the meeting.",ja:"会議に出席できるかどうかご確認ください。"}]},
{word:"whenever",meaning:"〜するときはいつでも（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Contact support whenever you have a problem.",ja:"問題があればいつでもサポートに連絡してください。"}]},
{word:"whereas",meaning:"〜であるのに対して（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Sales rose in the city, whereas they fell in rural areas.",ja:"都市部では売上が伸びたのに対し、地方では落ち込んだ。"}]},
{word:"even if",meaning:"たとえ〜でも（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We will proceed even if some members are absent.",ja:"たとえ一部のメンバーが欠席しても、私たちは進める。"}]},
{word:"as long as",meaning:"〜する限り（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"You may use the room as long as you reserve it first.",ja:"先に予約する限り、その部屋を使ってよい。"}]},
{word:"now that",meaning:"今は〜なので（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Now that the system is fixed, we can resume work.",ja:"システムが直ったので、作業を再開できる。"}]},
{word:"so that",meaning:"〜できるように（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We sent the file early so that you could review it.",ja:"あなたが確認できるように、私たちは早めにファイルを送った。"}]},
{word:"provided that",meaning:"〜という条件で（接続詞）",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"The discount applies provided that you order in bulk.",ja:"大量に注文するという条件で、その割引が適用される。"}]},
{word:"given",meaning:"〜を考慮すると（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Given the tight budget, the result is impressive.",ja:"厳しい予算を考えれば、その結果は見事だ。"}]},
{word:"in the event of",meaning:"〜の場合（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In the event of a power outage, use the emergency exit.",ja:"停電の場合は非常口を使ってください。"}]},
{word:"in addition to",meaning:"〜に加えて（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In addition to the salary, the job offers benefits.",ja:"給与に加えて、その仕事は福利厚生も提供する。"}]},
{word:"except for",meaning:"〜を除いて（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The office is open every day except for Sunday.",ja:"そのオフィスは日曜を除いて毎日開いている。"}]},
{word:"instead of",meaning:"〜の代わりに（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"We held the meeting online instead of in person.",ja:"私たちは対面の代わりにオンラインで会議を行った。"}]},
{word:"contrary to",meaning:"〜に反して（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Contrary to expectations, demand remained strong.",ja:"予想に反して、需要は堅調なままだった。"}]},
{word:"in contrast to",meaning:"〜とは対照的に（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In contrast to last year, profits rose sharply.",ja:"昨年とは対照的に、利益は急増した。"}]},
{word:"in connection with",meaning:"〜に関連して（前置詞）",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"She called in connection with the job posting.",ja:"彼女はその求人に関連して電話をかけてきた。"}]},
{word:"therefore",meaning:"したがって（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The supplier was late; therefore, we found a new one.",ja:"供給業者が遅れた。したがって新しい業者を見つけた。"}]},
{word:"however",meaning:"しかしながら（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The plan is bold; however, it carries some risk.",ja:"その計画は大胆だ。しかしながら多少のリスクを伴う。"}]},
{word:"moreover",meaning:"その上（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The device is cheap; moreover, it is easy to use.",ja:"その機器は安い。その上、使いやすい。"}]},
{word:"furthermore",meaning:"さらに（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"Sales grew; furthermore, costs were reduced.",ja:"売上が伸びた。さらにコストも削減された。"}]},
{word:"in addition",meaning:"加えて（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The hotel has a gym; in addition, parking is free.",ja:"そのホテルにはジムがある。加えて駐車も無料だ。"}]},
{word:"as a result",meaning:"結果として（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"Demand surged; as a result, prices increased.",ja:"需要が急増した。結果として価格が上がった。"}]},
{word:"meanwhile",meaning:"その間（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The team prepared the report; meanwhile, sales rose.",ja:"チームが報告書を準備していた。その間に売上が伸びた。"}]},
{word:"in fact",meaning:"実際（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The plan seemed risky; in fact, it was very profitable.",ja:"その計画は危険に見えた。実際はとても利益が出た。"}]},
{word:"otherwise",meaning:"さもなければ（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"Submit the form today; otherwise, you may miss the deadline.",ja:"今日フォームを提出しなさい。さもないと締め切りに間に合わない。"}]},
{word:"instead",meaning:"その代わり（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The store was closed, so we ordered online instead.",ja:"店が閉まっていたので、代わりにオンラインで注文した。"}]},
{word:"consequently",meaning:"結果として（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The supplier failed; consequently, the launch was delayed.",ja:"供給業者が失敗した。結果として発売が遅れた。"}]},
{word:"conversely",meaning:"逆に（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"City sales rose; conversely, rural sales fell.",ja:"都市の売上は伸びた。逆に地方の売上は落ちた。"}]},
{word:"namely",meaning:"すなわち、具体的には（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"One factor stood out, namely the rising cost of materials.",ja:"一つの要因が際立っていた。すなわち材料費の上昇だ。"}]},
{word:"nevertheless",meaning:"それにもかかわらず（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"The market was weak; nevertheless, the firm grew.",ja:"市場は弱かった。それにもかかわらず会社は成長した。"}]},
{word:"thereby",meaning:"それによって（接続副詞）",pos:"接副",level:"前置詞・接続詞",ex:[
 {en:"They automated the process, thereby reducing errors.",ja:"彼らは工程を自動化し、それによってミスを減らした。"}]}
];
