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
{word:"punish",meaning:"罰する",pos:"動",level:"Lv.400",ex:[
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
{word:"postpone",meaning:"〜を延期する",pos:"動",level:"Lv.400",ex:[
 {en:"The board decided to postpone the product launch until the safety tests were complete.",ja:"役員会は、安全試験が完了するまで製品の発売を延期することにした。"},
 {en:"Due to the typhoon, the company postponed the annual conference by one week.",ja:"台風のため、会社は年次会議を1週間延期した。"}]},
{word:"hold off on",meaning:"〜を延期する/保留にする",pos:"熟",level:"Lv.400",ex:[
 {en:"Let's hold off on the decision until we receive the final figures.",ja:"最終的な数字を受け取るまで、その決定は保留にしよう。"},
 {en:"The client asked us to hold off on production for a week.",ja:"顧客は私たちに、生産を一週間保留にするよう求めた。"}]},
{word:"bring up",meaning:"〜を育てる",pos:"熟",level:"Lv.400",ex:[
 {en:"She brought up an important point during the budget discussion.",ja:"彼女は予算の議論中に重要な点を話題に出した。"},
 {en:"He was brought up in a small town near the coast.",ja:"彼は海岸近くの小さな町で育てられた。"}]},
{word:"deal with",meaning:"〜を処理する",pos:"熟",level:"Lv.400",ex:[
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
{word:"attempt",meaning:"試みる",pos:"動",level:"Lv.500",ex:[
 {en:"The engineers attempted to repair the system before the deadline.",ja:"技術者たちは締め切り前にシステムを修理しようと試みた。"},
 {en:"This is her second attempt to pass the certification exam.",ja:"これは彼女が資格試験に合格しようとする二度目の試みだ。"}]},
{word:"indeed",meaning:"本当に",pos:"副",level:"Lv.500",ex:[
 {en:"The results were indeed better than anyone had expected.",ja:"その結果は、確かに誰もが予想したより良かった。"},
 {en:"Thank you very much indeed for your prompt response.",ja:"迅速なご対応に本当に感謝いたします。"}]},
{word:"obtain",meaning:"獲得する",pos:"動",level:"Lv.500",ex:[
 {en:"You must obtain written approval before purchasing the equipment.",ja:"その機器を購入する前に、書面による承認を得なければならない。"},
 {en:"The firm obtained the rights to distribute the product in Asia.",ja:"その会社はアジアで製品を流通させる権利を獲得した。"}]},
{word:"obtainable",meaning:"入手できる",pos:"形",level:"Lv.500",ex:[
 {en:"Detailed specifications are easily obtainable from our website.",ja:"詳細な仕様は当社のウェブサイトから簡単に入手できる。"},
 {en:"The discount is obtainable only for members who registered before May.",ja:"その割引は5月より前に登録した会員のみ入手できる。"}]},
{word:"conduct",meaning:"行為",pos:"名・動",level:"Lv.500",ex:[
 {en:"The company will conduct a survey to measure customer satisfaction.",ja:"その会社は顧客満足度を測る調査を行う予定だ。"},
 {en:"Employees are expected to follow the code of conduct at all times.",ja:"従業員は常に行動規範に従うことが求められる。"}]},
{word:"commendable",meaning:"賞賛に値する",pos:"形",level:"Lv.500",ex:[
 {en:"The volunteers showed a commendable level of dedication.",ja:"そのボランティアたちは賞賛に値する献身ぶりを見せた。"},
 {en:"Her effort to reduce waste was truly commendable.",ja:"廃棄物を減らそうとする彼女の努力は実に賞賛に値した。"}]},
{word:"relative",meaning:"相対的な",pos:"形・名",level:"Lv.500",ex:[
 {en:"The relative cost of shipping has decreased over the past year.",ja:"輸送の相対的なコストは過去一年で下がった。"},
 {en:"The two products differ greatly in their relative quality.",ja:"その二つの製品は相対的な品質で大きく異なる。"}]},
{word:"apart from",meaning:"〜から離れて、〜を除いて",pos:"熟",level:"Lv.500",ex:[
 {en:"Apart from a few typos, the document is ready to be sent.",ja:"いくつかの誤字を除けば、その書類は送付できる状態だ。"},
 {en:"Apart from the CEO, no one knew about the merger.",ja:"CEOを除いて、誰も合併について知らなかった。"}]},
{word:"eventually",meaning:"結局は",pos:"副",level:"Lv.500",ex:[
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
{word:"adverse",meaning:"反対の",pos:"形",level:"Lv.500",ex:[
 {en:"The new regulation had an adverse effect on small businesses.",ja:"新しい規制は中小企業に不利な影響を及ぼした。"},
 {en:"Investors were worried about the adverse market conditions.",ja:"投資家は不利な市場状況を懸念した。"}]},
{word:"as opposed to",meaning:"〜とは対照的に",pos:"熟",level:"Lv.500",ex:[
 {en:"We chose to lease the equipment, as opposed to buying it.",ja:"私たちはその機器を購入するのとは対照的に、リースを選んだ。"},
 {en:"This model uses electricity, as opposed to the older gas version.",ja:"この型は、旧来のガス式とは対照的に電気を使う。"}]},
{word:"consist of",meaning:"〜から成る",pos:"熟",level:"Lv.500",ex:[
 {en:"The committee consists of five members from different departments.",ja:"その委員会は異なる部署の5名のメンバーから成る。"},
 {en:"The package consists of a manual, a charger, and a warranty card.",ja:"そのパッケージは説明書、充電器、保証書から成る。"}]},
{word:"comprise",meaning:"〜から成る",pos:"動",level:"Lv.500",ex:[
 {en:"The committee comprises ten members from different departments.",ja:"委員会は異なる部署の10名のメンバーから成る。"},
 {en:"The report comprises three main sections and an appendix.",ja:"その報告書は3つの主要セクションと付録から成る。"}]},
{word:"belief",meaning:"信念",pos:"名",level:"Lv.500",ex:[
 {en:"There is a strong belief that remote work improves productivity.",ja:"在宅勤務が生産性を高めるという強い信念がある。"},
 {en:"Contrary to popular belief, the product is not difficult to install.",ja:"一般的な思い込みに反して、その製品の設置は難しくない。"}]},
{word:"suspect",meaning:"〜を怪しむ",pos:"動",level:"Lv.500",ex:[
 {en:"Managers suspected that the figures had been reported incorrectly.",ja:"管理職は数字が誤って報告されたのではないかと怪しんだ。"},
 {en:"We suspect the delay was caused by a shipping error.",ja:"その遅れは出荷ミスによるものだと私たちは疑っている。"}]},
{word:"suspicious",meaning:"疑い深い",pos:"形",level:"Lv.500",ex:[
 {en:"The accountant became suspicious of the unusual transactions.",ja:"その会計士は異常な取引を怪しいと感じ始めた。"},
 {en:"Please report any suspicious activity to the security desk.",ja:"不審な行動を見かけたら警備受付に報告してください。"}]},
{word:"predict",meaning:"〜を予言する",pos:"動",level:"Lv.500",ex:[
 {en:"Analysts predict that demand will rise sharply next quarter.",ja:"アナリストは来四半期に需要が急増すると予測している。"},
 {en:"It is hard to predict how customers will react to the change.",ja:"顧客がその変更にどう反応するか予測するのは難しい。"}]},
{word:"prediction",meaning:"予報",pos:"名",level:"Lv.500",ex:[
 {en:"The weather prediction forced the organizers to move the event indoors.",ja:"天気予報により、主催者はイベントを屋内に移さざるを得なかった。"},
 {en:"Her sales prediction turned out to be remarkably accurate.",ja:"彼女の売上予測は驚くほど正確だと判明した。"}]},
{word:"assert",meaning:"〜を主張する",pos:"動",level:"Lv.500",ex:[
 {en:"The spokesperson asserted that the company had done nothing wrong.",ja:"広報担当者は、会社は何も悪いことをしていないと主張した。"},
 {en:"She asserted her right to review the contract before signing.",ja:"彼女は署名前に契約を確認する権利を主張した。"}]},
{word:"insist on ~ing",meaning:"〜することを主張する",pos:"熟",level:"Lv.500",ex:[
 {en:"The client insisted on reviewing the contract before signing.",ja:"顧客は署名する前に契約を見直すことを主張した。"},
 {en:"She insisted on paying for the entire team's lunch.",ja:"彼女はチーム全員の昼食代を払うと主張した。"}]},
{word:"declare",meaning:"〜を宣言する",pos:"動",level:"Lv.500",ex:[
 {en:"The chairman declared the meeting officially open.",ja:"議長は会議の正式な開会を宣言した。"},
 {en:"Travelers must declare any goods that exceed the duty-free limit.",ja:"旅行者は免税の上限を超える品物を申告しなければならない。"}]},
{word:"declaration",meaning:"宣言",pos:"名",level:"Lv.500",ex:[
 {en:"The company issued a public declaration of its environmental goals.",ja:"会社は環境目標に関する公式な宣言を発表した。"},
 {en:"All travelers must complete a customs declaration on arrival.",ja:"すべての渡航者は到着時に税関申告（宣言）を記入しなければならない。"}]},
{word:"absence",meaning:"欠席",pos:"名",level:"Lv.500",ex:[
 {en:"In the absence of the manager, the assistant ran the meeting.",ja:"部長が不在の間、助手が会議を進行した。"},
 {en:"Her frequent absences began to affect the team's schedule.",ja:"彼女の頻繁な欠席はチームの予定に影響し始めた。"}]},
{word:"habit",meaning:"癖",pos:"名",level:"Lv.500",ex:[
 {en:"Checking email first thing in the morning is a common habit.",ja:"朝一番にメールを確認するのはよくある習慣だ。"},
 {en:"He has a habit of arriving ten minutes early to every meeting.",ja:"彼はどの会議にも10分早く着く癖がある。"}]},
{word:"habitually",meaning:"習慣的に",pos:"副",level:"Lv.500",ex:[
 {en:"He habitually arrives at the office an hour before everyone else.",ja:"彼は習慣的に、他の誰よりも1時間早く出社する。"},
 {en:"The manager habitually checks the sales figures every morning.",ja:"その部長は習慣的に毎朝売上の数字を確認する。"}]},
{word:"passage",meaning:"一節",pos:"名",level:"Lv.500",ex:[
 {en:"Read the following passage and answer the questions below.",ja:"次の一節を読み、下の問いに答えなさい。"},
 {en:"The passage between the two buildings is closed for repairs.",ja:"二つの建物の間の通路は修理のため閉鎖されている。"}]},
{word:"disappoint",meaning:"〜を失望させる",pos:"動",level:"Lv.500",ex:[
 {en:"The slow service disappointed many of the regular customers.",ja:"遅いサービスは多くの常連客を失望させた。"},
 {en:"We were disappointed to learn that the event had been canceled.",ja:"イベントが中止になったと知り、私たちは失望した。"}]},
{word:"defeat",meaning:"打ち負かす",pos:"動",level:"Lv.500",ex:[
 {en:"The startup defeated several larger rivals to win the contract.",ja:"そのスタートアップは複数の大手競合を打ち負かして契約を勝ち取った。"},
 {en:"A lack of funding eventually defeated the ambitious project.",ja:"資金不足が結局その野心的な計画を頓挫させた。"}]},
{word:"severe",meaning:"厳しい",pos:"形",level:"Lv.500",ex:[
 {en:"Severe weather caused delays at the airport all afternoon.",ja:"悪天候が午後中ずっと空港で遅延を引き起こした。"},
 {en:"The factory faces severe penalties for ignoring the regulations.",ja:"その工場は規則を無視したことで厳しい罰則に直面している。"}]},
{word:"strict",meaning:"厳しい",pos:"形",level:"Lv.500",ex:[
 {en:"The factory follows strict safety guidelines.",ja:"その工場は厳しい安全基準に従っている。"},
 {en:"Our company has a strict policy against sharing confidential data.",ja:"当社は機密データの共有に対して厳しい方針を持っている。"}]},
{word:"put up with",meaning:"〜を我慢する",pos:"熟",level:"Lv.500",ex:[
 {en:"Commuters have had to put up with delays for several weeks.",ja:"通勤者は数週間にわたり遅延を我慢しなければならなかった。"},
 {en:"I can't put up with the constant noise from the construction site.",ja:"建設現場からの絶え間ない騒音には我慢できない。"}]},
{word:"carry out",meaning:"〜を実行する",pos:"熟",level:"Lv.500",ex:[
 {en:"The team carried out a thorough inspection of the equipment.",ja:"チームはその機器の徹底的な点検を実行した。"},
 {en:"The instructions must be carried out exactly as written.",ja:"指示は書かれている通り正確に実行されなければならない。"}]},
{word:"go far",meaning:"成功する",pos:"熟",level:"Lv.500",ex:[
 {en:"With her talent and dedication, she is sure to go far in this industry.",ja:"才能と献身があるので、彼女はこの業界できっと成功するだろう。"},
 {en:"Hard work and honesty will help you go far in your career.",ja:"勤勉さと誠実さは、キャリアで成功する助けになる。"}]},
{word:"go through",meaning:"〜を経験する",pos:"熟",level:"Lv.500",ex:[
 {en:"Please go through the report and mark any errors you find.",ja:"報告書に目を通し、見つけた誤りに印をつけてください。"},
 {en:"The company went through a difficult period during the recession.",ja:"その会社は不況の間、厳しい時期を経験した。"}]},
{word:"go through with",meaning:"〜をやり遂げる",pos:"熟",level:"Lv.500",ex:[
 {en:"Despite the risks, the firm decided to go through with the merger.",ja:"リスクにもかかわらず、その会社は合併をやり遂げることにした。"},
 {en:"He wasn't sure at first, but he went through with the presentation.",ja:"彼は最初は迷ったが、プレゼンをやり遂げた。"}]},
{word:"obey",meaning:"〜に従う",pos:"動",level:"Lv.500",ex:[
 {en:"All employees must obey the company's safety regulations.",ja:"全従業員は会社の安全規則に従わなければならない。"},
 {en:"Drivers are required to obey the posted speed limits.",ja:"運転手は掲示された制限速度に従う必要がある。"}]},
{word:"comply with",meaning:"〜に従う",pos:"熟",level:"Lv.500",ex:[
 {en:"All vendors must comply with the new safety standards.",ja:"すべての業者は新しい安全基準に従わなければならない。"},
 {en:"Failure to comply with the rules may result in a fine.",ja:"規則に従わない場合、罰金が科されることがある。"}]},
{word:"in compliance with",meaning:"〜に従って",pos:"熟",level:"Lv.500",ex:[
 {en:"The building was constructed in compliance with local fire codes.",ja:"その建物は地域の防火基準に従って建設された。"},
 {en:"All products are labeled in compliance with the new regulations.",ja:"すべての製品は新しい規制に従って表示されている。"}]},
{word:"subject to",meaning:"〜に従う",pos:"熟",level:"Lv.500",ex:[
 {en:"All applications are subject to approval by the manager.",ja:"すべての申請は部長の承認の対象となる（承認に従う）。"},
 {en:"The offer is subject to the terms stated in the contract.",ja:"その申し出は契約に記載された条件に従う。"}]},
{word:"be subject to",meaning:"〜の影響を受ける",pos:"熟",level:"Lv.500",ex:[
 {en:"All prices are subject to change without prior notice.",ja:"すべての価格は予告なく変更される場合があります。"},
 {en:"Imported goods may be subject to additional taxes.",ja:"輸入品は追加の税金の対象となることがある。"}]},
{word:"subject to change",meaning:"変更される可能性がある",pos:"熟",level:"Lv.500",ex:[
 {en:"The schedule is subject to change without prior notice.",ja:"予定は予告なく変更される可能性がある。"},
 {en:"All prices listed are subject to change depending on availability.",ja:"記載されたすべての価格は在庫状況により変更される可能性がある。"}]},
{word:"in accordance with",meaning:"〜に従って",pos:"熟",level:"Lv.500",ex:[
 {en:"The refund was processed in accordance with company policy.",ja:"返金は会社の方針に従って処理された。"},
 {en:"Please install the device in accordance with the manual.",ja:"説明書に従って機器を設置してください。"}]},
{word:"in keeping with",meaning:"〜に従って",pos:"熟",level:"Lv.500",ex:[
 {en:"The new office design is in keeping with the company's modern image.",ja:"新しいオフィスのデザインは会社の現代的なイメージに従っている。"},
 {en:"In keeping with tradition, the firm held its annual awards ceremony.",ja:"伝統に従って、その会社は年次表彰式を開催した。"}]},
{word:"as dictated by",meaning:"〜に従って",pos:"熟",level:"Lv.500",ex:[
 {en:"Refunds will be processed as dictated by company policy.",ja:"返金は会社の方針が定めるとおりに処理される。"},
 {en:"The team adjusted the plan as dictated by the client's budget.",ja:"チームは顧客の予算が定めるとおりに計画を調整した。"}]},
{word:"carry weight",meaning:"影響力がある",pos:"熟",level:"Lv.500",ex:[
 {en:"Her opinion carries a lot of weight in the boardroom.",ja:"彼女の意見は役員会で大きな影響力がある。"},
 {en:"Recommendations from senior staff carry weight during reviews.",ja:"上級スタッフからの推薦は評価の際に影響力がある。"}]},
{word:"run into",meaning:"〜に遭遇する",pos:"熟",level:"Lv.500",ex:[
 {en:"We ran into several problems while updating the software.",ja:"ソフトの更新中にいくつかの問題に遭遇した。"},
 {en:"I ran into a former colleague at the trade show.",ja:"展示会で以前の同僚に偶然出会った。"}]},
{word:"follow up on",meaning:"〜に沿って進める",pos:"熟",level:"Lv.500",ex:[
 {en:"I'll follow up on your request by tomorrow.",ja:"あなたのご依頼には明日までに追って対応します。"}]},
{word:"sort out",meaning:"〜を整理する",pos:"熟",level:"Lv.500",ex:[
 {en:"Let's sort out the schedule before the project begins.",ja:"計画が始まる前に予定を整理しておこう。"},
 {en:"The IT team quickly sorted out the login issue.",ja:"ITチームはログインの問題を素早く解決した。"}]},
{word:"check in with",meaning:"〜に連絡を取る",pos:"熟",level:"Lv.500",ex:[
 {en:"Please check in with the receptionist when you arrive.",ja:"到着したら受付に連絡を取って（確認して）ください。"},
 {en:"The manager checks in with the team every Monday morning.",ja:"部長は毎週月曜の朝にチームに連絡を取って状況を確認する。"}]},
{word:"reach out to",meaning:"〜に連絡を取る",pos:"熟",level:"Lv.500",ex:[
 {en:"Feel free to reach out to me if you have any questions.",ja:"ご質問があれば、お気軽に私にご連絡ください。"},
 {en:"The recruiter reached out to several promising candidates.",ja:"採用担当者は有望な候補者数名に連絡を取った。"}]},
{word:"a short notice",meaning:"急に",pos:"熟",level:"Lv.500",ex:[
 {en:"The supplier managed to deliver the goods at a short notice.",ja:"その供給業者は急な連絡でも商品を届けることができた。"},
 {en:"We had to arrange the meeting at a short notice.",ja:"私たちは急にその会議を手配しなければならなかった。"}]},
{word:"on short notice",meaning:"急に",pos:"熟",level:"Lv.500",ex:[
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
{word:"in due time",meaning:"そのうちに",pos:"熟",level:"Lv.500",ex:[
 {en:"You will receive the results in due time.",ja:"結果はしかるべき時にお届けします。"},
 {en:"The matter will be resolved in due time.",ja:"その件はそのうちに解決されるだろう。"}]},
{word:"in due course",meaning:"そのうちに",pos:"熟",level:"Lv.500",ex:[
 {en:"You will receive a confirmation email in due course.",ja:"そのうちに確認メールが届きます。"},
 {en:"The results of the survey will be announced in due course.",ja:"調査の結果はそのうちに発表される。"}]},
{word:"address",meaning:"〜に対処する",pos:"動",level:"Lv.500",ex:[
 {en:"The report addresses the main concerns raised by investors.",ja:"その報告書は投資家が挙げた主な懸念に対処している。"},
 {en:"We need to address the staffing shortage immediately.",ja:"私たちは人手不足にすぐ対処する必要がある。"}]},
{word:"at a glance",meaning:"一目で",pos:"熟",level:"Lv.500",ex:[
 {en:"The dashboard shows all key figures at a glance.",ja:"そのダッシュボードは主要な数字を一目で表示する。"},
 {en:"At a glance, the two reports look almost identical.",ja:"一目見たところ、その二つの報告書はほぼ同じに見える。"}]},
{word:"a good deal of",meaning:"たくさんの〜",pos:"熟",level:"Lv.500",ex:[
 {en:"The renovation required a good deal of planning.",ja:"その改修にはかなりの計画が必要だった。"},
 {en:"She spent a good deal of time reviewing the contract.",ja:"彼女は契約の確認にかなりの時間を費やした。"}]},
{word:"a handful of",meaning:"一握りの〜",pos:"熟",level:"Lv.500",ex:[
 {en:"Only a handful of employees attended the optional seminar.",ja:"任意のセミナーに出席したのはほんの一握りの従業員だった。"},
 {en:"A handful of clients account for most of our revenue.",ja:"少数の顧客が当社の収益の大半を占めている。"}]},
{word:"in order to [do]",meaning:"〜するために",pos:"熟",level:"Lv.500",ex:[
 {en:"She stayed late in order to finish the quarterly report.",ja:"彼女は四半期報告書を仕上げるために遅くまで残った。"},
 {en:"We hired more staff in order to meet the growing demand.",ja:"私たちは増える需要に応えるために、より多くのスタッフを雇った。"}]},
{word:"factor in",meaning:"〜を考慮に入れる",pos:"熟",level:"Lv.500",ex:[
 {en:"When setting the price, we must factor in shipping costs.",ja:"価格を設定する際、輸送費を考慮に入れなければならない。"},
 {en:"The budget did not factor in unexpected repairs.",ja:"その予算は予期せぬ修理を考慮に入れていなかった。"}]},
{word:"allow for",meaning:"〜を考慮に入れる",pos:"熟",level:"Lv.500",ex:[
 {en:"The schedule allows for possible shipping delays.",ja:"その予定は起こりうる配送の遅れを考慮に入れている。"},
 {en:"Be sure to allow for extra time during rush hour.",ja:"ラッシュアワーには余分な時間を必ず見込んでおきなさい。"}]},
{word:"in light of",meaning:"〜を考慮して",pos:"熟",level:"Lv.500",ex:[
 {en:"In light of the recent feedback, we revised the proposal.",ja:"最近のフィードバックを考慮して、私たちは提案を修正した。"},
 {en:"The policy was changed in light of new safety data.",ja:"その方針は新しい安全データを考慮して変更された。"}]},
{word:"in light of recent events",meaning:"最近の出来事を踏まえて",pos:"熟",level:"Lv.500",ex:[
 {en:"In light of recent events, the conference will be held online.",ja:"最近の出来事を踏まえて、会議はオンラインで開催される。"},
 {en:"In light of recent events, management tightened the security policy.",ja:"最近の出来事を踏まえて、経営陣はセキュリティ方針を強化した。"}]},
{word:"regardless of",meaning:"〜にかかわらず",pos:"熟",level:"Lv.500",ex:[
 {en:"The store offers free delivery regardless of order size.",ja:"その店は注文の大きさにかかわらず送料無料を提供している。"},
 {en:"Regardless of the weather, the event will go ahead.",ja:"天候にかかわらず、そのイベントは実施される。"}]},
{word:"set out",meaning:"〜に出発する",pos:"熟",level:"Lv.500",ex:[
 {en:"The committee set out to improve workplace safety.",ja:"その委員会は職場の安全を改善することに着手した。"},
 {en:"They set out early to avoid the morning traffic.",ja:"朝の渋滞を避けるため、彼らは早く出発した。"}]},
{word:"at the expense of",meaning:"〜を犠牲にして",pos:"熟",level:"Lv.500",ex:[
 {en:"The company cut prices at the expense of its profit margin.",ja:"その会社は利益率を犠牲にして価格を下げた。"},
 {en:"He finished the project quickly, but at the expense of quality.",ja:"彼は計画を早く終えたが、品質を犠牲にした。"}]},
/* ===== Lv.600 ===== */
{word:"confident",meaning:"確信して",pos:"形",level:"Lv.600",ex:[
 {en:"The director is confident that sales will recover next quarter.",ja:"取締役は来四半期に売上が回復すると確信している。"},
 {en:"She gave a confident presentation to the potential investors.",ja:"彼女は出資候補者たちに自信を持ってプレゼンを行った。"}]},
{word:"harm",meaning:"〜を害する",pos:"動",level:"Lv.600",ex:[
 {en:"Negative reviews can seriously harm a company's reputation.",ja:"否定的なレビューは会社の評判を大きく害することがある。"},
 {en:"The chemicals were stored carefully so as not to harm workers.",ja:"その薬品は作業員を害さないよう慎重に保管された。"}]},
{word:"pale",meaning:"青ざめた",pos:"形",level:"Lv.600",ex:[
 {en:"The walls were painted a pale shade of blue.",ja:"壁は淡い青色に塗られていた。"},
 {en:"He turned pale when he saw the revised figures.",ja:"修正された数字を見て、彼は青ざめた。"}]},
{word:"fortune",meaning:"運",pos:"名",level:"Lv.600",ex:[
 {en:"The founder made a fortune by investing early in technology.",ja:"創業者は技術に早くから投資して財産を築いた。"},
 {en:"By good fortune, the shipment arrived just in time.",ja:"幸運にも、その荷物はちょうど間に合って届いた。"}]},
{word:"admission",meaning:"入場",pos:"名",level:"Lv.600",ex:[
 {en:"Admission to the trade fair is free for registered guests.",ja:"その見本市への入場は、登録した招待客は無料だ。"},
 {en:"Admission to the program requires two years of experience.",ja:"そのプログラムへの入会には2年の経験が必要だ。"}]},
{word:"cattle",meaning:"牛",pos:"名",level:"Lv.600",ex:[
 {en:"The ranch raises cattle for both meat and dairy.",ja:"その牧場は食肉と乳製品の両方のために牛を飼育している。"},
 {en:"Rising feed prices have affected cattle farmers nationwide.",ja:"飼料価格の上昇は全国の畜牛農家に影響を与えた。"}]},
{word:"quit",meaning:"〜をやめる",pos:"動",level:"Lv.600",ex:[
 {en:"He quit his job to start his own consulting firm.",ja:"彼は自分のコンサル会社を始めるために仕事をやめた。"},
 {en:"Several employees quit after the merger was announced.",ja:"合併が発表された後、数名の従業員が退職した。"}]},
{word:"generous",meaning:"気前がいい",pos:"形",level:"Lv.600",ex:[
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
{word:"bark",meaning:"吠える",pos:"動・名",level:"Lv.600",ex:[
 {en:"The dog barked loudly whenever a delivery truck arrived.",ja:"配達トラックが来るたびにその犬は大きく吠えた。"},
 {en:"The tea is made from the bark of a tropical tree.",ja:"そのお茶は熱帯の木の樹皮から作られる。"}]},
{word:"ancestor",meaning:"先祖",pos:"名",level:"Lv.600",ex:[
 {en:"His ancestors founded the trading company over a century ago.",ja:"彼の先祖は一世紀以上前にその商社を設立した。"},
 {en:"The exhibit traces the ancestors of the modern computer.",ja:"その展示は現代のコンピュータの源流をたどっている。"}]},
{word:"rub",meaning:"〜から奪い取る",pos:"動",level:"Lv.600",ex:[
 {en:"She rubbed the lens gently with a soft cloth.",ja:"彼女は柔らかい布でレンズをそっとこすった。"},
 {en:"Rub the polish into the surface until it shines.",ja:"表面が光るまで磨き剤をこすり込みなさい。"}]},
{word:"quarrel",meaning:"喧嘩",pos:"名",level:"Lv.600",ex:[
 {en:"A minor quarrel between two departments delayed the project.",ja:"二つの部署間の小さな口論が計画を遅らせた。"},
 {en:"They settled their quarrel and resumed working together.",ja:"彼らは口論を収め、再び協力して働き始めた。"}]},
{word:"concern",meaning:"〜に関係する",pos:"動・名",level:"Lv.600",ex:[
 {en:"This memo concerns the new parking regulations.",ja:"この連絡は新しい駐車規則に関するものだ。"},
 {en:"Safety remains the main concern of the management team.",ja:"安全は経営陣の主な懸念であり続けている。"}]},
{word:"matter",meaning:"物質",pos:"名",level:"Lv.600",ex:[
 {en:"The lab analyzed the unknown matter found in the sample.",ja:"研究所は試料から見つかった未知の物質を分析した。"},
 {en:"This is a matter that requires immediate attention.",ja:"これはすぐに対応が必要な事柄だ。"}]},
{word:"account",meaning:"説明",pos:"名",level:"Lv.600",ex:[
 {en:"She gave a detailed account of what happened at the meeting.",ja:"彼女は会議で起きたことを詳しく説明した。"},
 {en:"Please log in to your account to view the invoice.",ja:"請求書を見るにはアカウントにログインしてください。"}]},
{word:"take into account",meaning:"〜を考慮に入れる",pos:"熟",level:"Lv.600",ex:[
 {en:"The plan takes into account the needs of part-time staff.",ja:"その計画はパートタイム職員の要望を考慮に入れている。"},
 {en:"We must take shipping costs into account when setting prices.",ja:"価格設定の際には輸送費を考慮に入れなければならない。"}]},
{word:"account for",meaning:"〜を占める",pos:"熟",level:"Lv.600",ex:[
 {en:"Online sales account for nearly half of total revenue.",ja:"オンライン販売が総収益のほぼ半分を占めている。"},
 {en:"Can you account for the difference in these two reports?",ja:"この二つの報告書の違いを説明できますか。"}]},
{word:"on account of",meaning:"〜のために",pos:"熟",level:"Lv.600",ex:[
 {en:"The flight was delayed on account of bad weather.",ja:"悪天候のためにその便は遅れた。"},
 {en:"The store closed early on account of the power outage.",ja:"停電のために店は早く閉まった。"}]},
{word:"describe",meaning:"描写する",pos:"動",level:"Lv.600",ex:[
 {en:"Please describe the problem in as much detail as possible.",ja:"できるだけ詳しくその問題を説明してください。"},
 {en:"The brochure describes each room and its facilities.",ja:"そのパンフレットは各部屋と設備を説明している。"}]},
{word:"certain",meaning:"ある〜",pos:"形",level:"Lv.600",ex:[
 {en:"Certain items are not eligible for the discount.",ja:"一部の商品は割引の対象外だ。"},
 {en:"We are not yet certain about the final launch date.",ja:"私たちは最終的な発売日についてまだ確信がない。"}]},
{word:"certainly",meaning:"確かに",pos:"副",level:"Lv.600",ex:[
 {en:"This is certainly the best proposal we have received.",ja:"これは確かに私たちが受け取った中で最良の提案だ。"},
 {en:"\"Could you send the file again?\" \"Certainly.\"",ja:"「ファイルを再送してもらえますか」「もちろんです」"}]},
{word:"apply",meaning:"〜を適応する",pos:"動",level:"Lv.600",ex:[
 {en:"The discount applies only to online purchases.",ja:"その割引はオンライン購入にのみ適用される。"},
 {en:"You can apply for the position through our website.",ja:"その職にはウェブサイトを通じて応募できる。"}]},
{word:"applicable",meaning:"適応できる",pos:"形",level:"Lv.600",ex:[
 {en:"Please pay any applicable taxes at the time of purchase.",ja:"購入時に該当する税金をお支払いください。"},
 {en:"The warranty is applicable only to the original buyer.",ja:"その保証は最初の購入者にのみ適用される。"}]},
{word:"application",meaning:"申し込み",pos:"名",level:"Lv.600",ex:[
 {en:"Your application has been received and is under review.",ja:"あなたの申し込みは受理され、審査中です。"},
 {en:"The software has many applications in the medical field.",ja:"そのソフトは医療分野で多くの応用がある。"}]},
{word:"firm",meaning:"堅い",pos:"名・形",level:"Lv.600",ex:[
 {en:"The law firm hired three new associates this spring.",ja:"その法律事務所は今春3名の新人を雇った。"},
 {en:"The manager took a firm stance during the negotiations.",ja:"部長は交渉中に断固とした態度を取った。"}]},
{word:"firmly",meaning:"堅固に",pos:"副",level:"Lv.600",ex:[
 {en:"Make sure the cap is firmly attached before shipping.",ja:"発送前に蓋がしっかり取り付けられているか確認しなさい。"},
 {en:"She firmly believes that customer service comes first.",ja:"彼女は顧客サービスが第一だと固く信じている。"}]},
{word:"particularly",meaning:"特に",pos:"副",level:"Lv.600",ex:[
 {en:"Sales were particularly strong in the Asian market.",ja:"売上はアジア市場で特に好調だった。"},
 {en:"The instructions are particularly important for new users.",ja:"その説明は新規ユーザーにとって特に重要だ。"}]},
{word:"stuff",meaning:"〜に詰め物をする",pos:"名・動",level:"Lv.600",ex:[
 {en:"Please move your stuff off the shared desk by Friday.",ja:"金曜までに共用机からあなたの荷物をどけてください。"},
 {en:"The envelope was stuffed with promotional flyers.",ja:"その封筒には宣伝チラシが詰め込まれていた。"}]},
{word:"determine",meaning:"〜を決断する",pos:"動",level:"Lv.600",ex:[
 {en:"The survey will help determine which features to add.",ja:"その調査はどの機能を追加するか判断する助けになる。"},
 {en:"Inspectors will determine whether the building is safe.",ja:"検査官がその建物が安全かどうかを判断する。"}]},
{word:"significant",meaning:"重要な",pos:"形",level:"Lv.600",ex:[
 {en:"There was a significant increase in online orders last year.",ja:"昨年、オンライン注文が著しく増加した。"},
 {en:"The merger will have a significant impact on the industry.",ja:"その合併は業界に大きな影響を与えるだろう。"}]},
{word:"gain",meaning:"〜を得る",pos:"動",level:"Lv.600",ex:[
 {en:"The company gained a strong foothold in the European market.",ja:"その会社は欧州市場で強い足場を得た。"},
 {en:"Employees can gain new skills through the training program.",ja:"従業員は研修制度を通じて新しい技能を得られる。"}]},
{word:"argue",meaning:"〜を論じる",pos:"動",level:"Lv.600",ex:[
 {en:"The report argues that remote work boosts efficiency.",ja:"その報告書は在宅勤務が効率を高めると主張している。"},
 {en:"Critics argue that the policy will raise costs.",ja:"批評家はその方針がコストを上げると論じている。"}]},
{word:"specific",meaning:"明確な",pos:"形",level:"Lv.600",ex:[
 {en:"Please give specific examples to support your claim.",ja:"主張を裏付ける具体的な例を挙げてください。"},
 {en:"The instructions apply only to specific models.",ja:"その説明は特定の機種にのみ当てはまる。"}]},
{word:"specify",meaning:"〜を明示する",pos:"動",level:"Lv.600",ex:[
 {en:"Please specify your preferred delivery date in the form.",ja:"フォームに希望の配達日を明記してください。"},
 {en:"The contract specifies the responsibilities of each party.",ja:"その契約は各当事者の責任を明示している。"}]},
{word:"associate",meaning:"〜を連想する",pos:"動・名",level:"Lv.600",ex:[
 {en:"Customers associate the brand with high quality.",ja:"顧客はそのブランドを高品質と結びつけて考える。"},
 {en:"She introduced me to her associates at the firm.",ja:"彼女は私を会社の同僚たちに紹介した。"}]},
{word:"aspect of",meaning:"〜の側面",pos:"熟",level:"Lv.600",ex:[
 {en:"Cost is just one aspect of the decision we have to make.",ja:"コストは、私たちが下すべき決定の一側面に過ぎない。"},
 {en:"The training covers every aspect of customer service.",ja:"その研修はカスタマーサービスのあらゆる側面を扱う。"}]},
{word:"take a/an ~ aspect",meaning:"〜な様相を呈する",pos:"熟",level:"Lv.600",ex:[
 {en:"Negotiations took a more serious aspect after the deadline passed.",ja:"締め切りが過ぎると、交渉はより深刻な様相を呈した。"},
 {en:"The project took a new aspect once the budget was approved.",ja:"予算が承認されると、プロジェクトは新たな様相を呈した。"}]},
{word:"treat",meaning:"扱う",pos:"動",level:"Lv.600",ex:[
 {en:"All complaints are treated as confidential.",ja:"すべての苦情は機密として扱われる。"},
 {en:"The clinic treats hundreds of patients each week.",ja:"その診療所は毎週何百人もの患者を治療する。"}]},
{word:"supposition",meaning:"仮定",pos:"名",level:"Lv.600",ex:[
 {en:"The plan was based on the supposition that sales would rise.",ja:"その計画は売上が伸びるという仮定に基づいていた。"},
 {en:"It is only a supposition, not a proven fact.",ja:"それは仮定にすぎず、証明された事実ではない。"}]},
{word:"assumption",meaning:"仮定",pos:"名",level:"Lv.600",ex:[
 {en:"The forecast is based on the assumption of steady growth.",ja:"その予測は着実な成長という仮定に基づいている。"},
 {en:"We should test that assumption before investing.",ja:"投資する前にその仮定を検証すべきだ。"}]},
{word:"on the assumption that",meaning:"〜という仮定で",pos:"熟",level:"Lv.600",ex:[
 {en:"We ordered extra stock on the assumption that demand would increase.",ja:"需要が増えるという仮定で、追加の在庫を発注した。"},
 {en:"He signed the deal on the assumption that prices were fixed.",ja:"彼は価格が固定されているという仮定でその契約に署名した。"}]},
{word:"assume",meaning:"〜と信じる",pos:"動",level:"Lv.600",ex:[
 {en:"Don't assume that the client has read the entire contract.",ja:"顧客が契約全文を読んだと思い込まないように。"},
 {en:"She will assume the role of department head next month.",ja:"彼女は来月、部長の役割を引き受ける。"}]},
{word:"distribution",meaning:"配布、配分、流通",pos:"名",level:"Lv.600",ex:[
 {en:"The company improved its distribution network last year.",ja:"その会社は昨年、流通網を改善した。"},
 {en:"Distribution of the new catalog will begin next week.",ja:"新しいカタログの配布は来週始まる。"}]},
{word:"distribute",meaning:"〜を配布する",pos:"動",level:"Lv.600",ex:[
 {en:"Handouts will be distributed at the start of the seminar.",ja:"配布資料はセミナー開始時に配られる。"},
 {en:"The firm distributes its products across three continents.",ja:"その会社は三大陸に製品を流通させている。"}]},
{word:"appropriate",meaning:"適切な",pos:"形",level:"Lv.600",ex:[
 {en:"Please choose appropriate attire for the client meeting.",ja:"顧客との会議にふさわしい服装を選んでください。"},
 {en:"It is appropriate to confirm the order in writing.",ja:"注文を書面で確認するのが適切だ。"}]},
{word:"proper",meaning:"適切な",pos:"形",level:"Lv.600",ex:[
 {en:"Follow the proper procedure when filing a complaint.",ja:"苦情を申し立てる際は正しい手順に従いなさい。"},
 {en:"Proper storage extends the shelf life of the product.",ja:"適切な保管は製品の保存期間を延ばす。"}]},
{word:"properly",meaning:"適切に",pos:"副",level:"Lv.600",ex:[
 {en:"Make sure the form is filled out properly before submitting.",ja:"提出前にフォームが正しく記入されているか確認しなさい。"},
 {en:"The machine will not work properly without maintenance.",ja:"その機械は整備しないと正しく動かない。"}]},
{word:"federal",meaning:"連邦政府の",pos:"形",level:"Lv.600",ex:[
 {en:"The project received federal funding for research.",ja:"その計画は研究のために連邦政府の資金を受けた。"},
 {en:"Companies must comply with federal labor regulations.",ja:"企業は連邦の労働規則を守らなければならない。"}]},
{word:"procedure",meaning:"手続き",pos:"名",level:"Lv.600",ex:[
 {en:"Employees must follow the safety procedure at all times.",ja:"従業員は常に安全手順に従わなければならない。"},
 {en:"The return procedure is explained on the receipt.",ja:"返品手続きはレシートに説明されている。"}]},
{word:"alternative",meaning:"二者択一の",pos:"形・名",level:"Lv.600",ex:[
 {en:"The company is exploring alternative energy sources.",ja:"その会社は代替エネルギー源を模索している。"},
 {en:"If the flight is full, we will offer an alternative.",ja:"その便が満席なら、代替案をご提案します。"}]},
{word:"decline",meaning:"傾く",pos:"動",level:"Lv.600",ex:[
 {en:"Sales declined sharply during the off-season.",ja:"売上は閑散期に急激に減少した。"},
 {en:"He politely declined the invitation to the conference.",ja:"彼は会議への招待を丁重に断った。"}]},
{word:"conflict",meaning:"矛盾する",pos:"動・名",level:"Lv.600",ex:[
 {en:"The two reports conflict on several key figures.",ja:"その二つの報告書はいくつかの重要な数字で矛盾している。"},
 {en:"A scheduling conflict forced us to reschedule the call.",ja:"予定の重複で、私たちは電話を組み直さざるを得なかった。"}]},
{word:"adopt",meaning:"〜を採用する",pos:"動",level:"Lv.600",ex:[
 {en:"The board adopted a new policy on remote work.",ja:"役員会は在宅勤務に関する新方針を採用した。"},
 {en:"Many firms have adopted this software for accounting.",ja:"多くの会社が会計用にこのソフトを採用している。"}]},
{word:"entire",meaning:"全体の",pos:"形",level:"Lv.600",ex:[
 {en:"The entire staff attended the year-end celebration.",ja:"全スタッフが年末の祝賀会に出席した。"},
 {en:"It took an entire week to install the new system.",ja:"新システムの導入には丸一週間かかった。"}]},
{word:"circumstance",meaning:"状況",pos:"名",level:"Lv.600",ex:[
 {en:"Under no circumstances should the door be left unlocked.",ja:"いかなる状況でもそのドアを施錠せず放置してはならない。"},
 {en:"The deadline may change depending on the circumstances.",ja:"締め切りは状況によって変わるかもしれない。"}]},
{word:"under no circumstances",meaning:"いかなる状況でも〜ない",pos:"熟",level:"Lv.600",ex:[
 {en:"Under no circumstances should you share your password.",ja:"いかなる状況でもパスワードを共有してはならない。"},
 {en:"Under no circumstances will refunds be given after thirty days.",ja:"いかなる状況でも30日を過ぎての返金は行われない。"}]},
{word:"consequent",meaning:"結果の",pos:"形",level:"Lv.600",ex:[
 {en:"The storm and the consequent power outage delayed shipping.",ja:"嵐とその結果生じた停電で出荷が遅れた。"},
 {en:"Rising costs and the consequent price increase upset customers.",ja:"コスト上昇とその結果の値上げが顧客を怒らせた。"}]},
{word:"consequently",meaning:"結果的に",pos:"副",level:"Lv.600",ex:[
 {en:"Demand rose sharply, and consequently prices increased.",ja:"需要が急増し、結果的に価格が上がった。"},
 {en:"The supplier was late; consequently, production stopped.",ja:"供給業者が遅れ、結果として生産が止まった。"}]},
{word:"consequence",meaning:"結果",pos:"名",level:"Lv.600",ex:[
 {en:"Ignoring the warning could have serious consequences.",ja:"その警告を無視すると深刻な結果を招きかねない。"},
 {en:"As a consequence of the strike, deliveries were delayed.",ja:"ストの結果として、配達が遅れた。"}]},
{word:"as a consequence of",meaning:"〜の結果として",pos:"熟",level:"Lv.600",ex:[
 {en:"As a consequence of the merger, several offices were closed.",ja:"合併の結果として、いくつかのオフィスが閉鎖された。"},
 {en:"Sales dropped as a consequence of the negative reviews.",ja:"悪い口コミの結果として、売上が落ちた。"}]},
{word:"weigh the consequences of",meaning:"〜の結果を慎重に考える",pos:"熟",level:"Lv.600",ex:[
 {en:"Managers must weigh the consequences of cutting the budget.",ja:"管理職は予算削減の結果を慎重に考えなければならない。"},
 {en:"Before resigning, she weighed the consequences of leaving.",ja:"辞める前に、彼女は去ることの結果を慎重に考えた。"}]},
{word:"subsequence",meaning:"結果",pos:"名",level:"Lv.600",ex:[
 {en:"The delay was a subsequence of the supplier's mistake.",ja:"その遅れは供給業者のミスの結果だった。"},
 {en:"Each subsequence of events was carefully recorded.",ja:"続いて起きた一連の出来事は、慎重に記録された。"}]},
{word:"apparently",meaning:"見たところ",pos:"副",level:"Lv.600",ex:[
 {en:"Apparently, the shipment was sent to the wrong address.",ja:"どうやら荷物は間違った住所に送られたようだ。"},
 {en:"The system is apparently down for maintenance.",ja:"システムはどうやら整備のため停止しているようだ。"}]},
{word:"commit",meaning:"〜を犯す、専念する",pos:"動",level:"Lv.600",ex:[
 {en:"The company is committed to reducing its carbon footprint.",ja:"その会社は炭素排出量の削減に専念している。"},
 {en:"He committed several hours each week to the project.",ja:"彼は毎週数時間をその計画に費やした。"}]},
{word:"threat",meaning:"脅迫",pos:"名",level:"Lv.600",ex:[
 {en:"Cyberattacks pose a growing threat to businesses.",ja:"サイバー攻撃は企業にとって増大する脅威だ。"},
 {en:"The new competitor is a real threat to our market share.",ja:"その新規競合は当社の市場シェアにとって本当の脅威だ。"}]},
{word:"pose a threat to",meaning:"〜に脅威を与える",pos:"熟",level:"Lv.600",ex:[
 {en:"Cheap imports pose a threat to local manufacturers.",ja:"安価な輸入品は地元の製造業者に脅威を与える。"},
 {en:"The data leak could pose a threat to customer privacy.",ja:"そのデータ漏洩は顧客のプライバシーに脅威を与えかねない。"}]},
{word:"acquire",meaning:"〜を得る",pos:"動",level:"Lv.600",ex:[
 {en:"The corporation acquired a smaller rival last month.",ja:"その企業は先月、小規模なライバルを買収した。"},
 {en:"Employees can acquire useful skills on the job.",ja:"従業員は仕事を通じて役立つ技能を身につけられる。"}]},
{word:"acquisition",meaning:"取得",pos:"名",level:"Lv.600",ex:[
 {en:"The acquisition will expand the firm's product line.",ja:"その買収は会社の製品ラインを拡大する。"},
 {en:"Data acquisition is the first step of the analysis.",ja:"データの取得が分析の最初の段階だ。"}]},
{word:"recall",meaning:"〜を思い出す",pos:"動",level:"Lv.600",ex:[
 {en:"I can't recall the exact date of the last meeting.",ja:"前回の会議の正確な日付を思い出せない。"},
 {en:"The manufacturer recalled the product due to a defect.",ja:"製造業者は欠陥のためその製品を回収した。"}]},
{word:"convince",meaning:"〜を確信させる",pos:"動",level:"Lv.600",ex:[
 {en:"The data convinced the board to approve the budget.",ja:"そのデータは役員会に予算承認を確信させた。"},
 {en:"She convinced her manager to extend the deadline.",ja:"彼女は部長を説得して締め切りを延ばしてもらった。"}]},
{word:"oppose",meaning:"〜に反対する",pos:"動",level:"Lv.600",ex:[
 {en:"Local residents opposed the construction of the factory.",ja:"地元住民はその工場の建設に反対した。"},
 {en:"Several board members opposed the proposed merger.",ja:"数名の役員が提案された合併に反対した。"}]},
{word:"definition",meaning:"定義",pos:"名",level:"Lv.600",ex:[
 {en:"The manual provides a clear definition of each term.",ja:"そのマニュアルは各用語の明確な定義を示している。"},
 {en:"By definition, a deadline is a fixed point in time.",ja:"定義上、締め切りとは定められた時点のことだ。"}]},
{word:"largely",meaning:"主に",pos:"副",level:"Lv.600",ex:[
 {en:"The success was largely due to careful planning.",ja:"その成功は主に入念な計画によるものだった。"},
 {en:"The report is largely based on customer feedback.",ja:"その報告書は主に顧客の意見に基づいている。"}]},
{word:"complain",meaning:"不平を言う",pos:"動",level:"Lv.600",ex:[
 {en:"Several customers complained about the slow delivery.",ja:"数名の顧客が配達の遅さについて苦情を言った。"},
 {en:"He complained that the instructions were unclear.",ja:"彼は説明が分かりにくいと不平を言った。"}]},
{word:"permit",meaning:"〜を許可する",pos:"動・名",level:"Lv.600",ex:[
 {en:"Visitors are not permitted to enter the lab without a badge.",ja:"来訪者はバッジなしで研究室に入ることを許可されない。"},
 {en:"You need a permit to park in this area.",ja:"この区域に駐車するには許可証が必要だ。"}]},
{word:"permission",meaning:"許可",pos:"名",level:"Lv.600",ex:[
 {en:"You must obtain permission before using the photos.",ja:"その写真を使う前に許可を得なければならない。"},
 {en:"Permission to access the server was granted yesterday.",ja:"サーバーへのアクセス許可は昨日付与された。"}]},
{word:"guarantee",meaning:"〜を保証する（債務）",pos:"動",level:"Lv.600",ex:[
 {en:"We guarantee delivery within three business days.",ja:"私たちは3営業日以内の配達を保証する。"},
 {en:"The product comes with a two-year guarantee.",ja:"その製品には2年間の保証が付いている。"}]},
{word:"warranty",meaning:"保証（品質）",pos:"名",level:"Lv.600",ex:[
 {en:"The laptop comes with a two-year warranty.",ja:"そのノートパソコンには2年間の保証が付いている。"},
 {en:"Repairs are free while the product is under warranty.",ja:"製品が保証期間内であれば修理は無料だ。"}]},
{word:"confidence",meaning:"自信",pos:"名",level:"Lv.600",ex:[
 {en:"The team completed the task with great confidence.",ja:"チームは大きな自信を持ってその作業を終えた。"},
 {en:"The results boosted investor confidence in the firm.",ja:"その結果は会社に対する投資家の信頼を高めた。"}]},
{word:"blame",meaning:"〜を非難する",pos:"動",level:"Lv.600",ex:[
 {en:"Don't blame the staff for a system error.",ja:"システムの誤りでスタッフを責めてはいけない。"},
 {en:"The delay was blamed on a shortage of materials.",ja:"その遅れは材料不足のせいにされた。"}]},
{word:"frequently",meaning:"よく",pos:"副",level:"Lv.600",ex:[
 {en:"This question is frequently asked by new customers.",ja:"この質問は新規顧客からよく寄せられる。"},
 {en:"The bus to the airport runs frequently during the day.",ja:"空港行きのバスは日中頻繁に運行している。"}]},
{word:"frequency",meaning:"頻繁",pos:"名",level:"Lv.600",ex:[
 {en:"The frequency of the deliveries increased over the holidays.",ja:"配達の頻度は休暇中に増えた。"},
 {en:"We reduced the frequency of maintenance to cut costs.",ja:"コスト削減のため整備の頻度を減らした。"}]},
{word:"critic",meaning:"批評家",pos:"名",level:"Lv.600",ex:[
 {en:"Critics praised the design for its simplicity.",ja:"批評家たちはそのデザインの簡潔さを称賛した。"},
 {en:"Even harsh critics admitted the service had improved.",ja:"厳しい批評家でさえサービスが改善したと認めた。"}]},
{word:"accommodation",meaning:"適応",pos:"名",level:"Lv.600",ex:[
 {en:"The company arranges accommodation for visiting clients.",ja:"その会社は来訪する顧客の宿泊施設を手配する。"},
 {en:"Reasonable accommodation is provided for all employees.",ja:"すべての従業員に合理的な配慮が提供される。"}]},
{word:"symptom",meaning:"兆候",pos:"名",level:"Lv.600",ex:[
 {en:"Declining morale is often a symptom of poor management.",ja:"士気の低下はしばしば不十分な経営の兆候だ。"},
 {en:"The error message is a symptom of a deeper problem.",ja:"そのエラー表示はより深い問題の兆候だ。"}]},
{word:"accuse",meaning:"〜を非難する",pos:"動",level:"Lv.600",ex:[
 {en:"The supplier was accused of breaking the agreement.",ja:"その供給業者は契約違反で非難された。"},
 {en:"She accused the report of misrepresenting the data.",ja:"彼女はその報告書がデータを歪めていると非難した。"}]},
{word:"consistent",meaning:"首尾一貫した",pos:"形",level:"Lv.600",ex:[
 {en:"The brand maintains a consistent image across all stores.",ja:"そのブランドは全店舗で一貫したイメージを保っている。"},
 {en:"His explanation was consistent with the records.",ja:"彼の説明は記録と矛盾していなかった。"}]},
{word:"existence",meaning:"存在",pos:"名",level:"Lv.600",ex:[
 {en:"The firm has been in existence for over fifty years.",ja:"その会社は50年以上存在している。"},
 {en:"Few employees were aware of the policy's existence.",ja:"その方針の存在に気づいていた従業員はほとんどいなかった。"}]},
{word:"accompany",meaning:"〜に同行する",pos:"動",level:"Lv.600",ex:[
 {en:"A manager will accompany the inspectors during the tour.",ja:"見学中、管理職が検査官に同行する。"},
 {en:"Each order is accompanied by a detailed invoice.",ja:"各注文には詳細な請求書が付随する。"}]},
{word:"bother",meaning:"〜を悩ます",pos:"動",level:"Lv.600",ex:[
 {en:"The constant alerts bothered the entire team.",ja:"絶え間ない通知がチーム全体を悩ませた。"},
 {en:"Don't bother printing it; I can read it on screen.",ja:"わざわざ印刷しなくていい。画面で読めるから。"}]},
{word:"phase out",meaning:"〜を段階的に廃止する",pos:"熟",level:"Lv.600",ex:[
 {en:"The company will phase out the older models next year.",ja:"その会社は来年、旧型を段階的に廃止する。"},
 {en:"Paper forms are being phased out in favor of digital ones.",ja:"紙の書式はデジタル版に移行して段階的に廃止されつつある。"}]},
{word:"tap into",meaning:"〜を活用する",pos:"熟",level:"Lv.600",ex:[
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
{word:"open up to",meaning:"〜に心をひらく",pos:"熟",level:"Lv.600",ex:[
 {en:"New employees gradually opened up to their team.",ja:"新入社員は次第にチームに心を開いた。"},
 {en:"He finally opened up to his mentor about his concerns.",ja:"彼はついに指導役に自分の悩みを打ち明けた。"}]},
{word:"step down",meaning:"辞任する",pos:"熟",level:"Lv.600",ex:[
 {en:"The CEO announced that she would step down in June.",ja:"CEOは6月に辞任すると発表した。"},
 {en:"He stepped down as chairman after ten years.",ja:"彼は10年務めた後、会長を辞任した。"}]},
{word:"resign",meaning:"辞職する",pos:"動",level:"Lv.600",ex:[
 {en:"The manager resigned to pursue other opportunities.",ja:"その部長は他の機会を求めて辞職した。"},
 {en:"She resigned from the committee due to time constraints.",ja:"彼女は時間的制約のため委員会を辞めた。"}]},
{word:"keep track of",meaning:"〜を記録する",pos:"熟",level:"Lv.600",ex:[
 {en:"Use this app to keep track of your expenses.",ja:"経費を記録するにはこのアプリを使いなさい。"},
 {en:"It's hard to keep track of so many deadlines.",ja:"こんなに多くの締め切りを把握するのは難しい。"}]},
{word:"bring about",meaning:"〜を引き起こす",pos:"熟",level:"Lv.600",ex:[
 {en:"The new manager brought about major changes.",ja:"新しい部長は大きな変化を引き起こした。"},
 {en:"Automation brought about a rise in productivity.",ja:"自動化は生産性の向上をもたらした。"}]},
{word:"carry forward",meaning:"〜を前進させる",pos:"熟",level:"Lv.600",ex:[
 {en:"We will carry forward the unused budget to next quarter.",ja:"私たちは未使用の予算を次の四半期に繰り越す。"},
 {en:"The team carried forward the ideas from the last meeting.",ja:"チームは前回の会議のアイデアを前進させた。"}]},
{word:"lay out",meaning:"〜を適切に並べる",pos:"熟",level:"Lv.600",ex:[
 {en:"The proposal lays out a clear timeline for the project.",ja:"その提案は計画の明確な工程表を示している。"},
 {en:"She laid out the samples neatly on the table.",ja:"彼女はサンプルをテーブルにきれいに並べた。"}]},
{word:"map out",meaning:"〜を計画する",pos:"熟",level:"Lv.600",ex:[
 {en:"The team mapped out a strategy for the product launch.",ja:"チームは製品発売の戦略を綿密に計画した。"},
 {en:"Let's map out the steps before we begin.",ja:"始める前に手順を計画しておこう。"}]},
{word:"opt out of",meaning:"〜から脱退する",pos:"熟",level:"Lv.600",ex:[
 {en:"Employees may opt out of the optional insurance plan.",ja:"従業員は任意の保険制度への不参加を選べる。"},
 {en:"You can opt out of marketing emails at any time.",ja:"宣伝メールはいつでも配信停止できる。"}]},
{word:"pull together",meaning:"協力する",pos:"熟",level:"Lv.600",ex:[
 {en:"The staff pulled together to meet the tight deadline.",ja:"スタッフは厳しい締め切りに間に合わせるため協力した。"},
 {en:"In a crisis, a good team pulls together.",ja:"危機の際、良いチームは協力する。"}]},
{word:"ramp up",meaning:"〜を増加させる",pos:"熟",level:"Lv.600",ex:[
 {en:"The factory ramped up production before the holidays.",ja:"工場は休暇前に生産を増やした。"},
 {en:"We need to ramp up marketing to boost sales.",ja:"売上を伸ばすにはマーケティングを強化する必要がある。"}]},
{word:"rule out",meaning:"〜を除外する",pos:"熟",level:"Lv.600",ex:[
 {en:"Investigators have not ruled out a technical fault.",ja:"調査員は技術的な不具合の可能性を除外していない。"},
 {en:"We can't rule out the option of outsourcing.",ja:"外注という選択肢を除外することはできない。"}]},
{word:"single out",meaning:"〜を選び出す",pos:"熟",level:"Lv.600",ex:[
 {en:"The manager singled out two employees for their excellent work.",ja:"部長は素晴らしい働きをした2人の従業員を選び出して称えた。"},
 {en:"It's unfair to single out one team for the delay.",ja:"遅延について1つのチームだけを選び出して責めるのは不公平だ。"}]},
{word:"take issue with",meaning:"〜に異議を唱える",pos:"熟",level:"Lv.600",ex:[
 {en:"Several members took issue with the new policy.",ja:"数名のメンバーが新しい方針に異議を唱えた。"},
 {en:"She took issue with the way the data was presented.",ja:"彼女はデータの提示方法に異議を唱えた。"}]},
{word:"track down",meaning:"〜を追跡する",pos:"熟",level:"Lv.600",ex:[
 {en:"It took hours to track down the source of the error.",ja:"その誤りの原因を突き止めるのに数時間かかった。"},
 {en:"We finally tracked down the missing shipment.",ja:"私たちはついに行方不明の荷物を突き止めた。"}]},
{word:"turn to",meaning:"〜に頼る（サポートを求める）",pos:"熟",level:"Lv.600",ex:[
 {en:"Many customers turn to online reviews before buying.",ja:"多くの顧客は購入前にオンラインのレビューに頼る。"},
 {en:"When in doubt, turn to the user manual.",ja:"迷ったときは取扱説明書を頼りなさい。"}]},
{word:"resort to",meaning:"〜に頼る（最後の手段）",pos:"熟",level:"Lv.600",ex:[
 {en:"If talks fail, the company may resort to legal action.",ja:"交渉が決裂すれば、会社は法的手段に頼るかもしれない。"},
 {en:"We had to resort to a backup supplier.",ja:"私たちは予備の供給業者に頼らざるを得なかった。"}]},
{word:"as a last resort",meaning:"最後の手段として",pos:"熟",level:"Lv.600",ex:[
 {en:"Layoffs were used only as a last resort.",ja:"解雇は最後の手段としてのみ用いられた。"},
 {en:"As a last resort, you can call the emergency line.",ja:"最後の手段として、緊急連絡先に電話できる。"}]},
{word:"back out of",meaning:"〜から手をひく",pos:"熟",level:"Lv.600",ex:[
 {en:"The investor backed out of the deal at the last minute.",ja:"その投資家は土壇場で取引から手を引いた。"}]},
{word:"bring forward",meaning:"〜を前倒しする",pos:"熟",level:"Lv.600",ex:[
 {en:"The committee brought the meeting forward to Monday.",ja:"委員会は会議を月曜に前倒しした。"},
 {en:"They brought forward the launch date by two weeks.",ja:"彼らは発売日を2週間前倒しした。"}]},
{word:"fall through",meaning:"〜が失敗に終わる",pos:"熟",level:"Lv.600",ex:[
 {en:"The deal fell through at the last minute.",ja:"その取引は土壇場で失敗に終わった。"},
 {en:"Our travel plans fell through because of the strike.",ja:"ストライキのため、私たちの旅行計画は流れた。"}]},
{word:"get ahead",meaning:"出世する",pos:"熟",level:"Lv.600",ex:[
 {en:"To get ahead, you need both skill and reliability.",ja:"出世するには、技能と信頼性の両方が必要だ。"},
 {en:"She worked hard to get ahead in a competitive field.",ja:"彼女は競争の激しい分野で出世するため懸命に働いた。"}]},
{word:"take up",meaning:"〜を始める",pos:"熟",level:"Lv.600",ex:[
 {en:"He decided to take up a new role in the marketing team.",ja:"彼はマーケティングチームで新しい役割を始めることにした。"},
 {en:"She took up cycling to stay healthy.",ja:"彼女は健康のためサイクリングを始めた。"}]},
{word:"commence",meaning:"〜を始める",pos:"動",level:"Lv.600",ex:[
 {en:"The ceremony will commence at nine o'clock sharp.",ja:"式典は9時ちょうどに始まる。"},
 {en:"Construction is scheduled to commence next month.",ja:"建設は来月始まる予定だ。"}]},
{word:"in retrospect",meaning:"振り返ってみると",pos:"熟",level:"Lv.600",ex:[
 {en:"In retrospect, we should have tested the product longer.",ja:"振り返ってみると、製品をもっと長くテストすべきだった。"},
 {en:"In retrospect, the decision was the right one.",ja:"今振り返れば、その決定は正しかった。"}]},
{word:"in hindsight",meaning:"後から考えると",pos:"熟",level:"Lv.600",ex:[
 {en:"In hindsight, we should have signed the contract earlier.",ja:"後から考えると、もっと早く契約すべきだった。"},
 {en:"In hindsight, the warning signs were obvious.",ja:"後から考えると、警告の兆候は明らかだった。"}]},
{word:"on occasion",meaning:"時々",pos:"熟",level:"Lv.600",ex:[
 {en:"The director visits the branch office on occasion.",ja:"役員は時々支店を訪れる。"},
 {en:"On occasion, we offer special discounts to members.",ja:"時々、会員に特別割引を提供する。"}]},
{word:"occasionally",meaning:"時々",pos:"副",level:"Lv.600",ex:[
 {en:"The system occasionally slows down during peak hours.",ja:"そのシステムはピーク時に時々遅くなる。"},
 {en:"She occasionally works from home on Fridays.",ja:"彼女は金曜に時々在宅勤務する。"}]},
{word:"at times",meaning:"時々",pos:"熟",level:"Lv.600",ex:[
 {en:"The instructions can be confusing at times.",ja:"その説明は時々分かりにくいことがある。"},
 {en:"At times, the office gets extremely busy.",ja:"時々、オフィスは非常に忙しくなる。"}]},
{word:"to a certain degree",meaning:"ある程度",pos:"熟",level:"Lv.600",ex:[
 {en:"The results were satisfactory to a certain degree.",ja:"結果はある程度満足のいくものだった。"},
 {en:"I agree with the proposal to a certain degree.",ja:"私はその提案にある程度同意する。"}]},
{word:"at the earliest",meaning:"最短で",pos:"熟",level:"Lv.600",ex:[
 {en:"The shipment will arrive on Friday at the earliest.",ja:"出荷品は最短で金曜に到着する。"},
 {en:"We can start the project next week at the earliest.",ja:"私たちは最短で来週そのプロジェクトを始められる。"}]},
{word:"in a timely fashion",meaning:"タイミングよく",pos:"熟",level:"Lv.600",ex:[
 {en:"Please respond to customer emails in a timely fashion.",ja:"顧客のメールには適時に返信してください。"},
 {en:"The report was submitted in a timely fashion.",ja:"報告書は適時に提出された。"}]},
{word:"in the nick of time",meaning:"ギリギリのところで",pos:"熟",level:"Lv.600",ex:[
 {en:"The technician fixed the server in the nick of time.",ja:"技術者はギリギリのところでサーバーを直した。"},
 {en:"We caught the error in the nick of time.",ja:"私たちはギリギリのところでその誤りに気づいた。"}]},
{word:"in full swing",meaning:"調子よく進んで",pos:"熟",level:"Lv.600",ex:[
 {en:"By noon, the trade show was in full swing.",ja:"正午までに、見本市は最高潮に達していた。"},
 {en:"Preparations for the launch are now in full swing.",ja:"発売の準備は今や本格的に進んでいる。"}]},
{word:"to a large extent",meaning:"大いに",pos:"熟",level:"Lv.600",ex:[
 {en:"The project's success depends to a large extent on funding.",ja:"そのプロジェクトの成功は大いに資金次第だ。"},
 {en:"To a large extent, customer trust drives our sales.",ja:"大いに、顧客の信頼が当社の売上を支えている。"}]},
{word:"in the blink of an eye",meaning:"瞬く間に",pos:"熟",level:"Lv.600",ex:[
 {en:"The tickets sold out in the blink of an eye.",ja:"チケットは瞬く間に売り切れた。"},
 {en:"Technology changes in the blink of an eye.",ja:"技術は瞬く間に変化する。"}]},
{word:"a fraction of",meaning:"一部の〜",pos:"熟",level:"Lv.600",ex:[
 {en:"We finished the task in a fraction of the expected time.",ja:"私たちは予想のごく一部の時間でその作業を終えた。"},
 {en:"Only a fraction of the applicants were selected.",ja:"応募者のごく一部だけが選ばれた。"}]},
{word:"a surge of",meaning:"〜の急増",pos:"熟",level:"Lv.600",ex:[
 {en:"There was a surge of orders after the advertisement.",ja:"広告の後、注文が急増した。"},
 {en:"The company saw a surge of interest in its new product.",ja:"会社は新製品への関心の急増を目にした。"}]},
{word:"a wave of",meaning:"相次ぐ〜",pos:"熟",level:"Lv.600",ex:[
 {en:"A wave of complaints followed the price increase.",ja:"値上げの後、苦情が相次いだ。"},
 {en:"The store faced a wave of customers during the sale.",ja:"セール中、その店には客が相次いで押し寄せた。"}]},
{word:"a wealth of",meaning:"豊富な",pos:"熟",level:"Lv.600",ex:[
 {en:"The report offers a wealth of useful information.",ja:"その報告書は豊富な有益情報を提供している。"},
 {en:"She brings a wealth of experience to the team.",ja:"彼女はチームに豊富な経験をもたらす。"}]},
{word:"a backlog of",meaning:"未処理の",pos:"熟",level:"Lv.600",ex:[
 {en:"The team is working through a backlog of orders.",ja:"チームは未処理の注文を片づけているところだ。"},
 {en:"A backlog of emails greeted her after the vacation.",ja:"休暇明けに、たまったメールが彼女を待っていた。"}]},
{word:"in proportion to",meaning:"〜に比例して",pos:"熟",level:"Lv.600",ex:[
 {en:"The bonus increases in proportion to sales.",ja:"賞与は売上に比例して増える。"},
 {en:"Costs rose in proportion to the size of the project.",ja:"コストは計画の規模に比例して増加した。"}]},
{word:"in the aftermath of",meaning:"〜の余波で",pos:"熟",level:"Lv.600",ex:[
 {en:"In the aftermath of the recall, sales dropped sharply.",ja:"リコールの余波で、売上が急落した。"},
 {en:"The team rebuilt trust in the aftermath of the scandal.",ja:"チームはスキャンダルの余波の中で信頼を取り戻した。"}]},
{word:"with a view to ~ing",meaning:"〜する目的で",pos:"熟",level:"Lv.600",ex:[
 {en:"They expanded the factory with a view to increasing output.",ja:"彼らは生産量を増やす目的で工場を拡張した。"},
 {en:"She studied finance with a view to becoming an analyst.",ja:"彼女はアナリストになる目的で財務を学んだ。"}]},
{word:"in the course of",meaning:"〜の途中で",pos:"熟",level:"Lv.600",ex:[
 {en:"Several issues arose in the course of the negotiation.",ja:"交渉の途中でいくつかの問題が生じた。"},
 {en:"In the course of the year, the team doubled in size.",ja:"その年の間に、チームの規模は倍になった。"}]},
{word:"in reference to",meaning:"〜に関して",pos:"熟",level:"Lv.600",ex:[
 {en:"I am writing in reference to your recent inquiry.",ja:"あなたの最近のお問い合わせに関してご連絡しています。"},
 {en:"In reference to the contract, a few terms need revision.",ja:"契約に関して、いくつかの条項を修正する必要がある。"}]},
{word:"with respect to",meaning:"〜に関して",pos:"熟",level:"Lv.600",ex:[
 {en:"With respect to the budget, we need to cut costs.",ja:"予算に関して、コストを削減する必要がある。"},
 {en:"The two plans differ with respect to delivery time.",ja:"2つの計画は納期に関して異なる。"}]},
{word:"aside from",meaning:"〜は別として",pos:"熟",level:"Lv.600",ex:[
 {en:"Aside from a minor delay, the event went smoothly.",ja:"小さな遅れを別とすれば、イベントは順調に進んだ。"},
 {en:"Aside from the manager, everyone supported the plan.",ja:"部長を除いて、全員がその計画を支持した。"}]},
{word:"set aside",meaning:"〜を確保する",pos:"熟",level:"Lv.600",ex:[
 {en:"The company set aside funds for employee training.",ja:"その会社は従業員研修のために資金を確保した。"},
 {en:"Please set aside some time to review the draft.",ja:"草案を確認する時間を取っておいてください。"}]},
{word:"in the interest of",meaning:"〜のために",pos:"熟",level:"Lv.600",ex:[
 {en:"In the interest of safety, the area was closed off.",ja:"安全のために、その区域は封鎖された。"},
 {en:"In the interest of fairness, all bids were reviewed.",ja:"公平のために、すべての入札が審査された。"}]},
{word:"in observance of",meaning:"〜を守って",pos:"熟",level:"Lv.600",ex:[
 {en:"The office is closed in observance of the national holiday.",ja:"そのオフィスは祝日を守って休業する。"},
 {en:"In observance of safety rules, helmets are required.",ja:"安全規則を守って、ヘルメットが必須だ。"}]},
{word:"in recognition of",meaning:"〜を認めて",pos:"熟",level:"Lv.600",ex:[
 {en:"She received an award in recognition of her service.",ja:"彼女は功績を称えられて賞を受けた。"},
 {en:"Bonuses were given in recognition of the team's effort.",ja:"チームの努力を認めてボーナスが支給された。"}]},
{word:"in pursuit of",meaning:"〜を追求して",pos:"熟",level:"Lv.600",ex:[
 {en:"The firm expanded overseas in pursuit of new markets.",ja:"その会社は新市場を求めて海外に進出した。"},
 {en:"In pursuit of efficiency, they automated the process.",ja:"効率を追求して、彼らはその工程を自動化した。"}]},
{word:"on condition that",meaning:"〜という条件で",pos:"熟",level:"Lv.600",ex:[
 {en:"They approved the loan on condition that it be repaid in a year.",ja:"彼らは1年で返済するという条件でその融資を承認した。"},
 {en:"He accepted the job on condition that he could work remotely.",ja:"彼はリモートで働けるという条件でその仕事を引き受けた。"}]},
{word:"without exception",meaning:"例外なく",pos:"熟",level:"Lv.600",ex:[
 {en:"All staff, without exception, must complete the training.",ja:"全職員は例外なく研修を修了しなければならない。"},
 {en:"Every form was checked without exception.",ja:"すべての書式が例外なく確認された。"}]},
{word:"in defiance of",meaning:"〜を無視して",pos:"熟",level:"Lv.600",ex:[
 {en:"The workers went on strike in defiance of the order.",ja:"労働者たちは命令を無視してストライキを行った。"},
 {en:"In defiance of the ban, the company kept advertising.",ja:"禁止を無視して、その会社は広告を続けた。"}]},
/* ===== Lv.700 ===== */
{word:"distinguish",meaning:"〜を区別する",pos:"動",level:"Lv.700",ex:[
 {en:"It can be hard to distinguish the original from the copy.",ja:"本物と複製を区別するのは難しいことがある。"},
 {en:"The brand distinguishes itself through excellent customer service.",ja:"そのブランドは優れた顧客サービスで自らを際立たせている。"}]},
{word:"distinct",meaning:"個別の",pos:"形",level:"Lv.700",ex:[
 {en:"The product has a distinct advantage over its competitors.",ja:"その製品は競合より明確な優位性を持っている。"}]},
{word:"distinctive",meaning:"独特の",pos:"形",level:"Lv.700",ex:[
 {en:"The packaging has a distinctive design that stands out on shelves.",ja:"その包装は棚で目立つ独特のデザインだ。"}]},
{word:"distinctly",meaning:"明白に",pos:"副",level:"Lv.700",ex:[
 {en:"The new logo is distinctly different from the old one.",ja:"新しいロゴは旧来のものと明らかに異なる。"},
 {en:"She spoke distinctly so that everyone could understand.",ja:"彼女は皆が理解できるよう明瞭に話した。"}]},
{word:"sufficient",meaning:"十分な",pos:"形",level:"Lv.700",ex:[
 {en:"Please make sure there is sufficient stock before the sale.",ja:"セール前に十分な在庫があるか確認してください。"},
 {en:"The budget is not sufficient to cover all the expenses.",ja:"その予算は全ての経費を賄うには十分でない。"}]},
{word:"distinction",meaning:"区別",pos:"名",level:"Lv.700",ex:[
 {en:"There is an important distinction between the two contracts.",ja:"その二つの契約の間には重要な区別がある。"}]},
{word:"draw a distinction",meaning:"区別する",pos:"熟",level:"Lv.700",ex:[
 {en:"The report draws a clear distinction between the two markets.",ja:"その報告書は2つの市場を明確に区別している。"},
 {en:"We must draw a distinction between needs and wants.",ja:"私たちは必要なものと欲しいものを区別しなければならない。"}]},
{word:"occupy",meaning:"〜を占有する",pos:"動",level:"Lv.700",ex:[
 {en:"The marketing team occupies the entire third floor.",ja:"マーケティングチームが3階全体を占有している。"}]},
{word:"restrict",meaning:"制限する、〜を規制する",pos:"動",level:"Lv.700",ex:[
 {en:"Access to the lab is restricted to authorized staff.",ja:"その研究室への立ち入りは許可された職員に制限されている。"}]},
{word:"confine",meaning:"〜を制限する、〜を限定する",pos:"動",level:"Lv.700",ex:[
 {en:"Please confine your comments to the topic of the meeting.",ja:"発言は会議の議題に限定してください。"}]},
{word:"intellectual",meaning:"知性的な",pos:"形",level:"Lv.700",ex:[
 {en:"The company protects its intellectual property carefully.",ja:"その会社は知的財産を慎重に保護している。"}]},
{word:"submit",meaning:"〜を服従させる",pos:"動",level:"Lv.700",ex:[
 {en:"Please submit your report by the end of the day.",ja:"今日中に報告書を提出してください。"},
 {en:"All applications must be submitted online.",ja:"すべての申請はオンラインで提出しなければならない。"}]},
{word:"abandon",meaning:"〜を見捨てる",pos:"動",level:"Lv.700",ex:[
 {en:"The company abandoned the project due to rising costs.",ja:"その会社はコスト増加のため計画を断念した。"}]},
{word:"convert",meaning:"〜を変える",pos:"動",level:"Lv.700",ex:[
 {en:"They converted the old warehouse into office space.",ja:"彼らは古い倉庫をオフィス空間に変えた。"}]},
{word:"unlikely",meaning:"ありそうもない",pos:"形",level:"Lv.700",ex:[
 {en:"It is unlikely that the shipment will arrive before Friday.",ja:"その荷物が金曜より前に届くのはありそうもない。"}]},
{word:"eliminate",meaning:"〜を除去する",pos:"動",level:"Lv.700",ex:[
 {en:"The new process eliminates several unnecessary steps.",ja:"新しい工程はいくつかの不要な手順を取り除く。"}]},
{word:"perceive",meaning:"〜に気づく",pos:"動",level:"Lv.700",ex:[
 {en:"Customers perceive the brand as reliable and modern.",ja:"顧客はそのブランドを信頼できて現代的だと認識している。"}]},
{word:"interpret",meaning:"〜を翻訳する",pos:"動",level:"Lv.700",ex:[
 {en:"The data can be interpreted in more than one way.",ja:"そのデータは複数の解釈ができる。"}]},
{word:"devote",meaning:"〜を捧げる",pos:"動",level:"Lv.700",ex:[
 {en:"She devoted years to developing the new technology.",ja:"彼女は新技術の開発に何年も捧げた。"}]},
{word:"win over",meaning:"〜を説得する",pos:"熟",level:"Lv.700",ex:[
 {en:"The presentation won over even the most skeptical investors.",ja:"そのプレゼンは最も懐疑的な投資家さえも説得した。"},
 {en:"It took months to win over the new client.",ja:"新しい顧客を説得するのに数か月かかった。"}]},
{word:"persuade",meaning:"〜を説得する",pos:"動",level:"Lv.700",ex:[
 {en:"The presentation persuaded investors to fund the startup.",ja:"そのプレゼンは投資家にスタートアップへの出資を決意させた。"}]},
{word:"persuasive",meaning:"説得力のある",pos:"形",level:"Lv.700",ex:[
 {en:"She made a persuasive argument for expanding overseas.",ja:"彼女は海外進出を求める説得力のある主張をした。"},
 {en:"The data made the proposal much more persuasive.",ja:"そのデータは提案をはるかに説得力のあるものにした。"}]},
{word:"steady",meaning:"着実な",pos:"形",level:"Lv.700",ex:[
 {en:"The firm has shown steady growth over the past five years.",ja:"その会社は過去5年間、着実な成長を示してきた。"}]},
{word:"substance",meaning:"物質",pos:"名",level:"Lv.700",ex:[
 {en:"The lab tested the sample for harmful substances.",ja:"研究所はその試料に有害物質がないか検査した。"}]},
{word:"portion",meaning:"〜を分ける",pos:"名",level:"Lv.700",ex:[
 {en:"A large portion of the budget goes to research.",ja:"予算の大部分が研究に充てられている。"}]},
{word:"gradually",meaning:"だんだん",pos:"副",level:"Lv.700",ex:[
 {en:"Sales increased gradually after the redesign.",ja:"デザイン刷新の後、売上は徐々に増加した。"}]},
{word:"remarkable",meaning:"注目すべき",pos:"形",level:"Lv.700",ex:[
 {en:"The team made remarkable progress in just one month.",ja:"チームはわずか1ヶ月で目覚ましい進歩を遂げた。"}]},
{word:"dependent",meaning:"従属している",pos:"形",level:"Lv.700",ex:[
 {en:"The schedule is dependent on the supplier's delivery date.",ja:"その予定は供給業者の配達日に依存している。"}]},
{word:"exceed",meaning:"〜を越える",pos:"動",level:"Lv.700",ex:[
 {en:"This quarter's profits exceeded all expectations.",ja:"今四半期の利益はあらゆる予想を上回った。"}]},
{word:"excess",meaning:"過剰",pos:"名",level:"Lv.700",ex:[
 {en:"Any excess materials should be returned to the warehouse.",ja:"余分な材料は倉庫に返却すること。"}]},
{word:"disturb",meaning:"〜を妨害する",pos:"動",level:"Lv.700",ex:[
 {en:"Please do not disturb the staff during the inspection.",ja:"検査中は職員の邪魔をしないでください。"}]},
{word:"interrupt",meaning:"〜を邪魔する、〜を中断する",pos:"動",level:"Lv.700",ex:[
 {en:"A power failure interrupted the online meeting.",ja:"停電がオンライン会議を中断させた。"}]},
{word:"interruption",meaning:"妨害",pos:"名",level:"Lv.700",ex:[
 {en:"The meeting continued without interruption for two hours.",ja:"会議は2時間、妨げられることなく続いた。"},
 {en:"Frequent interruptions made it hard to finish the task.",ja:"頻繁な妨害で、その作業を終えるのが難しかった。"}]},
{word:"anxiety",meaning:"不安",pos:"名",level:"Lv.700",ex:[
 {en:"The reorganization caused some anxiety among employees.",ja:"その組織再編は従業員の間に多少の不安を引き起こした。"}]},
{word:"anxious",meaning:"心配して",pos:"形",level:"Lv.700",ex:[
 {en:"Managers were anxious about meeting the tight deadline.",ja:"管理職は厳しい締め切りに間に合うか心配していた。"}]},
{word:"admire",meaning:"〜を賞賛する",pos:"動",level:"Lv.700",ex:[
 {en:"Colleagues admire her ability to stay calm under pressure.",ja:"同僚は重圧の中でも冷静でいられる彼女の能力を称賛している。"}]},
{word:"abstract",meaning:"抽象的な",pos:"形・名",level:"Lv.700",ex:[
 {en:"The proposal is still too abstract to evaluate.",ja:"その提案はまだ抽象的すぎて評価できない。"}]},
{word:"composition",meaning:"構成",pos:"名",level:"Lv.700",ex:[
 {en:"The composition of the committee changes every year.",ja:"その委員会の構成は毎年変わる。"}]},
{word:"bury",meaning:"〜を埋める、葬る",pos:"動",level:"Lv.700",ex:[
 {en:"The key figures were buried deep in the long report.",ja:"重要な数字は長い報告書の奥に埋もれていた。"}]},
{word:"tendency",meaning:"傾向、性質",pos:"名",level:"Lv.700",ex:[
 {en:"There is a tendency for sales to dip in the summer.",ja:"夏に売上が落ち込む傾向がある。"}]},
{word:"inclination",meaning:"傾向、好み",pos:"名",level:"Lv.700",ex:[
 {en:"He has a natural inclination toward leadership.",ja:"彼には生まれつきリーダーシップへの傾向がある。"},
 {en:"She showed little inclination to change her plans.",ja:"彼女は計画を変える気をほとんど見せなかった。"}]},
{word:"dismiss",meaning:"〜を捨てる",pos:"動",level:"Lv.700",ex:[
 {en:"The manager dismissed the complaint without investigating.",ja:"部長は調査もせずその苦情を退けた。"}]},
{word:"embarrass",meaning:"〜に恥ずかしい思いをさせる",pos:"動",level:"Lv.700",ex:[
 {en:"The typo on the cover embarrassed the whole team.",ja:"表紙の誤字はチーム全体に恥ずかしい思いをさせた。"}]},
{word:"attain",meaning:"〜を達成する",pos:"動",level:"Lv.700",ex:[
 {en:"The company attained its sales target ahead of schedule.",ja:"その会社は予定より早く売上目標を達成した。"},
 {en:"Few employees attain such a high level of expertise.",ja:"そのような高い専門性に達する従業員はほとんどいない。"}]},
{word:"accomplish",meaning:"〜を達成する",pos:"動",level:"Lv.700",ex:[
 {en:"We accomplished our annual target two months early.",ja:"私たちは年間目標を2ヶ月早く達成した。"}]},
{word:"accomplishment",meaning:"達成",pos:"名",level:"Lv.700",ex:[
 {en:"Finishing the project on time was a great accomplishment.",ja:"プロジェクトを期限内に終えたことは大きな達成だった。"},
 {en:"She listed her main accomplishments on her resume.",ja:"彼女は履歴書に主な業績（達成）を記した。"}]},
{word:"fulfillment",meaning:"達成",pos:"名",level:"Lv.700",ex:[
 {en:"He finds great fulfillment in mentoring junior staff.",ja:"彼は後輩の指導に大きな充実感（達成感）を見出している。"},
 {en:"The order fulfillment process was fully automated.",ja:"注文の履行（処理）プロセスは完全に自動化された。"}]},
{word:"consumption",meaning:"消費",pos:"名",level:"Lv.700",ex:[
 {en:"Energy consumption fell after the new system was installed.",ja:"新システム導入後、エネルギー消費は減少した。"}]},
{word:"expense",meaning:"出費",pos:"名",level:"Lv.700",ex:[
 {en:"Please submit your travel expenses by the end of the month.",ja:"月末までに出張経費を提出してください。"}]},
{word:"expenditure",meaning:"支出",pos:"名",level:"Lv.700",ex:[
 {en:"The company reduced its marketing expenditure this year.",ja:"その会社は今年マーケティング支出を削減した。"}]},
{word:"neglect",meaning:"〜を無視する",pos:"動",level:"Lv.700",ex:[
 {en:"Routine maintenance should never be neglected.",ja:"定期的な整備は決して怠ってはならない。"}]},
{word:"destruction",meaning:"破壊",pos:"名",level:"Lv.700",ex:[
 {en:"The storm caused widespread destruction in the region.",ja:"その嵐は地域に広範な破壊をもたらした。"}]},
{word:"controversial",meaning:"議論の余地のある",pos:"形",level:"Lv.700",ex:[
 {en:"The new pricing policy proved highly controversial.",ja:"新しい価格政策は非常に物議を醸した。"}]},
{word:"nerve",meaning:"神経",pos:"名",level:"Lv.700",ex:[
 {en:"It took some nerve to question the director's decision.",ja:"取締役の決定に異を唱えるにはいくらか度胸が要った。"}]},
{word:"grain",meaning:"穀物",pos:"名",level:"Lv.700",ex:[
 {en:"The company exports grain to several countries.",ja:"その会社は数か国に穀物を輸出している。"}]},
{word:"organ",meaning:"器官",pos:"名",level:"Lv.700",ex:[
 {en:"The committee acts as the main decision-making organ.",ja:"その委員会は主要な意思決定機関として機能する。"}]},
{word:"resume",meaning:"〜を再開する",pos:"動",level:"Lv.700",ex:[
 {en:"Production will resume once the repairs are complete.",ja:"修理が完了し次第、生産を再開する。"}]},
{word:"cruel",meaning:"残酷な",pos:"形",level:"Lv.700",ex:[
 {en:"The critics were unusually cruel about the new design.",ja:"批評家たちは新しいデザインに対して異例なほど辛辣だった。"}]},
{word:"neat",meaning:"きちんとした",pos:"形",level:"Lv.700",ex:[
 {en:"She keeps her desk neat and well organized.",ja:"彼女は机をきちんと整頓している。"}]},
{word:"diameter",meaning:"直径",pos:"名",level:"Lv.700",ex:[
 {en:"The pipe has a diameter of about ten centimeters.",ja:"その管は直径約10センチだ。"}]},
{word:"conservation",meaning:"保護",pos:"名",level:"Lv.700",ex:[
 {en:"The firm supports several wildlife conservation projects.",ja:"その会社はいくつかの野生生物保護事業を支援している。"}]},
{word:"confess",meaning:"〜を白状する",pos:"動",level:"Lv.700",ex:[
 {en:"He confessed that he had missed the deadline.",ja:"彼は締め切りに間に合わなかったことを白状した。"}]},
{word:"intensive",meaning:"集中的な",pos:"形",level:"Lv.700",ex:[
 {en:"New hires undergo an intensive two-week training program.",ja:"新入社員は集中的な2週間の研修を受ける。"}]},
{word:"offend",meaning:"〜の感情を害する",pos:"動",level:"Lv.700",ex:[
 {en:"The advertisement offended some long-time customers.",ja:"その広告は一部の長年の顧客の気分を害した。"}]},
{word:"offender",meaning:"犯人、被告",pos:"名",level:"Lv.700",ex:[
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
{word:"litter",meaning:"〜を散らかす",pos:"動・名",level:"Lv.700",ex:[
 {en:"Visitors are asked not to litter in the park.",ja:"来訪者は公園でごみを散らかさないよう求められている。"}]},
{word:"fossil",meaning:"化石",pos:"名",level:"Lv.700",ex:[
 {en:"The company is reducing its reliance on fossil fuels.",ja:"その会社は化石燃料への依存を減らしている。"}]},
{word:"acquaintance",meaning:"知人",pos:"名",level:"Lv.700",ex:[
 {en:"He learned about the job through a business acquaintance.",ja:"彼は仕事上の知人を通じてその求人を知った。"}]},
{word:"herd",meaning:"群れ",pos:"名",level:"Lv.700",ex:[
 {en:"The ranch manages a large herd of cattle.",ja:"その牧場は大きな牛の群れを管理している。"}]},
{word:"coincidence",meaning:"一致",pos:"名",level:"Lv.700",ex:[
 {en:"It was no coincidence that sales rose after the campaign.",ja:"キャンペーン後に売上が伸びたのは偶然ではなかった。"}]},
{word:"coincide",meaning:"一致する",pos:"動",level:"Lv.700",ex:[
 {en:"The launch was timed to coincide with the trade show.",ja:"発売は展示会と一致するように時期が合わせられた。"},
 {en:"Our opinions coincide on most key issues.",ja:"私たちの意見はほとんどの重要な問題で一致する。"}]},
{word:"correspond",meaning:"一致する",pos:"動",level:"Lv.700",ex:[
 {en:"The figures correspond exactly to last year's records.",ja:"その数字は昨年の記録と正確に一致する。"}]},
{word:"anticipation",meaning:"予想",pos:"名",level:"Lv.700",ex:[
 {en:"Staff were hired in anticipation of higher demand.",ja:"需要増を見越して職員が雇われた。"}]},
{word:"in anticipation of",meaning:"〜を見越して",pos:"熟",level:"Lv.700",ex:[
 {en:"They stocked up in anticipation of the holiday rush.",ja:"彼らは年末の混雑を見越して在庫を増やした。"}]},
{word:"migrate",meaning:"移住する",pos:"動",level:"Lv.700",ex:[
 {en:"The team migrated all the data to the new server.",ja:"チームは全データを新しいサーバーに移行した。"}]},
{word:"deceive",meaning:"〜を欺く",pos:"動",level:"Lv.700",ex:[
 {en:"The misleading label was designed to deceive buyers.",ja:"その誤解を招く表示は買い手を欺くために作られた。"}]},
{word:"digest",meaning:"〜を消化する",pos:"動・名",level:"Lv.700",ex:[
 {en:"It takes time to digest such a detailed report.",ja:"これほど詳細な報告書を理解するには時間がかかる。"}]},
{word:"extinction",meaning:"絶滅",pos:"名",level:"Lv.700",ex:[
 {en:"The charity works to protect species from extinction.",ja:"その慈善団体は種を絶滅から守る活動をしている。"}]},
{word:"fasten",meaning:"〜を締める",pos:"動",level:"Lv.700",ex:[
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
{word:"provision",meaning:"供給",pos:"名",level:"Lv.700",ex:[
 {en:"The contract contains a provision about late delivery.",ja:"その契約には配達遅延に関する規定が含まれている。"}]},
{word:"quotation",meaning:"引用",pos:"名",level:"Lv.700",ex:[
 {en:"Please send us a quotation for the bulk order.",ja:"大量注文の見積もり（クォーテーション）を送ってください。"},
 {en:"The article began with a famous quotation.",ja:"その記事は有名な引用で始まった。"}]},
{word:"quote",meaning:"〜を引用する",pos:"動",level:"Lv.700",ex:[
 {en:"The supplier quoted a price of two dollars per unit.",ja:"その供給業者は1個2ドルの価格を提示した。"}]},
{word:"cite",meaning:"〜を引用する",pos:"動",level:"Lv.700",ex:[
 {en:"The author cited several studies to support the claim.",ja:"著者は主張を裏付けるためいくつかの研究を引用した。"},
 {en:"She cited the new policy as the reason for the change.",ja:"彼女は変更の理由として新しい方針を引用した。"}]},
{word:"definitely",meaning:"確実に",pos:"副",level:"Lv.700",ex:[
 {en:"We will definitely meet the deadline this time.",ja:"今回は間違いなく締め切りに間に合わせます。"}]},
{word:"yield",meaning:"〜を産み出す",pos:"動",level:"Lv.700",ex:[
 {en:"The investment yielded a substantial return.",ja:"その投資はかなりの利益を生み出した。"}]},
{word:"respectively",meaning:"各々に",pos:"副",level:"Lv.700",ex:[
 {en:"The two branches earned 5 and 8 million dollars respectively.",ja:"その二支店はそれぞれ500万ドルと800万ドルを稼いだ。"}]},
{word:"representation",meaning:"表現",pos:"名",level:"Lv.700",ex:[
 {en:"The chart is a clear representation of the sales data.",ja:"その図は売上データを分かりやすく表現している。"}]},
{word:"somewhat",meaning:"やや",pos:"副",level:"Lv.700",ex:[
 {en:"The results were somewhat lower than expected.",ja:"その結果は予想よりやや低かった。"}]},
{word:"glance",meaning:"ちらっと見る",pos:"動・名",level:"Lv.700",ex:[
 {en:"She glanced at the report before the meeting.",ja:"彼女は会議の前に報告書にちらっと目を通した。"}]},
{word:"interpretation",meaning:"解釈",pos:"名",level:"Lv.700",ex:[
 {en:"The clause is open to more than one interpretation.",ja:"その条項は複数の解釈ができる。"}]},
{word:"incorporate",meaning:"〜を合体させる",pos:"動",level:"Lv.700",ex:[
 {en:"We incorporated customer feedback into the new design.",ja:"私たちは顧客の意見を新しいデザインに取り入れた。"}]},
{word:"peer",meaning:"同僚",pos:"名",level:"Lv.700",ex:[
 {en:"New employees learn a lot from their more experienced peers.",ja:"新入社員は経験豊富な同僚から多くを学ぶ。"}]},
{word:"virtually",meaning:"事実上",pos:"副",level:"Lv.700",ex:[
 {en:"The two proposals are virtually identical.",ja:"その二つの提案は事実上同じだ。"}]},
{word:"sustain",meaning:"維持する",pos:"動",level:"Lv.700",ex:[
 {en:"It is difficult to sustain such rapid growth.",ja:"これほど急速な成長を維持するのは難しい。"}]},
{word:"compensation",meaning:"補償",pos:"名",level:"Lv.700",ex:[
 {en:"Customers received compensation for the delayed orders.",ja:"顧客は遅れた注文に対して補償を受けた。"}]},
{word:"moderate",meaning:"適度な",pos:"形",level:"Lv.700",ex:[
 {en:"The plan calls for a moderate increase in spending.",ja:"その計画は支出の適度な増加を求めている。"}]},
{word:"amendment",meaning:"改正",pos:"名",level:"Lv.700",ex:[
 {en:"The board approved an amendment to the policy.",ja:"役員会はその方針の修正を承認した。"}]},
{word:"privilege",meaning:"特権",pos:"名",level:"Lv.700",ex:[
 {en:"Members enjoy the privilege of early access to sales.",ja:"会員はセールに早く参加できる特権を享受する。"}]},
{word:"prompt",meaning:"機敏な",pos:"形",level:"Lv.700",ex:[
 {en:"Thank you for your prompt reply to our inquiry.",ja:"私たちの問い合わせへの迅速なお返事に感謝します。"}]},
{word:"prescribe",meaning:"〜を処方する",pos:"動",level:"Lv.700",ex:[
 {en:"The manual prescribes a specific cleaning procedure.",ja:"そのマニュアルは特定の清掃手順を規定している。"}]},
{word:"administrative",meaning:"行政上の",pos:"形",level:"Lv.700",ex:[
 {en:"She handles the administrative tasks for the department.",ja:"彼女は部署の管理業務を担当している。"}]},
{word:"pregnant",meaning:"妊娠している",pos:"形",level:"Lv.700",ex:[
 {en:"The company offers flexible hours for pregnant employees.",ja:"その会社は妊娠中の従業員に柔軟な勤務時間を提供している。"}]},
{word:"prominent",meaning:"卓越した",pos:"形",level:"Lv.700",ex:[
 {en:"The logo appears in a prominent place on the website.",ja:"そのロゴはサイトの目立つ場所に表示される。"}]},
{word:"vessel",meaning:"船",pos:"名",level:"Lv.700",ex:[
 {en:"The cargo vessel docked early in the morning.",ja:"その貨物船は早朝に入港した。"}]},
{word:"diagnosis",meaning:"診断",pos:"名",level:"Lv.700",ex:[
 {en:"The technician's diagnosis of the fault was correct.",ja:"技術者の故障診断は正しかった。"}]},
{word:"duration",meaning:"持続",pos:"名",level:"Lv.700",ex:[
 {en:"The warranty covers the entire duration of the lease.",ja:"その保証はリース全期間を対象とする。"}]},
{word:"compel",meaning:"〜を強いる",pos:"動",level:"Lv.700",ex:[
 {en:"Rising costs compelled the firm to raise prices.",ja:"コスト上昇がその会社に値上げを強いた。"}]},
{word:"foster",meaning:"〜を養育する",pos:"動",level:"Lv.700",ex:[
 {en:"The program fosters collaboration between departments.",ja:"その制度は部署間の協力を促進する。"}]},
{word:"installation",meaning:"設備",pos:"名",level:"Lv.700",ex:[
 {en:"The installation of the new system took two days.",ja:"新システムの設置に2日かかった。"}]},
{word:"halt",meaning:"停止する",pos:"動",level:"Lv.700",ex:[
 {en:"Production was halted after a fault was discovered.",ja:"不具合が見つかった後、生産は停止された。"}]},
{word:"lean",meaning:"無駄がない、痩せた",pos:"形・動",level:"Lv.700",ex:[
 {en:"The company adopted a lean approach to cut waste.",ja:"その会社は無駄を省くため効率重視の方式を採用した。"}]},
{word:"legislation",meaning:"立法",pos:"名",level:"Lv.700",ex:[
 {en:"New legislation requires clearer product labeling.",ja:"新しい法律はより明確な製品表示を義務づけている。"}]},
{word:"legitimate",meaning:"合法的な",pos:"形",level:"Lv.700",ex:[
 {en:"The complaint raised a legitimate safety concern.",ja:"その苦情は正当な安全上の懸念を提起した。"}]},
{word:"implication",meaning:"示唆",pos:"名",level:"Lv.700",ex:[
 {en:"The decision has serious financial implications.",ja:"その決定は深刻な財務上の影響を持つ。"}]},
{word:"pension",meaning:"年金",pos:"名",level:"Lv.700",ex:[
 {en:"The company contributes to each employee's pension.",ja:"その会社は各従業員の年金に拠出している。"}]},
{word:"infection",meaning:"感染",pos:"名",level:"Lv.700",ex:[
 {en:"Strict hygiene rules help prevent infection.",ja:"厳格な衛生規則は感染の予防に役立つ。"}]},
{word:"trail",meaning:"痕跡",pos:"名",level:"Lv.700",ex:[
 {en:"The audit followed the paper trail of every transaction.",ja:"監査はすべての取引の書類の痕跡をたどった。"}]},
{word:"advocate",meaning:"提唱者",pos:"名・動",level:"Lv.700",ex:[
 {en:"She is a strong advocate of flexible working hours.",ja:"彼女は柔軟な勤務時間の強力な提唱者だ。"}]},
{word:"induce",meaning:"〜を勧誘する",pos:"動",level:"Lv.700",ex:[
 {en:"Lower prices induced more customers to buy.",ja:"値下げはより多くの顧客に購入を促した。"}]},
{word:"embrace",meaning:"〜を抱きしめる",pos:"動",level:"Lv.700",ex:[
 {en:"The company embraced remote work during the pandemic.",ja:"その会社はパンデミック中に在宅勤務を受け入れた。"}]},
{word:"stake",meaning:"利害関係",pos:"名",level:"Lv.700",ex:[
 {en:"The investor holds a 20 percent stake in the firm.",ja:"その投資家は会社の20%の出資持分を保有している。"}]},
{word:"assembly",meaning:"組み立て、集会",pos:"名",level:"Lv.700",ex:[
 {en:"The assembly of each unit takes about an hour.",ja:"各装置の組み立てには約1時間かかる。"}]},
{word:"exploit",meaning:"〜を搾取する",pos:"動",level:"Lv.700",ex:[
 {en:"The startup exploited a gap in the market.",ja:"そのスタートアップは市場の隙間を巧みに活用した。"}]},
{word:"inspector",meaning:"検査官",pos:"名",level:"Lv.700",ex:[
 {en:"An inspector visited the factory to check safety.",ja:"検査官が安全確認のため工場を訪れた。"}]},
{word:"suspend",meaning:"〜を一時停止させる",pos:"動",level:"Lv.700",ex:[
 {en:"Service was suspended temporarily for maintenance.",ja:"整備のためサービスは一時的に停止された。"}]},
{word:"devoted",meaning:"献身的な",pos:"形",level:"Lv.700",ex:[
 {en:"She is a devoted employee with an excellent record.",ja:"彼女は優れた実績を持つ献身的な従業員だ。"}]},
{word:"steadily",meaning:"着実に",pos:"副",level:"Lv.700",ex:[
 {en:"The customer base has grown steadily since the launch.",ja:"顧客基盤は発売以来着実に拡大している。"}]},
{word:"acceptance",meaning:"受理",pos:"名",level:"Lv.700",ex:[
 {en:"You will receive an acceptance letter within a week.",ja:"1週間以内に受理通知が届きます。"}]},
{word:"lasting",meaning:"長く続く",pos:"形",level:"Lv.700",ex:[
 {en:"The training had a lasting effect on productivity.",ja:"その研修は生産性に長く続く効果をもたらした。"}]},
{word:"fraction",meaning:"破片",pos:"名",level:"Lv.700",ex:[
 {en:"The repair cost only a fraction of a new machine.",ja:"修理費は新しい機械のほんの一部で済んだ。"}]},
{word:"grasp",meaning:"〜を把握する",pos:"動",level:"Lv.700",ex:[
 {en:"New staff quickly grasped the basics of the system.",ja:"新人はそのシステムの基礎をすぐに把握した。"}]},
{word:"stall",meaning:"露店",pos:"名・動",level:"Lv.700",ex:[
 {en:"Negotiations stalled over the issue of pricing.",ja:"交渉は価格の問題で行き詰まった。"}]},
{word:"inevitably",meaning:"必然的に",pos:"副",level:"Lv.700",ex:[
 {en:"Delays inevitably increase the overall cost.",ja:"遅延は必然的に全体のコストを増やす。"}]},
{word:"preliminary",meaning:"予備的な",pos:"形",level:"Lv.700",ex:[
 {en:"The preliminary results look very promising.",ja:"予備的な結果は非常に有望に見える。"}]},
{word:"endorse",meaning:"〜を認可する",pos:"動",level:"Lv.700",ex:[
 {en:"A well-known athlete endorsed the new product.",ja:"有名な選手がその新製品を推薦した。"}]},
{word:"thoroughly",meaning:"徹底的に",pos:"副",level:"Lv.700",ex:[
 {en:"Each device is thoroughly tested before shipping.",ja:"各機器は出荷前に徹底的に検査される。"}]},
{word:"drastically",meaning:"徹底的に",pos:"副",level:"Lv.700",ex:[
 {en:"Costs were drastically reduced after the restructuring.",ja:"再編後、コストは大幅に削減された。"},
 {en:"The market changed drastically over the past year.",ja:"市場はこの1年で大幅に変化した。"}]},
{word:"pledge",meaning:"誓約",pos:"名・動",level:"Lv.700",ex:[
 {en:"The company made a pledge to reduce emissions.",ja:"その会社は排出量を削減すると誓約した。"}]},
{word:"deliberately",meaning:"意図的に",pos:"副",level:"Lv.700",ex:[
 {en:"The design was deliberately kept simple.",ja:"そのデザインは意図的に簡素に保たれた。"}]},
{word:"substantially",meaning:"実質的には",pos:"副",level:"Lv.700",ex:[
 {en:"Costs were substantially reduced after the change.",ja:"その変更の後、コストは大幅に削減された。"}]},
{word:"strand",meaning:"〜を立ち往生させる",pos:"動",level:"Lv.700",ex:[
 {en:"Hundreds of passengers were stranded by the storm.",ja:"嵐により数百人の乗客が足止めされた。"}]},
{word:"cumbersomely",meaning:"わかり難く、厄介に",pos:"副",level:"Lv.700",ex:[
 {en:"The old system was cumbersomely designed and hard to use.",ja:"古いシステムは厄介な設計で使いにくかった。"},
 {en:"The form was cumbersomely long, discouraging applicants.",ja:"その書式は厄介なほど長く、応募者を遠ざけた。"}]},
{word:"motive",meaning:"動機",pos:"名",level:"Lv.700",ex:[
 {en:"The investigators questioned the supplier's motive.",ja:"調査員はその供給業者の動機を疑問視した。"}]},
{word:"fraud",meaning:"詐欺",pos:"名",level:"Lv.700",ex:[
 {en:"The bank uses software to detect fraud.",ja:"その銀行は詐欺を検知するソフトを使っている。"}]},
{word:"spectacular",meaning:"壮観な",pos:"形",level:"Lv.700",ex:[
 {en:"The product launch was a spectacular success.",ja:"その製品発売は目覚ましい成功だった。"}]},
{word:"a spectrum of",meaning:"幅広い〜",pos:"熟",level:"Lv.700",ex:[
 {en:"The firm offers a spectrum of financial services.",ja:"その会社は幅広い金融サービスを提供している。"},
 {en:"We received a spectrum of opinions from customers.",ja:"私たちは顧客から幅広い意見を受け取った。"}]},
{word:"a full spectrum of",meaning:"あらゆる",pos:"熟",level:"Lv.700",ex:[
 {en:"The agency provides a full spectrum of marketing solutions.",ja:"その代理店はあらゆるマーケティング手法を提供する。"},
 {en:"The course covers a full spectrum of business skills.",ja:"そのコースはあらゆるビジネススキルを扱う。"}]},
{word:"defect",meaning:"欠点",pos:"名",level:"Lv.700",ex:[
 {en:"Any product with a defect can be returned for free.",ja:"欠陥のある製品はすべて無料で返品できる。"}]},
{word:"bulk",meaning:"容積",pos:"名",level:"Lv.700",ex:[
 {en:"The store offers discounts for bulk purchases.",ja:"その店は大量購入に割引を提供している。"}]},
{word:"harsh",meaning:"不快な",pos:"形",level:"Lv.700",ex:[
 {en:"The equipment is built to withstand harsh conditions.",ja:"その機器は過酷な条件に耐えるよう作られている。"}]},
{word:"capitalize on",meaning:"〜を活用する/利益に変える",pos:"熟",level:"Lv.700",ex:[
 {en:"The firm capitalized on the growing demand for eco products.",ja:"その会社は環境製品への需要の高まりをうまく活用した。"}]},
{word:"draw on",meaning:"〜を利用する/拠り所にする",pos:"熟",level:"Lv.700",ex:[
 {en:"She drew on her years of experience to solve the issue.",ja:"彼女は長年の経験を活かしてその問題を解決した。"}]},
{word:"circle back to",meaning:"〜に後で戻る",pos:"熟",level:"Lv.700",ex:[
 {en:"Let's circle back to that topic after the break.",ja:"その話題には休憩の後で戻りましょう。"}]},
{word:"come down to",meaning:"〜に行き着く",pos:"熟",level:"Lv.700",ex:[
 {en:"The decision comes down to cost and quality.",ja:"その決定は結局、コストと品質に行き着く。"}]},
{word:"contend with",meaning:"〜に対処する",pos:"熟",level:"Lv.700",ex:[
 {en:"The team had to contend with a very tight deadline.",ja:"チームは非常に厳しい締め切りに対処しなければならなかった。"}]},
{word:"cut ties with",meaning:"〜との関係を断つ",pos:"熟",level:"Lv.700",ex:[
 {en:"The company cut ties with the unreliable supplier.",ja:"その会社は信頼できない供給業者との関係を断った。"}]},
{word:"delve into",meaning:"〜を掘り下げる",pos:"熟",level:"Lv.700",ex:[
 {en:"The report delves into the causes of the decline.",ja:"その報告書は売上低下の原因を掘り下げている。"}]},
{word:"expand on",meaning:"〜を詳述する",pos:"熟",level:"Lv.700",ex:[
 {en:"Could you expand on your last point?",ja:"最後の論点をもう少し詳しく説明してもらえますか。"}]},
{word:"drive up",meaning:"〜を押し上げる",pos:"熟",level:"Lv.700",ex:[
 {en:"The shortage of materials drove up production costs.",ja:"材料不足が生産コストを押し上げた。"}]},
{word:"enter into",meaning:"〜を開始する",pos:"熟",level:"Lv.700",ex:[
 {en:"The two firms entered into a long-term agreement.",ja:"その二社は長期契約を結んだ。"}]},
{word:"set in motion",meaning:"〜を開始する",pos:"熟",level:"Lv.700",ex:[
 {en:"The new CEO set in motion a major reorganization.",ja:"新しいCEOは大規模な再編を開始した。"},
 {en:"Signing the contract set the project in motion.",ja:"契約への署名がプロジェクトを動き出させた。"}]},
{word:"figure prominently in",meaning:"〜で重要な役割を担う",pos:"熟",level:"Lv.700",ex:[
 {en:"Safety figures prominently in the company's new strategy.",ja:"安全は会社の新戦略で重要な位置を占めている。"}]},
{word:"file for",meaning:"〜を申請する",pos:"熟",level:"Lv.700",ex:[
 {en:"The company filed for a patent on the new design.",ja:"その会社は新しいデザインの特許を申請した。"}]},
{word:"follow up on",meaning:"〜を再確認する",pos:"熟",level:"Lv.700",ex:[
 {en:"I'll follow up on your request by tomorrow.",ja:"あなたのご依頼には明日までに追って対応します。"}]},
{word:"give rise to",meaning:"〜を引き起こす",pos:"熟",level:"Lv.700",ex:[
 {en:"The new policy gave rise to several complaints.",ja:"新しい方針はいくつかの苦情を引き起こした。"}]},
{word:"hammer out",meaning:"決着する",pos:"熟",level:"Lv.700",ex:[
 {en:"The two sides hammered out a compromise after hours of talks.",ja:"両者は数時間の協議の末、妥協案をまとめた。"}]},
{word:"key in on",meaning:"〜に注目する",pos:"熟",level:"Lv.700",ex:[
 {en:"The analysis keys in on customer retention.",ja:"その分析は顧客の維持に注目している。"}]},
{word:"make up for",meaning:"〜を補う",pos:"熟",level:"Lv.700",ex:[
 {en:"Strong online sales made up for slow store traffic.",ja:"好調なオンライン販売が店舗の客足の鈍さを補った。"}]},
{word:"pass on to",meaning:"〜に伝える",pos:"熟",level:"Lv.700",ex:[
 {en:"Please pass the message on to the rest of the team.",ja:"そのメッセージをチームの他のメンバーに伝えてください。"}]},
{word:"push for",meaning:"〜を強く求める",pos:"熟",level:"Lv.700",ex:[
 {en:"Employees are pushing for more flexible hours.",ja:"従業員はより柔軟な勤務時間を強く求めている。"}]},
{word:"set forth",meaning:"〜を述べる",pos:"熟",level:"Lv.700",ex:[
 {en:"The guidelines set forth the rules for remote work.",ja:"そのガイドラインは在宅勤務の規則を定めている。"}]},
{word:"explain away",meaning:"言い逃れる",pos:"熟",level:"Lv.700",ex:[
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
{word:"in large part",meaning:"大部分",pos:"熟",level:"Lv.700",ex:[
 {en:"The success was in large part due to teamwork.",ja:"その成功は大部分がチームワークによるものだった。"}]},
{word:"attribute to",meaning:"〜に因る",pos:"熟",level:"Lv.700",ex:[
 {en:"The growth is attributed to strong online marketing.",ja:"その成長は強力なオンラインマーケティングによるとされている。"}]},
{word:"in turn",meaning:"順番に",pos:"熟",level:"Lv.700",ex:[
 {en:"Each member will present in turn.",ja:"各メンバーが順番に発表する。"}]},
{word:"on a case-by-case basis",meaning:"個々に応じて",pos:"熟",level:"Lv.700",ex:[
 {en:"Requests are reviewed on a case-by-case basis.",ja:"依頼は個別に審査される。"}]},
{word:"over an extended period",meaning:"長期間に",pos:"熟",level:"Lv.700",ex:[
 {en:"The data was collected over an extended period.",ja:"そのデータは長期間にわたって収集された。"}]},
{word:"over the long haul",meaning:"長期的に",pos:"熟",level:"Lv.700",ex:[
 {en:"Investing in training pays off over the long haul.",ja:"研修への投資は長期的に報われる。"},
 {en:"Sustainable growth matters more over the long haul.",ja:"長期的には持続可能な成長の方が重要だ。"}]},
{word:"to an extent",meaning:"ある程度まで",pos:"熟",level:"Lv.700",ex:[
 {en:"The complaint is justified to an extent.",ja:"その苦情はある程度は正当だ。"}]},
{word:"a barrage of",meaning:"〜の連発",pos:"熟",level:"Lv.700",ex:[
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
{word:"iron out",meaning:"〜を解決する",pos:"熟",level:"Lv.700",ex:[
 {en:"We need to iron out a few details before signing.",ja:"署名する前にいくつかの細部を調整する必要がある。"}]},
{word:"step in",meaning:"〜に介入する",pos:"熟",level:"Lv.700",ex:[
 {en:"A senior manager stepped in to resolve the dispute.",ja:"上級管理職が紛争を解決するために介入した。"}]},
{word:"draw the line at",meaning:"線引きをする",pos:"熟",level:"Lv.700",ex:[
 {en:"The company draws the line at unpaid overtime.",ja:"その会社は無給残業を限度として認めない。"}]},
{word:"keep up with",meaning:"〜についていく",pos:"熟",level:"Lv.700",ex:[
 {en:"It is hard to keep up with rapid changes in technology.",ja:"急速な技術の変化についていくのは難しい。"}]},
{word:"back out of",meaning:"〜から手を引く",pos:"熟",level:"Lv.700",ex:[
 {en:"The investor backed out of the deal at the last minute.",ja:"その投資家は土壇場で取引から手を引いた。"}]},
{word:"be in line with",meaning:"〜に合致している",pos:"熟",level:"Lv.700",ex:[
 {en:"The results are in line with our forecast.",ja:"その結果は私たちの予測に合致している。"}]},
{word:"adhere to",meaning:"〜を忠実に守る",pos:"熟",level:"Lv.700",ex:[
 {en:"All staff must adhere to the safety guidelines.",ja:"全職員は安全指針を忠実に守らなければならない。"}]},
{word:"look into",meaning:"〜を調査する",pos:"熟",level:"Lv.700",ex:[
 {en:"We will look into the cause of the delay.",ja:"私たちはその遅延の原因を調査します。"}]},
/* ===== 前置詞・接続詞 ===== */
{word:"during",meaning:"〜の間",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The office is closed during the national holidays.",ja:"そのオフィスは祝日の間は閉まっている。"}]},
{word:"because of",meaning:"〜が理由で",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The event was postponed because of the storm.",ja:"その行事は嵐のために延期された。"}]},
{word:"due to",meaning:"〜が理由で",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The delay was due to a shortage of staff.",ja:"その遅れは人手不足が原因だった。"}]},
{word:"owing to",meaning:"〜が理由で",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Owing to high demand, the item is out of stock.",ja:"需要が高いため、その商品は在庫切れだ。"}]},
{word:"on account of",meaning:"〜が理由で、〜のせいで",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The flight was delayed on account of bad weather.",ja:"悪天候のためにその便は遅れた。"},
 {en:"The store closed early on account of the power outage.",ja:"停電のために店は早く閉まった。"}]},
{word:"despite",meaning:"〜にもかかわらず",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Despite the rain, the outdoor event went ahead.",ja:"雨にもかかわらず、その屋外行事は実施された。"}]},
{word:"in spite of",meaning:"〜にもかかわらず",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In spite of the delay, the project finished on budget.",ja:"遅れにもかかわらず、計画は予算内で終わった。"}]},
{word:"notwithstanding",meaning:"〜にもかかわらず",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Notwithstanding the risks, the firm approved the plan.",ja:"リスクにもかかわらず、その会社は計画を承認した。"}]},
{word:"nevertheless",meaning:"〜にもかかわらず",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The market was weak; nevertheless, the firm grew.",ja:"市場は弱かった。それにもかかわらず会社は成長した。"}]},
{word:"given",meaning:"〜を考慮に入れると",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Given the tight budget, the result is impressive.",ja:"厳しい予算を考えれば、その結果は見事だ。"}]},
{word:"in light of",meaning:"〜を考慮に入れると",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In light of the budget cuts, we postponed the project.",ja:"予算削減を考慮して、私たちはプロジェクトを延期した。"},
 {en:"In light of his experience, he was given the lead role.",ja:"彼の経験を考慮して、彼が主導的な役割を任された。"}]},
{word:"in the event of",meaning:"〜の場合",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In the event of a power outage, use the emergency exit.",ja:"停電の場合は非常口を使ってください。"}]},
{word:"in addition to",meaning:"〜に加えて",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In addition to the salary, the job offers benefits.",ja:"給与に加えて、その仕事は福利厚生も提供する。"}]},
{word:"except for",meaning:"〜を除いて",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The office is open every day except for Sunday.",ja:"そのオフィスは日曜を除いて毎日開いている。"}]},
{word:"regardless of",meaning:"〜とは無関係に",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"The store offers free delivery regardless of order size.",ja:"その店は注文の大きさにかかわらず送料無料を提供している。"},
 {en:"Regardless of the weather, the event will go ahead.",ja:"天候にかかわらず、そのイベントは実施される。"}]},
{word:"instead of",meaning:"〜の代わりに",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"We held the meeting online instead of in person.",ja:"私たちは対面の代わりにオンラインで会議を行った。"}]},
{word:"in lieu of",meaning:"〜の代わりに",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Employees were offered extra vacation in lieu of a bonus.",ja:"従業員はボーナスの代わりに追加の休暇を提供された。"},
 {en:"She sent an email in lieu of a formal letter.",ja:"彼女は正式な手紙の代わりにメールを送った。"}]},
{word:"contrary to",meaning:"〜に反して",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"Contrary to expectations, demand remained strong.",ja:"予想に反して、需要は堅調なままだった。"}]},
{word:"in contrast to",meaning:"〜とは対照的に",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In contrast to last year, profits rose sharply.",ja:"昨年とは対照的に、利益は急増した。"}]},
{word:"in contrast with",meaning:"〜とは対照的に",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"In contrast with last year, sales rose sharply.",ja:"昨年とは対照的に、売上が急増した。"},
 {en:"His calm manner stood out in contrast with the chaos.",ja:"彼の冷静な態度は、混乱とは対照的に際立っていた。"}]},
{word:"in connection with",meaning:"〜に関連して",pos:"前",level:"前置詞・接続詞",ex:[
 {en:"She called in connection with the job posting.",ja:"彼女はその求人に関連して電話をかけてきた。"}]},
{word:"while",meaning:"〜する間、〜する一方で",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Please take notes while the speaker is presenting.",ja:"発表者が話している間、メモを取ってください。"}]},
{word:"because",meaning:"〜なので",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We rescheduled the meeting because the client was late.",ja:"顧客が遅れたので、私たちは会議を組み直した。"}]},
{word:"although",meaning:"〜だが",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Although the price is high, the quality justifies it.",ja:"価格は高いが、品質がそれに見合っている。"}]},
{word:"though",meaning:"〜だが",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Though the price is high, the quality is excellent.",ja:"価格は高いが、品質は素晴らしい。"},
 {en:"She joined the meeting, though she was very busy.",ja:"彼女はとても忙しかったが、会議に参加した。"}]},
{word:"even though",meaning:"〜だが",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Even though it was late, the team finished the report.",ja:"遅い時間だったが、チームは報告書を仕上げた。"}]},
{word:"when",meaning:"〜するとき",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Please turn off the lights when you leave the office.",ja:"オフィスを出るときは電気を消してください。"},
 {en:"When the report is ready, send it to the manager.",ja:"報告書ができたら、部長に送ってください。"}]},
{word:"if",meaning:"もし〜なら、〜かどうか",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"If the shipment is delayed, please notify the client.",ja:"もし出荷が遅れたら、顧客に知らせてください。"},
 {en:"Let me know if you can attend the seminar.",ja:"セミナーに参加できるかどうか教えてください。"}]},
{word:"unless",meaning:"〜しない限り",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"The order will ship today unless it is canceled.",ja:"取り消されない限り、その注文は本日発送される。"}]},
{word:"as soon as",meaning:"〜するとすぐに",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We'll notify you as soon as the item is back in stock.",ja:"商品が再入荷次第、すぐにお知らせします。"}]},
{word:"once",meaning:"〜するとすぐに",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Once the form is submitted, it cannot be changed.",ja:"いったんフォームを提出すると、変更できない。"}]},
{word:"whether",meaning:"〜であろうと、〜かどうか",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Please confirm whether you can attend the meeting.",ja:"会議に出席できるかどうかご確認ください。"}]},
{word:"whenever",meaning:"〜するときはいつでも",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Contact support whenever you have a problem.",ja:"問題があればいつでもサポートに連絡してください。"}]},
{word:"whereas",meaning:"〜であるのに対して",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Sales rose in the city, whereas they fell in rural areas.",ja:"都市部では売上が伸びたのに対し、地方では落ち込んだ。"}]},
{word:"even if",meaning:"たとえ〜でも",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We will proceed even if some members are absent.",ja:"たとえ一部のメンバーが欠席しても、私たちは進める。"}]},
{word:"in case of",meaning:"〜した場合に備えて",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"In case of fire, use the emergency exit.",ja:"火災の場合に備えて、非常口を使ってください。"},
 {en:"In case of rain, the event will be held indoors.",ja:"雨の場合に備えて、イベントは屋内で開催される。"}]},
{word:"as long as [do]",meaning:"〜する限り",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"You can stay as long as you follow the rules.",ja:"規則に従う限り、滞在してかまいません。"},
 {en:"As long as the budget allows, we will keep the program.",ja:"予算が許す限り、私たちはそのプログラムを続ける。"}]},
{word:"now that",meaning:"今は〜なので",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Now that the system is fixed, we can resume work.",ja:"システムが直ったので、作業を再開できる。"}]},
{word:"so that",meaning:"〜するために、〜できるように",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"We sent the file early so that you could review it.",ja:"あなたが確認できるように、私たちは早めにファイルを送った。"}]},
{word:"provided that",meaning:"〜するという条件で",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"The discount applies provided that you order in bulk.",ja:"大量に注文するという条件で、その割引が適用される。"}]},
{word:"given that",meaning:"〜を考慮すると",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"Given that demand is rising, we should increase production.",ja:"需要が高まっていることを考慮すると、生産を増やすべきだ。"},
 {en:"Given that he is new, his performance is impressive.",ja:"彼が新人であることを考慮すると、その成績は見事だ。"}]},
{word:"in the event that",meaning:"〜した場合、〜の場合には",pos:"接",level:"前置詞・接続詞",ex:[
 {en:"In the event that the system fails, contact support immediately.",ja:"システムが故障した場合には、すぐにサポートに連絡してください。"},
 {en:"In the event that you cannot attend, please let us know.",ja:"出席できない場合には、お知らせください。"}]},
{word:"before",meaning:"〜の前に（前）／〜する前に（接）",pos:"前接",level:"前置詞・接続詞",ex:[
 {en:"Please review the contract before you sign it.",ja:"署名する前に契約を確認してください。"}]},
{word:"after",meaning:"〜の後に（前）／〜した後に（接）",pos:"前接",level:"前置詞・接続詞",ex:[
 {en:"We will discuss the budget after the presentation ends.",ja:"プレゼンが終わった後に予算について話し合います。"}]},
{word:"until",meaning:"〜までずっと（前）／〜するまでずっと（接）",pos:"前接",level:"前置詞・接続詞",ex:[
 {en:"The offer is valid until the end of the month.",ja:"その特典は月末までずっと有効だ。"}]},
{word:"as",meaning:"〜として（前）／〜なので・〜するとき・〜するにつれて（接）",pos:"前接",level:"前置詞・接続詞",ex:[
 {en:"She works as a financial analyst.",ja:"彼女は財務アナリストとして働いている。"},
 {en:"As the deadline approached, the team worked faster.",ja:"締め切りが近づくにつれて、チームはより速く働いた。"}]},
{word:"since",meaning:"〜以来（前）／〜なので・〜して以来（接）",pos:"前接",level:"前置詞・接続詞",ex:[
 {en:"Since the system was updated, errors have decreased.",ja:"システムが更新されて以来、エラーは減少した。"}]},
{word:"therefore",meaning:"したがって",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The supplier was late; therefore, we found a new one.",ja:"供給業者が遅れた。したがって新しい業者を見つけた。"}]},
{word:"however",meaning:"しかしながら",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The plan is bold; however, it carries some risk.",ja:"その計画は大胆だ。しかしながら多少のリスクを伴う。"}]},
{word:"moreover",meaning:"その上",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The device is cheap; moreover, it is easy to use.",ja:"その機器は安い。その上、使いやすい。"}]},
{word:"furthermore",meaning:"さらに",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Sales grew; furthermore, costs were reduced.",ja:"売上が伸びた。さらにコストも削減された。"}]},
{word:"in addition",meaning:"加えて",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The hotel has a gym; in addition, parking is free.",ja:"そのホテルにはジムがある。加えて駐車も無料だ。"}]},
{word:"thus",meaning:"結果として",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Costs were cut; thus, profits increased.",ja:"コストが削減され、その結果、利益が増えた。"},
 {en:"The data was incomplete; thus, the report was delayed.",ja:"データが不完全だったため、報告書は遅れた。"}]},
{word:"as a result",meaning:"結果として",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Demand surged; as a result, prices increased.",ja:"需要が急増した。結果として価格が上がった。"}]},
{word:"meanwhile",meaning:"その間",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The team prepared the report; meanwhile, sales rose.",ja:"チームが報告書を準備していた。その間に売上が伸びた。"}]},
{word:"in contrast",meaning:"対照的に",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Sales fell in the city. In contrast, rural demand grew.",ja:"都市部では売上が落ちた。対照的に、地方の需要は伸びた。"},
 {en:"The old model was slow; in contrast, the new one is fast.",ja:"旧モデルは遅かったが、対照的に新モデルは速い。"}]},
{word:"in fact",meaning:"実際",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The plan seemed risky; in fact, it was very profitable.",ja:"その計画は危険に見えた。実際はとても利益が出た。"}]},
{word:"otherwise",meaning:"さもなければ",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Submit the form today; otherwise, you may miss the deadline.",ja:"今日フォームを提出しなさい。さもないと締め切りに間に合わない。"}]},
{word:"instead",meaning:"その代わり",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The store was closed, so we ordered online instead.",ja:"店が閉まっていたので、代わりにオンラインで注文した。"}]},
{word:"rather",meaning:"むしろ",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The problem is not the price but rather the quality.",ja:"問題は価格ではなく、むしろ品質だ。"},
 {en:"She would rather work from home than commute.",ja:"彼女は通勤するより、むしろ在宅で働きたい。"}]},
{word:"consequently",meaning:"結果として",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"Demand rose sharply, and consequently prices increased.",ja:"需要が急増し、結果的に価格が上がった。"},
 {en:"The supplier was late; consequently, production stopped.",ja:"供給業者が遅れ、結果として生産が止まった。"}]},
{word:"conversely",meaning:"逆に",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"City sales rose; conversely, rural sales fell.",ja:"都市の売上は伸びた。逆に地方の売上は落ちた。"}]},
{word:"namely",meaning:"即ち、具体的には",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"One factor stood out, namely the rising cost of materials.",ja:"一つの要因が際立っていた。すなわち材料費の上昇だ。"}]},
{word:"on the contrary",meaning:"それどころか",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"The plan was not a failure; on the contrary, it succeeded.",ja:"その計画は失敗ではなく、それどころか成功した。"},
 {en:"He wasn't upset; on the contrary, he seemed pleased.",ja:"彼は怒っていなかった。それどころか、喜んでいるようだった。"}]},
{word:"thereby",meaning:"それによって",pos:"副",level:"前置詞・接続詞",ex:[
 {en:"They automated the process, thereby reducing errors.",ja:"彼らは工程を自動化し、それによってミスを減らした。"}]},
/* ===== Lv.800 ===== */
{word:"remedy",meaning:"治療法",pos:"名",level:"Lv.800",ex:[
 {en:"The company offered a quick remedy for the software bug.",ja:"会社はそのソフトの不具合に対する迅速な解決策を提示した。"},
 {en:"There is no simple remedy for falling sales.",ja:"売上の落ち込みに簡単な解決策はない。"}]},
{word:"destined",meaning:"運命付けられた",pos:"形",level:"Lv.800",ex:[
 {en:"The startup seemed destined for success from the start.",ja:"そのスタートアップは最初から成功する運命にあるようだった。"},
 {en:"The plan was destined to fail without enough funding.",ja:"その計画は十分な資金がなければ失敗する運命だった。"}]},
{word:"ward",meaning:"病棟",pos:"名",level:"Lv.800",ex:[
 {en:"The patient was moved to the recovery ward.",ja:"その患者は回復病棟に移された。"},
 {en:"The children's ward was newly renovated.",ja:"小児病棟は新しく改装された。"}]},
{word:"provoke",meaning:"〜を怒らせる",pos:"動",level:"Lv.800",ex:[
 {en:"His rude comment provoked an angry response.",ja:"彼の失礼な発言は怒りの反応を引き起こした。"},
 {en:"The new tax provoked protests across the country.",ja:"新税は全国で抗議を引き起こした。"}]},
{word:"obscure",meaning:"ぼんやりとした",pos:"形",level:"Lv.800",ex:[
 {en:"The instructions were so obscure that no one understood them.",ja:"指示はあまりに不明瞭で誰も理解できなかった。"},
 {en:"He cited an obscure rule that few had heard of.",ja:"彼はほとんど誰も知らない曖昧な規則を引用した。"}]},
{word:"devise",meaning:"〜を工夫する",pos:"動",level:"Lv.800",ex:[
 {en:"The team devised a clever plan to cut costs.",ja:"チームはコストを削減する巧妙な計画を工夫した。"},
 {en:"She devised a new method for tracking shipments.",ja:"彼女は出荷を追跡する新しい方法を考案した。"}]},
{word:"adjacent",meaning:"近接の",pos:"形",level:"Lv.800",ex:[
 {en:"The warehouse is adjacent to the main factory.",ja:"その倉庫は本工場に隣接している。"},
 {en:"Our office is in the building adjacent to the station.",ja:"私たちのオフィスは駅に隣接するビルにある。"}]},
{word:"desperately",meaning:"必死に",pos:"副",level:"Lv.800",ex:[
 {en:"The company desperately needed new investors.",ja:"その会社は必死に新しい投資家を必要としていた。"},
 {en:"They worked desperately to meet the deadline.",ja:"彼らは締め切りに間に合わせようと必死に働いた。"}]},
{word:"accumulate",meaning:"〜を貯める",pos:"動",level:"Lv.800",ex:[
 {en:"Over the years, she accumulated valuable experience.",ja:"長年にわたり、彼女は貴重な経験を積み重ねた。"},
 {en:"Dust had accumulated on the old machines.",ja:"古い機械にほこりが積もっていた。"}]},
{word:"municipal",meaning:"都市の",pos:"形",level:"Lv.800",ex:[
 {en:"The municipal government approved the new park.",ja:"市当局は新しい公園を承認した。"},
 {en:"Municipal services include water and waste collection.",ja:"市のサービスには水道とごみ収集が含まれる。"}]},
{word:"speculation",meaning:"推測",pos:"名",level:"Lv.800",ex:[
 {en:"There was much speculation about the merger.",ja:"合併について多くの憶測があった。"},
 {en:"The report is based on facts, not speculation.",ja:"その報告は推測ではなく事実に基づいている。"}]},
{word:"complement",meaning:"補足物",pos:"名",level:"Lv.800",ex:[
 {en:"The new staff are a perfect complement to the team.",ja:"新しいスタッフはチームに最適な補完だ。"},
 {en:"Good design is a complement to good content.",ja:"良いデザインは良い内容を補完するものだ。"}]},
{word:"compliment",meaning:"賛辞",pos:"名",level:"Lv.800",ex:[
 {en:"The client paid us a nice compliment on the design.",ja:"顧客はデザインに対して素敵な賛辞をくれた。"},
 {en:"She received many compliments on her presentation.",ja:"彼女はプレゼンに多くの賛辞を受けた。"}]},
{word:"complimentary",meaning:"賞賛の",pos:"形",level:"Lv.800",ex:[
 {en:"The hotel offers a complimentary breakfast.",ja:"そのホテルは無料の朝食を提供する。"},
 {en:"He made several complimentary remarks about the report.",ja:"彼は報告書について称賛の言葉をいくつか述べた。"}]},
{word:"conceal",meaning:"〜を隠す",pos:"動",level:"Lv.800",ex:[
 {en:"The company was accused of concealing the defect.",ja:"その会社は欠陥を隠したと非難された。"},
 {en:"She could not conceal her disappointment.",ja:"彼女は失望を隠せなかった。"}]},
{word:"unity",meaning:"統一性",pos:"名",level:"Lv.800",ex:[
 {en:"Team unity is essential for the project's success.",ja:"チームの結束はプロジェクト成功に不可欠だ。"},
 {en:"The design lacks unity between its sections.",ja:"そのデザインは各部分の統一性に欠ける。"}]},
{word:"opt",meaning:"選ぶ",pos:"動",level:"Lv.800",ex:[
 {en:"Many customers opt for the cheaper plan.",ja:"多くの顧客は安いプランを選ぶ。"},
 {en:"She opted to work from home on Fridays.",ja:"彼女は金曜に在宅勤務を選んだ。"}]},
{word:"reassure",meaning:"〜に自信を取り戻させる",pos:"動",level:"Lv.800",ex:[
 {en:"The manager reassured the staff about job security.",ja:"部長は雇用の安定についてスタッフを安心させた。"},
 {en:"He reassured the client that the order would arrive on time.",ja:"彼は注文が時間どおり届くと顧客を安心させた。"}]},
{word:"comprehension",meaning:"包含",pos:"名",level:"Lv.800",ex:[
 {en:"The test measures reading comprehension.",ja:"そのテストは読解力（理解）を測る。"},
 {en:"The topic was beyond his comprehension.",ja:"その話題は彼の理解を超えていた。"}]},
{word:"comprehensible",meaning:"理解できる",pos:"形",level:"Lv.800",ex:[
 {en:"The manual should be comprehensible to new users.",ja:"そのマニュアルは新規ユーザーに理解できるものであるべきだ。"},
 {en:"She explained the rules in a comprehensible way.",ja:"彼女は規則を理解しやすく説明した。"}]},
{word:"bureau",meaning:"事務局",pos:"名",level:"Lv.800",ex:[
 {en:"He works at the federal statistics bureau.",ja:"彼は連邦統計局で働いている。"},
 {en:"The travel bureau arranged the whole trip.",ja:"その旅行事務所が旅行全体を手配した。"}]},
{word:"penetrate",meaning:"貫通する",pos:"動",level:"Lv.800",ex:[
 {en:"The company struggled to penetrate the overseas market.",ja:"その会社は海外市場への参入に苦労した。"},
 {en:"Water had penetrated the packaging.",ja:"水が包装を貫通していた。"}]},
{word:"restructure",meaning:"〜を再構成する",pos:"動",level:"Lv.800",ex:[
 {en:"The firm decided to restructure its sales division.",ja:"その会社は営業部門を再編することにした。"},
 {en:"After the loss, they restructured the entire company.",ja:"損失の後、彼らは会社全体を再編した。"}]},
{word:"jeopardy",meaning:"危険",pos:"名",level:"Lv.800",ex:[
 {en:"The delay put the whole project in jeopardy.",ja:"その遅延はプロジェクト全体を危険にさらした。"},
 {en:"His job was in jeopardy after the mistake.",ja:"そのミスの後、彼の仕事は危うくなった。"}]},
{word:"jeopardous",meaning:"危険な",pos:"形",level:"Lv.800",ex:[
 {en:"Ignoring safety rules is a jeopardous decision.",ja:"安全規則を無視するのは危険な決断だ。"},
 {en:"The plan was too jeopardous to approve.",ja:"その計画は承認するには危険すぎた。"}]},
{word:"jeopardize",meaning:"〜を危険に晒す",pos:"動",level:"Lv.800",ex:[
 {en:"Missing the deadline could jeopardize the contract.",ja:"締め切りを逃すと契約を危険にさらしかねない。"},
 {en:"Poor quality may jeopardize the company's reputation.",ja:"質の低さは会社の評判を危険にさらすかもしれない。"}]},
{word:"likewise",meaning:"同様に",pos:"副",level:"Lv.800",ex:[
 {en:"The senior staff arrived early, and the interns did likewise.",ja:"上級スタッフは早く来て、インターンも同様にした。"},
 {en:"Sales rose in Asia; likewise, profits increased in Europe.",ja:"アジアで売上が伸び、同様にヨーロッパでも利益が増えた。"}]},
{word:"presume",meaning:"〜を推定する",pos:"動",level:"Lv.800",ex:[
 {en:"We presume the shipment will arrive on Monday.",ja:"私たちは出荷が月曜に届くと推定している。"},
 {en:"He was presumed to be the best candidate.",ja:"彼は最良の候補だと推定された。"}]},
{word:"deserted",meaning:"寂れた",pos:"形",level:"Lv.800",ex:[
 {en:"The streets were deserted after the factory closed.",ja:"工場が閉鎖された後、通りは寂れていた。"},
 {en:"By midnight, the office was completely deserted.",ja:"真夜中までに、オフィスは完全に人気がなくなった。"}]},
{word:"flourish",meaning:"繁栄する",pos:"動",level:"Lv.800",ex:[
 {en:"The business flourished after the new manager arrived.",ja:"新しい部長が来てから事業は繁栄した。"},
 {en:"Small shops flourish in this lively district.",ja:"この活気ある地区では小さな店が繁盛している。"}]},
{word:"prosper",meaning:"繁栄する",pos:"動",level:"Lv.800",ex:[
 {en:"The town prospered thanks to the new railway.",ja:"その町は新しい鉄道のおかげで繁栄した。"},
 {en:"Companies that innovate tend to prosper.",ja:"革新する企業は繁栄する傾向がある。"}]},
{word:"prosperity",meaning:"繁栄",pos:"名",level:"Lv.800",ex:[
 {en:"The region enjoyed years of economic prosperity.",ja:"その地域は何年もの経済的繁栄を享受した。"},
 {en:"Trade brought prosperity to the city.",ja:"貿易が都市に繁栄をもたらした。"}]},
{word:"prolong",meaning:"〜を長引かせる",pos:"動",level:"Lv.800",ex:[
 {en:"Delays prolonged the negotiation for months.",ja:"遅延が交渉を数か月長引かせた。"},
 {en:"They prolonged the warranty by another year.",ja:"彼らは保証をさらに1年延長した。"}]},
{word:"prolonged",meaning:"長引く",pos:"形",level:"Lv.800",ex:[
 {en:"A prolonged strike disrupted production.",ja:"長引くストライキが生産を妨げた。"},
 {en:"The prolonged delay frustrated the customers.",ja:"長引く遅延が顧客を苛立たせた。"}]},
{word:"thrive",meaning:"栄える",pos:"動",level:"Lv.800",ex:[
 {en:"The startup thrived in its first year.",ja:"そのスタートアップは初年度に大いに発展した。"},
 {en:"Plants thrive in warm, humid conditions.",ja:"植物は暖かく湿った環境でよく育つ。"}]},
{word:"coordinative",meaning:"同等の",pos:"形",level:"Lv.800",ex:[
 {en:"The two teams formed a coordinative relationship.",ja:"2つのチームは協調的な関係を築いた。"},
 {en:"A coordinative approach improved efficiency.",ja:"協調的な取り組みが効率を高めた。"}]},
{word:"amid",meaning:"〜の真ん中に",pos:"前",level:"Lv.800",ex:[
 {en:"The CEO resigned amid growing criticism.",ja:"CEOは高まる批判の中で辞任した。"},
 {en:"Sales fell amid the economic downturn.",ja:"景気後退の中で売上が落ちた。"}]},
{word:"contemplate",meaning:"〜を熟考する",pos:"動",level:"Lv.800",ex:[
 {en:"The board is contemplating a major expansion.",ja:"役員会は大規模な拡張を熟考している。"},
 {en:"She contemplated quitting her job.",ja:"彼女は仕事を辞めることを熟考した。"}]},
{word:"forthcoming",meaning:"今度の",pos:"形",level:"Lv.800",ex:[
 {en:"Details about the forthcoming product will be released soon.",ja:"来たる製品の詳細はまもなく公開される。"},
 {en:"The forthcoming report will cover last quarter.",ja:"今度の報告書は前四半期を扱う。"}]},
{word:"endeavor",meaning:"努力する",pos:"動",level:"Lv.800",ex:[
 {en:"We endeavor to deliver every order on time.",ja:"私たちはすべての注文を時間どおり届けるよう努力している。"},
 {en:"She endeavored to improve customer satisfaction.",ja:"彼女は顧客満足を高めようと努力した。"}]},
{word:"compile",meaning:"まとめる",pos:"動",level:"Lv.800",ex:[
 {en:"He compiled the sales data into a single report.",ja:"彼は売上データを1つの報告書にまとめた。"},
 {en:"The team compiled a list of potential clients.",ja:"チームは見込み客のリストをまとめた。"}]},
{word:"anonymous",meaning:"匿名の",pos:"形",level:"Lv.800",ex:[
 {en:"The survey responses were completely anonymous.",ja:"そのアンケートの回答は完全に匿名だった。"},
 {en:"An anonymous tip led to the investigation.",ja:"匿名の通報が調査につながった。"}]},
{word:"attain",meaning:"〜を達成する",pos:"動",level:"Lv.800",ex:[
 {en:"The team attained its quarterly goal early.",ja:"チームは四半期目標を早めに達成した。"},
 {en:"Few people attain such expertise.",ja:"そのような専門性に達する人はほとんどいない。"}]},
{word:"consolidate",meaning:"〜を統合する",pos:"動",level:"Lv.800",ex:[
 {en:"The company consolidated its three offices into one.",ja:"その会社は3つのオフィスを1つに統合した。"},
 {en:"They consolidated their debts into a single loan.",ja:"彼らは借金を1つのローンに統合した。"}]},
{word:"consolidation",meaning:"合併",pos:"名",level:"Lv.800",ex:[
 {en:"The consolidation of the two firms saved costs.",ja:"2社の統合はコストを節約した。"},
 {en:"Industry consolidation reduced the number of suppliers.",ja:"業界の統合で供給業者の数が減った。"}]},
{word:"complication",meaning:"混乱",pos:"名",level:"Lv.800",ex:[
 {en:"A legal complication delayed the deal.",ja:"法的な複雑さが取引を遅らせた。"},
 {en:"We solved the problem without further complications.",ja:"私たちはさらなる問題なくその問題を解決した。"}]},
{word:"directory",meaning:"人名録",pos:"名",level:"Lv.800",ex:[
 {en:"Her contact is listed in the company directory.",ja:"彼女の連絡先は会社の名簿に載っている。"},
 {en:"Please update your details in the staff directory.",ja:"スタッフ名簿の情報を更新してください。"}]},
{word:"spouse",meaning:"配偶者",pos:"名",level:"Lv.800",ex:[
 {en:"Employees may add a spouse to the insurance plan.",ja:"従業員は保険プランに配偶者を追加できる。"},
 {en:"Each guest may bring a spouse to the event.",ja:"各ゲストは配偶者をイベントに同伴できる。"}]},
{word:"circulation",meaning:"循環",pos:"名",level:"Lv.800",ex:[
 {en:"The magazine has a wide circulation.",ja:"その雑誌は広い発行部数を持つ。"},
 {en:"Good air circulation keeps the office comfortable.",ja:"良い空気の循環がオフィスを快適に保つ。"}]},
{word:"exceptional",meaning:"例外の",pos:"形",level:"Lv.800",ex:[
 {en:"She showed exceptional skill in negotiation.",ja:"彼女は交渉で並外れた技能を見せた。"},
 {en:"The product received exceptional reviews.",ja:"その製品は並外れた評価を受けた。"}]},
{word:"inherent",meaning:"本来の",pos:"形",level:"Lv.800",ex:[
 {en:"Every investment carries an inherent risk.",ja:"あらゆる投資には本来のリスクが伴う。"},
 {en:"Flexibility is inherent in our work culture.",ja:"柔軟性は私たちの仕事文化に本来備わっている。"}]},
{word:"outbreak",meaning:"勃発",pos:"名",level:"Lv.800",ex:[
 {en:"The factory closed during the outbreak of the illness.",ja:"その工場は病気の流行中に閉鎖された。"},
 {en:"An outbreak of complaints followed the change.",ja:"その変更の後、苦情が噴出した。"}]},
{word:"terrific",meaning:"素晴らしい",pos:"形",level:"Lv.800",ex:[
 {en:"The team did a terrific job on the launch.",ja:"チームは発売で素晴らしい仕事をした。"},
 {en:"Sales were terrific during the holiday season.",ja:"休暇シーズンの売上は素晴らしかった。"}]},
{word:"enroll",meaning:"〜を登録する",pos:"動",level:"Lv.800",ex:[
 {en:"Over a hundred people enrolled in the course.",ja:"100人以上がそのコースに登録した。"},
 {en:"You can enroll in the program online.",ja:"そのプログラムにはオンラインで登録できる。"}]},
{word:"toll",meaning:"通行料金",pos:"名",level:"Lv.800",ex:[
 {en:"Drivers must pay a toll to use the bridge.",ja:"運転手は橋を使うのに通行料を払わねばならない。"},
 {en:"The new highway has an electronic toll system.",ja:"新しい高速道路には電子料金システムがある。"}]},
{word:"linger",meaning:"ぐずぐずする",pos:"動",level:"Lv.800",ex:[
 {en:"A few customers lingered after the store closed.",ja:"店が閉まった後も数人の客が残っていた。"},
 {en:"Doubts about the plan lingered for weeks.",ja:"その計画への疑念が何週間も残った。"}]},
{word:"oversee",meaning:"〜を監督する",pos:"動",level:"Lv.800",ex:[
 {en:"She oversees the entire marketing department.",ja:"彼女はマーケティング部門全体を監督している。"},
 {en:"A manager was hired to oversee the project.",ja:"プロジェクトを監督するため部長が雇われた。"}]},
{word:"fatal",meaning:"致命的な",pos:"形",level:"Lv.800",ex:[
 {en:"A fatal error crashed the whole system.",ja:"致命的なエラーがシステム全体をクラッシュさせた。"},
 {en:"Ignoring the warning proved fatal to the deal.",ja:"警告を無視したことが取引にとって致命的だった。"}]},
{word:"notify",meaning:"〜を通知する",pos:"動",level:"Lv.800",ex:[
 {en:"Please notify us of any change of address.",ja:"住所の変更があればお知らせください。"},
 {en:"Customers were notified about the delay by email.",ja:"顧客はメールで遅延を通知された。"}]},
{word:"dreadful",meaning:"恐ろしい",pos:"形",level:"Lv.800",ex:[
 {en:"The weather was dreadful during the conference.",ja:"会議の間、天気はひどかった。"},
 {en:"We apologized for the dreadful service.",ja:"私たちはひどいサービスをお詫びした。"}]},
{word:"interference",meaning:"干渉",pos:"名",level:"Lv.800",ex:[
 {en:"He completed the task without any interference.",ja:"彼は何の干渉もなくその作業を終えた。"},
 {en:"Government interference slowed the project.",ja:"政府の干渉がプロジェクトを遅らせた。"}]},
{word:"allegedly",meaning:"申立てによると",pos:"副",level:"Lv.800",ex:[
 {en:"The manager allegedly approved the payment.",ja:"部長は申し立てによるとその支払いを承認した。"},
 {en:"The product allegedly caused the malfunction.",ja:"その製品は伝えられるところでは故障を引き起こした。"}]},
{word:"contradiction",meaning:"矛盾",pos:"名",level:"Lv.800",ex:[
 {en:"There is a contradiction between the two reports.",ja:"2つの報告書の間に矛盾がある。"},
 {en:"His statement was a contradiction of the earlier claim.",ja:"彼の発言は以前の主張との矛盾だった。"}]},
{word:"inconsistent",meaning:"矛盾する",pos:"形",level:"Lv.800",ex:[
 {en:"The data was inconsistent with the forecast.",ja:"そのデータは予測と矛盾していた。"},
 {en:"His explanation was inconsistent and confusing.",ja:"彼の説明は一貫性がなく分かりにくかった。"}]},
{word:"implicit",meaning:"暗黙の",pos:"形",level:"Lv.800",ex:[
 {en:"There was an implicit agreement between the partners.",ja:"パートナー間に暗黙の合意があった。"},
 {en:"Her silence gave implicit approval.",ja:"彼女の沈黙は暗黙の承認を与えた。"}]},
{word:"constrain",meaning:"〜を強いる",pos:"動",level:"Lv.800",ex:[
 {en:"A tight budget constrained the team's options.",ja:"厳しい予算がチームの選択肢を制約した。"},
 {en:"Limited time constrained what they could achieve.",ja:"限られた時間が達成できることを制約した。"}]},
{word:"constrainedly",meaning:"強いられて",pos:"副",level:"Lv.800",ex:[
 {en:"He agreed only constrainedly, under pressure from above.",ja:"彼は上からの圧力で、しぶしぶ（強いられて）同意したにすぎない。"},
 {en:"She smiled constrainedly during the tense meeting.",ja:"彼女は緊張した会議の間、ぎこちなく微笑んだ。"}]},
{word:"vow",meaning:"誓約",pos:"名",level:"Lv.800",ex:[
 {en:"The company made a vow to reduce waste.",ja:"その会社は廃棄物を減らすと誓約した。"},
 {en:"He kept his vow to improve customer service.",ja:"彼は顧客サービスを改善するという誓いを守った。"}]},
{word:"multiply",meaning:"〜を掛け算する",pos:"動",level:"Lv.800",ex:[
 {en:"Multiply the unit price by the quantity.",ja:"単価に数量を掛けなさい。"},
 {en:"Their profits multiplied after the expansion.",ja:"拡張の後、彼らの利益は何倍にも増えた。"}]},
{word:"restraint",meaning:"抑制",pos:"名",level:"Lv.800",ex:[
 {en:"The board urged restraint in spending.",ja:"役員会は支出の抑制を求めた。"},
 {en:"She showed great restraint during the dispute.",ja:"彼女は争いの間、大いに自制を見せた。"}]},
{word:"rigid",meaning:"硬直した",pos:"形",level:"Lv.800",ex:[
 {en:"The company has rigid rules about working hours.",ja:"その会社は労働時間について硬直した規則を持つ。"},
 {en:"His rigid approach left no room for new ideas.",ja:"彼の硬直した手法は新しいアイデアの余地を残さなかった。"}]},
{word:"suburban",meaning:"郊外の",pos:"形",level:"Lv.800",ex:[
 {en:"They opened a new store in a suburban area.",ja:"彼らは郊外に新しい店を開いた。"},
 {en:"Many staff commute from suburban towns.",ja:"多くのスタッフが郊外の町から通勤している。"}]},
{word:"accusation",meaning:"告発",pos:"名",level:"Lv.800",ex:[
 {en:"The accusation of fraud damaged the firm's image.",ja:"詐欺の告発が会社のイメージを傷つけた。"},
 {en:"He denied the accusation completely.",ja:"彼はその告発を完全に否定した。"}]},
{word:"visitant",meaning:"幽霊",pos:"名",level:"Lv.800",ex:[
 {en:"Local legends speak of a visitant haunting the old mill.",ja:"地元の伝説は古い製粉所に出る幽霊（訪問者）について語る。"},
 {en:"The story features a mysterious visitant.",ja:"その物語は謎の訪問者（幽霊）を描いている。"}]},
{word:"fertility",meaning:"肥沃",pos:"名",level:"Lv.800",ex:[
 {en:"The soil's fertility made the region ideal for farming.",ja:"土壌の肥沃さがその地域を農業に理想的にした。"},
 {en:"Fertilizers are used to improve soil fertility.",ja:"肥料は土壌の肥沃さを高めるために使われる。"}]},
{word:"abolish",meaning:"廃止する",pos:"動",level:"Lv.800",ex:[
 {en:"The company abolished its outdated dress code.",ja:"その会社は時代遅れの服装規定を廃止した。"},
 {en:"The fee was abolished after many complaints.",ja:"多くの苦情の後、その料金は廃止された。"}]},
{word:"scrutiny",meaning:"精密な調査",pos:"名",level:"Lv.800",ex:[
 {en:"The budget came under close scrutiny.",ja:"その予算は綿密な調査の対象となった。"},
 {en:"Every contract undergoes careful scrutiny.",ja:"すべての契約は入念な精査を受ける。"}]},
{word:"discard",meaning:"〜を破棄する",pos:"動",level:"Lv.800",ex:[
 {en:"Please discard any outdated documents.",ja:"古い書類はすべて破棄してください。"},
 {en:"They discarded the plan after the test failed.",ja:"テストが失敗した後、彼らはその計画を破棄した。"}]},
{word:"retrieve",meaning:"〜を取り戻す",pos:"動",level:"Lv.800",ex:[
 {en:"She retrieved the lost file from the backup.",ja:"彼女はバックアップから失われたファイルを取り戻した。"},
 {en:"It took hours to retrieve the missing data.",ja:"失われたデータを取り戻すのに数時間かかった。"}]},
{word:"instrumental",meaning:"役立つ",pos:"形",level:"Lv.800",ex:[
 {en:"She was instrumental in closing the deal.",ja:"彼女はその取引をまとめるのに重要な役割を果たした。"},
 {en:"Technology was instrumental to their success.",ja:"技術は彼らの成功に役立った。"}]},
{word:"incorrect",meaning:"不正確な",pos:"形",level:"Lv.800",ex:[
 {en:"The invoice contained an incorrect amount.",ja:"その請求書には不正確な金額が含まれていた。"},
 {en:"Please fix any incorrect entries in the form.",ja:"用紙の不正確な記入を直してください。"}]},
{word:"consecutive",meaning:"連続した",pos:"形",level:"Lv.800",ex:[
 {en:"Sales grew for five consecutive months.",ja:"売上は5か月連続で伸びた。"},
 {en:"He won the award for three consecutive years.",ja:"彼は3年連続でその賞を受賞した。"}]},
{word:"adequately",meaning:"適切に",pos:"副",level:"Lv.800",ex:[
 {en:"The staff were adequately trained for the task.",ja:"スタッフはその作業のために適切に訓練された。"},
 {en:"Make sure the room is adequately ventilated.",ja:"部屋が適切に換気されていることを確認しなさい。"}]},
{word:"skeptical",meaning:"懐疑的な",pos:"形",level:"Lv.800",ex:[
 {en:"Investors were skeptical about the forecast.",ja:"投資家はその予測に懐疑的だった。"},
 {en:"She remained skeptical of the new method.",ja:"彼女は新しい方法に懐疑的なままだった。"}]},
{word:"devastating",meaning:"壊滅的な",pos:"形",level:"Lv.800",ex:[
 {en:"The recall had a devastating effect on profits.",ja:"リコールは利益に壊滅的な影響を与えた。"},
 {en:"The flood caused devastating damage to the warehouse.",ja:"洪水は倉庫に壊滅的な損害を与えた。"}]},
{word:"induction",meaning:"帰納法",pos:"名",level:"Lv.800",ex:[
 {en:"The argument relies on induction from many examples.",ja:"その論は多くの例からの帰納に依拠している。"},
 {en:"By induction, they concluded the rule applied to all cases.",ja:"帰納によって、彼らはその規則が全ケースに当てはまると結論づけた。"}]},
{word:"hail",meaning:"雹",pos:"名",level:"Lv.800",ex:[
 {en:"Hail damaged several cars in the parking lot.",ja:"雹が駐車場の数台の車を傷つけた。"},
 {en:"The forecast warned of hail in the afternoon.",ja:"予報は午後の雹に注意を促した。"}]},
{word:"embark",meaning:"搭乗する",pos:"動",level:"Lv.800",ex:[
 {en:"Passengers began to embark at gate five.",ja:"乗客は5番ゲートで搭乗し始めた。"},
 {en:"We embarked on the ferry early in the morning.",ja:"私たちは早朝にフェリーに乗り込んだ。"}]},
{word:"embark on",meaning:"〜に乗り出す",pos:"熟",level:"Lv.800",ex:[
 {en:"The firm embarked on an ambitious expansion plan.",ja:"その会社は野心的な拡大計画に乗り出した。"},
 {en:"She embarked on a new career in finance.",ja:"彼女は金融の新しいキャリアに乗り出した。"}]},
{word:"juvenile",meaning:"少年少女",pos:"名",level:"Lv.800",ex:[
 {en:"The program supports juveniles from low-income families.",ja:"そのプログラムは低所得家庭の少年少女を支援する。"},
 {en:"The book section for juveniles is on the second floor.",ja:"少年少女向けの本のコーナーは2階にある。"}]},
{word:"lengthy",meaning:"長々しい",pos:"形",level:"Lv.800",ex:[
 {en:"After a lengthy discussion, the board approved the plan.",ja:"長々しい議論の末、役員会は計画を承認した。"},
 {en:"The application process was lengthy and complicated.",ja:"申請手続きは長たらしく複雑だった。"}]},
{word:"affordable",meaning:"入手可能な",pos:"形",level:"Lv.800",ex:[
 {en:"The store offers stylish furniture at affordable prices.",ja:"その店は手頃な価格でおしゃれな家具を提供する。"},
 {en:"We need an affordable solution for small businesses.",ja:"中小企業向けの手頃な解決策が必要だ。"}]},
{word:"coordination",meaning:"調整",pos:"名",level:"Lv.800",ex:[
 {en:"Good coordination between teams sped up the project.",ja:"チーム間の良い調整がプロジェクトを加速させた。"},
 {en:"The event required careful coordination of many staff.",ja:"そのイベントは多くのスタッフの入念な調整を要した。"}]},
{word:"reside",meaning:"住む",pos:"動",level:"Lv.800",ex:[
 {en:"Most of our customers reside in urban areas.",ja:"当社の顧客の多くは都市部に住んでいる。"},
 {en:"The right to decide resides with the board.",ja:"決定権は役員会にある。"}]},
{word:"managerial",meaning:"経営者の",pos:"形",level:"Lv.800",ex:[
 {en:"She has strong managerial skills.",ja:"彼女は優れた管理能力を持っている。"},
 {en:"The role involves managerial responsibilities.",ja:"その職には管理職としての責任が伴う。"}]},
{word:"appraisal",meaning:"評価",pos:"名",level:"Lv.800",ex:[
 {en:"Employees receive a performance appraisal each year.",ja:"従業員は毎年、業績評価を受ける。"},
 {en:"The property appraisal came in higher than expected.",ja:"不動産の査定は予想より高かった。"}]},
{word:"deteriorate",meaning:"〜を悪化させる",pos:"動",level:"Lv.800",ex:[
 {en:"Customer service began to deteriorate after the layoffs.",ja:"解雇の後、顧客サービスは悪化し始めた。"},
 {en:"The equipment will deteriorate without maintenance.",ja:"整備しないと機器は劣化する。"}]},
{word:"expire",meaning:"失効する",pos:"動",level:"Lv.800",ex:[
 {en:"Your membership will expire at the end of March.",ja:"あなたの会員資格は3月末に失効する。"},
 {en:"The coupon expires in two weeks.",ja:"そのクーポンは2週間で期限が切れる。"}]},
{word:"optimism",meaning:"楽観主義",pos:"名",level:"Lv.800",ex:[
 {en:"There was cautious optimism about the recovery.",ja:"回復について慎重な楽観論があった。"},
 {en:"Her optimism kept the team motivated.",ja:"彼女の楽観主義はチームのやる気を保った。"}]},
{word:"staircase",meaning:"階段",pos:"名",level:"Lv.800",ex:[
 {en:"The emergency staircase is at the end of the hall.",ja:"非常階段は廊下の端にある。"},
 {en:"A grand staircase led to the lobby.",ja:"立派な階段がロビーへと続いていた。"}]},
{word:"decisive",meaning:"決定的な",pos:"形",level:"Lv.800",ex:[
 {en:"The CEO took decisive action to cut losses.",ja:"CEOは損失を抑えるため断固たる行動を取った。"},
 {en:"Her vote was decisive in the final outcome.",ja:"彼女の一票が最終結果を決定づけた。"}]},
{word:"bulb",meaning:"球根",pos:"名",level:"Lv.800",ex:[
 {en:"Plant the bulbs in autumn for spring flowers.",ja:"春の花のために秋に球根を植えなさい。"},
 {en:"The light bulb needs to be replaced.",ja:"その電球は交換が必要だ。"}]},
{word:"bilateral",meaning:"双務的な",pos:"形",level:"Lv.800",ex:[
 {en:"The two firms signed a bilateral agreement.",ja:"2社は二者間（双務的）協定を結んだ。"},
 {en:"Bilateral talks resumed after a long break.",ja:"二国間協議が長い中断の後に再開した。"}]},
{word:"refuge",meaning:"避難",pos:"名",level:"Lv.800",ex:[
 {en:"The shelter offers refuge during storms.",ja:"その避難所は嵐の間、避難場所を提供する。"},
 {en:"They sought refuge from the heavy rain.",ja:"彼らは大雨からの避難を求めた。"}]},
{word:"nominal",meaning:"名目上の",pos:"形",level:"Lv.800",ex:[
 {en:"He is the nominal head, but others make decisions.",ja:"彼は名目上の長で、決定は他の者が下す。"},
 {en:"The service is available for a nominal fee.",ja:"そのサービスはわずかな（名目上の）料金で利用できる。"}]},
{word:"compulsory",meaning:"強制的な",pos:"形",level:"Lv.800",ex:[
 {en:"Safety training is compulsory for all staff.",ja:"安全研修は全スタッフに必須だ。"},
 {en:"Attendance at the meeting is compulsory.",ja:"その会議への出席は義務だ。"}]},
{word:"principally",meaning:"主として",pos:"副",level:"Lv.800",ex:[
 {en:"The budget is principally used for research.",ja:"その予算は主として研究に使われる。"},
 {en:"The firm operates principally in Asia.",ja:"その会社は主としてアジアで事業を行う。"}]},
{word:"stationary",meaning:"静止した",pos:"形",level:"Lv.800",ex:[
 {en:"Keep the equipment stationary while it is running.",ja:"稼働中は機器を動かさないように。"},
 {en:"Traffic was stationary for over an hour.",ja:"交通は1時間以上動かなかった。"}]},
{word:"brew",meaning:"醸造する",pos:"動",level:"Lv.800",ex:[
 {en:"The company brews craft beer for local bars.",ja:"その会社は地元のバー向けにクラフトビールを醸造する。"},
 {en:"Trouble was brewing within the department.",ja:"部署内で問題が起こりつつあった。"}]},
{word:"formidable",meaning:"恐るべき",pos:"形",level:"Lv.800",ex:[
 {en:"They face a formidable competitor in the market.",ja:"彼らは市場で恐るべき競合に直面している。"},
 {en:"She has a formidable reputation in the industry.",ja:"彼女は業界で一目置かれる評判を持つ。"}]},
{word:"profitability",meaning:"採算性",pos:"名",level:"Lv.800",ex:[
 {en:"The new line improved the company's profitability.",ja:"新ラインは会社の採算性を改善した。"},
 {en:"They questioned the profitability of the project.",ja:"彼らはそのプロジェクトの採算性を疑問視した。"}]},
{word:"infer",meaning:"〜を推論する",pos:"動",level:"Lv.800",ex:[
 {en:"From the data, we can infer a clear trend.",ja:"データから明確な傾向を推論できる。"},
 {en:"She inferred that the deal had fallen through.",ja:"彼女は取引が流れたと推測した。"}]},
{word:"vigorous",meaning:"精力的な",pos:"形",level:"Lv.800",ex:[
 {en:"The company launched a vigorous marketing campaign.",ja:"会社は精力的なマーケティングキャンペーンを始めた。"},
 {en:"He is a vigorous supporter of the new policy.",ja:"彼は新方針の精力的な支持者だ。"}]},
{word:"prestigious",meaning:"名声のある",pos:"形",level:"Lv.800",ex:[
 {en:"She won a prestigious award for her research.",ja:"彼女は研究で名誉ある賞を受賞した。"},
 {en:"The firm is located in a prestigious district.",ja:"その会社は名声ある地区にある。"}]},
{word:"comparatively",meaning:"かなり",pos:"副",level:"Lv.800",ex:[
 {en:"The new model is comparatively cheap.",ja:"新モデルは比較的安い。"},
 {en:"Sales were comparatively stable this year.",ja:"今年の売上は比較的安定していた。"}]},
{word:"comparably",meaning:"比較できるほどに",pos:"副",level:"Lv.800",ex:[
 {en:"The two suppliers are comparably priced.",ja:"2つの供給業者は同程度の価格だ。"},
 {en:"Both plans perform comparably well.",ja:"どちらのプランも同程度にうまく機能する。"}]},
{word:"contingency",meaning:"偶発性",pos:"名",level:"Lv.800",ex:[
 {en:"The company has a contingency plan for emergencies.",ja:"会社は緊急時の不測事態対応計画を持っている。"},
 {en:"We set aside funds for any contingency.",ja:"私たちはあらゆる不測の事態に備えて資金を確保した。"}]},
{word:"inquire",meaning:"〜を尋ねる",pos:"動",level:"Lv.800",ex:[
 {en:"She called to inquire about the job opening.",ja:"彼女は求人について尋ねるため電話した。"},
 {en:"Please inquire at the front desk for details.",ja:"詳細はフロントでお尋ねください。"}]},
{word:"preside",meaning:"司会をする",pos:"動",level:"Lv.800",ex:[
 {en:"The chairperson will preside over the meeting.",ja:"議長がその会議の司会を務める。"},
 {en:"She presided at the annual conference.",ja:"彼女は年次会議の議長を務めた。"}]},
{word:"alley",meaning:"路地",pos:"名",level:"Lv.800",ex:[
 {en:"The shop is in a narrow alley behind the station.",ja:"その店は駅裏の狭い路地にある。"},
 {en:"Deliveries are made through the back alley.",ja:"配達は裏の路地を通して行われる。"}]},
{word:"viability",meaning:"生活力",pos:"名",level:"Lv.800",ex:[
 {en:"They studied the viability of the new product.",ja:"彼らは新製品の実現可能性を検討した。"},
 {en:"The plan's financial viability is in doubt.",ja:"その計画の財務的な実現可能性は疑わしい。"}]},
{word:"imagery",meaning:"像",pos:"名",level:"Lv.800",ex:[
 {en:"The ad uses powerful imagery to attract buyers.",ja:"その広告は買い手を引き付ける強力なイメージを使う。"},
 {en:"The report was full of vivid imagery.",ja:"その報告は生き生きとした描写に満ちていた。"}]},
{word:"gratitude",meaning:"感謝",pos:"名",level:"Lv.800",ex:[
 {en:"She expressed her gratitude to the whole team.",ja:"彼女はチーム全体に感謝を表した。"},
 {en:"As a token of gratitude, they sent a gift.",ja:"感謝のしるしとして、彼らは贈り物を送った。"}]},
{word:"precaution",meaning:"用心",pos:"名",level:"Lv.800",ex:[
 {en:"Workers must take precautions against accidents.",ja:"作業員は事故に対する用心（対策）を講じなければならない。"},
 {en:"As a precaution, the data was backed up twice.",ja:"用心のため、データは二重にバックアップされた。"}]},
{word:"disregard",meaning:"無視する",pos:"動",level:"Lv.800",ex:[
 {en:"He disregarded the safety warnings.",ja:"彼は安全警告を無視した。"},
 {en:"Please disregard the previous email.",ja:"前のメールは無視してください。"}]},
{word:"deduct",meaning:"差し引く",pos:"動",level:"Lv.800",ex:[
 {en:"Taxes are deducted from your salary automatically.",ja:"税金は給料から自動的に差し引かれる。"},
 {en:"The store deducted ten percent from the price.",ja:"店は価格から10％を差し引いた。"}]},
{word:"clearance",meaning:"掃除",pos:"名",level:"Lv.800",ex:[
 {en:"The items are on sale during the clearance event.",ja:"それらの品は在庫一掃セールで割引中だ。"},
 {en:"Visitors need security clearance to enter.",ja:"訪問者は入場に保安許可が必要だ。"}]},
{word:"responsive",meaning:"敏感な",pos:"形",level:"Lv.800",ex:[
 {en:"The support team is quick and responsive.",ja:"サポートチームは迅速で反応が良い。"},
 {en:"A responsive website adjusts to any screen.",ja:"レスポンシブなサイトはどんな画面にも適応する。"}]},
{word:"potent",meaning:"有力な",pos:"形",level:"Lv.800",ex:[
 {en:"The ad campaign was a potent driver of sales.",ja:"その広告キャンペーンは売上の強力な原動力だった。"},
 {en:"Coffee is a potent stimulant.",ja:"コーヒーは強力な刺激物だ。"}]},
{word:"disciplinary",meaning:"規律上の",pos:"形",level:"Lv.800",ex:[
 {en:"The company took disciplinary action against him.",ja:"会社は彼に懲戒（規律上の）処分を下した。"},
 {en:"There are clear disciplinary procedures in place.",ja:"明確な懲戒手続きが定められている。"}]},
{word:"reluctance",meaning:"不本意",pos:"名",level:"Lv.800",ex:[
 {en:"She agreed with some reluctance.",ja:"彼女はいくらかの不本意さを持って同意した。"},
 {en:"There was reluctance to adopt the new system.",ja:"新システムの導入には消極的な姿勢があった。"}]},
{word:"lapse",meaning:"小さな誤り",pos:"名",level:"Lv.800",ex:[
 {en:"A brief lapse in attention caused the error.",ja:"注意の一瞬の途切れがそのミスを招いた。"},
 {en:"After a lapse of several months, talks resumed.",ja:"数か月の中断の後、協議が再開した。"}]},
{word:"odor",meaning:"悪臭",pos:"名",level:"Lv.800",ex:[
 {en:"A strange odor came from the storage room.",ja:"倉庫から奇妙な臭いがした。"},
 {en:"The cleaning removed the unpleasant odor.",ja:"清掃でその不快な臭いが消えた。"}]},
{word:"urgently",meaning:"緊急に",pos:"副",level:"Lv.800",ex:[
 {en:"We urgently need to fill the vacant position.",ja:"私たちは緊急に空席を埋める必要がある。"},
 {en:"The client urgently requested a revised quote.",ja:"顧客は緊急に修正見積もりを求めた。"}]},
{word:"discrepancy",meaning:"相違",pos:"名",level:"Lv.800",ex:[
 {en:"There was a discrepancy between the two invoices.",ja:"2つの請求書の間に相違があった。"},
 {en:"Please explain the discrepancy in the figures.",ja:"数字の食い違いを説明してください。"}]},
{word:"standpoint",meaning:"観点",pos:"名",level:"Lv.800",ex:[
 {en:"From a financial standpoint, the deal makes sense.",ja:"財務の観点から、その取引は理にかなっている。"},
 {en:"Consider the issue from the customer's standpoint.",ja:"その問題を顧客の観点から考えなさい。"}]},
{word:"robbery",meaning:"強奪",pos:"名",level:"Lv.800",ex:[
 {en:"The bank reported a robbery on Monday.",ja:"銀行は月曜に強盗を報告した。"},
 {en:"Security was increased after the robbery.",ja:"強盗の後、警備が強化された。"}]},
{word:"extraction",meaning:"抽出",pos:"名",level:"Lv.800",ex:[
 {en:"The extraction of useful data took several days.",ja:"有用なデータの抽出に数日かかった。"},
 {en:"The factory specializes in oil extraction.",ja:"その工場は石油抽出を専門とする。"}]},
{word:"validate",meaning:"〜を有効にする",pos:"動",level:"Lv.800",ex:[
 {en:"Please validate your ticket before boarding.",ja:"乗車前に切符を有効化してください。"},
 {en:"The test results validate our approach.",ja:"その試験結果は私たちの手法の正しさを裏付ける。"}]},
{word:"ascend",meaning:"上る",pos:"動",level:"Lv.800",ex:[
 {en:"She ascended to the role of director quickly.",ja:"彼女は素早く役員の地位に上り詰めた。"},
 {en:"The elevator ascended to the top floor.",ja:"エレベーターは最上階まで上った。"}]},
{word:"courier",meaning:"添乗員",pos:"名",level:"Lv.800",ex:[
 {en:"The documents were sent by courier.",ja:"その書類は宅配便で送られた。"},
 {en:"A courier will deliver the package today.",ja:"宅配便業者が今日その荷物を届ける。"}]},
{word:"nuisance",meaning:"迷惑",pos:"名",level:"Lv.800",ex:[
 {en:"The constant noise was a real nuisance.",ja:"絶え間ない騒音は本当に迷惑だった。"},
 {en:"Spam emails are an everyday nuisance.",ja:"迷惑メールは日常的な厄介事だ。"}]},
{word:"adjoin",meaning:"〜に隣接する",pos:"動",level:"Lv.800",ex:[
 {en:"The meeting room adjoins the main office.",ja:"その会議室は本社オフィスに隣接している。"},
 {en:"Their land adjoins ours.",ja:"彼らの土地は私たちの土地に隣接している。"}]},
{word:"advisable",meaning:"賢明な",pos:"形",level:"Lv.800",ex:[
 {en:"It is advisable to book your seat in advance.",ja:"座席は事前に予約するのが賢明だ。"},
 {en:"Early registration is advisable.",ja:"早めの登録が望ましい。"}]},
{word:"wisely",meaning:"賢明に",pos:"副",level:"Lv.800",ex:[
 {en:"She wisely invested in training.",ja:"彼女は賢明にも研修に投資した。"},
 {en:"Spend your budget wisely.",ja:"予算は賢明に使いなさい。"}]},
{word:"rinse",meaning:"〜をすすぐ",pos:"動",level:"Lv.800",ex:[
 {en:"Rinse the equipment thoroughly after use.",ja:"使用後は機器を十分にすすぎなさい。"},
 {en:"He rinsed the cups before the meeting.",ja:"彼は会議の前にカップをすすいだ。"}]},
{word:"hourly",meaning:"一時間ごとの",pos:"形",level:"Lv.800",ex:[
 {en:"The staff are paid on an hourly basis.",ja:"スタッフは時給で支払われる。"},
 {en:"Buses run on an hourly schedule.",ja:"バスは1時間ごとの時刻表で運行する。"}]},
{word:"shortcoming",meaning:"短所",pos:"名",level:"Lv.800",ex:[
 {en:"The report pointed out several shortcomings.",ja:"その報告書はいくつかの短所を指摘した。"},
 {en:"Despite its shortcomings, the plan was approved.",ja:"短所はあったが、その計画は承認された。"}]},
{word:"deprivation",meaning:"剥奪",pos:"名",level:"Lv.800",ex:[
 {en:"Sleep deprivation lowers productivity.",ja:"睡眠不足（剥奪）は生産性を下げる。"},
 {en:"The region suffered from economic deprivation.",ja:"その地域は経済的な困窮に苦しんだ。"}]},
{word:"cherish",meaning:"〜を大事にする",pos:"動",level:"Lv.800",ex:[
 {en:"The company cherishes its long-term clients.",ja:"その会社は長年の顧客を大切にしている。"},
 {en:"She cherishes the skills she learned there.",ja:"彼女はそこで学んだ技能を大切にしている。"}]},
{word:"withstand",meaning:"〜を我慢する",pos:"動",level:"Lv.800",ex:[
 {en:"The material can withstand high temperatures.",ja:"その素材は高温に耐えられる。"},
 {en:"The business withstood the economic downturn.",ja:"その事業は景気後退に耐え抜いた。"}]},
{word:"vicinity",meaning:"付近",pos:"名",level:"Lv.800",ex:[
 {en:"There are several hotels in the vicinity of the station.",ja:"駅の付近にホテルが数軒ある。"},
 {en:"Sales grew in the vicinity of the new store.",ja:"新店舗の付近で売上が伸びた。"}]},
{word:"affluent",meaning:"裕福な",pos:"形",level:"Lv.800",ex:[
 {en:"The product targets affluent customers.",ja:"その製品は裕福な顧客を対象にしている。"},
 {en:"They moved to a more affluent neighborhood.",ja:"彼らはより裕福な地区に引っ越した。"}]},
{word:"collateral",meaning:"二次的な",pos:"形",level:"Lv.800",ex:[
 {en:"The policy had collateral effects on small firms.",ja:"その政策は中小企業に二次的な影響を及ぼした。"},
 {en:"The loan requires collateral.",ja:"その融資には担保が必要だ。"}]},
{word:"orderly",meaning:"きちんとした",pos:"形",level:"Lv.800",ex:[
 {en:"The files were kept in an orderly manner.",ja:"ファイルはきちんと整理されていた。"},
 {en:"The evacuation was calm and orderly.",ja:"避難は冷静で秩序立っていた。"}]},
{word:"irritation",meaning:"苛立ち",pos:"名",level:"Lv.800",ex:[
 {en:"He showed signs of irritation during the delay.",ja:"彼は遅延の間、苛立ちの様子を見せた。"},
 {en:"The slow system was a source of irritation.",ja:"遅いシステムは苛立ちの元だった。"}]},
{word:"salute",meaning:"〜に敬礼する",pos:"動",level:"Lv.800",ex:[
 {en:"The company saluted its retiring staff.",ja:"会社は退職するスタッフを称えた。"},
 {en:"The soldiers saluted the visiting officer.",ja:"兵士たちは訪れた将校に敬礼した。"}]},
{word:"chore",meaning:"雑用",pos:"名",level:"Lv.800",ex:[
 {en:"Filing reports is a daily chore.",ja:"報告書の整理は日々の雑用だ。"},
 {en:"She divided the household chores fairly.",ja:"彼女は家事を公平に分けた。"}]},
{word:"waiver",meaning:"棄権",pos:"名",level:"Lv.800",ex:[
 {en:"All participants signed a liability waiver.",ja:"参加者全員が責任放棄の同意書に署名した。"},
 {en:"The bank offered a fee waiver for students.",ja:"銀行は学生向けに手数料免除を提供した。"}]},
{word:"persistence",meaning:"持続",pos:"名",level:"Lv.800",ex:[
 {en:"Her persistence finally won the contract.",ja:"彼女の粘り強さがついに契約を勝ち取った。"},
 {en:"Success requires patience and persistence.",ja:"成功には忍耐と粘り強さが必要だ。"}]},
{word:"remarkably",meaning:"著しく",pos:"副",level:"Lv.800",ex:[
 {en:"Sales grew remarkably in the third quarter.",ja:"売上は第3四半期に著しく伸びた。"},
 {en:"The two designs are remarkably similar.",ja:"2つのデザインは著しく似ている。"}]},
{word:"patronage",meaning:"後援",pos:"名",level:"Lv.800",ex:[
 {en:"We thank our customers for their patronage.",ja:"ご愛顧（後援）に感謝します。"},
 {en:"The arts festival relies on corporate patronage.",ja:"その芸術祭は企業の後援に頼っている。"}]},
{word:"inherently",meaning:"本質的に",pos:"副",level:"Lv.800",ex:[
 {en:"The process is inherently risky.",ja:"その工程は本質的に危険を伴う。"},
 {en:"Some tasks are inherently difficult to automate.",ja:"一部の作業は本質的に自動化が難しい。"}]},
{word:"utmost",meaning:"最大の",pos:"形",level:"Lv.800",ex:[
 {en:"Safety is of the utmost importance.",ja:"安全は最も重要だ。"},
 {en:"She handled the matter with the utmost care.",ja:"彼女はその件を細心の注意を払って扱った。"}]},
{word:"attic",meaning:"屋根裏",pos:"名",level:"Lv.800",ex:[
 {en:"Old records are stored in the attic.",ja:"古い記録は屋根裏に保管されている。"},
 {en:"They converted the attic into an office.",ja:"彼らは屋根裏を事務所に改装した。"}]},
{word:"ecosystem",meaning:"生態系",pos:"名",level:"Lv.800",ex:[
 {en:"The startup ecosystem in the city is growing fast.",ja:"市内のスタートアップ生態系は急速に成長している。"},
 {en:"Pollution threatens the local ecosystem.",ja:"汚染が地域の生態系を脅かす。"}]},
{word:"multitude",meaning:"大勢",pos:"名",level:"Lv.800",ex:[
 {en:"A multitude of customers attended the launch.",ja:"大勢の客が発表会に参加した。"},
 {en:"The plan failed for a multitude of reasons.",ja:"その計画は多くの理由で失敗した。"}]},
{word:"admirable",meaning:"賞賛に値する",pos:"形",level:"Lv.800",ex:[
 {en:"Her dedication to the team is admirable.",ja:"チームへの彼女の献身は賞賛に値する。"},
 {en:"They made admirable progress in a short time.",ja:"彼らは短期間で見事な進歩を遂げた。"}]},
{word:"scrutinize",meaning:"〜を精査する",pos:"動",level:"Lv.800",ex:[
 {en:"Auditors scrutinized the company's accounts.",ja:"監査人は会社の会計を精査した。"},
 {en:"Please scrutinize the contract before signing.",ja:"署名前に契約を精査してください。"}]},
{word:"conspicuous",meaning:"はっきり見える",pos:"形",level:"Lv.800",ex:[
 {en:"Place the warning in a conspicuous location.",ja:"警告を目立つ場所に置きなさい。"},
 {en:"His absence was conspicuous at the meeting.",ja:"会議での彼の不在は目立った。"}]},
{word:"retrieval",meaning:"挽回",pos:"名",level:"Lv.800",ex:[
 {en:"The system allows quick retrieval of records.",ja:"そのシステムは記録の素早い検索を可能にする。"},
 {en:"Data retrieval was slow on the old server.",ja:"古いサーバーではデータ回収が遅かった。"}]},
{word:"retrievable",meaning:"取り戻せる",pos:"形",level:"Lv.800",ex:[
 {en:"Deleted files may still be retrievable.",ja:"削除されたファイルはまだ復元できるかもしれない。"},
 {en:"The lost data was not retrievable.",ja:"失われたデータは復元できなかった。"}]},
{word:"amenity",meaning:"心地よさ",pos:"名",level:"Lv.800",ex:[
 {en:"The hotel offers modern amenities.",ja:"そのホテルは現代的な設備を提供する。"},
 {en:"The apartment's amenities include a gym.",ja:"そのアパートの設備にはジムが含まれる。"}]},
{word:"authenticity",meaning:"確実性",pos:"名",level:"Lv.800",ex:[
 {en:"Experts confirmed the authenticity of the document.",ja:"専門家はその文書の真正性を確認した。"},
 {en:"Customers value the authenticity of the brand.",ja:"顧客はそのブランドの本物らしさを重んじる。"}]},
{word:"provisional",meaning:"仮の",pos:"形",level:"Lv.800",ex:[
 {en:"They reached a provisional agreement.",ja:"彼らは暫定的な合意に達した。"},
 {en:"The schedule is provisional and may change.",ja:"その予定は仮のもので変更される可能性がある。"}]},
{word:"tentative",meaning:"試験的な",pos:"形",level:"Lv.800",ex:[
 {en:"We made a tentative plan for next quarter.",ja:"私たちは来四半期の暫定的な計画を立てた。"},
 {en:"She gave a tentative answer.",ja:"彼女は確定でない控えめな返答をした。"}]},
{word:"astonishment",meaning:"驚き",pos:"名",level:"Lv.800",ex:[
 {en:"To everyone's astonishment, sales doubled.",ja:"皆の驚きをよそに、売上は倍増した。"},
 {en:"He stared in astonishment at the results.",ja:"彼は結果を驚いて見つめた。"}]},
{word:"endowment",meaning:"寄贈",pos:"名",level:"Lv.800",ex:[
 {en:"The university received a large endowment.",ja:"その大学は多額の寄付（基金）を受けた。"},
 {en:"The fund grew thanks to a generous endowment.",ja:"その基金は寛大な寄贈のおかげで増えた。"}]},
{word:"continual",meaning:"断続的な",pos:"形",level:"Lv.800",ex:[
 {en:"Continual delays frustrated the customers.",ja:"度重なる遅延が顧客を苛立たせた。"},
 {en:"The project faced continual changes.",ja:"そのプロジェクトは絶え間ない変更に直面した。"}]},
{word:"abrupt",meaning:"突然の",pos:"形",level:"Lv.800",ex:[
 {en:"The meeting came to an abrupt end.",ja:"会議は突然終わった。"},
 {en:"His abrupt departure surprised the team.",ja:"彼の突然の退職はチームを驚かせた。"}]},
{word:"flux",meaning:"流動",pos:"名",level:"Lv.800",ex:[
 {en:"The market is in a state of constant flux.",ja:"市場は絶えず流動的な状態にある。"},
 {en:"The department is in flux after the reorganization.",ja:"その部署は再編後、流動的な状態にある。"}]},
{word:"agreeable",meaning:"快い",pos:"形",level:"Lv.800",ex:[
 {en:"We reached an agreeable compromise.",ja:"私たちは納得のいく妥協に達した。"},
 {en:"The terms were agreeable to both sides.",ja:"その条件は双方にとって満足のいくものだった。"}]},
{word:"agreeably",meaning:"快く",pos:"副",level:"Lv.800",ex:[
 {en:"She was agreeably surprised by the offer.",ja:"彼女はその申し出に心地よく驚いた。"},
 {en:"The meeting went agreeably for everyone.",ja:"会議は皆にとって快く進んだ。"}]},
{word:"rebate",meaning:"払い戻し",pos:"名",level:"Lv.800",ex:[
 {en:"Customers can claim a rebate on the purchase.",ja:"顧客は購入に対する払い戻しを請求できる。"},
 {en:"The store offers a rebate for early payment.",ja:"その店は早期支払いに払い戻しを提供する。"}]},
{word:"obligatory",meaning:"義務的な",pos:"形",level:"Lv.800",ex:[
 {en:"A signature is obligatory on the form.",ja:"用紙には署名が義務だ。"},
 {en:"Attendance is obligatory for new hires.",ja:"新入社員には出席が義務だ。"}]},
{word:"aggravate",meaning:"〜を悪化させる",pos:"動",level:"Lv.800",ex:[
 {en:"The delay only aggravated the problem.",ja:"その遅延は問題を悪化させただけだった。"},
 {en:"Poor communication aggravated the conflict.",ja:"不十分な意思疎通が対立を悪化させた。"}]},
{word:"unanimous",meaning:"合意した",pos:"形",level:"Lv.800",ex:[
 {en:"The board reached a unanimous decision.",ja:"役員会は全会一致の決定に達した。"},
 {en:"Support for the plan was unanimous.",ja:"その計画への支持は全会一致だった。"}]},
{word:"unanimously",meaning:"満場一致で",pos:"副",level:"Lv.800",ex:[
 {en:"The proposal was approved unanimously.",ja:"その提案は満場一致で承認された。"},
 {en:"They voted unanimously for the new chair.",ja:"彼らは新議長に満場一致で投票した。"}]},
{word:"insulate",meaning:"〜を隔離する",pos:"動",level:"Lv.800",ex:[
 {en:"The walls were insulated to save energy.",ja:"壁は省エネのため断熱された。"},
 {en:"Savings can insulate a firm from sudden losses.",ja:"貯蓄は会社を突然の損失から守ることができる。"}]},
{word:"arbitration",meaning:"仲裁",pos:"名",level:"Lv.800",ex:[
 {en:"The dispute was settled through arbitration.",ja:"その紛争は仲裁によって解決された。"},
 {en:"Both parties agreed to binding arbitration.",ja:"双方は拘束力のある仲裁に同意した。"}]},
{word:"evacuation",meaning:"撤退",pos:"名",level:"Lv.800",ex:[
 {en:"The fire drill tested the evacuation plan.",ja:"火災訓練は避難計画を試した。"},
 {en:"Evacuation of the building was quick and orderly.",ja:"建物からの避難は迅速で秩序立っていた。"}]},
{word:"favorably",meaning:"好意的に",pos:"副",level:"Lv.800",ex:[
 {en:"Customers responded favorably to the new design.",ja:"顧客は新デザインに好意的に反応した。"},
 {en:"The proposal was received favorably.",ja:"その提案は好意的に受け入れられた。"}]},
{word:"refurbish",meaning:"一新する",pos:"動",level:"Lv.800",ex:[
 {en:"They refurbished the old office building.",ja:"彼らは古いオフィスビルを改装した。"},
 {en:"The store was refurbished over the weekend.",ja:"その店は週末に改装された。"}]},
{word:"attentive",meaning:"注意深い",pos:"形",level:"Lv.800",ex:[
 {en:"The staff were attentive to every guest.",ja:"スタッフはすべての客に気を配っていた。"},
 {en:"She is an attentive and careful worker.",ja:"彼女は注意深く慎重な働き手だ。"}]},
{word:"insulation",meaning:"孤立",pos:"名",level:"Lv.800",ex:[
 {en:"Good insulation lowers heating costs.",ja:"良い断熱は暖房費を下げる。"},
 {en:"The pipes were wrapped in insulation.",ja:"配管は断熱材で覆われていた。"}]},
{word:"converse",meaning:"話す",pos:"動",level:"Lv.800",ex:[
 {en:"The managers conversed about the new strategy.",ja:"部長たちは新戦略について話し合った。"},
 {en:"She conversed easily with the foreign clients.",ja:"彼女は外国の顧客と気軽に話した。"}]},
{word:"curtail",meaning:"〜を切り詰める",pos:"動",level:"Lv.800",ex:[
 {en:"The company curtailed spending during the downturn.",ja:"会社は景気後退中、支出を切り詰めた。"},
 {en:"Travel was curtailed to reduce costs.",ja:"出張はコスト削減のため縮小された。"}]},
{word:"troublesome",meaning:"面倒な",pos:"形",level:"Lv.800",ex:[
 {en:"The software has a few troublesome bugs.",ja:"そのソフトにはいくつか厄介なバグがある。"},
 {en:"Filling out the form was troublesome.",ja:"その用紙の記入は面倒だった。"}]},
{word:"prominently",meaning:"顕著に",pos:"副",level:"Lv.800",ex:[
 {en:"The brand is displayed prominently in the store.",ja:"そのブランドは店内で目立つように展示されている。"},
 {en:"Her name appeared prominently on the report.",ja:"彼女の名前は報告書に目立って載っていた。"}]},
{word:"inadequacy",meaning:"不十分",pos:"名",level:"Lv.800",ex:[
 {en:"The report revealed an inadequacy in the system.",ja:"その報告はシステムの不備を明らかにした。"},
 {en:"He felt a sense of inadequacy at first.",ja:"彼は最初、力不足を感じた。"}]},
{word:"inadequate",meaning:"不十分な",pos:"形",level:"Lv.800",ex:[
 {en:"The budget was inadequate for the project.",ja:"その予算はプロジェクトには不十分だった。"},
 {en:"Inadequate training led to mistakes.",ja:"不十分な研修がミスを招いた。"}]},
{word:"insufficient",meaning:"不十分な",pos:"形",level:"Lv.800",ex:[
 {en:"There was insufficient evidence to proceed.",ja:"進めるには証拠が不十分だった。"},
 {en:"The funds were insufficient to cover costs.",ja:"資金は費用を賄うのに不十分だった。"}]},
{word:"postage",meaning:"郵送料",pos:"名",level:"Lv.800",ex:[
 {en:"Postage is included in the price.",ja:"郵送料は価格に含まれている。"},
 {en:"International postage costs more.",ja:"国際郵便の料金はもっと高い。"}]},
{word:"reimburse",meaning:"〜を弁償する",pos:"動",level:"Lv.800",ex:[
 {en:"The company will reimburse your travel expenses.",ja:"会社は出張費を払い戻す。"},
 {en:"She was reimbursed for the supplies she bought.",ja:"彼女は購入した備品の払い戻しを受けた。"}]},
{word:"reimbursement",meaning:"返済",pos:"名",level:"Lv.800",ex:[
 {en:"Submit your receipts for reimbursement.",ja:"払い戻しのため領収書を提出してください。"},
 {en:"Reimbursement usually takes two weeks.",ja:"払い戻しは通常2週間かかる。"}]},
{word:"paycheck",meaning:"給料",pos:"名",level:"Lv.800",ex:[
 {en:"Employees receive their paycheck twice a month.",ja:"従業員は月2回給料を受け取る。"},
 {en:"Taxes are deducted from each paycheck.",ja:"税金は毎回の給料から差し引かれる。"}]},
{word:"proficient",meaning:"熟練した",pos:"形",level:"Lv.800",ex:[
 {en:"She is proficient in three languages.",ja:"彼女は3か国語に堪能だ。"},
 {en:"The job requires someone proficient in Excel.",ja:"その仕事はエクセルに熟達した人を必要とする。"}]},
{word:"itinerary",meaning:"旅程",pos:"名",level:"Lv.800",ex:[
 {en:"The travel agent sent us a detailed itinerary.",ja:"旅行代理店は詳細な旅程を送ってきた。"},
 {en:"The itinerary includes two factory visits.",ja:"その旅程には2つの工場見学が含まれる。"}]},
{word:"allot",meaning:"〜を割り当てる",pos:"動",level:"Lv.800",ex:[
 {en:"Each team was allotted a separate budget.",ja:"各チームに別々の予算が割り当てられた。"},
 {en:"Ten minutes were allotted for questions.",ja:"質問のために10分が割り当てられた。"}]},
{word:"ailment",meaning:"病気",pos:"名",level:"Lv.800",ex:[
 {en:"Minor ailments can be treated at the clinic.",ja:"軽い病気はそのクリニックで治療できる。"},
 {en:"Stress can lead to various ailments.",ja:"ストレスはさまざまな不調を招きうる。"}]},
{word:"eloquent",meaning:"雄弁な",pos:"形",level:"Lv.800",ex:[
 {en:"She gave an eloquent speech at the ceremony.",ja:"彼女は式典で雄弁なスピーチをした。"},
 {en:"His eloquent argument convinced the board.",ja:"彼の雄弁な主張は役員会を納得させた。"}]},
{word:"eloquence",meaning:"雄弁さ",pos:"名",level:"Lv.800",ex:[
 {en:"The speaker was admired for her eloquence.",ja:"その講演者は雄弁さで称賛された。"},
 {en:"He argued with great eloquence.",ja:"彼は大いなる雄弁さで論じた。"}]},
{word:"excessively",meaning:"過度に",pos:"副",level:"Lv.800",ex:[
 {en:"The report was excessively long.",ja:"その報告書は過度に長かった。"},
 {en:"Don't rely excessively on a single supplier.",ja:"単一の供給業者に過度に頼ってはいけない。"}]},
{word:"overdue",meaning:"期限切れの",pos:"形",level:"Lv.800",ex:[
 {en:"The library book is two weeks overdue.",ja:"その図書館の本は2週間延滞している。"},
 {en:"Payment on the invoice is now overdue.",ja:"その請求書の支払いは今や期限切れだ。"}]},
{word:"hospitalize",meaning:"〜を入院させる",pos:"動",level:"Lv.800",ex:[
 {en:"He was hospitalized after the accident.",ja:"彼は事故の後、入院した。"},
 {en:"Several workers were hospitalized for heat exhaustion.",ja:"数人の作業員が熱中症で入院した。"}]},
{word:"hospitalization",meaning:"入院",pos:"名",level:"Lv.800",ex:[
 {en:"The insurance covers hospitalization costs.",ja:"その保険は入院費を補償する。"},
 {en:"Her hospitalization lasted three days.",ja:"彼女の入院は3日間続いた。"}]},
{word:"candid",meaning:"率直な",pos:"形",level:"Lv.800",ex:[
 {en:"She gave a candid assessment of the project.",ja:"彼女はプロジェクトの率直な評価を述べた。"},
 {en:"We had a candid discussion about the problems.",ja:"私たちは問題について率直に話し合った。"}]},
{word:"sluggish",meaning:"のろい",pos:"形",level:"Lv.800",ex:[
 {en:"Sales were sluggish in the first quarter.",ja:"第1四半期の売上は低迷していた。"},
 {en:"The economy remained sluggish all year.",ja:"経済は一年中、低調なままだった。"}]},
{word:"subtly",meaning:"微妙に",pos:"副",level:"Lv.800",ex:[
 {en:"The two versions differ subtly.",ja:"2つの版は微妙に異なる。"},
 {en:"The design was subtly improved.",ja:"そのデザインは微妙に改良された。"}]},
{word:"claimant",meaning:"主張者",pos:"名",level:"Lv.800",ex:[
 {en:"The claimant submitted all the required documents.",ja:"請求者は必要書類をすべて提出した。"},
 {en:"Each claimant will be contacted by email.",ja:"各請求者にはメールで連絡が行く。"}]},
{word:"stellar",meaning:"星の",pos:"形",level:"Lv.800",ex:[
 {en:"The team delivered a stellar performance.",ja:"チームは素晴らしい成果を上げた。"},
 {en:"She has a stellar reputation in the field.",ja:"彼女はその分野で輝かしい評判を持つ。"}]},
{word:"ingenuity",meaning:"巧妙さ",pos:"名",level:"Lv.800",ex:[
 {en:"The design shows great ingenuity.",ja:"そのデザインは大いなる創意工夫を示している。"},
 {en:"They solved the problem with ingenuity.",ja:"彼らは創意工夫で問題を解決した。"}]},
{word:"strenuous",meaning:"熱心な",pos:"形",level:"Lv.800",ex:[
 {en:"The job involves strenuous physical work.",ja:"その仕事は激しい肉体労働を伴う。"},
 {en:"She made strenuous efforts to meet the deadline.",ja:"彼女は締め切りに間に合わせようと懸命に努力した。"}]},
{word:"erroneous",meaning:"誤った",pos:"形",level:"Lv.800",ex:[
 {en:"The report was based on erroneous data.",ja:"その報告は誤ったデータに基づいていた。"},
 {en:"He corrected the erroneous figures.",ja:"彼は誤った数字を訂正した。"}]},
{word:"appraise",meaning:"評価する",pos:"動",level:"Lv.800",ex:[
 {en:"An expert appraised the value of the property.",ja:"専門家がその不動産の価値を評価した。"},
 {en:"Managers appraise staff performance yearly.",ja:"部長は毎年スタッフの成績を評価する。"}]},
{word:"objectively",meaning:"客観的に",pos:"副",level:"Lv.800",ex:[
 {en:"We must assess the results objectively.",ja:"私たちは結果を客観的に評価しなければならない。"},
 {en:"Try to view the situation objectively.",ja:"状況を客観的に見るようにしなさい。"}]},
{word:"attire",meaning:"衣装",pos:"名",level:"Lv.800",ex:[
 {en:"Business attire is required at the event.",ja:"そのイベントではビジネス用の服装が必要だ。"},
 {en:"Formal attire is expected at the dinner.",ja:"その夕食会では正装が求められる。"}]},
{word:"reputable",meaning:"評判の良い",pos:"形",level:"Lv.800",ex:[
 {en:"We only work with reputable suppliers.",ja:"私たちは評判の良い供給業者とのみ取引する。"},
 {en:"She joined a reputable accounting firm.",ja:"彼女は評判の良い会計事務所に入った。"}]},
{word:"emphatic",meaning:"強固な",pos:"形",level:"Lv.800",ex:[
 {en:"The manager was emphatic about the deadline.",ja:"部長は締め切りについて断固としていた。"},
 {en:"He gave an emphatic 'no' to the request.",ja:"彼はその要求に断固として「ノー」と言った。"}]},
{word:"appreciative",meaning:"目の高い",pos:"形",level:"Lv.800",ex:[
 {en:"The team was appreciative of the support.",ja:"チームはその支援に感謝していた。"},
 {en:"She is appreciative of good design.",ja:"彼女は良いデザインを高く評価する。"}]},
{word:"stuffy",meaning:"堅苦しい",pos:"形",level:"Lv.800",ex:[
 {en:"The meeting room was hot and stuffy.",ja:"会議室は暑く風通しが悪かった。"},
 {en:"The atmosphere at the firm felt stuffy.",ja:"その会社の雰囲気は堅苦しく感じられた。"}]},
{word:"punctual",meaning:"時間に正確な",pos:"形",level:"Lv.800",ex:[
 {en:"She is always punctual for meetings.",ja:"彼女はいつも会議に時間通りだ。"},
 {en:"Punctual delivery is essential for our clients.",ja:"時間通りの配送は顧客にとって不可欠だ。"}]},
{word:"contagious",meaning:"伝染性の",pos:"形",level:"Lv.800",ex:[
 {en:"The disease is highly contagious.",ja:"その病気は非常に感染力が強い。"},
 {en:"Her enthusiasm was contagious.",ja:"彼女の熱意は周りに伝染した。"}]},
{word:"admirably",meaning:"立派に",pos:"副",level:"Lv.800",ex:[
 {en:"The team handled the crisis admirably.",ja:"チームは危機に見事に対処した。"},
 {en:"She performed admirably under pressure.",ja:"彼女は重圧の下で立派にやり遂げた。"}]},
{word:"fondly",meaning:"優しく",pos:"副",level:"Lv.800",ex:[
 {en:"He spoke fondly of his early career.",ja:"彼は若い頃のキャリアを懐かしげに語った。"},
 {en:"The staff fondly remembered their old manager.",ja:"スタッフは以前の部長を優しく思い出した。"}]},
{word:"fondness",meaning:"愛好",pos:"名",level:"Lv.800",ex:[
 {en:"She has a fondness for classic design.",ja:"彼女は古典的なデザインを好んでいる。"},
 {en:"He developed a fondness for the city.",ja:"彼はその街に愛着を持つようになった。"}]},
{word:"refuel",meaning:"燃料を補給する",pos:"動",level:"Lv.800",ex:[
 {en:"The plane stopped to refuel.",ja:"飛行機は給油のため停止した。"},
 {en:"A short break let the team refuel and refocus.",ja:"短い休憩でチームは英気を養い直した。"}]},
{word:"impossibly",meaning:"ありえないくらいに",pos:"副",level:"Lv.800",ex:[
 {en:"The deadline was impossibly tight.",ja:"締め切りはありえないほど厳しかった。"},
 {en:"The instructions were impossibly complex.",ja:"その指示はありえないほど複雑だった。"}]},
{word:"utensil",meaning:"用具",pos:"名",level:"Lv.800",ex:[
 {en:"The kitchen utensils are stored in the drawer.",ja:"調理用具は引き出しに保管されている。"},
 {en:"Each utensil must be cleaned after use.",ja:"各用具は使用後に洗浄しなければならない。"}]},
{word:"visitation",meaning:"視察",pos:"名",level:"Lv.800",ex:[
 {en:"The site visitation is scheduled for Friday.",ja:"現場視察は金曜に予定されている。"},
 {en:"Regular visitations ensure quality control.",ja:"定期的な視察が品質管理を確実にする。"}]},
{word:"conspicuously",meaning:"著しく",pos:"副",level:"Lv.800",ex:[
 {en:"He was conspicuously absent from the meeting.",ja:"彼は会議に目立って欠席していた。"},
 {en:"The logo is conspicuously placed on the package.",ja:"ロゴはパッケージに目立つように配置されている。"}]},
{word:"constrict",meaning:"〜を締め付ける",pos:"動",level:"Lv.800",ex:[
 {en:"Tight regulations constrict business growth.",ja:"厳しい規制が事業成長を締め付ける。"},
 {en:"Limited cash flow constricted their options.",ja:"限られた資金繰りが彼らの選択肢を狭めた。"}]},
{word:"inducement",meaning:"誘因",pos:"名",level:"Lv.800",ex:[
 {en:"A discount is a strong inducement to buy.",ja:"割引は購入への強い誘因だ。"},
 {en:"The bonus served as an inducement to stay.",ja:"そのボーナスは残留への誘因となった。"}]},
{word:"flawless",meaning:"完璧な",pos:"形",level:"Lv.800",ex:[
 {en:"The presentation was flawless.",ja:"そのプレゼンは完璧だった。"},
 {en:"They delivered flawless service.",ja:"彼らは完璧なサービスを提供した。"}]},
{word:"monopolize",meaning:"〜を独占する",pos:"動",level:"Lv.800",ex:[
 {en:"One firm monopolized the local market.",ja:"一社が地元市場を独占した。"},
 {en:"He tends to monopolize the conversation.",ja:"彼は会話を独占しがちだ。"}]},
{word:"collate",meaning:"〜を照合する",pos:"動",level:"Lv.800",ex:[
 {en:"She collated the responses from all departments.",ja:"彼女は全部署からの回答を照合した。"},
 {en:"Please collate the pages before binding.",ja:"製本前にページを照合してください。"}]},
{word:"depository",meaning:"保管所",pos:"名",level:"Lv.800",ex:[
 {en:"Important records are kept in a secure depository.",ja:"重要な記録は安全な保管所に保管される。"},
 {en:"The bank acts as a depository for the funds.",ja:"その銀行は資金の保管所として機能する。"}]},
{word:"diligently",meaning:"勤勉に",pos:"副",level:"Lv.800",ex:[
 {en:"She worked diligently to meet the deadline.",ja:"彼女は締め切りに間に合わせるため勤勉に働いた。"},
 {en:"The team diligently checked every figure.",ja:"チームはすべての数字を入念に確認した。"}]},
{word:"induct",meaning:"〜を就任させる",pos:"動",level:"Lv.800",ex:[
 {en:"New members are inducted at the annual ceremony.",ja:"新会員は年次式典で加入させられる。"},
 {en:"He was inducted into the management team.",ja:"彼は経営陣に迎え入れられた。"}]},
{word:"florist",meaning:"花屋",pos:"名",level:"Lv.800",ex:[
 {en:"She ordered the bouquet from a local florist.",ja:"彼女は地元の花屋に花束を注文した。"},
 {en:"The florist arranged flowers for the event.",ja:"花屋はそのイベントの花を生けた。"}]},
{word:"collateralize",meaning:"〜を担保にする",pos:"動",level:"Lv.800",ex:[
 {en:"The company collateralized its assets for the loan.",ja:"会社は融資のため資産を担保にした。"},
 {en:"They collateralized the property to raise funds.",ja:"彼らは資金調達のため不動産を担保にした。"}]},
{word:"recklessly",meaning:"無謀に",pos:"副",level:"Lv.800",ex:[
 {en:"He invested recklessly and lost money.",ja:"彼は無謀に投資して損をした。"},
 {en:"Driving recklessly endangers others.",ja:"無謀な運転は他人を危険にさらす。"}]},
{word:"perishable",meaning:"腐りやすい",pos:"形",level:"Lv.800",ex:[
 {en:"Perishable goods must be refrigerated.",ja:"腐りやすい品は冷蔵しなければならない。"},
 {en:"The store discounts perishable items in the evening.",ja:"その店は夕方に生鮮品を割引する。"}]},
{word:"attentively",meaning:"よく注意して",pos:"副",level:"Lv.800",ex:[
 {en:"She listened attentively to the client's needs.",ja:"彼女は顧客のニーズを注意深く聞いた。"},
 {en:"The staff watched the demonstration attentively.",ja:"スタッフは実演を注意深く見守った。"}]},
{word:"subcontract",meaning:"下請け",pos:"名",level:"Lv.800",ex:[
 {en:"Part of the work was given to a subcontract.",ja:"作業の一部は下請けに出された。"},
 {en:"The subcontract handled the electrical installation.",ja:"その下請けは電気工事を担当した。"}]},
{word:"tirelessly",meaning:"辛抱強く",pos:"副",level:"Lv.800",ex:[
 {en:"The team worked tirelessly to fix the issue.",ja:"チームは問題解決のため精力的に働いた。"},
 {en:"She tirelessly supported new employees.",ja:"彼女は辛抱強く新入社員を支えた。"}]},
{word:"officiate",meaning:"任務を行う",pos:"動",level:"Lv.800",ex:[
 {en:"A senior manager will officiate at the ceremony.",ja:"上級管理職が式典で任務（司会）を務める。"},
 {en:"She officiated as chair of the meeting.",ja:"彼女は会議の議長として任務を行った。"}]},
{word:"strenuously",meaning:"精力的に",pos:"副",level:"Lv.800",ex:[
 {en:"He strenuously denied the accusation.",ja:"彼はその告発を強く否定した。"},
 {en:"They strenuously opposed the merger.",ja:"彼らは合併に精力的に反対した。"}]},
{word:"cordially",meaning:"心から",pos:"副",level:"Lv.800",ex:[
 {en:"All members are cordially invited to the event.",ja:"全会員は心からそのイベントに招待されます。"},
 {en:"She greeted the guests cordially.",ja:"彼女は客を心から歓迎した。"}]},
{word:"concierge",meaning:"接客係",pos:"名",level:"Lv.800",ex:[
 {en:"The concierge arranged a taxi for the guest.",ja:"コンシェルジュは客のためにタクシーを手配した。"},
 {en:"Ask the concierge for restaurant recommendations.",ja:"レストランの推薦はコンシェルジュに尋ねなさい。"}]},
{word:"broil",meaning:"〜を炙る",pos:"動",level:"Lv.800",ex:[
 {en:"Broil the fish for five minutes.",ja:"その魚を5分間炙りなさい。"},
 {en:"The restaurant broils its steaks over an open flame.",ja:"そのレストランは直火でステーキを焼く。"}]},
{word:"enrollee",meaning:"加入者",pos:"名",level:"Lv.800",ex:[
 {en:"Each enrollee receives a welcome packet.",ja:"各加入者は歓迎用の資料を受け取る。"},
 {en:"The program has over 500 enrollees.",ja:"そのプログラムには500人以上の加入者がいる。"}]},
{word:"terminable",meaning:"有限な",pos:"形",level:"Lv.800",ex:[
 {en:"The contract is terminable with thirty days' notice.",ja:"その契約は30日前の通知で解約できる。"},
 {en:"Most leases are terminable under certain conditions.",ja:"多くの賃貸契約は一定の条件下で解約可能だ。"}]},
{word:"equivalency",meaning:"同等性",pos:"名",level:"Lv.800",ex:[
 {en:"The school grants equivalency for prior experience.",ja:"その学校は以前の経験に対し同等性（単位認定）を与える。"},
 {en:"They confirmed the equivalency of the two qualifications.",ja:"彼らは2つの資格の同等性を確認した。"}]},
{word:"spell out",meaning:"〜を詳しく説明する",pos:"熟",level:"Lv.800",ex:[
 {en:"The manual spells out each step clearly.",ja:"そのマニュアルは各ステップを詳しく説明している。"},
 {en:"Please spell out the terms of the agreement.",ja:"合意の条件を詳しく説明してください。"}]},
{word:"reel from",meaning:"〜に動揺する",pos:"熟",level:"Lv.800",ex:[
 {en:"The company is still reeling from the loss.",ja:"その会社はまだその損失に動揺している。"},
 {en:"The market reeled from the sudden news.",ja:"市場は突然の知らせに動揺した。"}]},
{word:"double down on",meaning:"〜を強化する",pos:"熟",level:"Lv.800",ex:[
 {en:"The firm doubled down on its digital strategy.",ja:"その会社はデジタル戦略を一層強化した。"},
 {en:"They doubled down on customer service.",ja:"彼らは顧客サービスにさらに注力した。"}]},
{word:"bear down on",meaning:"〜に圧力をかける",pos:"熟",level:"Lv.800",ex:[
 {en:"Management bore down on the team to hit targets.",ja:"経営陣は目標達成へチームに圧力をかけた。"},
 {en:"Deadlines were bearing down on the staff.",ja:"締め切りがスタッフに迫って圧力をかけていた。"}]},
{word:"accede to",meaning:"〜に同意する",pos:"熟",level:"Lv.800",ex:[
 {en:"The company acceded to the union's demands.",ja:"会社は組合の要求に同意した。"},
 {en:"She acceded to the client's request.",ja:"彼女は顧客の要望に応じた。"}]},
{word:"with consent from",meaning:"〜の同意を得て",pos:"熟",level:"Lv.800",ex:[
 {en:"Changes were made with consent from all partners.",ja:"変更は全パートナーの同意を得て行われた。"},
 {en:"The data was shared with consent from the customer.",ja:"そのデータは顧客の同意を得て共有された。"}]},
{word:"shed light on",meaning:"〜を解明する",pos:"熟",level:"Lv.800",ex:[
 {en:"The report sheds light on the cause of the delay.",ja:"その報告は遅延の原因を解明している。"},
 {en:"Her research shed light on consumer behavior.",ja:"彼女の研究は消費者行動を解明した。"}]},
{word:"sound out",meaning:"〜の意向を探る",pos:"熟",level:"Lv.800",ex:[
 {en:"He sounded out his colleagues before proposing the idea.",ja:"彼はアイデアを提案する前に同僚の意向を探った。"},
 {en:"Management sounded out staff about the new policy.",ja:"経営陣は新方針についてスタッフの意向を探った。"}]},
{word:"grapple with",meaning:"〜に取り組む",pos:"熟",level:"Lv.800",ex:[
 {en:"The team grappled with a difficult technical problem.",ja:"チームは難しい技術的問題に取り組んだ。"},
 {en:"Many firms grapple with rising costs.",ja:"多くの会社が上昇するコストに取り組んでいる。"}]},
{word:"take precedence over",meaning:"AをBより優先する",pos:"熟",level:"Lv.800",ex:[
 {en:"Safety takes precedence over speed.",ja:"安全はスピードより優先される。"},
 {en:"Urgent tasks take precedence over routine ones.",ja:"緊急の作業は日常業務より優先される。"}]},
{word:"zoom in on",meaning:"〜に焦点を合わせる",pos:"熟",level:"Lv.800",ex:[
 {en:"The report zooms in on the key risks.",ja:"その報告は主要なリスクに焦点を合わせる。"},
 {en:"Let's zoom in on the third quarter results.",ja:"第3四半期の結果に焦点を合わせよう。"}]},
{word:"zero in on",meaning:"〜に照準を合わせる",pos:"熟",level:"Lv.800",ex:[
 {en:"The team zeroed in on the main cause.",ja:"チームは主因に照準を合わせた。"},
 {en:"Investigators zeroed in on the faulty part.",ja:"調査員は欠陥部品に的を絞った。"}]},
{word:"fend off",meaning:"〜をかわす",pos:"熟",level:"Lv.800",ex:[
 {en:"The company fended off a hostile takeover.",ja:"その会社は敵対的買収をかわした。"},
 {en:"She fended off tough questions from reporters.",ja:"彼女は記者からの厳しい質問をかわした。"}]},
{word:"hone in on",meaning:"〜に狙いを定める",pos:"熟",level:"Lv.800",ex:[
 {en:"The strategy hones in on young consumers.",ja:"その戦略は若い消費者に狙いを定める。"},
 {en:"They honed in on the most profitable market.",ja:"彼らは最も利益の出る市場に狙いを定めた。"}]},
{word:"dwell on",meaning:"〜をくよくよ考える",pos:"熟",level:"Lv.800",ex:[
 {en:"Don't dwell on past mistakes.",ja:"過去の失敗をくよくよ考えるな。"},
 {en:"She dwelled on the negative feedback.",ja:"彼女は否定的な意見をくよくよ考えた。"}]},
{word:"stand in for",meaning:"〜の代わりを務める",pos:"熟",level:"Lv.800",ex:[
 {en:"She stood in for the manager during his leave.",ja:"彼女は部長の休暇中、代わりを務めた。"},
 {en:"A colleague stood in for me at the meeting.",ja:"同僚が会議で私の代わりを務めた。"}]},
{word:"step in for",meaning:"〜の代わりを務める",pos:"熟",level:"Lv.800",ex:[
 {en:"He stepped in for the absent presenter.",ja:"彼は欠席した発表者の代わりを務めた。"},
 {en:"Could you step in for me tomorrow?",ja:"明日、私の代わりを務めてもらえますか。"}]},
{word:"bring into effect",meaning:"〜を実施する",pos:"熟",level:"Lv.800",ex:[
 {en:"The new rules were brought into effect last month.",ja:"新しい規則は先月実施された。"},
 {en:"They brought the policy into effect immediately.",ja:"彼らはその方針を直ちに実施した。"}]},
{word:"come into play",meaning:"効果を発揮し始める",pos:"熟",level:"Lv.800",ex:[
 {en:"Several factors come into play when setting prices.",ja:"価格設定では複数の要因が作用し始める。"},
 {en:"Experience comes into play in difficult negotiations.",ja:"難しい交渉では経験が物を言う。"}]},
{word:"keep tabs on",meaning:"〜を監視する",pos:"熟",level:"Lv.800",ex:[
 {en:"Managers keep tabs on the project's progress.",ja:"部長はプロジェクトの進捗を監視する。"},
 {en:"The system keeps tabs on inventory levels.",ja:"そのシステムは在庫水準を監視する。"}]},
{word:"go hand in hand with",meaning:"〜と密接に関連する",pos:"熟",level:"Lv.800",ex:[
 {en:"Quality goes hand in hand with good training.",ja:"品質は良い研修と密接に関連する。"},
 {en:"Growth goes hand in hand with risk.",ja:"成長はリスクと密接に関連する。"}]},
{word:"measure up to",meaning:"〜に見合う",pos:"熟",level:"Lv.800",ex:[
 {en:"The product did not measure up to expectations.",ja:"その製品は期待に見合わなかった。"},
 {en:"Few candidates measure up to the requirements.",ja:"要件に見合う候補者はほとんどいない。"}]},
{word:"clamp down on",meaning:"〜を取り締まる",pos:"熟",level:"Lv.800",ex:[
 {en:"The firm clamped down on unnecessary spending.",ja:"会社は不要な支出を取り締まった。"},
 {en:"Authorities clamped down on fraud.",ja:"当局は詐欺を取り締まった。"}]},
{word:"root out",meaning:"〜を根絶する",pos:"熟",level:"Lv.800",ex:[
 {en:"The company worked to root out inefficiency.",ja:"会社は非効率の根絶に取り組んだ。"},
 {en:"They rooted out the cause of the errors.",ja:"彼らは誤りの原因を根絶した。"}]},
{word:"stake out",meaning:"〜を確保する",pos:"熟",level:"Lv.800",ex:[
 {en:"The firm staked out a strong position in the market.",ja:"その会社は市場で強い地位を確保した。"},
 {en:"She staked out her claim to the project.",ja:"彼女はそのプロジェクトへの権利を確保した。"}]},
{word:"play down",meaning:"〜を軽視する",pos:"熟",level:"Lv.800",ex:[
 {en:"The spokesperson played down the rumors.",ja:"広報担当は噂を軽視した（控えめに扱った）。"},
 {en:"Management played down the impact of the delay.",ja:"経営陣は遅延の影響を軽視した。"}]},
{word:"strike a balance",meaning:"うまく両立させる",pos:"熟",level:"Lv.800",ex:[
 {en:"We must strike a balance between cost and quality.",ja:"コストと品質をうまく両立させなければならない。"},
 {en:"She strikes a balance between work and family.",ja:"彼女は仕事と家庭をうまく両立させている。"}]},
{word:"boil down to",meaning:"要約される",pos:"熟",level:"Lv.800",ex:[
 {en:"The problem boils down to poor communication.",ja:"その問題は結局、意思疎通の悪さに行き着く。"},
 {en:"It all boils down to cost.",ja:"すべては結局コストに行き着く。"}]},
{word:"level off",meaning:"安定する",pos:"熟",level:"Lv.800",ex:[
 {en:"Sales rose sharply and then leveled off.",ja:"売上は急増した後、横ばいになった。"},
 {en:"Prices are expected to level off next year.",ja:"価格は来年安定すると見込まれる。"}]},
{word:"tailor to",meaning:"〜に合わせて作る",pos:"熟",level:"Lv.800",ex:[
 {en:"The service is tailored to each client's needs.",ja:"そのサービスは各顧客のニーズに合わせて作られている。"},
 {en:"We tailored the plan to their budget.",ja:"私たちは計画を彼らの予算に合わせた。"}]},
{word:"allude to",meaning:"〜をほのめかす",pos:"熟",level:"Lv.800",ex:[
 {en:"He alluded to upcoming changes in his speech.",ja:"彼はスピーチで来る変更をほのめかした。"},
 {en:"The report alludes to several risks.",ja:"その報告はいくつかのリスクをほのめかしている。"}]},
{word:"attend to",meaning:"〜に注意を払う",pos:"熟",level:"Lv.800",ex:[
 {en:"Please attend to the customer's complaint promptly.",ja:"顧客の苦情に速やかに対応してください。"},
 {en:"She attended to every detail of the event.",ja:"彼女はイベントのあらゆる細部に注意を払った。"}]},
{word:"at full capacity",meaning:"最大稼働で",pos:"熟",level:"Lv.800",ex:[
 {en:"The factory is running at full capacity.",ja:"その工場は最大稼働で動いている。"},
 {en:"The hotel was at full capacity during the festival.",ja:"祭りの間、そのホテルは満室だった。"}]},
{word:"in due time",meaning:"やがて",pos:"熟",level:"Lv.800",ex:[
 {en:"You will be informed of the results in due time.",ja:"やがて結果が知らされます。"},
 {en:"The project will be completed in due time.",ja:"そのプロジェクトはやがて完了する。"}]},
{word:"in all likelihood",meaning:"おそらく",pos:"熟",level:"Lv.800",ex:[
 {en:"In all likelihood, the deal will close next week.",ja:"おそらく、その取引は来週成立する。"},
 {en:"The delay will, in all likelihood, increase costs.",ja:"その遅延はおそらくコストを増やす。"}]},
{word:"on balance",meaning:"総合的に見て",pos:"熟",level:"Lv.800",ex:[
 {en:"On balance, the new policy has been a success.",ja:"総合的に見て、新方針は成功している。"},
 {en:"On balance, the benefits outweigh the costs.",ja:"総合的に見て、利益はコストを上回る。"}]},
{word:"to the fullest extent",meaning:"最大限に",pos:"熟",level:"Lv.800",ex:[
 {en:"We will support you to the fullest extent possible.",ja:"できる限り最大限にあなたを支援します。"},
 {en:"The law will be enforced to the fullest extent.",ja:"法は最大限に施行される。"}]},
{word:"to the extent that",meaning:"〜する限りにおいて",pos:"熟",level:"Lv.800",ex:[
 {en:"We will help to the extent that resources allow.",ja:"資源が許す限りにおいて支援します。"},
 {en:"He is responsible to the extent that he approved it.",ja:"彼が承認した限りにおいて責任がある。"}]},
{word:"by extension",meaning:"さらに",pos:"熟",level:"Lv.800",ex:[
 {en:"The delay hurt sales and, by extension, profits.",ja:"遅延は売上を、ひいては利益を損なった。"},
 {en:"It affects the team and, by extension, the whole company.",ja:"それはチーム、ひいては会社全体に影響する。"}]},
{word:"in the foreseeable future",meaning:"近い将来",pos:"熟",level:"Lv.800",ex:[
 {en:"No major changes are planned in the foreseeable future.",ja:"近い将来、大きな変更は予定されていない。"},
 {en:"Demand should stay strong in the foreseeable future.",ja:"近い将来、需要は堅調なはずだ。"}]},
{word:"in a similar vein",meaning:"同様に",pos:"熟",level:"Lv.800",ex:[
 {en:"In a similar vein, the second report praised the design.",ja:"同様に、2つ目の報告はデザインを称賛した。"},
 {en:"She made another point in a similar vein.",ja:"彼女は同様の趣旨で別の指摘をした。"}]},
{word:"on the whole",meaning:"概して",pos:"熟",level:"Lv.800",ex:[
 {en:"On the whole, customers are satisfied.",ja:"概して、顧客は満足している。"},
 {en:"The results were, on the whole, positive.",ja:"結果は概して良好だった。"}]},
{word:"in the grand scheme of things",meaning:"全体的に見て",pos:"熟",level:"Lv.800",ex:[
 {en:"In the grand scheme of things, the error was minor.",ja:"全体的に見れば、その誤りは些細だった。"},
 {en:"The cost is small in the grand scheme of things.",ja:"全体的に見れば、その費用は小さい。"}]},
{word:"a cross-section of",meaning:"代表的な",pos:"熟",level:"Lv.800",ex:[
 {en:"We surveyed a cross-section of customers.",ja:"私たちは顧客の代表的な層を調査した。"},
 {en:"The panel included a cross-section of the industry.",ja:"その委員会は業界の縮図を含んでいた。"}]},
{word:"a plethora of",meaning:"多数の",pos:"熟",level:"Lv.800",ex:[
 {en:"The market offers a plethora of options.",ja:"市場には多数の選択肢がある。"},
 {en:"There was a plethora of data to analyze.",ja:"分析すべき多数のデータがあった。"}]},
{word:"data breach",meaning:"情報漏洩",pos:"熟",level:"Lv.800",ex:[
 {en:"The company reported a major data breach.",ja:"その会社は大規模な情報漏洩を報告した。"},
 {en:"A data breach can damage customer trust.",ja:"情報漏洩は顧客の信頼を損ないうる。"}]},
{word:"revenue stream",meaning:"収益源",pos:"熟",level:"Lv.800",ex:[
 {en:"Subscriptions are the company's main revenue stream.",ja:"定期購読がその会社の主な収益源だ。"},
 {en:"They added a new revenue stream through ads.",ja:"彼らは広告で新たな収益源を加えた。"}]},
{word:"time frame",meaning:"期間",pos:"熟",level:"Lv.800",ex:[
 {en:"Please complete the task within the given time frame.",ja:"与えられた期間内に作業を終えてください。"},
 {en:"The time frame for the project is six months.",ja:"そのプロジェクトの期間は6か月だ。"}]},
{word:"in conjunction with",meaning:"〜と連携して",pos:"熟",level:"Lv.800",ex:[
 {en:"The event was held in conjunction with a local charity.",ja:"そのイベントは地元の慈善団体と連携して開催された。"},
 {en:"Use the software in conjunction with the manual.",ja:"そのソフトはマニュアルと併せて使いなさい。"}]},
{word:"on the verge of",meaning:"〜の寸前で",pos:"熟",level:"Lv.800",ex:[
 {en:"The company was on the verge of bankruptcy.",ja:"その会社は倒産の寸前だった。"},
 {en:"They are on the verge of a breakthrough.",ja:"彼らは大きな進展の寸前にいる。"}]},
{word:"in favor of",meaning:"〜に賛成して",pos:"熟",level:"Lv.800",ex:[
 {en:"Most members voted in favor of the proposal.",ja:"大半の会員は提案に賛成して投票した。"},
 {en:"She argued in favor of remote work.",ja:"彼女はリモートワークに賛成して主張した。"}]},
{word:"as per usual",meaning:"いつものように",pos:"熟",level:"Lv.800",ex:[
 {en:"As per usual, the report was submitted on Friday.",ja:"いつものように、報告書は金曜に提出された。"},
 {en:"The team met at nine, as per usual.",ja:"チームはいつものように9時に集まった。"}]},
{word:"at the mercy of",meaning:"〜のなすがままで",pos:"熟",level:"Lv.800",ex:[
 {en:"Small firms are often at the mercy of large suppliers.",ja:"中小企業はしばしば大手供給業者のなすがままだ。"},
 {en:"The crops were at the mercy of the weather.",ja:"作物は天候のなすがままだった。"}]},
{word:"by virtue of",meaning:"〜のおかげで",pos:"熟",level:"Lv.800",ex:[
 {en:"She got the role by virtue of her experience.",ja:"彼女は経験のおかげでその役割を得た。"},
 {en:"By virtue of its location, the store attracts many customers.",ja:"その立地のおかげで、店は多くの客を引き付ける。"}]},
{word:"due to unforeseen events",meaning:"不測の事態のために",pos:"熟",level:"Lv.800",ex:[
 {en:"The event was postponed due to unforeseen events.",ja:"不測の事態のため、そのイベントは延期された。"},
 {en:"Due to unforeseen events, delivery may be delayed.",ja:"不測の事態のため、配送が遅れる可能性がある。"}]},
{word:"for want of",meaning:"〜の不足のために",pos:"熟",level:"Lv.800",ex:[
 {en:"The project stalled for want of funding.",ja:"資金不足のため、プロジェクトは停滞した。"},
 {en:"The plan failed for want of support.",ja:"支持の不足のため、その計画は失敗した。"}]},
{word:"in an effort to",meaning:"〜しようと努力して",pos:"熟",level:"Lv.800",ex:[
 {en:"In an effort to cut costs, they merged two teams.",ja:"コスト削減しようと、彼らは2チームを統合した。"},
 {en:"She worked late in an effort to finish on time.",ja:"彼女は期限に間に合わせようと遅くまで働いた。"}]},
{word:"in the realm of",meaning:"〜の領域で",pos:"熟",level:"Lv.800",ex:[
 {en:"The idea is still in the realm of theory.",ja:"そのアイデアはまだ理論の領域にある。"},
 {en:"Such growth is in the realm of possibility.",ja:"そのような成長は可能性の領域にある。"}]},
{word:"in the wake of",meaning:"〜の後に",pos:"熟",level:"Lv.800",ex:[
 {en:"Sales dropped in the wake of the scandal.",ja:"スキャンダルの後、売上が落ちた。"},
 {en:"New rules were introduced in the wake of the accident.",ja:"その事故の後、新しい規則が導入された。"}]},
{word:"on the grounds of",meaning:"〜の理由で",pos:"熟",level:"Lv.800",ex:[
 {en:"The claim was rejected on the grounds of insufficient evidence.",ja:"その請求は証拠不十分の理由で却下された。"},
 {en:"He was excused on the grounds of illness.",ja:"彼は病気の理由で免除された。"}]},
{word:"under the impression that",meaning:"〜という印象を受けて",pos:"熟",level:"Lv.800",ex:[
 {en:"I was under the impression that the meeting was canceled.",ja:"私は会議が中止されたという印象を受けていた。"},
 {en:"They signed under the impression that the price was final.",ja:"彼らは価格が最終だという印象で署名した。"}]},
{word:"at the outset",meaning:"初めに",pos:"熟",level:"Lv.800",ex:[
 {en:"The goals were clear at the outset.",ja:"目標は初めから明確だった。"},
 {en:"At the outset, the project faced many challenges.",ja:"初めに、そのプロジェクトは多くの課題に直面した。"}]},
{word:"on the brink of",meaning:"〜の瀬戸際に",pos:"熟",level:"Lv.800",ex:[
 {en:"The firm was on the brink of collapse.",ja:"その会社は崩壊の瀬戸際にあった。"},
 {en:"They are on the brink of a major deal.",ja:"彼らは大型取引の瀬戸際にいる。"}]},
{word:"as mandated by",meaning:"〜により義務付けられている",pos:"熟",level:"Lv.800",ex:[
 {en:"Safety checks are performed as mandated by law.",ja:"安全点検は法律により義務付けられた通りに実施される。"},
 {en:"The report was filed as mandated by the agreement.",ja:"その報告は契約で義務付けられた通りに提出された。"}]},
{word:"for operational purposes",meaning:"運用上の目的で",pos:"熟",level:"Lv.800",ex:[
 {en:"The data is collected for operational purposes only.",ja:"そのデータは運用上の目的でのみ収集される。"},
 {en:"Extra staff were hired for operational purposes.",ja:"運用上の目的で追加スタッフが雇われた。"}]},
];
