// ==UserScript==
// @name         Novice Survivors 修改器（序號版）
// @namespace    urn:local:novice-survivors-mod
// @version      1.6.47
// @description  面板分成〔冒險／戰鬥／選卡／局內／監控／一鍵〕六頁。局內無敵／鎖血／傷害倍率／冷卻倍率／移速／遊戲速度（自己補跑刻度，最高 10×）／經驗倍率／奪寶率（預設 300%）、自動選牌（不閃卡、不暫停；站方那條捷徑沒接到時，1.4.16 起 140ms 內就用站方自己的 choose／chooseChest 收尾，不再等 ≈900ms 的卡牌動畫）／自動開箱／自動吸物吸寶箱／自動走位／自動追打 BOSS／自動清場／自動推關、自動劇情走位（沿站方那條 trail 的箭頭逐個拐點走、不再直線衝傳送圈＋自動繼續對話）、自動跳對話、節慶主持人與遠征隊長自動刷關（進場→結算→返回角色→續刷，遇「未完成的一局」可依政策自動繼續或自動捨棄）、自動進入遊戲（標題頁→選角→大廳，遇帳號／換裝置窗即停、站方未 ready 的重試態不按、站方轉場載入窗未收不按）、大廳 NPC 一鍵前往並對話（清單改自動刷新，不用按掃描）、一鍵生成 BOSS／精英（只走站方出生入口）、自動靠近倒地隊友（扶人交給站方）、大廳路人與寵物隱藏（掛站方 addOther／render 當場補刀，不再秒出現秒消失）；面板最上方那列改成「收合 ⇄ 觀看」（鈕照狀態換字，整列可點、拖曳不會誤觸）；選卡頁新增「本職業技能」清單（站方技能池即時列、點一下＝優先順序，排第一名的加分最多）；升級卡住再補兩種無人認領的 levelup（選卡窗被收掉時改吃站方那批牌、旗標髒了只走站方自己的結束入口，不造牌不重抽）；面板固定 140% 且每次載入從左上開始（定位與縮放那排鈕已退場，拖曳照舊、重新整理回到左上）；開關改成 RO 風格的膠囊滑動開關、拉條改成圓頭實心軌（數值填色現算）；新增〔劇情模式〕只走劇情（1.4.16 起只做兩件事：暫停節慶刷關／推關／追BOSS 這三項、吸物只吸掉落不碰寶箱；不再代按自動進場、也不再無聲關掉自動清場——刷不刷關仍由「遠征自動刷關」那顆決定，開著才循環）；v1.4.18：狀態列把「刷的是哪一個＋停在哪一態＋為什麼」短碼上皮（`刷關節·未開·退1/3` 這種），一鍵頁多一行完整診斷（原因句不再只活在 farmNote）；節慶／遠征的停止態改成 30／60／120 秒退避重試（三窗都動不了才真的停，舊版是解禁了也永久卡 closed）；同一批牌的非信任點擊設上限（實證：站方牌面反腳本閘是 150+序×120，我們本來就等得更久，所以這個上限對付的是那個第 10 次會上傳堆疊的全域計數器）；v1.4.19：站方的節慶現在是兩條線——燈會（NPC festival／stage louyang）之外多了聖誕（NPC santa／stage lutie，薑餅城追安東尼奧），〔節慶自動刷關〕不再只認燈會那一顆：大廳裡站方掛出哪幾個節慶 NPC 就輪流刷哪幾個（NPC 可見性由站方內容下發，沒開就自動不排，不寫死日期、也不多加開關），狀態列短碼分「節·／聖·」；吸寶箱在劇情模式改成「付得出 chestCost 才吸、照樣不補錢」——舊版是整條不碰，實測讓人以為壞掉（要補錢開箱請用「自動開箱」那顆）；監控頁新增寶箱管線一行（價／錢／已開／場上箱數／銀行中／錢不夠的次數）與聖誕追捕行；另加「離開頁面就暫停」的自查：站方自己那顆〔自動暫停〕（設定→遊戲→自動暫停，預設開，只在單人局內生效）於切分頁或切 App 時把局暫停，1.4.19 起在任何自動刷關開著時用狀態列短碼〔站方自動暫停仍開〕提示，站方設定唯讀一個布林（不寫站方存檔、不代改設定、不新增開關）；要背景真的繼續出幀屬瀏覽器層行為，走本機做法（不被完全遮擋的獨立視窗，或 Chrome 參數 --disable-backgrounding-occluded-windows），腳本不劫持 requestAnimationFrame、不偽造 document.hidden——站方逐條查 rAF／getContext／WebGL 繪製入口是否仍是原生並把名單上傳（nat），同包還在數「分頁隱形時渲染的幀數」（hf），硬撐只多一組指紋、換不到一幀（逆向 §7.3j／§7.3k）；v1.4.20：〔節慶刷關〕與〔聖誕刷關〕拆成兩顆各自開關（面板同一列並排，燈會／薑餅城那兩條線索寫在 tooltip）——1.4.19 是「大廳掛出哪個節慶 NPC 就輪流刷哪個」，2026-12-17 使用者明確要求分開、不要自動判，現在勾了才排、沒掛就回報「大廳找不到…」等下一輪，站方面板被留著而那一條沒勾時只關面板不代按開始（劇情模式暫停清單因此變 4 項）；新增〔鏡頭〕區在一鍵頁：一顆「鏡頭保持最遠（俯視）」與一顆「鏡頭拉最遠」，走站方自己的 zoomBy 入口（局內 main:32418／大廳 main:39120 寫同一個 targetZoom，站方自己夾 0..1；zoom 0＝軌道 1250／俯視 58°＝最遠，1＝300／14°＝最近，見 common.js:53430-53452 與站方教學 common.js:8354），過場動畫（run.camFocus／body.cutscene）期間不搶鏡頭，純畫面不改任何數值、不讀也不寫站方存檔、不偽造滾輪事件；v1.4.21：六條開關標籤依面板真實 CSS 的折行實數（寬 min(288px,(100vw-24)/1.4)、字體 12px／行高 17.4px，17 字單行、18 字就折）縮到 17 字以內：自動進場／自動走位／自動吸物＋吸箱／自動推關／自動選牌／完全隱藏選卡畫面，被縮掉的條件全部寫進各自 tooltip（label 的 title），面板資訊不減；驗證器的折行閘從 ≤21 收到 ≤17 且涵蓋全部 makeCheck 標籤，另加「縮短過的標籤一定要帶 hint」斷言；版面探針多一條 WRAP 腿，用 text node 的行盒數逐頁掃六頁（實數：adv 折 1／battle 折 3／pick 折 2，其餘三頁 0）；v1.4.22：新增〔大廳閒置守護〕。站方那條 30 分鐘看門狗只在「大廳」活著（閾值 CV=30*6e4、每 TV=15e3 查一次，idleTimer 在 enterLobby 建、離開大廳就 clearInterval），踩線先做 POST enter{leave:true}＝真的被踢出伺服器，再彈一張單鈕窗；掛機刷關時的斷線另有兩條源（局內切分頁是站方「自動暫停」main:1288、分頁隱形時心跳 VB 整條跳過 main:17453），這一版不碰它們。做法是鏡像站方刷新活動時間戳的那四類 window 事件（pointerdown／keydown／pointermove／wheel）自己數剩餘時間：大廳剩不到五分鐘時狀態列上皮「⚠踢回 mm:ss」，完整句子寫在一鍵頁那行診斷；被踢後如果「自動進場」開著、且站方那張窗確實只有一顆 primary，就收掉它並沿用既有進場鏈回大廳，連續收三次仍被踢就停手等玩家自己的輸入。刻意不做：合成 pointermove／pointerdown 去騙過看門狗、偽造 document.hidden、劫持 requestAnimationFrame、比對站方文案、讀任何紅線欄位；也沒有新增開關（面板照樣 21 顆）；v1.4.23：〔自動劇情走位〕補上「站方沒畫箭頭」那段。站方的箭頭是 Story.render()（main:29201）算好才畫的：planRoute 回 null、或離目標小於 3*ie（ie＝32）時它整段不畫，失事船 1 樓「尋找哈魯：找到通往船艙的樓梯」就是這種——舊版只能直線朝目標撞牆，哪一個傳送圈對要玩家自己試。現在站方有 route 就照站方（不另花一次 A*），沒有就用站方自己的 walk.route()（main:18817，純 A*、只讀）自算；還是不通就逐個「開著」的圈試「從它的落點能不能 route 到目標」，挑得到那個踩過去——站方把圈當零成本的單向邊（腿尾就是 warpFrom 中心，main:18873），所以這個判準本身就是答案，不寫白名單、不猜左右（失事船那段：最近的圈落回同一側，右邊 476px 那個才到得了樓梯，與使用者「目前已知右邊傳送點才是正確的」一致）。邊界：只讀 run.map.warps 與 walk.warpFrom／warpTo／closed／lastWarp，不呼叫 warpAt（它會寫 lastWarp）／setWarpOpen／buildWarps／updateFlow，也不改站方地圖一個位元組；整圖 A* 節流 1.2 秒、算好的路留 6 秒、連續 1.5 秒沒前進才重算，站方踩過圈（lastWarp 變）或換了目標（快取鍵變）就作廢舊路。狀態列短碼分「沿箭頭／自算／傳·圈名／算路中／直線／無路·開N/M」，回報無路時仍照常朝目標走、只是把原因講清楚；這一版也沒有新增開關（面板照樣 21 顆），#stg-skip 仍一位元組不碰；v1.4.24：把 1.4.23 那段劇情走位改成真的沿路走，四條都來自離線閉迴環的實數。①拐點取「下一個真的會轉的點」——轉向超過 35 度才算拐，共線頂點不算；舊版把「下一個頂點」當前瞻點，而站方那條折線每格就有一個點（main:18881 每格塞一個點、18886-18894 再拿 ±3 格平均平滑），8*ie 的前瞻被壓成一格，搖桿永遠指著腳下，實測 187 幀指向牆上。②取點一律先退回站方 lineClear 看得見的那一段（站方本身只在 lineClear 過得了時才畫箭頭，main:29213），十組案例頂牆推 0 幀。③挑傳送圈要兩條都過：用走的到得了那個圈、而且從它的落點 route 得到目標；舊版只按直線距離取最近 6 顆、也不查腿通不通，所以會挑到隔著一整面牆的圈，把人帶進死路。④進度不分「沿箭頭／自算」都要數（舊版只數自算，站方有箭頭卻走不動時永遠不會換路），走不動就改走自算那條，並把踩過又卡住的圈黑 12 秒先換別顆；一輪仍只查最近 6 顆（候選改按「到圈＋落點到目標」排序後，把它放到 12 跑十組案例結果一模一樣＝只是白燒 A*），整圖 A* 實測一次 2.5ms、死局一輪 25 次，所以真的都沒路時維持「無路·開N/M」並每 4 秒才重查一次。無路時也照 lineClear 收著指，不再朝目標頂牆（實測 117 幀→0）。使用者那幀 (69,38)→哈魯囚處 的踩圈序列 I-I'→J-J'→K-K' 與他手畫的路徑逐字相同（座標別再猜：HUD 的 y 是反的，cell_y=200-HUD_y，站方讀取在 main:13795-13807）。邊界不變：只讀 run.map.warps 與 walk.warpFrom／warpTo／closed／lastWarp，不呼叫 warpAt／setWarpOpen／buildWarps／updateFlow，不改站方地圖一個位元組，也沒有新增開關（面板照樣 21 顆）。〔v1.4.25〕劇情走位換了一條通道：不再寫搖桿（站方把搖桿與鍵盤當「鏡頭方向」，main:32285 算出來要先過 JY() 依 Vt.yaw 旋轉，common.js:53462；Q／E 每秒轉 1.3rad、拖曳與過場也會轉，main:32569），改寫站方自己那條世界座標的點地路線 run.movePath（main:32299 直接拿「頭部−人物」當方向，與鏡頭無關；兩條通道互斥，touchMove 非零時站方 main:32291 立刻清掉 movePath，所以寫 path 前一定先把搖桿歸零）。同一支閉迴圈模擬器（真實失事船遮罩 540×200＋站方 Story.render 記帳與 Run.step 物理）十六組對照：舊版鏡頭轉過就歪——yaw 0.6rad 只走 15 格卡 21.7 秒、1.1rad 卡 20.2 秒、90° 走 2 格頂牆推 1385 幀；新版這三組與 yaw=0 逐字相同（S1 20.7 秒／實走 123 格／踩圈 I-I'→J-J'→K-K'），且十六組頂牆推 0 幀。另修「交還方向時沒歸零」：舊版抵達之後搖桿還留著最後那個方向，站方每幀都照它繼續推人（S15 多推 7 幀把人飄過頭，鎖的充能半徑 ES=1.8ie=57.6px 反而以兩倍速扣），新版抵達後 287 幀完全靜止、十六組歸零遺漏 0 幀、到點飄出 60px 0 幀；玩家自己點地時讓路 2.5 秒（站方 moveTo 會換成另一個陣列，main:32413，用 identity 分辨，不蓋他的路線），到點就接手；下樓梯那段改認站方自己的 gate={down,up,open,crossed}（main:31524），開著又沒跨過的 down 圈排在最前。邊界不變：只讀站方 run.map.warps／walk.warpFrom／warpTo／closed／lastWarp 與 gate 這四個欄位，不呼叫 warpAt／setWarpOpen／crossGate／buildWarps／updateFlow，不改站方地圖一個位元組，也沒有新增開關（面板照樣 21 顆）；躲怪與追 BOSS 仍走搖桿那條（鏡頭方向），這一版刻意沒一起改，因為那兩條的回歸面更大；v1.4.26：把兩處「我們自己造出來的暴露」縮掉。①Object.prototype 上那兩個同名 accessor 改成「用完就拆」：站方 const e6 = ["pickDeadline", "partyHooks"]（main:14589）由 T6()（main:14840）逐鍵 getOwnPropertyDescriptor 點名，命中就 sure、名字連同名單寫進 localStorage 的 ro_gfx_cal（xy() main:14960→14977）。全檔 xy( 只有一個呼叫點＝Run 建構子的 main:31576，而它排在我們捕獲實例那一步 w(this,"pickDeadline",0)（main:31322）之後、同一支建構子之內（中間兩條 return 都在巢狀函式裡，跳不過探針）⇒ 捕到 Run 就當場拆膛，站方那顆探針跑到時 Object.prototype 與 Object.defineProperty 都已還回原生（大廳那一捕後面沒有探針，留著膛反而保證下一局捕得到）。①的前提是膛要在開檔那一刻就上：站方 main:9318 的 var V3 = Object.defineProperty 在模組求值時就把入口綁成別名、W3 呼叫的是這個別名，等它求值完再頂替全域就永遠收不到欄位定義（v1.4.26 第一版把裝機上膛拿掉，驗收器 127 條紅就是這條）⇒ 捕到第一個實例之前不讓時間窗拆膛，之後才由閘口控制：只在進場鏈／刷關鏈開著、或站方的選角・載入・局內・選牌窗看得見時才重新上膛；兩個實例都到手、那一局還在推幀、或站方畫面閒著就不上膛（局內那 20～30 分鐘原本是最大的曝露面，這一條也是預防站方日後把探針加到別處）。②選牌避開站方的誘餌分身：U6()（main:15257-15265）每次開牌都把一張 .pk-slot deep-clone 後插到隨機位置（aria-hidden="true"＋clip-path:inset(50%)＋pointer-events:none，main:15261），踩到就 CD()→上傳 decoy（main:14737）；pointer-events:none 只擋滑鼠不擋我們寫的 el.click()，而且分身與真牌同 data-i、插入位置隨機 ⇒ 照 data-i 找牌也可能先撿到分身＝選錯牌。現在只認真牌（不移除、不改寫、不禁用站方那顆陷阱節點，牌數也不再被分身灌水）。③自保：拆膛之後萬一站方又造新的一局而我們沒趕上，掛在 Run 原型上的 advance 包裝會先把新實例認回來，不會因為沒膛就拿著死局空轉。這一版沒新增開關（照樣 21 顆）、面板一位元組不改、沒有偽造任何原生標籤、沒有遮罩或攔截站方遙測、站方存檔照樣唯讀。；v1.4.27：把〔自動劇情走位〕「寫了路卻沒動」那段攤到牌面上。先講根因層：站方 `Run.step` 有三條會把方向收走（main:32290 `if (n) c=0,u=0,this.movePath=null`，n＝`player.dead`；main:32291 `else if (h>0||f>0) this.movePath=null`，h＝鍵盤向量、f＝搖桿或手把向量），舊版三條都看不見，照樣每幀寫 path、狀態列照樣印「自算」＝回報「卡住不會走」而離線十六組全綠（那支模擬器只建模 `run.touchMove`，本來就看不見這三條）。①先認 `player.dead`：印「陣亡」並交還方向，不再假裝在走。②每幀用 identity 比對上一幀那條 path 還在不在，再用「那個點有沒有被站方 shift 吃過」（main:32295 離點 6px 就 shift，我們判 <14px）分辨「我們真的在走」與「方向被收走」；被收走就把原因碼讀站方欄位印上牌：亡／鍵（`run.keys` 非空）／桿（`run.touchMove` 非零）／站（其餘），狀態列多一個短碼 `·收X`。③`tickStory` 原本與整塊局內邏輯共用最外層那個無聲的 `catch (_) {}`，它一拋錯就連下面的 `handlePicker` 一起不跑、面板毫無線索；現在它有專屬 try/catch，印「劇異常·<站方訊息前 20 字>」並當場交還方向。④`storyTarget`（1780）也在讀同一個 `run.story`，而且它排在 `tickMods` 裡 `tickStory` 之前：這一讀一拋錯，那一幀後面的選牌整段就沒了（面板只會停在上一幀的字樣）——現在也包起來，讓選牌照辦；驗證器補了一條「同一幀選牌照辦」的行為腿（把 `run.story` 換成會拋錯的 getter，實測 `pickLatency().n` 仍 +1、`synth` 不動）。另加〔方案 4〕唯讀站方自己寫的那顆 `ro_gfx_cal`（`xy()` main:14960→14977 的產物，格式「到期ms|碼.碼.碼|帳號」，寫進去就是七天後到期）：有碼且未過期 ⇒ 狀態列上皮〔⚠站方已標記N碼·停止代按〕、完整句子（碼清單與剩餘天數）寫在一鍵頁那行診斷，並讓 `tickMods` 讀完那顆鍵之後直接 return＝進場、刷關、選牌、對話、數值套用全停；面板渲染、被動辨識與玩家手動按鈕都在這條 return 之外，照樣工作。已過期就只報「已過期」不擋人（站方那筆記錄自己失效了，不該永久停擺）。紅線：只 `getItem`，不 `setItem`、不 `removeItem`，也不包裝 `getItem`／`setItem`／`Storage.prototype`（站方 F6 逐條查這幾個入口的原始碼還是不是原生），第三欄那個帳號 id 不讀、不列、不進面板；2 秒讀一次，不是每 60ms 讀存檔。這一個增量只加「看得見」、「死亡時不白寫」與「站方蓋章就住手」，刻意不改行駛策略（要換回搖桿那條得先有實機 yaw 採樣，憑猜會把 1.4.25 那條世界座標通道的好處吐回去）；也不新增開關（照樣 21 顆）、不改面板版面、不動站方存檔。；v1.4.28〔選項 ②〕把「全域 Object.defineProperty 不是原生」這段窗口從「開檔→第一次捕到實例」縮到「開檔→DOMContentLoaded」。依據：站方 main 是入口 HTML 用 type=module 靜態載入的模組腳本（build-11475604/index.html），規範上模組求值一定排在 DCL 之前，main:9318 的 var V3 別名在 DCL 前就綁走了我們開檔裝上的包裝 ⇒ 之後再頂著全域換不到任何捕獲，只是多給探針看一眼：站方 T6()（main:14843）今天就逐條查 rp(Object.defineProperty)／EventTarget.prototype.addEventListener／removeEventListener／Document.prototype.hasFocus 還像不像原生（rp＝Ow main:14555，判準是原文正則 XR main:14554），不像就把名字放進名單、由 xy()（main:14977）經 bt("copilot", names) 上傳。做法只有三個動作：init() 開頭把全域還回原生、立旗 globalReleased 讓 armTrap 之後不再頂、trapState 多報一顆 released 給實機 console 讀。刻意不做：不拆 Object.prototype 那兩個 accessor（拆了這一局就捕不到實例＝功能退場）、不動 trapOn 與時間窗、不偽造任何原生外表、不遮罩或重放站方遙測、不寫 ro_gfx_cal、站方存檔照樣只 getItem；別人已把全域頂掉時不宣稱、也不蓋回他那顆（與拆膛同一條守則）。殘留風險老實記：若站方改成「DCL 之後才求值 main」（動態載入），1.4.27 還能靠長期頂全域補到那一捕、1.4.28 會丟掉它——今天的入口是靜態模組腳本，這一條每輪 bundle 覆核會一起看。這一版沒有新增開關（照樣 21 顆）、面板與版面一位元組不改；實數：驗收器 834 PASS／0 FAIL／0 SKIP，同一支驗收器拿 1.4.27 留底跑是 825／9／0（9 條紅全屬本輪新腿與改釘的閘），另有一支隔離自證照真實時序開檔三種模式 11 條斷言 0 紅、突變 5 條全咬。；v1.4.29〔T30〕大廳連線狀態上牌（純唯讀）：面板終於看得見「在哪個廳、站方是哪一態」。站方的記法是 scene.status 五種（connecting／online／queue／full／offline，showStatus main:3504-3513）、LobbyConnection.lobbyId＝這條連線打的廳（main:2878）、.online＝joined && ws.readyState===OPEN（main:2875）、.closed＝站方已住手不重連（只有 full／ipLimit／goSolo／close 會立：main:2946／2950／2978／2984）；全部只讀欄位，不呼叫站方任何方法、不寫站方任何欄位、也不自己打 api/lobbies。三件事：①狀態列多一個短碼（廳3·線2／廳3·排隊／全滿·47s 後站方自試／離線·站方不重連／大廳連線：站方已收掉），只在大廳／標題頁那支路上皮，局內那四行一位元組不改；②一鍵頁那行診斷只在「玩家得做點什麼」的那幾態寫完整句子（全滿：站方每 60 秒自己再問一次＋還剩幾秒；排隊：那個排位數字只住在會翻語言的頂牌文案、腳本不複製；離線而且站方已住手：同網帳號閘那三個數；撞見我們不認識的狀態或欄位改名：原值與原因照樣上牌、讀不到就不猜），online／連線中／站方自己收線都是常態所以只留短碼不佔那行，局內更是一個字都不寫（版面探針實測：局內也照唸連線句子會把一鍵頁那顆尾鈕頂到折線下，tools 頁 overflow 0→20px）；③「全滿」的倒數是鏡像站方自己那支 setTimeout(pickLobby, 6e4)（main:3391＝規則頁那句「每分鐘會再看一次」），離開 full 就作廢，腳本不另排第二份重試（並排只會互相 clearTimeout）。為什麼要把 IP 閘寫上牌：站方收到 close code ipLimit 時先 closed=true（main:2948-2951）＝不會自連，再把人丟回標題頁（main:45726-45733：同網最多 3 個帳號同時、要等其中一個離開滿 5 分鐘，或前一個帳號進過未滿 10 分鐘）——多開玩家撞的是這一條，看得見才有用；繞過它屬站方的防農場規則，腳本不做。頂牌那行文字會隨語言翻，所以判準與上牌都只用欄位與 id，不比對文案、也不複製排隊數字；ro-survivors.lobby 仍只 getItem（站方在收到 welcome 封包後才寫，main:2917 ⇒ 語意是「上次成功進去的廳」而不是「正在切過去的廳」），髒值照站方一樣當 0、不上牌也不替站方修存檔。這一版沒有新增開關（照樣 21 顆）、沒有動站方存檔的寫入路徑、不偽造任何連線事件。；v1.4.30〔T32〕把掉落的標記搬到站方生成那一幀：站方 main:33882 的 dropPickup 是全檔唯一的掉落生成點（33893 末才把新物件 push 進 run.pickups），舊版只有 60ms 真實節奏的輪詢會標 magnet／vacuum——x10 一個輪詢間隔等於 0.36~0.46 模擬秒（實測推進比 6~7.6 倍），而且 tickMods 裡任何一段先拋錯、那一輪就整個不標（v1.4.27 那種無聲吞幀）。現在同一套規則在生成當下就套：只認「同一份 pickups 陣列而且真的多出一顆」，站方自己換了陣列（過濾 dead）或那一趟沒生成（zeny 擲到 0 就 return）就不猜、留給輪詢；標記規則抽成一份（markOne），錢包、寶箱、神秘球的界線不會兩條路各寫一遍——神秘球照樣等站方 fadeMystery，磁鐵照樣留給站方自己的全圖吸，補差額開箱仍只在你勾了「自動開箱」時做。沿用「自動吸物＋吸箱」那顆開關與劇情模式的靜箱語意，沒有新增開關（照樣 21 顆）、不讀也不寫站方任何紅線掉落欄位、不動結算與上傳；監控頁那行多一個「生成即標N」，讓這條腿有沒有在跑看得見。；v1.4.31〔T33〕把「裝了哪一版」攤上牌：@name 帶版號 ⇒ Tampermonkey 每版一條、舊的那條留著可回滾；代價是同站可能同時裝多份，而 document-start 只有先跑的那份生效——現在被擠掉的那份會留下版號，狀態列短碼分兩種下場（新版被舊版擋住 ⇒ 〔⚠新版x.y.z未生效〕；同版或較舊副本 ⇒ 〔⚠多裝N份〕），完整句子（本頁已回報幾份、在跑的是哪版、該關掉哪條）寫在一鍵頁那行診斷；1.4.30 以前的副本不會回報，這不是 Tampermonkey 安裝清單。這一版沒有新增開關（照樣 21 顆）、沒動面板版面、不讀也不寫站方任何欄位／端點／存檔；v1.4.32〔Fix B′〕競態輸掉就當場認輸：document-start 的全域頂替不是每一趟載入都趕得上站方 main 模組求值（實機取證：輸的那趟 trapBound 恆 false、MOD.run／MOD.lobby 恆 null，但 Object.prototype 那兩個 accessor 一直留著），於是每一趟 Run 建構子的 xy()（main:31576）都看得到 e6（main:14589）那兩個名字、t5 每局重寫進 ro_gfx_cal。這趟的捕獲鏈已經死了（大廳那一捕走站方 main:45734 的純指派，本來就攔不到），留著膛只剩指紋 ⇒ 在大廳待滿 8 秒仍捕不到任何實例就立 raceLost 旗、當場拆膛、armTrap 之後一律拒絕（本載具不再上膛）；trapState 多報一顆 race 給實機 console 讀。贏的那趟（trapBound 或任一實例在手）不會立旗、膛照樣可用。代價老實記：認輸的那趟載具局內自動化本來就 dead（不是這道閘弄死的），這道閘只換「不再被標記」。沒有新增開關（照樣 21 顆）、不讀也不寫 ro_gfx_cal、不碰站方存檔、不拆安全閘；v1.4.33：〔B〕一鍵頁新增〔一鍵換廳〕鈕——只呼叫站方自己的 pickLobby() 入口（LobbyScene 方法，main:38792），三個分支由站方決定（main:3357-3387）：無清單→切回上一廳、只剩一個可用→直接切、多個→站方開選廳窗、由使用者自己點那一列；腳本永不代揀廳、不碰 net.switchLobby、不自己建廳清單、也不比對站方文案。連線中（與站方自己那顆鈕同一個拒按條件，main:3342）、站方對話窗開著、或站方正在選廳時拒按，原因寫在一鍵頁那行回饋。另修冒險頁 8px 溢出：內容區底部留白 8px→2px、頁尾註解上間距 6px→2px 並把文字縮成兩行（全文搬進停留提示，面板資訊不減）。沒有新增開關（照樣 21 顆）、不讀也不寫站方任何欄位、不碰站方存檔。安裝方式同輪改版：@name 拿掉版號、回到穩定名（只有 v1.4.31～v1.4.32 帶過版號），往後裝新版本會直接更新 Tampermonkey 同一條、不再每版多一條；既有的帶版號舊條目請手動刪一次（狀態欄〔⚠多裝N份〕／〔⚠新版x.y.z未生效〕會指出該關哪條）；多裝回報機制留著抓舊副本。；v1.4.34〔捕獲鏈狀態上牌〕把 v1.4.32 競態輸掉閘從「只活在 console」搬上面板：raceLost 立旗時狀態列上皮短碼〔⚠捕獲鏈斷·請重載〕、一鍵頁診斷寫完整句子（這趟輸掉注入競態、請 Ctrl+Shift+R 重載重賽），不再讓使用者對著「尚未擷取」猜。純唯讀、只讀既有的 raceLost 旗、沒有新增開關（照樣 21 顆）、不改版面。；v1.4.35〔修捕獲鏈回歸〕把全域 Object.defineProperty 還回原生的時機從 DOMContentLoaded 推回「第一次捕到實例」：1.4.28〔選項 ②〕在 DCL 就把全域釋放回原生，但 2026-12-19 實機定序證明站方那顛別名（main:9318 var V3）是在 DCL 之後才綁的，DCL 釋放讓她綁到原生、整條捕獲鏈斷（26 能捕、28～34 捕不到＝「腳本沒反應／尚未擷取」的根因）；改回撐到第一捕再釋放，大廳與局內擷取恢復，曝露窗仍只到第一捕。純唯讀、沒有新增開關（照樣 21 顆）、不改版面、不讀也不寫 ro_gfx_cal、不包覆／替換任何 native API。；v1.4.36〔縮窗・局內不再留膛〕：實機證實單一 v1.4.35 仍每局被寫 t5（贏競態那份進局前已拆膛，剩的曝露面是「輸競態那趟整局留膛」與各局建構子那一刻）。根因在此站大廳那捕走站方 main:45734 的純指派、accessor 攔不到 ⇒ MOD.lobby 恆 null ⇒ v1.4.26 那道「兩個實例都在手才拆膛」從不觸發、膛反而從進場一路留到整局（那 20～30 分鐘＝最大的 t5 曝露面）。改法只在前置一條不依賴 MOD.lobby 的判準：不在大廳且 HUD 可見＝人已在局內就回「不需要膛」，讓 trapPump 進局當場拆掉、回大廳到選關頁再重新上膛（不犧牲「下一局捕實例」的可靠性）。老實記上限：站方探針 xy() 就在 Run 建構子、排在我們捕獲那步之後，「贏競態」那局捕到即拆 ⇒ 該局不該被標；但「輸競態」那趟整段捕不到、只能靠 8 秒大廳認輸閘，快速進場仍會有一發建構子被看到——縮窗把「整局留膛」壓成「進場那一刻前」，降的是被標頻率，不是保證零。沒有新增開關（照樣 21 顆）、不改版面、不讀也不寫 ro_gfx_cal、不包覆／替換任何 native API、不比對站方文案。；v1.4.37〔補跑放寬〕站方那顆 x3 是開局難度的 pace（白名單 hh=[1,2,3]、開局經 Z4 上報 speed，main:20208／46989），腳本不碰；腳本的遊戲速度本來就乘在它上面（站方 advance(seconds×pace)，main:1123），實際約＝pace×腳本倍率。舊版每幀最多補 12 步，x3×x10 在 60Hz 只到約 15 倍；改成上限隨倍率放寬（ceil(倍率×6)）＋每幀補跑 10ms 時間預算（寧可慢不卡死），監控頁多一行「實際推進比」（run.time 前進量÷真實秒數，含站方暫停）與預算觸頂次數。沒有新增開關、不改版面、不讀也不寫 ro_gfx_cal、不碰 difficulty.pace。；v1.4.38〔介面縮放〕面板左下角多一列縮放（−／＋／自動），範圍 105%～140%、每格 5%：105%＝1920×1080 的視覺大小、140%＝2560×1440（原本固定值）；「自動」依視窗寬度換算（寬 1920→105%、2560→140%，視窗改大小即時跟著變），手動值寫進自己的設定鍵 uiScale（0＝自動），重新整理照樣記得。只動面板自己的 transform／寬高，不碰站方任何欄位；不是開關（照樣 21 顆）。；v1.4.42〔多站合併〕同一支腳本現在也在 ro.philforge.com（RO Survivors，實測載入的是同一支 build/main-B5fPZH1M.js、畫面元件 id 全部相同）與 s1.riftsurvivor.online（Rift Survivor，另一個 build 2026.12.18·9dbe6b7f，屬實驗支援：欄位名若被改過就捕不到實例、面板照樣報「尚未擷取」，不會亂按）上跑；面板標題多一個站別短碼（Fun／Phil／Rift），設定與站方存檔本來就是各網域各一份、互不干擾；@name 刻意不改，Tampermonkey 會直接覆蓋原本那一條。；v1.4.43〔戰後整理〕新增兩項（選卡頁「戰後整理」區）：①戰後自動穿高 GS 裝備——結算回大廳後按站方自己的〔角色〕鈕（#lobby-char）開面板，逐格（武器→盾→身體→披風→鞋→頭上中下→飾品1/2）看站方候選清單最上面那件（站方已按 GS 由高到低排、比身上高的標 ▲），有 ▲ 才按它的「裝備」；跳出「裝備後綁定帳號」或「要不要把卡片移過去」的站方確認窗就按主要鈕（確認／移卡），只在我們剛按過裝備的 4 秒內才代按；別的角色穿著的不碰；做完按返回回大廳。②自動賣出（關／普通以下／優良以下／稀有以下／史詩以下，刻意不給傳說）——走站方礦石商人（NPC vendor）的賣出頁：逐顆按站方自己的「標記這個品質全部」鈕（只按沒亮的，站方會自己跳過有人穿著與上鎖保護的），再按賣出並確認。兩項都只呼叫站方直接掛的 onclick（不產生非信任事件），自動刷關會等它們做完才進下一輪；一鍵頁診斷行寫目前做到哪一步。另：遊戲速度＞1 時監控頁與刷關診斷直接講明伺服器會以 runTooFast 拒收該局獎勵——這是站方伺服器端的時間核對，腳本不提供繞過。；v1.4.44：①大廳隱藏路人改成在站方畫這一幀「之前」先藏（站方其他玩家的造型是非同步載入、在兩幀之間才掛進場景，舊版畫完才藏＝先露一幀），不再秒出現秒消失；②「未完成的一局」改成獨立處理：不再只活在自動刷關裡，只開自動進場或什麼都沒開時，選了繼續／捨棄照樣代按；③技能偏好欄改顯示中文名（照站方 skillDef 名稱，記在本機），可直接打中文或 id；已學／可學清單拿掉捲動條直接展開；④新增〔寶箱道具〕偏好清單：列出這局持有與見過的寶箱道具（站方 runItemName 中文名），點一下＝優先順序，排越前面越優先，開了「寶箱允許換裝」時偏好的道具可以換掉同部位的；⑤自動賣出多一個「每幾場賣一次」（每場／3／5／10 場），穿裝仍每場做；⑥三站 NPC 對照：survivors-ro.fun 節慶 festival、聖誕 santa（#christmas 面板）、遠征 captain、礦石商 vendor；philforge 聖誕的 NPC id 是 xmas、借用節慶的 #festival 面板，南門的遠征隊長先跳「單人／組隊」選單（腳本按 data-captain-action=solo，有隊伍時不代按離隊）——兩站都改成自動認得。；v1.4.45：修 Rift Survivor「面板一下就不見」——Rift 的載入頁在遊戲載好後會把整頁內容換掉，連我們掛上去的面板與樣式一起清掉，舊版只看「面板物件存在」就不重畫；現在每一輪檢查面板與樣式還在不在頁面上，被移走就原樣掛回（位置、分頁、設定都保留）。；v1.4.46：修 Rift 面板開關切不動——Rift 在 document 掛了提示框處理，點到帶 title 的元素就 preventDefault，面板開關（label 有說明文字）的勾選因此被取消；面板內的 click 現在停在面板本身不再往 document 冒泡（站方 window 擷取階段的記錄照常先收到，不影響它）。Rift 實測大廳與局內都捕得到，拿掉（實驗）標記；標題列改短，不再擠成兩行。；v1.4.47：修 Rift 面板「點了開關、設定卻沒變」——Rift 載入頁會把整頁內容複製一份換上，我們的面板跟著被複製成一個沒接任何功能的空殼，1.4.45 再把真的面板掛回去後兩個疊在一起，點到的是空殼；現在每一輪移除不是自己的面板複製品，只留真的那一個。；v1.4.48：修 Rift 面板分頁與開關全都點不動——Rift 載入頁用 document.open() 重寫整份文件，瀏覽器會把當時文件裡所有節點（含我們的面板）與 window 上的監聽器一併清空；1.4.45 把同一個面板原樣掛回＝沒有處理器的空殼。現在偵測到面板被移出頁面就整個重建（分頁、開關、拉條、拖曳都重新接上，位置與分頁照舊），被清掉的閒置偵測監聽也重新掛上。；v1.4.49〔劇情走法併入 JERRY 版三項〕①沒有劇情目標、但站方樓梯（run.gate＝{down,up,open,crossed}）開了還沒走 ⇒ 自動走去下層階梯那個傳送圈（站方 walk.warpFrom 座標，要踩到圈上才換層，所以這一段抵達判定收到 6px）；②通關後站方那張「未完待續」（showDialog 只有一顆主要鈕、疊在結算畫面上）在開著自動劇情或自動刷關時代按掉，判準只看結構（結算畫面可見＋對話窗恰好一顆主要鈕、沒有輸入框、不是難度窗），不比對文案；③自動劇情走位＋自動走位都開時，往劇情目標走的方向會加上躲怪推力（半徑內有怪才加，沿用走位警戒半徑），推出去的點仍要過站方 lineClear 才採用。對話推進照舊直接呼叫站方 story.advance()，不合成 pointerdown。；v1.4.50：修 Rift「一直重複進關卡」——Rift 進關要載很久（553 個資源），載入空檔或沒接成功退回大廳時，「未完成的一局」被一再代按繼續。現在①站方轉場載入窗（#loading）可見、或收掉後 5 秒內，所有會進關的代按（繼續未完成的一局、刷關按開始／出發／確認、自動進場按開始遊戲、戰後整理）一律等；②按過「繼續」至少隔 20 秒才可能再按；③連續 3 次按了繼續都沒真的進到局內（HUD 穩定 10 秒才算進到）就停手交給你，狀態寫在一鍵頁診斷。；v1.5.0〔序號版〕需要序號才能用：RONSV. 開頭、ECDSA P-256／SHA-256 離線驗章（與管理端序號機 signcore.mjs 同一套規則與同一把金鑰，版別 nsv，JERRY 的 ROJERRY. 序號不通用）；支援通用／綁本機裝置碼／綁玩家帳號（讀站方 ro-survivors-session 的帳號名稱，token 不碰）、到期、防時間回撥、每 10 分鐘重驗、換帳號即時重驗。沒有有效序號時：面板照常顯示並開在新的〔序號〕分頁，但進場、刷關、選牌、走位、吸物、倍率、無敵、戰後整理、一鍵功能全部停用；序號中途失效會把腳本開過的效果收回（無敵、站方自動選牌旗標、搖桿、倍率）。全程不連任何主機。；v1.5.1：〔清除序號〕同時清空輸入框（舊版只刪存起來的序號，框裡貼過的字還留著，看起來像沒清掉）；狀態行改成清楚寫「已清除」。；v1.5.2：直接吃原本 JERRY 序號機發的 ROJERRY. 序號（同一把金鑰、同一套 e=jerry 規則，綁帳號的綁定碼與 JERRY 序號機逐字相同），RONSV. 序號照舊也認；序號機不必改。；v1.5.3：①〔完全隱藏選卡畫面〕加保險：選卡窗藏著超過 1.5 秒還沒被選掉（腳本不處理的牌、或腳本停手時），就把它顯示出來讓你自己選，窗關掉後再恢復隱藏——不再藏著卡死遊戲；②〔自動推關〕擴到遠征：開著時遠征刷關每輪挑目前進得去的最高關（新關卡解鎖就往前推，進不去就往下一關找），關掉時照舊固定刷上次成功那一關。；v1.5.4：修失事船 1 樓「找到通往船艙的樓梯」停在拱門下不走——任務目標（樓梯）在座標上就在拱門牆後、直線不到 40px，舊版直接判「抵達」停下；96px 內的「直線接近」捷徑也會朝牆走。現在「近」還要站方 lineClear 看得見目標才算抵達／才走直線，隔著牆就照常算路，站方路線走不通時挑「落點到得了目標」的那個傳送點（這一段就是右邊那顆）。；v1.5.5：修失事船（及其他劇情）綁架之後「無目標」原地不動——站方送 6 級後會開一個鎖住的道具轉盤（同一個選卡窗，轉約 5 秒才解鎖，轉完的回呼才設下一個目標），舊版在鎖住時點掉兩次點擊額度、第 4 秒的強制收尾又把這張不認得的窗直接收掉，回呼沒跑，看門狗再把狀態收成 playing ⇒ 永遠沒目標。現在：①這類窗等站方解鎖（#pk-hint 出現文字）才點一次；②強制收尾只處理升級／寶箱／神格三種認得的牌，不認得的窗絕不收；③劇情任務沒有目標點（例如「擊敗 Ghostring」）時，自動劇情走向場上的王。；v1.5.6〔遠征關卡選單〕冒險頁新增「遠征關卡」：自動推進（每輪挑進得去的最高一般關，季節關不算）／固定刷上次那關／清單裡任一關單獨一直刷。關卡清單每次站方遠征面板打開時就從那份卡片讀下來（.stg-card 的 data-i／名稱／等級／開放狀態／季節標記），三個站各記各的（存在各自網域，philforge 的季節關與分頁也照讀），不寫死任何關卡名稱或數量；選定的關卡還沒解鎖或進不去時停在等待並寫明原因，不會改刷別關。〔自動推關〕回到只管無盡塔（1.5.3 臨時借用它的遠征推進改由這個選單決定）。；〔劇情模式〕改成會記住（存在 storyMode 設定鍵），重新整理不再自動關掉。；v1.5.7：修失事船「走下樓梯前往船艙」站在樓梯旁不下去——站方的劇情標記只是樓梯附近的一個點，真正換層要踩上站方 gate.down 那個傳送圈；舊版有劇情目標時不看 gate，走到標記 40px 內就判抵達停下。現在只要站方樓梯已開（gate.open）又還沒走過（!gate.crossed），就優先把下樓傳送圈當目標，走到圈中心 6px 內踩上去。；v1.5.8：樓梯段改成「遠的時候跟站方劇情目標與箭頭走、到樓梯 4 格內才改踩下樓傳送圈」——1.5.7 一開樓梯就把整張圖外的傳送圈當目標自己算路，在船東側卡在「算路中」，不跟站方已畫好的箭頭。；v1.5.9：劇情關裡〔自動清場〕（全圖打怪）自動暫停——站方劇情常靠特定的怪與王推進（例如 Ghostring 王、機關階段清怪），一口氣清場會打亂流程；離開劇情關就恢復。只看站方自己的劇情欄位（run.story／run.isStory），一鍵頁的「立即清場一次」手動鈕不受影響。
// @match        https://game.survivors-ro.fun/*
// @match        https://ro.philforge.com/*
// @match        https://s1.riftsurvivor.online/*
// @run-at       document-start
// @grant        none
// @homepageURL  https://github.com/luokuowei/survivors-ro-mod
// @updateURL    https://raw.githubusercontent.com/luokuowei/survivors-ro-mod/main/survivors-ro-mod.user.js
// @downloadURL  https://raw.githubusercontent.com/luokuowei/survivors-ro-mod/main/survivors-ro-mod.user.js
// ==/UserScript==

(function () {
  "use strict";

  const W = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
  const SELF_VER = "1.6.47";
  // v1.4.42〔多站合併〕三個網域共用這一支；站別只用來上牌與講清楚 Rift 那條是實驗支援，邏輯不分岔。
  const SITE = (function () {
    const h = String((W.location && W.location.hostname) || "");
    if (/(^|\.)riftsurvivor\.online$/.test(h)) return { key: "rift", tag: "Rift", name: "Rift Survivor", exp: false };
    if (/(^|\.)philforge\.com$/.test(h)) return { key: "phil", tag: "Phil", name: "RO Survivors", exp: false };
    return { key: "fun", tag: "Fun", name: "Novice Survivors", exp: false };
  })();
  // v1.4.31 起 @name 帶版號 ⇒ 同一站可能同時裝著好幾條，而 document-start 只有先跑的那份會生效。
  // 「裝了新版卻等於沒裝」最難查，所以被擠掉的那一份要當場把自己的版號留給在跑的那份上牌，而不是靜默返回。
  // v1.4.33 起 @name 回到不帶版號的穩定名（使用者指示：新版本直接更新同一條，不再每版新安裝一條）；
  // 這條記錄機制保留，用來抓帶版號的舊副本（1.4.31～1.4.32），那些條目要由使用者手動刪一次。
  // 這條只做記錄：不讀也不寫站方任何欄位、端點與存檔。
  if (W.__SURV_MOD__) {
    try {
      const d = Array.isArray(W.__SURV_MOD_DUPS__) ? W.__SURV_MOD_DUPS__ : (W.__SURV_MOD_DUPS__ = []);
      d.push({ ver: SELF_VER, win: W.__SURV_MOD__.version, at: Date.now() });
      console.warn("[Novice Survivors] " + SELF_VER + " 沒生效（在跑的是 " + W.__SURV_MOD__.version + "）；Tampermonkey 請只留一條。");
    } catch (_) {}
    return;
  }

  const origDefine = Object.defineProperty;

  const MOD = {
    version: SELF_VER,
    run: null,
    lobby: null,
    mods: {
      god: false,
      lockHp: false,
      autoPick: true,
      autoReward: true,
      autoChest: true,
      autoVacuum: true,
      autoStage: true,
      farmFestival: false,
      farmSanta: false,
      farmExpedition: false,
      autoStory: false,
      autoDialog: false,
      resumeChoice: "ask",
      autoEnter: false,
      charPick: "auto",
      charName: "",
      autoBoss: false,
      autoDeviceRetry: true,
      autoFinish: true,
      autoGacha: "off",
      gachaSkip: true,
      autoStocking: false,
      autoRelogin: true,
      netRecover: true,
      autoNewVersion: true,
      pullMode: "off",
      activeTab: "adv",
      hidePicker: true,
      hideLobby: false,
      camFar: false,
      smartPick: true,
      chestSwap: true,
      autoKite: false,
      kiteSmart: true,
      autoReviveMate: false,
      autoKill: false,
      killEvery: 800,
      dmgMult: 1,
      cdMult: 1,
      castMult: 1,
      moveMult: 1,
      gameSpeed: 1,
      expMult: 1,
      lootMult: 3,
      kiteRadius: 320,
      bossKeep: 220,
      prefIds: "",
      deityPrefIds: "",
      perkReroll: false,
      perkRerollCard: false,
      perkBanishUp: false,
      perkFocus: false,
      perkBanish: false,
      perkMinRarity: "2",
      banishIds: "",
      autoRevive: false,
      sellTiers: "",
      noShield2H: true,
      ignoreGfxHalt: false,
      fullDay: false,
      wbAuto: false,
      wbLead: "2",
      wbDmgMult: "3",
      wbSched: "30",
      wbMode: "both",
      wbSpeedLock: true,
      autoChannel: "random",
      cuAuto: false,
      cuTarget: "4",
      cuReserve: "0",
      cuMode: "batch",
      expStage: "last",
      storyMode: false,
      chestPrefIds: "",
      cpReroll: false,
      cpRerollCard: false,
      cpFocus: false,
      cpBanish: false,
      cpMinQ: "2",
      chestBanIds: "",
      sellEvery: "1",
      uiScale: 0,
      autoEquip: false,
      autoSellQ: "off"
    },
    picks: [],
    api: {}
  };
  W.__SURV_MOD__ = MOD;

  // ---- 面板設定持久化（重新整理記住開關）----
  const CFG_KEY = "ro-svm-mods.v1";
  function loadCfg() {
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return;
      const obj = JSON.parse(raw) || {};
      for (const k of Object.keys(MOD.mods)) {
        if (Object.prototype.hasOwnProperty.call(obj, k) && typeof obj[k] === typeof MOD.mods[k]) MOD.mods[k] = obj[k];
      }
      // 政策型字串只認這三個值：髒值留著會讓下拉選單選空、判定的 else 分支變成亂按，所以一律退回「交給我處理」。
      if (MOD.mods.resumeChoice !== "continue" && MOD.mods.resumeChoice !== "discard") MOD.mods.resumeChoice = "ask";
    } catch (_) {}
  }
  function saveCfg() {
    try { localStorage.setItem(CFG_KEY, JSON.stringify(MOD.mods)); } catch (_) {}
  }
  loadCfg();

  // ==== v1.5.0〔序號版〕離線驗章（與管理端序號機 signcore.mjs 同一套規則，版別 nsv＝RONSV. 開頭）====
  // 序號格式：RONSV.<payload b64url>.<signature b64url>；payload＝G1|e=nsv|k=<核發ID>|m=<T|P>|d=<綁定碼|0>|x=<到期秒>[|b=<綁定方式>][|a=<帳號>]
  // ECDSA P-256／SHA-256（WebCrypto），全程離線、不連任何主機。JERRY 的 ROJERRY. 序號在這裡一律不認（e= 與前綴都不同）。
  // 公鑰：序號機 keys/public-key.spki.txt 那一把（與 JERRY 共用同一把金鑰；不同的只有版別），外加 12-01 那把備用。
  const LIC_PUB_KEYS = [
    "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE5OfFGVepzmwB2kH-c6ybYNlJcomao3fIf85Y6azEnh5YOr_dSCW5EtoUnK3pshftCCk0WWB-ktPOr58ct-nH4Q",
    "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEco-Txn5d0EZhes6wWRo6hudwZBy-t84Xadz660b3MRr-49LlWdgBoXwRRaYaUbKWyMUNduTILFiCggc8PfIufg"
  ];
  // v1.5.2：原本的 JERRY 序號機（ROJERRY.／e=jerry）直接可用；RONSV.（e=nsv）照舊也認。版別由序號開頭決定。
  const LIC_EDITION = "jerry";
  const LIC_SERIAL_RE = /^(ROJERRY|RONSV)\.([A-Za-z0-9_-]{10,220})\.([A-Za-z0-9_-]{80,120})$/;
  const licEditionOf = (prefix) => (prefix === "RONSV" ? "nsv" : "jerry");
  // v1.6.5〔序號綁網站〕RONSV. 序號的 payload 最後一欄 s=fun.phil.rift（序號機勾哪幾個站），簽章涵蓋這一欄。
  // ROJERRY. 序號格式裡沒有網站欄（JERRY 腳本只收 6～8 欄，不能加），所以只能整枚收或整枚不收：
  //   LIC_JERRY_SITES＝ROJERRY 序號可以用在哪些站。要讓舊 ROJERRY 序號失效就改成 []。
  const LIC_JERRY_SITES = ["fun", "phil", "rift"];
  const LIC_SITE_NAME = { fun: "Novice Survivors（survivors-ro.fun）", phil: "RO Survivors（philforge）", rift: "Rift Survivor（riftsurvivor）" };
  const licSitesText = (arr) => arr.map((k) => LIC_SITE_NAME[k] || k).join("、");
  const LIC_STORE_KEY = "ro-svm-lic.v1";     // 驗過的序號本體（換頁不用重貼）
  const LIC_DEV_KEY = "ro-svm-dev.v1";       // 本機隨機 salt → 裝置碼
  const LIC_WM_KEY = "ro-svm-wm.v1";         // 見過的最大時間（防時間回撥）
  const LIC_ROLLBACK_MS = 10 * 60 * 1000;
  const LIC_REVERIFY_MS = 10 * 60 * 1000;
  const LIC_ACCT_MAX = 40;
  const LIC_B32 = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const LIC_BIND_TEXT = { none: "通用", dev: "綁本機", acct: "綁玩家帳號" };
  const LIC_IP_BIND = { ip24: 1, ip: 1, ipr: 1 };
  const lic = { ok: false, checking: false, serial: "", reason: "尚未啟用序號（自動功能全停）", mode: "", keyId: "", expMs: 0, bind: "", reverifyAt: 0, acctKey: "", acctScanAt: 0 };
  let licDev = "", licAcctCode = "", licAcctName = "", licWm = 0, licWmSavedAt = 0, licWasOk = false;

  const licGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (_) { return d; } };
  const licSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const licBytes = (s) => new TextEncoder().encode(s);
  function licB64(txt) {
    const b64 = String(txt).replace(/-/g, "+").replace(/_/g, "/");
    const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function licB32(bytes, n) {
    let out = "", acc = 0, bits = 0;
    for (let i = 0; i < bytes.length; i++) { acc = (acc << 8) | bytes[i]; bits += 8; while (bits >= 5) { bits -= 5; out += LIC_B32.charAt((acc >>> bits) & 31); } }
    return out.slice(0, n);
  }
  const licNormCode = (s) => String(s || "").toUpperCase().replace(/[^2-9A-Z]/g, "");
  const licGroup = (s) => { const c = licNormCode(s); return c.length === 10 ? c.slice(0, 5) + "-" + c.slice(5) : c; };
  const licNormAcct = (name) => String(name == null ? "" : name).replace(/\|/g, "").replace(/[\x00-\x1f]/g, " ").trim().toLowerCase().replace(/\s+/g, " ");
  async function licSha32(text) {
    if (!W.crypto || !crypto.subtle) return "";
    const d = await crypto.subtle.digest("SHA-256", licBytes(text));
    return licB32(new Uint8Array(d), 10);
  }
  const licDevBy = {};
  async function licDeviceCode(ed) {
    ed = ed || LIC_EDITION;
    if (licDevBy[ed]) return licDevBy[ed];
    let salt = licGet(LIC_DEV_KEY, "");
    if (!/^[0-9a-f]{32,64}$/.test(salt)) {
      const buf = new Uint8Array(16);
      try { crypto.getRandomValues(buf); } catch (_) { for (let i = 0; i < 16; i++) buf[i] = Math.floor(Math.random() * 256); }
      salt = Array.prototype.map.call(buf, (b) => b.toString(16).padStart(2, "0")).join("");
      licSet(LIC_DEV_KEY, salt);
    }
    licDevBy[ed] = await licSha32(ed + "|dev|" + salt);
    if (ed === LIC_EDITION) licDev = licDevBy[ed];
    return licDevBy[ed];
  }
  // 玩家帳號：只讀站方 session 存檔裡的 name／id（ro-survivors-session；訪客是 ro-survivors-guest-session），token 一律不碰。
  // v1.6.6〔philforge 信箱登入〕philforge 的帳號是雲端存檔那套（cloud-save.js，信箱＋密碼／驗證碼），
  // 登入後 session 存在 localStorage「ro-survivors.cloud-auth.v1:<伺服器>:<路徑>」，遊戲大廳那邊卻仍是訪客身分。
  // 綁帳號序號在這站就認那個信箱：只取 user.email 一欄，token 一概不讀、不留、不顯示。
  function licCloudEmail() {
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i) || "";
        if (!k.startsWith("ro-survivors.cloud-auth.v1:")) continue;
        if (/:(remembered-email|mail-cooldowns|guest|progress.*|emblems.*)$/.test(k) || /-emblems/.test(k)) continue;
        let o = null;
        try { o = JSON.parse(localStorage.getItem(k) || "null"); } catch (_) { o = null; }
        const u = o && (o.user || (o.currentSession && o.currentSession.user));
        const em = u && typeof u.email === "string" ? u.email.trim() : "";
        if (em) return em;
      }
    } catch (_) {}
    return "";
  }
  function licAcctView() {
    const v = { logged: false, guest: false, name: "", id: "" };
    if (SITE.key === "phil") {
      const em = licCloudEmail();
      if (em) { v.logged = true; v.name = em; v.cloud = true; return v; }
    }
    for (const [k, g] of [["ro-survivors-session", false], ["ro-survivors-guest-session", true]]) {
      let raw = null;
      try { raw = localStorage.getItem(k); } catch (_) {}
      if (!raw) { try { raw = sessionStorage.getItem(k); } catch (_) {} }
      if (!raw) continue;
      try {
        const o = JSON.parse(raw);
        if (o && typeof o === "object") { v.logged = true; v.guest = g || !!o.guest; v.name = String(o.name || "").trim(); v.id = String(o.id || ""); return v; }
      } catch (_) {}
    }
    return v;
  }
  function licParse(txt, edition) {
    const parts = String(txt || "").split("|");
    const ed0 = edition || LIC_EDITION;
    if (parts.length < 6 || parts.length > (ed0 === "nsv" ? 9 : 8)) return null;
    if (parts[0] !== "G1" || parts[1] !== "e=" + ed0) return null;
    const out = {};
    for (const p of parts.slice(2)) { const i = p.indexOf("="); if (i < 1) return null; out[p.slice(0, i)] = p.slice(i + 1); }
    if (!out.k || (out.m !== "T" && out.m !== "P") || !out.d || !/^\d{1,12}$/.test(String(out.x || ""))) return null;
    if (out.d !== "0" && !/^[2-9A-Z]{10}$/.test(out.d)) return null;
    if (out.b !== undefined && !LIC_BIND_TEXT[out.b] && !LIC_IP_BIND[out.b]) return null;
    if (out.a !== undefined && out.b !== "acct") return null;
    if (out.b === "acct" && !out.a) return null;
    if (out.s !== undefined && (ed0 !== "nsv" || !/^(fun|phil|rift)(\.(fun|phil|rift)){0,2}$/.test(out.s))) return null;
    return out;
  }
  // 判定順序與序號機 verifySerial 相同：格式 → 內容 → 簽章 → 到期 → 綁定
  async function licVerify(raw) {
    const serial = String(raw || "").trim();
    const m = LIC_SERIAL_RE.exec(serial);
    if (!m) return { ok: false, msg: "序號格式不對：請整段複製（ROJERRY. 或 RONSV. 開頭，中間有兩個小數點）" };
    const ed = licEditionOf(m[1]);
    if (!W.crypto || !crypto.subtle) return { ok: false, msg: "這個頁面不支援驗章（需要 https）" };
    let payloadTxt, sig;
    try { payloadTxt = new TextDecoder().decode(licB64(m[2])); sig = licB64(m[3]); } catch (_) { return { ok: false, msg: "序號損毀" }; }
    const p = licParse(payloadTxt, ed);
    if (!p) return { ok: false, msg: "序號內容不認識" };
    let good = false;
    for (const spki of LIC_PUB_KEYS) {
      try {
        const key = await crypto.subtle.importKey("spki", licB64(spki), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
        if (await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, key, sig, licBytes(payloadTxt))) { good = true; break; }
      } catch (_) {}
    }
    if (!good) return { ok: false, msg: "簽名不符（不是這台序號機發的）" };
    const expMs = Number(p.x) * 1000;
    const bind = p.b || (p.d === "0" ? "none" : "dev");
    const sites = ed === "nsv" ? (p.s ? String(p.s).split(".") : []) : LIC_JERRY_SITES.slice();
    const base = { payload: p, expMs, bind, mode: p.m, keyId: p.k, sites };
    if (ed === "nsv" && !p.s) return Object.assign({ ok: false, msg: "這枚 RONSV 序號沒有指定網站（舊格式），請向賣家換發" }, base);
    if (!sites.includes(SITE.key)) return Object.assign({ ok: false, msg: sites.length ? "這枚序號不能用在這個網站，只限：" + licSitesText(sites) : "ROJERRY 序號已停用，請向賣家換發 RONSV 序號" }, base);
    if (expMs <= Date.now()) return Object.assign({ ok: false, msg: "序號已到期" }, base);
    if (LIC_IP_BIND[bind]) return Object.assign({ ok: false, msg: "IP 綁定已停用，請向賣家換發帳號綁定序號" }, base);
    if (bind === "dev" && p.d !== (await licDeviceCode(ed))) return Object.assign({ ok: false, msg: "裝置碼不符（這枚綁的是別台電腦）" }, base);
    if (bind === "acct") {
      const a = licAcctView();
      if (!a.logged || a.guest || !a.name) return Object.assign({ ok: false, hold: true, msg: "這枚綁玩家帳號：請先登入遊戲帳號（訪客不行）" }, base);
      const code = await licSha32(ed + "|acct|" + licNormAcct(a.name));
      // v1.6.31〔多帳號〕序號機 1.4.0 起一枚 RONSV 可以綁 1～4 組帳號（a 欄用「,」接起來，例如 Rift 用信箱、Fun／Phil 用帳號名）；
      // a 欄在簽章範圍內，改不了。目前登入的帳號等於清單裡任何一組就算對；只綁一組的舊序號照舊比綁定碼。
      const list = String(p.a || "").split(",").map(licNormAcct).filter(Boolean);
      if (code !== p.d && !(ed === "nsv" && list.includes(licNormAcct(a.name)))) return Object.assign({ ok: false, msg: "目前登入的帳號（" + a.name + "）不在序號綁定的帳號裡" + (list.length ? "：" + list.join("、") : "") }, base);
    }
    return Object.assign({ ok: true }, base);
  }
  function licAllowedNow() {
    const t = Date.now();
    if (licWm - t > LIC_ROLLBACK_MS) { lic.ok = false; lic.reason = "系統時間被往回調，序號暫停（把時間調回來就恢復）"; return false; }
    if (t > licWm) { licWm = t; if (t - licWmSavedAt > 60000) { licWmSavedAt = t; licSet(LIC_WM_KEY, String(t)); } }
    if (lic.ok && lic.expMs <= t) { lic.ok = false; lic.reason = "序號已到期"; }
    return lic.ok;
  }
  // v1.6.9〔世界王〕打世界王（philforge 的蟻后 Maya，stage ant_nest）時腳本全部功能停止：
  // 討伐點數是全服共用排行，腳本的無敵／傷害倍率／倍速會變成洗分。licOk() 在這段期間回 false，
  // 剛進場那一刻走 licSuspend 把已套用的效果收回（無敵關掉、站方捷徑還原、走位歸零）。結算畫面出現就解除。
  const WB_STAGE = "ant_nest";
  let wbHoldNow = false;
  function wbHoldCheck() {
    const r = MOD.run;
    let on = false;
    // v1.6.24：倒地、結算畫面也算在世界王那局裡（舊版倒地就解除 ⇒ 自動復活、無敵這些會在王戰裡醒過來）；回到南門／大廳才解除。
    try { on = !!(r && r.stats && String(r.stageId || "") === WB_STAGE && !document.body.classList.contains("in-lobby") && !document.body.classList.contains("in-south-gate-town")); } catch (_) { on = false; }
    // v1.6.22：舊版只看「這局還是蟻后」，回到南門後 MOD.run 還留著那個已結束的局 ⇒ 一直顯示世界王中、全部功能停住（南門 NPC 都不點）。
    wbHoldNow = on;
    return on;
  }
  // v1.6.46：王戰中功能全部恢復（使用者要求），只有刷關與大廳雜事暫停（tickFarm／戰後整理／卡片升階各自看 wbHold）。
  function licOk() { return lic.ok && licAllowedNow(); }
  // 世界王戰中額外放行（使用者要求）：自動吸物＋吸箱、鎖血、奪寶率、經驗倍率（2026-12-20）、傷害倍率（2026-12-21）。其他（無敵、冷卻、倍速、走位…）照樣停。
  function wbBoostOk() { return wbHoldNow && lic.ok && licAllowedNow(); }
  let wbSettleAt = 0;
  let wbBoostRun = null;
  function wbLimitedTick(r) {
    const m = MOD.mods, now = Date.now();
    gfxWatch();
    if (gfxInfo.halt && !m.ignoreGfxHalt) return;
    pickAllowedAt = now;
    try { pickerObsEnsure(); } catch (_) {}
    if (r && r.stats && !shown("gameover")) {
      try { if (!!r.autoPick !== !!m.autoPick) r.autoPick = !!m.autoPick; } catch (_) {}
      try { if (!!r.autoChest !== !!m.autoChest) r.autoChest = !!m.autoChest; } catch (_) {}
      try { handlePicker(r); } catch (_) {}
      // 王戰中額外放行：鎖血、自動吸物＋吸箱；經驗倍率與奪寶率走 recomputeStats／mysteryDrop 掛勾（進王戰時重算一次）。
      if (m.lockHp && typeof r.stats.maxHp === "number" && r.hp < r.stats.maxHp) { try { r.hp = r.stats.maxHp; } catch (_) {} }
      if (m.autoVacuum && r.state === "playing") { try { lastVac = vacuumRun(r, storyCalm); } catch (_) {} }
      if (wbBoostRun !== r) { wbBoostRun = r; try { if (typeof r.recomputeStats === "function") r.recomputeStats(); } catch (_) {} }
    }
    // 一鍵頁的純畫面功能（全白天、鏡頭最遠）在王戰中照常。
    if (m.fullDay) { try { tickFullDay(); } catch (_) {} }
    if (m.camFar) { try { camZoomFar(); } catch (_) {} }
    if (shown("gameover") && m.wbAuto) {
      if (!wbSettleAt) wbSettleAt = now;
      if (now - wbSettleAt > 2500 && press(document.getElementById("btn-restart"))) { wbSettleAt = 0; wb.note = "世界王結束，返回南門"; }
    } else wbSettleAt = 0;
  }
  function wbSettleTick(now) {
    if (shown("gameover") && MOD.mods.wbAuto) {
      if (!wbSettleAt) wbSettleAt = now;
      if (now - wbSettleAt > 2500 && press(document.getElementById("btn-restart"))) { wbSettleAt = 0; wb.note = "王戰結束，返回南門"; }
    } else wbSettleAt = 0;
  }
  async function licCheck(raw, save) {
    lic.checking = true;
    let res;
    try { res = await licVerify(raw); } catch (e) { res = { ok: false, msg: "驗章失敗：" + String((e && e.message) || e).slice(0, 30) }; }
    lic.checking = false;
    lic.serial = String(raw || "").trim();
    lic.mode = res.mode || ""; lic.keyId = res.keyId || ""; lic.expMs = res.expMs || 0; lic.bind = res.bind || ""; lic.sites = res.sites || [];
    lic.ok = !!res.ok;
    lic.reason = res.ok ? "" : res.msg;
    lic.reverifyAt = Date.now() + LIC_REVERIFY_MS;
    if (res.ok && save) licSet(LIC_STORE_KEY, lic.serial);
    try { licRefreshUi(); refreshPanelState(); } catch (_) {}
    return res;
  }
  function licClear() {
    try { localStorage.removeItem(LIC_STORE_KEY); } catch (_) {}
    lic.ok = false; lic.serial = ""; lic.reason = "已清除序號（自動功能全停）"; lic.expMs = 0; lic.bind = ""; lic.mode = "";
    try { licRefreshUi(); refreshPanelState(); } catch (_) {}
  }
  // 每一輪：帳號切換就重驗；每 10 分鐘重驗一次簽章；剛失效那一刻把腳本自己開過的效果收回來。
  function licTick() {
    const t = Date.now();
    if (t - lic.acctScanAt > 1000) {
      lic.acctScanAt = t;
      const a = licAcctView();
      const key = a.logged ? (a.guest ? "g" : "a") + a.id + "|" + licNormAcct(a.name) : "";
      if (key !== lic.acctKey) {
        lic.acctKey = key; licAcctName = a.logged && !a.guest ? a.name : "";
        licAcctCode = "";
        if (licAcctName) licSha32(LIC_EDITION + "|acct|" + licNormAcct(licAcctName)).then((c) => { licAcctCode = c; try { licRefreshUi(); } catch (_) {} });
        if (lic.serial && !lic.checking) licCheck(lic.serial, false);
      }
    }
    if (lic.serial && !lic.checking && t > lic.reverifyAt) licCheck(lic.serial, false);
    const ok = licOk();
    if (licWasOk && !ok) licSuspend();
    licWasOk = ok;
    return ok;
  }
  function licSuspend() {
    const r = MOD.run;
    try { if (r) { if (MOD.mods.god) r.god = false; r.autoPick = false; r.autoChest = false; setMove(r, 0, 0); dropStoryPath(r); if (typeof r.recomputeStats === "function") r.recomputeStats(); } } catch (_) {}
    try { applyHidePicker(); applyHideLobby(); } catch (_) {}
  }
  // ---- v1.6.26 診斷文字／設定匯出匯入 ----
  function twNow() { try { return new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false }); } catch (_) { return new Date().toISOString(); } }
  function diagText() {
    const L = [];
    L.push("【修改器診斷】v" + SELF_VER + "｜" + SITE.tag + "（" + location.host + "）｜" + twNow());
    try { L.push("序號：" + licStatusText()); } catch (_) {}
    try { L.push("世界王：" + (MOD.mods.wbAuto ? (wb.phase + "｜" + (wb.note || "—")) : "未開")); } catch (_) {}
    try { L.push("狀態列：\n" + (statusEl ? statusEl.textContent : "（面板未建）")); } catch (_) {}
    try { L.push("刷關診斷：" + (farmDiagEl ? farmDiagEl.textContent : "—")); } catch (_) {}
    try { const r = MOD.run; L.push("局：" + (r && r.stats ? `${r.state} 關卡${r.stageId || "?"} Lv${r.level} 敵${(r.enemies || []).length} BOSS${(r.bosses || []).filter((b) => b && !b.dead).length}` : "無") + "｜大廳：" + (MOD.lobby ? "已擷取" : "未擷取") + "｜body：" + String(document.body ? document.body.className : "")); } catch (_) {}
    try { const sh = ["picker", "gameover", "pause", "stages", "npc-dialog", "special-dungeons", "festival", "shop"].filter((id) => shown(id)); L.push("開著的視窗：" + (sh.join(",") || "無")); } catch (_) {}
    try { L.push("最近選牌：" + MOD.picks.slice(-5).map((p) => p.kind + ":" + (p.detail || "") + "/" + (p.how || "") + (p.ms != null ? "/" + p.ms + "ms" : "")).join("｜")); } catch (_) {}
    try { L.push("瀏覽器：" + navigator.userAgent.replace(/^Mozilla\/5\.0 /, "").slice(0, 140) + "｜分頁" + (document.hidden ? "背景" : "前景")); } catch (_) {}
    L.push("設定：" + JSON.stringify(MOD.mods));
    return L.join("\n");
  }
  function cfgExportText() {
    return JSON.stringify({ tool: "survivors-ro-mod", ver: SELF_VER, site: SITE.key, at: twNow(), mods: MOD.mods }, null, 1);
  }
  function cfgImportText(txt) {
    let obj;
    try { obj = JSON.parse(String(txt).trim()); } catch (_) { return "匯入失敗：不是有效的設定（JSON 格式錯誤）"; }
    if (obj && typeof obj === "object" && obj.mods && typeof obj.mods === "object") obj = obj.mods;
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) return "匯入失敗：內容不是設定";
    let n = 0, skip = 0;
    for (const k of Object.keys(obj)) {
      if (!Object.prototype.hasOwnProperty.call(MOD.mods, k)) { skip += 1; continue; }
      if (typeof obj[k] !== typeof MOD.mods[k]) { skip += 1; continue; }
      MOD.mods[k] = obj[k]; n += 1;
    }
    if (!n) return "匯入失敗：裡面沒有這一版認得的設定";
    if (MOD.mods.resumeChoice !== "continue" && MOD.mods.resumeChoice !== "discard") MOD.mods.resumeChoice = "ask";
    saveCfg();
    try { rebuildPanel(); } catch (_) {}
    return "已匯入 " + n + " 項設定" + (skip ? "（略過 " + skip + " 項不認得的）" : "") + "，面板已重建";
  }
  // ==== v1.6.42〔設定組合〕設定本來就是每個網站各存各的（localStorage 跟著網域）；這裡讓每站再存 3 組、一鍵套用，外加內建「安全組」。====
  const PRESET_KEY = "ro-svm-presets.v1";
  const PRESET_SAFE = { gameSpeed: 1, cdMult: 1, castMult: 1, moveMult: 1, pullMode: "off", killEvery: "30000" };
  function presetsLoad() { try { return JSON.parse(localStorage.getItem(PRESET_KEY) || "{}") || {}; } catch (_) { return {}; } }
  function presetSave(slot) {
    const all = presetsLoad();
    all[slot] = { at: Date.now(), mods: JSON.parse(JSON.stringify(MOD.mods)) };
    try { localStorage.setItem(PRESET_KEY, JSON.stringify(all)); return true; } catch (_) { return false; }
  }
  function presetApply(mods, why) {
    if (!mods) return "那一組還沒存過";
    Object.assign(MOD.mods, mods);
    saveCfg();
    try { applyStatsNow(); } catch (_) {}
    try { applyRunFlags(MOD.run); } catch (_) {}
    setTimeout(() => { try { rebuildPanel(); } catch (_) {} }, 0);
    return "已套用" + why;
  }
  function presetLabel(slot) {
    const p = presetsLoad()[slot];
    if (!p) return "組合" + slot + "（空）";
    try { return "組合" + slot + "（" + new Date(p.at).toLocaleDateString("zh-TW", { month: "numeric", day: "numeric" }) + "）"; } catch (_) { return "組合" + slot; }
  }

  function rebuildPanel() {
    try { if (panelEl) panelEl.remove(); } catch (_) {}
    try { if (styleEl) styleEl.remove(); } catch (_) {}
    panelEl = null; styleEl = null; skillSig = ""; chestSig = ""; npcSig = "";
    for (const n of document.querySelectorAll("#svm-panel")) { try { n.remove(); } catch (_) {} }
    buildPanel();
  }
  // ---- v1.6.26〔遊玩裝置〕philforge 雲端存檔的「遊玩租約」：前景每 25 秒續一次、58 秒到期；分頁在背景時站方不續（scheduleSync 看 document.hidden），
  // 到期就跳「遊戲已暫停，請重新連線以確認遊玩裝置」(deviceOffline) 並暫停遊戲。這張窗的「重試」就是站方自己的重新認領，自動按它。
  // 只認 deviceOffline 這一種（五種語言原文比對）；「帳號正在其他裝置使用」「已由另一台裝置接管」「本機和雲端進度不同」一律不碰，更不按「接管」。
  const DEV_OFFLINE_TXT = ["確認遊玩裝置", "confirm this device", "confirmar el dispositivo", "confirmar o dispositivo", "端末を確認"];
  const devRetry = { at: 0, n: 0, hourAt: 0, note: "" };
  function tickDeviceRetry(now) {
    if (!MOD.mods.autoDeviceRetry) return;
    const d = document.getElementById("cloud-device");
    if (!d || !d.open) return;
    const p = d.querySelector("p");
    const msg = String((p && p.textContent) || "");
    if (!DEV_OFFLINE_TXT.some((t) => msg.includes(t))) { devRetry.note = "遊玩裝置窗：不是斷線那種（不代按）"; return; }
    const again = document.getElementById("cloud-device-retry"), take = document.getElementById("cloud-device-takeover");
    if (!again || again.hidden || again.disabled || (take && !take.hidden)) return;
    if (now - devRetry.hourAt > 3600000) { devRetry.hourAt = now; devRetry.n = 0; }
    if (devRetry.n >= 30 || now - devRetry.at < 8000) return;
    if (press(again)) { devRetry.at = now; devRetry.n += 1; devRetry.note = "遊玩裝置斷線：已自動按「重試」（本小時第 " + devRetry.n + " 次）"; }
  }

  // ---- v1.6.27〔提早結束／離線救援／結算異常〕----
  // ① 結束遊戲：打贏關卡後的拾取倒數（計時器變紅、負數）期間，站方在 HUD 放一顆 #finish-btn「結束遊戲」（單人才有，main：lootUntil>=0 && !coop），
  //    onclick 直接呼叫 run.finishLoot()。開著就在它出現 2 秒後按（先讓吸物把地上的東西吸完）。
  const finishSt = { seenAt: 0, n: 0 };
  // ---- v1.6.34 節慶／聖誕扭蛋（philforge 的 #festival 面板，聖誕時同一張窗套 .xmas 外觀）----
  // 站方流程（main x9 → D）：按「打開／×9」→ roll 請求 + 至少 600ms → 畫九宮格輪盤 → 再硬等 C(n) 毫秒（1 顆 3 秒、9 顆 3.44 秒）才放開按鈕。
  // 跳過動畫：① CSS 把輪盤的 --spin／--delay 壓成 0（站方動畫都是 both/forwards，直接停在結果那格）；
  //           ② 只在按下的那 9 秒內把站方那兩段「純等動畫」的計時（600 與 C(1..9)）縮成 40ms，結果早就由伺服器算好，不影響抽到什麼。
  const gachaSt = { rolls: 0, balls: 0, fresh: 0, cards: 0, last: "", pending: 0, at: 0, newNames: [] };
  let gFastUntil = 0, gOrigST = null;
  const G_WAITS = (() => { const s = new Set([600, 3000]); for (let n = 2; n <= 12; n++) s.add(Math.round((2 + 0.18 * (n - 1)) * 1000)); return s; })();
  function gachaFastArm(now) {
    gFastUntil = now + 9000;
    if (gOrigST) return;
    const o = W.setTimeout;
    gOrigST = o;
    W.setTimeout = function (fn, ms, ...rest) {
      let d = ms;
      if (Date.now() < gFastUntil && typeof ms === "number" && G_WAITS.has(Math.round(ms))) d = 40;
      return o.call(this, fn, d, ...rest);
    };
  }
  function gachaFastOff() { if (gOrigST) { try { if (W.setTimeout !== gOrigST) W.setTimeout = gOrigST; } catch (_) {} gOrigST = null; } }
  function gachaCss() {
    const on = !!MOD.mods.gachaSkip;
    let s = document.getElementById("svm-gacha-skip");
    if (on && !s && document.head) {
      s = document.createElement("style"); s.id = "svm-gacha-skip";
      s.textContent = "#fe-reveal .fe-slot{--spin:.01s!important;--delay:0s!important}#fe-reveal .fe-tap{--done:0s!important}";
      document.head.appendChild(s);
    } else if (!on && s) s.remove();
  }
  function gachaPanel() {
    const mode = String(MOD.mods.autoGacha || "off");
    if (mode === "off" || !shown("festival")) return null;
    const box = document.getElementById("fe-gacha");
    if (!box || box.classList.contains("hidden")) return null;
    const xmas = !!document.querySelector("#festival .festival-window.xmas");
    if (mode === "xmas" && !xmas) return null;
    return { box, xmas };
  }
  function gachaPick(box) {
    const all = [...box.querySelectorAll("[data-open]")];
    const ok = all.filter((b) => !b.disabled);
    const many = ok.find((b) => Number(b.dataset.n) > 1);
    return { busy: all.length > 0 && ok.length === 0 && gachaSt.pending > 0, btn: many || ok.find((b) => Number(b.dataset.n) === 1) || null };
  }
  function gachaReadResult() {
    const slots = [...document.querySelectorAll("#fe-reveal .fe-slot")];
    if (!slots.length) return;
    gachaSt.rolls += 1; gachaSt.balls += slots.length;
    const fresh = slots.filter((s) => s.classList.contains("new") || s.classList.contains("card"));
    gachaSt.fresh += slots.filter((s) => s.classList.contains("new")).length;
    gachaSt.cards += slots.filter((s) => s.classList.contains("card")).length;
    for (const s of fresh) { const b = s.querySelector("b"); if (b) gachaSt.newNames.push(String(b.textContent || "").trim()); }
    if (gachaSt.newNames.length > 12) gachaSt.newNames = gachaSt.newNames.slice(-12);
    gachaSt.last = "抽了 " + slots.length + " 顆" + (fresh.length ? "，新：" + fresh.map((s) => String((s.querySelector("b") || {}).textContent || "").trim()).join("、") : "（都是重複→碎片）");
  }
  // 回傳 true＝扭蛋還要繼續（刷關先別按開始）
  function tickGacha(now) {
    gachaCss();
    if (gOrigST && now > gFastUntil) gachaFastOff();
    const gp = gachaPanel();
    if (!gp) { gachaSt.pending = 0; return false; }
    const pk = gachaPick(gp.box);
    if (pk.busy) { if (now - gachaSt.at > 15000) gachaSt.pending = 0; return true; }
    if (gachaSt.pending) { gachaReadResult(); gachaSt.pending = 0; gachaSt.at = now; gachaFastOff(); return !!pk.btn; }
    if (!pk.btn) return false;
    if (now - gachaSt.at < (MOD.mods.gachaSkip ? 250 : 800)) return true;
    if (MOD.mods.gachaSkip) gachaFastArm(now);
    if (press(pk.btn)) { gachaSt.pending = 1; gachaSt.at = now; farmNote = "扭蛋：按了「" + (Number(pk.btn.dataset.n) > 1 ? "×" + pk.btn.dataset.n : "打開") + "」"; }
    else gachaFastOff();
    return true;
  }
  // v1.6.38：節慶面板右下「掛上許願襪」（聖誕；平常節慶是「點香」）＝站方 #festival-inc-cb，onchange 走 a.light(checked && 有存量)。
  // 沒存量時站方會 disabled，不按；每 2 秒看一次，沒勾就勾。
  let stockAt = 0;
  function tickStocking(now) {
    if (!MOD.mods.autoStocking || now - stockAt < 2000 || !shown("festival")) return;
    const cb = document.getElementById("festival-inc-cb");
    if (!cb || cb.disabled || cb.checked) return;
    const wrap = document.getElementById("festival-inc");
    if (wrap && wrap.classList.contains("hidden")) return;
    stockAt = now;
    try {
      cb.checked = true;
      if (typeof cb.onchange === "function") cb.onchange({ target: cb, currentTarget: cb });
      else cb.dispatchEvent(new Event("change", { bubbles: true }));
      farmNote = "已勾「" + (String((wrap || cb).textContent || "").trim().replace(/\s*\d+\s*$/, "") || "掛上許願襪") + "」";
    } catch (_) {}
  }
  function gachaLine() {
    return "扭蛋：已抽 " + gachaSt.rolls + " 次／" + gachaSt.balls + " 顆，新造型 " + gachaSt.fresh + "、卡片 " + gachaSt.cards + (gachaSt.last ? "｜最後一次" + gachaSt.last : "");
  }
  try {
    document.addEventListener("click", (e) => {
      try { if (MOD.mods.gachaSkip && e.target && e.target.closest && e.target.closest("#fe-gacha [data-open]")) gachaFastArm(Date.now()); } catch (_) {}
    }, true);
  } catch (_) {}

  function tickFinish(now) {
    const b = document.getElementById("finish-btn");
    if (!MOD.mods.autoFinish || !b || b.classList.contains("hidden") || b.hidden) { finishSt.seenAt = 0; return; }
    if (!finishSt.seenAt) { finishSt.seenAt = now; return; }
    if (now - finishSt.seenAt < 2000) return;
    if (press(b)) { finishSt.n += 1; finishSt.seenAt = 0; farmNote = "拾取倒數中：已自動按「結束遊戲」"; }
  }
  // ② 離線窗：站方共用的 showDialog（#npc-name 標題）。標題是「離線／連線中斷」這類：有「重試」按重試，沒有就按唯一那顆確認（接受）。
  // ③ 副本結算異常（Rift localChooseSaveAction）：按「放棄本場獎勵並繼續遊戲」。站方那顆會先 window.confirm 再問一次，
  //    那一下是在同一個同步呼叫裡發生的 ⇒ 只在按下的那一瞬間讓 confirm 回 true，按完立刻還原（不常駐改寫原生）。沒有放棄鈕時按重試。
  // ④ 一直連不上：在標題／選角畫面（不在局內、不在大廳）連續碰到離線窗 3 次、或卡超過 3 分鐘，就重新整理頁面；
  //    重新整理次數記在 sessionStorage，30 分鐘內最多 3 次，避免伺服器真的掛掉時無限重整。
  const NET_OFF_TITLES = ["離線", "脱机", "連線中斷", "连接中断", "無法連線", "无法连接", "沒有連線", "Offline", "Disconnected", "Sin conexión", "Desconectado", "Sem conexão", "オフライン"];
  const SETTLE_TITLES = ["副本結算異常", "副本结算异常", "Dungeon settlement failed", "Error al liquidar la partida"];
  const RETRY_RE = /^(重試|重试|重新連線|重新连接|Retry|Reintentar|Tentar novamente|再試行)$/;
  const DISCARD_RE = /放棄本場獎勵|放弃本场奖励|Discard loot|Descartar botín/;
  const netSt = { at: 0, offHits: [], stuckSince: 0, note: "" };
  const NET_RELOAD_KEY = "ro-svm-netreload";
  function netReloadOk(now) {
    let a = [];
    try { a = JSON.parse(sessionStorage.getItem(NET_RELOAD_KEY) || "[]").filter((t) => now - t < 1800000); } catch (_) { a = []; }
    return a;
  }
  function netReload(now, why) {
    const a = netReloadOk(now);
    if (a.length >= 3) { netSt.note = "一直連不上，30 分鐘內已重新整理 3 次，先停手（" + why + "）"; return false; }
    a.push(now);
    try { sessionStorage.setItem(NET_RELOAD_KEY, JSON.stringify(a)); } catch (_) {}
    netSt.note = "連不上：重新整理頁面（" + why + "）";
    setTimeout(() => { try { location.reload(); } catch (_) {} }, 300);
    return true;
  }
  function tickNetRecover(now) {
    if (!MOD.mods.netRecover) { netSt.stuckSince = 0; return; }
    const r = MOD.run;
    const inRun = !!(r && r.stats && r.state && r.state !== "over" && !shown("gameover") && !inLobby() && !inSouthGate());
    const onTitle = !inRun && !inLobby() && !inSouthGate() && !shown("gameover");
    if (shown("npc-dialog") && now - netSt.at > 4000) {
      const title = String((document.getElementById("npc-name") || {}).textContent || "").trim();
      const btns = npcButtons();
      if (SETTLE_TITLES.some((t) => title.includes(t))) {
        netSt.at = now;
        const dis = btns.find((b) => DISCARD_RE.test(String(b.textContent || "")));
        if (dis) {
          const orig = window.confirm;
          try { window.confirm = () => true; press(dis); } finally { window.confirm = orig; }
          netSt.note = "副本結算異常：已按「放棄本場獎勵並繼續遊戲」";
        } else {
          const rt = btns.find((b) => RETRY_RE.test(String(b.textContent || "").trim()));
          if (rt && press(rt)) netSt.note = "副本結算異常：沒有放棄鈕，已按重試";
        }
        return;
      }
      if (NET_OFF_TITLES.some((t) => title.includes(t))) {
        netSt.at = now;
        const rt = btns.find((b) => RETRY_RE.test(String(b.textContent || "").trim()));
        const one = btns.length === 1 ? btns[0] : null;
        const hit = rt || one;
        if (hit && press(hit)) {
          netSt.note = "離線窗「" + title + "」：已按「" + String(hit.textContent || "").trim() + "」";
          if (onTitle) {
            netSt.offHits = netSt.offHits.filter((t) => now - t < 300000); netSt.offHits.push(now);
            if (netSt.offHits.length >= 3) { netSt.offHits = []; netReload(now, "5 分鐘內離線 3 次"); }
          }
        }
        return;
      }
    }
    // 標題／選角卡住：自動進場開著、不在局內也不在大廳超過 3 分鐘 ⇒ 重新整理
    if (onTitle && enterArmed() && !shown("loading")) {
      if (!netSt.stuckSince) netSt.stuckSince = now;
      else if (now - netSt.stuckSince > 180000) { netSt.stuckSince = now; netReload(now, "標題畫面卡超過 3 分鐘"); }
    } else netSt.stuckSince = 0;
  }

  // ---- v1.6.29〔站方新版本〕三站共用 showDialog：標題「新版本」，內文「重新整理頁面即可取得…」，鈕「稍後／重新整理」（Fun 只有一顆「重新載入」）。
  // 開著就按站方自己的「重新整理」。正在打關卡、世界王正在前往或等待、戰後換裝或卡片升階進行中都先不按（窗留著，等那件事做完再按），
  // 免得一局打到一半或世界王開戰前被重新整理打斷。
  const UNSAVED_TITLES = ["進度尚未存好", "Progreso sin guardar", "Progress not saved", "Progresso não salvo", "進行状況が未保存"];
  const NEWVER_TITLES = ["新版本", "Versión nueva", "New version", "Nova versão", "新しいバージョン"];
  const RELOAD_RE = /重新整理|重新載入|重新加载|刷新|Recargar|Reload|Recarregar|再読み込み/;
  const newVer = { at: 0, note: "", pending: false };
  function newVerWait(now) {
    const r = MOD.run;
    const inRun = !!(r && r.stats && r.state && r.state !== "over" && !shown("gameover") && !inLobby() && !inSouthGate());
    if (inRun) return "正在打關卡";
    if (SITE.key === "phil" && MOD.mods.wbAuto && wb.phase !== "idle") return "世界王前往／等待中";
    if (SITE.key === "phil" && MOD.mods.wbAuto && wbDue(now)) return "世界王快開戰";
    if (SITE.key === "phil" && wbHoldNow) return "世界王戰鬥中";
    if (gearBusy()) return "戰後換裝中";
    if (cardJob.phase !== "idle") return "卡片升階中";
    if (shown("gameover")) return "結算畫面";
    return "";
  }
  function tickNewVersion(now) {
    if (!MOD.mods.autoNewVersion) { newVer.pending = false; return; }
    // 先前按了「稍後」、記著要更新：等到沒事做（大廳／南門閒著）就由腳本自己重新整理（站方那顆鈕做的也就是重新整理頁面）。
    if (newVer.pending && !shown("npc-dialog")) {
      const w = newVerWait(now);
      if (w) { newVer.note = "站方有新版本：" + w + "，做完再重新整理"; return; }
      if (now - newVer.at < 3000) return;
      newVer.pending = false; newVer.note = "站方有新版本：現在重新整理";
      setTimeout(() => { try { location.reload(); } catch (_) {} }, 300);
      return;
    }
    if (!shown("npc-dialog") || now - newVer.at < 3000) return;
    const title = String((document.getElementById("npc-name") || {}).textContent || "").trim();
    // v1.6.47〔Phil 2.7.0 存檔保護〕站方更新前會先確認存檔；存不進去跳「進度尚未存好」（稍後／重試）。
    // 腳本只按「重試」（還在忙就按「稍後」，站方 10 分鐘後會再問），絕不自己重新整理，免得剛拿到的裝備沒存到。
    if (UNSAVED_TITLES.some((t) => title.includes(t))) {
      const btns = npcButtons();
      newVer.at = now + 7000;
      const w = newVerWait(now);
      const b = w ? btns.find((x) => !isPrimaryBtn(x)) : (btns.find((x) => /重試|Retry|Reintentar|Tentar|再試行/.test(String(x.textContent || ""))) || btns.find((x) => isPrimaryBtn(x)));
      if (b && press(b)) newVer.note = "站方：進度尚未存好 → 已按「" + String(b.textContent || "").trim() + "」（不會自己重新整理）";
      return;
    }
    if (!NEWVER_TITLES.some((t) => title.includes(t))) return;
    const btns = npcButtons();
    newVer.at = now;
    const w = newVerWait(now);
    if (w) {
      // 這張窗會擋住打王／換裝那些流程（它們要等畫面上沒有對話窗），所以先按「稍後」收掉，記著之後再更新。
      const later = btns.find((x) => !isPrimaryBtn(x) && !RELOAD_RE.test(String(x.textContent || "")));
      const pressed = !!(later && press(later));
      if (pressed && SITE.key === "phil") newVer.note = "站方有新版本：" + w + "，先按「稍後」（站方 10 分鐘後會再問，屆時先確認存檔再更新）";
      else if (pressed) { newVer.pending = true; newVer.note = "站方有新版本：" + w + "，先按「稍後」，做完再重新整理"; }
      else newVer.note = "站方有新版本：" + w + "，做完再重新整理";
      return;
    }
    const b = btns.find((x) => RELOAD_RE.test(String(x.textContent || ""))) || btns.find((x) => isPrimaryBtn(x));
    if (b && press(b)) newVer.note = "站方有新版本：已按「" + String(b.textContent || "").trim() + "」";
  }

  function licStatusText() {
    if (lic.checking) return "序號：驗證中…";
    if (lic.ok) {
      const days = Math.max(0, (lic.expMs - Date.now()) / 86400000);
      return "序號有效｜" + (lic.mode === "T" ? "試用" : "正式") + "｜" + (LIC_BIND_TEXT[lic.bind] || lic.bind) + "｜剩 " + (days >= 1 ? days.toFixed(1) + " 天" : Math.ceil(days * 24) + " 小時") + "｜核發 " + lic.keyId + (lic.sites && lic.sites.length ? "｜網站：" + lic.sites.map((k) => ({ fun: "Fun", phil: "Phil", rift: "Rift" })[k] || k).join("＋") : "");
    }
    return "序號未通過：" + (lic.reason || "尚未啟用");
  }
  function licTag() { return wbHoldNow ? " 〔王戰中·刷關暫停，其他照常〕" : licOk() ? "" : " 〔序號未啟用·自動功能全停〕"; }
  function licNag() { try { showTab("lic"); } catch (_) {} return false; }
  async function licBoot() {
    licWm = Number(licGet(LIC_WM_KEY, "0")) || 0;
    try { await licDeviceCode(); } catch (_) {}
    const saved = licGet(LIC_STORE_KEY, "");
    if (saved) await licCheck(saved, false);
    try { licRefreshUi(); } catch (_) {}
  }
  let licUi = null;
  function licRefreshUi() {
    if (!licUi) return;
    licUi.status.textContent = licStatusText();
    licUi.status.style.color = lic.ok ? "#86efac" : "#fca5a5";
    licUi.dev.textContent = "本機裝置碼：" + (licDev ? licGroup(licDev) : "（算不出來：需要 https）");
    licUi.acct.textContent = licAcctName ? "遊戲帳號：" + licAcctName + "　帳號綁定碼：" + (licAcctCode ? licGroup(licAcctCode) : "計算中…") : "遊戲帳號：未登入或訪客（綁帳號的序號需要先登入）";
  }
  licBoot();

  // ms＝從「卡出現」到「我收尾」這段（instant 那條站方自己處理，永遠不會進到這裡，所以這個數就是玩家感覺到的卡頓）。
  let pickLat = { n: 0, last: 0, max: 0, avg: 0 };
  function notePick(kind, how, detail, ms) {
    const lag = Math.max(0, Math.round(Number(ms) || 0));
    if (ms !== undefined) { pickLat.n += 1; pickLat.last = lag; pickLat.max = Math.max(pickLat.max, lag); pickLat.avg = Math.round((pickLat.avg * (pickLat.n - 1) + lag) / pickLat.n); }
    MOD.picks.push({ kind, how, detail: detail || "", ms: ms === undefined ? null : lag, at: Date.now() });
    if (MOD.picks.length > 40) MOD.picks.shift();
  }

  // v1.4.17：站方在 window 的 capture 上掛了全域非信任事件計數器（main:17706 $D，收
  // keydown／keyup／pointerdown／pointerup／mousedown／click）。isTrusted=false 的 click 每次都記 Mf，
  // 湊滿 10 次（nD＝main:17583）就把「第一次合成點擊當時」的 call stack 上傳（main:14728 f6 → Ea("clicks")），
  // 局終 telemetry 另帶 uc＝Mf（main:17822）。所以我對自己發了幾條 click 要有實數，不要靠推測。
  // onclick() 那一支不產生事件（站方自己也是 panel.click()＝control.onclick()），只記數不計入 Mf。
  let synth = { click: 0, onclick: 0, byLabel: {} };
  function noteSynth(kind, label) {
    if (kind === "click") synth.click += 1; else synth.onclick += 1;
    const k = kind + ":" + (label || "?");
    synth.byLabel[k] = (synth.byLabel[k] || 0) + 1;
  }
  function resetSynth() { synth = { click: 0, onclick: 0, byLabel: {} }; }

  // v1.4.18〔T16〕保險絲（實測閘值，2026-12-17 現抓 bundle build-11475604）：站方牌面的反腳本閘是
  // 「按得比牌面進場還早」才報（L[B]＝150＋序*120），而我這條兜底等的是 380＋張數*120＋80，恆更久 ⇒ 踩不到那個。
  // 真正的曝露面是那個全域非信任計數器：每發一條 click 就 +1，湊滿 10 會上傳 call stack（並順手照堆疊抓 blob 原文）。
  // 卡住的選卡窗原本每 300ms 重按，幾秒就能湊滿；所以同一批牌最多發 PICK_CLICK_MAX 條、本局最多 SYNTH_RUN_CLICK_MAX 條，
  // 超過就只記帳不按（交給後段站方自己的 choose 收尾，零事件）——這是一條正常局永遠不會開的保險，不是節流。
  const PICK_CLICK_MAX = 2;
  const SYNTH_RUN_CLICK_MAX = 8;
  let pickClicks = 0;

  // ---- 取得局內 Run / 大廳場景實例（v1.4.26 起：用完就拆，不常駐）----
  // 站方用 `key in obj ? Object.defineProperty(obj, key, ...) : obj[key] = v` 定義欄位（main-B5fPZH1M.js:9319 的 W3，
  // w() 是它的包裝），所以在 Object.prototype 放同名 accessor 會讓 `in` 恆真、把那次欄位定義導向 Object.defineProperty；
  // 我們只認 key === pickDeadline（Run，值 0）與 partyHooks（大廳，值 null）認實例，其餘一律原樣放行。
  // 代價寫在站方那邊：`const e6 = ["pickDeadline", "partyHooks"]`（main:14589）就是這兩個名字，T6()（main:14837-14855）
  // 在 14840 逐鍵 getOwnPropertyDescriptor(Object.prototype, t) 點名、命中就 sure ⇒ xy()（main:14960→14977）把名單寫進
  // localStorage 的 ro_gfx_cal。全檔 xy( 只有一個呼叫點：Run 建構子的 main:31576，排在 w(this,"pickDeadline",0)（main:31322）
  // 之後、同一支建構子之內（中間那兩條 return 都在巢狀函式裡，跳不過探針）⇒ 捕到 Run 就當場拆膛，站方那一幕已經看不到東西，
  // 連「Object.defineProperty 不是原生」那條也一起還回原生（rp()＝Ow()（main:14555）用 XR（main:14554）查的是全域那一顆，查不到站方自己的別名）。
  // 上膛時機有一個硬前提：站方 main:9318 的 var V3 = Object.defineProperty 在模組求值時就把入口綁成別名，W3（main:9319）呼叫的是這個別名，
  // 所以頂替全域必須趕在那之前＝開檔那一刻；等它求值完再頂，欄位定義一路走原生，我們永遠捕不到實例（v1.4.26 第一版就死在這裡）。
  // 捕到第一個實例之後不必再頂全域：站方的別名已經是我們的包裝（拆掉全域那層也不影響），之後重新上膛只補 Object.prototype 那兩個 accessor。
  // 剩下的是「站方日後把探針加到別處」，所以再收一道閘：只在要進場／要刷關／站方的選角・載入・局內・選牌窗看得見時才上膛；
  // 兩個實例都到手、或那一局還在推幀、或站方畫面閒著 ⇒ 不膛（局內那 20～30 分鐘原本是最大的曝露面）。
  const TRAP_KEYS = ["pickDeadline", "partyHooks"];
  const TRAP_WINDOW_MS = 2000;   // 上膛之後最久撐這麼久（站方建構子是同步的，正常撐不到這裡）
  const TRAP_STALE_MS = 1500;    // 認到的那局停止推幀超過這裡 ⇒ 局結束了、膛也過期，才准重新上膛
  let trapOn = false, trapUntil = 0, trapArms = 0, trapOwnKeys = [], runSeenTime = -1, runTickAt = 0, trapBound = false, globalReleased = false;
  // v1.4.32〔Fix B′〕競態輸掉的旗標與大廳計時（宣告排在最前面：下面 armTrap() 那一發與 trapState 都會讀到）。
  let raceLost = false, lobbySeenAt = 0;
  function trapState() {
    return { on: trapOn, arms: trapArms, left: Math.max(0, trapUntil - Date.now()), own: trapOwnKeys.slice(), bound: trapBound, released: globalReleased, live: !!MOD.run, stale: runStale(Date.now()), race: raceLost };
  }
  function disarmTrap() {
    // 只刪「我們自己裝的那兩個」：同名欄位被別人佔用時一個都不碰。
    for (const k of trapOwnKeys) { try { delete Object.prototype[k]; } catch (_) {} }
    trapOwnKeys = [];
    try { if (Object.defineProperty === survDefine) Object.defineProperty = origDefine; } catch (_) {}
    trapOn = false;
    trapUntil = 0;
  }
  function armTrap() {
    if (raceLost) return false;   // v1.4.32〔Fix B′〕競態輸掉的那趟載具不再上膛（理由見 raceLostGate）。
    if (trapOn) return true;
    const own = [];
    try {
      for (const k of TRAP_KEYS) {
        if (Object.prototype.hasOwnProperty.call(Object.prototype, k)) continue;
        origDefine(Object.prototype, k, { configurable: true, enumerable: false, get() { return undefined; }, set(_) {} });
        own.push(k);
      }
      if (!own.length) return false;
      trapOwnKeys = own;
      // 只有「站方還沒把入口綁成自己那份別名」之前需要頂全域（main:9318 `var V3 = Object.defineProperty`）；捕到過一次之後
      // 站方叫的是自己那份別名，再頂全域只會多暴露一顆非原生函式給日後的探針，對捕獲毫無幫助 ⇒ globalReleased 立起來之後這條永遠不再頂。
      // v1.4.35：2026-12-19 實機定序顯示站方那顆別名是在 DOMContentLoaded 之後才綁的，所以釋放的時機必須撐到「第一次捕到實例」
      //（survDefine 見 got 時才呼叫 releaseGlobalTrap）；不能像 1.4.28 那樣在 init／DCL 就放，否則她綁到原生、整條鏈斷。
      if (!trapBound && !globalReleased && Object.defineProperty !== survDefine) Object.defineProperty = survDefine;
      trapOn = true;
      trapUntil = Date.now() + TRAP_WINDOW_MS;
      trapArms += 1;
      return true;
    } catch (_) {
      for (const k of own) { try { delete Object.prototype[k]; } catch (_2) {} }
      trapOwnKeys = [];
      try { if (Object.defineProperty === survDefine) Object.defineProperty = origDefine; } catch (_3) {}
      trapOn = false;
      trapUntil = 0;
      return false;
    }
  }
  // v1.4.35 撤回下面這條「提前到 DCL」的做法：窗口右端回到「第一次捕到實例」（見 survDefine）。實機定序證明站方那顆別名在 DCL 之後才綁，DCL 就釋放會讓她綁到原生、整條捕獲鏈斷；以下取證只保留探針與別名的觀察。
  // v1.4.28〔選項 ②〕曾把「全域 Object.defineProperty 不是原生」這段窗口的右端從「第一次捕到實例」提前到 DOMContentLoaded。
  // 依據：①站方那顆探針 T6()（main:14843）逐條查 `rp(Object.defineProperty)`／EventTarget.prototype.addEventListener／
  //   removeEventListener／Document.prototype.hasFocus 還像不像原生，不像就把 "defineProperty" 這個名字放進名單，再由
  //   xy()（main:14977）經 bt("copilot", names) 上傳；rp()＝Ow()（main:14555）用 XR（main:14554）的原文正則判，查的是全域那一顆。
  // ②我們真正需要的只是站方自己的別名（main:9318 var V3 → W3 main:9319 → w main:9325），而它綁定的時機是 main 模組求值，
  //   入口 HTML 用 type=module 的靜態模組腳本載入 main（build-11475604/index.html），規範上一定排在 DCL 之前 ⇒ DCL 之後
  //   全域那一顆已經換不到任何捕獲，只剩下「給日後新增的探針多看一眼」。
  // 只做這一件：把全域還回原生、立旗不再重頂。不拆 Object.prototype 那兩個 accessor（拆了這一局就捕不到實例＝功能退場）、
  // 不動 trapOn／trapUntil，也不碰站方已寫進存檔的任何東西。別人已把全域換掉時不宣稱、也不蓋回（與拆膛同一條守則）。
  function releaseGlobalTrap() {
    if (globalReleased) return false;
    try {
      if (Object.defineProperty !== survDefine) return false;
      Object.defineProperty = origDefine;
    } catch (_) { return false; }
    globalReleased = true;
    return true;
  }
  // 站方每幀推 run.time（建構子 main:31318 起 w(this,"time",0)）；結算回大廳後我們留著的是舊實例，
  // 不能拿它當成「還需要膛」——用時間有沒有前進判斷那一局還活著。讀不到 time 欄就保守當它還在。
  function runStale(now) {
    const r = MOD.run;
    if (!r) return true;
    let t = -1;
    try { t = typeof r.time === "number" ? r.time : -1; } catch (_) { return false; }
    if (!(t >= 0)) return false;
    if (t !== runSeenTime) { runSeenTime = t; runTickAt = now; return false; }
    return now - runTickAt > TRAP_STALE_MS;
  }
  function trapNeeded(now) {
    // v1.4.36〔縮窗〕先認「這一局看得見在跑」⇒ 不需要膛。此站大廳那捕走站方 main:45734 的純指派、accessor 攔不到
    // ⇒ MOD.lobby 恆 null ⇒ 舊的「兩個實例都在手才拆膛」從不觸發，反而讓膛從進場一路留到整局（那 20～30 分鐘＝最大的 t5 曝露面）。
    // 這條不依賴 MOD.lobby：不在大廳且 HUD 可見＝人已在局內（含輸競態 MOD.run 恆 null、沒捕到但畫面已進場）⇒ trapPump 第一條件當場拆。
    // 之後保留舊分支：實例還沒捕齊時仍算「需要膛」（趕第一捕用的站方 V3 別名要撐到模組求值前綁上我們的包裝）。
    if (!inLobby() && shown("hud")) return false;
    if (!MOD.run || !MOD.lobby) return true;
    return runStale(now);
  }
  function trapImminent() {
    if (enterArmed() || farmArmed()) return true;
    return shown("loading") || shown("charselect") || shown("stages") || shown("hud") || !!openPicker();
  }
  // v1.4.32〔Fix B′〕競態輸掉就當場認輸：拆膛、本載具不再上膛。
  // 根因（2026-12-19 實機取證）：document-start 的全域頂替不是每一趟載入都趕得上站方 main 模組求值——
  // 輸的那趟 V3（main:9318）綁到原生 ⇒ W3（main:9319）走原生 defineProperty ⇒ survDefine 永遠收不到 pickDeadline，
  // trapBound 恆 false、MOD.run／MOD.lobby 恆 null；但 Object.prototype 那兩個 accessor 一直留著，
  // 於是每一趟 Run 建構子跑到 xy()（main:31576）時，T6()（main:14840）都看得到 e6（main:14589）那兩個名字 ⇒ t5 每局重寫。
  // 這趟的捕獲鏈已經死了（大廳那一捕走的是站方 main:45734 的純指派，本來就攔不到），留著膛只剩指紋；
  // 所以在大廳待滿 RACE_LOST_GRACE_MS 仍捕不到任何實例 ⇒ 立旗、拆膛、armTrap 之後一律拒絕。
  // 代價老實記：認輸的那趟載具局內自動化本來就 dead（不是這道閘弄死的），這道閘只換「不再被標記」；
  // 贏的那趟（trapBound 或任一實例在手）不會立旗，膛照樣可用。
  const RACE_LOST_GRACE_MS = 8000;
  function raceLostGate(now) {
    if (raceLost || MOD.run || MOD.lobby || trapBound) { lobbySeenAt = 0; return false; }
    if (!inLobby()) { lobbySeenAt = 0; return false; }
    if (!lobbySeenAt) { lobbySeenAt = now; return false; }
    if (now - lobbySeenAt < RACE_LOST_GRACE_MS) return false;
    raceLost = true;
    try { disarmTrap(); } catch (_) {}
    return true;
  }
  function trapPump() {
    const now = Date.now();
    if (raceLostGate(now)) return;   // v1.4.32〔Fix B′〕認輸了就別再上膛，這一趟的膛已經拆掉。
    if (trapOn) {
      // 兩個實例都到手、且那一局還在推幀 ⇒ 留著膛沒有收益（今天的探針只在 Run 建構子跑）；
      // 為「下一局」預先上的膛也只撐 TRAP_WINDOW_MS，錯過這個閘口就等下次站方畫面看得見。
      // v1.4.36 縮窗：trapNeeded 已會因「這一局看得見在跑」回假，局內那段由第一條件就拆掉，不再靠 MOD.lobby（此站永遠捕不到）。
      // 還沒捕齊兩個實例時第二個條件恆假 ⇒ 時間窗拆不掉「還在等第一捕」的膛（站方那份 V3 別名要趕在模組求值前綁上我們的包裝）。
      if (!trapNeeded(now) || (MOD.run && MOD.lobby && now > trapUntil)) disarmTrap();
      return;
    }
    if (!trapNeeded(now) || !trapImminent()) return;
    armTrap();
  }
  // 拆膛之後萬一站方又造新的一局而我們沒趕上：掛在 Run 原型上的 advance 包裝會先走到這裡，把新實例認回來。
  function noteLiveRun(r) {
    if (!r || MOD.run === r) return false;
    captureRun(r);
    return true;
  }
  // 開檔先上膛一次：這一次不只能捕到第一個實例，還要在站方模組求值（main:9318 的 var V3 別名）之前把全域入口頂掉。
  // 之後的拆膛／重新上膛全部交給 trapPump 那兩道閘，實例在手＋站方畫面閒著時 Object.prototype 是乾淨的。
  armTrap();

  const hookedRunProtos = new WeakSet();
  const wrappedWeaponFns = new WeakSet();

  function hookWeaponProto(proto) {
    if (!proto) return;
    for (const name of ["finalCooldown", "finalCastTime"]) {
      let holder = proto;
      let desc = null;
      while (holder && !(desc = Object.getOwnPropertyDescriptor(holder, name))) {
        holder = Object.getPrototypeOf(holder);
      }
      if (!holder || !desc || typeof desc.value !== "function") continue;
      if (wrappedWeaponFns.has(desc.value)) continue;
      const orig = desc.value;
      const wrapped = function () {
        const v = orig.apply(this, arguments);
        if (typeof v !== "number") return v;
        if (!licOk()) return v;
        const m = name === "finalCooldown" ? MOD.mods.cdMult : MOD.mods.castMult;
        return v * m;
      };
      wrappedWeaponFns.add(wrapped);
      try {
        origDefine(holder, name, { configurable: desc.configurable, enumerable: desc.enumerable, writable: desc.writable, value: wrapped });
      } catch (_) {}
    }
  }

  // 遊戲的 autoPick／autoChest 捷徑會直接 choose()，不會建立選卡 DOM（main:44643／44702），
  // 所以選牌那一幀就完成、畫面也不會暫停。代價是選哪張由 dE/uE 隨機決定（main:43315），
  // 這裡包 rollChoices／rollChest 把備選暫存，再於 choose／chooseChest 換成評分最佳的一張。
  let chestSeen = { run: null, items: new Map() };
  function stashFor(store, run, list) {
    if (store === "stashChest" && Array.isArray(list)) {
      try {
        if (chestSeen.run !== run) chestSeen = { run, items: new Map() };
        for (const it of list) if (it && it.item != null) { chestSeen.items.set(String(it.item), { slot: it.slot, item: it.item }); chestItemName(run, it); }
      } catch (_) {}
    }
    if (Array.isArray(list) && list.length) {
      MOD[store] = { run: run, list: list.slice(), at: Date.now() };
    }
    return list;
  }
  function useStash(store, run, maxAgeMs) {
    const s = MOD[store];
    if (!s || s.run !== run) return null;
    if (Date.now() - s.at > (maxAgeMs || 5000)) return null;
    return Array.isArray(s.list) ? s.list : null;
  }

  // 補跑模擬用的餘數（只在 gameSpeed > 1 時累積，換一局清掉）
  let speedAcc = 0;
  // v1.4.37：每幀補跑的時間預算與「實際推進比」量測（純本地計時，不讀也不寫站方任何紅線欄位）。
  const SPEED_BUDGET_MS = 10;
  let speedBudgetHits = 0;
  let speedMeter = { t0: 0, w0: 0, ratio: 0 };
  function meterSpeed(r) {
    const t = r && typeof r.time === "number" ? r.time : NaN;
    if (!Number.isFinite(t)) return;
    const now = performance.now();
    if (!speedMeter.w0 || t < speedMeter.t0) { speedMeter = { t0: t, w0: now, ratio: speedMeter.ratio }; return; }
    const dw = (now - speedMeter.w0) / 1000;
    if (dw < 2) return;
    speedMeter = { t0: t, w0: now, ratio: (t - speedMeter.t0) / dw };
  }
  function sitePace(r) {
    try { const p = Number(r && r.difficulty && r.difficulty.pace); return p >= 1 ? p : 1; } catch (_) { return 1; }
  }

  function hookRunProto(proto) {
    if (!proto || hookedRunProtos.has(proto)) return;
    hookedRunProtos.add(proto);
    const m = MOD.mods;

    if (typeof proto.recomputeStats === "function") {
      const orig = proto.recomputeStats;
      proto.recomputeStats = function () {
        const out = orig.apply(this, arguments);
        const s = this.stats;
        if (s && licOk()) {
          // v1.6.46：王戰中用「王戰傷害倍率」（伺服器每秒只算 220～300 討伐點，開太大超出不算分）
          const dmx = wbHoldNow && String(m.wbDmgMult || "same") !== "same" ? Math.max(1, Number(m.wbDmgMult) || 1) : m.dmgMult;
          if (dmx !== 1) s.damageMult *= dmx;
          if (m.expMult !== 1) s.expMult *= m.expMult;
          if (m.moveMult !== 1) s.speedMult *= m.moveMult;
          if (m.lootMult !== 1 && typeof s.potionDropMult === "number") s.potionDropMult *= m.lootMult;
        } else if (s && wbBoostOk()) {
          // v1.6.40：使用者要求世界王中傷害倍率也照常套用（2026-12-21）。
          // v1.6.42：王戰另設倍率（站方伺服器每秒只算 220～300 討伐點，開太大超出的不算分）。"same"＝跟平常一樣。
          const wdm = String(m.wbDmgMult || "same") === "same" ? Number(m.dmgMult) || 1 : Math.max(1, Number(m.wbDmgMult) || 1);
          if (wdm !== 1) s.damageMult *= wdm;
          if (m.expMult !== 1) s.expMult *= m.expMult;
          if (m.lootMult !== 1 && typeof s.potionDropMult === "number") s.potionDropMult *= m.lootMult;
        }
        return out;
      };
    }
    // 奪寶率：站方的神秘球／裝備掉落機率是 mysteryDrop(敵, 卡, c, i) 的 c、i 兩個乘數（main:31948）。
    // i 還會被算進 gearOdds 且只算一次（main:31953-31957），所以要退掉那筆快取，讓站方用放大後的 i 重算。
    if (typeof proto.mysteryDrop === "function") {
      const orig = proto.mysteryDrop;
      proto.mysteryDrop = function (e, t, c, i) {
        const lm = m.lootMult;
        if (!(lm > 1) || !(licOk() || wbBoostOk())) return orig.apply(this, arguments);
        try { if (e && e.def && this.gearOdds instanceof Map) this.gearOdds.delete(e.def.id); } catch (_) {}
        return orig.call(this, e, t, (typeof c === "number" ? c : 1) * lm, (typeof i === "number" ? i : 1) * lm);
      };
    }
    // 遊戲速度：站方 advance() 把累加器釘在 Co.STEP×5（main:30638，STEP＝1/60 @main:32907），
    // 所以「把 dt 乘起來」在 6× 以上會被那條上限吃掉 ⇒ 1× 以外改成補跑 tick(STEP)，讓 10× 是真刻度。
    // x10 的掉落標記（v1.4.30〔T32〕）：站方 main:33882 的 dropPickup 是全檔唯一的掉落生成點（33893 末才 push），
    // 舊版只有 60ms 真實節奏的輪詢會標 magnet／vacuum，x10 一個間隔＝0.36~0.46 模擬秒，
    // 而 tickMods 任何一段先拋錯、那一輪就整個不標（v1.4.27 實測過那種無聲吞幀）⇒ 規則搬到生成那一幀，與輪詢共用 markOne。
    if (typeof proto.dropPickup === "function") {
      const origDrop = proto.dropPickup;
      proto.dropPickup = function () {
        const armed = (licOk() || wbBoostOk()) && m.autoVacuum && this.state === "playing" && !!this.player && !this.player.dead;
        let arr = null;
        let before = -1;
        if (armed) { try { if (Array.isArray(this.pickups)) { arr = this.pickups; before = arr.length; } } catch (_) { arr = null; } }
        const out = origDrop.apply(this, arguments);
        if (!armed || !arr) return out;
        // 站方自己換了陣列（過濾 dead）或這一趟根本沒生成（zeny 擲到 0 就 return）⇒ 不猜是哪一顆，留給輪詢。
        try { if (this.pickups === arr && arr.length > before) markOne(this, arr[arr.length - 1], storyCalm, m, { got: false, cost: null }, dropMark); } catch (_) {}
        return out;
      };
    }
    // v1.4.37：站方傳進來的 dt 已經乘過開局 pace（x1／x2／x3，main:1123 advance(seconds*speed(run))），
    // 所以這裡的補跑是乘在 pace 之上（實際≈pace×gameSpeed）。舊版每幀寫死最多補 12 步，x3×x10 在 60Hz 需要 27 步 ⇒ 只到約 15 倍；
    // 改成上限隨倍率放寬，並以每幀 SPEED_BUDGET_MS 的時間預算收尾：CPU 跟不上時寧可少補幾步，也不讓整頁卡死（死亡螺旋）。
    if (typeof proto.advance === "function") {
      const orig = proto.advance;
      proto.advance = function (dt) {
        try { if (MOD.run !== this) noteLiveRun(this); } catch (_) {}
        // v1.6.46：王戰站方固定戰鬥速度、伺服器用真實時間核對討伐點 ⇒ 倍速只會被拒收，預設王戰中鎖 x1
        const sp = wbHoldNow && m.wbSpeedLock !== false ? 1 : m.gameSpeed;
        const out = orig.call(this, dt);
        if (sp > 1 && typeof this.tick === "function" && licOk()) {
          const step = 1 / 60;
          const maxTicks = Math.max(12, Math.ceil(sp * 6));
          speedAcc += (typeof dt === "number" ? dt : 0) * (sp - 1);
          if (speedAcc > step * maxTicks * 2) speedAcc = step * maxTicks * 2;
          const t0 = performance.now();
          for (let k = 0; speedAcc >= step && k < maxTicks; k += 1) {
            if (k > 0 && performance.now() - t0 > SPEED_BUDGET_MS) { speedBudgetHits += 1; break; }
            speedAcc -= step;
            this.tick(step);
          }
        }
        try { meterSpeed(this); } catch (_) {}
        return out;
      };
    }
    if (typeof proto.rollChoices === "function") {
      const orig = proto.rollChoices;
      proto.rollChoices = function () {
        return stashFor("stashChoices", this, orig.apply(this, arguments));
      };
    }
    if (typeof proto.choose === "function") {
      const orig = proto.choose;
      proto.choose = function (card) {
        const list = licOk() && m.autoPick && m.smartPick ? useStash("stashChoices", this, 4000) : null;
        if (list && card && list.indexOf(card) >= 0) {
          const best = list[pickBestLevel(list, m)];
          if (best && best !== card) {
            notePick("升級", "instant", `${card.id} → ${best.id}`);
            card = best;
          } else {
            notePick("升級", "instant", best ? best.id : "");
          }
        }
        return orig.call(this, card);
      };
    }
    if (typeof proto.rollChest === "function") {
      const orig = proto.rollChest;
      proto.rollChest = function () {
        return stashFor("stashChest", this, orig.apply(this, arguments));
      };
    }
    if (typeof proto.chooseChest === "function") {
      const orig = proto.chooseChest;
      proto.chooseChest = function (item) {
        const list = licOk() && m.autoChest && m.smartPick ? useStash("stashChest", this, 4000) : null;
        if (list && (!item || list.indexOf(item) >= 0)) {
          const pool = list.filter((it) => chestEligible(this, it));
          if (pool.length || m.chestSwap || list.some((it) => chestPrefRank(it) >= 0)) {
            const best = list[chestPickIndex(this, list, m)];
            if (best) {
              notePick("寶箱", chestEligible(this, best) ? "instant" : "instant(換裝)", chestItemName(this, best));
              item = best;
            }
          }
        }
        return orig.call(this, item);
      };
    }
  }

  function captureRun(obj) {
    if (MOD.run === obj) return;
    MOD.run = obj;
    try { hookRunProto(Object.getPrototypeOf(obj)); } catch (_) {}
    try { applyRunFlags(obj); genCard = null; } catch (_) {}
    try { runSeenTime = typeof obj.time === "number" ? obj.time : -1; runTickAt = Date.now(); } catch (_) {}
    try { resetAutoState(); resetSynth(); } catch (_) {}
    try { refreshPanelState(); } catch (_) {}
  }
  function captureLobby(obj) {
    if (MOD.lobby === obj) return;
    MOD.lobby = obj;
    try { hookLobby(obj); } catch (_) {}
    try { refreshPanelState(); } catch (_) {}
  }

  // 站方的欄位定義入口（main:9319 W3）在模組求值時就把我們這顆頂替綁成自己的別名（main:9318 var V3），
  // 所以捕獲鏈靠的是「開檔那一刻全域是我們的包裝」；之後全域還回原生也不影響站方那條呼叫，只影響「別人讀全域像不像原生」。
  function survDefine(obj, key, desc) {
    let got = false, runHit = false;
    try {
      if (obj && typeof obj === "object" && desc) {
        if (key === "pickDeadline" && desc.value === 0) { captureRun(obj); got = true; runHit = true; }
        else if (key === "partyHooks" && desc.value === null) { captureLobby(obj); got = true; }
      }
    } catch (_) {}
    const out = origDefine.call(Object, obj, key, desc);
    if (got) { trapBound = true; try { releaseGlobalTrap(); } catch (_) {} }   // v1.4.35：全域這顆撐到「第一次捕到實例」才還回原生（不是 DCL）——站方在 DCL 之後才綁 main:9318 那顆別名，DCL 就釋放會讓她綁到原生、整條捕獲鏈斷（1.4.28 回歸）
    // 站方唯一的探針排在 Run 建構子的 main:31576，就在這一步之後 ⇒ 捕到 Run 當場拆膛，同一支建構子內就看不到東西了。
    // 大廳那一捕後面沒有探針（xy( 全檔只有 Run 建構子那個呼叫點），留著膛反而保證下一局一定捕得到，缺了它只能靠 noteLiveRun 認回。
    if (runHit) { try { disarmTrap(); } catch (_) {} }
    return out;
  }

  // ---- 選牌表（v1.3.9）----
  // 數字來自 recon/table-probe.cjs 對站方 bundle 的靜態逆向（落地成 recon/deity-table.json，
  // 基準 bundle common.js sha256(12) d4f50ad14770）。欄位＝[平值 dps ÷ 該職業池最高 ×1000,
  // 站方標籤／效果換算的工具分, 單次發數, 0 主動／1 被動]。佔比是除以「自己池」的最大值，
  // 跨職業不可比；一局只扮一個職業，所以池內排名正是我們要的排序。被動（Ct／YT）不在 kQ 池裡，
  // 站方只把它們當成升級牌發，工具分對它們是 0（探針讀不到數值，不假造）。
  const PICK_ASPECT_UTIL = { area: 6, reach: 4, duration: 5, pierce: 5, speed: 3, targets: 10 };
  const PICK_TABLE = {
    "angelus":[0,0,1,1],
    "aqua_benedicta":[7,29,1,0],
    "arcane_shot":[108,0,1,0],
    "arrow_rain":[80,9,1,0],
    "arrow_repel":[227,2,1,0],
    "arrow_shower":[97,6,1,0],
    "auto_berserk":[0,0,1,1],
    "bash":[1000,0,1,0],
    "blessing":[0,32,1,0],
    "caltrops":[4,13,1,0],
    "cart_revolution":[161,6,1,0],
    "cart_rush":[0,6,1,0],
    "chain_action":[0,0,1,1],
    "cicada":[0,0,1,1],
    "coldbolt":[552,0,2,0],
    "concentration":[0,20,1,0],
    "counter_kick":[685,10,1,0],
    "crazy_uproar":[0,12,1,0],
    "dagger_throwing":[0,0,1,1],
    "decrease_agi":[32,20,1,0],
    "demon_bane":[0,0,1,1],
    "demoralizing_shout":[8,20,1,0],
    "desperado":[56,10,1,0],
    "discount":[0,0,1,1],
    "divine_protection":[0,0,1,1],
    "double_attack":[0,0,1,1],
    "double_strafe":[1000,10,2,0],
    "endure":[0,24,1,0],
    "energy_coat":[0,0,1,1],
    "enlarge_weight":[0,12,1,0],
    "envenom":[1000,10,1,0],
    "fan_of_knives":[25,10,1,0],
    "fire_arrow":[61,6,1,0],
    "fire_wall":[84,13,1,0],
    "firebolt":[323,0,1,0],
    "flaming_petals":[208,9,1,0],
    "frost_diver":[0,14,1,0],
    "ground_drift":[295,9,1,0],
    "heal":[0,26,1,0],
    "heel_drop":[944,16,1,0],
    "hiding":[0,24,1,0],
    "holy_light":[913,0,1,0],
    "holy_smite":[1000,8,1,0],
    "homunculus":[0,0,1,1],
    "hp_recovery":[0,28,1,0],
    "huuma":[315,2,1,0],
    "improve_dodge":[0,0,1,1],
    "increase_agi":[0,0,1,1],
    "kihop":[0,0,1,1],
    "kunai":[1000,2,3,0],
    "lightning":[243,0,1,0],
    "lightning_strike":[236,10,1,0],
    "madness_canceller":[0,0,1,1],
    "magnum":[67,10,1,0],
    "making_arrow":[0,0,1,1],
    "mammonite":[1000,4,1,0],
    "mild_wind":[0,0,1,1],
    "napalm":[1000,6,1,0],
    "ninja_soul":[0,0,1,1],
    "overcharge":[0,0,1,1],
    "owls_eye":[0,0,1,1],
    "peaceful_break":[0,0,1,1],
    "peco":[0,0,1,1],
    "poison_bomb":[6,16,1,0],
    "provoke":[0,20,1,0],
    "pushcart":[0,0,1,1],
    "rapid_shower":[868,2,5,0],
    "retreat":[95,2,1,0],
    "roundhouse":[1000,10,1,0],
    "ruwach":[0,8,2,0],
    "sand_attack":[75,16,1,0],
    "shadowstep":[0,34,1,0],
    "shield_bash":[25,2,1,0],
    "shuriken":[591,2,1,0],
    "sight":[0,8,2,0],
    "signum_crucis":[9,21,1,0],
    "single_action":[0,0,1,1],
    "snake_eye":[0,0,1,1],
    "soul_strike":[304,0,1,0],
    "sp_recovery":[0,0,1,1],
    "spread_attack":[401,10,1,0],
    "sprint":[0,20,1,0],
    "steal":[0,0,1,1],
    "stone_curse":[0,0,1,1],
    "sword_dance":[10,10,1,0],
    "sword_mastery":[0,0,1,1],
    "throw_stone":[111,18,1,0],
    "thunderstorm":[283,9,1,0],
    "tornado_kick":[893,10,1,0],
    "tracking":[556,0,1,0],
    "triple_action":[1000,2,3,0],
    "two_hand":[0,0,1,1],
    "vending":[0,19,1,0],
    "vultures_eye":[0,0,1,1],
    "zeny_rain":[39,9,1,0]
  };
  // ---- 選牌／選箱評分（純函式，方便離線測試）----
  function pickRow(id) {
    return Object.prototype.hasOwnProperty.call(PICK_TABLE, id) ? PICK_TABLE[id] : null;
  }
  // 升級幅度換 dps：dmg／cd 兩條在站方公式裡是線性的（common.js:68252 的 (1 + up.dmg …)、
  // :68274 finalCooldown 用 sf(x)=1/(1+x)），count 是每發多一顆 ⇒ 相對增益 ≈ amount ÷ 單次發數。
  // 稀有度早就被站方換成 amount 了（xu.base × w1[rarity].mult，common.js:67671），
  // 所以這裡只吃 amount 與 parts，不再另外乘 rarity——那是重複計分。
  function pickUpgradeGain(row, card) {
    const up = card.upgrade;
    if (!up) return { dps: 0, util: 0, parts: 0 };
    const parts = Array.isArray(up.parts) && up.parts.length ? up.parts : [up];
    let dps = 0;
    let util = 0;
    for (const p of parts) {
      if (!p) continue;
      const amt = Number(p.amount) || 0;
      if (p.aspect === "dmg" || p.aspect === "cd") dps += amt;
      else if (p.aspect === "count") dps += row ? Math.min(2, amt / Math.max(1, row[2])) : amt;
      else if (p.aspect === "effect") util += 8 + Math.min(12, amt * 4);
      else util += PICK_ASPECT_UTIL[p.aspect] || 3;
    }
    return { dps: dps, util: util, parts: parts.length };
  }
  // 表外的 id（二轉技、站方日後新加的技能、離線測試用的假牌）退回舊啟發式，行為不斷代。
  function scoreLegacy(card) {
    let s = (Number(card.rarity) || 0) * 100;
    if (card.isNew) s += 150;
    if (card.upgrade) s += 40;
    s += Math.min(5, Number(card.rank) || 1) * 10;
    return s;
  }
  function scoreLevelCard(card, mods) {
    if (!card) return -1e9;
    if (card.id === "potion") return -500;
    const row = pickRow(card.id);
    const prefs = prefListOf(mods);
    let s;
    if (!row) s = scoreLegacy(card);
    else if (card.isNew) s = row[3] ? 105 : 45 + 55 * (row[0] / 1000) + row[1];
    else if (row[3]) {
      // 被動升級：站方自己算好的 power 就是品質倍率（w1[r].mult = 1／1.25／1.5／2／3），拿它當幅度。
      s = 30 + 60 * Math.max(0, (Number(card.power) || 1) - 1) + row[1];
    } else {
      const g = pickUpgradeGain(row, card);
      s = 30 + 120 * (row[0] / 1000) * g.dps + g.util + row[1] * 0.25;
    }
    s += Math.min(8, Math.max(1, Number(card.rank) || 1)) * 2;
    const pr = prefs.indexOf(String(card.id));
    if (pr >= 0) s += prefBonus(pr, PREF_TOP, PREF_STEP, PREF_MIN);
    return s;
  }
  function pickBestLevel(hand, mods) {
    const list = Array.isArray(hand) ? hand : [];
    let best = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < list.length; i++) {
      const sc = scoreLevelCard(list[i], mods);
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    return best;
  }
  function chestEligible(run, item) {
    const slots = run && run.runItems && run.runItems.slots;
    const cur = slots && typeof slots.get === "function" ? slots.get(item && item.slot) : null;
    return !cur || cur.item === item.item;
  }
  // v1.4.44〔寶箱道具偏好〕chestPrefIds＝道具 id 依序（第一名加最多）；偏好分壓過品質與同部位加分。
  // v1.6.37：清單裡可能是道具 id，也可能是還沒對到 id 的中文名（含空格）⇒ id、名稱都比，名稱比對忽略空格與大小寫。
  function chestListIndex(list, item) {
    if (!item || !list || !list.length) return -1;
    const id = String(item.item);
    let i = list.indexOf(id);
    if (i >= 0) return i;
    const nm = nameBook.chest && nameBook.chest[id];
    if (!nm) return -1;
    const n0 = String(nm).replace(/\s+/g, "").toLowerCase();
    return list.findIndex((x) => String(x).replace(/\s+/g, "").toLowerCase() === n0);
  }
  function chestPrefRank(item) {
    if (!item) return -1;
    const list = String(MOD.mods.chestPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
    return chestListIndex(list, item);
  }
  function chestItemName(run, item) {
    let nm = String((item && item.item) || "");
    try { if (run && typeof run.runItemName === "function") nm = String(run.runItemName(item.slot, item.item) || nm); } catch (_) {}
    rememberName("chest", String(item && item.item), nm);
    return nm;
  }
  // 可以挑的範圍：同部位沒東西或同一件（站方「升級」）；開了換裝或這件在偏好清單上（且允許換裝）也可以。
  function chestPickIndex(run, list, mods) {
    const m = mods || MOD.mods;
    const arr = Array.isArray(list) ? list : [];
    if (!arr.length) return 0;
    let idx = arr.map((it, i) => i).filter((i) => chestEligible(run, arr[i]) || (m.chestSwap && chestPrefRank(arr[i]) >= 0));
    if (!idx.length) idx = arr.map((it, i) => i);
    let best = idx[0], bs = -Infinity;
    for (const i of idx) { const sc = scoreChestItem(run, arr[i]); if (sc > bs) { bs = sc; best = i; } }
    return best;
  }
  function scoreChestItem(run, item) {
    if (!item) return -1e9;
    let s = (Number(item.quality) || 0) * 100 + (Number(item.refine) || 0) * 10;
    const pr = chestPrefRank(item);
    if (pr >= 0) s += prefBonus(pr, 3000, 200, 1500);
    const slots = run && run.runItems && run.runItems.slots;
    const cur = slots && typeof slots.get === "function" ? slots.get(item.slot) : null;
    if (cur && cur.item === item.item) s += 1000;
    return s;
  }
  function pickBestChest(run, hand, mods) {
    if (mods || MOD.mods.chestPrefIds) return chestPickIndex(run, hand, mods);
    const list = Array.isArray(hand) ? hand : [];
    const idx = list.map((it, i) => i);
    const pool = idx.filter((i) => chestEligible(run, list[i]));
    const use = pool.length ? pool : idx;
    let best = use.length ? use[0] : 0;
    let bestScore = -Infinity;
    for (const i of use) {
      const sc = scoreChestItem(run, list[i]);
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    return best;
  }

  function pickBestIndexByScore(list, scoreFn) {
    let best = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < list.length; i++) {
      const sc = scoreFn(list[i], i);
      if (sc > bestScore) { bestScore = sc; best = i; }
    }
    return best;
  }

  // Deity 卡＝run.skillDeitySkills()（main:44675），優先挑等級高的技能
  function pickBestDeity(r, count) {
    let ids = [];
    try { if (typeof r.skillDeitySkills === "function") ids = r.skillDeitySkills() || []; } catch (_) {}
    if (!ids.length) return 0;
    // v1.6.1〔神祇偏好〕有排順序就照順序：排最前、又在這次候選裡的那個直接選。
    const dp = String(MOD.mods.deityPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
    for (const want of dp) {
      const at = ids.findIndex((x) => String(x) === want);
      if (at >= 0) { deitySeen.add(want); return Math.min(at, Math.max(0, (count || ids.length) - 1)); }
    }
    const idx = pickBestIndexByScore(ids, (id) => {
      let lvl = 0;
      try { if (typeof r.skillLevel === "function") lvl = r.skillLevel(id) || 0; } catch (_) {}
      const prefs = prefListOf(MOD.mods);
      const pd = prefs.indexOf(String(id));
      const row = pickRow(id);
      return lvl * 10 + (row ? 24 * (row[0] / 1000) + row[1] * 0.4 : 0) + (pd >= 0 ? prefBonus(pd, PREF_TOP_D, PREF_STEP_D, PREF_MIN_D) : 0);
    });
    return Math.min(idx, Math.max(0, (count || ids.length) - 1));
  }

  // ---- v1.4.8：本職業技能清單（站方資料即時列、點一下＝優先順序）----
  // 只讀站方這三個入口：`run.weapons`（已學）、`run.passiveRank`（被動的等級）、`run.freshChoices()`
  //（站方自己算的「池裡還沒學的」：main:1051306 先取 `kQ(classDef.id, loadout.learned)`，再濾掉需盾牌／武器類型不符／已學／已放逐），
  // 名稱走 `run.skillDef(id).name`（站方在註冊時就翻好：common.js:3182378 `rt[t.id] = Wn(t, ["name"])`）。
  // 絕不呼叫 `takeChoice`／`upgradeChoices`／`rollChoices`：`takeChoice` 會 `splice` 掉陣列元素（main:1051763），
  // `upgradeChoices` 內部會 `rollUpgrade`／`XP()` 吃隨機（main:1050796）——列個清單不該動到站方的抽卡狀態。
  const PREF_TOP = 1000, PREF_STEP = 60, PREF_MIN = 100;
  const PREF_TOP_D = 500, PREF_STEP_D = 30, PREF_MIN_D = 50;
  const ORD_MARKS = ["①", "②", "③", "④", "⑤", "⑥", "⑦", "⑧", "⑨"];

  // 呼叫端可以帶自己的 mods（驗證器與舊行為都這樣用），沒帶才退回面板設定。
  function prefListOf(mods) {
    const raw = mods && mods.prefIds !== undefined ? mods.prefIds : MOD.mods.prefIds;
    return raw ? String(raw).split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean) : [];
  }

  function prefList() { return prefListOf(MOD.mods); }

  // 偏好是「順序」不是「有無」：第 1 名加最多，往後每名扣一檔（下限保底，選再多也不會變成負分）。
  function prefBonus(rank, top, step, min) {
    return Math.max(min, top - Math.max(0, rank) * step);
  }

  function defOf(r, id) {
    try { return typeof r.skillDef === "function" ? r.skillDef(id) : null; } catch (_) { return null; }
  }

  // v1.4.44：技能與寶箱道具的中文名記在本機（站方 skillDef／runItemName 給的名字），局外也能把偏好欄顯示成中文。
  const NAME_KEY = "ro-svm-names.v1";
  let nameBook = { skill: {}, chest: {} };
  let nameDirty = false;
  try { const raw = localStorage.getItem(NAME_KEY); if (raw) { const o = JSON.parse(raw) || {}; nameBook.skill = o.skill || {}; nameBook.chest = o.chest || {}; } } catch (_) {}
  function rememberName(kind, id, name) {
    if (!id || !name || name === id) return;
    if (nameBook[kind][id] !== name) { nameBook[kind][id] = name; nameDirty = true; }
  }
  function flushNames() {
    if (!nameDirty) return;
    nameDirty = false;
    try { localStorage.setItem(NAME_KEY, JSON.stringify(nameBook)); } catch (_) {}
  }
  function idsShow(kind, csv) {
    return String(csv || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean).map((id) => nameBook[kind][id] || id).join("，");
  }
  function idsParse(kind, text) {
    const rev = {};
    for (const [id, n] of Object.entries(nameBook[kind])) rev[n] = id;
    const out = [];
    // v1.6.37：只用逗號（，、；）分隔，名稱裡的空格保留（例：「VIT 料理」不再被拆成「VIT」「料理」）；比對名稱時忽略空格與大小寫。
    const norm = (x) => String(x).replace(/\s+/g, "").toLowerCase();
    const revN = {};
    for (const [n, id] of Object.entries(rev)) revN[norm(n)] = id;
    for (const tok of String(text || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.replace(/\s+/g, " ").trim()).filter(Boolean)) {
      const id = rev[tok] || revN[norm(tok)] || tok;
      if (out.indexOf(id) < 0) out.push(id);
    }
    return out.join(",");
  }

  function skillName(r, id) {
    const d = defOf(r, id);
    const nm = d && d.name ? String(d.name) : String(id);
    rememberName("skill", String(id), nm);
    return nm;
  }

  function skillMax(r, id) {
    const d = defOf(r, id);
    return d && d.maxLevel ? Number(d.maxLevel) || 0 : 0;
  }

  // 回傳 { learned:[{id,name,rank,max,passive,pref}], fresh:[{id,name,rank,max,passive,pref}], note }
  // pref ＝ 在偏好清單裡的位置（-1 代表沒選）；清單不排序，保留站方給的順序。
  function skillPool(r) {
    const out = { learned: [], fresh: [], note: "" };
    if (!r || !r.stats) return out;
    const prefs = prefList();
    const mk = (id, rank, passive) => {
      const key = String(id);
      const item = { id: key, name: skillName(r, key), rank: Number(rank) || 0, max: skillMax(r, key), passive: !!passive };
      item.pref = prefs.indexOf(key);
      return item;
    };
    for (const w of (Array.isArray(r.weapons) ? r.weapons : [])) {
      if (w && w.id) out.learned.push(mk(w.id, w.rank, false));
    }
    try {
      const pr = r.passiveRank;
      if (pr && typeof pr.forEach === "function") pr.forEach((lvl, id) => { if (id) out.learned.push(mk(id, lvl, true)); });
    } catch (_) { }
    try {
      const fc = typeof r.freshChoices === "function" ? (r.freshChoices() || []) : [];
      for (const c of (Array.isArray(fc) ? fc : [])) if (c && c.id) out.fresh.push(mk(c.id, 0, false));
    } catch (_) { out.note = "站方技能池讀不到（不影響其他功能）"; }
    return out;
  }

  // 重建與否看簽名：狀態列每 2 秒刷一次，無腦重建會蓋掉使用者點到一半的高亮。
  // 前綴分「在局內／不在局內」：局外與空池的條目一模一樣，不區分的話出局後會留著上一局的清單。
  function skillSignature(p) {
    const mark = (x) => `${x.id}:${x.rank}/${x.max}${x.passive ? "p" : ""}`;
    return `${MOD.run && MOD.run.stats ? "R" : "-"}|L${p.learned.length}|${p.learned.map(mark).join(",")}|F${p.fresh.length}|${p.fresh.map((x) => x.id).join(",")}|P${MOD.mods.prefIds || ""}`;
  }

  function skillLabel(x) {
    const nm = x.name && x.name !== x.id ? x.name : x.id;
    const lv = x.rank ? `${x.rank}${x.max ? "/" + x.max : ""}` : "";
    return `${nm}${lv ? " " + lv : ""}${x.pref >= 0 ? " " + (ORD_MARKS[x.pref] || "#" + (x.pref + 1)) : ""}`;
  }

  function renderSkills() {
    if (!skillBox) return;
    const p = skillPool(MOD.run);
    const sig = skillSignature(p);
    if (sig === skillSig) return;
    skillSig = sig;
    skillBuilds += 1;
    skillBox.innerHTML = "";
    const rows = [];
    if (!MOD.run || !MOD.run.stats) {
      rows.push(el("div", { class: "svm-note", text: "不在局內（先進一局才會列技能）" }));
    } else {
      const group = (title, list, emptyText) => {
        rows.push(el("div", { class: "svm-grp", text: `${title} ${list.length}` }));
        if (!list.length) rows.push(el("div", { class: "svm-note", text: emptyText }));
        for (const x of list) {
          const b = el("button", { type: "button", class: x.pref >= 0 ? "svm-skill on" : "svm-skill", text: skillLabel(x), title: x.id });
          b.addEventListener("click", () => togglePref(x.id));
          rows.push(b);
        }
      };
      group("已學", p.learned, "（這一局還沒學到技能）");
      group("可學", p.fresh, "（站方池裡沒有可學的新技能：多半是技能欄位已滿）");
      if (p.note) rows.push(el("div", { class: "svm-note", text: p.note }));
    }
    for (const n of rows) skillBox.append(n);
    flushNames();
    try { if (prefInputEl && document.activeElement !== prefInputEl) prefInputEl.value = idsShow("skill", MOD.mods.prefIds); } catch (_) {}
  }

  // v1.4.44〔寶箱道具〕清單：這局持有（runItems.slots）＋這局見過（寶箱牌）＋偏好裡排著的，點一下＝優先順序。
  let chestBox = null, chestInputEl = null, chestSig = "";
  function chestPool(r) {
    const owned = [], seen = [];
    const have = new Set();
    try {
      const slots = r && r.runItems && r.runItems.slots;
      if (slots && typeof slots.forEach === "function") slots.forEach((v, slot) => { if (v && v.item != null) { const k = String(v.item); if (!have.has(k)) { have.add(k); owned.push({ id: k, name: chestItemName(r, { slot, item: v.item }), refine: Number(v.refine) || 0 }); } } });
    } catch (_) {}
    if (chestSeen.run === r) for (const [k, v] of chestSeen.items) if (!have.has(k)) { have.add(k); seen.push({ id: k, name: chestItemName(r, v) }); }
    for (const k of String(MOD.mods.chestPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean)) if (!have.has(k)) { have.add(k); seen.push({ id: k, name: nameBook.chest[k] || k }); }
    return { owned, seen };
  }
  function renderChests() {
    if (!chestBox) return;
    const r = MOD.run;
    const p = chestPool(r && r.stats ? r : null);
    const prefs = String(MOD.mods.chestPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
    const sig = (r && r.stats ? "R" : "-") + "|" + p.owned.map((x) => x.id + ":" + x.refine).join(",") + "|" + p.seen.map((x) => x.id).join(",") + "|" + prefs.join(",");
    if (sig === chestSig) return;
    chestSig = sig;
    chestBox.innerHTML = "";
    const group = (title, list, empty) => {
      chestBox.append(el("div", { class: "svm-grp", text: title + " " + list.length }));
      if (!list.length) chestBox.append(el("div", { class: "svm-note", text: empty }));
      for (const x of list) {
        const at = prefs.indexOf(x.id);
        const b = el("button", { type: "button", class: at >= 0 ? "svm-skill on" : "svm-skill", text: (x.name || x.id) + (x.refine ? " +" + x.refine : "") + (at >= 0 ? " " + (ORD_MARKS[at] || "#" + (at + 1)) : ""), title: x.id });
        b.addEventListener("click", () => toggleChestPref(x.id));
        chestBox.append(b);
      }
    };
    group("已持有", p.owned, r && r.stats ? "（這一局還沒開到道具）" : "不在局內（進一局、開過寶箱才會列出）");
    group("見過／偏好", p.seen, "（開寶箱時出現過的道具會列在這裡）");
    flushNames();
    try { if (chestInputEl && document.activeElement !== chestInputEl) chestInputEl.value = idsShow("chest", MOD.mods.chestPrefIds); } catch (_) {}
  }
  let wpnBox = null, wpnSig = "";
  function renderWpn() {
    if (!wpnBox) return;
    // v1.6.9：使用者正在操作下拉選單時不重畫（重畫會把剛選的那一項蓋掉，看起來像沒記住）
    try { if (wpnBox.contains(document.activeElement) && document.activeElement.tagName === "SELECT") return; } catch (_) {}
    const job = jobOf(MOD.run);
    const rec = job ? weapRec(job) : null;
    const types = job ? jobWeaponTypes(job.id) : [];
    const sig = (job ? job.id : "-") + "|" + (rec ? rec.mode + ":" + rec.fixed : "") + "|" + types.join(",") + "|" + (gameDb.items ? "D" : gameDb.busy ? "B" : "-") + gameDb.err + "|" + gearJob.shieldSkip;
    if (sig === wpnSig) return;
    wpnSig = sig;
    wpnBox.innerHTML = "";
    const modeSel = el("select", { title: "不限：站方清單本來就只列這職業能用的武器，挑 GS 高的。固定種類：只換成下面那個種類，身上不是那個種類就直接換過去。不換武器：武器欄完全不動。" });
    for (const [v, t] of [["any", "不限（只換能用的、GS 高的）"], ["fixed", "固定種類"], ["keep", "不換武器"]]) modeSel.append(el("option", { value: v, text: t }));
    modeSel.value = rec ? rec.mode : "any";
    modeSel.disabled = !rec;
    modeSel.addEventListener("change", () => { const x = weapRec(jobOf(MOD.run)); if (!x) return; x.mode = modeSel.value; saveJobWeap(); try { modeSel.blur(); } catch (_) {} wpnSig = ""; renderWpn(); });
    const typeSel = el("select", { title: "這隻職業固定拿的武器種類（劇情職業武器三選一也照這個挑）。" });
    if (!types.length) typeSel.append(el("option", { value: "", text: "請先讀取可用種類" }));
    else { typeSel.append(el("option", { value: "", text: "（請選擇）" })); for (const t of types) typeSel.append(el("option", { value: t, text: wtName(t) })); }
    typeSel.value = rec && types.includes(rec.fixed) ? rec.fixed : "";
    typeSel.disabled = !rec || !types.length;
    typeSel.addEventListener("change", () => { const x = weapRec(jobOf(MOD.run)); if (!x) return; x.fixed = typeSel.value; if (x.fixed) x.mode = "fixed"; saveJobWeap(); try { typeSel.blur(); } catch (_) {} wpnSig = ""; renderWpn(); });
    wpnBox.append(el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "換裝武器模式" }), modeSel]));
    wpnBox.append(el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "固定武器種類" }), typeSel]));
    wpnBox.append(el("div", { class: "svm-btns" }, [btn("讀取可用種類", () => { gameDb.err = ""; loadGameDb().then(() => { wpnSig = ""; renderWpn(); }); wpnSig = ""; renderWpn(); })]));
    let note;
    if (!job) note = "等待角色辨識：進一局（或回大廳）之後才知道目前職業；不會用預設職業代替。";
    else if (gameDb.busy) note = "讀取站方道具表中…";
    else if (gameDb.err) note = "讀不到站方道具表：" + gameDb.err;
    else if (!gameDb.items) note = job.name + "：按「讀取可用種類」列出這職業能用的武器。";
    else note = job.name + " 可用：" + (types.length ? types.map(wtName).join("、") : "（道具表裡沒有這職業的武器）");
    if (rec) note += "　已記住：" + (rec.mode === "fixed" ? "固定 " + (rec.fixed ? wtName(rec.fixed) : "（還沒選種類）") : rec.mode === "keep" ? "不換武器" : "不限");
    if (gearJob.shieldSkip) note += "　上次盾牌欄跳過：" + gearJob.shieldSkip;
    wpnBox.append(el("div", { class: "svm-note", text: note }));
  }
  let jobwBox = null, jobwSig = "";
  function renderJobWeap() {
    if (!jobwBox) return;
    const job = jobOf(MOD.run);
    const rec = job ? jobWeap[job.id] : null;
    const sig = (job ? job.id : "-") + "|" + (rec ? rec.types.join(",") + "|" + rec.fixed : "") + "|" + rewardNote;
    if (sig === jobwSig) return;
    jobwSig = sig;
    jobwBox.innerHTML = "";
    if (true) { jobwBox.append(el("div", { class: "svm-note", text: "職業武器三選一會照上面「武器種類」的固定種類挑；不固定就挑數值多的。" + (rewardNote ? " 上次：" + rewardNote : "") })); return; }
    const sel = el("select", { title: "這隻職業固定拿的武器類型：劇情獎勵只在這個類型裡挑；戰後自動穿裝的武器欄也只換這個類型。" });
    sel.append(el("option", { value: "", text: "不固定（挑數值多的）" }));
    for (const t of (rec ? rec.types : [])) sel.append(el("option", { value: t, text: t }));
    sel.value = rec ? rec.fixed || "" : "";
    sel.addEventListener("change", () => {
      const x = jobWeap[job.id] || (jobWeap[job.id] = { name: job.name, types: [], fixed: "" });
      x.fixed = sel.value; saveJobWeap(); jobwSig = ""; renderJobWeap();
    });
    jobwBox.append(el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: job.name + " 武器" }), sel]));
    const known = Object.keys(jobWeap).filter((k) => k !== job.id && jobWeap[k].fixed).map((k) => (jobWeap[k].name || k) + "→" + jobWeap[k].fixed);
    const tip = (rec && rec.types.length ? "" : "（還沒看過這隻職業的武器牌：碰到一次劇情職業武器窗就會列出類型）") + (known.length ? " 其他職業：" + known.join("、") : "") + (rewardNote ? " 上次：" + rewardNote : "");
    if (tip.trim()) jobwBox.append(el("div", { class: "svm-note", text: tip.trim() }));
  }
  // v1.6.2 放逐清單：本職業技能池＋清單裡的；點一下＝加入／移除。
  let banBox = null, banSig = "";
  function renderBan() {
    if (!banBox) return;
    const r = MOD.run && MOD.run.stats ? MOD.run : null;
    const bans = banishList();
    const items = [], have = new Set();
    const add = (k) => { k = String(k); if (k && !have.has(k)) { have.add(k); items.push(k); } };
    if (r) { const p = skillPool(r); for (const x of p.fresh) add(x.id); for (const x of p.learned) add(x.id); }
    for (const k of bans) add(k);
    const pl = r && r.perksLeft ? "剩：重抽全部 " + perkLeft(r, "reroll") + "／重抽卡片 " + perkLeft(r, "reroll_card") + "／放逐強化 " + perkLeft(r, "banish_up") + "／專注 " + perkLeft(r, "focus") + "／放逐 " + perkLeft(r, "banish") : "";
    const sig = (r ? "R" : "-") + items.join(",") + "|" + bans.join(",") + "|" + pl + "|" + perkNote;
    if (sig === banSig) return;
    banSig = sig;
    banBox.innerHTML = "";
    banBox.append(el("div", { class: "svm-grp", text: "放逐清單（點一下＝加入／移除）" }));
    if (!items.length) banBox.append(el("div", { class: "svm-note", text: "進一局後會列出本職業技能。" }));
    const nm = (k) => { const n = r ? skillName(r, k) : ""; return n && n !== k ? n : (nameBook.skill && nameBook.skill[k]) || k; };
    for (const k of items) {
      const on = bans.includes(k);
      const b = el("button", { type: "button", class: on ? "svm-skill on" : "svm-skill", text: nm(k) + (on ? " ✕" : ""), title: k });
      b.addEventListener("click", () => { const l = banishList(); const i = l.indexOf(k); if (i >= 0) l.splice(i, 1); else l.push(k); MOD.mods.banishIds = l.join(","); saveCfg(); banSig = ""; renderBan(); try { applyRunFlags(MOD.run); } catch (_) {} });
      banBox.append(b);
    }
    if (pl || perkNote) banBox.append(el("div", { class: "svm-note", text: [pl, perkNote ? "上次：" + perkNote : ""].filter(Boolean).join("　") }));
  }
  function toggleChestPref(id) {
    const list = String(MOD.mods.chestPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
    const at = list.indexOf(id);
    if (at >= 0) list.splice(at, 1); else list.push(id);
    MOD.mods.chestPrefIds = list.join(",");
    saveCfg();
    chestSig = "";
    renderChests();
  }

  // 點選＝寫進偏好清單尾端（順序就是優先順序），再點一次移除；只寫自己的設定鍵，不寫站方欄位。
  // v1.6.1〔神祇偏好〕清單：本職業技能池（已學＋可學）＋出現過的神祇候選＋偏好裡排著的；點一下＝順序。
  const deitySeen = new Set();
  let deityBox = null, deitySig = "";
  function renderDeity() {
    if (!deityBox) return;
    const r = MOD.run && MOD.run.stats ? MOD.run : null;
    const prefs = String(MOD.mods.deityPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
    const items = [], have = new Set();
    const add = (id) => { const k = String(id); if (!k || have.has(k)) return; have.add(k); items.push(k); };
    try { if (r && typeof r.skillDeitySkills === "function") for (const id of (r.skillDeitySkills() || [])) { deitySeen.add(String(id)); } } catch (_) {}
    if (r) { const p = skillPool(r); for (const x of p.learned) if (!x.passive) add(x.id); for (const x of p.fresh) add(x.id); }
    for (const k of deitySeen) add(k);
    for (const k of prefs) add(k);
    const nm = (k) => { const n = r ? skillName(r, k) : ""; return n && n !== k ? n : (nameBook.skill && nameBook.skill[k]) || k; };
    const sig = (r ? "R" : "-") + "|" + items.join(",") + "|" + prefs.join(",");
    if (sig === deitySig) return;
    deitySig = sig;
    deityBox.innerHTML = "";
    if (!items.length) { deityBox.append(el("div", { class: "svm-note", text: "進一局後會列出本職業技能；神祇窗出現過的也會記在這裡。" })); return; }
    for (const k of items) {
      const at = prefs.indexOf(k);
      const b = el("button", { type: "button", class: at >= 0 ? "svm-skill on" : "svm-skill", text: nm(k) + (at >= 0 ? " " + (ORD_MARKS[at] || "#" + (at + 1)) : ""), title: k });
      b.addEventListener("click", () => {
        const list = String(MOD.mods.deityPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
        const i = list.indexOf(k); if (i >= 0) list.splice(i, 1); else list.push(k);
        MOD.mods.deityPrefIds = list.join(","); saveCfg(); deitySig = ""; renderDeity();
      });
      deityBox.append(b);
    }
    deityBox.append(el("div", { class: "svm-note", text: prefs.length ? "神祇窗照這個順序選；候選裡都沒有排到的，才改用技能偏好＋等級＋站方權重。" : "沒排順序＝用技能偏好＋等級＋站方權重挑。" }));
  }
  function togglePref(id) {
    const list = prefList();
    const at = list.indexOf(id);
    if (at >= 0) list.splice(at, 1); else list.push(id);
    MOD.mods.prefIds = list.join(",");
    saveCfg();
    if (prefInputEl) prefInputEl.value = idsShow("skill", MOD.mods.prefIds);
    skillSig = "";
    renderSkills();
  }

  // ---- 自動走位向量 ----
  // 站方每幀讀 `run.touchMove`（main:30681）：鍵盤優先、否則吃 touchMove，所以寫這個欄位
  // 等於搖桿輸入，玩家隨時按 WASD 就能蓋掉。舊版只在半徑內有敵人時才給向量，空場回 0
  // → 看起來像開了但都不會走；改成躲／撿／追／逛四段優先，任何時刻都有方向。
  let wanderX = 0;
  let wanderY = 0;
  let wanderAt = 0;

  function boundsOf(r) {
    const b = r.bounds;
    return b && [b.x0, b.x1, b.y0, b.y1].every((v) => typeof v === "number") ? b : null;
  }

  function toward(px, py, tx, ty) {
    const dx = tx - px;
    const dy = ty - py;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }

  function hiddenNow(r, e) {
    return typeof e.hiddenUntil === "number" && typeof r.time === "number" && e.hiddenUntil > r.time;
  }

  function nearestEnemy(r, p) {
    let best = null;
    let bd = Infinity;
    for (const e of (Array.isArray(r.enemies) ? r.enemies : [])) {
      if (!e || e.dead || hiddenNow(r, e)) continue;
      const d2 = (p.x - e.x) * (p.x - e.x) + (p.y - e.y) * (p.y - e.y);
      if (d2 < bd) { bd = d2; best = e; }
    }
    return { enemy: best, d2: bd };
  }

  function nearestPickup(r, p) {
    let best = null;
    let bd = Infinity;
    for (const it of (Array.isArray(r.pickups) ? r.pickups : [])) {
      if (!it || it.dead || it.kind === "magnet") continue;
      const d2 = (p.x - it.x) * (p.x - it.x) + (p.y - it.y) * (p.y - it.y);
      if (d2 < bd) { bd = d2; best = it; }
    }
    return { item: best, d2: bd };
  }

  function steerInsideBounds(r, p, vx, vy) {
    const b = boundsOf(r);
    if (!b) return { x: vx, y: vy, edged: false };
    const pad = 140;
    let ax = vx;
    let ay = vy;
    let edged = false;
    if (p.x < b.x0 + pad) { ax += (b.x0 + pad - p.x) / pad; edged = true; }
    if (p.x > b.x1 - pad) { ax -= (p.x - (b.x1 - pad)) / pad; edged = true; }
    if (p.y < b.y0 + pad) { ay += (b.y0 + pad - p.y) / pad; edged = true; }
    if (p.y > b.y1 - pad) { ay -= (p.y - (b.y1 - pad)) / pad; edged = true; }
    if (!edged) return { x: ax, y: ay, edged: false };
    const len = Math.hypot(ax, ay);
    if (len < 1e-6) {
      const t = toward(p.x, p.y, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2);
      return { x: t.x, y: t.y, edged: true };
    }
    return { x: ax / len, y: ay / len, edged: true };
  }

  // ==== v1.6.41 聰明走位：躲地面攻擊（紅圈／綠毒／扇形／長條／環）、只躲近戰怪、遠程怪走過去打、繞牆不卡 ====
  // 站方（三站同一套）：所有地面預警都是 world3d.groundSprites 裡的 zone（addZone→FS：x,y,w,h,rotation,alpha,disposed,
  // mat.uniforms.shape 0 圓／1 扇／2 長方／3 環，halfAngle＝扇形半角或環的內徑比）；怪的遠程設定在 def.ranged；地形 r.walk.walkable(x,y)。
  // 全部唯讀，只決定搖桿方向。
  const kst = { x: 0, y: 0, at: 0, dir: -1, badDir: -1, badUntil: 0, lastDir: -1 };
  // v1.6.47〔分敵我〕地面圈不一定是攻擊（2026-12-23 回報：魔法陣可能是法師的、綠色不一定是毒）。對過站方程式，下面這些不躲：
  //   時鐘圈（自己的「時間支配者卡片」；但頭目「停止時間」那個時鐘圈 r.clockCast.dial 要躲）、
  //   任務光圈（實驗室閘門／古城護送終點：藍色細環、有 floor）、T3 圖騰脈衝（淺綠 .45,.95,.55／紫 .75,.45,1）、
  //   復仇紫圈（.65,.3,.95）、狗頭旗光環（金 .95,.75,.25）、聖誕冰面（.7,.9,1）、加姆儀式（.55,1,.85）、
  //   反擊架式藍環（.45,.7,1，跟著頭目走，不用躲地板）。
  // 會傷人的照躲：紅色預警、綠毒池／蜘蛛卵（.45,.85,.3）、綠扇形（.45,.95,.5）、蟻后酸液（.45,.8,.22）、暗紫軌跡等；
  // 另外加上舊版沒看到的「地面火海」（world3d.cylinders 裡 warn 的火焰，怪物專用）。
  const ZONE_SAFE_TINTS = [[0.45, 0.95, 0.55], [0.75, 0.45, 1], [0.65, 0.3, 0.95], [0.95, 0.75, 0.25], [0.7, 0.9, 1], [0.55, 1, 0.85], [0.38, 0.88, 1], [0.45, 0.7, 1]];
  function zoneFriendly(r, z, u) {
    const fs = String((z.mat && z.mat.fragmentShader) || "");
    if (fs && !/uniform\s+int\s+shape/.test(fs)) return !(r.clockCast && r.clockCast.dial === z);   // 時鐘圈
    if (z.darkTrail) return false;
    if (z.floor !== undefined && Number(u.shape.value) === 3 && u.halfAngle && Number(u.halfAngle.value) > 0.9) return true;   // 任務光圈
    const t = u.tint && u.tint.value;
    if (t && Number.isFinite(t.r)) {
      for (const c of ZONE_SAFE_TINTS) if (Math.abs(t.r - c[0]) < 0.012 && Math.abs(t.g - c[1]) < 0.012 && Math.abs(t.b - c[2]) < 0.012) return true;
    }
    return false;
  }
  const zoneSeen = { safe: 0, bad: 0, fire: 0 };
  function dangerZones(r, p) {
    const out = [];
    let list = null;
    try { list = r.world3d && r.world3d.groundSprites; } catch (_) { list = null; }
    let safe = 0, fire = 0;
    if (Array.isArray(list)) for (const z of list) {
      try {
        if (!z || z.disposed || z.visible === false || !(Number(z.alpha) > 0.05)) continue;
        const u = z.mat && z.mat.uniforms;
        if (!u || !u.shape) continue;
        const R = Math.max(Number(z.w) || 0, Number(z.h) || 0) / 2;
        if (!(R > 4) || Math.abs(z.x - p.x) > R + 450 || Math.abs(z.y - p.y) > R + 450) continue;
        if (zoneFriendly(r, z, u)) { safe++; continue; }
        const clock = !/uniform\s+int\s+shape/.test(String((z.mat && z.mat.fragmentShader) || "uniform int shape"));
        out.push({ z, shape: clock ? 0 : Number(u.shape.value) || 0, ha: u.halfAngle ? Number(u.halfAngle.value) || 0 : 0, R });
      } catch (_) {}
    }
    let cyl = null;
    try { cyl = r.world3d && r.world3d.cylinders; } catch (_) { cyl = null; }
    if (Array.isArray(cyl)) for (const c of cyl) {
      try {
        if (!c || !c.warn || !(Number(c.reach) > 4) || !c.mesh || !c.mesh.position) continue;
        const dur = Number(c.o && c.o.duration) || 0;
        if (Number(c.age) > dur + 300) continue;   // 已經在熄
        const x = c.mesh.position.x, y = c.mesh.position.z, R = Number(c.reach);
        if (Math.abs(x - p.x) > R + 450 || Math.abs(y - p.y) > R + 450) continue;
        out.push({ z: { x, y, w: 2 * R, h: 2 * R, rotation: 0 }, shape: 0, ha: 0, R });
        fire++;
      } catch (_) {}
    }
    zoneSeen.safe = safe; zoneSeen.bad = out.length; zoneSeen.fire = fire;
    return out;
  }
  function zoneHit(q, x, y, margin) {
    const z = q.z;
    const dx = x - z.x, dy = y - z.y;
    if (q.shape === 0 || q.shape === 3) {
      const R = q.R + margin, d = Math.hypot(dx, dy);
      if (d >= R) return 0;
      if (q.shape === 3) { const inner = Math.max(0, q.ha * q.R - margin); if (d <= inner) return 0; }
      return 0.3 + (R - d) / R;
    }
    const c = Math.cos(z.rotation || 0), s = Math.sin(z.rotation || 0);
    const lx = dx * c + dy * s, ly = -dx * s + dy * c;
    if (q.shape === 1) {
      const R = q.R + margin, d = Math.hypot(lx, ly);
      if (d >= R) return 0;
      return Math.abs(Math.atan2(ly, lx)) <= (q.ha || 0.5) + 0.2 ? 0.3 + (R - d) / R : 0;
    }
    const hw = (Number(z.w) || 0) / 2 + margin, hh = (Number(z.h) || 0) / 2 + margin;
    if (Math.abs(lx) >= hw || Math.abs(ly) >= hh) return 0;
    return 0.3 + Math.min(hw - Math.abs(lx), hh - Math.abs(ly)) / Math.max(20, Math.min(hw, hh));
  }
  function isRangedFoe(e) { try { return !!(e && e.def && e.def.ranged && !e.def.boss); } catch (_) { return false; } }
  function liveFoes(r, p, far) {
    const seen = new Set(), out = [];
    for (const arr of [r.enemies, r.bosses]) {
      if (!Array.isArray(arr)) continue;
      for (const e of arr) {
        if (!e || seen.has(e) || e.dead || e.removed || hiddenNow(r, e)) continue;
        seen.add(e);
        if (Math.abs(e.x - p.x) > far || Math.abs(e.y - p.y) > far) continue;
        out.push(e);
      }
    }
    return out;
  }
  function makeDanger(r, p, rad) {
    const zones = dangerZones(r, p);
    const foes = liveFoes(r, p, 700).filter((e) => !isRangedFoe(e));
    const pad = Math.max(40, Math.min(220, rad * 0.35));
    return (x, y) => {
      let c = 0;
      for (const q of zones) c += zoneHit(q, x, y, 26) * 6;
      for (const e of foes) {
        const reach = (Number(e.def && e.def.radius) || 24) + pad * (e.def && e.def.boss ? 1.4 : 1);
        const d = Math.hypot(x - e.x, y - e.y);
        if (d < reach) { const k = 1 - d / reach; c += k * k * (e.def && e.def.boss ? 4 : 1.6); }
      }
      return c;
    };
  }
  // 往 (gx,gy) 想走的方向，挑 16 個方向裡「走得過去、危險最低、又最接近想去方向」的那個。
  function safeSteer(r, gx, gy, rad) {
    const p = r.player;
    if (!p) return { x: gx, y: gy, danger: 0 };
    const walk = r.walk;
    const ok = (x, y) => { try { return !walk || typeof walk.walkable !== "function" || walk.walkable(x, y); } catch (_) { return true; } };
    const danger = makeDanger(r, p, rad);
    const here = danger(p.x, p.y);
    const now = Date.now();
    // 卡牆偵測：推著搖桿 0.6 秒卻幾乎沒動 ⇒ 那個方向先封 1 秒
    if (now - kst.at > 600) {
      const moved = Math.hypot(p.x - kst.x, p.y - kst.y);
      if (kst.at && kst.lastDir >= 0 && moved < 6) { kst.badDir = kst.lastDir; kst.badUntil = now + 1000; }
      kst.x = p.x; kst.y = p.y; kst.at = now;
    }
    const gl = Math.hypot(gx, gy);
    const ux = gl > 1e-6 ? gx / gl : 0, uy = gl > 1e-6 ? gy / gl : 0;
    let best = null;
    for (let i = 0; i < 16; i += 1) {
      const a = i * Math.PI / 8, dx = Math.cos(a), dy = Math.sin(a);
      if (!ok(p.x + dx * 26, p.y + dy * 26)) continue;
      let cost = 0, lx = p.x, ly = p.y;
      const steps = [[45, 1], [95, 0.7], [150, 0.45]];
      for (let k = 0; k < steps.length; k += 1) {
        const [st, w] = steps[k];
        const x = p.x + dx * st, y = p.y + dy * st;
        if (!ok(x, y)) {
          // 撞牆：會停在最後走得到的那點 ⇒ 剩下的步數都算那點的危險，再加撞牆罰分
          let rest = 0; for (let j = k; j < steps.length; j += 1) rest += steps[j][1];
          cost += (st < 100 ? 2.2 : 0.9) + danger(lx, ly) * rest;
          break;
        }
        cost += danger(x, y) * w; lx = x; ly = y;
      }
      cost -= (dx * ux + dy * uy) * (here > 0.05 ? 0.5 : 1.1);
      if (i === kst.badDir && now < kst.badUntil) cost += 4;
      if (i === kst.lastDir) cost -= 0.06;
      if (!best || cost < best.cost) best = { i, dx, dy, cost };
    }
    if (!best) { kst.lastDir = -1; return { x: ux, y: uy, danger: here }; }
    // 原地很安全、又沒有要去的地方 ⇒ 不動
    if (gl < 1e-6 && here < 0.02) { kst.lastDir = -1; return { x: 0, y: 0, danger: here }; }
    kst.lastDir = best.i;
    return { x: best.dx, y: best.dy, danger: here };
  }
  function smartMoveVector(r, opts) {
    const p = r.player;
    if (!p) return { x: 0, y: 0, mode: "none" };
    const rad = Math.max(80, Number(opts && opts.radius) || 320);
    const loot = nearestPickup(r, p);
    const foes = liveFoes(r, p, 1400);
    let gx = 0, gy = 0, mode = "idle";
    // 遠程怪（弓箭手、法師…）不躲，走過去打；近戰怪保持距離讓自動攻擊打
    let hunt = null, hd = Infinity;
    for (const e of foes) { if (!isRangedFoe(e)) continue; const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < hd) { hd = d; hunt = e; } }
    let near = null, nd = Infinity;
    for (const e of foes) { const d = Math.hypot(e.x - p.x, e.y - p.y); if (d < nd) { nd = d; near = e; } }
    if (loot.item && loot.d2 < 900 * 900) { const t = toward(p.x, p.y, loot.item.x, loot.item.y); gx = t.x; gy = t.y; mode = "loot"; }
    else if (hunt && hd > 70 && hd < 1000) { const t = toward(p.x, p.y, hunt.x, hunt.y); gx = t.x; gy = t.y; mode = "hunt"; }
    else if (near) {
      const want = Math.max(120, rad * 0.55);
      if (nd > want) { const t = toward(p.x, p.y, near.x, near.y); gx = t.x; gy = t.y; mode = "chase"; }
    }
    if (gx === 0 && gy === 0 && !near) {
      const b = boundsOf(r), now = Date.now();
      const reach = b ? Math.hypot(p.x - wanderX, p.y - wanderY) : 1e9;
      if (!b || !wanderAt || now - wanderAt > 4500 || reach < 70) {
        const box = b || { x0: p.x - 400, x1: p.x + 400, y0: p.y - 400, y1: p.y + 400 };
        const pad = 160;
        wanderX = box.x0 + pad + Math.random() * Math.max(60, box.x1 - box.x0 - pad * 2);
        wanderY = box.y0 + pad + Math.random() * Math.max(60, box.y1 - box.y0 - pad * 2);
        wanderAt = now;
      }
      const t = toward(p.x, p.y, wanderX, wanderY); gx = t.x; gy = t.y; mode = "wander";
    }
    const st = steerInsideBounds(r, p, gx, gy);
    const v = safeSteer(r, st.x, st.y, rad);
    if (v.danger > 0.05) mode = "dodge";
    return { x: v.x, y: v.y, mode };
  }

  function moveVector(r, opts) {
    if (MOD.mods.kiteSmart) { try { return smartMoveVector(r, opts); } catch (_) {} }
    const p = r.player;
    if (!p) return { x: 0, y: 0, mode: "none" };
    const rad = Math.max(80, Number(opts && opts.radius) || 320);
    const near = nearestEnemy(r, p);
    const loot = nearestPickup(r, p);
    let vx = 0;
    let vy = 0;
    let mode = "idle";
    if (near.enemy && near.d2 < rad * rad) {
      // 躲：半徑內每隻敵人都是斥力，Boss 加權，避免只往正後方退被堵
      for (const e of (Array.isArray(r.enemies) ? r.enemies : [])) {
        if (!e || e.dead || hiddenNow(r, e)) continue;
        const dx = p.x - e.x;
        const dy = p.y - e.y;
        const d2 = dx * dx + dy * dy;
        if (d2 > rad * rad) continue;
        const d = Math.sqrt(d2) || 1;
        const w = (1 - d / rad) * (e.def && e.def.boss ? 2 : 1);
        vx += dx / d * w;
        vy += dy / d * w;
      }
      if (Math.hypot(vx, vy) < 1e-6) {
        const away = toward(near.enemy.x, near.enemy.y, p.x, p.y);
        vx = away.x;
        vy = away.y;
      }
      mode = "flee";
    } else if (loot.item && loot.d2 < 1400 * 1400) {
      const t = toward(p.x, p.y, loot.item.x, loot.item.y);
      vx = t.x;
      vy = t.y;
      mode = "loot";
    } else if (near.enemy) {
      const want = Math.max(120, rad * 0.55);
      const d = Math.sqrt(near.d2) || 1;
      if (d > want) {
        const t = toward(p.x, p.y, near.enemy.x, near.enemy.y);
        vx = t.x;
        vy = t.y;
        mode = "chase";
      }
    }
    if (vx === 0 && vy === 0) {
      // 逛：沒有理由站著，定期挑場內一個點走過去
      const b = boundsOf(r);
      const now = Date.now();
      const reach = b ? Math.hypot(p.x - wanderX, p.y - wanderY) : 1e9;
      if (!b || !wanderAt || now - wanderAt > 4500 || reach < 70) {
        const box = b || { x0: p.x - 400, x1: p.x + 400, y0: p.y - 400, y1: p.y + 400 };
        const pad = 160;
        wanderX = box.x0 + pad + Math.random() * Math.max(60, box.x1 - box.x0 - pad * 2);
        wanderY = box.y0 + pad + Math.random() * Math.max(60, box.y1 - box.y0 - pad * 2);
        wanderAt = now;
      }
      const t = toward(p.x, p.y, wanderX, wanderY);
      vx = t.x;
      vy = t.y;
      mode = "wander";
    }
    const st = steerInsideBounds(r, p, vx, vy);
    return { x: st.x, y: st.y, mode: mode };
  }

  // 舊介面保留（測試與外部呼叫用）
  function kiteVector(r, radius) {
    const v = moveVector(r, { radius: radius });
    return { x: v.x, y: v.y };
  }

  // ---- 選卡 DOM 還掛著時的兜底：點遊戲自己的卡片（走 ml() 的解鎖／結算／清理）----
  // 解鎖門檻是 f = 380 + 張數*120（main:14517 g()），不是逐張動畫時間；之前多等 150+i*120
  // 再加上每張重新計時，遇到 again／chest 重掛牌就會「看到卡但不點」→ 卡住不選。
  let genCard = null;
  let genAt = 0;
  let domClickAt = 0;
  let forcedAt = 0;
  // 站方每次開牌都會在 #pk-cards 裡多插一張「誘餌分身」：U6()（main:15257-15265）把一張 .pk-slot deep-clone 之後
  // 上 aria-hidden="true"、clip-path:inset(50%)、pointer-events:none（main:15261）再 insertBefore 到隨機位置（15265），
  // 並用 capture 階段的 click 監聽器指向 CD()→y6(dh())，踩到就 Ea("decoy")（main:14737）進 ro_gfx_cal。
  // pointer-events:none 只擋滑鼠，不擋我們寫的 el.click()；而且分身與真牌同 data-i、位置隨機 ⇒ 照 data-i 找也可能先撿到分身。
  // 所以只「避開」：不移除、不改寫、不禁用站方那顆陷阱節點。
  const TRAP_MARK = /inset\(50%\)/;
  function trapCard(node) {
    if (!node) return false;
    try {
      for (let p = node, i = 0; p && i < 4; p = p.parentElement, i += 1) {
        if (p.getAttribute && p.getAttribute("aria-hidden") === "true") return true;
        const st = p.style;
        if (st && (TRAP_MARK.test(st.clipPath || "") || st.pointerEvents === "none")) return true;
      }
    } catch (_) {}
    return false;
  }
  function realCards(root) {
    let all = [];
    try { all = Array.prototype.slice.call(root ? root.querySelectorAll("#pk-cards .pk-card") : []); } catch (_) { all = []; }
    return all.filter((c) => !trapCard(c));
  }
  function realOne(root, sel) {
    let all = [];
    try { all = Array.prototype.slice.call(root ? root.querySelectorAll(sel) : []); } catch (_) { all = []; }
    return all.find((c) => !trapCard(c)) || null;
  }
  function firstReal(root) { return realCards(root)[0] || null; }
  function realCardAt(root, i) {
    let hit = null;
    try { hit = root.querySelector(`#pk-cards .pk-card[data-i="${i}"]`); } catch (_) { hit = null; }
    if (hit && !trapCard(hit)) return hit;
    const list = realCards(root);
    return list[Math.min(i, list.length - 1)] || null;
  }

  function openPicker() {
    const pk = typeof document !== "undefined" ? document.getElementById("picker") : null;
    if (!pk || pk.classList.contains("hidden")) return null;
    return pk;
  }

  function cleanupPickerDom(pk) {
    try {
      pk.classList.add("hidden");
      pk.classList.remove("closing");
      const cards = document.getElementById("pk-cards");
      if (cards) cards.innerHTML = "";
    } catch (_) {}
  }

  let hideApplied = null;
  // v1.5.3：藏著的選卡窗超過這麼久還沒人選 ⇒ 先讓它現身（腳本不處理的牌、或腳本停手時不能藏著卡死遊戲）
  const PICKER_SHOW_AFTER_MS = 1500;
  let pickerSeenAt = 0, pickerReveal = false, pickerFirst = null, pickerOpenAt = 0;
  const PICKER_HARD_SHOW_MS = 4000;   // v1.6.11：同一次開窗（不管牌換了幾次）藏著超過 4 秒一律現身，不讓遊戲在看不見的畫面停著
  // v1.6.8：重抽／放逐／專注會讓站方重畫整手牌，舊版把「同一張窗開了 1.5 秒」當成卡住而現身 ⇒ 牌一直閃出來。
  // 現在牌換了就重新計時；腳本剛按過升級卡技能（1.5 秒內）也不現身。真的沒人處理才露出來。
  function pickerWatch() {
    const pk = openPicker();
    if (!pk) { pickerSeenAt = 0; pickerReveal = false; pickerFirst = null; pickerOpenAt = 0; try { perkSession = 0; } catch (_) {} return; }
    const now = Date.now();
    if (!pickerOpenAt) pickerOpenAt = now;
    if (now - pickerOpenAt > PICKER_HARD_SHOW_MS) { pickerReveal = true; return; }
    let first = null;
    try { first = firstReal(pk); } catch (_) {}
    if (first !== pickerFirst) { pickerFirst = first; pickerSeenAt = now; pickerReveal = false; }
    if (!pickerSeenAt) pickerSeenAt = now;
    let busy = false;
    try { busy = typeof perkAt === "number" && now - perkAt < 1500; } catch (_) {}
    if (busy) { pickerSeenAt = now; return; }
    if (now - pickerSeenAt > PICKER_SHOW_AFTER_MS) pickerReveal = true;
  }
  function applyHidePicker() {
    try { pickerWatch(); } catch (_) {}
    try {
      const on = !!MOD.mods.hidePicker && licOk() && !pickerReveal;
      if (hideApplied !== on || document.documentElement.classList.contains("svm-hidepicker") !== on) {
        hideApplied = on;
        document.documentElement.classList.toggle("svm-hidepicker", on);
      }
    } catch (_) {}
  }

  // v1.6.2〔升級卡技能〕站方的重抽全部／重抽卡片／放逐強化／專注／放逐（Run.perksLeft，h4() 把它們掛成牌下與牌列的 .pk-act 鈕）。
  // 一律按站方自己那顆鈕（onclick 不看事件），站方會自己扣次數、改 hand、重畫牌；我們不直接改 hand。
  // 牌下鈕的順序照 h4.cardActions：reroll_card → banish_up → focus → banish，各自要 perksMax>0 才有。
  const PERK_KEYS = ["perkReroll", "perkRerollCard", "perkBanishUp", "perkFocus", "perkBanish"];
  function perkLeft(r, k) { try { return Number(r.perksLeft && r.perksLeft[k]) || 0; } catch (_) { return 0; } }
  function perkHas(r, k) { try { return (Number(r.perksMax && r.perksMax[k]) || 0) > 0; } catch (_) { return false; } }
  function perksWanted(r) {
    const m = MOD.mods;
    if (!r || !r.perksLeft) return false;
    return (m.perkReroll && perkLeft(r, "reroll") > 0) || (m.perkRerollCard && perkLeft(r, "reroll_card") > 0)
      || (m.perkBanishUp && perkLeft(r, "banish_up") > 0) || (m.perkFocus && perkLeft(r, "focus") > 0)
      || (m.perkBanish && perkLeft(r, "banish") > 0 && String(m.banishIds || "").trim() !== "");
  }
  function cardActs(r, c) {
    if (!c || c.id === "potion") return [];
    const a = [];
    try { if (perkHas(r, "reroll_card") && r.canRerollCard(c)) a.push("reroll_card"); } catch (_) {}
    try { if (perkHas(r, "banish_up") && r.canBanishUpgrade(c)) a.push("banish_up"); } catch (_) {}
    if (perkHas(r, "focus")) a.push("focus");
    if (perkHas(r, "banish")) a.push("banish");
    return a;
  }
  function perkBtn(pk, sel) {
    let all = [];
    try { all = Array.prototype.slice.call(pk.querySelectorAll(sel)); } catch (_) {}
    return all.find((b) => typeof b.onclick === "function" && !b.disabled && !trapCard(b)) || null;
  }
  function pressCardAct(r, pk, i, c, kind) {
    const u = cardActs(r, c).indexOf(kind);
    if (u < 0) return false;
    const b = perkBtn(pk, '.pk-act[data-act="' + i + ":" + u + '"]');
    return b ? callBtnHandler(b) : false;
  }
  const banishList = () => String(MOD.mods.banishIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
  let perkAt = 0, perkNote = "", perkCount = 0, perkSession = 0;
  // v1.6.11：實測（fun 影片）一次升級連按十幾次重抽，遊戲停在看不見的選卡窗 6 秒。改成：每次開窗最多 2 個動作、
  // 動作間隔 250ms；「重抽卡片／放逐強化」只對你排了偏好的技能用（沒排偏好就不動，免得把每張普通強化都重抽一遍）。
  const PERK_GAP_MS = 150, PERK_PER_PICK = 2;
  const perkTried = new Set();   // 同一手牌＋同一動作只試一次：站方沒反應（例如已專注）就不會一直按
  // 一次只做一件事，回 true＝這一輪做了（等站方重畫再看）。
  function perkStep(r, pk, hand) {
    const m = MOD.mods;
    if (!Array.isArray(hand) || !hand.length || !r.perksLeft) return false;
    const now = Date.now();
    if (perkSession >= PERK_PER_PICK) return false;
    if (now - perkAt < PERK_GAP_MS) return true;
    const prefs = prefList(), bans = banishList();
    const minR = Math.max(0, Math.min(4, parseInt(m.perkMinRarity, 10) || 0));
    const hk = hand.map((c) => (c && c.id) + ":" + ((c && c.rarity) || 0)).join(",");
    if (perkTried.size > 300) perkTried.clear();
    const tried = (act, i) => perkTried.has(hk + "|" + act + "|" + i);
    const did = (txt, act, i) => { perkTried.add(hk + "|" + act + "|" + i); perkAt = now; perkCount += 1; perkSession += 1; perkNote = txt; return true; };
    // ① 放逐：清單裡的技能出現就放逐
    if (m.perkBanish && perkLeft(r, "banish") > 0 && bans.length) {
      for (let i = 0; i < hand.length; i += 1) if (bans.includes(String(hand[i].id)) && !tried("ba", i) && pressCardAct(r, pk, i, hand[i], "banish")) return did("放逐 " + skillName(r, hand[i].id), "ba", i);
    }
    // ② 專注：偏好排名最前、還沒專注的那張
    if (m.perkFocus && perkLeft(r, "focus") > 0 && prefs.length) {
      let best = -1, rank = 1e9;
      hand.forEach((c, i) => { const p = prefs.indexOf(String(c.id)); if (p >= 0 && p < rank && !(r.focused && r.focused.has && r.focused.has(c.id))) { best = i; rank = p; } });
      if (best >= 0 && !tried("fo", best) && pressCardAct(r, pk, best, hand[best], "focus")) return did("專注 " + skillName(r, hand[best].id), "fo", best);
    }
    // ③ 重抽卡片／④ 放逐強化：偏好技能（沒設偏好＝已學技能）的強化卡品質低於門檻
    const keep = (c) => prefs.length > 0 && prefs.includes(String(c.id));
    for (let i = 0; i < hand.length; i += 1) {
      const c = hand[i];
      if (!c || c.isNew || c.id === "potion" || !keep(c) || (Number(c.rarity) || 0) >= minR) continue;
      if (m.perkRerollCard && perkLeft(r, "reroll_card") > 0 && !tried("rc", i) && pressCardAct(r, pk, i, c, "reroll_card")) return did("重抽卡片 " + skillName(r, c.id), "rc", i);
      if (m.perkBanishUp && perkLeft(r, "banish_up") > 0 && !c.noBanUp && !tried("bu", i) && pressCardAct(r, pk, i, c, "banish_up")) return did("放逐強化 " + skillName(r, c.id), "bu", i);
    }
    // ⑤ 重抽全部：整手都不是偏好技能（或全是放逐清單）才重抽
    if (m.perkReroll && perkLeft(r, "reroll") > 0 && perkHas(r, "reroll")) {
      const good = hand.some((c) => c && c.id !== "potion" && !bans.includes(String(c.id)) && (prefs.length ? prefs.includes(String(c.id)) : true));
      if (!good && !tried("rd", 0)) { const b = perkBtn(pk, '#pk-bar .pk-act[data-act="bar:0"]'); if (b && callBtnHandler(b)) return did("重抽全部", "rd", 0); }
    }
    return false;
  }

  // ==== v1.6.36〔寶箱卡片：專注／放逐／單抽／全部重抽〕三站同一套（站方 p4()：牌列 bar:0＝重抽全部（有 reroll 才有），
  // 每張牌的動作依序＝[重抽(reroll_card，canRerollChestCard 才有)] [專注(focus)] [放逐(banish)]，次數跟升級卡共用同一池 perksLeft）====
  function chestActs(r, c) {
    if (!c) return [];
    const a = [];
    try { if (perkHas(r, "reroll_card") && typeof r.canRerollChestCard === "function" && r.canRerollChestCard(c)) a.push("reroll_card"); } catch (_) {}
    if (perkHas(r, "focus")) a.push("focus");
    if (perkHas(r, "banish")) a.push("banish");
    return a;
  }
  function pressChestAct(r, pk, i, c, kind) {
    const u = chestActs(r, c).indexOf(kind);
    if (u < 0) return false;
    const b = perkBtn(pk, '.pk-act[data-act="' + i + ":" + u + '"]');
    return b ? callBtnHandler(b) : false;
  }
  const chestBanList = () => String(MOD.mods.chestBanIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
  const chestPrefArr = () => String(MOD.mods.chestPrefIds || "").split(/\s*[,，、;；\n]+\s*/).map((x) => x.trim()).filter(Boolean);
  function chestPerksWanted(r) {
    const m = MOD.mods;
    if (!r || !r.perksLeft) return false;
    return (m.cpReroll && perkLeft(r, "reroll") > 0) || (m.cpRerollCard && perkLeft(r, "reroll_card") > 0)
      || (m.cpFocus && perkLeft(r, "focus") > 0 && chestPrefArr().length > 0)
      || (m.cpBanish && perkLeft(r, "banish") > 0 && chestBanList().length > 0);
  }
  function chestPerkStep(r, pk, hand) {
    const m = MOD.mods;
    if (!Array.isArray(hand) || !hand.length || !r.perksLeft) return false;
    const now = Date.now();
    if (perkSession >= PERK_PER_PICK) return false;
    if (now - perkAt < PERK_GAP_MS) return true;
    const prefs = chestPrefArr(), bans = chestBanList();
    const minQ = Math.max(0, Math.min(4, parseInt(m.cpMinQ, 10) || 0));
    const hk = "C" + hand.map((c) => (c && c.item) + ":" + ((c && c.quality) || 0) + ":" + ((c && c.refine) || 0)).join(",");
    if (perkTried.size > 300) perkTried.clear();
    const tried = (act, i) => perkTried.has(hk + "|" + act + "|" + i);
    const nm = (c) => { try { return chestItemName(r, c); } catch (_) { return String(c && c.item); } };
    const did = (txt, act, i) => { perkTried.add(hk + "|" + act + "|" + i); perkAt = now; perkCount += 1; perkSession += 1; perkNote = txt; return true; };
    // ① 放逐：放逐清單裡的道具出現就放逐
    if (m.cpBanish && perkLeft(r, "banish") > 0 && bans.length) {
      for (let i = 0; i < hand.length; i += 1) if (hand[i] && chestListIndex(bans, hand[i]) >= 0 && !tried("cba", i) && pressChestAct(r, pk, i, hand[i], "banish")) return did("寶箱放逐 " + nm(hand[i]), "cba", i);
    }
    // ② 專注：寶箱偏好排最前、還沒專注的那件
    if (m.cpFocus && perkLeft(r, "focus") > 0 && prefs.length) {
      let best = -1, rank = 1e9;
      hand.forEach((c, i) => { const p = c ? chestListIndex(prefs, c) : -1; if (p >= 0 && p < rank && !(r.focusedItems && r.focusedItems.has && r.focusedItems.has(c.item))) { best = i; rank = p; } });
      if (best >= 0 && !tried("cfo", best) && pressChestAct(r, pk, best, hand[best], "focus")) return did("寶箱專注 " + nm(hand[best]), "cfo", best);
    }
    const good = (c) => !!c && chestListIndex(bans, c) < 0 && (chestListIndex(prefs, c) >= 0 || (Number(c.refine) || 0) > 0 || (Number(c.quality) || 0) >= minQ);
    // ③ 單抽：不是偏好、不是升級自己身上那件、品質低於門檻的那張，換一張
    if (m.cpRerollCard && perkLeft(r, "reroll_card") > 0) {
      for (let i = 0; i < hand.length; i += 1) {
        const c = hand[i];
        if (!c || good(c)) continue;
        if (!tried("crc", i) && pressChestAct(r, pk, i, c, "reroll_card")) return did("寶箱單抽 " + nm(c), "crc", i);
      }
    }
    // ④ 全部重抽：整手都沒有好牌才重抽
    if (m.cpReroll && perkLeft(r, "reroll") > 0 && perkHas(r, "reroll") && !hand.some(good) && !tried("crd", 0)) {
      const b = perkBtn(pk, '#pk-bar .pk-act[data-act="bar:0"]');
      if (b && callBtnHandler(b)) return did("寶箱全部重抽", "crd", 0);
    }
    return false;
  }

  function applyRunFlags(r) {
    if (!r || !licOk()) return;
    const m = MOD.mods;
    // 要用升級卡技能時得讓牌真的攤出來：站方的 autoPick 捷徑會在 microtask 裡直接選掉，牌面根本不出現。
    const sitePick = !!m.autoPick && !perksWanted(r);
    try { if (!!r.autoPick !== sitePick) r.autoPick = sitePick; } catch (_) {}
    const siteChest = !!m.autoChest && !chestPerksWanted(r);
    try { if (!!r.autoChest !== siteChest) r.autoChest = siteChest; } catch (_) {}
  }

  function pickerKind(r) {
    const hand = r.hand;
    if (hand && "level" in hand) return "level";
    if (hand && "chest" in hand) return "chest";
    if (r.skillDeityPending) return "deity";
    return "other";
  }

  // v1.4.16：卡畫面的來源就是下面那段「等動畫」的等待。站方自己那條捷徑是 queueMicrotask 立刻結算
  //（main:46381 升級／main:46426 寶箱，守門 state==="levelup"），那一刻對不上就既不建窗也不選牌，
  // 只能靠我這條兜底——所以兜底不該比站方慢一個動畫，牌一出現就用同一個站方入口收尾。
  const PICK_FAST_MS = 140;

  // ==== v1.6.0〔劇情獎勵＋職業武器〕====
  // 站方劇情結算的獎勵窗是 ml({title:「獎勵！」, hint:"", cards})（vA），沒有 sockets 列（#lu-sockets 帶 hidden）；
  // 道具轉盤則有 extra:"sockets"。轉職窗（2nd job）也沒 sockets，但它的牌面第一行是職業說明、不是 ATK／MATK／DEF。
  // 多張＝站方 lC() 依「基本職業」列出的職業武器（選了就綁定這隻角色的劇情武器），單張＝劇情通關獎勵。
  const JOBW_KEY = "ro-svm-jobweap.v1";
  let jobWeap = {};       // { jobId: { name, types:[類型字], fixed:"類型字"|"" } }
  let iconType = {};      // 道具圖示 src → 類型字（從獎勵牌學來，給戰後穿裝的武器欄用）
  let lastJob = null;     // 最近一局的 { id, name }（大廳的 Lobby 實例常抓不到，穿裝時用這個）
  try { const o = JSON.parse(localStorage.getItem(JOBW_KEY) || "null"); if (o && typeof o === "object") { jobWeap = o.jobs || {}; iconType = o.icons || {}; if (o.last && o.last.id) lastJob = { id: String(o.last.id), name: String(o.last.name || o.last.id) + "（上一局）" }; } } catch (_) {}
  function saveJobWeap() { try { localStorage.setItem(JOBW_KEY, JSON.stringify({ jobs: jobWeap, icons: iconType, last: lastJob ? { id: lastJob.id, name: String(lastJob.name).replace("（上一局）", "") } : null })); } catch (_) {} }
  function jobOf(r) {
    try {
      const d = (r && r.classDef) || (MOD.lobby && MOD.lobby.classDef);
      if (d && d.id != null) {
        const nm = typeof d.name === "string" && d.name ? d.name : String(d.id);
        return { id: String(d.id), name: nm };
      }
    } catch (_) {}
    return lastJob;
  }
  function cardInfo(c) {
    const lis = Array.prototype.map.call(c.querySelectorAll(".pk-lines li"), (x) => String(x.textContent || "").trim());
    const sub = String((c.querySelector(".pk-sub") || {}).textContent || "").trim();
    const name = String((c.querySelector(".pk-name") || {}).textContent || "").trim();
    const img = c.querySelector(".pk-art img");
    const icon = img ? String(img.getAttribute("src") || "") : "";
    const stats = lis.filter((t) => /\d/.test(t));          // 「未鑑定：完成後才會顯示屬性」沒有數字，不算一條數值
    const base = lis[0] || "";
    let baseSum = 0;
    for (const mm of base.matchAll(/(\d+(?:\.\d+)?)/g)) baseSum += Number(mm[1]) || 0;
    return { lis, sub, name, icon, stats: stats.length, baseSum, gear: /\b(ATK|MATK|DEF)\b/.test(base) };
  }
  function isRewardPicker(r, cards) {
    const sock = document.getElementById("lu-sockets");
    if (sock && !sock.classList.contains("hidden")) return false;
    if (!cards.length) return false;
    // v1.6.8：飾品／頭飾這類沒有 ATK／MATK／DEF 底值的獎勵（例：普隆德拉卷軸），第一行是詞綴，舊判準認不出來 ⇒ 卡住。
    // 改成「每張牌的圖示都是道具圖（items/<id>.png）」或「第一行是 ATK／MATK／DEF」其一成立就算；轉職窗的牌是職業圖，不會中。
    return cards.every((c) => { const img = c.querySelector(".pk-art img"); return !!itemIdOfImg(img) || cardInfo(c).gear; });
  }
  // ==== v1.6.3〔職業武器〕站方道具表＋武器種類 ====
  // 道具表（slot／wtype／jobs）在站方主程式靜態 import 的那個共用模組裡（fun：./common.js，phil：./soul_linker-*.js），
  // 用 import() 取同一個網址只會拿到已載入的同一份模組（不會再執行一次），只讀不寫。
  // 道具圖示網址＝「items/<道具id>.png」（站方 KY：manifest.items[id].icon），從 <img src> 就能反查道具 id。
  const WT_ZH = { "검": "單手劍", "양손검": "雙手劍", "단검": "短劍", "창": "單手矛", "양손창": "雙手矛", "도끼": "單手斧", "양손도끼": "雙手斧",
    "클럽": "鈍器", "롯드": "法杖", "활": "弓", "너클": "拳套", "악기": "樂器", "채찍": "鞭子", "책": "書", "카타르": "拳刃",
    "권총": "手槍", "라이플": "步槍", "샷건": "霰彈槍", "수리검": "風魔手裏劍", "개틀링": "格林機槍", "그레네이드": "榴彈槍" };
  // 站方 HO（common.js）：這幾種是雙手武器，裝了就不能拿盾（站方顯示「雙手：裝備此武器時無法使用盾牌」）。
  const TWO_HAND = new Set(["양손검", "양손창", "양손도끼", "활", "권총", "라이플", "샷건", "수리검", "카타르", "개틀링", "그레네이드"]);
  const wtName = (k) => (WT_ZH[k] || k) + (TWO_HAND.has(k) ? "（雙手）" : "");
  const gameDb = { items: null, base: {}, busy: null, err: "" };
  function loadGameDb() {
    if (gameDb.items) return Promise.resolve(gameDb);
    if (gameDb.busy) return gameDb.busy;
    gameDb.busy = (async () => {
      try {
        const main = Array.prototype.map.call(document.scripts, (s) => s.src).find((x) => /\/main-[^/]+\.js/.test(x || ""));
        if (!main) throw new Error("找不到站方主程式");
        const txt = await (await fetch(main)).text();
        const specs = [...new Set([...txt.slice(0, 600000).matchAll(/from\s*["'](\.{1,2}\/[^"']+\.js)["']/g)].map((m) => m[1]))];
        let best = null;
        for (const sp of specs) {
          let ns = null;
          try { ns = await import(new URL(sp, main).href); } catch (_) { continue; }
          for (const k of Object.keys(ns)) {
            let v; try { v = ns[k]; } catch (_) { continue; }
            if (!v || typeof v !== "object") continue;
            if (Array.isArray(v)) { for (const j of v) if (j && typeof j === "object" && typeof j.id === "string" && typeof j.base === "string") gameDb.base[j.id] = j.base; continue; }
            const vals = Object.values(v);
            if (vals.length < 100) continue;
            const wt = vals.filter((x) => x && typeof x === "object" && x.slot === "weapon" && x.wtype).length;
            if (wt > 30 && (!best || wt > best.wt)) best = { wt, v };
          }
          if (best && Object.keys(gameDb.base).length) break;
        }
        if (!best) throw new Error("站方道具表沒找到");
        gameDb.items = best.v; gameDb.err = "";
      } catch (e) { gameDb.err = String((e && e.message) || e); }
      gameDb.busy = null;
      wpnSig = "";
      return gameDb;
    })();
    return gameDb.busy;
  }
  function itemIdOfImg(img) { const m = img && /items\/(\d+)\.png/.exec(String(img.getAttribute("src") || "")); return m ? m[1] : ""; }
  function itemDef(id) { try { return gameDb.items && id ? gameDb.items[id] || null : null; } catch (_) { return null; } }
  function wtypeOfImg(img) { const d = itemDef(itemIdOfImg(img)); return d && d.slot === "weapon" ? d.wtype || "" : ""; }
  // 這隻職業能用的武器種類（站方 Ao：道具 jobs 含這個職業或它的一轉）。
  function jobWeaponTypes(jobId) {
    if (!gameDb.items || !jobId) return [];
    const ok = new Set([jobId, gameDb.base[jobId]].filter(Boolean));
    const out = new Set();
    for (const d of Object.values(gameDb.items)) if (d && d.slot === "weapon" && d.wtype && (!d.jobs || d.jobs.some((j) => ok.has(j)))) { if (d.jobs) out.add(d.wtype); }
    return [...out];
  }
  function weapRec(job) {
    if (!job) return null;
    const rec = jobWeap[job.id] || (jobWeap[job.id] = { name: job.name, types: [], fixed: "", mode: "any" });
    if (!rec.mode) rec.mode = rec.fixed ? "fixed" : "any";
    rec.name = job.name || rec.name;
    return rec;
  }

  // 數值條數多的優先，同條數比第一行（ATK／MATK／DEF）的數字；這隻職業有設定固定武器類型時，只在那個類型裡挑。
  function rewardPick(r, cards) {
    const infos = cards.map(cardInfo);
    const job = jobOf(r);
    let fixed = "";
    if (job) {
      const rec = jobWeap[job.id] || (jobWeap[job.id] = { name: job.name, types: [], fixed: "" });
      rec.name = job.name;
      let dirty = false;
      for (const x of infos) {
        if (x.sub && !rec.types.includes(x.sub)) { rec.types.push(x.sub); dirty = true; }
        if (x.icon && x.sub && iconType[x.icon] !== x.sub) { iconType[x.icon] = x.sub; dirty = true; }
      }
      if (dirty) { saveJobWeap(); jobwSig = ""; }
      fixed = rec.fixed || "";
    }
    let pool = infos.map((x, i) => i);
    let why = "數值";
    const rec2 = job ? weapRec(job) : null;
    if (rec2 && rec2.mode !== "fixed") fixed = "";
    if (fixed) {
      const cardsT = cards.map((c) => wtypeOfImg(c.querySelector(".pk-art img")));
      const hit = pool.filter((i) => cardsT[i] ? cardsT[i] === fixed : (infos[i].sub === fixed || infos[i].sub === WT_ZH[fixed]));
      const nm = WT_ZH[fixed] || fixed;
      if (hit.length) { pool = hit; why = "固定" + nm; } else why = "沒有" + nm + "·改比數值";
    }
    let best = pool[0];
    for (const i of pool) {
      const a = infos[i], b = infos[best];
      if (a.stats > b.stats || (a.stats === b.stats && a.baseSum > b.baseSum)) best = i;
    }
    rewardNote = (infos.length > 1 ? "選 " : "收 ") + (infos[best].name || "#" + best) + "（" + why + "）";
    return best;
  }
  let rewardNote = "";

  // v1.6.23〔選卡不卡〕2026-12-20 Fun 影片：開著重抽／放逐／專注（站方 autoPick 捷徑被關）時每次升級畫面停 0.2～0.55 秒。
  // 一半是 60ms 輪詢的等待、一半是上面那 140ms 寬限 ⇒ 改成選卡窗一長出來（MutationObserver）就在同一個 microtask 結算，不等下一輪輪詢。
  // 閘門與輪詢那條相同：序號有效、站方沒蓋章（tickMods 走到這兩道閘之後才會更新 pickAllowedAt），300ms 內有效。
  let pickAllowedAt = 0, pickObs = null, pickObsEl = null, pickKickBusy = false, pickKickQueued = false;
  function pickerKick() {
    if (pickKickQueued) return;
    pickKickQueued = true;
    queueMicrotask(() => {
      pickKickQueued = false;
      if (pickKickBusy || Date.now() - pickAllowedAt > 300) return;
      const r = MOD.run;
      if (!r || typeof r !== "object" || !openPicker()) return;
      pickKickBusy = true;
      try { handlePicker(r); } catch (_) {} finally { pickKickBusy = false; }
    });
  }
  function pickerObsEnsure() {
    const pk = document.getElementById("picker");
    if (!pk || pk === pickObsEl || typeof MutationObserver !== "function") return;
    try { if (pickObs) pickObs.disconnect(); } catch (_) {}
    pickObsEl = pk;
    pickObs = new MutationObserver(pickerKick);
    pickObs.observe(pk, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
  }
  function handlePicker(r) {
    const pk = openPicker();
    if (!pk) { genCard = null; return; }
    const m = MOD.mods;
    const kind = pickerKind(r);
    const cards = realCards(pk);
    const reward = kind === "other" && isRewardPicker(r, cards);
    const want = reward ? m.autoReward : kind === "chest" ? m.autoChest : m.autoPick;
    if (!want) { genCard = null; return; }
    if (!cards.length) return;

    const first = cards[0];
    if (first !== genCard) { genCard = first; genAt = Date.now(); domClickAt = 0; pickClicks = 0; }

    const hand = r.hand;
    const n = cards.length;
    let idx = 0;
    let target = null;
    if (kind === "level") {
      const list = (hand && hand.level) || [];
      if (perksWanted(r) && !realOne(pk, "#pk-cards .pk-slot.asking [data-yes]")) {
        try { if (perkStep(r, pk, list)) { genAt = Date.now(); return; } } catch (_) {}
      }
      idx = list.length ? pickBestLevel(list, m) : 0;
      // 放逐清單的技能，放逐次數用完時也別選它（還有別張可選的話）
      try {
        const bans = banishList();
        if (bans.length && list[idx] && bans.includes(String(list[idx].id))) {
          const alt = list.map((c, i) => i).filter((i) => !bans.includes(String(list[i].id)));
          if (alt.length) idx = alt[0];
        }
      } catch (_) {}
      target = list[idx] || null;
    } else if (kind === "chest") {
      const list = (hand && hand.chest) || [];
      if (chestPerksWanted(r) && !realOne(pk, "#pk-cards .pk-slot.asking [data-yes]")) {
        try { if (chestPerkStep(r, pk, list)) { genAt = Date.now(); return; } } catch (_) {}
      }
      // 放逐清單的道具，放逐次數用完時也別選它（還有別張可選的話）
      idx = list.length ? pickBestChest(r, list) : 0;
      try {
        const cb = chestBanList();
        if (cb.length && list[idx] && chestListIndex(cb, list[idx]) >= 0) {
          const alt = list.map((c, i) => i).filter((i) => chestListIndex(cb, list[i]) < 0);
          if (alt.length) idx = alt[0];
        }
      } catch (_) {}
      target = list[idx] || null;
    } else if (kind === "deity") {
      idx = pickBestDeity(r, n);
    } else if (reward) {
      idx = rewardPick(r, cards);
    }

    const now = Date.now();
    // 換裝確認（.asking 的 [data-yes]）優先，否則永遠停在詢問態
    const yes = realOne(pk, "#pk-cards .pk-slot.asking [data-yes]");
    if (yes) {
      if (now - domClickAt > 120) {
        domClickAt = now;
        // 這顆不能改 onclick()：站方 handler 第一行就是 z instanceof Event || xx("yes")（main:15212），
        // 沒帶事件會被記 fake_event_yes＝t17，而且它還要 z.stopPropagation()。
        try { yes.click(); noteSynth("click", "pk-yes"); notePick(kind, "dom-confirm", target ? (target.item || target.id) : ""); } catch (_) {}
      }
      return;
    }

    // 轉盤／鎖牌（ml({locked:true})）要等動畫結束才會解鎖，多給 2.6s；升級／寶箱只要站方入口在，
    // 就走 fast：140ms 是「讓站方自己那條 microtask 先落地」的寬限，不是動畫時間。
    // v1.4.17：神格窗也有站方入口——它自己的 onPick 就叫 r.chooseSkillDeity(T[N])（main:46413→32171），
    // 而面板牌序與 skillDeitySkills() 同序，所以 idx 直接換 id。這條同時省掉 2.6s 與一次非信任點擊。
    const deityId = kind === "deity" && typeof r.skillDeitySkills === "function"
      ? ((r.skillDeitySkills() || [])[idx] || null) : null;
    // v1.6.12：影片實測（Fun「選牌DOM點」、Rift 每次升級停 1～3 秒）——state 不是剛好 "levelup" 的那幾幀會掉到 DOM 點擊那條慢路
    //（等 380＋張數×120ms 動畫閘，再等站方 820ms 收窗），連升幾級就停好幾秒。只要牌真的在站方 hand 裡、不在一般遊玩或結算狀態，就走站方入口直接結算。
    const pickState = r.state === "levelup" || (r.state !== "playing" && r.state !== "over" && !(r.player && r.player.dead));
    const fast = pickState && (kind === "level" ? !!target && typeof r.choose === "function"
      : kind === "chest" ? !!target && typeof r.chooseChest === "function"
      : kind === "deity" ? !!deityId && typeof r.chooseSkillDeity === "function" : false);
    // 站方自己那兩個時間常數（現抓 bundle）：牌面反腳本閘＝150＋序*120（逐張進場），選窗太早攔查＝380＋張數*120。
    // 下面 non-fast 等的是 380＋張數*120＋80，恆大於兩者 ⇒ 我們發出去的那條 click 永遠不算「按得太早」。
    // （算式不改寫是刻意的：它同時是突變錨點 M2 的落點；要改數值請先改 M2，別留兩處。）
    // v1.5.5：不認得的窗（劇情道具轉盤：ml({locked, all}) 要轉完才 unlock，unlock 時站方才往 #pk-hint 寫提示）⇒ 解鎖前一律不點，計時從解鎖那一刻算。
    if (kind === "other" && !reward) {
      const hint = document.getElementById("pk-hint");
      if (!hint || !String(hint.textContent || "").trim()) { genAt = now; return; }
    }
    // v1.6.23：140ms 是「等站方自己那條 autoPick microtask 先落地」的寬限；我們為了用重抽／放逐／專注把站方捷徑關掉時（r.autoPick=false），
    // 根本沒有那條 microtask 可等 ⇒ 不用等，牌一出來就結算（站方捷徑本來也是當場 choose，等於同一條路）。
    const need = fast ? (r.autoPick ? PICK_FAST_MS : 0) : kind === "level" || kind === "chest" || reward ? 380 + n * 120 + 80 : (kind === "other" ? 400 : 2600);
    if (now - genAt >= need && now - domClickAt > (fast ? 120 : 300)) {
      domClickAt = now;
      if (fast) {
        try {
          kind === "level" ? r.choose(target) : kind === "chest" ? r.chooseChest(target) : r.chooseSkillDeity(deityId);
          // 站方手動那條路在 choose 之前會先 q.pickShield(0.5)（main:46388）拿 0.5 秒擇牌護盾；
          // 站方自己的 autoPick 捷徑（main:46383）不叫它，我走的是同一條捷徑 ⇒ 不多拿保護。
          // choose() 之後站方若已同步開好下一張窗（連升），那批牌就不是原本那批——交給下一輪 handlePicker，
          // 這裡清掉會把新窗一起收合，反而多凍一次。
          const nf = firstReal(pk);
          if (!nf || nf === first) cleanupPickerDom(pk);
          genCard = null;
          notePick(kind, "fast", (target && (target.item || target.id)) || deityId || "", now - genAt);
        } catch (_) {}
        return;
      }
      let el = realCardAt(pk, idx) || cards[Math.min(idx, n - 1)];
      // 超過預算就不發事件，但不要提前 return：下面的 force 腿走站方自己的 choose／chooseChest，
      // 所以「不按」不會把人卡在選卡窗（使用者的要求是不卡畫面）。
      const overBudget = pickClicks >= PICK_CLICK_MAX || synth.click >= SYNTH_RUN_CLICK_MAX;
      try {
        if (el && !overBudget) { el.click(); noteSynth("click", "pk-card"); pickClicks += 1; }
        notePick(reward ? "reward" : kind, overBudget ? "限流" : "dom", target ? (target.item || target.id) : `#${idx}`, now - genAt);
        if (reward) rewardNote += "·已按";
      } catch (_) {}
    }

    // 真的卡死（超過 9 秒還掛著）：直接呼叫遊戲自己的結算函式，再把 DOM 收掉
    if (now - genAt > 4000 && now - forcedAt > 1500) {
      forcedAt = now;
      try {
        if (kind === "level" && target && typeof r.choose === "function") r.choose(target);
        else if (kind === "chest" && target && typeof r.chooseChest === "function") r.chooseChest(target);
        else if (kind === "deity" && typeof r.skillDeitySkills === "function") {
          const ids = r.skillDeitySkills() || [];
          const id = ids[Math.min(idx, ids.length - 1)];
          if (id && typeof r.chooseSkillDeity === "function") r.chooseSkillDeity(id);
        }
        // v1.5.5：只有站方真的收得下來的三種牌才收窗；不認得的窗（轉盤）收掉會讓站方的回呼永遠不跑。
        if (kind === "other") return;
        const nf2 = firstReal(pk);
        if (!nf2 || nf2 === first) cleanupPickerDom(pk);
        genCard = null;
        notePick(kind, "force", target ? (target.item || target.id) : "", now - genAt);
      } catch (_) {}
    }
  }

  // ---- 自動吸物／吸寶箱 ----
  // 站方自己就有全圖吸取（撿到磁鐵呼叫 vacuum()，現行 build main:33878），但磁鐵只吸當下的掉落，
  // 這裡每輪把新掉出來的東西也標成 magnet／vacuum，走同一條 collect() 路徑（main:33918-33920；掉寶另走 main:33618-33619）。
  // 寶箱另有 vacuum 通道（現行 build main:33919-33932／34008-34029）：站方自己就要求 state==="playing"、人活著、zeny>=chestCost()，
  // 拉到人 34px 內（c<1156）才 tryOpenChest；付不出來只 toast 一聲（chestMsgCd 2.5 秒一次）。劇情模式（lootOnly）1.4.19 起照吸付得起的，只有付不出來那批不碰錢包。
  function chestCostOnce(r, box) {
    if (!box.got) {
      box.got = true;
      box.cost = null;
      try { if (typeof r.chestCost === "function") box.cost = r.chestCost(); } catch (_) { box.cost = null; }
    }
    return box.cost;
  }

  // 標記規則只有一份（v1.4.30〔T32〕）：60ms 輪詢與站方生成掉落那一幀都走這裡，錢包／寶箱／神秘球的界線不會分岔。
  function markOne(r, it, lootOnly, m, box, out) {
    if (!it || it.dead) return;
    if (it.kind === "mystery") return;   // 神秘球要靠 fadeMystery 到期，硬吸會繞過它的計時
    if (it.kind === "magnet") return;    // 磁鐵本身留著，撿到會觸發站方自己的全圖吸＋toast
    if (it.kind === "chest") {
      if (it.vacuum) return;
      const cost = chestCostOnce(r, box);
      if (cost === null) return;
      if (Number(r.zeny) < cost) {
        // 劇情模式（靜箱）：付得出才吸，補寫 r.zeny 那條路不走——動到錢包的事只留給玩家自己勾的「自動開箱」。
        // 不自動開箱時也不印錢（poor 只計數，讓監控頁說得出「為什麼沒吸」）。
        if (lootOnly || !m.autoChest) { out.poor += 1; return; }
        try { r.zeny = cost; out.zeny += cost; } catch (_) { return; }
      }
      try { it.vacuum = true; out.chest += 1; } catch (_) {}
      return;
    }
    if (it.magnet) return;
    try { it.magnet = true; it.vacuum = true; out.loot += 1; } catch (_) {}
  }

  function vacuumRun(r, lootOnly) {
    const out = { loot: 0, chest: 0, zeny: 0, poor: 0 };
    const p = r.player;
    if (!p || p.dead || !Array.isArray(r.pickups)) return out;
    const m = MOD.mods;
    const box = { got: false, cost: null };
    for (const it of r.pickups) markOne(r, it, lootOnly, m, box, out);
    return out;
  }
  // ---- 自動推關（無盡塔）----
  // 塔卡其實走同一個 #picker（Rm→Gw 會寫 run.hand={level:…}，main:15267／15312），
  // 所以 autoPick 的 DOM 兜底已經能接卡。這裡只補兩件事：準備倒數直接歸零，
  // 以及「塔在 pick 但選卡 DOM 根本沒掛」（開場動畫／reveal 卡住）時改叫 tower.choose()。
  let pickWaitAt = 0;
  function tickStage(r) {
    const out = { chose: 0, rushed: 0 };
    const t = r.endless;
    if (!t) return out;
    if (t.state === "pick") {
      if (openPicker() || !t.offer) { pickWaitAt = 0; return out; }
      if (!pickWaitAt) pickWaitAt = Date.now();
      if (Date.now() - pickWaitAt > 1500 && typeof t.choose === "function") {
        const cards = t.offer.kind === "deity" ? (t.offer.skills || []) : (t.offer.cards || []);
        let idx = 0;
        if (t.offer.kind === "deity") idx = pickBestDeity(r, cards.length);
        else if (Array.isArray(cards) && cards.length) idx = pickBestLevel(cards, MOD.mods);
        let ok = false;
        try { ok = t.choose(Math.min(idx, Math.max(0, cards.length - 1))) === true; } catch (_) { ok = false; }
        if (ok) { out.chose++; notePick("塔" + t.offer.kind, "instant", String(cards[idx] && (cards[idx].id || cards[idx]))); }
        pickWaitAt = 0;
      }
      return out;
    }
    pickWaitAt = 0;
    if ((t.state === "intro" || t.state === "rest") && typeof t.left === "number" && t.left > 0.2) {
      try { t.left = 0.15; out.rushed++; } catch (_) {}
    }
    return out;
  }

  // ---- DOM 工具：站方用 panel.click()（= control.onclick = …）綁按鈕，
  // 直接呼叫 onclick 不會產生事件，就進不了 isTrusted 的腳本點擊稽核（main:17661 xD），
  // 也不會被那個全域計數器 main:17706 $D 記進 uc。
  function shown(id) {
    const n = typeof document !== "undefined" ? document.getElementById(id) : null;
    return !!n && !n.classList.contains("hidden");
  }

  function pressLabel(n) {
    if (n.id) return n.id;
    const cls = typeof n.className === "string" ? n.className.trim().split(/\s+/)[0] : "";
    const txt = String(n.textContent || "").trim().slice(0, 6);
    return cls || txt || "anon";
  }

  function press(node) {
    const n = typeof node === "string" ? document.getElementById(node) : node;
    if (!n || n.disabled || n.classList && n.classList.contains("hidden")) return false;
    if (typeof n.onclick === "function") {
      try { n.onclick(); noteSynth("onclick", pressLabel(n)); return true; } catch (_) { return false; }
    }
    try { n.click(); noteSynth("click", pressLabel(n)); return true; } catch (_) { return false; }
  }

  // ---- 結算／下一層自動按 ----
  function tickStageOverlays() {
    const out = { pressed: "" };
    if (shown("gameover")) {
      if (press(document.getElementById("go-floor-next"))) out.pressed = "go-floor-next";
    }
    return out;
  }

  // ---- 自動刷關（節慶主持人／遠征隊長）：大廳→面板→確認→開打→結算→返回角色→回大廳，循環 ----
  const FARM_SETTLE_MS = 2500;   // 結算畫面停留，讓玩家看到掉寶
  const FARM_WAIT_MS = 4000;     // 回大廳後到下一輪的空檔
  let farmPhase = "idle";
  let farmAt = 0;
  let farmRuns = 0;
  let farmNote = "";
  let farmDialogs = 0;
  let farmTarget = "";      // 這一輪刷的是 "festival"／"santa" 還是 "expedition"（SEASON 裡的 k）
  let farmTurn = 0;         // 兩個開關都勾時輪流刷
  let farmStage = -1;       // 遠征：上次真的進場成功的關卡序號
  let farmMode = "";          // 遠征這一輪按下的是「劇情」還是「出征」（站方那兩顆鈕）
  let resumeHandled = 0;    // 「未完成的一局」被政策按掉的次數（含捨棄後的收據窗）
  let resumeReceiptAt = 0;  // 按過捨棄之後，站方會再彈一張單鈕收據窗，這個時間窗內才允許順手關掉
  const RESUME_RECEIPT_MS = 20000;
  // v1.4.18〔T17〕：停止態原本是永久停擺（實測解禁後再跑 180 秒仍報 closed、開始鈕 0 次）。
  // 現在是退避重試：三窗都動不了才真的停。第一窗一定要大於 18 秒——既有斷言在進入停止態後 18 秒內要求零按壓。
  const FARM_BACKOFF_MS = [30000, 60000, 120000];
  let farmRetry = 0;
  let farmRetryAt = 0;
  let haltReason = "";

  function farmState() {
    return { phase: farmPhase, runs: farmRuns, note: farmNote, target: farmTarget, stage: farmStage, mode: farmMode, resume: resumeHandled, retry: farmRetry, wait: Math.max(0, farmRetryAt - Date.now()), why: haltReason };
  }

  function resetFarm() {
    farmPhase = "idle";
    farmAt = 0;
    farmNote = "";
    farmDialogs = 0;
    farmTarget = "";
    farmMode = "";
    resumeReceiptAt = 0;
    farmRetry = 0;
    farmRetryAt = 0;
    haltReason = "";
  }

  // ---- v1.4.18〔T17〕停止態的三個動作：蓋戳記、放行、短碼 ----
  function halted() { return farmPhase === "blocked" || farmPhase === "closed"; }

  // 進入停止態的每一個點都要蓋戳記：不蓋的話退避會從「第一次觀察到停止態」算起，實測會誤放行。
  function stampHalt(now, reason) {
    haltReason = reason || haltReason || farmNote;
    farmRetryAt = (now || Date.now()) + FARM_BACKOFF_MS[Math.min(farmRetry, FARM_BACKOFF_MS.length - 1)];
  }

  // 回傳 true＝這一輪仍不碰畫面；退避窗過了就收回 idle 並回傳 false，讓同一輪直接重新排程。
  function releaseHalt(now) {
    if (!halted()) return false;
    if (farmRetry >= FARM_BACKOFF_MS.length) return true;      // 三窗用盡 ⇒ 真的停下，交回使用者
    if (!farmRetryAt) stampHalt(now, farmNote);
    if (now < farmRetryAt) return true;
    farmRetry += 1;
    farmDialogs = 0;
    farmAt = 0;
    farmPhase = "idle";
    farmRetryAt = now + FARM_BACKOFF_MS[Math.min(farmRetry, FARM_BACKOFF_MS.length - 1)];
    farmNote = `停止態退避後重試（第 ${farmRetry}/${FARM_BACKOFF_MS.length} 次，原因：${haltReason || "未記"}）`;
    return false;
  }

  // 狀態列只有那一行的空間（面板鎖 140%、四行就頂到折線），所以目標／狀態／退避各給一個短碼，完整句子在一鍵頁。
  const FARM_TAG = { idle: "待機", waiting: "重試", talk: "對話", confirm: "確認", run: "場中", settle: "結算", lobby: "回廳", between: "待進場", blocked: "停按", closed: "未開" };

  // v1.4.19〔T23〕站方的節慶從一條變兩條：燈會（NPC festival／stage louyang）與聖誕（NPC santa／stage lutie，薑餅城）。
  // 哪一條開著是站方內容下發的（applyNpcContent：npc.shown = open || roGmAccount，main:38751-38763；
  // 面板那顆開始鈕的灰不灰在開啟時才算：roFestivalSeason() main:44671／canPlay=roStageAllowed("lutie") main:19695-19709）
  // ⇒ v1.4.20 依使用者指示改回「各自開關」：sw 欄就是那一條的開關鍵，沒勾就不排、也不代按開始；
  //     seasonalOpen() 只留作資訊（站方現在掛出哪幾條），不再拿來決定要刷哪一條——1.4.19 的「有哪個刷哪個」已退場。
  const SEASON = [
    { k: "festival", sw: "farmFestival", npcs: ["festival"], panels: [["festival", "festival-play", "festival-close"]], tag: "節", name: "節慶", who: "節慶主持人" },
    // v1.4.44：survivors-ro.fun 的聖誕是 NPC santa＋#christmas 面板；philforge 南門是 NPC xmas、借用 #festival 那張面板（standalone-xmas.js XMAS_NPC.id＝"xmas"）。
    { k: "santa", sw: "farmSanta", npcs: ["santa", "xmas"], panels: [["christmas", "xmas-play", "xmas-close"], ["festival", "festival-play", "festival-close"]], tag: "聖", name: "聖誕", who: "聖誕老人" }
  ];
  function seasonNpc(s) { for (const id of s.npcs) { const n = lobbyNpc(id); if (n) return n; } return null; }
  function seasonPanel(s) { for (const p of s.panels) if (shown(p[0])) return { panel: p[0], play: p[1], close: p[2] }; return null; }
  // 兩條線可能共用同一張面板（philforge）：先認「這一輪本來就要刷的那條」，認不到才照清單順序。
  function openSeason() {
    const tgt = seasonBy(farmTarget);
    if (tgt) { const pp = seasonPanel(tgt); if (pp) return { s: tgt, p: pp }; }
    for (const s of SEASON) { const pp = seasonPanel(s); if (pp) return { s, p: pp }; }
    return null;
  }
  function seasonBy(k) { return SEASON.find((s) => s.k === k) || null; }
  function seasonTag(k) { const s = seasonBy(k); return s ? s.tag : ""; }
  function seasonName(k) { const s = seasonBy(k); return s ? s.name : ""; }
  function seasonalOpen() { return SEASON.filter((s) => !!seasonNpc(s)).map((s) => s.k); }

  // v1.4.19〔T22〕站方的「自動暫停」：切換分頁或 App 時把單人局內暫停（逆向 main:1287-1289；預設是開的，見 common.js:37402）。
  // 這顆藏在站方設定裡、腳本側原本看不見，玩家只會覺得「掛機都沒動」。這裡只唯讀一個布林：不寫站方存檔、不碰紅線欄位、不代改設定。
  const SITE_SETTINGS_KEY = "ro-survivors:settings";
  function siteAutoPause() {
    let raw;
    try {
      raw = localStorage.getItem(SITE_SETTINGS_KEY);
    } catch (_) {
      return null;
    }
    if (raw == null) return true;
    try {
      const o = JSON.parse(raw);
      if (!o || typeof o !== "object") return null;
      return o.autoPause !== false;
    } catch (_) {
      return null;
    }
  }

  // ---- v1.4.20〔T26〕鏡頭拉到最遠（純畫面）----
  // 站方的鏡頭狀態是模組內的單一物件 Vt（common.js:53430-53436＝{yaw, zoom, targetYaw, targetZoom, rig}，預設 0.2），
  // 頁面摸不到它、站方也不存進它自己的設定表（那張預設表 common.js:37385-37417 沒有任何鏡頭欄）⇒ 每次載入都回到 0.2。
  // 摸得到的只有站方自己那顆 zoomBy：局內 main:32418、大廳 main:39120，兩邊寫的是同一個 targetZoom，且站方自己夾在 0..1。
  // 方向要弄清：zoom 0＝軌道距離 1250／俯視 58°（最遠），zoom 1＝300／14°（第三人稱＝最近）。見 common.js:53437-53452 與站方教學字串 common.js:8354「滾輪縮放（從俯視到第三人稱）」。
  // 所以「拉到最遠」是把 targetZoom 壓到 0。這裡只走站方入口：不直接改站方物件的欄位、不偽造滾輪事件（站方在 window capture 上數非信任事件）。
  const CAM_FAR = Math.exp(-9);   // log(exp(-9))×1.1＝-9.9 ⇒ 站方夾到 0，一次到底
  function camBusy() {
    // 站方過場動畫（story.cutscene／focus）會自己接管鏡頭，這時候硬拉只會跟它搶，所以讓它先演完。
    const r = MOD.run;
    if (r && r.camFocus) return true;
    try { return !!(document.body && document.body.classList && document.body.classList.contains("cutscene")); } catch (_) { return false; }
  }
  function camZoomFar(force) {
    if (!force && camBusy()) return { ok: false, note: "站方過場動畫進行中，這一輪不搶鏡頭" };
    const list = [MOD.run, MOD.lobby];
    for (const o of list) {
      if (!o || typeof o.zoomBy !== "function") continue;
      try {
        o.zoomBy(CAM_FAR);
        return { ok: true, note: o === MOD.run ? "已用站方 zoomBy 把鏡頭拉到最遠（局內）" : "已用站方 zoomBy 把鏡頭拉到最遠（大廳）" };
      } catch (_) {
        return { ok: false, note: "站方 zoomBy 丟錯（介面可能改版），沒有動任何數值" };
      }
    }
    return { ok: false, note: "尚未擷取到站方場景物件（先進大廳或開一局）" };
  }

  function farmToken() {
    const zh = farmTarget === "expedition" ? "遠" : seasonTag(farmTarget);
    const back = halted() ? (farmRetry >= FARM_BACKOFF_MS.length ? "·已停" : `·退${farmRetry + 1}/${FARM_BACKOFF_MS.length}`) : "";
    return `${zh ? zh + "·" : ""}${FARM_TAG[farmPhase] || farmPhase}${back}`;
  }

  // 一鍵頁那行完整診斷（不進狀態列，避免折行）。
  function farmDiagText() {
    const m = MOD.mods;
    const st = farmState();
    if (!farmArmed()) return `刷關診斷：未啟動（節慶${m.farmFestival ? "開" : "關"}／聖誕${m.farmSanta ? "開" : "關"}／遠征${m.farmExpedition ? "開" : "關"}${storyCalm ? "；劇情模式暫停節慶與聖誕那兩條" : ""}）`;   // v1.4.20：三顆開關各自寫開／關，不再用「大廳有沒有那個 NPC」猜
    const wait = st.wait > 0 ? `，再等 ${Math.ceil(st.wait / 1000)} 秒` : "";
    const ap = siteAutoPause() === true ? `／站方「自動暫停」仍開著：切換分頁或 App 時站方會把單人局暫停（設定→遊戲→自動暫停），這不是腳本沒跑；要掛機請關它，或讓視窗真的可見` : "";
    return `刷關診斷：遠征關卡［${expModeText()}］／目標${st.target === "expedition" ? "遠征" : seasonName(st.target) || "未定"}／狀態${FARM_TAG[st.phase] || st.phase}／已刷 ${st.runs} 輪／本局合成擊 ${synth.click}（上限 ${SYNTH_RUN_CLICK_MAX}）${halted() ? `／退避 ${Math.min(st.retry + 1, FARM_BACKOFF_MS.length)}/${FARM_BACKOFF_MS.length}${wait}` : ""}／原因：${st.note || "（無）"}${ap}`;
  }

  function lobbyNpc(id) {
    const l = MOD.lobby;
    if (!l) return null;
    const list = [];
    if (Array.isArray(l.npcs)) list.push.apply(list, l.npcs);
    if (Array.isArray(l.allNpcs)) list.push.apply(list, l.allNpcs);
    for (const n of list) if (n && n.id === id && typeof n.onTalk === "function") return n;
    return null;
  }

  function farmNpc() {
    return lobbyNpc("festival");
  }

  // v1.6.21：「不選擇關卡」只在勾了節慶或聖誕時才有意義（只刷季節關）；兩個都沒勾＝什麼都不刷，
  // 開著遠征自動刷關卻整個停住（2026-12-20 回報：大廳、南門都沒動作）⇒ 這種情況當成「自動推進」。
  function expMode() {
    const m = MOD.mods, raw = String(m.expStage || "last");
    if (raw === "none" && !SEASON.some((s) => m[s.sw])) return "auto";
    return raw;
  }
  function farmTargets() {
    const m = MOD.mods;
    const out = [];
    // 劇情模式只換「目標來源」：節慶那條暫停、留遠征（站方清單由新到舊排、進場又優先按 #stg-story ⇒ 這條會自己挑目前可挑戰的劇情關卡）。
    // 1.4.16：不再拿舊語意的「恒定遠征」蓋掉開關——2026-12-16 回報「關閉遠征自動刷關還會繼續刷關」就是這行造成的。
    const noExp = expMode() === "none";
    // v1.6.9：遠征關卡選「不選擇關卡」＝不刷遠征，只刷勾著的節慶／聖誕（劇情模式下也一樣）。
    if (noExp) { for (const s of SEASON) if (m[s.sw]) out.push(s.k); return out; }
    if (storyCalm) return m.farmExpedition ? ["expedition"] : [];
    // v1.4.20〔T25〕只認開關：勾了哪一條就排哪一條（使用者 2026-12-17：「節慶跟聖誕節分開 各自開關 不要什麼有那個就刷那個」）。
    // 站方沒掛那個 NPC 時照排，由派發點回報「大廳找不到…」並按等待窗重試——不再拿 NPC 可見性代替使用者的決定。
    for (const s of SEASON) if (m[s.sw]) out.push(s.k);
    if (m.farmExpedition) out.push("expedition");
    return out;
  }

  // ---- v1.4.12〔T4b〕劇情模式（只走劇情：路留著，會干擾的先停）----
  // 這一顆的用途是「我要自動推劇情」：無敵、鎖血、自動選牌、看門狗、劇情走位與跳對話照留，
  // 自動進場與遠征選關也照留——1.4.11 把它們連同刷關一起壓掉，實機就變成勾下去什麼都不做
  //（2026-12-16 回報「勾選劇情＋自動選關卡沒有動作」），而遠征那條才會去挑目前可挑戰的劇情關卡。
  // 暫停的是會干擾節奏的四項：節慶刷關、聖誕刷關、推關、追打 BOSS。（v1.4.20 拆開關後多一條）自動清場 1.4.16 起也不在清單——
  // 2026-12-16 回報「自動清場 失效」：勾了沒動，根因就是被這一顆無聲壓掉，而狀態列只印「·靜箱」看不出原因。
  // 吸物 1.4.14 起不在清單——
  // 實機量過它不搶搖桿、不碰戰鬥，關著只會讓地上未撿堆到 176 件（第 1 局結算那一刻）、整輪峰值 354（2026-12-16〔T11〕：靜住時未撿 61，放開 24 秒後剩 1）。
  // 寶箱那一半 1.4.19 起只暫停「動到錢包」那步：lootOnly ⇒ 付得出 chestCost 才吸、付不出來就不吸也不寫 r.zeny。舊版是整條不碰，2026-12-17 回報「吸寶箱好像失效」就來自這裡。
  // 刻意不進 saveCfg：重載之後所有開關照原樣回來，不會哪天發現功能被偷偷關掉。
  // v1.5.6：劇情模式改成會記住（使用者要求：不要每次重新整理就被關掉）——存在自己的設定鍵 storyMode。
  let storyCalm = !!MOD.mods.storyMode;
  const CALM_KEYS = ["farmFestival", "farmSanta", "autoStage", "autoBoss"];
  // v1.6.10：遠征關卡選「不選擇關卡」時，劇情模式不再暫停節慶／聖誕（不然會一開面板就被關掉、一直開開關關）。
  function calmed(k) { return storyCalm && CALM_KEYS.includes(k) && !((k === "farmFestival" || k === "farmSanta") && String(MOD.mods.expStage || "") === "none"); }
  function setCalm(on) {
    const next = !!on;
    if (next === storyCalm) return storyCalm;
    storyCalm = next;
    MOD.mods.storyMode = next;
    try { saveCfg(); } catch (_) {}
    // 目標清單換了（節慶↔遠征），把狀態機收回 idle 重新排，免得卡在上一個目標的半截流程；farmRuns／farmStage 保留。
    resetFarm();
    notePick("劇情模式", storyCalm ? "只走劇情" : "還原刷關", CALM_KEYS.length + "項");
    try { refreshPanelState(); } catch (_) {}
    return storyCalm;
  }

  function farmArmed() {
    // 逐目標判（不是「兩個開關都要沒被暫停」）：狀態列與派發共用同一判準，才不會出現「有目標卻說沒在刷」。
    return farmTargets().length > 0;
  }

  // 1.4.16：劇情模式不再替「自動進場」按下去。2026-12-16 回報「開啟劇情模式會自動刷關卡，這個應該是自動刷關
  // 開啟劇情關卡才有執行」⇒ 進場只認那一顆自己的勾；要跑完整循環（結算→返回角色→再上場）請勾「自動進場」，
  // 沒勾就停在選角頁，狀態列會把原因寫出來（不再讓人以為是腳本自己亂跑）。
  function enterArmed() { return !!MOD.mods.autoEnter; }

  // 遠征清單是站方自己算的（main:36711 起）：locked／soon 進不去，其餘還要靠 #stg-go
  // 的 disabled 才知道這一關的 GS／劇情門檻到沒到（main:36781），所以逐張點過去覆核。
  // v1.5.6〔遠征關卡選單〕站方遠征面板的卡片清單（每個網域各存一份；三站格式可能不同，所以只讀卡片本身，不寫死關卡）。
  const STAGE_BOOK_KEY = "ro-svm-stages.v1";
  let stageBook = [];
  let stageBookSig = "";
  try { const raw = localStorage.getItem(STAGE_BOOK_KEY); if (raw) { const a = JSON.parse(raw); if (Array.isArray(a)) stageBook = a.filter((x) => x && Number.isInteger(x.i)); } } catch (_) {}
  function stageBookScan() {
    const list = document.getElementById("stg-list");
    if (!list || typeof list.querySelectorAll !== "function") return false;
    const out = [];
    for (const c of list.querySelectorAll(".stg-card")) {
      const i = Number(c && c.dataset && c.dataset.i);
      if (!Number.isInteger(i) || i < 0) continue;
      const nm = c.querySelector(".stg-card-info b");
      const lv = c.querySelector(".stg-lv");
      const cl = c.classList;
      const pg = c.dataset && c.dataset.page !== undefined && /^\d+$/.test(c.dataset.page) ? Number(c.dataset.page) : -1;
      out.push({ i, name: String((nm && nm.textContent) || "").trim().slice(0, 24), lv: String((lv && lv.textContent) || "").trim().slice(0, 12),
        st: cl.contains("locked") ? "locked" : cl.contains("soon") ? "soon" : "open", season: cl.contains("season"), page: pg, pageName: pg >= 0 ? stagePageName(pg) : "", order: out.length });
    }
    if (!out.length) return false;
    // v1.6.28〔Rift 分頁〕Rift 的 #stg-list 一次只畫一個分頁（基礎／進階／特殊副本，站方 #stg-modes 那排、按下的那顆 aria-pressed="true"），
    // 舊版每次掃描都用「這一頁」整個蓋掉清單 ⇒ 下拉選單永遠只剩基礎遠征、選了進階關卡就變「清單還沒讀到」。
    // 現在改成合併：這次看到的卡片（以站方全域編號 data-i 為準）更新，其他分頁的保留，並記下每張卡屬於哪個分頁。
    const tabNow = stageModeTabName();
    if (tabNow) {
      for (const x of out) { x.tab = tabNow; if (!x.pageName) x.pageName = tabNow; }
      const seenI = new Set(out.map((x) => x.i));
      const keep = stageBook.filter((x) => !seenI.has(x.i) && x.tab && x.tab !== tabNow);
      const order = stageModeTabs().map(tabText);
      const merged = keep.concat(out);
      merged.sort((a, b) => ((order.indexOf(a.tab) + 1 || 99) - (order.indexOf(b.tab) + 1 || 99)) || (a.order - b.order));
      out.length = 0; out.push(...merged);
    }
    const sig = out.map((x) => x.i + ":" + x.st + ":" + x.name).join("|");
    if (sig === stageBookSig) return false;
    stageBookSig = sig;
    stageBook = out;
    try { localStorage.setItem(STAGE_BOOK_KEY, JSON.stringify(out)); } catch (_) {}
    try { fillExpSel(); } catch (_) {}
    return true;
  }
  // Rift 遠征面板的分頁列（站方 #stg-modes：基礎遠征／進階遠征／特殊副本）。philforge／fun 沒有這排就回空。
  function stageModeTabs() {
    const box = document.getElementById("stg-modes");
    return box ? Array.from(box.querySelectorAll("button")).filter((b) => !b.hidden && !b.classList.contains("hidden")) : [];
  }
  function stageModeTabName() {
    const on = stageModeTabs().find((b) => b.getAttribute("aria-pressed") === "true");
    return on ? tabText(on) : "";
  }
  // v1.6.9：遠征面板的分頁鈕（philforge「第 1 章／第 2 章」、Rift「基礎遠征／進階遠征／特殊副本」都是站方 #stg-pages 那排）。
  function stagePageName(pg) {
    try {
      const pager = document.getElementById("stg-pages");
      const b = pager && pager.children && pager.children[pg];
      const t = b ? String(b.textContent || "").trim() : "";
      if (t) return t.slice(0, 8);
    } catch (_) {}
    return "第" + (pg + 1) + "頁";
  }
  function stagePages() {
    const seen = new Map();
    for (const x of stageBook) if (x.page >= 0 && !seen.has(x.page)) seen.set(x.page, x.pageName || ("第" + (x.page + 1) + "頁"));
    return [...seen.entries()].sort((a, b) => a[0] - b[0]);
  }
  function stageLabel(x) {
    if (!x) return "";
    return (x.pageName ? "〔" + x.pageName + "〕" : "") + (x.name || "第" + (x.i + 1) + "關") + (x.lv ? " " + x.lv : "") + (x.season ? "·季節" : "") + (x.st === "locked" ? "（未解鎖）" : x.st === "soon" ? "（即將推出）" : "");
  }
  function expModeText() {
    const m = expMode();
    if (m === "auto" && String(MOD.mods.expStage || "") === "none") return "自動推進（不選擇關卡但節慶／聖誕都沒勾）";
    if (m === "auto") return "自動推進";
    if (m === "none") return "不刷遠征";
    if (m === "last") return "固定上次那關";
    const x = stageBook.find((s) => String(s.i) === m);
    return x ? stageLabel(x) : "第" + (Number(m) + 1) + "關";
  }
  let expSelEl = null;
  function fillExpSel() {
    if (!expSelEl || document.activeElement === expSelEl) return;
    if (String(MOD.mods.expStage || "").startsWith("auto:")) { MOD.mods.expStage = "auto"; try { saveCfg(); } catch (_) {} }
    const want = String(MOD.mods.expStage || "last");
    expSelEl.innerHTML = "";
    const add = (v, t) => expSelEl.append(el("option", { value: v, text: t }));
    add("auto", "自動推進（照順序打下一個沒通關的）");
    add("last", "固定刷上次成功那關");
    add("none", "不選擇關卡（只刷節慶／聖誕；兩個都沒勾時照自動推進）");
    for (const x of stageBook) add(String(x.i), stageLabel(x));
    if (/^\d+$/.test(want) && !stageBook.some((x) => String(x.i) === want)) add(want, "第" + (Number(want) + 1) + "關（清單還沒讀到）");
    expSelEl.value = want;
  }

  function expeditionCandidates() {
    const list = document.getElementById("stg-list");
    if (!list) return [];
    const nodes = typeof list.querySelectorAll === "function" ? list.querySelectorAll(".stg-card") : [];
    const cards = [];
    for (const c of nodes) {
      if (!c || !c.classList) continue;
      if (c.classList.contains("locked") || c.classList.contains("soon")) continue;
      cards.push(c);
    }
    // v1.5.6：遠征關卡選單決定挑法。單獨一關 ⇒ 只回那一張（鎖住就回空，由呼叫端寫原因，不改刷別關）。
    const mode = expMode();
    if (mode === "none") return [];
    if (/^\d+$/.test(mode)) return cards.filter((c) => String(c.dataset.i) === mode);
    // v1.6.9：自動推進照站方畫面上的順序（philforge 第 1 章打完接第 2 章；舊版用 data-i 由大到小，站方的編號不是推進順序）：
    // 第一張「可挑戰但還沒通關」的排最前；都通關了就排最後那張可打的。auto:<頁> 只看那一頁（Rift 的基礎／進階／特殊副本）。
    if (mode === "auto" || mode.startsWith("auto:")) {
      // 全部分頁一起看（philforge 第 1 章＋第 2 章、Rift 各分頁）：先排還沒通關、可挑戰的（照畫面順序），
      // 再排已通關的（由後往前）——第 2 章第一關的出發鈕若因 GS／劇情門檻鎖著，就退回刷最新一個已通關的。
      const pool = cards.filter((c) => !c.classList.contains("season"));
      const fresh = pool.filter((c) => !c.classList.contains("cleared"));
      const done = pool.filter((c) => c.classList.contains("cleared")).reverse();
      return fresh.concat(done);
    }
    cards.sort((a, b) => Number(b.dataset.i) - Number(a.dataset.i));
    // 季節關（philforge 會列在遠征清單裡、帶 .season）不參與自動推進與「上次那關」的預設排序，排到最後。
    const plain = cards.filter((c) => !c.classList.contains("season"));
    const seas = cards.filter((c) => c.classList.contains("season"));
    cards.length = 0;
    cards.push(...plain, ...seas);
    if (mode === "last" && farmStage >= 0) {
      const at = cards.findIndex((c) => Number(c.dataset.i) === farmStage);
      if (at > 0) cards.unshift(cards.splice(at, 1)[0]);
    }
    return cards;
  }

  // 遠征詳情下方那三顆鈕（main:36781～36785）：#stg-skip 跳劇情（站方自己寫「sin EXP」＝無經驗拿獎勵，
  // 那是玩家的決定，不是腳本的）、#stg-story 打劇情、#stg-go 一般出發。哪顆能用由站方自己寫
  // hidden／disabled／primary：這一關劇情未通時 #stg-go 直接 disabled（main:36781 的 !b.storyOk），
  // 舊碼只盯 #stg-go，就把所有「要先打劇情」的關整張跳過 ⇒ 使用者看到的「自動遠征不會選擇劇情關卡」。
  // 取鈕沿用站方手把那條（main:36821 的 v.find(primary) ?? v[0]）：可見未禁的鈕裡先取掛 primary 的那顆。
  // primary 只在這兩顆之間比就夠：站方只把 primary 掛在 #stg-story 或 #stg-go（main:36783 只 toggle 這兩顆），
  // 所以把 #stg-skip 排除在候選之外不會改變站方自己的 primary 判定。
  const STAGE_ENTER = [["stg-story", "劇情"], ["stg-go", "出征"]];
  let stageTry = { panel: false };
  let stageCatalogAt = 0;
  // 遠征面板裡「不是卡片、不是出發／劇情／關閉」的按鈕＝分頁鈕（Rift：基礎遠征／進階遠征／特殊副本）。
  // philforge 的章節鈕（#stg-pages）卡片本來就全部在清單裡，那邊不用切分頁。
  function stageTabButtons() {
    const modes = stageModeTabs();
    if (modes.length > 1) return modes;
    const root = document.getElementById("stages");
    if (!root) return [];
    if (document.querySelector("#stg-list .stg-card[data-page]")) return [];
    const skipIds = new Set(["stg-go", "stg-story", "stg-close", "stg-skip"]);
    return Array.from(root.querySelectorAll("button")).filter((b) => !skipIds.has(b.id) && !b.closest("#stg-list") && !b.closest("#stg-detail")
      && !b.classList.contains("stg-card") && !b.classList.contains("hidden") && !b.closest(".hidden") && /遠征|副本|章|Expedi|Dungeon/i.test(String(b.textContent || "")));
  }
  function tabText(b) { return String((b && b.textContent) || "").trim().slice(0, 8); }
  function pressTab(b) { if (!b) return false; if (typeof b.onclick === "function") { try { b.onclick(); return true; } catch (_) {} } try { b.click(); return true; } catch (_) { return false; } }
  // v1.6.13：philforge 不在目前章節的卡片帶 .hidden（站方 selectStage 只把那一章的卡片顯示出來），press() 會拒按 hidden ⇒
  // 舊版永遠點不到第 2 章。卡片的 onclick 就是站方的 selectStage（會自己切章節），所以直接呼叫它；沒有 onclick 就先按那一章的分頁鈕。
  function pressStageCard(c) {
    if (!c) return false;
    if (!c.classList.contains("hidden")) return press(c);
    if (typeof c.onclick === "function") { try { c.onclick(); noteSynth("onclick", "stg-card"); return true; } catch (_) { return false; } }
    const pg = Number(c.dataset && c.dataset.page);
    const pager = document.getElementById("stg-pages");
    const pb = pager && Number.isInteger(pg) ? pager.children[pg] : null;
    return pb ? press(pb) : false;
  }

  function stageEnterBtn() {
    const found = [];
    for (const pair of STAGE_ENTER) {
      const b = document.getElementById(pair[0]);
      if (!b || !b.classList) continue;
      if (b.classList.contains("hidden") || b.disabled) continue;
      found.push({ id: pair[0], label: pair[1], node: b });
    }
    if (!found.length) return null;
    return found.find((x) => isPrimaryBtn(x.node)) || found[0];
  }


  function inLobby() {
    return typeof document !== "undefined" && !!document.body && document.body.classList.contains("in-lobby");
  }

  // ---- 站方對話窗的「未完成的一局」（main:44398 的 j3）----
  // 站方 showDialog(title, html, choices)（main:8582）是全站共用的同一張窗：標題寫進 #npc-name、
  // 內容 innerHTML 進 #npc-text、#npc-options 先塞一個 <span class="spacer"> 再依序 append
  // <button class="ro-btn[ primary]">。標題與按鈕文字會隨介面語言翻，所以判準只能落在結構上：
  //   2 顆鈕、只有末顆是 primary、內容不在 .diff 裡、沒有輸入元件、恰好兩個 <b>、其中一個 <b> 是 m:ss 的時間。
  // 那兩個 <b> 是模板本體：西／英／繁中／日／葡五種語言都寫成 <b>{stage}</b> 與 <b>{t}</b>
  //（common.js:2586／7940／14352／20606），{t} 由 main:44400 那行 `${分}:${秒}` 算出來，跟語言無關。
  // 54 處 showDialog 呼叫點（recon/dialog-inventory.json）裡同時符合這六條的只有這一處：
  //   換裝置窗（main:980 走通用包裝 main:14687）→ 內容是 <p>、0 個 <b>；
  //   刪進度確認（main:33949）→ 有輸入框、4 個 <b>；跳劇情（main:44913）→ 0 個 <b>；
  //   「那一局已結束」（main:44522／44538）→ 只有 1 顆鈕。
  function npcButtons() {
    const host = typeof document !== "undefined" ? document.getElementById("npc-options") : null;
    if (!host || !host.children) return [];
    return Array.from(host.children).filter((n) => String((n && n.tagName) || "").toUpperCase() === "BUTTON");
  }

  function isPrimaryBtn(n) {
    return !!(n && n.classList && n.classList.contains("primary"));
  }

  // 回傳 { discard, keep }（站方第 1 顆是捨棄、第 2 顆是繼續），不是這張窗就回 null。
  function resumeDialog() {
    if (!shown("npc-dialog")) return null;
    if (document.querySelector("#npc-text .diff")) return null;
    const text = document.getElementById("npc-text");
    if (!text || typeof text.querySelectorAll !== "function") return null;
    if (text.querySelector("input,select,textarea,button")) return null;
    const bs = Array.from(text.querySelectorAll("b") || []);
    if (bs.length !== 2) return null;
    const clock = bs.some((b) => /^\d{1,3}:\d{2}$/.test(String((b && b.textContent) || "").trim()));
    if (!clock) return null;
    const btns = npcButtons();
    if (btns.length !== 2 || isPrimaryBtn(btns[0]) || !isPrimaryBtn(btns[1])) return null;
    return { discard: btns[0], keep: btns[1] };
  }

  function resumeReceiptDialog() {
    const btns = npcButtons();
    return btns.length === 1 && isPrimaryBtn(btns[0]) ? btns[0] : null;
  }

  // ---- v1.4.22〔T29〕大廳閒置守護（唯讀鏡像計時；不偽造事件、不劫持 rAF）----
  // 站方那條 30 分看門狗只在〔大廳〕活著：`const CV = 30 * 6e4`（main:45033）＋檢查間隔 `const TV = 15e3`（main:45034），
  // `appScenes.idleTimer = window.setInterval` 在 enterLobby 建（main:45718）、離開大廳 clearInterval（main:1177），
  // 條件 `if (appScenes.lobby !== i || XB() < CV) return`（main:45719）⇒ 局內永不自導，掛機刷關斷線不是這一條。
  // 踩線後站方先 `WB()`＝`POST enter {leave:!0}`（main:17477-17478）再 showDialog（main:45720）
  // ⇒ 是真的被踢出伺服器，不只是彈窗。局內被暫停是另外一條（visibilitychange＋settings.autoPause，main:1288）。
  // 時間戳 `mw` 是模組私有（main:11075），只由 `T5()`（main:11076）在 window 的 pointerdown／keydown／pointermove／wheel
  //（capture＋passive，main:17461-17475）與搖桿移動（main:18369）刷新，頁面摸不到 ⇒ 只能鏡像同一組事件自己數。
  // 紅線：只讓「玩家自己的輸入」刷新計時，絕不 dispatchEvent 合成 pointermove／pointerdown 去頂住它，也不偽造 document.hidden。
  // 被踢後那張窗是 showDialog 的通用包裝（main:7033-7053：#npc-name／#npc-text／#npc-options 裝 button.ro-btn.primary），
  // 標題與按鈕文字會隨介面語言翻 ⇒ 判準一律落在結構（恰好一顆 primary）加「自己確實數到零」的因果上，不比對文案。
  // 註：本段 main: 行號出自 build-11475604（recon/build-11475604/main-B5fPZH1M.js，47,048 行／sha 1f98f7aac8f3），
  //     與本檔其他 main: 數字同版（行號慣例寫在「自動進入遊戲」那段開頭），可直接對照。
  // v1.6.39：三站的 CV 不一樣（2026-12-21 現抓）：Fun 30 分、Rift 10 分、Phil 5 分。舊版一律 30 ⇒ Rift／Phil 早被踢了守護還沒數到。
  const IDLE_KICK_MS = (SITE.key === "rift" ? 10 : SITE.key === "phil" ? 5 : 30) * 60 * 1000;   // 站方 CV
  const IDLE_WARN_MS = 5 * 60 * 1000;    // 只剩這麼久才把數字上皮（狀態列已被四行釘死，adv 頁還欠 21px）
  const IDLE_EVENTS = ["pointerdown", "keydown", "pointermove", "wheel"];   // 站方刷新的四類，逐條對應 main:17463-17474
  const IDLE_ACK_WINDOW_MS = 90 * 1000;  // 站方最多拖 TV=15 秒才開窗，留六倍餘量；超過就不敢亂收
  const IDLE_ACK_MAX = 3;                // 連續收窗三次還是被踢就停手（退避寫法同一鍵刷關那條），等玩家真輸入
  let idleActAt = Date.now();
  let idleKickAt = 0;
  let idleArmedFlag = false;
  let idleGuard = { state: "off", left: IDLE_KICK_MS, trips: 0, acks: 0, lastAt: 0 };

  function idleNote() {
    idleActAt = Date.now();
    if (idleGuard.state === "paused") idleGuard.state = inLobby() ? "watching" : "off";
  }

  // 站方那組監聽器在 bundle 載入期就掛好（main:17461），腳本同階段（document-start）鏡像掛上，不漏開頭那段。
  function idleArm() {
    if (idleArmedFlag) return true;
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return false;
    for (const t of IDLE_EVENTS) window.addEventListener(t, idleNote, { passive: true, capture: true });
    idleArmedFlag = true;
    return true;
  }

  function idleLeftMs() { return Math.max(0, IDLE_KICK_MS - (Date.now() - idleActAt)); }

  function idleClock(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    return String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  }

  // 狀態列那顆要短：平常不上皮，倒數五分鐘才出現，真的被踢／收窗收到上限才報狀態。
  function idleTag() {
    if (!inLobby()) return "";
    if (idleGuard.state === "kicked") return " ⚠已被踢";
    if (idleGuard.state === "paused") return " ⚠等輸入";
    const left = idleLeftMs();
    return left <= IDLE_WARN_MS ? " ⚠踢回 " + idleClock(left) : "";
  }

  // 完整句子放一鍵頁那行診斷（那頁本來就是多行 note，不會把開關頂到折線下）。
  function idleDiagText() {
    // 只在「大廳＋這句話有決定性」時寫：局內站方看門狗根本不存在；平常離被踢還久也只是白佔診斷行一行（tools 頁在局內四行狀態列下已欠 18~20px）。
    if (!inLobby()) return "";
    const left = idleLeftMs();
    if (idleGuard.state === "watching" && left > IDLE_WARN_MS) return "";
    const g = idleGuard;
    let s = "；閒置守護：已 " + idleClock(IDLE_KICK_MS - left) + " 沒輸入，距站方踢人 " + idleClock(left);
    if (g.state === "kicked") s += "／站方已把帳號踢出伺服器，等那張單鈕窗";
    if (g.state === "returning") s += "／正在走自動進場回大廳";
    if (g.state === "paused") s += "／已自動收窗 " + g.acks + " 次仍被踢，停止收窗（腳本不偽造輸入，動一下滑鼠就恢復）";
    if (!enterArmed()) s += "／未勾自動進場：被踢後停在標題頁等你按";
    if (g.trips) s += "／本次載入被踢 " + g.trips + " 次";
    return s;
  }

  function idleWatch() {
    if (!idleArmedFlag) idleArm();
    const now = Date.now();
    const lobby = inLobby();
    idleGuard.left = idleLeftMs();
    if (idleGuard.state === "paused") return;
    if (idleGuard.state === "kicked") {
      // 因果閘：只有「自己數到零」之後 IDLE_ACK_WINDOW_MS 內、且站方那張窗確實只有一顆 primary，才收它。
      // 決定窗（換裝置／難度確認／帳號窗）在這裡一定拿不到鈕：它們不是單顆 primary。
      const btn = enterArmed() && idleGuard.acks < IDLE_ACK_MAX ? resumeReceiptDialog() : null;
      if (btn && now - idleKickAt <= IDLE_ACK_WINDOW_MS) {
        if (press(btn)) idleGuard.acks += 1;
        idleGuard.state = "returning";
        return;
      }
      if (idleGuard.acks >= IDLE_ACK_MAX) { idleGuard.state = "paused"; return; }
      // 窗遲遲沒來（站方換代、或這一輪自己數錯）：收回觀察態，別永久卡在 kicked。
      if (now - idleKickAt > IDLE_ACK_WINDOW_MS * 3) idleGuard.state = lobby ? "watching" : "off";
      return;
    }
    if (idleGuard.state === "returning") {
      // 回大廳後不重置計時：站方的 mw 也不會被我們的合成點擊刷新（press 走 onclick／click，不是 pointer 事件），
      // 所以「回來又被踢」是站方本來的行為，照實鏡像才有資格提醒玩家動一下滑鼠。
      if (lobby && !shown("npc-dialog")) idleGuard.state = "watching";
      else if (now - idleKickAt > IDLE_ACK_WINDOW_MS * 4) idleGuard.state = lobby ? "watching" : "off";
      return;
    }
    if (!lobby) { idleGuard.state = "off"; return; }
    idleGuard.state = "watching";
    if (idleGuard.left > 0) return;
    idleGuard.state = "kicked";
    idleGuard.trips += 1;
    idleGuard.lastAt = now;
    idleKickAt = now;
  }

  // ---- v1.4.27〔方案 4〕站方圖形校準標記：唯讀一個鍵，命中就停止代按 ----
  // 站方 xy()（main:14960→14977）把點名到的欄位名字寫進 localStorage 的 ro_gfx_cal，格式「到期ms|碼.碼.碼|帳號」，寫進去就是七天後到期。
  // 這個鍵是站方自己蓋的章，代表這個帳號已被記過；處罰是逐級升的（大量 BOSS 與 IP／帳號封禁是另一條鏈），所以命中時我們先住手，
  // 不再往上疊非信任事件。邊界：只讀、不改、不刪那個鍵，也不包裝 getItem／setItem（站方 F6 會逐條查這幾個入口的原始碼還是不是原生），
  // 第三欄那個帳號 id 刻意不去碰、面板也不列，避免把機密搬到螢幕上。
  const GFX_KEY = "ro_gfx_cal";
  const GFX_POLL_MS = 2000;
  let gfxAt = 0;
  let gfxInfo = { present: false, codes: 0, list: [], left: 0, expired: false, halt: false, err: "" };

  function parseGfxCal(raw, now) {
    const out = { present: false, codes: 0, list: [], left: 0, expired: false, halt: false, err: "" };
    if (!raw) return out;
    out.present = true;
    const p = String(raw).split("|");                 // 只取前兩欄：第三欄是帳號 id，讀它也沒有可用之處
    const exp = Number(p[0]);
    out.list = String(p[1] || "").split(".").filter((x) => x).slice(0, 12);
    out.codes = out.list.length;
    out.left = Number.isFinite(exp) ? exp - now : 0;
    out.expired = !(Number.isFinite(exp) && exp > now);
    out.halt = !out.expired && out.codes > 0;
    return out;
  }

  function readGfxCal() {
    let raw = null;
    try {
      const ls = typeof localStorage !== "undefined" ? localStorage : null;
      if (ls && typeof ls.getItem === "function") raw = ls.getItem(GFX_KEY);
    } catch (e) {
      gfxInfo = parseGfxCal(null, Date.now());
      gfxInfo.err = String((e && e.message) || e).slice(0, 16);
      return gfxInfo;
    }
    gfxInfo = parseGfxCal(raw, Date.now());
    return gfxInfo;
  }

  function gfxWatch() {
    const now = Date.now();
    if (now - gfxAt >= GFX_POLL_MS) { gfxAt = now; readGfxCal(); }
    return gfxInfo;
  }

  // 平常（站方沒寫過這顆鍵）一位元組都不上皮；過期只報過期——站方那筆記錄自己失效了，不該繼續擋玩家的掛機。
  function gfxTag() {
    if (!gfxInfo.present) return "";
    if (gfxInfo.halt) return MOD.mods.ignoreGfxHalt ? ` 〔⚠站方已標記${gfxInfo.codes}碼·仍繼續〕` : ` 〔⚠站方已標記${gfxInfo.codes}碼·停止代按〕`;
    return ` 〔站方標記已過期${gfxInfo.codes}碼〕`;
  }

  function gfxDiagText() {
    // 讀不到也要講一句：站方存檔被擋時「面板沒標記」不等於「站方沒標記」，不能假裝那顆鍵乾淨；但也不拿猜出來的值停人。
    if (!gfxInfo.present && gfxInfo.err) return "；站方圖形校準標記：讀不到（" + gfxInfo.err + "），讀不到就不擋人";
    if (!gfxInfo.present) return "";
    let s = "；站方圖形校準標記：" + gfxInfo.codes + " 碼" + (gfxInfo.list.length ? "（" + gfxInfo.list.join("／") + "）" : "");
    s += gfxInfo.expired ? "，已過期（站方那筆記錄失效，腳本不再擋）" : "，剩 " + (Math.max(0, gfxInfo.left) / 86400000).toFixed(1) + " 天";
    if (gfxInfo.halt) s += MOD.mods.ignoreGfxHalt ? "，你開了「被標記仍繼續」，腳本照常自動" : "，已停止腳本代按與數值套用（面板、被動辨識與手動按鈕照舊；等它過期就恢復，或在一鍵頁開「被標記仍繼續」）";
    return s;
  }

  // ---- v1.4.31〔T33〕多份腳本的能見度（純本機旗標：不讀站方欄位、不比對站方文案、不加開關）----
  // 被守門擋掉的那一份會把版號寫進 __SURV_MOD_DUPS__，這裡只讀那份清單。兩種下場要分開講：
  // 擠在後面的是舊版（升級時沒關掉舊條）＝只需要提醒；擠在後面的反而是新版（玩家以為裝上了、跑的卻是舊版）＝一定要點名版號。
  function dupList() {
    try {
      const d = W.__SURV_MOD_DUPS__;
      return Array.isArray(d) ? d.filter((x) => x && x.ver) : [];
    } catch (_) { return []; }
  }
  function verCmp(a, b) {
    const pa = String(a).split("."), pb = String(b).split(".");
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const x = Number(pa[i]) || 0, y = Number(pb[i]) || 0;
      if (x !== y) return x < y ? -1 : 1;
    }
    return 0;
  }
  function dupInfo() {
    const d = dupList();
    if (!d.length) return null;
    let hi = d[0].ver;
    const vers = [];
    for (const x of d) { vers.push(x.ver); if (verCmp(x.ver, hi) > 0) hi = x.ver; }
    return { n: d.length, vers, hi, newer: verCmp(hi, MOD.version) > 0 };
  }
  function dupTag() {
    const i = dupInfo();
    if (!i) return "";
    if (i.newer) return "  〔⚠新版" + i.hi + "未生效〕";
    return "  〔⚠多裝" + i.n + "份〕";
  }
  function dupDiagText() {
    const i = dupInfo();
    if (!i) return "";
    let s = "；已回報" + (i.n + 1) + "份：在跑v" + MOD.version + "，未生效" + i.vers.map((v) => "v" + v).join("／");
    s += i.newer ? "；關掉舊的那條，再重新整理換版" : "；關掉或移除多出來的那條，再重新整理";
    return s;
  }
  // v1.4.34〔捕獲鏈狀態上牌〕v1.4.32 的競態輸掉閘（raceLost）只活在 console（trapState().race），
  // 使用者對著面板的「尚未擷取」分不清是腳本沒跑、還是這趟載入輸掉注入競態。搬上面板：短碼（狀態列）＋完整句子（一鍵頁診斷列）。
  // 純唯讀：只讀既有的 raceLost 旗、不新增開關、不改版面、不讀也不寫站方任何欄位。
  // ==== v1.6.44〔隱藏 BOSS 偵測〕三站同一套（全程唯讀，不呼叫站方的詢問函式）：
  //  關卡設定 script.rare={id,t,chance}（燈籠節＝暗蛇王、Phil 聖誕＝加姆、Fun 聖誕＝席琳·基米）；這局確定有＝run.rareId；
  //  伺服器判定路線＝run.rareAsk（第一隻 MVP 倒下時才問；rareWait＝問了在等、rareCalled 且沒 rareId＝這局沒有）；
  //  出現位置 run.rareAt、時間 script.bosses 裡那筆的 t（1e9＝還在等前置頭目倒下）。Phil 古城騎士團的愛麗絲是 script.rareMob（4:30 判定）。
  const RARE_NAMES = { dark_snake_lord: "暗蛇王（燈籠節）", garm: "加姆（聖誕）", xm_celine_kimi: "席琳·基米（聖誕）", alice: "愛麗絲女僕（古城騎士團）" };
  const rareSeen = { run: null, said: "" };
  function rareName(id, r) {
    const live = (r && Array.isArray(r.bosses) ? r.bosses : []).concat(r && Array.isArray(r.enemies) ? r.enemies : []).find((e) => e && e.def && e.def.id === id);
    return RARE_NAMES[id] || (live && live.def && live.def.name) || id;
  }
  function rareFoe(r, id) {
    for (const arr of [r.bosses, r.enemies]) if (Array.isArray(arr)) for (const e of arr) if (e && e.def && e.def.id === id && !e.dead && !e.removed) return e;
    return null;
  }
  function rareKilled(r, id) {
    try { if (Array.isArray(r.mvpsKilled) && r.mvpsKilled.includes(id)) return true; } catch (_) {}
    try { if (r.killsBy && typeof r.killsBy.get === "function" && r.killsBy.get(id) > 0) return true; } catch (_) {}
    return false;
  }
  // 回傳 { has: 這關有沒有隱藏王, state: "none|pending|asking|yes|soon|live|dead|no", text }
  function rareStatus(r) {
    if (!r || !r.script) return { has: false, state: "none", text: "" };
    const sc = r.script, rare = sc.rare, mob = sc.rareMob;
    if (!rare && !mob) return { has: false, state: "none", text: "這關沒有隱藏 BOSS" };
    if (rare) {
      const id = rare.id, nm = rareName(id, r);
      if (rareKilled(r, id)) return { has: true, state: "dead", text: nm + "：已擊敗" };
      const foe = rareFoe(r, id);
      if (foe) return { has: true, state: "live", text: nm + "：出現中 " + Math.max(0, Math.round((foe.hp / Math.max(1, foe.maxHp)) * 100)) + "%" };
      if (r.rareId === id) {
        const row = (sc.bosses || []).find((b) => b && b.id === id);
        const t = row ? Number(row.t) : NaN;
        if (r.rareAt && Number.isFinite(t) && t < 1e8) return { has: true, state: "soon", text: nm + "：確定出現，" + Math.max(0, Math.ceil(t - (r.time || 0))) + " 秒後現身" };
        return { has: true, state: "yes", text: nm + "：這局確定會出現（等前置 MVP 倒下後現身）" };
      }
      if (r.rareWait) return { has: true, state: "asking", text: nm + "：伺服器判定中…" };
      if (r.rareCalled) return { has: true, state: "no", text: nm + "：這局沒有（已判定）" };
      if (r.rareAsk && rare.catches) return { has: true, state: "pending", text: nm + "：還沒判定（追捕小偷要全部抓到 " + rare.catches + " 次才會出現）" };
      if (r.rareAsk) return { has: true, state: "pending", text: nm + "：還沒判定（第一隻 MVP 倒下時由伺服器決定，機率 " + Math.round((Number(rare.chance) || 0) * 100) + "%，點香／許願襪必出）" };
      return { has: true, state: "no", text: nm + "：這局沒有（進場時已判定）" };
    }
    const id = mob.id, nm = rareName(id, r);
    if (rareKilled(r, id)) return { has: true, state: "dead", text: nm + "：已擊敗" };
    if (rareFoe(r, id)) return { has: true, state: "live", text: nm + "：出現中" };
    if (!r.rareMobRolled && (r.time || 0) < (Number(mob.t) || 0)) return { has: true, state: "pending", text: nm + "：" + Math.floor(mob.t / 60) + ":" + String(mob.t % 60).padStart(2, "0") + " 判定（機率 " + Math.round((Number(mob.chance) || 0) * 100) + "%）" };
    return { has: true, state: "no", text: nm + "：這局沒出現" };
  }
  function rareTag(r) {
    const st = rareStatus(r);
    if (!st.has) return "";
    // 狀態變了才記一筆（換局重記），讓狀態列旁的提示與一鍵頁的刷關診斷看得到
    if (rareSeen.run !== r) { rareSeen.run = r; rareSeen.said = ""; }
    if (rareSeen.said !== st.state) { rareSeen.said = st.state; if (st.state === "yes" || st.state === "soon" || st.state === "live") farmNote = "隱藏 BOSS：" + st.text; }
    const short = { pending: "未定", asking: "判定中", yes: "確定有", soon: "快出現", live: "出現中", dead: "已擊敗", no: "這局沒有" }[st.state] || "";
    return "  〔隱藏王：" + short + "〕";
  }

  function raceTag() {
    if (!raceLost) return "";
    return "  〔⚠捕獲鏈斷·請重載〕";
  }
  function raceDiagText() {
    if (!raceLost) return "";
    if (SITE.exp) return "；捕獲鏈：" + SITE.name + " 是另一個 build（實驗支援），大廳待滿 8 秒仍捕不到實例——可能是注入競態（Ctrl+Shift+R 重載重賽），也可能是這個站把欄位改名了（重載幾次都一樣就是後者，請把狀況回報給我）";
    return "；捕獲鏈：這趟載入輸掉注入競態（Tampermonkey 的 document-start 趕不上站方 main 模組求值），大廳與局內實例這趟都捕不到；請 Ctrl+Shift+R 重新載入頁面重賽（每趟載入獨立）；連續多趟都輸就檢查 Tampermonkey 該站是否只留一條、瀏覽器是否剛啟動";
  }
  // ---- v1.4.29〔T30〕大廳連線狀態上牌（純唯讀：不呼叫站方方法、不寫站方欄位、不打站方端點、不新增開關）----
  // 站方自己怎麼記（逆向 §7.3t）：`scene.status` 只有五種（showStatus main:3504-3513 拿它翻類別與頂牌文字）、
  // `LobbyConnection.lobbyId`＝這條連線打的廳（main:2878）、`.online`＝`joined && ws.readyState === OPEN`（main:2875）、
  // `.closed`＝站方已住手不重連（只有 full／ipLimit／goSolo／close 會立：main:2946／2950／2978／2984）。
  // 「全滿」那條後備是 `scene.fullTimer = window.setTimeout(() => void scene.pickLobby(), 6e4)`（main:3391）
  // ＝規則頁寫的「每分鐘會再看一次」；setTimeout 把手讀不到到期時間，所以倒數從「我們看見 full 的那一刻」起算。
  const FULL_RETRY_MS = 6e4;                    // 逐字抄 bundle main:3391，不是調出來的數
  const LOBBY_SAVE_KEY = "ro-survivors.lobby";  // main:37626；站方只在收到 welcome 封包後寫（main:2917）⇒ 語意是「上次成功進去的廳」
  const LOBBY_POLL_MS = 2000;                   // 那顆鍵 2 秒讀一次（與 gfxWatch 同一尺度），不每 60ms 摸站方存檔
  const LOBBY_STATUS = ["connecting", "online", "queue", "full", "offline"];
  let lobbyNet = { ok: false, status: "", raw: "", lobby: "", channel: "", net: false, online: false, closed: false, saved: "", savedErr: "", fullLeft: 0, timer: -1, err: "" };
  let lobbyFullAt = 0;
  let lobbyFullTimer = -1;
  let lobbySavedAt = 0;

  function readLobbyNet(prev) {
    const o = { ok: false, status: "", raw: "", lobby: "", channel: "", net: false, online: false, closed: false, saved: prev.saved, savedErr: prev.savedErr, fullLeft: prev.fullLeft, timer: prev.timer, err: "" };
    const l = MOD.lobby;
    if (!l || typeof l !== "object") { lobbyFullAt = 0; lobbyFullTimer = -1; return o; }
    try {
      const st = typeof l.status === "string" ? l.status : "";
      // 站方五種之外的值照樣上牌，只是多寫一欄原值：站方加狀態時我們看得見，不會靜默當 online。
      o.raw = st;
      o.status = LOBBY_STATUS.indexOf(st) >= 0 ? st : (st ? "其他" : "");
      const n = l.net;
      o.net = !!n;
      if (n && typeof n === "object") {
        const id = Number(n.lobbyId);
        o.lobby = Number.isFinite(id) && id > 0 ? String(Math.floor(id)) : "";
        o.online = n.online === true;   // 站方自己的 getter（main:2875）；讀它不碰 ws
        o.closed = !!n.closed;
      }
      const ch = Number(l.channel);
      o.channel = Number.isFinite(ch) && ch > 0 ? String(Math.floor(ch)) : "";
      const ft = Number(l.fullTimer);   // main:38629 初始 0，allFull 之後是那支 timer 的把手
      o.timer = Number.isFinite(ft) ? ft : -1;
      o.ok = true;
    } catch (e) {
      // 讀到一半壞了也要上牌：靜音會讓玩家以為「站方沒這回事」，實際是我們讀不懂那幾顆欄位。
      o.ok = true;
      o.err = String((e && e.message) || e).slice(0, 16);
    }
    // 站方那支 timer 全檔只有一條（clearTimeout(scene.fullTimer) 在 main:3360／3347／3602）⇒
    // 離開 full 就把倒數作廢，不留一筆會自己走完的假時鐘。
    if (o.status === "full" && o.net) {
      // 站方每一輪 allFull 都重排那支 60 秒（main:3390-3391）並留下一個新的把手 ⇒
      // 認把手改變才重上發條。只上一次會讓面板長期唸「剩 0 秒」，把剛重排的 60 秒講成到點。
      if (!lobbyFullAt || lobbyFullTimer !== o.timer) { lobbyFullAt = Date.now(); lobbyFullTimer = o.timer; }
    } else { lobbyFullAt = 0; lobbyFullTimer = -1; }
    o.fullLeft = lobbyFullAt ? Math.max(0, FULL_RETRY_MS - (Date.now() - lobbyFullAt)) : 0;
    return o;
  }

  // 只 getItem；讀不到（無痕、被擋、髒值）就留空並記原因，不拿猜出來的值上牌。
  function readLobbySaved() {
    try {
      const ls = typeof localStorage !== "undefined" ? localStorage : null;
      if (!ls || typeof ls.getItem !== "function") return { saved: "", savedErr: "no-storage" };
      const raw = ls.getItem(LOBBY_SAVE_KEY);
      if (raw === null || raw === "") return { saved: "", savedErr: "" };
      const v = Number(raw);
      // 站方自己也把髒值當 0（s$() main:37628-37634）⇒ 這裡不上牌，也不替站方修存檔。
      if (!Number.isFinite(v) || v <= 0) return { saved: "", savedErr: "" };
      return { saved: String(Math.floor(v)), savedErr: "" };
    } catch (e) {
      return { saved: "", savedErr: String((e && e.message) || e).slice(0, 16) };
    }
  }

  function lobbyWatch() {
    const now = Date.now();
    lobbyNet = readLobbyNet(lobbyNet);
    if (now - lobbySavedAt >= LOBBY_POLL_MS) {
      lobbySavedAt = now;
      const r = readLobbySaved();
      lobbyNet.saved = r.saved;
      lobbyNet.savedErr = r.savedErr;
    }
    return lobbyNet;
  }

  // 平常（大廳還捕不到）一位元組都不上皮；只用欄位與 id，不讀站方那行會翻語言的頂牌文字。
  function lobbyTag() {
    const o = lobbyNet;
    if (!o.ok) return "";
    if (o.err) return " 〔連線狀態讀不到〕";
    if (!o.net) return " 〔大廳連線：站方已收掉〕";
    if (o.status === "online") return ` 〔廳${o.lobby || "?"}·線${o.channel || "?"}〕`;
    if (o.status === "queue") return ` 〔廳${o.lobby || "?"}·排隊〕`;
    if (o.status === "full") return ` 〔全滿·${Math.ceil(o.fullLeft / 1000)}s 後站方自試〕`;
    if (o.status === "connecting") return ` 〔廳${o.lobby || "?"}·連線中〕`;
    if (o.status === "offline") return o.closed ? " 〔離線·站方不重連〕" : " 〔重連中〕";
    return ` 〔廳${o.lobby || "?"}·${o.raw || "其他"}〕`;
  }

  function lobbyDiagText() {
    const o = lobbyNet;
    if (!o.ok) return "";
    // 局內那支狀態路不長短碼，診斷行也走同一條界線：局內寫連線句子會把一鍵頁那顆尾鈕頂到折線下（版面探針實測 tools overflow 0→20）。
    const r = MOD.run;
    if (r && r.stats && r.player) return "";
    // 長句只留給「玩家得做點什麼」的那幾態；online／連線中／站方自己收線都是常態，短碼已經上牌，別把診斷行當日誌寫。
    if (o.err) return "；大廳連線：讀取異常（" + o.err + "）——站方那幾顆欄位可能改名了，讀不到就不猜，腳本照樣不碰連線";
    if (!o.net) return "";
    if (o.status === "online" || o.status === "connecting") return "";
    const sv = (o.saved ? "，站方存檔裡上次成功進入的廳是 " + o.saved : "") + (o.savedErr ? "，站方存檔讀不到（" + o.savedErr + "）" : "");
    if (o.status === "full") {
      // 「玩離線」是站方文案的說法（main:3502），程式面看得見的是 showStatus 把場上其他人清掉（clearOthers main:3507）；
      // 到點那支 timer 走 pickLobby（main:3357-3369）：只找到一個能進的廳才自己切，找到多個是開窗等人點，腳本不代點。
      return "；大廳連線：全部廳都滿，站方把場上其他人清掉，並每 " + Math.round(FULL_RETRY_MS / 1000) + " 秒自己再問一次（剩約 "
        + Math.ceil(o.fullLeft / 1000) + " 秒）；到點若有多個空廳會開窗等你點——這條 timer 是站方的，腳本不另排一份、也不代點" + sv;
    }
    if (o.status === "offline") {
      if (!o.closed) return "";
      return "；大廳連線：站方已住手不重連（全滿、同網帳號閘、或你按過離線都會）；同網最多 3 個帳號、要等其中一個離開滿 5 分鐘，"
        + "或前一個帳號進過未滿 10 分鐘——這是站方的規則，腳本只報不繞" + sv;
    }
    if (o.status === "queue") {
      return "；大廳連線：站方把你排在廣場隊伍裡，排位數字只寫在那行會翻語言的頂牌文案，腳本不比對文案所以不複製那個數" + sv;
    }
    return "；大廳連線：站方回報了我們不認識的狀態「" + (o.raw || "?") + "」（廳 " + (o.lobby || "?") + "／頻道 "
      + (o.channel || "?") + "）——這通常是站方改了狀態名，腳本照樣不動它" + sv;
  }

  // ---- v1.4.43〔戰後整理〕自動穿高 GS 裝備＋自動賣出（只呼叫站方直接掛的 onclick，不產生非信任事件）----
  // 站方角色面板（#lobby-char 的 onclick 開啟）每一格的候選清單已按 GS 由高到低排好，比身上高的在 GS 旁標 <i class="up">；
  // 「裝備」鈕是 .cand-eq（onclick 只用到 stopPropagation），可交易的裝備會先跳「裝備後綁定帳號」確認窗，身上那件有卡時再跳移卡窗（主要鈕＝移卡）。
  // 賣出走礦石商人 NPC vendor 的 #shop：#shop-quality 的 [data-q] 是站方「標記這個品質全部」鈕（再按一次會取消，所以只按沒亮的），
  // 站方自己跳過有人穿著與上鎖保護的；#shop-sell-btn 按下後跳確認窗。這幾顆都是 panel.click（＝control.onclick）綁的。
  const GEAR_SLOTS = ["weapon", "shield", "armor", "garment", "shoes", "head_top", "head_mid", "head_low", "acc1", "acc2"];
  const SELL_Q_NAMES = ["普通（白）", "優良（綠）", "稀有（藍）", "史詩（紫）", "傳說（橘）", "聖物"];
  const GEAR_STEP_MS = 280;
  const GEAR_PHASE_MS = 15000;
  const GEAR_DLG_MS = 4000;
  let gearJob = { manual: false, runs: 0, due: false, phase: "idle", at: 0, last: 0, slot: 0, step: 0, tries: 0, dlgAt: 0, sawOver: false, equipped: 0, marked: 0, sold: 0, note: "尚未執行" };

  function sellLimit() {
    const v = parseInt(String(MOD.mods.autoSellQ), 10);
    return Number.isInteger(v) && v >= 0 && v <= 5 ? v : -1;
  }
  // v1.6.2〔賣物分階〕勾了哪幾階就只賣那幾階（站方賣出頁的 Tier 篩選鈕 #shop-tiers [data-t]）；都沒勾＝不分階。
  function sellTierSet() { return new Set(String(MOD.mods.sellTiers || "").split(/[,\s]+/).filter((x) => /^\d+$/.test(x)).map(Number)); }
  function tierRow() {
    const box = el("div", { class: "svm-skills" });
    const draw = () => {
      box.innerHTML = "";
      box.append(el("div", { class: "svm-grp", text: "只賣這幾階（都不勾＝全部階）" }));
      const s = sellTierSet();
      for (const t of [1, 2, 3, 4]) {
        const b = el("button", { type: "button", class: s.has(t) ? "svm-skill on" : "svm-skill", text: "T" + t });
        b.addEventListener("click", () => { const x = sellTierSet(); x.has(t) ? x.delete(t) : x.add(t); MOD.mods.sellTiers = [...x].sort().join(","); saveCfg(); draw(); });
        box.append(b);
      }
    };
    draw();
    return box;
  }
  function sellEveryN() { const n = parseInt(String(MOD.mods.sellEvery), 10); return n > 0 ? n : 1; }
  function gearWanted() { return !!MOD.mods.autoEquip || sellLimit() >= 0; }
  function gearBusy() { return gearJob.phase !== "idle"; }
  function gearGo(phase, now) { gearJob.phase = phase; gearJob.at = now; gearJob.last = 0; gearJob.tries = 0; gearJob.step = 0; }
  function gearDone(note) { gearJob.phase = "idle"; gearJob.note = note; gearJob.at = Date.now(); }
  function gearAbort(why) {
    try { if (shown("shop")) press("shop-close"); } catch (_) {}
    try { if (shown("charpanel")) press("cp-back"); } catch (_) {}
    gearDone("中止：" + why);
  }
  // .cand-eq 的處理器第一行是 le.stopPropagation()，沒帶參數會拋錯；只給它用到的那個方法，不偽造事件類別。
  function callBtnHandler(n) {
    if (!n || n.disabled || typeof n.onclick !== "function") return false;
    try { n.onclick({ stopPropagation() {}, preventDefault() {} }); noteSynth("onclick", pressLabel(n)); return true; } catch (_) { return false; }
  }
  function dialogPrimary() {
    if (!shown("npc-dialog")) return null;
    return npcButtons().find(isPrimaryBtn) || null;
  }
  // 清單最上面、沒被別的角色穿著的那件：有 ▲ 才算升級（站方已排序，第一件沒 ▲ 就沒有更好的）。
  // v1.6.0：武器欄若這隻職業設了固定類型，只換「認得是那個類型」的候選（類型從獎勵牌的圖示學來；認不得的不碰）。
  // v1.6.3：武器欄照〔裝備〕頁的模式——不限＝站方清單本來就只列這職業能用的；固定＝只換那個種類，
  // 身上那把不是那個種類時，直接換成清單裡最高 GS 的那個種類（不用等 ▲）；不換武器＝跳過武器欄。
  function bestUpgrade(slot) {
    const list = document.getElementById("cp-eq-list");
    if (!list) return null;
    const rec = slot === "weapon" ? weapRec(jobOf(MOD.run)) : null;
    const fixed = rec && rec.mode === "fixed" ? rec.fixed || "" : "";
    if (rec && rec.mode === "keep") return null;
    let wornT = "";
    if (fixed) wornT = wtypeOfImg(document.querySelector("#cp-eq-current img"));
    const typeOf = (c) => {
      const img = c.querySelector(".ico img");
      return wtypeOfImg(img) || (img ? iconType[String(img.getAttribute("src") || "")] || "" : "");
    };
    for (const c of list.querySelectorAll(".cand")) {
      if (c.classList.contains("worn")) continue;
      const up = c.querySelector(".gs i.up");
      const btn = c.querySelector(".cand-eq");
      if (!btn) continue;
      if (fixed) {
        const t = typeOf(c);
        if (t !== fixed && t !== WT_ZH[fixed] && WT_ZH[t] !== fixed) continue;
        if (!up && wornT === fixed) return null;           // 已經是這個種類、而且沒有更好的
        return { btn, gain: up ? parseInt(String(up.textContent || "").replace(/\D/g, ""), 10) || 0 : 0, swap: !up };
      }
      if (!up) return null;
      return { btn, gain: parseInt(String(up.textContent || "").replace(/\D/g, ""), 10) || 0 };
    }
    return null;
  }
  // 雙手武器（站方在目前裝備框掛 .two-hand-tag）或這職業只會拿雙手武器時，盾牌欄跳過——穿盾會把雙手武器卸下。
  function shieldBlocked() {
    if (!MOD.mods.noShield2H) return "";
    if (gearJob.twoHand) return "雙手武器";
    const rec = weapRec(jobOf(MOD.run));
    if (rec && rec.mode === "fixed" && TWO_HAND.has(rec.fixed)) return "固定雙手武器";
    const ts = jobWeaponTypes((jobOf(MOD.run) || {}).id);
    if (ts.length && ts.every((t) => TWO_HAND.has(t))) return "這職業只用雙手武器";
    return "";
  }

  function tickGear() {
    const now = Date.now();
    const over = shown("gameover");
    if (over && !gearJob.sawOver && gearWanted()) { gearJob.due = true; gearJob.runs += 1; }
    gearJob.sawOver = over;
    if (!gearWanted()) { if (gearBusy()) gearAbort("兩個開關都關了"); gearJob.due = false; return; }
    // v1.6.16：世界王快開戰（或正在前往）時戰後整理（換裝、賣物）先不做；做到一半也先收掉，等世界王回來再補（due 保留）。
    if (wbHold(now)) { if (gearBusy()) { gearAbort("世界王快開戰，先去打王"); gearJob.due = true; } return; }
    if (!gearBusy()) {
      if (!gearJob.due) return;
      if (!inLobby() || loadingBusy(now) || shown("npc-dialog") || shown("shop") || shown("charpanel") || shown("stages")) { gearJob.at = now; return; }
      if (now - gearJob.at < 1500) return;          // 剛回大廳先讓站方把場景與存檔落地
      gearJob.due = false; gearJob.equipped = 0; gearJob.marked = 0; gearJob.sold = 0;
      gearJob.sellNow = sellLimit() >= 0 && (gearJob.manual || gearJob.runs >= sellEveryN());
      gearJob.tierDone = false; gearJob.tierSteps = 0; gearJob.twoHand = false; gearJob.shieldSkip = "";
      try { loadGameDb(); } catch (_) {}
      gearJob.manual = false;
      if (!MOD.mods.autoEquip && !gearJob.sellNow) { gearJob.note = "賣出等滿 " + sellEveryN() + " 場（目前 " + gearJob.runs + "）"; return; }
      gearGo(MOD.mods.autoEquip ? "eq-open" : "sell-open", now);
    }
    if (now - gearJob.at > GEAR_PHASE_MS) return gearAbort(gearJob.phase + " 逾時");
    if (now - gearJob.last < GEAR_STEP_MS) return;
    gearJob.last = now;
    const lim = sellLimit();
    switch (gearJob.phase) {
      case "eq-open": {
        if (shown("charpanel")) return gearGo("eq-slot", now);
        if (gearJob.tries >= 3) return gearAbort("角色面板打不開");
        if (gearJob.tries === 0 || now - gearJob.at > 2500 * gearJob.tries) { gearJob.tries += 1; if (!press("lobby-char")) return gearAbort("找不到站方〔角色〕鈕（#lobby-char）"); }
        return;
      }
      case "eq-slot": {
        if (!shown("charpanel")) return gearAbort("角色面板被關掉了");
        if (shown("npc-dialog")) {
          // 只代按「我們剛按過裝備」帶出來的那張（綁定確認或移卡），別的窗交給玩家。
          if (gearJob.dlgAt && now - gearJob.dlgAt < GEAR_DLG_MS) { const p = dialogPrimary(); if (p && press(p)) gearJob.dlgAt = now; }
          return;
        }
        if (gearJob.slot >= GEAR_SLOTS.length) return gearGo("eq-close", now);
        const slot = GEAR_SLOTS[gearJob.slot];
        const sl = document.querySelector('#charpanel .equip-slot[data-slot="' + slot + '"]');
        if (!sl) { gearJob.slot += 1; gearJob.step = 0; return; }
        if (slot === "shield" && shieldBlocked()) { gearJob.shieldSkip = shieldBlocked(); gearJob.slot += 1; gearJob.step = 0; return; }
        if (gearJob.step === 0) { if (!sl.classList.contains("sel")) press(sl); gearJob.step = 1; return; }
        const best = gearJob.step <= 3 ? bestUpgrade(slot) : null;
        if (best && callBtnHandler(best.btn)) { gearJob.dlgAt = now; gearJob.equipped += 1; gearJob.step += 1; gearJob.at = now; gearJob.note = "穿上 " + slot + (best.swap ? "（換成固定種類）" : "（GS +" + best.gain + "）"); return; }
        if (slot === "weapon") gearJob.twoHand = !!document.querySelector("#cp-eq-current .two-hand-tag");
        gearJob.slot += 1; gearJob.step = 0; gearJob.at = now;
        return;
      }
      case "eq-close": {
        if (shown("charpanel")) { if (gearJob.tries >= 3) return gearAbort("返回鈕按不動"); gearJob.tries += 1; press("cp-back"); return; }
        if (!inLobby()) return;                      // 站方返回時會重進大廳，等它落地
        return gearJob.sellNow ? gearGo("sell-open", now) : gearDone("穿裝完成：換上 " + gearJob.equipped + " 件" + (lim >= 0 ? "（賣出等滿 " + sellEveryN() + " 場，目前 " + gearJob.runs + "）" : ""));
      }
      case "sell-open": {
        if (shown("shop")) return gearGo("sell-mark", now);
        if (!inLobby()) return;
        if (gearJob.tries >= 3) return gearAbort("礦石商人的商店打不開");
        if (gearJob.tries === 0 || now - gearJob.at > 2500 * gearJob.tries) {
          gearJob.tries += 1;
          const npc = lobbyNpc("vendor");
          if (!npc) return gearAbort("大廳找不到礦石商人（大廳實例沒捕到時無法自動開店）");
          try { npc.onTalk(); } catch (_) { return gearAbort("跟礦石商人對話失敗"); }
        }
        return;
      }
      case "sell-mark": {
        if (!shown("shop")) return gearAbort("商店被關掉了");
        const allType = document.querySelector('#shop-filters [data-f="all"]');
        if (allType && !allType.classList.contains("active") && !allType.disabled && gearJob.tries === 0) { gearJob.tries = 1; press(allType); return; }
        // 先調 Tier 篩選：要的階打開、不要的關掉；一次按一顆，等站方重畫再看下一顆。
        const wantT = sellTierSet();
        if (wantT.size && !gearJob.tierDone) {
          const tchips = Array.from(document.querySelectorAll("#shop-tiers [data-t]"));
          const wrong = tchips.find((c) => wantT.has(Number(c.dataset.t)) !== c.classList.contains("active"));
          if (wrong && (gearJob.tierSteps || 0) < 10) { gearJob.tierSteps = (gearJob.tierSteps || 0) + 1; press(wrong); return; }
          gearJob.tierDone = true;
          // 一顆要的階都沒有 ⇒ 站方把「沒選任何階」當成全部，這時不能按品質鈕
          if (!tchips.some((c) => c.classList.contains("active"))) return gearGo("sell-close", now);
        }
        const chips = Array.from(document.querySelectorAll("#shop-quality [data-q]")).filter((c) => /^\d+$/.test(c.dataset.q || "") && Number(c.dataset.q) <= lim);
        const next = chips.find((c) => !c.disabled && !c.classList.contains("active"));
        if (next && gearJob.step < 8) { gearJob.step += 1; if (press(next)) gearJob.marked += 1; return; }
        const sell = document.getElementById("shop-sell-btn");
        if (!sell || sell.disabled) return gearGo("sell-close", now);
        if (!press(sell)) return gearAbort("賣出鈕按不動");
        gearJob.dlgAt = now;
        return gearGo("sell-confirm", now);
      }
      case "sell-confirm": {
        const p = dialogPrimary();
        if (p) { if (press(p)) { gearJob.sold += 1; return gearGo("sell-wait", now); } return gearAbort("確認窗按不動"); }
        if (now - gearJob.at > 3000) return gearGo("sell-close", now);
        return;
      }
      case "sell-wait": {
        const sell = document.getElementById("shop-sell-btn");
        if ((sell && sell.disabled) || now - gearJob.at > 5000) return gearGo("sell-close", now);
        return;
      }
      case "sell-close": {
        if (shown("shop")) { if (gearJob.tries >= 3) return gearAbort("商店關不掉"); gearJob.tries += 1; press("shop-close"); return; }
        gearJob.runs = 0;
        return gearDone((MOD.mods.autoEquip ? "換上 " + gearJob.equipped + " 件；" : "") + (gearJob.sold ? "已賣出 " + SELL_Q_NAMES[lim] + "以下" + (sellTierSet().size ? "（T" + [...sellTierSet()].sort().join("、T") + "）" : "") : "沒有可賣的"));
      }
      default: return gearAbort("未知狀態 " + gearJob.phase);
    }
  }

  function gearDiagText() {
    if (!gearWanted() && gearJob.note === "尚未執行") return "";
    return "；戰後整理：" + (gearBusy() ? "進行中（" + gearJob.phase + "）" : gearJob.due ? "等回大廳" : gearJob.note);
  }
  function speedDiagText() {
    const g = Number(MOD.mods.gameSpeed);
    return g > 1 ? "；遊戲速度 x" + g.toFixed(1) + "：站方伺服器用真實時間核對這一局，太快就以 runTooFast 拒收戰利品——倍速只適合不在意獎勵的練功，要拿獎勵請調回 x1" : "";
  }

  // v1.4.44：「未完成的一局」獨立處理——舊版只寫在 tickFarm 裡，沒開自動刷關時（只開自動進場、或手動玩）窗跳出來沒人按，
  // 自動進場還會因為「站方對話窗未處理」整條停住，看起來就像這個選項失效。現在每一輪都先看一次，政策照舊只認白名單兩個值。
  // v1.4.50：轉場載入防連發。loadingSeenAt＝最後一次看到站方 #loading 可見；HUD 連續可見 10 秒才算「真的進到局內」。
  const LOAD_SETTLE_MS = 5000;
  const RESUME_GAP_MS = 20000;
  const RESUME_TRY_MAX = 3;
  let loadingSeenAt = 0, hudSince = 0, resumeLastAt = 0, resumeTries = 0;
  function loadWatch(now) {
    if (shown("loading")) loadingSeenAt = now;
    if (shown("hud") && !inLobby()) { if (!hudSince) hudSince = now; if (now - hudSince > 10000) resumeTries = 0; }
    else hudSince = 0;
  }
  function loadingBusy(now) { return shown("loading") || (loadingSeenAt && now - loadingSeenAt < LOAD_SETTLE_MS); }
  // v1.6.8〔進場鎖〕Rift 按下出發後，站方的載入進度條不一定是 #loading，大廳畫面還留著 ⇒ 舊版以為沒進場又去找隊長選關，重複進關。
  // 按下難度確認／開始那一刻上鎖：直到真的進到局內（HUD 出現且不在大廳），或出現結算畫面，或 60 秒逾時，才放行下一輪選關。
  const ENTER_LOCK_MS = 60000;
  let enterLockAt = 0;
  function enterLock(now) { enterLockAt = now; }
  function enterLocked(now) {
    if (!enterLockAt) return false;
    if ((shown("hud") && !inLobby()) || shown("gameover") || now - enterLockAt > ENTER_LOCK_MS) { enterLockAt = 0; return false; }
    return true;
  }
  function resumeDiagText() {
    return resumeTries >= RESUME_TRY_MAX ? "；未完成的一局：已連按 " + resumeTries + " 次繼續都沒進到局內，停止代按（請手動處理那張窗；進到局內 10 秒後自動恢復）" : "";
  }

  function handleResume(now) {
    if (!shown("npc-dialog")) return false;
    if (loadingBusy(now)) return true;
      const rz = resumeDialog();
      if (rz) {
        // v1.6.35：世界王要開打時，離開關卡走的是站方「離開到選單」⇒ 站方把那局存成「未完成的一局」，回大廳立刻問要不要繼續。
        // 這時按「繼續」會回到原關卡（站方 WV() 還會順手 disarmWorldBossRun），所以世界王這段一律按「捨棄」（站方照樣結算已拿到的經驗與掉落）。
        const wbLeave = wbLeaving(now);
        const choice = wbLeave ? "discard" : MOD.mods.resumeChoice;
        // 只有明確白名單的兩個政策才會按下去；預設與任何髒值都當作「交給我處理」——
        // 捨棄會送出結算、救不回來，判準寬一點都不能放。
        if (choice !== "continue" && choice !== "discard") {
          farmPhase = "waiting";
          farmNote = "遇到「未完成的一局」：政策是交給我處理，腳本不代按";
          return true;
        }
        if (choice === "continue") {
          if (resumeTries >= RESUME_TRY_MAX) {
            // v1.6.33：使用者要「沒異常就繼續；關卡有異常才放棄」。連按 3 次繼續都進不去＝那一局有問題（伺服器不收、存檔壞了），才改按捨棄一次。
            if (now - resumeLastAt < RESUME_GAP_MS) return true;
            if (press(rz.discard)) {
              resumeTries = 0; resumeHandled += 1; farmAt = now; resumeReceiptAt = now + RESUME_RECEIPT_MS;
              farmPhase = "waiting"; farmNote = "未完成的一局：連按 3 次繼續都進不去（那一局有異常），已改按捨棄";
            } else { farmPhase = "waiting"; farmNote = "未完成的一局：繼續進不去，捨棄也按不動，交給你處理"; }
            return true;
          }
          if (now - resumeLastAt < RESUME_GAP_MS) return true;
        }
        const go = choice === "discard" ? rz.discard : rz.keep;
        if (choice === "continue") { resumeLastAt = now; resumeTries += 1; }
        if (!press(go)) { farmNote = "未完成的一局按不動（站方可能已自己關窗）"; return true; }
        resumeHandled += 1;
        if (farmArmed()) farmDialogs += 1;
        farmAt = now;
        if (choice === "discard") {
          resumeReceiptAt = now + RESUME_RECEIPT_MS;
          farmPhase = "waiting";
          farmNote = wbLeave ? "世界王要開打：已放棄未完成的那一局，前往南門等世界王" : `已依政策捨棄那一局（第 ${resumeHandled} 次）：站方會結算掉，不可回復`;
          if (wbLeave) wb.note = farmNote;
        } else {
          farmPhase = "run";
          farmRetry = 0;   // 真的進到局內了 ⇒ 退避預算重新算
          farmNote = `已依政策繼續那一局（第 ${resumeHandled} 次）`;
        }
        // 站方沒反應（網路卡住、這一局已被另一台收掉）時不能一直重按同一張窗。
        if (farmDialogs >= 3) { farmPhase = "blocked"; farmNote = "連按 3 次「未完成的一局」都沒進場，停止交給你處理"; stampHalt(now, farmNote); }
        return true;
      }
      // 捨棄之後站方一定再彈一張單鈕收據窗（main:44493，只有「好的」），那是我們自己按出來的，
      // 所以只在這 20 秒的窗口裡、且真的只有 1 顆主要鈕時才順手關掉；超過窗口就交回下面的通用規則。
      // v1.6.33：「已捨棄本局」「未完成的一局（那一局已經結束／已結算）」這類只有一顆 OK 的通知窗，不管是誰按出來的都直接收掉，
      // 不然會一直擋在大廳（刷關、自動進場都停）。只認這幾個標題，其他單鈕窗照舊交給下面的通用規則。
      {
        const tt = String((document.getElementById("npc-name") || {}).textContent || "").trim();
        const one0 = resumeReceiptDialog();
        if (one0 && /已捨棄本局|已舍弃本局|Partida descartada|Run discarded|ランを破棄|未完成的一局|Partida a medias|Unfinished run|Partida inacabada|中断したラン/.test(tt)) {
          if (press(one0)) { resumeReceiptAt = 0; farmAt = now; farmNote = "已收掉「" + tt + "」通知"; }
          return true;
        }
      }
      if (resumeReceiptAt && now < resumeReceiptAt) {
        resumeReceiptAt = 0;
        const one = resumeReceiptDialog();
        if (one && press(one)) { farmPhase = "talk"; farmNote = "已關掉捨棄後的結算收據窗"; return true; }
      }
    return false;
  }

  // v1.4.49（取自 JERRY 版）：通關到頭時站方在結算畫面上再疊一張「未完待續」，只有一顆主要鈕（showDialog 的 Aceptar）。
  // 不比對文案：結算畫面可見＋對話窗恰好一顆主要鈕＋沒有輸入框＋不是難度窗，才代按；只在開著自動劇情或自動刷關時做。
  let storyEndAt = 0;
  function handleStoryEnd(now) {
    if (!(MOD.mods.autoStory || farmArmed())) return false;
    if (!shown("gameover") || !shown("npc-dialog")) return false;
    if (now - storyEndAt < 1500) return true;
    const text = document.getElementById("npc-text");
    if (text && (text.querySelector("input,select,textarea,button") || text.querySelector(".diff"))) return false;
    const btns = npcButtons();
    if (btns.length !== 1 || !isPrimaryBtn(btns[0])) return false;
    storyEndAt = now;
    if (press(btns[0])) { farmNote = "結算畫面上的單鈕公告（未完待續）已按掉"; return true; }
    return false;
  }

  // v1.6.2〔復活〕只有 ro.philforge.com 有：死亡結算畫面多一顆 #btn-revive（花 Kafra 點數，每局一次，站方 standaloneReviveOffer）。
  // 點數不夠時站方自己把鈕 disabled，這時照常結束；它的處理器不看事件，直接 onclick。
  function reviveOffer() {
    if (!MOD.mods.autoRevive || SITE.key !== "phil") return null;
    if (!shown("gameover")) return null;
    const b = document.getElementById("btn-revive");
    return b && !b.disabled ? b : null;
  }
  let reviveAt = 0, reviveNote = "";
  function tickRevive(now) {
    const b = reviveOffer();
    if (!b) return false;
    if (now - reviveAt < 1500) return true;
    reviveAt = now;
    if (press(b)) { reviveNote = "已按復活"; farmNote = "結算畫面有復活鈕，已按"; }
    return true;
  }

  // v1.6.7〔全白天〕三站同一套畫面系統（純畫面，不改任何數值、不碰伺服器）：
  //  ① 野外地圖（_fild、prontera_field、payon_field、festival）有 run.atmosphere：日夜循環 phase()＝(0.3＋time/300)%1，
  //     一輪 5 分鐘，phase<0.21 或 ≥0.86 是夜晚；外加天氣（陰天／霧／雨／暴風）會再壓暗。
  //     ⇒ 在這個實例上把 phase 釘在正午 0.53，天氣換成表裡最不暗的那一種。
  //  ② 洞窟／下水道／海底／螞蟻地獄／盧堤這類地圖有 run.gloom（暗幕＋玩家身邊一圈光）：
  //     站方自己就有 setOff(true)（野外時用的開關），開了就整片亮起來。
  //  關掉時把我們改過的還原（只還原我們自己動過的那幾個）。大廳不處理。
  const DAY_PHASE = 0.53;
  let dayAtm = null, dayGloom = null;
  function dayPhase() { return DAY_PHASE; }
  function tickFullDay() {
    const r = MOD.run && MOD.run.stats ? MOD.run : null;
    const on = !!MOD.mods.fullDay;
    const atm = r ? r.atmosphere : null;
    const gl = r ? r.gloom : null;
    if (dayAtm && (!on || dayAtm !== atm)) { try { if (dayAtm.phase === dayPhase) delete dayAtm.phase; } catch (_) {} dayAtm = null; }
    if (dayGloom && (!on || dayGloom !== gl)) { try { if (typeof dayGloom.setOff === "function" && !(r && r.outdoors)) dayGloom.setOff(false); } catch (_) {} dayGloom = null; }
    if (!on || !r) return;
    if (atm && typeof atm.phase === "function") {
      if (atm.phase !== dayPhase) { atm.phase = dayPhase; dayAtm = atm; }
      try {
        const tbl = atm.table && typeof atm.table === "object" ? atm.table : null;
        let best = "clear";
        if (tbl) { let d = 9; for (const [k, v] of Object.entries(tbl)) if (v && typeof v.dark === "number" && v.dark + (v.fog || 0) * 0.5 < d) { d = v.dark + (v.fog || 0) * 0.5; best = k; } }
        if (atm.weather !== best && (!tbl || tbl[best])) { atm.weather = best; }
        if (typeof atm.weatherLeft === "number" && atm.weatherLeft < 60) atm.weatherLeft = 600;
      } catch (_) {}
    }
    if (gl && typeof gl.setOff === "function" && !gl.off) { try { gl.setOff(true); dayGloom = gl; } catch (_) {} }
  }

  // v1.6.14〔世界王排程〕實際流程（philforge）：噴泉廣場上方「南門組隊聊天」(#lobby-town) 進南門 → 南門最上方「特殊副本」NPC（id event）
  // → 面板裡蟻后卡 → 站方查詢：.wb-availability[data-state]＝live（戰鬥中）／waiting（等待開戰，文字「下次出現 12/20 09:00 · 台灣時間」）。
  // 讀到下次開戰時間後記下來；到「開戰前 N 分鐘」：在關卡裡就先離開這一局（站方暫停選單的「儲存並返回」btn-quit），回到大廳就進南門找 NPC，
  // 開戰（出發鈕解鎖）就出發。等待期間遠征刷關暫停。進世界王那一局腳本全停（防洗分），出發後 25 分鐘內不再重複前往。
  const WB_POLL_MS = 120000;
  let wbPlazaGateUntil = 0;
  const WB_GATE_ONLY = /南門限定|南门限定|South Gate|Puerta Sur|Portão Sul/;
  let wb = { phase: "idle", where: "", at: 0, lastPoll: 0, note: "", nextAt: 0, nextBy: {}, mode: "dungeon", quitAt: 0, skipUntil: 0, peek: false, offline: 0, retryAt: 0 };
  // v1.6.16〔卡普拉卡匠·卡片升階〕Rift 限定：大廳 NPC「卡普拉卡匠」（id card-upgrade）→ 站方 coffeeOpenCardUpgrade() 開 #coffee-card-upgrade。
  // 每次升階都是站方伺服器判定（POST op cardUpgrade，扣卡普拉點數＋材料卡，依成功率），腳本只按站方自己的鈕：
  //   勾「只看有材料」→ 點一張卡 → 讀「本次升階 a → b」「卡普拉點數 花費 / 持有」→ 按「升階」→ 確認窗按主鈕 → 等站方結算完（關閉鈕解鎖）→ 下一次。
  // 停止條件：這張卡下一階超過目標階級、材料／點數不夠（站方把升階鈕鎖住）、扣完會低於保留點數、本輪達上限 100 次、或你按停止。
  const CU_MAX = 100;
  const cardJob = { phase: "idle", at: 0, cur: "", done: new Set(), attempts: 0, ok: 0, note: "", lastAuto: 0, msg: "" };
  function cuDlg() { return document.getElementById("coffee-card-upgrade"); }
  function cuOpen() { const d = cuDlg(); return !!(d && !d.classList.contains("hidden")); }
  function cuQ(sel) { const d = cuDlg(); return d ? d.querySelector(sel) : null; }
  function cuBusy() { const c = cuQ(".coffee-upgrade-close"); return !!(c && c.disabled); }
  function cuNum(t) {
    const s = String(t || "").replace(/,/g, "").trim();
    const m = /([\d.]+)\s*(萬|万|k|K|m|M)?/.exec(s);
    if (!m) return NaN;
    let n = Number(m[1]);
    if (m[2] === "萬" || m[2] === "万") n *= 10000; else if (m[2] === "k" || m[2] === "K") n *= 1000; else if (m[2] === "m" || m[2] === "M") n *= 1e6;
    return n;
  }
  function cuTerms() {
    const t = String((cuQ(".coffee-upgrade-terms") || {}).textContent || "");
    const r = /本次升階\s*(\d+)\s*→\s*(\d+)/.exec(t) || /This upgrade\s*(\d+)\s*→\s*(\d+)/.exec(t);
    const k = /(?:卡普拉點數|Kafra points)\s*([^\/\n]+?)\s*\/\s*([^\n本基材保無還點A-Za-z]+)/.exec(t);
    return { from: r ? Number(r[1]) : NaN, to: r ? Number(r[2]) : NaN, cost: k ? cuNum(k[1]) : NaN, have: k ? cuNum(k[2]) : NaN, raw: t };
  }
  function cuWanted(now) {
    const due = SITE.key === "rift" && !!MOD.mods.cuAuto && cardJob.phase === "idle" && now - cardJob.lastAuto >= 15 * 60000
      && inLobby() && !enterLocked(now) && !wbHold(now) && !!lobbyNpc("card-upgrade");
    if (!due) { cardJob.wantSince = 0; return false; }
    if (!cardJob.wantSince) cardJob.wantSince = now;
    // 2 分鐘內還是開不了（例如自己開著角色面板）就這一輪跳過，免得刷關被一直擋著。
    if (now - cardJob.wantSince > 120000) { cardJob.wantSince = 0; cardJob.lastAuto = now; cardJob.note = "卡片升階：等了 2 分鐘大廳都不閒，這輪跳過"; return false; }
    return true;
  }
  function cuStart(manual) {
    if (SITE.key !== "rift" || cardJob.phase !== "idle") return false;
    Object.assign(cardJob, { phase: "open", at: Date.now(), cur: "", done: new Set(), attempts: 0, ok: 0, manual: !!manual, msg: "" });
    cardJob.note = "前往卡普拉卡匠";
    return true;
  }
  function cuFinish(why) {
    const c = cuQ(".coffee-upgrade-close");
    if (cuOpen() && c && !c.disabled) press(c);
    cardJob.phase = "idle"; cardJob.lastAuto = Date.now();
    cardJob.note = "卡片升階：" + why + "（升階 " + cardJob.attempts + " 次，成功 " + cardJob.ok + " 次）";
  }
  function tickCardJob(now) {
    if (SITE.key !== "rift") return false;
    if (cardJob.phase === "idle") {
      if (!MOD.mods.cuAuto || now - cardJob.lastAuto < 15 * 60000) return false;
      if (typeof lobbyIdle === "function" && !lobbyIdle(now)) return false;
      // v1.6.30：刷關剛按了出發（還在等難度確認或載入）就不要開卡匠面板，不然關卡載進來時面板還開著、升階和關卡同時在跑。
      if (enterLocked(now) || farmPhase === "confirm" || farmPhase === "talk") return false;
      if (wbHold(now)) return false;
      if (!lobbyNpc("card-upgrade")) return false;
      cuStart(false);
    }
    if (wbHold(now) && !cuBusy()) { cuFinish("世界王快開戰，先停"); return false; }
    if (now - cardJob.at < 600) return true;
    cardJob.at = now;
    if (cardJob.phase === "open") {
      if (cuOpen()) {
        const f = cuQ(".coffee-upgrade-show");
        if (f && f.getAttribute("aria-pressed") !== "true") press(f);
        cardJob.phase = "pick"; cardJob.openAt = now; return true;
      }
      if (cardJob.openTry && now - cardJob.openTry > 6000) { cuFinish("打不開卡匠面板"); return false; }
      if (!cardJob.openTry) {
        const npc = lobbyNpc("card-upgrade");
        if (!npc) { cuFinish("大廳找不到卡普拉卡匠"); return false; }
        try { npc.onTalk(); } catch (_) { cuFinish("卡匠對話失敗"); return false; }
        cardJob.openTry = now;
      }
      return true;
    }
    if (!cuOpen()) { cardJob.openTry = 0; cuFinish("面板被關掉了"); return false; }
    if (cardJob.phase === "confirm") {
      const b = dialogPrimary();
      if (b && press(b)) { cardJob.phase = "wait"; cardJob.waitAt = now; return true; }
      if (now - cardJob.confirmAt > 3000) cardJob.phase = "pick";
      return true;
    }
    if (cardJob.phase === "wait") {
      if (cuBusy() || now - cardJob.waitAt < 1200) return true;
      const msg = String((cuQ(".coffee-upgrade-result") || {}).textContent || "").trim();
      cardJob.msg = msg;
      if (cardJob.batch) {
        // 站方一鍵合成跑完會寫「合成 N 次，成功 M 次，失敗 K 次；消耗卡片…；原因」。這張卡交給站方升到目標或材料用完，做完就換下一張。
        cardJob.batch = false;
        const m = /合成\s*(\d+)\s*次[^\d]*成功\s*(\d+)/.exec(msg) || /Attempts:\s*(\d+)[^\d]*successes:\s*(\d+)/.exec(msg);
        if (m) { cardJob.attempts += Number(m[1]); cardJob.ok += Number(m[2]); }
        cardJob.done.add(cardJob.cur); cardJob.cur = "";
        cardJob.note = "一鍵合成：" + (msg.slice(0, 60) || "完成");
        cardJob.phase = "pick";
        return true;
      }
      cardJob.attempts += 1;
      if (/成功|succeeded/.test(msg)) cardJob.ok += 1;
      if (/不足|無法|Insufficient|Could not/.test(msg)) cardJob.done.add(cardJob.cur);
      cardJob.phase = "pick";
      return true;
    }
    // pick
    if (cuBusy()) return true;
    if (cardJob.attempts >= CU_MAX) { cuFinish("本輪已達 " + CU_MAX + " 次上限"); return false; }
    const confirm = cuQ(".coffee-upgrade-confirm");
    if (confirm && /恢復上次結果|Recover last result/.test(String(confirm.textContent || ""))) {
      if (press(confirm)) { cardJob.phase = "wait"; cardJob.waitAt = now; cardJob.note = "恢復上次未確認的結果"; }
      return true;
    }
    const cards = Array.from(document.querySelectorAll("#coffee-card-upgrade .coffee-upgrade-cards .sock-card")).filter((c) => !c.disabled && !cardJob.done.has(String(c.dataset.card)));
    if (!cards.length) { cuFinish("沒有可以再升的卡"); return false; }
    const sel = cards.find((c) => c.classList.contains("sel"));
    const target = cardJob.cur && cards.find((c) => String(c.dataset.card) === cardJob.cur) ? cards.find((c) => String(c.dataset.card) === cardJob.cur) : (sel || cards[0]);
    if (!target.classList.contains("sel")) { press(target); cardJob.cur = String(target.dataset.card); return true; }
    cardJob.cur = String(target.dataset.card);
    const name = String((target.querySelector("b") || {}).textContent || "").trim();
    // v1.6.47：使用者要求只留開關 ⇒ 一律升到最高（4 階）、不保留點數；有「一鍵合成」就用它，沒有才按「升階」。
    const goal = 4;
    const reserve = 0;
    const t = cuTerms();
    if (!Number.isFinite(t.to) || t.to > goal) { cardJob.done.add(cardJob.cur); cardJob.cur = ""; return true; }
    if (!confirm || confirm.disabled) { cardJob.done.add(cardJob.cur); cardJob.cur = ""; return true; }   // 材料或點數不夠：站方已鎖鈕
    if (Number.isFinite(t.have) && Number.isFinite(t.cost) && t.have - t.cost < reserve) { cuFinish("再升會低於保留的卡普拉點數"); return false; }
    // v1.6.30〔一鍵合成〕站方卡匠面板有「目標階級＋一鍵合成」（executeBatch：逐次呼叫同一個升階入口，到目標或材料／點數不足就停，一批最多 20 次）。
    // 選「一鍵合成」且沒設保留點數時就用它（站方的一鍵不會看我們的保留點數，所以有設保留時改回一次一階、每次先檢查）。
    const bb = cuQ(".coffee-upgrade-batch"), tsel = cuQ(".coffee-upgrade-target");
    if (bb && !bb.disabled && tsel) {
      const opts = Array.from(tsel.options || []).map((o) => Number(o.value)).filter(Number.isFinite);
      const g = opts.length ? opts.filter((v) => v <= goal).sort((a, b) => b - a)[0] : goal;
      if (g == null || (Number.isFinite(t.to) && g < t.to)) { cardJob.done.add(cardJob.cur); cardJob.cur = ""; return true; }
      try { tsel.value = String(g); } catch (_) {}
      if (press(bb)) { cardJob.batch = true; cardJob.phase = "confirm"; cardJob.confirmAt = now; cardJob.note = "一鍵合成 " + name + "（目標 " + g + " 階）"; }
      return true;
    }
    if (press(confirm)) { cardJob.phase = "confirm"; cardJob.confirmAt = now; cardJob.note = "升階 " + name + "（" + t.from + "→" + t.to + " 階）"; }
    return true;
  }

  // v1.6.18〔選頻道〕三站共用的「選擇頻道／選擇大廳」窗（站方 pickLobby()：#npc-text .lb-pick 裡一排 [data-lb] 按鈕，按了就 switchLobby）。
  // 斷線重連、頻道滿了被踢回來都會跳這張窗，沒人按就一直停在大廳（自動進場、刷關全卡住）。
  // 隨機＝從「暢通／活躍」裡隨機挑一個（Rift 的 ch-idle／ch-busy；philforge／fun 的狀態字不是滿／擁擠），沒有才從所有能按的裡挑；
  // 推薦＝站方標「推薦」那列（ch-best），沒有就第一個暢通的；上次＝站方標「上次進入」那列，沒有就隨機。已滿、停用（disabled）的一律不按。
  const chanPick = { seenAt: 0, lastAt: 0, note: "" };
  function tickChannelPick(now) {
    const mode = String(MOD.mods.autoChannel || "off");
    const box = mode !== "off" && shown("npc-dialog") ? document.querySelector("#npc-text .lb-pick") : null;
    if (!box) { chanPick.seenAt = 0; return false; }
    if (!chanPick.seenAt) chanPick.seenAt = now;
    if (now - chanPick.seenAt < 900 || now - chanPick.lastAt < 4000) return true;
    const rows = Array.from(box.querySelectorAll("[data-lb]")).filter((b) => !b.disabled && !b.classList.contains("full"));
    if (!rows.length) { chanPick.note = "頻道全滿，等站方排隊"; return true; }
    const crowded = (b) => b.classList.contains("ch-crowded") || b.classList.contains("ch-queue") || /full|crowded|lleno|滿|擁擠|拥挤/i.test(String((b.querySelector("small") || {}).className || "") + String((b.querySelector("small") || {}).textContent || ""));
    const calm = rows.filter((b) => !crowded(b));
    const pool = calm.length ? calm : rows;
    let pick = null;
    if (mode === "best") pick = rows.find((b) => b.classList.contains("ch-best")) || pool[0];
    else if (mode === "last") pick = rows.find((b) => b.querySelector("em") || b.classList.contains("me"));
    if (!pick) pick = pool[Math.floor(Math.random() * pool.length)];
    const label = String((pick.querySelector("b") || pick).textContent || "").trim();
    if (press(pick)) { chanPick.lastAt = now; chanPick.note = "已自動選頻道：" + label; notePick("頻道", mode, label); }
    return true;
  }

  // v1.6.20〔結算〕刷關沒有目標時（例：遠征關卡選「不選擇關卡」又沒勾節慶／聖誕，狀態列顯示「刷關未開」），
  // 舊版整個刷關流程不跑 ⇒ 連「返回角色」都沒人按，自己打完一局就卡在結算畫面。
  // 現在只要開著「自動進場」或「遠征自動刷關」，結算畫面停 2.5 秒後一律按返回（只收掉已經結束的這一局，不會開新局）。
  const settleOnly = { at: 0, last: 0 };
  function tickSettleOnly(now) {
    if (!shown("gameover")) { settleOnly.at = 0; return; }
    if (farmArmed() && licOk()) return;   // 有目標時交給 tickFarm 那一段
    const m = MOD.mods;
    if (!m.autoEnter && !m.farmExpedition) return;
    if (wbBusy() || gearBusy() || reviveOffer()) return;
    if (document.getElementById("go-floor-next")) return;   // 無盡塔交給推關
    if (!settleOnly.at) settleOnly.at = now;
    if (now - settleOnly.at < FARM_SETTLE_MS || now - settleOnly.last < 3000) return;
    if (press(document.getElementById("btn-restart"))) { settleOnly.last = now; farmNote = "結算完自動返回（目前沒有要刷的目標：" + expModeText() + "）"; }
  }

  // ==== v1.6.42〔世界王看站方公告〕南門的 #town-wb-ticker（站方 mountWorldBossTicker，只在南門）：
  // 開戰前 15 分鐘內寫「世界王蟻后將於 HH:MM 出現 · 剩 m:ss」、開打中寫「世界王蟻后出現中！」，另有「即將關閉／時段調整／已取消」。
  // 公告列是空的＝站方說「接下來 15 分鐘沒有世界王」（WORLD_BOSS_NOTICE_MINUTES=15）。固定時段只當後備，看得到公告就以公告為準。
  // v1.6.45：Phil 拆成兩場（站方 BOSS_MODES）：「副本王」dungeon＝整點、特殊副本卡 ant_nest；「世界王」world＝每小時 30 分、卡 shared_boss（多人同圖）。
  // 公告列每種一行（div[data-mode=world|dungeon]），兩行文字會黏在一起 ⇒ 逐行讀、分開記。沒有 data-mode 的舊版公告列整條當 dungeon。
  const WB_MODES = { dungeon: { minute: 0, card: "ant_nest", name: "副本王" }, world: { minute: 30, card: "shared_boss", name: "世界王" } };
  const tkBlank = () => ({ nextAt: 0, activeAt: 0, noneUpTo: 0, closing: false, cancelled: false, text: "" });
  const wbTk = { firstAt: 0, at: 0, dungeon: tkBlank(), world: tkBlank() };
  const WB_TK_COMING = /將於|将于|appears at|aparece|に出現/;
  const WB_TK_ACTIVE = /出現中|出现中|is here|aparecido|出現！|¡.+!/;
  function wbModes() {
    const m = String(MOD.mods.wbMode || "both");
    return m === "dungeon" ? ["dungeon"] : m === "world" ? ["world"] : ["dungeon", "world"];
  }
  function wbTkParse(k, txt, now) {
    k.text = txt;
    k.closing = /即將關閉|即将关闭|closes|cierra|fecha|停止/.test(txt);
    k.cancelled = /已取消|cancelled|cancelada/.test(txt);
    if (WB_TK_ACTIVE.test(txt) && /出現中|出现中|is here|¡/.test(txt) && !WB_TK_COMING.test(txt)) { k.activeAt = now; return; }
    if (WB_TK_COMING.test(txt)) {
      // 「…將於 HH:MM 出現 · 剩 m:ss」：關鍵字後面第一個時間是幾點、第二個才是剩多久
      const seg = txt.slice(txt.search(WB_TK_COMING));
      const ms = [...seg.matchAll(/(\d{1,3}):(\d{2})/g)];
      if (ms.length >= 2) { k.nextAt = now + (Number(ms[1][1]) * 60 + Number(ms[1][2])) * 1000; return; }
    }
    // 這一行沒寫「將於…出現」也沒寫「出現中」⇒ 這種王往後 15 分鐘沒有
    k.noneUpTo = now + 15 * 60000 - 30000;
    if (k.nextAt && k.nextAt < now - WB_LATE_MS) k.nextAt = 0;
  }
  function wbTickerRead(now) {
    if (SITE.key !== "phil") return;
    const el = document.getElementById("town-wb-ticker");
    if (!el || !inSouthGate()) { wbTk.firstAt = 0; return; }
    if (!wbTk.firstAt) wbTk.firstAt = now;
    if (now - wbTk.firstAt < 6000) return;           // 剛進南門，站方的公告串流還在連，先別下結論
    wbTk.at = now;
    const lines = el.querySelectorAll("[data-mode]");
    if (lines.length) {
      for (const mode of Object.keys(WB_MODES)) {
        const ln = el.querySelector('[data-mode="' + mode + '"]');
        const txt = !ln || el.hidden || ln.hidden ? "" : String(ln.textContent || "").trim();
        wbTkParse(wbTk[mode], txt, now);
      }
    } else wbTkParse(wbTk.dungeon, el.hidden ? "" : String(el.textContent || "").trim(), now);
  }
  function wbTkActive(now, mode) { const k = wbTk[mode]; return !!(k && k.activeAt && now - k.activeAt < 30000); }
  function wbTkLine() {
    if (!wbTk.at) return "";
    const now = Date.now(), out = [];
    for (const mode of wbModes()) {
      const k = wbTk[mode], nm = WB_MODES[mode].name;
      if (wbTkActive(now, mode)) out.push(nm + "出現中");
      else if (k.nextAt > now) out.push(nm + " " + twClock(k.nextAt));
      else if (k.noneUpTo > now) out.push(nm + " " + twClock(k.noneUpTo) + " 前沒有" + (k.closing ? "（即將關閉）" : ""));
    }
    return out.length ? "南門公告：" + out.join("、") : "";
  }

  function wbBusy() { return wb.phase !== "idle"; }
  function inSouthGate() { try { return document.body.classList.contains("in-south-gate-town"); } catch (_) { return false; } }
  // v1.6.32：節慶／聖誕面板（philforge 在南門開的那張）也算「不閒」。舊版沒算 ⇒ 刷節慶／聖誕時面板還開著，世界王就去點特殊副本 NPC，
  // 兩張疊在一起、特殊副本面板讀不到 ⇒ 前往逾時。使用者只好手動關掉遠征／節慶／聖誕才打得到王。
  function lobbyIdle(now) { return (inLobby() || inSouthGate()) && !gearBusy() && !loadingBusy(now) && !shown("npc-dialog") && !shown("stages") && !shown("shop") && !shown("charpanel") && !shown("gameover") && !openSeason(); }
  // v1.6.16〔世界王時段〕舊版只靠「閒著時去南門看面板」學開戰時間；刷關一直在跑、大廳從來不閒 ⇒ 永遠學不到 ⇒ 到點也不會離開關卡。
  // 現在先用固定時段推算（台灣時間整點／半點；UTC+8 與 30 分鐘格線對齊，直接用 UTC 切格），看過面板後以面板寫的時間為準。
  // v1.6.45：每種王各自一條時間線（副本王整點、世界王 30 分；台灣時間與 UTC 只差整 8 小時，直接用 UTC 切）。
  // v1.6.47〔晚到也打〕每場王開 30 分鐘（整點副本王 HH:00–HH:30、半點世界王 HH:30–HH+1:00）。
  // 舊版開戰 5 分鐘後就當成錯過；現在開戰後 27 分鐘內（留 3 分鐘趕路）進遊戲或刷完關，都會先去看這場還能不能打，
  // 面板說已結束／下次出現才回去刷關。
  const WB_LIVE_MS = 30 * 60000, WB_LATE_MS = 27 * 60000;
  function wbNextAtMode(now, mode) {
    const k = wbTk[mode];
    if (k && k.nextAt && now < k.nextAt + WB_LATE_MS) return k.nextAt;        // 南門公告最準
    const pn = wb.nextBy && wb.nextBy[mode];
    if (pn && now < pn + WB_LATE_MS) return pn;                               // 特殊副本面板讀到的時間
    const H = 3600000, off = WB_MODES[mode].minute * 60000;
    const slot = Math.floor((now - off) / H) * H + off;
    return now < slot + WB_LATE_MS ? slot : slot + H;
  }
  function wbDueMode(now, mode) {
    if (wbTkActive(now, mode)) return true;                                  // 公告說出現中 ⇒ 現在就去
    const k = wbTk[mode], t = wbNextAtMode(now, mode);
    if (!(k.nextAt && t === k.nextAt) && t <= k.noneUpTo) return false;      // 公告說這段時間沒有這種王
    if (k.closing && wbTk.at && now - wbTk.at < 60000 && now >= t) return false;    // 公告說即將關閉 ⇒ 來不及了
    return now >= t - wbLeadMs() && now < t + WB_LATE_MS;
  }
  function wbDueWhich(now) { for (const mode of wbModes()) if (wbDueMode(now, mode)) return mode; return ""; }
  function wbDue(now) { return !!wbDueWhich(now); }
  function wbNextAt(now) { let best = Infinity; for (const mode of wbModes()) best = Math.min(best, wbNextAtMode(now, mode)); return best; }
  // 戰後換裝、卡片升階這類大廳雜事：世界王開著、還沒出發前一律讓路。
  function wbLeaving(now) {
    if (SITE.key !== "phil" || !MOD.mods.wbAuto || now < wb.skipUntil) return false;
    return (wb.phase !== "idle" && !wb.peek) || wbDue(now);
  }
  function wbHold(now) { return !!MOD.mods.wbAuto && SITE.key === "phil" && now >= wb.skipUntil && (wbBusy() || wbDue(now)); }
  function wbCloseLobbyPanels() {
    let did = false;
    if (shown("stages")) did = press("stg-close") || did;
    for (const id of ["festival-close", "xmas-close"]) if (document.getElementById(id) && !document.getElementById(id).closest(".hidden")) did = press(id) || did;
    try { const os = openSeason(); if (os && os.p && os.p.close) did = press(os.p.close) || did; } catch (_) {}
    // v1.6.33：只收「刷關自己開的」對話窗（遠征隊長的選單、難度確認）。舊版看到對話窗就按第一顆非主要鈕，
    // 碰上「未完成的一局」那張就等於按了「捨棄」（2026-12-20 回報：政策選繼續卻被捨棄）。其他對話窗一律不碰。
    if (shown("npc-dialog") && !resumeDialog() && (document.querySelector("#npc-options [data-captain-action]") || document.querySelector("#npc-text .diff"))) {
      const b = npcButtons().find((n) => !isPrimaryBtn(n)); if (b) did = press(b) || did;
    }
    return did;
  }
  function wbGiveUp(now, why) {
    wbClosePanel();
    const t = wbNextAt(now);
    wb.phase = "idle"; wb.peek = false; wb.offline = 0; wb.retryAt = 0;
    wb.skipUntil = Math.max(now + 60000, t + WB_LIVE_MS);   // 這一場放棄，刷關照常，下一場再來
    wb.note = why + "，這一場先放棄（下一場再試）";
  }
  function wbLeadMs() { const n = parseInt(MOD.mods.wbLead, 10); return (Number.isFinite(n) && n >= 0 ? n : 2) * 60000; }
  function wbParseNext(txt) {
    const m = /(\d{1,2})\/(\d{1,2})\s+(\d{1,2}):(\d{2})/.exec(String(txt || ""));
    if (!m) return 0;
    const y = new Date().getUTCFullYear();
    let t = Date.UTC(y, Number(m[1]) - 1, Number(m[2]), Number(m[3]) - 8, Number(m[4]));   // 站方寫的是台灣時間（UTC+8）
    if (t < Date.now() - 180 * 864e5) t = Date.UTC(y + 1, Number(m[1]) - 1, Number(m[2]), Number(m[3]) - 8, Number(m[4]));
    return t;
  }
  const twClock = (t) => { try { return new Date(t).toLocaleTimeString("zh-TW", { timeZone: "Asia/Taipei", hour: "2-digit", minute: "2-digit", hour12: false }); } catch (_) { return ""; } };
  function wbInRun() { const r = MOD.run; return !!(r && r.stats && !inLobby() && !inSouthGate() && r.state !== "over" && !shown("gameover") && String(r.stageId || "") !== WB_STAGE); }
  function wbClosePanel() { try { if (shown("special-dungeons")) press("sd-close"); } catch (_) {} }
  function tickWorldBoss(now) {
    try { wbTickerRead(now); } catch (_) {}
    if (!MOD.mods.wbAuto) { if (wbBusy()) { wbClosePanel(); wb.phase = "idle"; } return false; }
    if (now < wb.skipUntil) return false;
    const due = wbDue(now);
    if (wb.phase === "idle") {
      if (due) { wb.where = ""; wb.mode = wbDueWhich(now) || "dungeon"; wb.phase = "go"; wb.at = now; wb.peek = false; wb.offline = 0; wb.retryAt = 0; wb.note = WB_MODES[wb.mode].name + " " + twClock(wbNextAtMode(now, wb.mode)) + " 開戰，準備前往"; }
      else {
        // 還不知道開戰時間（或那一場已過）⇒ 在大廳閒著時去南門看一次面板
        if (wb.nextAt && now < wb.nextAt + 25 * 60000) return false;
        if (now - wb.lastPoll < WB_POLL_MS || !lobbyIdle(now)) return false;
        wb.lastPoll = now; wb.phase = "go"; wb.at = now; wb.peek = true; wb.note = "到南門看世界王時間表";
      }
    }
    if (wb.phase === "go") {
      if (now - wb.at > 180000) { wb.phase = "idle"; wb.peek = false; wb.note = "前往世界王逾時，稍後再試"; return false; }
      if (wbInRun()) {
        if (wb.peek) { wb.phase = "idle"; wb.peek = false; return false; }   // 只是要看時間表 ⇒ 不打斷這一局
        if (now - wb.quitAt < 1200) return true;
        wb.quitAt = now;
        if (!shown("pause")) { try { window.dispatchEvent(new Event("ro-pause")); } catch (_) {} wb.note = "世界王快開戰：暫停並離開這一局"; return true; }
        // v1.6.24：使用者要的是「放棄目前關卡」⇒ 先按站方「結束這局」（btn-endrun → 結算），沒有那顆才退回「儲存並返回」。
        //（儲存並返回會留下一局未完成的存檔，下次進場還要處理「繼續／捨棄」。）
        const endBtn = document.getElementById("btn-endrun");
        if (endBtn && !endBtn.hidden && !endBtn.classList.contains("hidden") && press(endBtn)) wb.note = "世界王快開戰：已按「結束這局」放棄目前關卡";
        else if (press("btn-quit")) wb.note = "世界王快開戰：已離開關卡，回大廳會放棄那一局";
        return true;
      }
      if (shown("gameover")) { if (now - wb.quitAt > 1500) { wb.quitAt = now; press(document.getElementById("btn-restart")); } return true; }
      if (!lobbyIdle(now)) { if ((inLobby() || inSouthGate()) && now - wb.quitAt > 1200) { wb.quitAt = now; if (wbCloseLobbyPanels()) wb.note = "世界王快開戰：先關掉刷關的面板"; } return true; }
      // v1.6.47〔廣場或南門〕人在噴泉廣場時先試廣場的特殊副本：站方目前把兩種王標「南門限定」（廣場沒帶連線，出發鈕不會開），
      // 看到就記住 6 小時、改去南門；哪天站方開放廣場出發，就直接在廣場打，不用跑南門。
      if (!inSouthGate() && inLobby() && !wb.peek && now >= wbPlazaGateUntil && lobbyNpc("event")) {
        try { lobbyNpc("event").onTalk(); } catch (_) {}
        wb.where = "plaza"; wb.phase = "open"; wb.at = now; wb.note = "先看廣場的特殊副本能不能直接出發";
        return true;
      }
      if (!inSouthGate()) {
        if (now - wb.quitAt < 4000) return true;
        wb.quitAt = now;
        const t = document.getElementById("lobby-town");
        if (t && !t.hidden && press(t)) wb.note = "前往南門組隊聊天";
        else wb.note = "找不到「南門組隊聊天」入口";
        return true;
      }
      // v1.6.16〔南門斷線〕南門連線斷掉時世界王面板只會寫「無法連線」：先按站方的「重新連線」，連上了才去找特殊副本。
      const town = document.getElementById("south-gate-town");
      const conn = town ? String(town.dataset.connection || "") : "";
      if (conn && conn !== "online") {
        if (now < wb.retryAt) { wb.note = "南門連線中斷，等重連（第 " + wb.offline + " 次）"; return true; }
        wb.retryAt = now + 15000;
        const rb = document.getElementById("town-retry");
        wb.offline = (wb.offline || 0) + 1;
        if (rb && !rb.hidden && press(rb)) wb.note = "南門連線中斷：已按「重新連線」（第 " + wb.offline + " 次）";
        else wb.note = (conn === "connecting" ? "南門正在連線…" : "南門連線中斷，等站方重連") + "（第 " + wb.offline + " 次）";
        wb.at = now;   // 重連期間不算前往逾時；15 秒一次、最多 8 次（約 2 分鐘）
        if (wb.offline > 8) wbGiveUp(now, "南門一直連不上");
        return true;
      }
      if (now < wb.retryAt) return true;
      // v1.6.42：到了南門，公告列說這個時段沒有世界王（時段調整／關閉／取消）⇒ 不等了，回去刷關
      if (!wb.peek && wbTk.at && now - wbTk.at < 3000 && !wbDueMode(now, wb.mode)) {
        const other = wbDueWhich(now);
        if (other) { wb.mode = other; }   // 這種沒有，但另一種正要開 ⇒ 改打另一種
        else {
          const k = wbTk[wb.mode] || {};
          wb.phase = "idle"; wb.peek = false; wb.skipUntil = now + 60000;
          wb.note = "南門公告：這個時段沒有" + WB_MODES[wb.mode].name + (k.cancelled ? "（已取消）" : k.closing ? "（即將關閉）" : "") + "，回去刷關";
          return false;
        }
      }
      const npc = lobbyNpc("event");
      if (!npc) { wb.note = "南門還沒載入特殊副本 NPC"; return true; }
      try { npc.onTalk(); } catch (_) { wb.note = "特殊副本對話失敗"; return true; }
      wb.phase = "open"; wb.at = now;
      return true;
    }
    if (now - wb.at > 20000) { wbClosePanel(); wb.phase = due ? "go" : "idle"; wb.at = now; wb.peek = false; wb.note = "世界王面板逾時"; return false; }
    if (wb.phase === "open") {
      if (!shown("special-dungeons")) return true;
      // v1.6.45：副本王＝ant_nest 那張、世界王＝shared_boss 那張；舊版面板只有 ant_nest 就退回它
      const card = document.querySelector('#sd-list [data-stage="' + (WB_MODES[wb.mode] || WB_MODES.dungeon).card + '"]') || document.querySelector('#sd-list [data-stage="' + WB_STAGE + '"]');
      if (!card) {
        if (wb.where === "plaza") { wbClosePanel(); wbPlazaGateUntil = now + 6 * 3600000; wb.where = ""; wb.phase = "go"; wb.at = now; wb.note = "廣場的特殊副本沒有王，改去南門"; return true; }
        wbClosePanel(); wb.phase = "idle"; wb.peek = false; wb.note = "特殊副本裡沒有世界王（蟻后）"; return false;
      }
      press(card); wb.phase = "check"; wb.at = now; return true;
    }
    if (wb.phase === "check") {
      if (wb.where === "plaza") {
        const card = document.querySelector('#sd-list [data-stage="' + (WB_MODES[wb.mode] || WB_MODES.dungeon).card + '"]') || document.querySelector('#sd-list [data-stage="' + WB_STAGE + '"]');
        const st = String(((card && card.querySelector(".stg-state")) || {}).textContent || "");
        if (WB_GATE_ONLY.test(st) || (now - wb.at > 4000 && !document.querySelector("#sd-detail .wb-availability"))) {
          wbClosePanel(); wbPlazaGateUntil = now + 6 * 3600000; wb.where = ""; wb.phase = "go"; wb.at = now;
          wb.note = "廣場標「南門限定」，改去南門"; return true;
        }
      }
      const box = document.querySelector("#sd-detail .wb-availability");
      const state = box ? String(box.getAttribute("data-state") || "") : "";
      const txt = box ? String(box.textContent || "") : "";
      if (state === "waiting" || state === "closed") {
        const t = wbParseNext(txt);
        if (t) { wb.nextAt = t; wb.nextBy[wb.mode] = t; }
        const dueNow = wbDueMode(now, wb.mode);
        const nm = WB_MODES[wb.mode].name;
        if (!dueNow || state === "closed") {
          wbClosePanel(); wb.phase = "idle"; wb.peek = false;
          if (state === "closed") wb.nextBy[wb.mode] = now + 25 * 60000;   // 這種目前關閉 ⇒ 先別一直跑回來看
          wb.note = state === "closed" ? nm + "目前未開放" : t ? nm + "下一場 " + twClock(t) + "（提前 " + Math.round(wbLeadMs() / 60000) + " 分鐘出發）" : "讀不到" + nm + "下一場時間";
          return false;
        }
        wb.note = "已在南門，等" + nm + " " + twClock(wbNextAtMode(now, wb.mode)) + " 開戰";
        wb.at = now - 5000;   // 等開戰期間不算逾時；站方面板自己會重查並解鎖出發鈕
        return true;
      }
      if (state === "offline") {
        // 舊版：關面板回 idle ⇒ 時間到了又立刻再開 ⇒ 面板一直開開關關。改成關面板、等 15 秒（順便讓南門重連）再看，連續 6 次就放棄這一場。
        if (now - wb.at < 3000) return true;   // 面板剛開，站方可能還在查
        wbClosePanel();
        wb.offline = (wb.offline || 0) + 1;
        if (wb.offline > 8 || wb.peek) { wbGiveUp(now, "世界王服務連不上"); return false; }
        wb.phase = "go"; wb.at = now; wb.retryAt = now + 15000; wb.quitAt = now + 11000;
        wb.note = "世界王顯示「無法連線」，15 秒後再看（第 " + wb.offline + " 次）";
        return true;
      }
      const go = document.getElementById("sd-go");
      if (state === "live" && go && !go.disabled && now - wb.at > 1200) {
        if (press(go)) { const slotEnd = wbNextAtMode(now, wb.mode) + WB_LIVE_MS; enterLock(now); wb.offline = 0; wb.phase = "idle"; wb.peek = false; wb.nextAt = 0; wb.nextBy[wb.mode] = 0; wb.skipUntil = Math.max(now + 60000, Math.min(now + WB_LIVE_MS, slotEnd)); wb.note = WB_MODES[wb.mode].name + "開戰中 ⇒ 已出發（王戰中只暫停刷關）"; notePick("世界王", "出發", ""); return true; }
      }
      return true;
    }
    return false;
  }

  function tickFarm() {
    const now = Date.now();
    // v1.6.32：世界王快開戰（提前時間內）、前往、等待、王戰中，遠征／節慶／聖誕刷關一律暫停，不開新局；打完回南門自動恢復。
    if (wbBusy() || wbHold(now) || wbHoldNow) { farmNote = "遠征／節慶／聖誕暫停（世界王" + (wbHoldNow ? "戰鬥中" : "：" + (wb.note || "快開戰")) + "）"; return; }
    if (cardJob.phase !== "idle") { farmNote = "等卡片升階做完"; return; }
    if (reviveOffer()) { farmNote = "等復活"; return; }
    if (gearBusy()) { farmNote = "等戰後整理做完（" + gearJob.phase + "）"; return; }
    // 結算這一段先跑，連 blocked／closed 也不例外：返回角色只收掉已經結束的那一局，不會開新局。
    // 1.4.11 把它排在閘後面，自己手動打劇情關（或節慶未開放被標成 closed）就永遠卡在「你存活下來了！」。
    if (shown("gameover")) {
      farmPhase = "settle";
      if (!farmAt) farmAt = now;
      if (now - farmAt >= FARM_SETTLE_MS) {
        if (document.getElementById("go-floor-next")) { farmNote = "無盡塔結算交給推關處理"; return; }
        if (press(document.getElementById("btn-restart"))) {
          farmRuns += 1;
          farmPhase = "lobby";
          farmAt = now;
          farmNote = `第 ${farmRuns} 輪結束，返回角色`;
        } else farmNote = "返回鈕還沒解禁（站方結算未回應）";
      } else farmNote = "結算畫面停留中";
      return;
    }
    // v1.6.30：卡片升階時間到了（Rift，人在大廳）就先升階：不開新關卡、把刷關開著的面板收掉，讓卡匠那條能開始。
    // 「未完成的一局」與它的通知窗要比卡片升階先處理：升階等的是大廳閒著，那張窗不收掉兩邊會互等。
    if (shown("npc-dialog") && (resumeDialog() || resumeReceiptDialog()) && handleResume(now)) return;
    if (cuWanted(now)) { if (wbCloseLobbyPanels()) farmNote = "卡片升階時間到：先關掉刷關面板"; else farmNote = "卡片升階時間到：先升階，暫停開新關卡"; return; }
    if (loadingBusy(now)) { farmNote = "站方載入中，等載完再動"; return; }
    if (releaseHalt(now)) return;   // 停止態：退避窗過了才重新排程（1.4.17 之前這裡是永久停擺）
    if (farmAt) {
      if (now - farmAt < FARM_WAIT_MS) return;
      farmAt = 0;
    }
    if (shown("npc-dialog")) {
      if (handleResume(now)) return;
      // philforge 南門的遠征隊長先跳「單人遠征／組隊／返回南門」選單（standalone-town-captain.js 的 decorate 會在鈕上寫 data-captain-action）；
      // 刷遠征時只按「單人遠征」那顆，有隊伍時站方會改成「離隊並出發」那張窗——那是玩家的決定，不代按。
      if (farmTarget === "expedition") {
        const solo = document.querySelector('#npc-options button[data-captain-action="solo"]');
        if (solo && !solo.disabled) { if (press(solo)) { farmPhase = "talk"; farmNote = "南門遠征隊長：已選單人遠征"; } return; }
      }
      if (pressInfoDialog(now)) return;
      const b = document.querySelector("#npc-options .ro-btn.primary");
      if (!b) { farmNote = "確認窗找不到主要按鈕"; return; }
      // 站方同一套對話窗也拿來彈「暫離」（30 分沒動作被踢回標題頁）與「同網路帳號已滿」，
      // 那兩顆主要鈕是玩家自己的決定，不是我們的；難度確認窗的內容一定包在 .diff 裡（main:2190208）。
      if (!document.querySelector("#npc-text .diff")) {
        farmPhase = "waiting";
        farmNote = `NPC 對話是「${((document.getElementById("npc-name") || {}).textContent || "未知").trim()}」不是難度確認，暫停等使用者處理`;
        return;
      }
      if (press(b)) {
        enterLock(now);
        farmDialogs += 1;
        farmPhase = "run";
        farmRetry = 0;   // 同上：進場成功就不算停擺
        farmNote = farmDialogs >= 3 ? "連按 3 次確認都沒開場，停止（場次可能未開放）" : "已確認場次";
        if (farmDialogs >= 3) { farmPhase = "blocked"; stampHalt(now, farmNote); }
      }
      return;
    }
    if (enterLocked(now)) { farmNote = "已按出發，等站方載入進度跑完才會再選關（最多 " + Math.ceil((ENTER_LOCK_MS - (now - enterLockAt)) / 1000) + " 秒）"; return; }
    if (gachaPanel() && (gachaSt.pending || gachaPick(gachaPanel().box).btn)) { farmNote = "先把扭蛋抽完再開始（" + gachaLine() + "）"; return; }
    const os = openSeason();
    if (os) {
      const sn = Object.assign({}, os.s, os.p);
      // 劇情模式暫停的是整條節慶線（燈會與聖誕都算）：面板被留在那裡就關掉回大廳，不順手按開始（遠征那條照走）。
      if (calmed(sn.sw)) { press(sn.close); farmAt = now; farmPhase = "waiting"; farmNote = `劇情模式：已關掉${sn.name}面板，改走遠征`; return; }
      if (!MOD.mods[sn.sw]) { press(sn.close); farmAt = now; farmPhase = "waiting"; farmNote = `${sn.name}自動刷關沒勾 ⇒ 已關掉${sn.name}面板（不代按開始）`; return; }   // 面板被留在那裡時要讓另一條（遠征）繼續走
      // 面板已經開著 ⇒ 這一刻刷的就是那一條（不補這一手時狀態列只會寫「未開」，看不出刷的是哪一種）。
      farmTarget = sn.k;
      const b = document.getElementById(sn.play);
      if (!b) { farmNote = `${sn.name}面板沒有開始鈕`; return; }
      if (b.disabled) { farmPhase = "closed"; farmNote = `${sn.name}場次未開放（已停止刷關）`; stampHalt(now, farmNote); return; }
      if (press(b)) { enterLock(now); farmPhase = "confirm"; farmRetry = 0;   // 站方那顆按得動＝進得去，退避債清掉
        farmNote = `已按${sn.name}開始，等待難度確認`; }
      return;
    }
    if (shown("stages")) {
      const hasEnter = STAGE_ENTER.some((pair) => !!document.getElementById(pair[0]));
      if (!hasEnter) { press("stg-close"); farmPhase = "waiting"; farmNote = "遠征面板找不到出發鈕（站方可能改版）"; return; }
      // v1.6.15〔Rift 分頁〕Rift 的遠征面板上面有「基礎遠征／進階遠征／特殊副本」三顆分頁鈕，切分頁才會換清單（不像 philforge 全部卡片都在）。
      // 自動推進：從第一個分頁開始看，這頁有「可挑戰、還沒通關」的就打這頁；沒有就切下一頁；全部都沒有新關卡，就回到最後一個有可打關卡的分頁刷最新已通關那關。
      if (!stageTry.panel || now - stageTry.panelAt > 30000) { stageTry = { panel: true, panelAt: now, skip: new Set(), cur: -1, at: 0 }; }
      // v1.6.28〔Rift 分頁〕① 第一次（或 10 分鐘一次）把每個分頁都翻一遍，讓下拉選單讀到進階遠征與特殊副本；
      // ② 選定某一關時，那張卡不在目前分頁就切到它所在的分頁（沒記錄就一頁一頁找），找遍都沒有才停手——
      //    舊版找不到就關面板、刷關又立刻打開 ⇒ 面板一直開開關關。
      if (stageTry.cur < 0) {
        const mtabs = stageModeTabs();
        if (mtabs.length > 1) {
          const names = mtabs.map(tabText);
          const known = new Set(stageBook.map((x) => x.tab).filter(Boolean));
          if (!stageTry.cat && (names.some((n) => !known.has(n)) || now - stageCatalogAt > 600000)) stageTry.cat = { left: names.slice(), back: stageModeTabName(), at: 0 };
          const C = stageTry.cat;
          if (C && !C.done) {
            if (now - C.at < 700) return;
            try { stageBookScan(); } catch (_) {}
            const cur = stageModeTabName();
            C.left = C.left.filter((n) => n !== cur);
            if (C.left.length) { const b = mtabs.find((x) => tabText(x) === C.left[0]); C.at = now; if (b) pressTab(b); else C.left.shift(); farmNote = "讀遠征分頁清單：" + (C.left[0] || ""); return; }
            C.done = true; stageCatalogAt = now;
            const back = mtabs.find((x) => tabText(x) === C.back);
            if (back && C.back !== cur) { C.at = now; pressTab(back); return; }
          }
          const m8 = expMode();
          const want = /^\d+$/.test(m8) ? Number(m8) : (m8 === "last" && farmStage >= 0 ? farmStage : -1);
          if (want >= 0 && !document.querySelector('#stg-list .stg-card[data-i="' + want + '"]')) {
            const S = stageTry.seek || (stageTry.seek = { tried: new Set(), at: 0 });
            if (now - S.at < 700) return;
            S.tried.add(stageModeTabName());
            const ent = stageBook.find((x) => x.i === want);
            let b = ent && ent.tab && !S.tried.has(ent.tab) ? mtabs.find((x) => tabText(x) === ent.tab) : null;
            if (!b) b = mtabs.find((x) => !S.tried.has(tabText(x)));
            if (b) { S.at = now; S.tried.add(tabText(b)); pressTab(b); farmNote = "切到「" + tabText(b) + "」找選定的關卡"; return; }
            if (/^\d+$/.test(m8)) {
              press("stg-close"); farmPhase = "blocked"; stampHalt(now, "選定的遠征關卡「" + expModeText() + "」在每個分頁都找不到或還沒解鎖，暫停刷關（請改選別關）");
              farmNote = haltReason; return;
            }
          }
        }
      }
      if (expMode() === "auto" && stageTry.cur < 0) {
        const tabs = stageTabButtons();
        if (tabs.length > 1) {
          const T = stageTry.tabs || (stageTry.tabs = { i: -1, at: 0, last: -1, done: false });
          if (!T.done) {
            if (now - T.at < 700) return;
            if (T.i < 0) { T.i = 0; T.at = now; pressTab(tabs[0]); farmNote = "遠征分頁：看「" + tabText(tabs[0]) + "」"; return; }
            const here = Array.from(document.querySelectorAll("#stg-list .stg-card")).filter((c) => !c.classList.contains("season") && !c.classList.contains("locked") && !c.classList.contains("soon"));
            if (here.length) T.last = T.i;
            const fresh = here.filter((c) => !c.classList.contains("cleared"));
            if (fresh.length) { T.done = true; }
            else if (T.i < tabs.length - 1) { T.i += 1; T.at = now; pressTab(tabs[T.i]); farmNote = "遠征分頁：「" + tabText(tabs[T.i - 1]) + "」都打過了，看「" + tabText(tabs[T.i]) + "」"; return; }
            else {
              T.done = true;
              if (T.last >= 0 && T.last !== T.i) { T.at = now; pressTab(tabs[T.last]); farmNote = "遠征分頁：沒有新關卡，回「" + tabText(tabs[T.last]) + "」刷最新一關"; return; }
            }
          }
        }
      }
      const cards = expeditionCandidates();
      if (!cards.length) {
        press("stg-close"); farmPhase = "waiting";
        const m6 = expMode();
        farmNote = /^\d+$/.test(m6) ? "選定的遠征關卡「" + expModeText() + "」目前還沒解鎖（或清單裡沒有），不改刷別關" : "遠征清單沒有可挑戰的關卡";
        // v1.6.28：不再「關面板→馬上又打開」來回閃：進退避，等一陣子再試。
        farmPhase = "blocked"; stampHalt(now, farmNote);
        return;
      }
      // v1.6.13：一張一張來。點了卡片之後等 0.7 秒讓站方把詳情與出發鈕畫好（philforge 換章節時是重畫整個詳情），
      // 出發鈕還是鎖著才換下一張；舊版點完立刻看鈕，第 2 章那張的鈕還沒更新就被當成「進不去」，退回刷第 1 章最後一關。
      if (stageTry.cur >= 0) {
        if (now - stageTry.at < 700) return;
        const curCard = cards.find((c) => Number(c.dataset.i) === stageTry.cur);
        const btn0 = curCard ? stageEnterBtn() : null;
        if (curCard && btn0 && press(btn0.node)) {
          farmStage = stageTry.cur; farmMode = btn0.label; enterLock(now);
          farmPhase = "confirm"; farmRetry = 0;
          farmNote = `已選遠征「${String((curCard.querySelector(".stg-card-info b") || {}).textContent || "").trim() || "第" + (farmStage + 1) + "關"}」（${btn0.label}），等待難度確認`;
          stageTry = { panel: false };
          return;
        }
        stageTry.skip.add(stageTry.cur); stageTry.cur = -1;
      }
      const nextCard = cards.find((c) => !stageTry.skip.has(Number(c.dataset.i)));
      if (nextCard && pressStageCard(nextCard)) { stageTry.cur = Number(nextCard.dataset.i); stageTry.at = now; farmNote = "看「" + String((nextCard.querySelector(".stg-card-info b") || {}).textContent || "").trim() + "」能不能出發"; return; }
      stageTry = { panel: false };
      for (const c of []) {
        if (!press(c)) continue;
        const btn = stageEnterBtn();
        if (!btn) continue;
        if (!press(btn.node)) continue;
        farmStage = Number(c.dataset.i);
        farmMode = btn.label;
        enterLock(now);
        farmPhase = "confirm";
        farmRetry = 0;   // 同上：出發鈕按得動就不是停擺
        farmNote = `已選遠征第 ${farmStage + 1} 關（${btn.label}），等待難度確認`;
        return;
      }
      press("stg-close");
      farmPhase = "waiting";
      farmNote = "遠征各關都進不去（GS／劇情門檻未達；跳劇情那一顆不代按）";
      return;
    }
    if (!inLobby()) {
      farmDialogs = 0;
      // 返回角色之後站方落在選角／標題頁：這時候報 "playing" 會讓人以為還在局內，改報 between。
      farmPhase = shown("charselect") || shown("splash") ? "between" : "playing";
      return;
    }
    farmDialogs = 0;
    if (gearJob.due) { farmNote = "等戰後整理（穿裝／賣出）"; return; }
    if (releaseHalt(now)) return;   // 同上一條：大廳這條也要會自己回來
    const targets = farmTargets();
    if (!targets.length) { farmPhase = "idle"; farmNote = storyCalm && !MOD.mods.farmExpedition ? "劇情模式只走遠征，但「遠征自動刷關」是關的 ⇒ 不循環（要推劇情請勾它）" : "刷關開關已關"; return; }
    farmTarget = targets[farmTurn % targets.length];
    farmTurn += 1;
    const isExp = farmTarget === "expedition";
    const sn = seasonBy(farmTarget) || SEASON[0];
    const npc = isExp ? lobbyNpc("captain") : seasonNpc(sn);
    if (!npc) { farmPhase = "waiting"; farmNote = isExp ? "大廳找不到遠征隊長（稍後重試）" : `大廳找不到${sn.who}（稍後重試）`; return; }
    farmPhase = "talk";
    try { npc.onTalk(); farmNote = isExp ? "已開啟遠征面板" : `已開啟${sn.name}面板`; } catch (_) { farmNote = "對話失敗"; }
  }

  // ---- 自動進入遊戲（標題頁→選角色→大廳）----
  // 註：本檔的 main: 數字一律是 build-11475604 的行號（recon/build-11475604/main-B5fPZH1M.js，47,048 行／sha 1f98f7aac8f3）。
  //     本機另有一份美化副本 recon/main-B5fPZH1M.js（47,024 行／sha 226afcbe0e8e），兩者差 24 行，別拿後者的行號對照。
  // 只點站方自己那兩顆進場鈕：`#sp-play`（main:1686631 的 ZK：還沒好時按鈕文字是「Cargando… %」，
  // 維護時 `e.disabled = !0` 並上 `maint` 類）與選角頁的 `#btn-play`
  //（main:33873 `Ve("btn-play").disabled = !x || !!s`，x＝選中的槽位、s＝移動模式；
  // 站方自己在 charselect 打開時就預選最舊那格，main:1187300 那段 sort((p,b)=>p.slot-b.slot)[0]）。
  // 刻意不碰的東西（出現就停在 blocked，等使用者自己處理）：
  //   `#sp-login`（main:1682849 讀 username／password）⇒ 帳號、密碼、驗證碼、TOTP 一律不經手；
  //   `#account-popup` 的 `acc-decline`（main:1699650）按下去是「永久不再詢問」的帳號決定；
  //   `#btn-create`／`#btn-delete`／`#btn-rename`／`#btn-move` 屬角色層寫入，不代做、不偽造角色清單；
  //   `#npc-dialog` 只要可見就停（實機 2026-12-15：按過開始後站方先彈「你的帳號正在另一台裝置上打關卡」的換裝置窗，
  //   主要鈕「改在這裡玩」會把另一台的局存檔再關閉，那是玩家自己的決定）。
  //   站方按鈕文案會依介面語言換（來源寫的是 `Cargando… %`／`¡Jugar!`，實機繁中是「載入中… N%」／「開始遊戲！」），
  //   所以這裡一律只認 disabled／`maint` 類與可見性，絕不比對文字。
  let enterTries = 0;
  let enterAt = 0;
  let enterScreen = "";
  let lastEnter = { phase: "idle", note: "尚未啟動", tries: 0 };

  function resetEnter() {
    enterTries = 0;
    enterAt = 0;
    enterScreen = "";
    lastEnter = { phase: "idle", note: "尚未啟動", tries: 0 };
  }

  function enterScreenKey() {
    return inLobby() ? "lobby" : shown("charselect") ? "char" : shown("splash") ? "splash" : "other";
  }

  // ==== v1.6.43〔選擇遊玩角色〕三站選角頁都是 15 格（站方 bg=15，#slots .slot[data-i=0..14]，有角色的格子有 .slot-name）。
  // 站方規則：同一格 0.45 秒內點兩下＝直接開始 ⇒ 腳本只在「目標格還沒選中」時點一下，選中後至少等 0.8 秒才按開始遊戲。
  const CHAR_SLOTS = 15;
  let charList = [], charPickAt = 0;
  function charSlotInfo(n) {
    const name = String((n.querySelector(".slot-name") || {}).textContent || "").trim();
    const job = String((n.querySelector(".slot-job") || {}).textContent || "").replace(/\s+/g, " ").trim();
    return { i: Number(n.dataset && n.dataset.i), name, job, empty: n.classList.contains("empty"), selected: n.classList.contains("selected"), node: n };
  }
  function charReadList() {
    const list = slotNodes().map(charSlotInfo).filter((c) => Number.isFinite(c.i));
    if (list.length) charList = list.filter((c) => !c.empty).map((c) => ({ i: c.i, name: c.name, job: c.job }));
    return list;
  }
  const normName = (s) => String(s || "").replace(/\s+/g, "").toLowerCase();
  // 回傳 { want: 目標格資訊 | null, why: 找不到的原因 }；charPick 為 auto 時 want=null、why=""（照站方預選）
  function charTarget(list) {
    const mode = String(MOD.mods.charPick || "auto");
    if (mode === "auto") return { want: null, why: "" };
    if (mode === "name") {
      const nm = normName(MOD.mods.charName);
      if (!nm) return { want: null, why: "選了「依角色名字」但名字是空的" };
      const hit = list.find((c) => !c.empty && normName(c.name) === nm) || list.find((c) => !c.empty && normName(c.name).includes(nm));
      return hit ? { want: hit, why: "" } : { want: null, why: "找不到名字是「" + MOD.mods.charName + "」的角色" };
    }
    const k = parseInt(mode, 10) - 1;
    const hit = list.find((c) => c.i === k);
    if (!hit) return { want: null, why: "選角頁沒有第 " + (k + 1) + " 格" };
    if (hit.empty) return { want: null, why: "第 " + (k + 1) + " 格是空的（沒有角色）" };
    return { want: hit, why: "" };
  }
  function charLine() {
    if (!charList.length) return "角色清單：進一次選角頁就會讀到";
    return "角色清單：" + charList.map((c) => (c.i + 1) + "." + (c.name || "?") + (c.job ? "（" + c.job.replace(/<br>|Base /g, " ").replace(/\s+/g, " ").trim() + "）" : "")).join("　");
  }

  function slotNodes() {
    const host = typeof document !== "undefined" ? document.getElementById("slots") : null;
    return host && host.children ? Array.from(host.children) : [];
  }

  function slotIndex(n) {
    return (n && n.dataset && n.dataset.i) || "?";
  }

  // ---- v1.6.39 自動回到遊戲：「暫離」（大廳閒置被踢回標題頁）與「你的上一局」（上局沒結算到、已補進帳號）這兩張只有一顆「接受」的通知窗 ----
  // 只認這兩個標題（三站四語），其他對話窗一律不碰。按掉「暫離」後 5 分鐘內，就算沒勾自動進場也會按標題頁的開始遊戲回去。
  // 防止無限循環：一小時最多自動回去 8 次。
  const INFO_AWAY_RE = /^(暫離|暂离|Ausente|Away|離席|離脱)$/;
  const INFO_LAST_RE = /^(你的上一局|Tu última partida|Your last run|Sua última partida|前回のラン)$/;
  let reloginUntil = 0, reloginLog = [], infoAt = 0;
  function pressInfoDialog(now) {
    if (!MOD.mods.autoRelogin || !shown("npc-dialog") || now - infoAt < 800) return false;
    const tt = String((document.getElementById("npc-name") || {}).textContent || "").trim();
    const away = INFO_AWAY_RE.test(tt), last = INFO_LAST_RE.test(tt);
    if (!away && !last) return false;
    const bs = npcButtons();
    const p = bs.find(isPrimaryBtn);
    if (!p || bs.length > 1) return false;
    if (away) {
      reloginLog = reloginLog.filter((t) => now - t < 3600000);
      if (reloginLog.length >= 8) { farmNote = "一小時內已被踢回標題頁 8 次，先停下自動回去（請檢查是不是卡在大廳沒在刷）"; return false; }
    }
    infoAt = now;
    if (!press(p)) return false;
    if (away) { reloginLog.push(now); reloginUntil = now + 5 * 60 * 1000; farmNote = "被「暫離」踢回標題頁：已按接受，接著自動按開始遊戲回去"; }
    else farmNote = "「你的上一局」：已按接受（站方已把那局的東西補進帳號）";
    return true;
  }
  function reloginWanted(now) { return !!MOD.mods.autoRelogin && now < reloginUntil; }

  function tickEnter() {
    const key = enterScreenKey();
    // 換了一張畫面就重新計數，否則「標題頁按 10 次沒進選角」的停擺會連選角頁一起鎖死。
    if (key !== enterScreen) { enterScreen = key; enterTries = 0; }
    const set = (phase, note) => { lastEnter = { phase, note, tries: enterTries }; return lastEnter; };
    if (inLobby()) { enterTries = 0; return set("lobby", "已在大廳"); }
    if (shown("hud")) { enterTries = 0; return set("run", "局內運作中"); }
    if (shown("account-popup")) return set("blocked", "站方跳出帳號安全問題窗（這是帳號層決定，腳本不代按），請自行處理後再繼續");
    if (shown("legal-popup")) return set("blocked", "站方條款窗未關（腳本不代按）");
    if (shown("npc-dialog")) {
      if (pressInfoDialog(Date.now())) return set("talk", "已按掉「暫離／你的上一局」通知");
      const box = typeof document !== "undefined" ? document.getElementById("npc-text") : null;
      const txt = String((box && box.textContent) || "").trim().replace(/\s+/g, " ").slice(0, 40);
      return set("blocked", `站方對話窗未處理（${txt || "內容讀不到"}）：換裝置／捨棄本局這類決定腳本不代按`);
    }
    // 2026-12-15 實機：按下開始之後站方會開 #loading 轉場窗（載入素材），這段期間 #sp-play 仍掛 ready
    // 但被蓋住（rect 0×0），按了無效卻照樣燒重試額度 ⇒ 10 次用完整條進場鏈卡死在 stalled。
    // 這是結構訊號（站方收窗就 add("hidden")），跟 ready 同一類，不比文案。
    if (loadingBusy(Date.now())) return set("waiting", "站方轉場載入中（或剛載完 5 秒內），不按、也不燒重試額度");
    if (shown("charselect")) {
      const play = document.getElementById("btn-play");
      if (!play) return set("blocked", "選角窗找不到 #btn-play（站方版面已改）");
      // v1.6.43：指定遊玩角色（第幾格／依名字）。目標格還沒選中就點它一下；找不到就停下，不拿別的角色去打。
      {
        const list = charReadList();
        const tg = charTarget(list);
        if (tg.why) return set("blocked", "選角：" + tg.why + "，不代你換別的角色");
        if (tg.want) {
          const nowC = Date.now();
          if (!tg.want.selected) {
            if (nowC - charPickAt < 1200) return set("talk", "等站方選中第 " + (tg.want.i + 1) + " 格");
            charPickAt = nowC;
            return press(tg.want.node) ? set("talk", "已選第 " + (tg.want.i + 1) + " 格「" + (tg.want.name || "?") + "」") : set("blocked", "角色格點不動");
          }
          if (nowC - charPickAt < 800) return set("talk", "第 " + (tg.want.i + 1) + " 格已選中，稍等再按開始");
        }
      }
      if (play.disabled) {
        const slots = slotNodes();
        const sel = slots.find((n) => n && n.classList && n.classList.contains("selected"));
        if (sel) return set("waiting", `槽位 ${slotIndex(sel)} 已選但開始鈕仍禁用（可能在載入）`);
        const first = slots.find((n) => n && n.classList && !n.classList.contains("empty"));
        if (!first) return set("blocked", "帳號下沒有任何角色槽位（不代你建角），停止");
        return press(first) ? set("talk", `已選角色槽 ${slotIndex(first)}，等站方解禁開始鈕`) : set("blocked", "角色槽點不動（站方未掛 onclick）");
      }
      if (enterTries >= 10) return set("stalled", `已按 ${enterTries} 次開始遊戲都沒進大廳，停止等使用者處理`);
      const now = Date.now();
      if (now - enterAt < 1500) return lastEnter;
      enterAt = now;
      enterTries += 1;
      return press(play) ? set("run", `已按開始遊戲（第 ${enterTries} 次）`) : set("blocked", "#btn-play 按不下去");
    }
    if (shown("splash")) {
      const sp = document.getElementById("sp-play");
      if (!sp) return set("waiting", "標題頁找不到 #sp-play（可能在維護公告頁）");
      if (sp.classList.contains("maint")) return set("blocked", "站方維護中，等解禁後自動繼續");
      if (sp.disabled) return set("waiting", "標題頁開始鈕未解禁（資源載入中），等待");
      // 站方有第三條路徑：資源載入失敗時 o=="error"，同場把 #sp-play 解禁、onclick 改綁成重試、
      // 重試不成直接 location.reload()（main:42756），且這條不會掛 ready；真能進場一律掛 ready（main:42759）。
      if (!sp.classList.contains("ready")) return set("waiting", "開始鈕已解禁但站方還沒 ready（載入中或載入失敗的重試態），不按");
      if (enterTries >= 10) return set("stalled", `已按 ${enterTries} 次開始都沒進選角，停止等使用者處理`);
      const now = Date.now();
      if (now - enterAt < 1500) return lastEnter;
      enterAt = now;
      enterTries += 1;
      return press(sp) ? set("talk", `已按標題頁開始遊戲（第 ${enterTries} 次）`) : set("blocked", "#sp-play 按不下去");
    }
    return set("waiting", "畫面認不出（既不在大廳，也沒有標題頁／選角窗）");
  }

  // ---- 自動劇情走位：沿站方自己的任務目標走路＋自動把對話按下去 ----
  // 站方的劇情腳本把目前目標放在 run.story.target、任務文字放 #quest-text，
  // 導航路線是 run.story.route（main:27620 planRoute），我們只讀不寫站方的相機與狀態。
  // 對話是 state==="cutscene"，站方自己有一個 advance() 捷徑（main:27568 s），直接呼叫它，
  // 不產生合成事件，就進不了 isTrusted 的稽核。
  let storyAdvAt = 0;
  let lastStory = { nav: "—", adv: 0, warp: "" };

  // v1.6.22〔古城劇情〕philforge 的克雷斯特漢姆古城劇情不是放在 run.story，而是 run.glastStory（站方 main：W.glastStory = new GlastHeimStory(...)），
  // 舊版只讀 run.story ⇒ 古城一進場就當成「無劇情」：開場對話不會跳、找囚車／護送公主的目標點也讀不到，人就站著不動。
  // 活體實驗研究所 B1 照舊是 run.story（BiolabStory）。兩個都用站方同一個劇情基底（target／route／advance 相同）。
  function storyOf(r) { if (!r) return null; return r.story || r.glastStory || null; }
  function storyTarget(r) {
    const g = gateTarget(r);
    const st = storyOf(r);
    const t = st && st.target;
    const tOk = !!(t && typeof t.x === "number" && typeof t.y === "number");
    // v1.5.8：樓梯開了又有劇情標記 ⇒ 離標記遠就跟標記（站方的箭頭就是畫到那裡），走到 4 格內才改踩下樓傳送圈（標記本身不會換層）。
    if (g && tOk) {
      const p = r.player;
      const far = p ? Math.hypot(p.x - t.x, p.y - t.y) > 4 * 32 : false;
      return far ? t : g;
    }
    if (g) return g;
    return tOk ? t : null;
  }
  // v1.4.49（取自 JERRY 版）：沒有劇情目標時，站方樓梯開了又還沒走過 ⇒ 下層階梯那個傳送圈就是目標。
  // run.gate＝{down, up, open, crossed}（站方建構時由 script.gate 依名字找 warps 索引），座標用 walk.warpFrom（站方可能挪過落點）。
  function gateTarget(r) {
    const g = r && r.gate;
    if (!g || !g.open || g.crossed || !(g.down >= 0)) return null;
    const walk = r.walk;
    const f = walk && Array.isArray(walk.warpFrom) && Array.isArray(walk.warpFrom[g.down]) ? walk.warpFrom[g.down]
      : (r.map && Array.isArray(r.map.warps) && r.map.warps[g.down] ? r.map.warps[g.down].from : null);
    if (!Array.isArray(f) || f.length < 2) return null;
    return { x: (f[0] + 0.5) * 32, y: (f[1] + 0.5) * 32, gate: true };
  }

  // ---- 劇情走位取點（照抄站方 trail 那條，只讀不寫站方的 route／route.leg）----
  // 站方的箭頭列在 main:27601 render()：先按 5*ie 換腿（27611），再用 xS() 找「目前在腿上的投影點」，
  // 箭頭從投影點往前 1.2*ie 畫到 22*ie（main:27868 c8＝22）。所以跟著箭頭走＝沿折線往前取一點，
  // 而不是衝腿的最後一點；腿的終點對站方來說是下一個傳送圈，直線衝它就會貼著圈走、看起來完全沒跟著箭頭。
  const STORY_IE = 32;                       // main:27479 ie = 64/2（站方的世界單位換算）
  const STORY_LOOKAHEAD = 8 * STORY_IE;      // 落在 1.2*ie 與 22*ie 之間：看得見箭頭、又不會一眼看到腿尾
  const STORY_LEG_SWITCH = 5 * STORY_IE;     // main:27611 換腿閘
  const STORY_OFFPATH = 10 * STORY_IE;       // main:27613 u8 = 10：超過就當作不在這條腿上
  const STORY_MIN_AIM = 2 * STORY_IE;        // 退無可退時至少指到 2 格外的前方，搖桿才不會變成零向量
  const STORY_CORNER_COS = 0.82;             // cos(35°)：轉向超過 35° 才算真正的拐點（共線點不算）

  function legPts(leg) {
    return leg && Array.isArray(leg.pts) && leg.pts.length ? leg.pts : null;
  }

  function legLens(leg) {
    const pts = legPts(leg);
    if (!pts) return null;
    if (Array.isArray(leg.len) && leg.len.length === pts.length) return leg.len;   // 站方 planRoute 自己算好的累計長度
    const out = [0];
    for (let i = 1; i < pts.length; i++) out.push(out[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return out;
  }

  // = 站方的 xS()（main:27872）：回「腿上的投影點＋沿腿的弧長 s＋距離」
  function nearestOnLeg(leg, px, py) {
    const pts = legPts(leg);
    const len = legLens(leg);
    if (!pts) return null;
    let best = { x: pts[0].x, y: pts[0].y, dist: Math.hypot(pts[0].x - px, pts[0].y - py), s: 0 };
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1];
      const b = pts[i];
      const seg = len[i] - len[i - 1];
      const u = seg > 0 ? Math.max(0, Math.min(1, ((px - a.x) * (b.x - a.x) + (py - a.y) * (b.y - a.y)) / (seg * seg))) : 0;
      const x = a.x + (b.x - a.x) * u;
      const y = a.y + (b.y - a.y) * u;
      const dist = Math.hypot(x - px, y - py);
      if (dist < best.dist) best = { x, y, dist, s: len[i - 1] + seg * u };
    }
    return best;
  }

  // 弧長 s 在折線上對應的座標（s 超過腿長就落在腿尾）
  function legPointAt(leg, s) {
    const pts = legPts(leg);
    const len = legLens(leg);
    const total = len[len.length - 1];
    if (s >= total) return pts[pts.length - 1];
    let i = 1;
    while (i < len.length && len[i] < s) i++;
    const a = pts[i - 1];
    const b = pts[i];
    const seg = Math.max(1e-6, len[i] - len[i - 1]);
    const k = (s - len[i - 1]) / seg;
    return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
  }

  // 頂點 i 的轉向回 cos（1＝直線，-1＝回頭）
  function legTurn(pts, i) {
    const a = pts[i - 1];
    const b = pts[i];
    const c = pts[i + 1];
    const ux = b.x - a.x, uy = b.y - a.y;
    const vx = c.x - b.x, vy = c.y - b.y;
    const lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
    if (lu < 1e-6 || lv < 1e-6) return 1;
    return (ux * vx + uy * vy) / (lu * lv);
  }

  // 投影點之後第一個「真的會轉」的拐點。站方 route() 的折線每格就有一個點（main:18881 每格塞一個點、18886-18894 再拿 ±3 格平均平滑），
  // 舊版拿「下一個頂點」當拐點 ⇒ 前瞻 8*ie 被壓成一格、搖桿永遠指著腳下，實測 187 幀往牆上指。
  function nextCorner(leg, s) {
    const pts = legPts(leg);
    const len = legLens(leg);
    if (!pts || pts.length < 3) return null;
    for (let i = 1; i < pts.length - 1; i++) {
      if (len[i] <= s + 1) continue;
      if (legTurn(pts, i) < STORY_CORNER_COS) return len[i];
    }
    return null;
  }

  // 站方只在 lineClear(人物→點) 時才畫得出箭頭（main:29213），取點也照這條：從想去的點往回退到看得見的那一點
  function clearAhead(walk, px, py, leg, from, to) {
    const span = Math.max(0, to - from);
    const step = span / 6;
    for (let k = 0; k <= 6; k++) {
      const s = to - step * k;
      const q = legPointAt(leg, s);
      if (!walk || typeof walk.lineClear !== "function" || walk.lineClear(px, py, q.x, q.y)) return q;
      if (s <= from) break;
    }
    return legPointAt(leg, Math.min(to, from + Math.max(STORY_MIN_AIM, step)));
  }

  // 真的沒有腿（無路／算路中）時也不能把搖桿壓在牆上：從目標往腳邊收，收到站方 lineClear 過得了的那一點。
  // 實測 (69,38)→艙內 那種死局，舊版直線朝目標衝有 117 幀頂著牆推、人物原地不動。
  function aimClear(walk, px, py, t) {
    if (!walk || typeof walk.lineClear !== "function") return { x: t.x, y: t.y };
    const dx = t.x - px, dy = t.y - py;
    const span = Math.hypot(dx, dy) || 1;
    const lo = Math.min(span, STORY_MIN_AIM);          // 至少指到 2 格外，否則搖桿變成零向量
    for (let k = 0; k <= 6; k++) {
      const r = span - (span - lo) * (k / 6);
      if (walk.lineClear(px, py, px + dx / span * r, py + dy / span * r)) return { x: px + dx / span * r, y: py + dy / span * r };
    }
    // 連腳邊兩格都不通 ⇒ 牆就在面前，改挑「離目標方位最近、又看得見」的那個方向，別頂著牆推（每次最多 8 條 lineClear，整條線不到 0.1ms）
    const base = Math.atan2(dy, dx);
    for (let s = 1; s <= 4; s++) {
      for (const sg of [1, -1]) {
        const a = base + sg * s * (Math.PI / 8);
        const q = { x: px + Math.cos(a) * lo, y: py + Math.sin(a) * lo };
        if (walk.lineClear(px, py, q.x, q.y)) return q;
      }
    }
    return { x: px + dx / span * lo, y: py + dy / span * lo };
  }

  // ---- v1.4.23〔劇情傳送點導航〕----
  // 站方的箭頭列是 story.render()（main:29201）算好放在 story.route；planRoute 回 null 時它直接 return，
  // 畫面完全沒有箭頭（失事船「找通往船艙的樓梯」那段就是這樣），玩家只能自己試哪一個傳送圈通得過去。
  // 這裡補一條備援：站方有路就照站方（零成本），沒路就用同一支 walk.route()（main:18817，純 A*、只讀）
  // 自己算；還是不通就逐個「開啟」的圈試「從那個圈的落點能不能到目標」——踩對圈才不會繞整張圖。
  // 只讀邊界：不呼叫 warpAt()（它會寫 walk.lastWarp）、不碰 setWarpOpen()／buildWarps()／updateFlow()。
  const WARP_TILE = 32;                 // main:18611 ta = 64/2
  const WARP_PROBE_MS = 1200;           // 整圖 A* 很貴，比站方自己的 0.5s 更保守
  const WARP_KEEP_MS = 6000;            // 算好的路至少用這麼久（還在往前走就不重算）
  const WARP_STUCK_MS = 1500;           // 離目標的距離連續這麼久都沒縮短 ⇒ 當作卡住
  const WARP_STUCK_PX = 12;
  const WARP_PROBE_MAX = 6;             // 一輪最多試幾個圈（候選改成按「到圈＋落點到目標」排序後，放到 12 跑十組案例結果一模一樣＝只是白燒 A*）
  const WARP_BAD_MS = 12000;            // 在一顆圈上卡住 ⇒ 這麼多毫秒內先換別顆
  const WARP_DEAD_MS = 4000;            // 查過一圈都沒路 ⇒ 這麼久之後再查（整圖 A* 一次 2.5ms，死局一輪要 25 次）
  let warpPlan = null;                  // { key, at, legs, warp, seenAt, seenD, retryAt }
  let warpBad = new Map();              // 圈名 → 黑到什麼時候（只記我們自己踩過又卡住的圈，不記站方白名單）
  let warpLastWarp = -2;                // 站方踩圈時寫 walk.lastWarp（main:18679），我們只讀它判「剛傳送過」
  let warpSeen = { at: 0, d: Infinity }; // 離目標最近一次的進度（沿箭頭也要數，否則卡死也不會換路）
  let arrowsSkipUntil = 0;              // 脫腿之後這麼多毫秒內先走自算，別繼續沿那條已經走不到的箭頭

  // ---- v1.4.25〔劇情走位換一條世界座標的通道〕----
  // 站方把搖桿／鍵盤當「鏡頭方向」：main:32285／32288 算出來的 (c,u) 要先過 JY()（common.js:53462 依 Vt.yaw 旋轉）
  // 才加進座標，只有 run.movePath 這條（main:32299 直接 (頭部−人物) 當方向）拿的是世界座標。Q／E 與拖曳都會轉鏡頭
  // （main:32569 `Vt$1.targetYaw += s*t*1.3`，1.3rad/s），轉過之後我們的世界方向被又旋一次 ⇒ 人物朝旁邊走。
  // 兩條通道互斥：touchMove 非零時站方 main:32291 立刻清掉 movePath，所以改寫 path 之前一定先把搖桿歸零。
  const STORY_MANUAL_MS = 2500;         // 玩家自己點地之後這麼多毫秒內不搶方向
  let storyPath = null;                 // 我們寫進 run.movePath 的那個陣列（用 identity 分辨是玩家點的還是我們的）
  let storyForeign = null;              // 上次看到的那個「不是我們寫的」陣列；只在新路線出現時才重新計時，否則玩家的路被卡住就永不接手
  let storyManualUntil = 0;
  let storyYieldStick = false;          // 這一幀在 tickStory 之前已有別的移動模組寫過搖桿（躲怪／追 BOSS／扶人）
  let storyDrop = 0;                    // 這一幀發現「我們上一幀寫的 path 被站方收走」（32290 人物死亡、32291 鍵盤或搖桿非零都會收走）
  let storyWhy = "";                    // 收走那一幀讀到的原因碼：亡／鍵／桿／站
  let storyDriveTo = null;              // 上一幀那個點地目標的座標；用它分辨「站方吃掉那個點」與「方向被收走」

  // 只收掉「我們那條」點地路線（不動搖桿：該幀可能是躲怪／追 BOSS 在寫方向，搶著歸零會把他們踩掉）
  function dropStoryPath(r) {
    if (r && r.movePath === storyPath) r.movePath = null;
    storyPath = null;
    storyForeign = null;
    storyDriveTo = null;
    storyDrop = 0;
    storyWhy = "";
  }

  // 交還方向：劇情自己推過人（上一幀 mode＝story／off）才歸零；是別人這一幀在推就留著他的手，否則劇情空檔會把避障踩掉
  function storyStop(r) {
    if (!storyYieldStick) setMove(r, 0, 0);
  }

  // 交還方向：搖桿一定歸零（舊版沒歸零＝站方每幀都照最後那次輸入繼續推人），是我們那條 path 才一併收掉
  function storyRelease(r) {
    storyStop(r);
    dropStoryPath(r);
  }

  // 世界座標走位：站方的追點是「離頭部 6px 就 shift」（main:32295），而我們每幀本來就重算目標，所以只放一個點
  function storyDrive(r, x, y) {
    setMove(r, 0, 0);
    storyPath = [{ x, y }];
    storyForeign = null;
    storyDriveTo = { x, y };
    r.movePath = storyPath;
  }

  function pruneBad(now) { for (const [k, v] of warpBad) if (v <= now) warpBad.delete(k); }

  function resetWarpPlan(r) {
    warpPlan = null; warpLastWarp = -2; warpBad = new Map(); warpSeen = { at: 0, d: Infinity }; arrowsSkipUntil = 0;
    storyManualUntil = 0;
    dropStoryPath(r);                     // 關掉／換局時別讓人沿我們最後那一點繼續走
  }

  // 站方的圈清單：座標用 walk.warpFrom／warpTo（setWarps 可能把落點挪開，main:18651），開沒開用 walk.closed
  function warpList(r) {
    const walk = r.walk;
    const ws = r.map && Array.isArray(r.map.warps) ? r.map.warps : null;
    if (!walk || !ws || !Array.isArray(walk.warpFrom) || typeof walk.route !== "function") return null;
    const closed = walk.closed instanceof Set ? walk.closed : null;
    const out = [];
    for (let i = 0; i < ws.length; i++) {
      const w = ws[i] || {};
      const f = Array.isArray(walk.warpFrom[i]) ? walk.warpFrom[i] : w.from;
      const t = Array.isArray(walk.warpTo[i]) ? walk.warpTo[i] : w.to;
      if (!Array.isArray(f) || f.length < 2) continue;
      let open = true;
      if (closed) open = !closed.has(i);
      else if (typeof walk.warpOpen === "function") { try { open = !!walk.warpOpen(i); } catch (_) { open = true; } }
      const hasTo = Array.isArray(t) && t.length >= 2;
      out.push({
        i, name: String(w.name || "#" + i), open, hasTo,
        fx: (f[0] + .5) * WARP_TILE, fy: (f[1] + .5) * WARP_TILE,
        tx: hasTo ? (t[0] + .5) * WARP_TILE : NaN, ty: hasTo ? (t[1] + .5) * WARP_TILE : NaN
      });
    }
    return out;
  }

  function warpKey(t, warps) {
    return `${Math.round(t.x)},${Math.round(t.y)}|${(warps || []).map((w) => (w.open ? "1" : "0")).join("")}`;
  }

  // 站方 route() 回 [[{x,y}…], …]（腿尾＝warpFrom 中心，main:18873）；包成我們既有的 {pts,len}
  function legsOf(paths) {
    const out = [];
    for (const pts of paths) {
      if (!Array.isArray(pts) || !pts.length) continue;
      const len = [0];
      for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
      out.push({ pts, len });
    }
    return out.length ? out : null;
  }

  function routeFrom(walk, ax, ay, bx, by) {
    try {
      const p = walk.route(ax, ay, bx, by);
      return Array.isArray(p) && p.length ? legsOf(p) : null;
    } catch (_) { return null; }
  }

  // 「踩上去之後到得了目標」的那個開啟圈：站方把圈當成零成本邊，所以 route(圈落點, 目標) 通＝這個圈就是答案。
  // 還得先「用走的走得到這個圈」：舊版只按直線距離取最近 6 顆、也不查腿通不通，
  // 失事船 (69,38) 那段實測會挑到隔著一整面牆的圈，然後把人物帶進死路。
  function pickWarp(r, warps, t, bad) {
    const p = r.player;
    const walk = r.walk;
    const cand = warps.filter((w) => w.open && w.hasTo).map((w) => {
      const d = Math.hypot(w.fx - p.x, w.fy - p.y);
      const toT = Math.hypot(w.tx - t.x, w.ty - t.y);
      return { w, d, toT, rank: d + toT * .6 };
    });
    cand.sort((a, b) => a.rank - b.rank);
    // 站方自己那組樓梯欄位（main:31524 `gate = {down, up, open, crossed}`，踩到 down 那個圈才 crossGate→lowerFloor）：
    // 開了又還沒走過 ⇒ 直接排到最前面，比逐顆探落點準，也不用多跑一次 A*。
    const gt = r.gate;
    if (gt && gt.open && !gt.crossed) {
      const k = cand.findIndex((c) => c.w.i === gt.down || c.w.i === gt.up);
      if (k > 0) cand.unshift(cand.splice(k, 1)[0]);
    }
    let tried = 0;
    for (const c of cand) {
      if (tried >= WARP_PROBE_MAX) break;
      if (bad && bad.get(c.w.name)) continue;                    // 剛在這顆圈卡住過 ⇒ 這一輪先跳過
      tried++;
      if (!routeFrom(walk, p.x, p.y, c.w.fx, c.w.fy)) continue;   // 用走的到不了圈 ⇒ 不是答案
      if (routeFrom(walk, c.w.tx, c.w.ty, t.x, t.y)) return c.w;
    }
    return null;
  }

  // 回 { legs, idx, warp, tag }；legs=null 時只給 tag 讓面板說清楚卡在哪
  function storyNav(r, t) {
    const walk = r.walk;
    const p = r.player;
    const now = Date.now();
    const d = Math.hypot(t.x - p.x, t.y - p.y);
    // 進度追蹤不分「沿箭頭／自算」：舊版只數自算，站方有箭頭卻走不動時永遠不會換路
    if (d <= warpSeen.d - WARP_STUCK_PX) { warpSeen.d = d; warpSeen.at = now; }
    const stuck = now - warpSeen.at >= WARP_STUCK_MS;
    // 剛踩過圈 ⇒ 舊路線作廢（站方把人物搬到圈的另一側，沿舊腿走只會回頭）
    if (walk && typeof walk.lastWarp === "number" && walk.lastWarp !== warpLastWarp) { warpLastWarp = walk.lastWarp; warpPlan = null; }
    const so = storyOf(r);
    const route = so && so.route;
    const legs0 = route && Array.isArray(route.legs) ? route.legs.filter((l) => !!legPts(l)) : null;
    if (legs0 && legs0.length && now >= arrowsSkipUntil && !stuck) return { legs: legs0, idx: Number.isInteger(route.leg) ? route.leg : 0, warp: null, tag: "沿箭頭" };
    // 站方那條箭頭我們跟不動 ⇒ 6 秒內先走自算。不擋的話下一幀 stuck 一解除就又被拉回沿箭頭，兩邊輪流當主詞＝人物左右擺
    if (stuck && legs0 && legs0.length) arrowsSkipUntil = now + WARP_KEEP_MS;
    const warps = warpList(r);
    if (!warps) return { legs: legs0 && legs0.length ? legs0 : null, idx: 0, warp: null, tag: legs0 && legs0.length ? "沿箭頭" : "直線" };
    const key = warpKey(t, warps);
    if (!warpPlan || warpPlan.key !== key) warpPlan = { key, at: 0, legs: null, warp: null, dead: false, open: 0, retryAt: now - WARP_PROBE_MS, deadAt: 0, seenAt: now, seenD: d };
    if (warpPlan.legs && !stuck && now - warpPlan.at < WARP_KEEP_MS) {
      // 站方這段本來就不畫箭頭（main:29207 用 3*ie），直線接近就好，別為它跑整圖 A*
      return { legs: warpPlan.legs, idx: 0, warp: warpPlan.warp, tag: warpPlan.warp ? `傳${warpPlan.warp.name}` : "自算" };
    }
    if ((d < 3 * WARP_TILE || (t.gate && d < 8 * WARP_TILE)) && (typeof walk.lineClear !== "function" || walk.lineClear(p.x, p.y, t.x, t.y))) return { legs: null, idx: 0, warp: null, tag: "直線" };
    // 上一輪查過、開著的圈全都到不了 ⇒ 先維持「無路·開N/M」別每 1.2 秒重跑整圖；站方開了新圈（快取鍵變）才會重新查
    if (warpPlan.dead && now - warpPlan.deadAt < WARP_DEAD_MS) return { legs: null, idx: 0, warp: null, tag: `無路·開${warpPlan.open}/${warps.length}` };
    if (now - warpPlan.retryAt < WARP_PROBE_MS) return { legs: warpPlan.legs, idx: 0, warp: warpPlan.warp, tag: warpPlan.legs ? "自算" : "算路中" };
    warpPlan.retryAt = now;
    warpPlan.at = now;
    let legs = routeFrom(walk, p.x, p.y, t.x, t.y);
    let warp = null;
    if (!legs) {
      pruneBad(now);
      warp = pickWarp(r, warps, t, warpBad);
      if (warp) legs = routeFrom(walk, p.x, p.y, warp.fx, warp.fy);
    }
    if (!legs && warpBad.size) {                 // 黑名單擋掉之後可能反而沒路 ⇒ 清掉再試一次，別把「無路」報早了
      warpBad = new Map();
      warp = pickWarp(r, warps, t, warpBad);
      if (warp) legs = routeFrom(walk, p.x, p.y, warp.fx, warp.fy);
    }
    warpPlan.legs = legs;
    warpPlan.warp = legs ? warp : null;
    warpSeen.at = now;
    warpSeen.d = d;
    if (!legs) {
      const open = warps.filter((w) => w.open).length;
      if (legs0 && legs0.length) return { legs: legs0, idx: Number.isInteger(route.leg) ? route.leg : 0, warp: null, tag: "沿箭頭" };
      warpPlan.dead = true;
      warpPlan.open = open;
      warpPlan.deadAt = now;
      return { legs: null, idx: 0, warp: null, tag: `無路·開${open}/${warps.length}` };
    }
    warpPlan.dead = false;
    return { legs, idx: 0, warp: warpPlan.warp, tag: warpPlan.warp ? `傳${warpPlan.warp.name}` : "自算" };
  }

  // 卡住 ⇒ 記住這顆圈暫時別再踩，並請下一輪重新算路（保留 retryAt，A* 不會因此變成每幀一次）
  function markStuck(warpName) {
    const now = Date.now();
    if (warpName) warpBad.set(warpName, now + WARP_BAD_MS);
    if (warpPlan) { warpPlan.legs = null; warpPlan.warp = null; }
    warpSeen.at = now;
    warpSeen.d = Infinity;
    arrowsSkipUntil = now + 600;                 // 給站方自己的 planRoute 0.6 秒重算，這期間我們走自算那條
  }

  function routeGoal(legs, startIdx, px, py, target, walk) {
    if (!legs || !legs.length) return target;                       // 站方還沒算路 ⇒ 不編造路徑，直線接近
    let idx = Number.isInteger(startIdx) ? startIdx : 0;
    idx = Math.max(0, Math.min(legs.length - 1, idx));
    while (idx + 1 < legs.length) {                                  // 站方那條換腿閘，但不寫回 route.leg
      const head = legPts(legs[idx + 1])[0];
      if (Math.hypot(head.x - px, head.y - py) >= STORY_LEG_SWITCH) break;
      idx++;
    }
    const cur = legs[idx];
    const near = nearestOnLeg(cur, px, py);
    const last = idx === legs.length - 1;
    // 整條腿都不在腳邊 ⇒ 回 null 請呼叫端重新算路。舊版這裡回「下一條腿的頭」，
    // 而腿尾是傳送圈、頭是跨圖的落點（main:18873），直線衝過去就是隔著一張地圖搖搖桿。
    if (near.dist > STORY_OFFPATH) return null;
    const len = legLens(cur);
    let want = near.s + STORY_LOOKAHEAD;
    const corner = nextCorner(cur, near.s);
    if (corner !== null && corner < want) want = corner;             // 先跟到下一個拐點，那才是箭頭指的方向
    if (!last) want = Math.min(want, len[len.length - 1]);           // 非最後一條腿：不能越過腿尾（腿尾是傳送圈，不是任務目標）
    else if (target && typeof target.x === "number") want = Math.min(want, len[len.length - 1]);
    return clearAhead(walk, px, py, cur, near.s, want);
  }

  function tickStory(r) {
    const out = { nav: "—", adv: 0, warp: "", bad: 0 };
    const st = storyOf(r);
    if (!st) { out.nav = "無劇情"; storyRelease(r); return out; }
    // autoStory＝走路＋跳對話（v1.3.3 以來的行為，不因為拆了新開關而變），autoDialog＝只跳對話不碰搖桿。
    const walk = !!MOD.mods.autoStory;
    const talk = walk || !!MOD.mods.autoDialog;
    if (r.state === "cutscene") {
      out.nav = "對話";
      storyRelease(r);                                  // 對話期間絕不留方向：站方 cutscene 之後就照原樣繼續推人
      if (!talk || !st.sayDone || typeof st.advance !== "function") return out;
      const now = Date.now();
      if (now - storyAdvAt < 900) return out;      // 一次按一句，別把整段對話閃完
      storyAdvAt = now;
      try { st.advance(); out.adv = 1; } catch (_) {}
      return out;
    }
    if (r.state !== "playing") { out.nav = r.state || "—"; storyRelease(r); return out; }
    if (!walk) { out.nav = "只跳對話"; storyRelease(r); return out; }
    if (r.player && r.player.dead) { out.nav = "陣亡"; storyRelease(r); return out; }   // main:32290 `if (n) c=0,u=0,this.movePath=null`（n＝player.dead） ⇒ 死了寫路也沒用，別再假裝在走
    const t = storyTarget(r);
    if (!t) {
      // v1.5.5：劇情任務沒有目標點（例如「擊敗 Ghostring」quest(..., null)）⇒ 場上有王就走過去打，沒有才原地等。
      const nb = nearestBoss(r);
      if (nb && nb.d > 140 && r.player && !r.player.dead) {
        const nav = storyNav(r, nb.boss);
        const g = nav.legs ? routeGoal(nav.legs, nav.idx, r.player.x, r.player.y, nb.boss, r.walk) : aimClear(r.walk, r.player.x, r.player.y, nb.boss);
        if (g) { storyDrive(r, g.x, g.y); lastMoveMode = "story"; out.nav = "追王" + Math.round(nb.d) + "px"; return out; }
      }
      out.nav = nb ? "打王中" : "無目標"; storyStop(r); dropStoryPath(r); return out;
    }
    const nowTs = Date.now();
    // 玩家自己點地 ⇒ 站方 moveTo() 會把 run.movePath 換成另一個陣列（main:32413），identity 不對就不是我們寫的
    if (r.movePath && r.movePath !== storyPath && r.movePath !== storyForeign) { storyForeign = r.movePath; storyPath = null; storyManualUntil = nowTs + STORY_MANUAL_MS; }
    if (nowTs < storyManualUntil) { storyStop(r); out.nav = "手動"; return out; }
    const p = r.player;
    const d = Math.hypot(t.x - p.x, t.y - p.y);
    // 上一幀寫的 path 這幀不在站方手上 ⇒ 要分清「站方吃掉了那個點」（main:32295 離點 6px 就 shift，代表我們真的在走）
    // 與「方向被收走」（32290 死亡／32291 鍵盤或搖桿非零），後者才是卡住；原因直接讀站方欄位攤上牌，不靠速度門檻猜。
    if (storyPath && r.movePath !== storyPath) {
      const eaten = !!storyDriveTo && Math.hypot(p.x - storyDriveTo.x, p.y - storyDriveTo.y) < 14;
      storyDrop = eaten ? 0 : 1;
      storyWhy = eaten ? "" : (p.dead ? "亡" : (r.keys && r.keys.size ? "鍵" : (r.touchMove && (r.touchMove.x || r.touchMove.y) ? "桿" : "站")));
    } else { storyDrop = 0; storyWhy = ""; }
    // v1.5.4：近而且看得見才算抵達——失事船那段的樓梯就在拱門牆後、直線不到 40px，舊版在這裡就停了。
    const seeT = t.gate || !r.walk || typeof r.walk.lineClear !== "function" || (() => { try { return r.walk.lineClear(p.x, p.y, t.x, t.y); } catch (_) { return true; } })();
    if (d < (t.gate ? 6 : 40) && seeT) { out.nav = t.gate ? "踩階梯" : "抵達"; storyRelease(r); return out; }
    const nav = storyNav(r, t);
    const aimAt = nav.warp ? { x: nav.warp.fx, y: nav.warp.fy } : t;
    let goal = nav.legs ? routeGoal(nav.legs, nav.idx, p.x, p.y, aimAt, r.walk) : aimClear(r.walk, p.x, p.y, aimAt);
    if (!goal) { markStuck(nav.warp ? nav.warp.name : ""); goal = aimClear(r.walk, p.x, p.y, t); }   // 整條腿都不在腳邊 ⇒ 記下這顆圈、重新算路，這幀朝目標能看見的那一點走
    // v1.4.49（取自 JERRY 版）：自動走位也開著時，邊走劇情邊躲怪——往目標的方向加上躲怪推力，推出去的點過得了站方 lineClear 才採用。
    let dodge = false;
    if (MOD.mods.autoKite && d > 60) {
      try {
        const mv = moveVector(r, { radius: MOD.mods.kiteRadius });
        if (mv.mode === "flee") {
          const gx = goal.x - p.x, gy = goal.y - p.y, gl = Math.hypot(gx, gy) || 1;
          const dx = gx / gl + mv.x * 1.4, dy = gy / gl + mv.y * 1.4, dl = Math.hypot(dx, dy) || 1;
          const q = { x: p.x + dx / dl * 96, y: p.y + dy / dl * 96 };
          if (!r.walk || typeof r.walk.lineClear !== "function" || r.walk.lineClear(p.x, p.y, q.x, q.y)) { goal = q; dodge = true; }
        }
      } catch (_) {}
    }
    storyDrive(r, goal.x, goal.y);
    lastMoveMode = "story";
    out.warp = nav.warp ? nav.warp.name : "";
    out.bad = warpBad.size;
    out.drop = storyDrop;
    out.why = storyWhy;
    out.nav = `${Math.round(d)}px·${t.gate ? "階梯·" : ""}${nav.tag}` + (dodge ? "·躲" : "") + (storyDrop ? "·收" + storyWhy : "");
    return out;
  }

  // ---- 自動追打 BOSS ----
  // 活著的 BOSS 在 run.bosses（main:1038129 `this.bosses.push(l)`，與 run.enemies 是同一批 Enemy 物件），
  // 排程在 run.script.bosses[run.nextBoss]＝[{id,t}]（main:171000 scheduledBoss：`game.time - game.hostLag >= entry.t` 才刷，
  // mvp 還要 `game.gate.crossed`）。座標不預測：站方是到點當下才用 mvpAt／rareAt／arena／group 定位置。
  // 這一頁只讀 boss.x／y／hp／maxHp／def、nextBoss、script.bosses、hostLag，不改 BOSS 血量、
  // 不寫 bossKills／mvpsKilled，也不碰站方的掉落記帳欄位（見逆向報告 §4 紅線）。
  function bossLabel(b) {
    const d = b && b.def;
    return String((d && d.id) || (b && b.id) || "boss");
  }

  // v1.6.25〔吸怪〕三站共用：把怪拉到人身邊。2026-12-20 回報「BOSS 卡在牆上，近戰打不到」＝站方出生點落在牆格（不可走格），
  // 怪自己走不出來、近戰也碰不到。做法只改那隻怪的 x／y（站方每幀照 x／y 畫圖與判定命中），落點挑人周圍「可走格」，
  // 可走格判定用站方自己的 walk.walkable／nearestWalkable（三站 bundle 都有），擊退速度 kx／ky 一併歸零免得又被推回牆裡。
  // 「只吸 BOSS」：BOSS 離人超過 160px 或站在不可走格就拉到 70px 內。「全圖吸怪」：所有怪離人超過 260px 就拉到 120px 圈內，一次最多 60 隻。
  // 不吸：組隊／PVP（位置走連線同步，硬改只會跳回去還可能不同步）、站方非 playing（過場、選卡、結算）、人倒地。世界王那局 licOk() 本來就是 false，不會跑到這裡。
  const pullSt = { at: 0, n: 0, last: "", movedAt: 0 };
  function pullWalk(r, x, y) {
    const w = r && r.walk;
    if (!w || typeof w.walkable !== "function") return true;
    try { return !!w.walkable(x, y); } catch (_) { return true; }
  }
  function pullSpot(r, p, rad) {
    const w = r.walk;
    for (let k = 0; k < 8; k += 1) {
      const a = Math.random() * Math.PI * 2, d = rad * (0.55 + Math.random() * 0.45);
      let x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d;
      if (!pullWalk(r, x, y)) {
        if (!w || typeof w.nearestWalkable !== "function") continue;
        let q = null;
        try { q = w.nearestWalkable(x, y); } catch (_) { q = null; }
        if (!q || !Number.isFinite(q[0]) || !Number.isFinite(q[1]) || Math.hypot(q[0] - p.x, q[1] - p.y) > rad * 2) continue;
        x = q[0]; y = q[1];
      }
      return [x, y];
    }
    return [p.x, p.y];
  }
  function tickPull(r) {
    const mode = String(MOD.mods.pullMode || "off");
    if (mode !== "boss" && mode !== "all") { pullSt.last = ""; return; }
    const now = Date.now();
    if (now - pullSt.at < 400) return;
    pullSt.at = now;
    const p = r.player;
    if (r.state !== "playing" || !p || p.dead || typeof p.x !== "number") return;
    if (r.coop || r.pvp || r.standaloneParty) { pullSt.last = "組隊/PVP不吸"; return; }
    const boss = mode === "boss";
    const list = boss ? (Array.isArray(r.bosses) ? r.bosses : []) : (Array.isArray(r.enemies) ? r.enemies : []);
    const far = boss ? 160 : 260, rad = boss ? 70 : 120, cap = boss ? 8 : 60;
    let moved = 0, wall = 0;
    for (const e of list) {
      if (moved >= cap) break;
      if (!e || e.dead || e.removed || typeof e.x !== "number" || typeof e.y !== "number") continue;
      const stuck = !pullWalk(r, e.x, e.y);
      if (!stuck && Math.hypot(e.x - p.x, e.y - p.y) < far) continue;
      const [x, y] = pullSpot(r, p, rad);
      try { e.x = x; e.y = y; if (typeof e.kx === "number") e.kx = 0; if (typeof e.ky === "number") e.ky = 0; moved += 1; if (stuck) wall += 1; } catch (_) {}
    }
    pullSt.n += moved;
    if (moved) { pullSt.movedAt = now; pullSt.last = (boss ? "BOSS" : "怪") + moved + (wall ? "·牆" + wall : ""); }
    else if (now - pullSt.movedAt > 3000) pullSt.last = boss ? "BOSS待命" : "待命";
  }

  function nearestBoss(r) {
    const p = r && r.player;
    const list = r && Array.isArray(r.bosses) ? r.bosses : [];
    if (!p) return null;
    let best = null;
    let bd = Infinity;
    for (const b of list) {
      if (!b || b.dead || typeof b.x !== "number" || typeof b.y !== "number") continue;
      if (hiddenNow(r, b)) continue;
      const d2 = (p.x - b.x) * (p.x - b.x) + (p.y - b.y) * (p.y - b.y);
      if (d2 < bd) { bd = d2; best = b; }
    }
    return best ? { boss: best, d: Math.sqrt(bd) } : null;
  }

  function liveBossCount(r) {
    const list = r && Array.isArray(r.bosses) ? r.bosses : [];
    return list.filter((b) => b && !b.dead).length;
  }

  function nextBossCountdown(r) {
    const sc = r.script && Array.isArray(r.script.bosses) ? r.script.bosses : null;
    if (!sc) return "";
    const e = sc[Math.max(0, Math.floor(r.nextBoss || 0))];
    if (!e || typeof e.t !== "number") return "無排程";
    const left = Math.round(e.t - Math.max(0, (r.time || 0) - (r.hostLag || 0)));
    return left > 0 ? `約 ${left}s` : "即將出現";
  }

  // 純計算：只回方向，不寫搖桿（寫入者仍然只有 tickMods 一處，方便覆核）。
  function tickBoss(r) {
    const out = { mode: "—", chasing: false, x: 0, y: 0, name: "", dist: 0, hp: "", next: "" };
    const p = r && r.player;
    if (!p) return out;
    const t = nearestBoss(r);
    if (!t) { out.mode = "無"; out.next = nextBossCountdown(r); return out; }
    out.name = bossLabel(t.boss);
    out.dist = Math.round(t.d);
    if (typeof t.boss.hp === "number" && typeof t.boss.maxHp === "number" && t.boss.maxHp > 0) {
      out.hp = `${Math.max(0, Math.round((t.boss.hp / t.boss.maxHp) * 100))}%`;
    }
    const keep = Math.max(60, Number(MOD.mods.bossKeep) || 220);
    // 已在保持距離內就不要再貼臉：把這一幀交回一般走位（躲／撿），讓範圍武器自己打。
    if (t.d <= keep) { out.mode = "貼身"; return out; }
    const v = toward(p.x, p.y, t.boss.x, t.boss.y);
    const st = steerInsideBounds(r, p, v.x, v.y);
    out.x = st.x;
    out.y = st.y;
    out.chasing = true;
    out.mode = t.boss.def && t.boss.def.boss === "mvp" ? "追M" : "追";
    return out;
  }

  // ---- 隱藏大廳玩家與寵物 ----
  // 大廳人物／寵物是 PIXI 容器（view），CSS 蓋不掉；改把 view.visible 關掉，
  // 名字標牌是 DOM（#lobby-labels 的 .lobby-name.other）走 CSS。站方每幀只寫 label.hidden，
  // 不會碰 visible（main:37530），所以我們的設定不會被回寫蓋掉。
  // 自己的角色留-visible（要點 NPC、要看站位），但自己的寵物照使用者要求一起藏。
  function setViewVisible(v, vis) {
    if (v && typeof v === "object" && "visible" in v && v.visible !== vis) {
      try { v.visible = vis; } catch (_) {}
    }
  }

  function applyHideLobby(scene) {
    const hideOn = !!MOD.mods.hideLobby && licOk();
    try { document.documentElement.classList.toggle("svm-hidelobby", hideOn); } catch (_) {}
    const l = scene && typeof scene === "object" && scene.others ? scene : MOD.lobby;
    if (!l) return;
    const vis = !hideOn;
    setViewVisible(l.pet && l.pet.view, vis);
    setViewVisible(l.falcon && l.falcon.view, vis);
    const others = l.others && typeof l.others.values === "function" ? l.others.values() : null;
    if (!others) return;
    for (const o of others) {
      if (!o) continue;
      setViewVisible(o.player && o.player.view, vis);
      setViewVisible(o.pet && o.pet.view, vis);
      setViewVisible(o.falcon && o.falcon.view, vis);
    }
  }

  // v1.4.6：藏路人要趕在站方自己建人的當下，不能只靠 60ms 輪詢。站方收到 join 封包會把整個人
  // destroy 再 addOther 重建（main:3552～3554＋main:37413），新建的 view 預設 visible=true；
  // 寵物與鷹還會在 setLook／syncPet（main:36144／36155／37128／37131）裡重建。舊版只在輪詢裡補刀
  // ⇒ 使用者看到的「秒出現秒消失」。改成掛在站方自己那兩個入口：addOther 建完當場就藏（同一條
  // 同步呼叫鏈，一幀都不露），render 之後再補一次擋那些重建。掛的是 prototype、每個方法只包一次。
  const hookedLobbyProtos = new WeakSet();
  const lobbyHookInfo = { addOther: 0, render: 0, wraps: 0 };

  function hookLobbyProto(proto) {
    if (!proto) return false;
    if (hookedLobbyProtos.has(proto)) return true;
    let done = false;
    for (const name of ["addOther", "render"]) {
      const orig = proto[name];
      if (typeof orig !== "function" || orig.svmHideHook) continue;
      const wrapped = function () {
        // v1.6.16〔南門〕philforge 進南門是站方 new 一個新的大廳實例（南門的遠征隊長／節慶／聖誕／特殊副本 NPC 都掛在它身上），
        // 舊版還抓著噴泉廣場那個舊實例 ⇒ 在南門找不到任何 NPC。現在以「這一幀真的在畫的那個大廳」為準。
        if (name === "render" && MOD.lobby !== this) { try { captureLobby(this); } catch (_) {} }
        // v1.4.44：站方其他玩家的造型是 async loadLook()，在兩幀之間才把新 view 掛進場景；舊版在 render「之後」才藏＝新 view 先被畫出一幀。
        // render 改成畫之前先藏（同一幀就不會露），之後再補一次擋 render 內部重建的；addOther 照舊建完當場藏。
        if (MOD.mods.hideLobby && name === "render") { try { applyHideLobby(this); } catch (_) {} }
        const out = orig.apply(this, arguments);
        // 開關關著時一律不碰：還原交給 60ms 輪詢那一次，別在站方每幀裡做無用的 DOM 走訪。
        if (MOD.mods.hideLobby) { try { applyHideLobby(this); } catch (_) {} }
        return out;
      };
      wrapped.svmHideHook = name;
      proto[name] = wrapped;
      lobbyHookInfo[name] = 1;
      lobbyHookInfo.wraps += 1;
      done = true;
    }
    if (done) hookedLobbyProtos.add(proto);
    return done;
  }

  function hookLobby(obj) {
    if (!obj) return false;
    let proto = null;
    try { proto = Object.getPrototypeOf(obj); } catch (_) { return false; }
    return hookLobbyProto(proto);
  }

  // ---- 主輪詢 ----
  let kiteWasOn = false;
  let lastKillAt = 0;

  function killAll(r) {
    if (!r || typeof r.killEnemy !== "function") return 0;
    let n = 0;
    for (const e of (r.enemies || []).slice()) {
      // v1.6.46：王戰中只清小怪，不秒蟻后（秒殺沒有傷害就沒有討伐點，還可能讓伺服器判成異常）
      if (wbHoldNow && e && e.def && e.def.boss) continue;
      if (e && !e.dead) { try { r.killEnemy(e); n++; } catch (_) {} }
    }
    return n;
  }

  // 生成 BOSS／精英：只走站方自己的出生入口（main:30740 spawnBoss／main:31259 spawnEnemy），
  // id 一律現取站方關卡資料（script.bosses／mixPool／當前 wave.pool），不寫死怪表。
  // forceElite 那條（main:4829）不會動 nextEliteAt，所以不干擾站方自己的精英節奏。
  let spawnCursor = 0;
  let bossCursor = 0;

  function spawnBlockReason(r) {
    if (!r || typeof r !== "object") return "不在局內";
    if (r.coop && r.coop.replica) return "隊友視角（非房主）不生成";
    if (typeof r.spawnEnemy !== "function") return "站方沒有生成入口";
    return "";
  }

  function currentMobPool(r) {
    const script = r.script;
    if (!script) return [];
    // 站方取池的順序就是 mixPool ?? wave.pool（main:4939），mixPool 是 Run 欄位（main:29900）。
    if (Array.isArray(r.mixPool) && r.mixPool.length) return r.mixPool;
    let pool = [];
    try {
      const t = typeof r.waveTime === "number" ? r.waveTime : 0;
      const waves = Array.isArray(script.waves) ? script.waves : [];
      const wave = waves.find((w) => t >= w.from && t < w.to) || waves[waves.length - 1];
      if (wave && Array.isArray(wave.pool)) pool = wave.pool;
    } catch (_) {}
    if (!pool.length) {
      const live = [];
      for (const e of (r.enemies || []).slice(0, 40)) {
        const id = e && e.def && e.def.id;
        if (id && !e.def.boss) live.push(id);
      }
      pool = live;
    }
    return pool;
  }

  function spawnEliteAt(r) {
    const blocked = spawnBlockReason(r);
    if (blocked) return { ok: false, note: blocked };
    const pool = currentMobPool(r);
    if (!pool.length) return { ok: false, note: "這關查不到怪物清單，生成不了" };
    const id = pool[Math.floor(Math.random() * pool.length)];
    let e = null;
    try { e = r.spawnEnemy(id, r.mobHp, true, undefined, true); } catch (_) { e = null; }
    if (!e) return { ok: false, note: `站方不肯生成 ${id}` };
    spawnCursor += 1;
    return { ok: true, note: `精英 ×1（${id}）｜本局已生成 ${spawnCursor}` };
  }

  function spawnBossBy(r, index) {
    const blocked = spawnBlockReason(r);
    if (blocked) return { ok: false, note: blocked };
    const list = (r.script && Array.isArray(r.script.bosses) ? r.script.bosses : []).filter((b) => b && b.id);
    if (!list.length) return { ok: false, note: "這關的 BOSS 清單是空的（純刷怪關）" };
    const i = Number.isFinite(index) ? Math.min(list.length - 1, Math.max(0, index)) : (bossCursor % list.length);
    const entry = list[i];
    let x = 0;
    let y = 0;
    try {
      const p = r.player;
      x = (p && typeof p.x === "number" ? p.x : 0) + 220;
      y = (p && typeof p.y === "number" ? p.y : 0) + 40;
      if (r.walk && typeof r.walk.nearestWalkable === "function") {
        const w = r.walk.nearestWalkable(x, y);
        if (Array.isArray(w)) { x = w[0]; y = w[1]; }
      }
    } catch (_) {}
    let boss = null;
    if (typeof r.spawnBoss === "function") { try { boss = r.spawnBoss(entry.id, x, y); } catch (_) { boss = null; } }
    if (!boss) return { ok: false, note: `站方不肯生成 ${entry.id}` };
    spawnCursor += 1;
    bossCursor += 1;
    return { ok: true, note: `BOSS ${i + 1}/${list.length}（${entry.id}）｜場上 BOSS ${(r.bosses || []).length}` };
  }

  // ---- 隊伍（co-op）----
  // 只讀站方自己算好的欄位：run.coop.mates（main:38019 那筆記錄：avatar／down／hp／name）、
  // players()（main:37850，回傳「人數」而不是陣列）、partyScale()（main:37853，查 x$ 表）。
  // 站方的「扶人」是在「倒地那端」自己的客戶端計 3 秒（main:38253-38257，距離 _U＝80、秒數 L0＝3），
  // 完成後才由站方叫 revivePlayer(0.3)（main:32570）。我們絕不自己調那條，也不碰邀請／回覆（main:3156／3159），
  // 只做一件事：把活著的角色走到倒地隊友旁邊，剩下交給站方。
  const MATE_NEAR = 96;
  function mateList(r) {
    const m = r && r.coop && r.coop.mates;
    if (!m || typeof m.values !== "function") return [];
    const out = [];
    try {
      for (const v of m.values()) if (v && v.avatar) out.push(v);
    } catch (_) {}
    return out;
  }
  function partySize(r) {
    const c = r && r.coop;
    if (!c || typeof c.players !== "function") return 0;
    try { return Number(c.players()) || 0; } catch (_) { return 0; }
  }
  function mateDown(it) {
    return !!(it && (it.down || (it.avatar && it.avatar.player && it.avatar.player.dead)));
  }
  function downedMateTarget(r) {
    const me = r && r.player;
    if (!me || me.dead || partySize(r) < 2) return null;
    let best = null;
    for (const it of mateList(r)) {
      const av = it.avatar;
      if (!av || typeof av.x !== "number" || typeof av.y !== "number") continue;
      if (!mateDown(it)) continue;
      const d = Math.hypot(me.x - av.x, me.y - av.y);
      if (!best || d < best.d) best = { x: av.x, y: av.y, d, name: typeof it.name === "string" ? it.name : "隊友" };
    }
    return best && best.d >= MATE_NEAR ? best : null;
  }
  function partyWatchLine(r) {
    const c = r && r.coop;
    const n = partySize(r);
    if (!c || n < 2) return "";
    let sc = null;
    try { sc = typeof c.partyScale === "function" ? c.partyScale() : null; } catch (_) {}
    let down = 0;
    for (const it of mateList(r)) if (mateDown(it)) down += 1;
    const near = downedMateTarget(r);
    return `隊伍 ${n} 人·${c.replica ? "隊員端" : c.isHost ? "房主" : "單機"}`
      + (sc ? ` 怪×${sc.count} HP×${sc.hp} BOSS×${sc.boss}` : "")
      + (down ? ` 倒地${down}${near ? `·最近${Math.round(near.d)}px` : "·已靠近"}` : "");
  }

  let lastVac = { loot: 0, chest: 0, zeny: 0, poor: 0 };
  let dropMark = { loot: 0, chest: 0, zeny: 0, poor: 0 };   // v1.4.30〔T32〕站方生成那一幀標了幾顆（與輪詢分開數）
  let lastStage = { chose: 0, rushed: 0, pressed: "" };
  let lastMoveMode = "off";
  let lastBoss = { mode: "—", chasing: false, x: 0, y: 0, name: "", dist: 0, hp: "", next: "" };
  let manualUntil = 0;
  let manualPath = null;

  function setMove(r, x, y) {
    if (r && r.touchMove) { r.touchMove.x = x; r.touchMove.y = y; }
  }

  // 換一局（captureRun）時把走位／推關的計時狀態清掉，避免沿用上一局的滯留時間
  function resetAutoState() {
    speedAcc = 0;
    speedBudgetHits = 0;
    speedMeter = { t0: 0, w0: 0, ratio: 0 };
    spawnCursor = 0;
    bossCursor = 0;
    wanderX = 0;
    wanderY = 0;
    wanderAt = 0;
    pickWaitAt = 0;
    manualUntil = 0;
    wdArmAt = 0;
    wdActAt = 0;
    wdRescue = 0;
    wdSkip = 0;
    wdLast = "";
    kiteWasOn = false;
    lastMoveMode = "off";
    lastVac = { loot: 0, chest: 0, zeny: 0, poor: 0 };
    dropMark = { loot: 0, chest: 0, zeny: 0, poor: 0 };
    lastStage = { chose: 0, rushed: 0, pressed: "" };
    storyAdvAt = 0;
    resetWarpPlan(MOD.run);
    lastStory = { nav: "—", adv: 0, warp: "" };
    lastBoss = { mode: "—", chasing: false, x: 0, y: 0, name: "", dist: 0, hp: "", next: "" };
  }

  // ---- 升級／Deity／寶箱卡住看門狗 ----
  // 站方把 autoPick／autoChest 的 choose() 塞進 queueMicrotask，守門寫的是「當下那一刻的 state 必須是 levelup」
  // （main:44663／44706）。那一刻對不上，站方既不建選卡 DOM、也不選牌；而 levelup 本身就是站方的暫停態
  // （main:38089），HUD 那條「pendingLevelUps>0 且 state!=='levelup' 才補開窗」的保險（main:38135）也永遠踩不到
  // ⇒ 局凍在 levelup、畫面上什麼都沒有。handlePicker() 只在選卡 DOM 掛著時有作用（沒卡就 return，
  // v1.4.9 另外補上兩種「無人認領」：hand 掛著但窗被收掉（改吃 hand 本體那批牌），以及 pending 已歸零
  // 卻還卡在 levelup 的髒旗標（站方 choose() 中途擲錯就會留這樣）——後者只呼叫站方自己的 levelsDone()。
  // 那條 9 秒兜底也進不去），所以「沒有 DOM 的 levelup」必須另外盯。
  // 看門狗只補「站方原本要做的那一次選擇」：牌面一律吃 rollChoices／rollChest 暫存下來的備選，
  // 備選被用掉或過期就只回報、不擅自重抽（重抽會改站方那輪的隨機結果）。
  const WD_ARM_MS = 220;      // levelup 無窗：microtask 在本輪任務結束就衝完，220ms 已夠（舊值 700 是連環升級凍圖的主因之一）
  const WD_QUEUE_MS = 2500;   // playing＋待升級：站方 leveledUp() 自己排了 u7 延遲（main:32509），門檻放寬
  const WD_RATE_MS = 260;     // 出手節奏：連環升級（pendingLevelUps>1）每張都要等這個間隔，舊值 1200＝一次凍兩三秒
  const WD_STALE_MS = 2500;   // 旗標髒了的 levelup：多等一點，別吃到站方過場與神格窗自己收合的那幾百毫秒
  let wdArmAt = 0;
  let wdActAt = 0;
  let wdRescue = 0;
  let wdSkip = 0;
  let wdLast = "";

  function pickStallKind(r) {
    if (!r) return "";
    if (r.state === "levelup") {
      if (r.skillDeityPending) return "deity";
      // hand 有值只代表站方「打算」讓玩家挑；窗沒真的掛著就沒人接手，這時吃 hand 裡那批牌，不是重抽。
      if (r.hand) {
        if (openPicker()) return "";
        if (Array.isArray(r.hand.level) && r.hand.level.length) return "level";
        if (Array.isArray(r.hand.chest) && r.hand.chest.length) return "chest";
        return "stale";
      }
      if (r.openingChest) return "chest";
      // pending 已歸零卻還卡在 levelup＝旗標髒了（站方 choose() 中途擲錯、或神格窗沒落地才會留這樣）
      return (r.pendingLevelUps || 0) > 0 ? "level" : "stale";
    }
    if (r.state === "playing" && !r.hand && !r.openingChest && !r.banking && (r.pendingLevelUps || 0) > 0) return "queue";
    return "";
  }

  function wdState() {
    return { armAt: wdArmAt, actAt: wdActAt, rescue: wdRescue, skip: wdSkip, last: wdLast, kind: pickStallKind(MOD.run) };
  }

  // 狀態列那顆計數只在真的盯到卡住、或救過場時出現，平常不佔寬度（這行曾被折線頂掉整區開關）。
  function wdTag() {
    return !wdRescue && !wdSkip && !wdArmAt ? "" : ` 卡${wdRescue}${wdSkip ? "/" + wdSkip : ""}`;
  }

  function tickPickWatchdog(r) {
    const kind = pickStallKind(r);
    // 選卡 DOM 掛著 → handlePicker 管；無盡塔選牌 → tickStage 管；死了／結算 → 一律不代決
    if (!kind || (r.player && r.player.dead) || openPicker() || (r.endless && r.endless.state === "pick")) { wdArmAt = 0; return ""; }
    const now = Date.now();
    if (!wdArmAt) wdArmAt = now;
    const armMs = kind === "queue" ? WD_QUEUE_MS : kind === "stale" ? WD_STALE_MS : WD_ARM_MS;
    if (now - wdArmAt < armMs || now - wdActAt < WD_RATE_MS) return "";
    const m = MOD.mods;
    if (kind !== "queue" && kind !== "stale" && (kind === "chest" ? !m.autoChest : !m.autoPick)) { wdLast = kind + "·未開自動"; return ""; }
    wdActAt = now;
    if (kind === "stale") {
      // 只收站方自己那條「升級流程結束」的入口（main:32149 levelsDone）：不造牌、不重抽、不改 pending。
      if (r.banking || r.bankOpen || r.openingChest || typeof r.levelsDone !== "function") { wdSkip++; wdLast = "stale·不接手"; wdArmAt = 0; return ""; }
      try {
        r.levelsDone();
        wdRescue++; wdLast = "stale·收合";
        notePick("升級", "watchdog-done", "");
      } catch (_) { wdSkip++; wdLast = "stale·失敗"; }
      wdArmAt = 0;
      return "stale";
    }
    if (kind === "queue") {
      if (typeof r.openLevelUp !== "function") { wdSkip++; wdLast = "queue·無入口"; return ""; }
      try {
        r.openLevelUp();
        wdRescue++; wdLast = "queue·開窗";
        notePick("升級", "watchdog-open", "");
      } catch (_) { wdSkip++; wdLast = "queue·失敗"; }
      wdArmAt = 0;
      return "queue";
    }
    if (kind === "level") {
      const own = r.hand && Array.isArray(r.hand.level) && r.hand.level.length ? r.hand.level : null;
      const list = own || useStash("stashChoices", r, 20000);
      if (!list || !list.length) { wdSkip++; wdLast = "level·無備選"; return ""; }
      const card = list[pickBestLevel(list, m)];
      try {
        r.choose(card);
        wdRescue++; wdLast = "level·" + (card.id || "");
        notePick("升級", "watchdog", String(card.id || ""));
      } catch (_) { wdSkip++; wdLast = "level·失敗"; }
    } else if (kind === "chest") {
      const own = r.hand && Array.isArray(r.hand.chest) && r.hand.chest.length ? r.hand.chest : null;
      const list = own || useStash("stashChest", r, 20000) || [];
      if (!list.length) { wdSkip++; wdLast = "chest·無備選"; return ""; }
      const item = list[chestPickIndex(r, list, m)];
      try {
        r.chooseChest(item);
        wdRescue++; wdLast = "chest·" + (item.item || "");
        notePick("寶箱", "watchdog", String(item.item || ""));
      } catch (_) { wdSkip++; wdLast = "chest·失敗"; }
    } else {
      let ids = [];
      try { ids = (typeof r.skillDeitySkills === "function" ? r.skillDeitySkills() : null) || []; } catch (_) { ids = []; }
      if (!ids.length) { wdSkip++; wdLast = "deity·無技能"; return ""; }
      const id = ids[pickBestDeity(r, ids.length)];
      try {
        r.chooseSkillDeity(id);
        if (r.skillDeityPending) { wdSkip++; wdLast = "deity·站方拒回"; }
        else { wdRescue++; wdLast = "deity·" + id; notePick("神格", "watchdog", String(id)); }
      } catch (_) { wdSkip++; wdLast = "deity·失敗"; }
    }
    wdArmAt = 0;
    return kind;
  }

  // ---- v1.6.41 Rift「資源載入失敗」頁（#coffee-startup-status[data-state=failed]，站方整頁換掉、只剩一顆「重新載入」）----
  // 等 5 秒按它；sessionStorage 記次數，30 分鐘內最多 6 次，每次等待時間加倍（5→10→20→40…秒），避免無限重刷。
  const LOADFAIL_KEY = "ro-svm-loadfail";
  let loadFailSeen = 0;
  function tickLoadFail(now) {
    if (!MOD.mods.autoRelogin) return;
    const box = document.getElementById("coffee-startup-status");
    if (!box || box.getAttribute("data-state") !== "failed") { loadFailSeen = 0; return; }
    let log = [];
    try { log = JSON.parse(sessionStorage.getItem(LOADFAIL_KEY) || "[]").filter((t) => now - t < 30 * 60 * 1000); } catch (_) { log = []; }
    if (log.length >= 6) { farmNote = "資源載入失敗：30 分鐘內已自動重新載入 6 次，先停下（請檢查網路或站方是否維護）"; return; }
    if (!loadFailSeen) loadFailSeen = now;
    const wait = 5000 * Math.pow(2, log.length);
    farmNote = "資源載入失敗：" + Math.ceil((wait - (now - loadFailSeen)) / 1000) + " 秒後自動按重新載入（第 " + (log.length + 1) + " 次）";
    if (now - loadFailSeen < wait) return;
    log.push(now);
    try { sessionStorage.setItem(LOADFAIL_KEY, JSON.stringify(log)); } catch (_) {}
    const btn = box.querySelector("button");
    if (!(btn && press(btn))) { try { location.reload(); } catch (_) {} }
  }

  function tickMods() {
    const r = MOD.run;
    applyHidePicker();
    try { if (shown("stages") || !stageBook.length) stageBookScan(); } catch (_) {}
    try { hookLobby(MOD.lobby); } catch (_) {}
    try { trapPump(); } catch (_) {}
    try { applyHideLobby(); } catch (_) {}
    // v1.4.29〔T30〕讀大廳連線：純欄位讀取，排在 gfx halt 之前⇒站方已標記時照樣上牌（那正是玩家最該看見的狀態）。
    try { lobbyWatch(); } catch (_) {}
    try { tickLoadFail(Date.now()); } catch (_) {}
    // v1.5.0〔序號版〕沒有有效序號 ⇒ 從這裡起整段自動化不跑（面板渲染與被動讀取在這條 return 之外）。
    try { wbHoldCheck(); } catch (_) {}
    if (!licTick()) {
      // v1.6.24〔世界王只留選卡〕王戰中 licOk() 照舊回 false（無敵／倍率／倍速／走位／吸物／復活全停），只放行三件事：
      // 自動選技能、自動選寶箱卡、自動神祇（都是站方自己的 autoPick／autoChest 捷徑或站方 choose 入口），外加結算後按返回。
      return;
    }
    // v1.6.46：王戰結束停在結算畫面時，tickFarm 因為還在王戰判定裡不會按返回 ⇒ 這裡補按，回南門後刷關自動恢復。
    if (wbHoldNow) { try { wbSettleTick(Date.now()); } catch (_) {} }
    // v1.4.27〔方案 4〕站方給這個帳號蓋過章 ⇒ 從這一幀起整段自動化不跑（進場／刷關／選牌／走位／數值套用都停）。
    // 停的是「腳本自己動手」那一段：面板渲染、被動辨識與玩家手動按鈕都在這條 return 之外，照常工作。
    gfxWatch();
    if (gfxInfo.halt && !MOD.mods.ignoreGfxHalt) return;
    pickAllowedAt = Date.now();
    try { pickerObsEnsure(); } catch (_) {}
    // 進場這條不看 run（被踢回標題頁時根本沒有局），所以在「沒有局」的提前返回之前先跑。
    // v1.4.22〔T29〕大廳看門狗每 tick 都要數（被踢時根本沒有局），而且要在進場鏈之前收掉那張單鈕窗，同一輪就能接著走。
    try { idleWatch(); } catch (_) {}
    try { loadWatch(Date.now()); } catch (_) {}
    try { handleResume(Date.now()); } catch (_) {}
    try { pressInfoDialog(Date.now()); } catch (_) {}
    try { tickRevive(Date.now()); } catch (_) {}
    try { handleStoryEnd(Date.now()); } catch (_) {}
    if (enterArmed() || reloginWanted(Date.now())) { try { tickEnter(); } catch (_) {} }
    // NPC 清單原本是「掃描 NPC」按鈕，用不到 ⇒ 改成每 2 秒自動刷。放在提前返回之前，
    // 因為大廳根本沒有 run；refreshNpcs 自己會比簽名，沒變就不重建 <select>。
    if (Date.now() - npcScanAt > 2000) {
      npcScanAt = Date.now();
      try { refreshNpcs(); } catch (_) {}
    }
    // v1.4.20〔T26〕鏡頭保持最遠：站方每幀把 zoom 往 targetZoom 插值（common.js:53454-53457），過場與重新載入都會蓋掉 ⇒ 開著就每 tick 用站方入口壓回 0。
    if (MOD.mods.camFar) { try { camZoomFar(); } catch (_) {} }
    // v1.6.19：世界王只有 philforge 有（Rift、fun 的站方程式裡沒有特殊副本／蟻后世界王）；Rift 開著那顆勾會卡住遠征刷關。
    if (SITE.key === "phil") { try { tickWorldBoss(Date.now()); } catch (_) {} } else if (wb.phase !== "idle") wb.phase = "idle";
    try { tickFullDay(); } catch (_) {}
    try { tickChannelPick(Date.now()); } catch (_) {}
    try { tickDeviceRetry(Date.now()); } catch (_) {}
    try { tickNetRecover(Date.now()); } catch (_) {}
    try { tickFinish(Date.now()); } catch (_) {}
    try { tickGacha(Date.now()); } catch (_) {}
    try { tickStocking(Date.now()); } catch (_) {}
    try { tickNewVersion(Date.now()); } catch (_) {}
    try { tickSettleOnly(Date.now()); } catch (_) {}
    // v1.4.43〔戰後整理〕結算畫面那一刻記一筆，回大廳後才動手；排在刷關之前，刷關會等它。
    try { tickGear(); } catch (_) {}
    if (SITE.key === "rift") {
      const runLive = !!(r && typeof r === "object" && r.stats && r.state && r.state !== "over" && !inLobby());
      if (!runLive) { try { tickCardJob(Date.now()); } catch (_) {} }
      else if (cardJob.phase !== "idle") { try { cuFinish("關卡已開始，升階先停"); } catch (_) {} }
    }
    if (!r || typeof r !== "object") {
      if (farmArmed()) { try { tickFarm(); } catch (_) {} }
      return;
    }
    const m = MOD.mods;
    // v1.4.11〔T4〕：追打 BOSS 的實際開關（面板上的勾不動，這一幀當它關著）。
    const eBoss = m.autoBoss && !calmed("autoBoss");
    try {
      if (Array.isArray(r.weapons)) {
        for (const w of r.weapons) {
          if (w && typeof w === "object") hookWeaponProto(Object.getPrototypeOf(w));
        }
      }
      applyRunFlags(r);
      if (m.god) r.god = true;
      if (m.lockHp && r.stats && typeof r.stats.maxHp === "number") {
        if (r.hp < r.stats.maxHp) r.hp = r.stats.maxHp;
      }
      // v1.5.9：劇情關（站方 run.story／run.isStory）裡全圖打怪暫停，免得把劇情需要的怪與王一口氣清掉
      const inStory = !!(storyOf(r) || r.isStory);
      if (m.autoKill && !inStory && r.state === "playing" && Date.now() - lastKillAt >= Math.max(200, Number(m.killEvery) || 800)) {
        lastKillAt = Date.now();
        killAll(r);
      }
      if (m.autoVacuum && r.state === "playing") lastVac = vacuumRun(r, storyCalm);
      if (m.autoStage && !calmed("autoStage")) {
        const st = tickStage(r);
        const ov = tickStageOverlays();
        lastStage = { chose: st.chose, rushed: st.rushed, pressed: ov.pressed };
      }
      if (farmArmed()) tickFarm();
      const movable = r.player && typeof r.player.dead === "boolean" && r.state === "playing";
      // 劇情目標在手時把方向交給站方那條 route，自動走位這一幀不搶搖桿（下面 tickStory 是最後寫入者）。
      // storyTarget 也是讀站方 run.story；這一顆不擋住，站方那個欄位一異常就會把這一幀後面（含選牌）整段吞掉，面板毫無訊號。
      let storySteer = false;
      try { storySteer = m.autoStory && movable && !!storyTarget(r); } catch (_) {}
      // 追打 BOSS 的優先序：劇情 > 手動點地 > 倒地隊友 > BOSS > 一般走位。tickBoss 只算方向不寫搖桿。
      const mateTarget = m.autoReviveMate && movable && !r.hand && !storySteer ? downedMateTarget(r) : null;
      if (eBoss) lastBoss = !mateTarget && movable && !r.hand && !storySteer ? tickBoss(r) : { mode: mateTarget ? "讓隊友" : movable ? "讓路" : "待機", chasing: false, x: 0, y: 0, name: "", dist: 0, hp: "", next: "" };
      if ((m.autoKite || eBoss || mateTarget) && movable && !r.hand && !storySteer) {
        kiteWasOn = true;
        // 玩家滑鼠點地 → 站方寫 run.movePath；但任何非零 touchMove 都會讓站方立刻清掉 movePath，
        // 所以先把路徑抄下來自己帶走，走完才交還自動走位，不然手動走路等於被我們搶方向。
        if (Array.isArray(r.movePath) && r.movePath.length && manualPath === null && r.movePath !== storyPath) {
          manualPath = r.movePath.filter((q) => q && typeof q.x === "number" && typeof q.y === "number").map((q) => ({ x: q.x, y: q.y }));
          if (!manualPath.length) {
            manualPath = null;
            manualUntil = Date.now() + 1200;   // 抄不到可走的點 → 短暫停一下再接手
          }
        }
        let v = null;
        if (manualPath && manualPath.length) {
          while (manualPath.length && Math.hypot(r.player.x - manualPath[0].x, r.player.y - manualPath[0].y) < 16) manualPath.shift();
          if (manualPath.length) {
            v = toward(r.player.x, r.player.y, manualPath[0].x, manualPath[0].y);
            lastMoveMode = "manual";
          } else manualPath = null;
        }
        if (!v) {
          manualPath = null;
          if (Date.now() < manualUntil) { setMove(r, 0, 0); lastMoveMode = "manual"; }
          else if (mateTarget) { let mv = toward(r.player.x, r.player.y, mateTarget.x, mateTarget.y); if (m.kiteSmart) { try { mv = safeSteer(r, mv.x, mv.y, m.kiteRadius); } catch (_) {} } setMove(r, mv.x, mv.y); lastMoveMode = "mate"; }
          else if (lastBoss.chasing) { let bv = { x: lastBoss.x, y: lastBoss.y }; if (m.kiteSmart) { try { bv = safeSteer(r, bv.x, bv.y, m.kiteRadius); } catch (_) {} } setMove(r, bv.x, bv.y); lastMoveMode = "boss"; }
          else if (m.autoKite) { v = moveVector(r, { radius: m.kiteRadius }); lastMoveMode = v.mode; }
          // 只開追 BOSS、場上沒 BOSS ⇒ 不亂逛，搖桿歸零等下一隻。
          else { setMove(r, 0, 0); lastMoveMode = "boss"; }
        }
        if (v) setMove(r, v.x, v.y);
      } else {
        if (kiteWasOn || (movable && (m.autoKite || eBoss))) {
          manualPath = null;
          manualUntil = 0;
          setMove(r, 0, 0);
          lastMoveMode = "off";
        }
        kiteWasOn = false;
      }
      storyYieldStick = lastMoveMode !== "off" && lastMoveMode !== "story";   // 上面那段這一幀推過人（flee／boss／mate／manual／loot…）
      if (m.autoStory || m.autoDialog) {
        // 整塊局內邏輯包在最外層的 `catch (_) {}` 裡；tickStory 一拋錯就會連下面 handlePicker 一起不跑，面板卻毫無線索。
        try { lastStory = tickStory(r); } catch (e) {
          try { storyRelease(r); } catch (_) {}
          lastStory = { nav: "異常", adv: 0, warp: "", bad: 0, drop: 1, why: "錯", err: String((e && e.message) || e).slice(0, 20) };
        }
      }
      else if (storyPath) dropStoryPath(r);        // 用 profile 還原等繞過開關回呼的方式關掉劇情 ⇒ 只收掉我們的點地路線；該幀的方向若是躲怪／追 BOSS 寫的就不能動
      try { tickPull(r); } catch (_) {}
      try { const j = jobOf(r); if (j && r.classDef && (!lastJob || lastJob.id !== j.id || lastJob.name !== j.name)) { lastJob = j; saveJobWeap(); } } catch (_) {}
      handlePicker(r);
      try { tickPickWatchdog(r); } catch (_) {}
    } catch (_) {}
  }

  // ---- UI ----
  let panelEl = null;
  let styleEl = null;
  let panelReattach = 0;
  let panelClones = 0;
  let bodyEl = null;
  let statusEl = null;
  let npcList = [];
  let npcSig = "";
  let npcScanAt = 0;
  let skillBox = null;
  let prefInputEl = null;
  let skillSig = "";
  let skillBuilds = 0;
  const ui = {};
  // 分頁清單（面板與驗證器共用同一份，避免兩邊各寫一次名字）
  // v1.6.46：分頁重新整理（兩排）：進場／刷關／王戰（只有 Phil）分開，活動（扭蛋、卡匠）與設定（組合、診斷、站方標記）獨立出來。
  const TABS = [["lic", "序號"], ["entry", "進場"], ["adv", "刷關"], ["wb", "王戰"], ["battle", "戰鬥"], ["pick", "選卡"],
    ["gear", "裝備"], ["stats", "局內"], ["event", "活動"], ["watch", "監控"], ["tools", "一鍵"], ["cfg", "設定"]].filter(([k]) => k !== "wb" || SITE.key === "phil");
  const tabHosts = {};
  const tabBtns = [];
  let tabBarEl = null;
  let calmInput = null;
  // v1.4.38〔介面縮放〕105%＝1920×1080 的視覺大小、140%＝2560×1440（舊版固定值）；uiScale＝0 代表依視窗寬度自動換算。
  const SCALE_MIN = 1.05, SCALE_MAX = 1.4, SCALE_STEP = 0.05;
  function clampScale(v) {
    const n = Math.round(Number(v) / SCALE_STEP) * SCALE_STEP;
    return Math.round(Math.max(SCALE_MIN, Math.min(SCALE_MAX, n)) * 100) / 100;
  }
  function autoScale() {
    const w = Number(W.innerWidth) || 2560;
    return clampScale(SCALE_MAX * w / 2560);
  }
  function panelScale() {
    const u = Number(MOD.mods.uiScale);
    return u > 0 ? clampScale(u) : autoScale();
  }
  let zoomOut = null;
  function zoomLabel() {
    if (!zoomOut) return;
    const auto = !(Number(MOD.mods.uiScale) > 0);
    zoomOut.textContent = Math.round(panelScale() * 100) + "%" + (auto ? "·自動" : "");
  }
  function setUiScale(v) {
    MOD.mods.uiScale = v > 0 ? clampScale(v) : 0;
    saveCfg();
    chromeApply();
    zoomLabel();
    return panelScale();
  }
  const panelPos = { x: 12, y: 10 };

  function placePanel(x, y) {
    const rect = panelEl.getBoundingClientRect();
    panelPos.x = Math.max(0, Math.min(x, W.innerWidth - rect.width));
    panelPos.y = Math.max(0, Math.min(y, W.innerHeight - rect.height));
    panelEl.style.left = panelPos.x + "px";
    panelEl.style.top = panelPos.y + "px";
    return { scale: panelScale(), x: panelPos.x, y: panelPos.y };
  }

  function chromeApply() {
    if (!panelEl) return null;
    panelEl.style.transformOrigin = "top left";
    const sc = panelScale();
    panelEl.style.transform = "scale(" + sc + ")";
    // CSS 裡寫死的 /1.4 只對 140% 正確；縮放改了，寬與最大高度要跟著用同一個倍率換算，否則面板會超出視窗。
    panelEl.style.width = "min(288px, calc((100vw - 24px) / " + sc + "))";
    panelEl.style.maxHeight = "calc((100vh - 20px) / " + sc + ")";
    return placePanel(panelPos.x, panelPos.y);
  }

  function showTab(key) {
    if (!tabHosts[key]) key = "adv";
    if (!licOk() && !lic.checking && key !== "lic" && panelEl && !lic.serial) key = "lic";
    for (const [k, b] of tabBtns) {
      const on = k === key;
      b.classList.toggle("on", on);
      tabHosts[k].style.display = on ? "" : "none";
    }
    MOD.mods.activeTab = key;
    saveCfg();
  }

  const CSS = `
#svm-panel{position:fixed;top:10px;left:12px;box-sizing:border-box;width:min(288px,calc((100vw - 24px)/1.4));max-height:calc((100vh - 20px)/1.4);display:flex;flex-direction:column;z-index:99999;background:rgba(16,18,28,.96);color:#e9ecf5;border:1px solid #f97316;border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.45);font:12px/1.45 system-ui,"Segoe UI","Microsoft JhengHei",sans-serif;user-select:none;transform-origin:top left}
#svm-panel .svm-head{display:flex;align-items:center;justify-content:space-between;flex-shrink:0;gap:4px;touch-action:none;cursor:move;background:#f97316;color:#1a1208;font-weight:700;padding:6px 10px;border-radius:9px 9px 0 0}
#svm-panel .svm-head button{background:rgba(0,0,0,.18);color:#1a1208;border:0;border-radius:4px;padding:1px 7px;cursor:pointer;font-weight:700;white-space:nowrap}
#svm-panel button:focus-visible,#svm-panel select:focus-visible,#svm-panel input:focus-visible{outline:2px solid #9bb7ff;outline-offset:2px}
#svm-panel.svm-fold .svm-head{border-radius:9px}
#svm-panel .svm-body{padding:6px 10px 2px;min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:#536da8 #171c2b}
#svm-panel label.svm-calm{margin:2px 0;padding:2px 4px;border-left:2px solid #f97316;background:rgba(249,115,22,.10)}
#svm-panel .svm-tabs{display:flex;flex-wrap:wrap;gap:3px;margin:0 0 4px;position:sticky;top:-6px;background:rgba(16,18,28,.98);padding-top:2px;z-index:2}
#svm-panel .svm-tabs button{flex:1 0 15%;background:#1c2030;color:#9aa4be;border:1px solid #3b4258;border-radius:5px;padding:2px 0;font-size:11px;cursor:pointer;white-space:nowrap}
#svm-panel .svm-tabs button.on{border-color:#f97316;color:#fdba74;background:#2a2233}
#svm-panel .svm-tab.hidden{display:none}
#svm-panel .svm-sec{margin:4px 0 2px;color:#fb923c;font-weight:700;font-size:11px;letter-spacing:.5px}
#svm-panel label.svm-chk{position:relative;display:flex;align-items:center;gap:8px;min-height:26px;margin:3px 0;padding:3px 5px;box-sizing:border-box;border:1px solid #38435d;border-radius:8px;background:rgba(37,45,65,.65);cursor:pointer}
#svm-panel label.svm-chk input{position:absolute;width:1px;height:1px;margin:0;opacity:0}
#svm-panel .svm-check-text{flex:1;min-width:0}
#svm-panel .svm-switch{flex:0 0 34px;height:19px;position:relative;box-sizing:border-box;border:1px solid #8c9bbd;border-radius:999px;background:#acb9d5;box-shadow:inset 0 1px 3px rgba(20,30,60,.25);transition:background .15s}
#svm-panel .svm-switch::after{content:"";position:absolute;left:2px;top:2px;width:13px;height:13px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(20,30,60,.35);transition:transform .15s}
#svm-panel label.svm-chk input:checked~.svm-switch{background:#3c5dbb;border-color:#6e91ed}
#svm-panel label.svm-chk input:checked~.svm-switch::after{transform:translateX(15px)}
#svm-panel label.svm-chk input:focus-visible~.svm-switch{outline:2px solid #9bb7ff;outline-offset:3px}
#svm-panel label.svm-chk input:disabled~.svm-switch{opacity:.45}
#svm-panel .svm-chk2{display:flex;gap:6px;margin:0}
#svm-panel .svm-chk2 label.svm-chk{flex:1 1 0;min-width:0}
#svm-panel .svm-row{display:flex;align-items:center;gap:6px;margin:4px 0;padding:4px 5px;border:1px solid #38435d;border-radius:8px;background:rgba(37,45,65,.65)}
#svm-panel .svm-row span.svm-name{flex:0 0 82px;color:#cfd5e6}
#svm-panel .svm-row input[type=range]{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:20px;margin:0;background:transparent;cursor:pointer;--svm-fill:0%}
#svm-panel .svm-row input[type=range]::-webkit-slider-runnable-track{height:7px;border-radius:999px;background:linear-gradient(to right,#4a6dcc 0 var(--svm-fill),#67748f var(--svm-fill) 100%);box-shadow:inset 0 1px 2px rgba(0,0,0,.18)}
#svm-panel .svm-row input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-4.5px;border:1px solid #7898ed;border-radius:50%;background:#3c5dbb;box-shadow:0 1px 3px rgba(0,0,0,.25)}
#svm-panel .svm-row input[type=range]::-moz-range-track{height:7px;border-radius:999px;background:#67748f}
#svm-panel .svm-row input[type=range]::-moz-range-progress{height:7px;border-radius:999px;background:#4a6dcc}
#svm-panel .svm-row input[type=range]::-moz-range-thumb{width:16px;height:16px;border:1px solid #7898ed;border-radius:50%;background:#3c5dbb}
#svm-panel .svm-row input[type=range]:disabled{opacity:.45;cursor:default}
#svm-panel .svm-row select{flex:1;min-width:0}
#svm-panel .svm-row output{flex:0 0 40px;text-align:right;color:#dce6ff;font-weight:700;font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:reduce){#svm-panel .svm-switch,#svm-panel .svm-switch::after{transition:none}}
#svm-panel .svm-btns{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}
#svm-panel .svm-btns button{flex:1 1 30%;background:#232838;color:#e9ecf5;border:1px solid #3b4258;border-radius:6px;padding:2px 4px;cursor:pointer;font-size:11px;white-space:nowrap}
#svm-panel .svm-btns button:hover{border-color:#f97316;color:#fdba74}
#svm-panel .svm-skills{display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start;margin:2px 0 1px}
#svm-panel .svm-skills .svm-grp{flex:1 1 100%;color:#fb923c;font-weight:700;font-size:10.5px;margin-top:2px}
#svm-panel .svm-skills button{flex:1 1 46%;background:#232838;color:#cfd5e6;border:1px solid #3b4258;border-radius:6px;padding:2px 4px;cursor:pointer;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#svm-panel .svm-skills button.on{background:#f97316;color:#1a1208;border-color:#f97316;font-weight:700}
#svm-panel .svm-skills .svm-note{flex:1 1 100%;margin-top:0}
#svm-panel select,#svm-panel input[type=text]{background:#1c2030;color:#e9ecf5;border:1px solid #3b4258;border-radius:5px;padding:2px 5px;font-size:11px;width:100%;box-sizing:border-box;user-select:text}
#svm-panel .svm-linkbtn{display:inline-block;cursor:pointer;text-decoration:none;color:inherit;font:inherit;padding:3px 7px;border:1px solid #3a4560;border-radius:6px;background:#1c2232;margin:2px}
#svm-panel .svm-status{color:#9aa4be;font-size:10px;line-height:1.25;white-space:pre-line;margin:0 0 3px;padding-bottom:3px;border-bottom:1px solid #2a3040;height:8.75em;overflow:hidden;box-sizing:content-box}
#svm-panel .svm-note{color:#7c86a0;font-size:10.5px;margin-top:6px;line-height:1.35}
#svm-panel .svm-foot{margin-top:2px}
#svm-panel .svm-zoom{display:flex;align-items:center;justify-content:flex-start;gap:4px;flex-shrink:0;padding:3px 10px 5px;border-top:1px solid #2a3040;color:#9aa4be;font-size:11px}
#svm-panel .svm-zoom button{background:#232838;color:#e9ecf5;border:1px solid #3b4258;border-radius:5px;padding:0 7px;font-size:11px;line-height:17px;cursor:pointer;white-space:nowrap}
#svm-panel .svm-zoom button:hover{border-color:#f97316;color:#fdba74}
#svm-panel .svm-zoom output{min-width:62px;text-align:center;color:#dce6ff;font-weight:700;font-variant-numeric:tabular-nums}
#svm-panel.svm-fold .svm-zoom{display:none}
#svm-panel .svm-watch{white-space:pre-line;font-variant-numeric:tabular-nums;color:#cfd5e6}
html.svm-hidepicker #picker{display:none!important}
html.svm-hidelobby #lobby-labels .lobby-name.other{display:none!important}
`;

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "style") node.style.cssText = v;
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v);
      }
    }
    if (children) for (const c of children) if (c != null) node.append(c);
    return node;
  }

  function makeCheck(labelText, modKey, after, hint) {
    const input = el("input", { type: "checkbox", role: "switch" });
    input.checked = !!MOD.mods[modKey];
    input.addEventListener("change", () => {
      MOD.mods[modKey] = input.checked;
      saveCfg();
      if (after) { try { after(input.checked); } catch (_) {} }
    });
    ui[modKey] = input;
    const attrs = { class: "svm-chk" };
    if (hint) attrs.title = hint;   // 標籤縮短時靠這句認是哪一條
    return el("label", attrs, [input, el("span", { class: "svm-check-text", text: labelText }), el("span", { class: "svm-switch", "aria-hidden": "true" })]);
  }

  // v1.4.11〔T4〕：這一顆不在 mods 裡（故意不持久化），所以自己畫，不能借用 makeCheck。
  function makeCalmRow() {
    calmInput = el("input", { type: "checkbox", role: "switch" });
    calmInput.checked = storyCalm;
    calmInput.addEventListener("change", () => setCalm(calmInput.checked));
    return el("label", {
      class: "svm-chk svm-calm",
      title: "只走劇情：自動進場與遠征選關照跑（會自己挑目前可挑戰的劇情關卡，結算後按返回角色），無敵、鎖血、自動選牌、看門狗、自動劇情走位與跳對話照留；暫停節慶刷關、聖誕刷關、推關、追打 BOSS 這 4 項；吸物照做，但只吸掉落、不碰寶箱（不拉箱也不補錢）；自動清場 1.4.16 起不再被這一顆壓掉。這一顆不改你的刷關與進場開關：要它真的循環，仍要勾「遠征自動刷關」（挑目前可挑戰的劇情關卡）與「自動進場」（返回角色後自己上場）。會記住：重新整理後維持你最後的選擇。"
    }, [calmInput, el("span", { class: "svm-check-text", text: "劇情模式（只走劇情）" }), el("span", { class: "svm-switch", "aria-hidden": "true" })]);
  }

  function makeRange(labelText, modKey, min, max, step, fmt, after) {
    const out = el("output", { text: fmt(MOD.mods[modKey]) });
    const input = el("input", { type: "range", min: String(min), max: String(max), step: String(step) });
    input.value = String(MOD.mods[modKey]);
    // 拉條左半段要跟著數值加長；CSS 只認這個自訂屬性，所以數值一改就得現算，否則拖到一半還是空軌。
    const paint = () => {
      const pct = Math.max(0, Math.min(100, ((Number(input.value) - min) / (max - min)) * 100));
      input.style.setProperty("--svm-fill", pct.toFixed(2) + "%");
    };
    paint();
    input.addEventListener("input", () => {
      const val = Number(input.value);
      MOD.mods[modKey] = val;
      out.textContent = fmt(val);
      paint();
      if (after) { try { after(val); } catch (_) {} }
    });
    input.addEventListener("change", saveCfg);
    ui[modKey] = input;
    return el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: labelText }), input, out]);
  }

  function makeSelect(labelText, modKey, pairs, tip) {
    const sel = el("select", { title: tip || "" });
    for (const [v, t] of pairs) sel.append(el("option", { value: v, text: t }));
    sel.value = String(MOD.mods[modKey]);
    sel.addEventListener("change", () => {
      MOD.mods[modKey] = sel.value;
      saveCfg();
    });
    ui[modKey] = sel;
    return el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: labelText }), sel]);
  }

  function applyStatsNow() {
    const r = MOD.run;
    if (!r) return;
    try { if (typeof r.recomputeStats === "function") r.recomputeStats(); } catch (_) {}
  }

  function aliveRun() {
    const r = MOD.run;
    return r && r.player && r.stats ? r : null;
  }

  // v1.5.0：會動到遊戲的手動按鈕一律要有效序號；沒有就跳到〔序號〕分頁。
  // v1.6.32：〔一鍵〕手動按鈕在世界王那局也照常能按（使用者要求；licOk() 在王戰中是 false，這裡只看序號本身是否有效）。
  function gbtn(text, handler) { return btn(text, () => { if (!(lic.ok && licAllowedNow())) return licNag(); handler(); }); }
  function btn(text, handler) {
    const b = el("button", { type: "button", text });
    b.addEventListener("click", () => { try { handler(); } catch (e) { console.warn("[svm]", e); } });
    return b;
  }

  // ---- 監控：本局收益統計（唯讀）----
  // 只讀站方自己算好的計數欄位（kills／zeny／level／chestsOpened／bossKills／time／exp）。
  // 站方 Run 上另外有一組「掉落記帳」欄位（清單見逆向報告 §4 紅線），那些是結算用的帳本，
  // 這一頁一律不讀也不寫——被紅線閘（test-userscript 的最後一條）釘著，寫進註解也會紅。
  let watchBase = null;
  let watchEl = null;
  let toolsNoteEl = null;
  let farmDiagEl = null;
  // 生成鈕要有回饋：站方不肯生成（id 不在關卡資料裡、隊友視角）時要把原因講在面板上，不要靜悄悄。
  function toolsSay(out, kind) {
    if (toolsNoteEl) toolsNoteEl.textContent = (out && out.ok ? `已生成${kind}：` : `${kind}未生成：`) + (out ? out.note : "沒有局");
  }
  // v1.4.33〔B〕：換廳回饋與生成鈕共用一鍵頁那一行（toolsNoteEl），不再多佔一行版面。
  function swapLobbySay(msg) { if (toolsNoteEl) toolsNoteEl.textContent = "換廳：" + msg; }
  // v1.4.33〔B〕：換廳判斷抽成一支、掛在 MOD.api 上讓驗證器用 stub 跑行為腿（trapPump 同款模式）。
  // 只呼叫站方自己的 pickLobby()（LobbyScene 方法，main:38792）；三個分支由站方決定（main:3357-3387）：
  // 無清單→切回上一廳、只剩一個可用→直接切、多個→站方開選廳窗、由使用者自己點那一列。
  // 腳本不代揀廳、不碰 net.switchLobby、不自己建廳清單、也不比對站方文案。回傳 {ok, why}。
  function swapLobbyNow() {
    const l = MOD.lobby;
    if (!inLobby()) return { ok: false, why: "必須在大廳才能換廳（局內無效）。" };
    if (!l || typeof l.pickLobby !== "function") return { ok: false, why: "尚未捕到大廳實例：請先回到大廳或重新載入頁面。" };
    if (l.status === "connecting") return { ok: false, why: "站方連線中，等它連上再按。" };
    if (l.picking) return { ok: false, why: "站方正在選廳，等那一輪結束再按。" };
    if (shown("npc-dialog")) return { ok: false, why: "站方有視窗開著，先處理那扇再按。" };
    try { void l.pickLobby(); return { ok: true, why: "已請站方選廳：無清單→切回上一廳；只剩一個可用→直接切；多個→站方開選廳窗、由你點那一列。" }; }
    catch (e) { return { ok: false, why: "失敗：" + String((e && e.message) || e) }; }
  }
  // ==== v1.6.42〔掛機每小時收益〕跨局累計（真實時間），換局時接著加；只讀站方欄位 ====
  const sess = { start: Date.now(), runs: 0, kills: 0, zeny: 0, levels: 0, chests: 0, bosses: 0, run: null, last: null };
  function sessReset() { Object.assign(sess, { start: Date.now(), runs: 0, kills: 0, zeny: 0, levels: 0, chests: 0, bosses: 0, run: null, last: null }); }
  function sessTick(r) {
    if (!r || !r.stats) return;
    const n = watchSnap(r);
    if (sess.run !== r || !sess.last || n.t < sess.last.t) {
      // 新的一局：從 0 開始算（第一次看到時已打到的部分也算進去）
      if (sess.run && sess.run !== r) sess.runs += 1;
      sess.run = r; sess.last = { kills: 0, zeny: 0, level: n.level, chests: 0, bosses: 0, t: 0 };
    }
    const L = sess.last;
    sess.kills += Math.max(0, n.kills - L.kills);
    sess.zeny += Math.max(0, n.zeny - L.zeny);
    sess.levels += Math.max(0, n.level - L.level);
    sess.chests += Math.max(0, n.chests - L.chests);
    sess.bosses += Math.max(0, n.bosses - L.bosses);
    sess.last = n;
  }
  function sessText() {
    const ms = Math.max(1000, Date.now() - sess.start), h = ms / 3600000;
    const hh = Math.floor(ms / 3600000), mm = Math.floor(ms / 60000) % 60;
    const ph = (v) => Math.round(v / h).toLocaleString("zh-TW");
    return [
      `掛機 ${hh}:${String(mm).padStart(2, "0")}　完成 ${sess.runs} 局　累計 擊殺${sess.kills} zeny${sess.zeny} 升級${sess.levels} 寶箱${sess.chests} BOSS${sess.bosses}`,
      `每小時 擊殺${ph(sess.kills)}　zeny${ph(sess.zeny)}　升級${ph(sess.levels)}　寶箱${ph(sess.chests)}　BOSS${ph(sess.bosses)}　局數${(sess.runs / h).toFixed(1)}`
    ].join("\n");
  }
  let sessEl = null;

  function watchSnap(r) {
    return {
      kills: Math.floor(r.kills || 0), zeny: Math.floor(r.zeny || 0), level: Math.floor(r.level || 0),
      chests: Math.floor(r.chestsOpened || 0), bosses: Math.floor(r.bossKills || 0),
      t: Math.floor(r.time || 0), exp: Math.floor(r.exp || 0)
    };
  }
  function resetWatchBase() { watchBase = null; }
  function watchText(r) {
    if (!r || !r.stats) return "不在局內（先進一局）";
    const n = watchSnap(r);
    // 換局時站方會把 time 歸零；基準比現在大就代表已經是新的一局，自動重建基準。
    if (!watchBase || n.t < watchBase.t) watchBase = n;
    const b = watchBase;
    const dt = Math.max(1, n.t - b.t);
    const per = (v) => Math.round((v * 60) / dt);
    const d = (k) => n[k] - b[k];
    const t = n.t;
    const mm = String(Math.floor(t / 60)).padStart(2, "0");
    const ss = String(t % 60).padStart(2, "0");
    return [
      `本局 ${mm}:${ss} Lv${n.level} 擊殺${n.kills} zeny${n.zeny}`,
      `寶箱${n.chests} BOSS${n.bosses} 職業${r.jobLabel || "?"} 武器${(r.weapons || []).length}`,
      `自基準 ＋擊殺${d("kills")} ＋z${d("zeny")} ＋${d("level")}級 ＋${dt}s`,
      `每分鐘 擊殺${per(d("kills"))} zeny${per(d("zeny"))} 經驗${per(d("exp"))}`,
      `實際推進 x${speedMeter.ratio ? speedMeter.ratio.toFixed(1) : "—"}（站方x${sitePace(r)}×腳本x${Number(MOD.mods.gameSpeed).toFixed(1)}，含暫停）${speedBudgetHits ? " 預算觸頂" + speedBudgetHits : ""}${Number(MOD.mods.gameSpeed) > 1 ? " ⚠倍速＞1：伺服器會拒收本局戰利品（runTooFast）" : ""}`,
      `場上 敵${(r.enemies || []).length} 未撿${(r.pickups || []).length} 待升級${r.pendingLevelUps || 0} 生成即標${dropMark.loot + dropMark.chest}`,
      `BOSS 活體${liveBossCount(r)} ${bossWatchLine(r)}`,
      (() => { try { const st = rareStatus(r); return st.has ? "隱藏BOSS " + st.text : ""; } catch (_) { return ""; } })(),
      chestWatchLine(r),
      chaseWatchLine(r),
      partyWatchLine(r)
    ].filter(Boolean).join("\n");
  }

  // 監控頁那行 BOSS：自己現算，不借 autoBoss 開關的快取（關著也要看得到）。
  // 吸寶箱「看起來失效」的自查：站方那條通道要同時滿足 付得出 chestCost、人在 34px 內、state==="playing"（main:33919-33932），
  // 錢不夠時站方只 toast 一聲、面板不寫出來就看不出卡在哪一環。這裡全程唯讀，不改 r.zeny、不替站方開箱。
  function chestWatchLine(r) {
    if (typeof r.chestCost !== "function") return "寶箱：站方沒有 chestCost（介面可能改版）";
    let cost = null;
    try { cost = r.chestCost(); } catch (_) { return "寶箱：chestCost 讀不到（本輪不吸箱）"; }
    const left = (r.pickups || []).filter((i) => i && i.kind === "chest" && !i.dead).length;
    const need = cost !== null && Number(r.zeny) < cost;
    return `寶箱 價${cost === null ? "?" : cost} 錢${Math.floor(r.zeny || 0)} 已開${Math.floor(r.chestsOpened || 0)} 場上箱${left}${r.banking ? " 升級銀行中" : ""}${need ? " 錢不夠" : ""}${need && storyCalm ? "（劇情模式不補錢）" : ""}${need && !storyCalm && !MOD.mods.autoChest ? "（未勾自動開箱）" : ""}${lastVac.poor ? ` 本局擋下${lastVac.poor}次` : ""}`;
  }
  // 聖誕關（lutie）的追捕進度：caught 是站方自己算的（killsBy 的 antonio_thief，上限＝排程筆數，main:19059），只讀不寫。
  function chaseWatchLine(r) {
    const c = r.chase;
    if (!c || !Array.isArray(c.list) || !c.list.length) return "";
    let n = 0, st = "";
    try {
      n = Math.min(c.list.length, Math.max(0, Math.floor(c.caught || 0)));
      st = c.active ? " 賊在場" : c.due ? " 即將現身" : "";
    } catch (_) { return "追捕 讀不到（站方 chase 介面可能改版）"; }
    return `追捕 ${n}/${c.list.length}${st}`;
  }
  function bossWatchLine(r) {
    const b = tickBoss(r);
    const who = b.name ? `${b.name} ${b.dist}px${b.hp ? " HP" + b.hp : ""}` : "場上無";
    return `${who} 下一隻${b.next || "無排程"}`;
  }

  function refreshPanelState() {
    if (!statusEl) return;
    const r = MOD.run;
    const l = MOD.lobby;
    const m = MOD.mods;
    // 狀態列排在面板最上面，行數一多就把下面的開關頂到折線下（1440x900 實測），所以壓在四行、每行盡量不折行。
    let s;
    if (r && r.stats && r.player) {
      const t = Math.max(0, Math.floor(r.time || 0));
      const mm = String(Math.floor(t / 60)).padStart(2, "0");
      const ss = String(t % 60).padStart(2, "0");
      const hp = Math.round(r.hp || 0);
      const maxHp = Math.round(r.stats.maxHp || 0);
      const last = MOD.picks[MOD.picks.length - 1];
      const ws = (r.weapons || []).map((w) => `${w.id}${w.rank ? "(" + w.rank + ")" : ""}`);
      s = (l ? "廳✓ " : "廳— ") + `${r.state} ${mm}:${ss} Lv${r.level} HP${hp}/${maxHp} 擊殺${r.kills} 敵${(r.enemies || []).length}`;
      // how 只在退落成 DOM 點擊時標出來（instant 是常態，寫出來只會讓這行折行）。
      // 合成擊＝我這一局對站方節點發了幾條非信任 click（＝站方 uc 的下界，湊滿 10 會上傳堆疊）。
      s += (pullSt.last ? ` 吸${pullSt.last}·計${pullSt.n}` : "") + `\n選牌${r.autoPick ? "instant" : "DOM點"} 箱${r.autoChest ? "instant" : "手動"} 合成擊${synth.click}`
        + (last ? ` 挑${last.kind}${last.detail ? "·" + last.detail : ""}${last.how === "dom" ? "/dom" : last.how === "fast" ? "/快" : last.how === "watchdog" ? "/看" : last.how === "限流" ? "/限" : ""}${last.ms ? "·" + last.ms + "ms" : ""}` : "")
        + ` 奪寶${m.lootMult === 1 ? "預設" : `${Math.round(m.lootMult * 100)}%`}` + wdTag();
      s += `\n走位${m.autoKite ? `${lastMoveMode}${manualPath ? "↔手動" : ""}` : "關"}`
        + (m.autoStory || m.autoDialog ? ` 劇${lastStory.nav}${lastStory.err ? "·" + lastStory.err : ""}` : "")
        + ` 吸物${m.autoVacuum ? `${lastVac.loot + dropMark.loot}/${lastVac.chest + dropMark.chest}${lastVac.zeny + dropMark.zeny ? "+" + (lastVac.zeny + dropMark.zeny) : ""}${storyCalm ? "·靜箱" : ""}` : "關"} 清場${m.autoKill ? ((r.story || r.isStory) ? "停(劇情)" : "開") : "關"}`
        + ` 塔${r.endless ? `${r.endless.state || "?"}${(m.autoStage && !calmed("autoStage")) ? `(選${lastStage.chose}/倒${lastStage.rushed})` : ""}` : "無"}`
        + (m.hideLobby ? " 藏路人" : "")
        + (m.autoBoss && !calmed("autoBoss") ? ` BOSS${lastBoss.mode}${lastBoss.chasing ? lastBoss.dist : ""}` : "")
        + (farmArmed() ? ` 刷關${farmToken()}/${farmState().runs}` : ` 刷關${storyCalm && !m.farmExpedition ? "未勾遠征" : "未開"}${farmState().runs ? "/" + farmState().runs : ""}`);
      // 技能清單只列前三張：站方 id 最長 15 字（cat_o_nine_tail），超過就會折行把大廳區頂到折線下。
      s += `\n技能 ${ws.slice(0, 3).join(" ")}${ws.length > 3 ? ` ＋${ws.length - 3}項` : ""}`
        + ` 進場${enterArmed() ? lastEnter.phase : "未開"}`;
    } else {
      s = l ? "大廳 ✓" : "大廳：尚未擷取（進入大廳後自動接上）";
      s += farmArmed() ? `｜局內待機 刷關 ${farmToken()} ${farmState().runs} 輪` : "｜局內待機（進關後自動接上）";
      if (m.autoEnter) s += `｜進場 ${lastEnter.phase}`;
      // v1.4.22〔T29〕被踢警示只在大廳那支路上皮：站方看門狗也只在大廳活著，局內印數字只會誤導。
      s += idleTag();
      s += lobbyTag();
    }
    // 1.4.11 只在局內那支路印，大廳／標題頁看不到（實機結單記的缺口）；現在兩邊共用同一行。
    // 標記要短：這行曾被頂到折線把整區開關切掉。原因交給「刷關未勾遠征」與「進場未開」那兩顆 token，完整句子在 farmNote。
    if (storyCalm) s += ` 〔劇情模式·靜${CALM_KEYS.length}·清場照跑〕`;
    // 只在「玩家確實開了自動刷關」時提醒，否則這顆短碼只是在推銷設定。
    if (farmArmed() && siteAutoPause() === true) s += ` 〔站方自動暫停仍開〕`;
    const dupTag31 = dupTag();
    if (dupTag31) s += dupTag31;
    const gtag27 = gfxTag();
    if (gtag27) s += gtag27;
    const ltag50 = licTag();
    if (ltag50) s += ltag50;
    const rtag34 = raceTag();
    if (rtag34) s += rtag34;
    try { const htag = aliveRun() ? rareTag(r) : ""; if (htag) s += htag; } catch (_) {}
    // v1.6.26：狀態列固定 7 行高（行數忽多忽少時下面的分頁與開關會上下跳）；超出的看滑鼠停留提示或「匯出診斷」。
    if (statusEl.textContent !== s) { statusEl.textContent = s; statusEl.title = s; }

    // v1.4.18〔T17〕一鍵頁的刷關診斷行（這裡不能出現換行字面：狀態列那四行的上限已被釘住）。
    try { if (farmDiagEl) farmDiagEl.textContent = (MOD.mods.wbAuto && wb.note ? "世界王：" + wb.note + (wbTkLine() ? "（" + wbTkLine() + "）" : "") + "；" : "") + (SITE.key === "rift" && cardJob.note ? cardJob.note + "；" : "") + (chanPick.note ? chanPick.note + "；" : "") + (devRetry.note ? devRetry.note + "；" : "") + (netSt.note ? netSt.note + "；" : "") + (newVer.note ? newVer.note + "；" : "") + farmDiagText() + resumeDiagText() + speedDiagText() + gearDiagText() + idleDiagText() + gfxDiagText() + lobbyDiagText() + dupDiagText() + raceDiagText(); } catch (_) {}
    // 監控頁是唯讀快照，跟著狀態列一起刷，不另外開計時器。
    if (watchEl) { try { watchEl.textContent = watchText(r); } catch (_) { watchEl.textContent = "統計讀取失敗（不影響其他功能）"; } }
    try { sessTick(r); if (sessEl) sessEl.textContent = sessText(); } catch (_) {}
    // 技能清單跟著狀態列一起刷（每 2 秒），但重建與否看簽名，見 renderSkills。
    try { renderSkills(); } catch (_) {}
    try { renderChests(); } catch (_) {}
    try { renderJobWeap(); } catch (_) {}
    try { renderWpn(); } catch (_) {}
    try { renderDeity(); } catch (_) {}
    try { renderBan(); } catch (_) {}

    if (ui.god && !!ui.god.checked !== !!MOD.mods.god) ui.god.checked = !!MOD.mods.god;
    if (ui.lockHp && !!ui.lockHp.checked !== !!MOD.mods.lockHp) ui.lockHp.checked = !!MOD.mods.lockHp;
    if (calmInput && !!calmInput.checked !== storyCalm) calmInput.checked = storyCalm;
  }

  function npcSignature(list) {
    return `n${list.length}|` + list.map((n) => `${n.id || ""}·${String(n.name || "").trim()}·${Math.round(n.x || 0)}·${Math.round(n.y || 0)}`).join(",");
  }

  // 面板自己每 2 秒刷一次，所以重建前要先比簽名：清掉 <select> 會把使用者選到一半的選項蓋掉。
  // 簽名帶長度前綴，空清單才不會跟「面板剛重建（npcSig＝""）」撞成同一個值。
  function refreshNpcs() {
    const l = MOD.lobby;
    const sel = document.getElementById("svm-npc");
    if (!sel) return;
    const list = l && Array.isArray(l.npcs) ? l.npcs : [];
    const sig = npcSignature(list);
    const prev = npcList[Number(sel.value)];
    if (sig === npcSig) return;
    npcSig = sig;
    npcList = list;
    sel.innerHTML = "";
    if (!list.length) {
      const o = document.createElement("option");
      o.value = "-1";
      o.textContent = l ? "此大廳看不到 NPC" : "尚未進入大廳";
      sel.append(o);
      return;
    }
    let keep = 0;
    list.forEach((npc, i) => {
      const o = document.createElement("option");
      o.value = String(i);
      // 站方的 npc.label 是標牌 DOM 節點、字串名稱在 npc.name；先取 label 會印出 [object HTMLDivElement]
      const name = String(npc.name || npc.id || (npc.label && npc.label.textContent) || "").trim() || `npc${i}`;
      o.textContent = `${SEASON.some((s) => s.npcs.indexOf(npc.id) >= 0) ? "★" : ""}${name} (${Math.round(npc.x || 0)},${Math.round(npc.y || 0)})`;
      sel.append(o);
      if (prev && npc === prev) keep = i;
    });
    sel.value = String(keep);
  }

  function buildPanel() {
    if (panelEl || !document.body) return;
    const style = document.createElement("style");
    style.textContent = CSS;
    (document.head || document.documentElement).append(style);
    styleEl = style;

    bodyEl = el("div", { class: "svm-body" });

    // 狀態列排在最上面：局內運作資訊要在不捲動時就看到，否則每開一次面板都要拖到底。
    statusEl = el("div", { class: "svm-status", text: "初始化中…" });
    bodyEl.append(statusEl);

    // ---- 面板分頁：把功能照「冒險／戰鬥／選卡／局內／一鍵」分頁，狀態列與分頁列固定在內容上方 ----
    // v1.4.15：停靠與縮放那一排鈕退場——面板固定 140%、固定從左上開啟，位置交給拖曳，不需要額外儀表。
    tabBarEl = el("div", { class: "svm-tabs" });
    tabBtns.length = 0;
    for (const [key, label] of TABS) {
      const b = el("button", { type: "button", text: label, title: `只看${label}的控制項` });
      b.addEventListener("click", () => showTab(key));
      tabBtns.push([key, b]);
      tabBarEl.append(b);
      tabHosts[key] = el("div", { class: "svm-tab", id: `svm-tab-${key}` });
    }
    bodyEl.append(tabBarEl);
    for (const [key] of TABS) bodyEl.append(tabHosts[key]);

    const section = (key, title, nodes) => {
      const host = tabHosts[key] || bodyEl;
      host.append(el("div", { class: "svm-sec", text: title }));
      for (const n of nodes) host.append(n);
    };

    const npcSel = el("select", { id: "svm-npc" });
    npcList = [];
    npcSig = "";
    // 開關標籤折行會把它推到面板折線下（1440x900 實測），所以新開關都壓在一行內。
    // v1.5.0〔序號版〕序號分頁
    const licInput = el("input", { type: "text", placeholder: "貼上序號（ROJERRY. 或 RONSV. 開頭）" });
    licUi = { status: el("div", { class: "svm-note", style: "margin-top:2px;font-weight:700" }), dev: el("div", { class: "svm-note" }), acct: el("div", { class: "svm-note" }) };
    section("lic", "序號（ROJERRY.／RONSV.，離線驗章）", [
      licUi.status,
      el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "序號" }), licInput]),
      el("div", { class: "svm-btns" }, [
        btn("啟用", () => { const v = licInput.value.trim(); if (!v) return; licUi.status.textContent = "序號：驗證中…"; licCheck(v, true).then((res) => { if (res.ok) { licInput.value = ""; showTab("adv"); } }); }),
        btn("清除序號", () => { licClear(); licInput.value = ""; })
      ]),
      licUi.dev,
      licUi.acct,
      el("div", { class: "svm-note", text: "通用序號貼上就能用；綁本機的序號請把上面的「本機裝置碼」給賣家；綁帳號的序號請先登入遊戲，把「遊戲帳號」名稱給賣家。沒有有效序號時，自動功能與一鍵功能全部停用。序號只在本機驗證，不會傳到任何地方。" })
    ]);
    licRefreshUi();

    section("entry", "自動進場與連線（標題→選角→大廳）", [
      makeCheck("自動進場（標題→選角）", "autoEnter", (on) => { if (!on) resetEnter(); }, "標題頁→選角→大廳自己走完（含換裝置以後的重試態）。遇到帳號窗、換裝置窗、條款窗一律停下等你按，不代按站方決定窗；站方開始鈕還沒 ready、轉場載入窗還開著時這一輪不按。關掉會重置進場狀態。"),
      makeSelect("遊玩角色", "charPick", [["auto", "照站方預選（上次那格）"], ...Array.from({ length: CHAR_SLOTS }, (_, k) => [String(k + 1), "第 " + (k + 1) + " 格"]), ["name", "依角色名字（下面填）"]], "自動進場到選角頁時要用哪個角色。三站都是 15 格，由左上往右數。指定的格子是空的或找不到名字時，腳本會停下來，不會改用別的角色。"),
      (() => { const inp = el("input", { type: "text", placeholder: "角色名字（選「依角色名字」時用）" }); inp.value = MOD.mods.charName || ""; inp.addEventListener("change", () => { MOD.mods.charName = inp.value.trim(); saveCfg(); }); return el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "角色名字" }), inp]); })(),
      (() => { const n = el("div", { class: "svm-note", text: charLine() }); setInterval(() => { try { n.textContent = charLine(); } catch (_) {} }, 2000); return n; })(),
      ...(SITE.key !== "phil" ? [] : [makeCheck("遊玩裝置斷線自動重試", "autoDeviceRetry", null, "philforge 登入雲端帳號時，分頁在背景超過約 1 分鐘，站方就跳「遊戲已暫停，請重新連線以確認遊玩裝置」並暫停遊戲。開著就自動按那張窗的「重試」（8 秒最多一次、每小時最多 30 次）。只處理這一種；「帳號正在其他裝置使用」「已由另一台裝置接管」那幾種不會按，也絕不按「接管」。")]),
      makeCheck("被「暫離」踢回標題頁就自動回去", "autoRelogin", null, "大廳閒置太久（Phil 5 分、Rift 10 分、Fun 30 分）站方會踢回標題頁並跳「暫離」：自動按接受、再按開始遊戲回來；回來後跳「你的上一局」也自動按接受。一小時最多自動回去 8 次。"),
      makeCheck("站方新版本自動重新整理", "autoNewVersion", null, "跳出「新版本：遊戲有新版本，重新整理頁面即可取得」時，自動按站方的「重新整理」。正在打關卡、世界王前往或等待中、戰後換裝或卡片升階進行中會先等，做完才按。重新整理後由「自動進場」接回大廳。"),
      makeCheck("離線自動救援", "netRecover", null, "跳出「離線／連線中斷」窗時自動按「重試」（沒有重試就按唯一那顆確認）；Rift 的「副本結算異常」直接按「放棄本場獎勵並繼續遊戲」（會放棄那一場還沒入帳的獎勵）。在標題畫面 5 分鐘內離線 3 次、或自動進場卡超過 3 分鐘，就重新整理頁面（30 分鐘內最多 3 次）。"),
      makeSelect("選擇頻道窗", "autoChannel", [["off", "不自動（自己按）"], ["random", "隨機（暢通優先）"], ["best", "站方推薦"], ["last", "上次進入"]], "斷線重連或頻道滿了時站方會跳「選擇頻道／選擇大廳」窗，沒人按會一直卡在大廳。開著就自動挑一個能進的；已滿、停用的不會按。"),
    ]);
    section("adv", "自動刷關（遠征／節慶／聖誕）", [
      makeCalmRow(),
      makeCheck("拾取倒數時自動結束遊戲", "autoFinish", null, "打贏關卡後計時器變紅倒數（拾取戰利品時間），站方會出現「結束遊戲」鈕。開著就在它出現 2 秒後自動按（先讓吸物把地上的東西吸完），不用等倒數跑完。組隊時站方沒有這顆鈕。"),
      el("div", { class: "svm-chk2" }, [   // 並排：多一行會把最後一顆按鈕擠到折線下（1440x900 實測）
        makeCheck("節慶刷關", "farmFestival", (on) => { if (!on) resetFarm(); }, "站方燈會線：NPC＝節慶主持人（stage louyang）。勾了才排這一條；大廳沒掛那個 NPC 時照排並回報「大廳找不到…」等下一輪，不會偷偷改刷聖誕。"),
        makeCheck("聖誕刷關", "farmSanta", (on) => { if (!on) resetFarm(); }, "站方聖誕線：NPC＝聖誕老人（stage lutie，薑餅城追安東尼奧）。與節慶那條各自開關——站方掛了哪個都不會自己刷起來。"),
      ]),
      makeCheck("遠征自動刷關（結算→返回→續刷）", "farmExpedition", (on) => { if (!on) resetFarm(); }),
      (() => {
        expSelEl = el("select", { title: "遠征刷哪一關：自動推進＝每輪挑進得去的最高一般關（季節關不算）；固定＝一直刷上次成功那關；選清單裡的一關＝只刷那一關（還沒解鎖就停在等待，不會改刷別關）。清單在打開過站方遠征面板後才會出現，三個網站各記各的。" });
        expSelEl.addEventListener("change", () => { MOD.mods.expStage = expSelEl.value; saveCfg(); resetFarm(); });
        fillExpSel();
        return el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "遠征關卡" }), expSelEl]);
      })(),
      makeCheck("自動劇情走位（跟目標＋跳對話）", "autoStory", (on) => { if (!on) { resetWarpPlan(MOD.run); lastStory = { nav: "—", adv: 0, warp: "" }; setMove(MOD.run, 0, 0); } }, "站方沒畫箭頭的那段（例如失事船找樓梯）會改用站方自己的 walk.route 算路，並從開啟的傳送點裡挑「落點到得了任務目標」那一個踩過去；走位改走站方那點地通道，鏡頭轉過（Q／E）也不會歪方向，你點地時讓路 2.5 秒。只讀站方地圖，不改傳送點開關。"),
      makeCheck("自動跳對話（不走路）", "autoDialog", (on) => {
        if (on) return;
        resetWarpPlan(MOD.run);
        lastStory = { nav: "—", adv: 0, warp: "" };
        if (!MOD.mods.autoStory) setMove(MOD.run, 0, 0);
      }),
      makeSelect("未完成的一局", "resumeChoice",
        [["ask", "交給我處理"], ["continue", "自動按繼續"], ["discard", "自動按捨棄·不可回復"]],
        "刷關途中站方彈出「未完成的一局」（你那時還留著一局沒打）時要怎麼處理。交給我處理＝腳本停在 waiting 等你自己按；自動按繼續＝接著打那一局；自動按捨棄＝站方會把那局結算掉（當時的 EXP 與掉寶照算），按下去救不回來。換裝置窗、帳號窗、條款窗一律不代按。")
    ]);
    if (SITE.key === "phil") {
      const wbInfo = el("div", { class: "svm-note svm-watch", text: "" });
      const wbInfoText = () => {
        const now = Date.now(), out = [];
        for (const mode of wbModes()) out.push(WB_MODES[mode].name + " 下一場 " + twClock(wbNextAtMode(now, mode)) + (wbDueMode(now, mode) ? "（快開打）" : ""));
        const tk = wbTkLine();
        return out.join("　") + (tk ? "\n" + tk : "") + (wb.note ? "\n狀態：" + wb.note : "") + (wbHoldNow ? "\n目前在王戰中" : "");
      };
      setInterval(() => { try { wbInfo.textContent = wbInfoText(); } catch (_) {} }, 1500);
      section("wb", "副本王／世界王（蟻后）", [
        makeCheck("開打時自動去打", "wbAuto", (on) => { if (!on) wb.phase = wb.phase === "idle" ? "idle" : wb.phase; wb.lastPoll = 0; }, "時間到了若正在打關卡，會放棄目前關卡去南門，打開特殊副本等開打、一解鎖就出發；打完自動返回南門、恢復刷關。王戰中只暫停刷關與大廳雜事（遠征、節慶、聖誕、卡片升階、戰後整理），其他功能照常。"),
        makeSelect("要打哪種王", "wbMode", [["both", "兩種都打（整點副本王＋30 分世界王）"], ["dungeon", "只打副本王（整點，單人或組隊）"], ["world", "只打世界王（30 分，多人同圖）"]], "整點是「副本王」（以前的世界王，特殊副本的蟻巢）；30 分是「世界王」（大家在同一張地圖打同一隻蟻后，攻擊 x3、體型 1.5 倍，選卡時戰鬥不會暫停）。時間以南門公告與面板為準。"),
        makeSelect("提前出發", "wbLead", [["0", "開打時才去"], ["1", "提前 1 分鐘"], ["2", "提前 2 分鐘"], ["3", "提前 3 分鐘"], ["5", "提前 5 分鐘"]], "照下一場時間（台灣時間）倒算；時間到了若正在打關卡，會先離開這一局再去南門。"),
        makeSelect("王戰傷害倍率", "wbDmgMult", [["same", "跟平常一樣"], ["1", "x1（不加倍）"], ["2", "x2"], ["3", "x3"], ["5", "x5"], ["10", "x10"]], "只在王戰中用，平常關卡照「局內」的傷害倍率。站方伺服器每秒最多只算 220～300 討伐點，開太大超出的部分不算分，x3 左右就夠。", applyStatsNow),
        makeCheck("王戰中遊戲速度固定 x1（建議）", "wbSpeedLock", null, "王戰站方固定戰鬥速度，伺服器用真實時間核對討伐點；腳本再加速只會被拒收、世界王的多人地圖還可能不同步。關掉就照「局內」的遊戲速度。"),
        wbInfo,
        el("div", { class: "svm-note", text: "王戰中：自動清場只清小怪、不秒蟻后（秒殺沒有傷害就沒有討伐點）；其他功能（無敵、走位、吸物、選卡重抽…）都照常。建議開著「自動選卡」與「聰明走位」：世界王選卡時不會暫停，地上的攻擊也會自己躲。" })
      ]);
    }
    section("entry", "大廳", [
      makeCheck("隱藏其他玩家與寵物（含名字標牌）", "hideLobby", applyHideLobby),
      npcSel,
      el("div", { class: "svm-btns" }, [
        gbtn("前往並對話", () => {
          const l = MOD.lobby;
          const idx = Number(npcSel.value);
          const npc = npcList[idx];
          if (!l || !npc) return;
          l.moveTo(npc.x, npc.y);
        }),
        gbtn("直接開啟對話", () => {
          const idx = Number(npcSel.value);
          const npc = npcList[idx];
          if (npc && typeof npc.onTalk === "function") npc.onTalk();
        }),
        btn("節慶跳下一輪", () => { farmAt = 0; farmDialogs = 0; farmRetry = 0; farmRetryAt = 0; haltReason = ""; if (farmPhase === "blocked" || farmPhase === "closed") farmPhase = "idle"; farmNote = "手動跳過等待（退避計數也清）"; refreshPanelState(); }),
        btn("重置刷關狀態", () => { resetFarm(); refreshPanelState(); })
      ])
    ]);

    section("battle", "場內自動化", [
      makeCheck("自動走位（躲怪→撿寶→徘徊）", "autoKite", (on) => { if (!on) { manualPath = null; manualUntil = 0; setMove(MOD.run, 0, 0); lastMoveMode = "off"; } }, "這一幀的優先序：躲怪→撿寶→追怪→場內徘徊，警戒半徑看下面那條拉條。你手動點地的路線在有效期間蓋過自動走位；劇情目標在手時不搶搖桿。關掉會清掉手動路線並把搖桿歸零。"),
      makeRange("走位警戒半徑", "kiteRadius", 120, 700, 20, (v) => `${v}px`, null),
      makeCheck("聰明走位（躲地面攻擊、只躲近戰、繞牆）", "kiteSmart", null, "躲地上的紅圈／綠色毒區／扇形／長條等預警；只跟近戰怪保持距離（距離跟上面的警戒半徑走），弓箭手、法師這類遠程怪會直接走過去打；每次從 16 個方向挑走得過去又最安全的，推著走不動就換方向，不再黏在牆邊。追 BOSS 與扶隊友時也照這套避開地面攻擊。關掉就回舊版走位。"),
      makeCheck("自動追打 BOSS（優先貼近）", "autoBoss", (on) => {
        if (on) return;
        lastBoss = { mode: "關", chasing: false, x: 0, y: 0, name: "", dist: 0, hp: "", next: "" };
        manualPath = null;
        manualUntil = 0;
        setMove(MOD.run, 0, 0);
        lastMoveMode = "off";
      }),
      makeRange("BOSS 保持距離", "bossKeep", 60, 500, 20, (v) => `${v}px`, null),
      makeSelect("吸怪", "pullMode", [["off", "不吸"], ["boss", "只吸 BOSS（含卡牆）"], ["all", "全圖吸怪"]], "把怪拉到你身邊（站方可走的格子上）。只吸 BOSS：BOSS 離你太遠或卡在牆上（打不到）就拉過來。全圖吸怪：遠處的怪全部拉到你周圍，一次最多 60 隻。組隊、PVP、世界王那局不會吸。"),
      makeCheck("自動靠近倒地隊友（扶人交給站方）", "autoReviveMate", (on) => { if (!on) { manualPath = null; manualUntil = 0; setMove(MOD.run, 0, 0); lastMoveMode = "off"; } }),
      makeCheck("自動吸物＋吸箱（補差額）", "autoVacuum", null, "場上掉落自動吸過來，寶箱也一起拉近；錢不夠時只補到剛好開得起，不多花。劇情模式下改成只吸掉落、不補錢（付得出 chestCost 才吸箱）。"),
      makeCheck("自動清場（持續清空場上敵人）", "autoKill", (on) => { if (on) { lastKillAt = 0; } }),
      makeSelect("清場間隔", "killEvery", [["200", "0.2 秒"], ["500", "0.5 秒"], ["800", "0.8 秒"], ["1000", "1 秒"], ["2000", "2 秒"], ["3000", "3 秒"], ["5000", "5 秒"], ["10000", "10 秒"], ["15000", "15 秒"], ["30000", "30 秒"], ["60000", "1 分鐘"], ["120000", "2 分鐘"], ["180000", "3 分鐘"], ["300000", "5 分鐘"]], "自動清場隔多久清一次。有些關卡清太快會拿不到獎勵（例如要撐時間、要打波次），就拉長間隔。"),
      makeCheck("自動推關（塔倒數＋卡住自選）", "autoStage", null, "（遠征要刷哪一關改由冒險頁的「遠征關卡」選單決定）無盡塔的準備倒數直接歸零（intro／rest 時把站方那個倒數壓到 0.15）；塔在選牌但選卡窗根本沒掛（開場動畫／reveal 卡住）超過 1.5 秒時改叫站方自己的 tower.choose()，不造牌不重抽；結算窗開著時按 go-floor-next 進下一層。"),
    ]);

    section("pick", "選牌與寶箱", [
      makeCheck("自動選牌（走站方捷徑）", "autoPick", () => applyRunFlags(MOD.run), "選牌走遊戲捷徑：不閃卡、不暫停。站方那條捷徑沒接到時，140ms 內改走站方自己的 choose／chooseChest 收尾，不再等 ≈900ms 的卡牌動畫；勾了智慧選擇就按站方數值權重挑。"),
      makeCheck("自動開箱（同上，遇到要換裝才顯示）", "autoChest", () => applyRunFlags(MOD.run)),
      makeCheck("智慧選擇（站方數值權重）", "smartPick"),
      makeCheck("寶箱允許換裝（避免卡在選箱不前進）", "chestSwap"),
      makeCheck("完全隱藏選卡畫面", "hidePicker", applyHidePicker, "只切換貼在 documentElement 的那個 class，把站方 #picker 那一層（寶箱／Deity／轉盤都畫在這裡）整個遮掉，牌照樣自動選；關掉立刻還原，不改站方數值、不讀卡面內容。"),
    ]);
    banBox = el("div", { class: "svm-skills" });
    banSig = "";
    section("pick", "升級卡技能（重抽／放逐／專注）", [
      makeCheck("重抽全部：整手沒有偏好技能就重抽", "perkReroll", () => applyRunFlags(MOD.run), "站方牌列那顆「重抽全部」。整手牌都不是技能偏好裡的（或全在放逐清單）才按；沒設技能偏好時只在全是放逐清單時按。"),
      makeCheck("重抽卡片：偏好技能強化太差就重抽", "perkRerollCard", () => applyRunFlags(MOD.run), "牌下那顆「重抽」：同一技能換一個強化。只對你在「本職業技能」排了偏好的技能、強化卡品質低於下面門檻時按（沒排偏好就不按）。每次升級最多做 2 個動作。"),
      makeCheck("放逐強化：重抽卡片用完再用", "perkBanishUp", () => applyRunFlags(MOD.run), "牌下那顆「放逐+」：這個強化這局不再出現並換一個。條件同重抽卡片；傳說卡站方不給放逐強化。"),
      makeSelect("強化卡門檻", "perkMinRarity", [["1", "低於優良就換"], ["2", "低於稀有就換"], ["3", "低於史詩就換"], ["4", "低於傳說就換"]], "重抽卡片／放逐強化：強化卡品質低於這一級才動手。"),
      makeCheck("專注：偏好技能第一名出現就專注", "perkFocus", () => applyRunFlags(MOD.run), "牌下那顆「專注」：這技能這局之後優先出現。照技能偏好的順序，排最前、還沒專注過的那張。"),
      makeCheck("放逐：下面清單的技能一出現就放逐", "perkBanish", () => applyRunFlags(MOD.run), "牌下那顆「放逐」：這技能這局不再出現。放逐次數用完時，選牌也會避開清單裡的技能。"),
      el("div", { class: "svm-note", text: "開了任一項時站方的「瞬間選牌捷徑」會先讓開，牌會攤出來 0.5 秒左右讓腳本按鈕，次數用完就恢復捷徑。寶箱牌的重抽／放逐／專注在下面「寶箱卡片」那一區。" }),
      banBox
    ]);
    if (SITE.key === "phil") section("pick", "復活（ro.philforge.com 才有）", [
      makeCheck("死亡時自動按復活（花 Kafra 點數）", "autoRevive", null, "結算畫面出現「👼 復活 · N Kafra 點數」那顆鈕就按（每局一次，價格＝50×等級）。點數不夠時站方會鎖住那顆鈕，這時照常結束這一局。自動刷關會等這一步。")
    ]);
    deityBox = el("div", { class: "svm-skills" });
    deitySig = "";
    section("pick", "神祇（點一下＝優先順序）", [
      el("div", { class: "svm-btns" }, [btn("清空神祇偏好", () => { MOD.mods.deityPrefIds = ""; saveCfg(); deitySig = ""; renderDeity(); })]),
      deityBox
    ]);
    wpnBox = el("div", {});
    wpnSig = "";
    section("gear", "武器種類", [wpnBox,
      makeCheck("雙手武器不穿盾牌", "noShield2H", null, "弓、槍類、雙手劍／矛／斧、拳刃、風魔手裏劍都是雙手武器：穿盾會把武器卸下。開著時戰後穿裝跳過盾牌欄（身上是雙手武器、固定的是雙手種類、或這職業只能用雙手武器）。")
    ]);
    jobwBox = el("div", { class: "svm-skills" });
    jobwSig = "";
    section("gear", "劇情獎勵", [
      makeCheck("劇情獎勵自動選", "autoReward", null, "劇情通關的「獎勵！」窗：單張直接收；多張（職業武器三選一）挑數值條數多的，同條數比 ATK／MATK／DEF。這隻職業有設定固定武器類型時只在那個類型裡挑。轉職窗與劇情道具轉盤不碰。"),
      jobwBox
    ]);
    section("gear", "戰後整理（回大廳後自動做）", [
      makeCheck("戰後自動穿高GS裝備", "autoEquip", (on) => { if (!on && gearBusy() && sellLimit() < 0) gearAbort("你關掉了"); }, "結算回大廳後按站方〔角色〕鈕開面板，逐格（武器→盾→身體→披風→鞋→頭上中下→飾品）看站方候選清單最上面那件：站方已按 GS 排序，比身上高的標 ▲，有 ▲ 才按「裝備」。跳出「裝備後綁定帳號、不能再交易」或「要不要把卡片移過去」的站方確認窗，只在剛按過裝備的 4 秒內代按主要鈕（確認綁定／移卡）。別的角色穿著的不碰；兩手武器會讓站方自己卸盾。做完按返回回大廳，刷關會等它做完。"),
      makeSelect("自動賣出", "autoSellQ", [["off", "關"], ["0", "普通（白）以下"], ["1", "優良（綠）以下"], ["2", "稀有（藍）以下"], ["3", "史詩（紫）以下"], ["4", "傳說（橘）以下"], ["5", "聖物以下（全部）"]],
        "穿裝做完後找大廳的礦石商人，在賣出頁逐一按站方的「標記這個品質全部」鈕（選的品質與更低的），再按賣出並確認。站方自己會跳過有人穿著的與上鎖保護的裝備，卡片不會被標記。注意：這裡賣的是整個帳號背包，別的角色沒穿的同品質裝備也會賣掉——想留的請先在背包按「保護」。傳說與聖物也可以選，請確定真的要賣再選。"),
      tierRow(),
      makeSelect("每幾場賣一次", "sellEvery", [["1", "每場"], ["3", "每 3 場"], ["5", "每 5 場"], ["10", "每 10 場"]], "穿裝每場結算後都做；賣出等累積到這麼多場才去一次礦石商人（手動按「立即整理一次」不受限）。"),
      el("div", { class: "svm-btns" }, [gbtn("立即整理一次", () => { gearJob.due = true; gearJob.manual = true; gearJob.at = 0; gearJob.note = "手動排入"; refreshPanelState(); })])
    ]);
    const prefInput = el("input", { type: "text", placeholder: "點下面的技能，或打中文名，逗號分隔" });
    prefInput.value = idsShow("skill", MOD.mods.prefIds);
    prefInput.title = "顯示中文名；可以直接打中文名或技能 id，用逗號分隔，排越前面越優先";
    prefInput.addEventListener("change", () => { MOD.mods.prefIds = idsParse("skill", prefInput.value); prefInput.value = idsShow("skill", MOD.mods.prefIds); saveCfg(); skillSig = ""; renderSkills(); });
    prefInputEl = prefInput;
    // 清單掛在同一區：偏好原本是純文字框，要使用者自己記 id；現在改成站方池直接列出來點。
    skillBox = el("div", { class: "svm-skills" });
    skillSig = "";
    section("pick", "本職業技能（點一下＝優先順序）", [
      el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "偏好順序" }), prefInput]),
      el("div", { class: "svm-btns" }, [btn("清空偏好", () => { MOD.mods.prefIds = ""; prefInput.value = ""; skillSig = ""; saveCfg(); renderSkills(); })]),
      skillBox
    ]);

    const chestInput = el("input", { type: "text", placeholder: "點下面的道具，或打中文名，逗號分隔" });
    chestInput.value = idsShow("chest", MOD.mods.chestPrefIds);
    chestInput.title = "寶箱道具的優先順序：排越前面越優先，偏好分會壓過品質；開了「寶箱允許換裝」時，偏好的道具可以換掉同部位原本那件。";
    chestInput.addEventListener("change", () => { MOD.mods.chestPrefIds = idsParse("chest", chestInput.value); chestInput.value = idsShow("chest", MOD.mods.chestPrefIds); saveCfg(); chestSig = ""; renderChests(); });
    chestInputEl = chestInput;
    chestBox = el("div", { class: "svm-skills" });
    chestSig = "";
    section("pick", "寶箱道具（點一下＝優先順序）", [
      el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "偏好順序" }), chestInput]),
      el("div", { class: "svm-btns" }, [btn("清空寶箱偏好", () => { MOD.mods.chestPrefIds = ""; chestInput.value = ""; chestSig = ""; saveCfg(); renderChests(); })]),
      chestBox
    ]);
    const chestBanInput = el("input", { type: "text", placeholder: "道具中文名，逗號分隔" });
    chestBanInput.value = idsShow("chest", MOD.mods.chestBanIds);
    chestBanInput.title = "這些道具出現在寶箱牌裡就按「放逐」（這局不再出現）。名稱跟上面寶箱偏好那排的寫法一樣。";
    chestBanInput.addEventListener("change", () => { MOD.mods.chestBanIds = idsParse("chest", chestBanInput.value); chestBanInput.value = idsShow("chest", MOD.mods.chestBanIds); saveCfg(); });
    section("pick", "寶箱卡片（專注／放逐／單抽／全部重抽）", [
      makeCheck("全部重抽：整手都沒好牌就重抽", "cpReroll", () => applyRunFlags(MOD.run), "寶箱牌列那顆「重抽全部」。好牌＝寶箱偏好裡的道具、升級你身上那件（+精煉）、或品質到門檻；整手都不是才按。次數跟升級卡共用。"),
      makeCheck("單抽：品質太差的那張換一張", "cpRerollCard", () => applyRunFlags(MOD.run), "牌下那顆「重抽」：同一個部位重抽一次。只換「不是偏好、不是升級身上那件、品質低於門檻」的牌。"),
      makeSelect("寶箱品質門檻", "cpMinQ", [["1", "低於優良就換"], ["2", "低於稀有就換"], ["3", "低於史詩就換"], ["4", "低於傳說就換"]], "單抽／全部重抽用的品質門檻。"),
      makeCheck("專注：寶箱偏好第一名出現就專注", "cpFocus", () => applyRunFlags(MOD.run), "牌下那顆「專注」：這件道具之後的寶箱優先出現。照上面寶箱偏好的順序，排最前、還沒專注的那件；沒設寶箱偏好就不按。"),
      makeCheck("放逐：下面清單的道具一出現就放逐", "cpBanish", () => applyRunFlags(MOD.run), "牌下那顆「放逐」：這件道具這局的寶箱不再出現並換一張。"),
      el("div", { class: "svm-row" }, [el("span", { class: "svm-name", text: "放逐清單" }), chestBanInput]),
      el("div", { class: "svm-note", text: "四項跟升級卡的重抽／放逐／專注共用同一份次數；開了任一項時站方的自動開箱會先讓開，牌攤出來讓腳本按，次數用完就恢復。世界王中不使用。" })
    ]);

    section("stats", "局內修改", [
      makeCheck("無敵（god：不受任何傷害）", "god", (on) => { if (MOD.run && licOk()) MOD.run.god = !!on; else if (MOD.run && !on) MOD.run.god = false; }),
      makeCheck("鎖血（每幀回滿 HP）", "lockHp", (on) => { if (on && aliveRun() && licOk()) MOD.run.hp = MOD.run.stats.maxHp; }),
      makeRange("傷害倍率", "dmgMult", 1, 100, 1, (v) => `x${v}`, applyStatsNow),
      makeRange("技能冷卻", "cdMult", 0, 1, 0.05, (v) => `x${Number(v).toFixed(2)}`, null),
      makeRange("施法時間", "castMult", 0, 1, 0.05, (v) => `x${Number(v).toFixed(2)}`, null),
      makeRange("移動速度", "moveMult", 0.5, 5, 0.1, (v) => `x${Number(v).toFixed(1)}`, applyStatsNow),
      makeRange("遊戲速度", "gameSpeed", 1, 10, 0.5, (v) => `x${Number(v).toFixed(1)}`, null),
      makeRange("經驗倍率", "expMult", 1, 50, 1, (v) => `x${v}`, applyStatsNow),
      makeRange("奪寶率", "lootMult", 1, 5, 0.25, (v) => `${Math.round(v * 100)}%`, applyStatsNow)
    ]);

    // 監控頁只有顯示與一顆「重設基準」，沒有任何寫站方欄位的動作。
    watchEl = el("div", { class: "svm-note svm-watch", text: "不在局內（先進一局）" });
    sessEl = el("div", { class: "svm-note svm-watch", text: sessText() });
    section("watch", "掛機每小時收益（跨局累計，真實時間）", [
      sessEl,
      el("div", { class: "svm-btns" }, [btn("重設掛機統計", () => { sessReset(); try { sessEl.textContent = sessText(); } catch (_) {} })])
    ]);
    section("watch", "本局統計（唯讀，不讀站方掉落帳本）", [
      watchEl,
      el("div", { class: "svm-btns" }, [btn("重設統計基準", () => { resetWatchBase(); refreshPanelState(); })])
    ]);

    // v1.4.33〔B〕一鍵換廳：只呼叫站方自己的 pickLobby() 入口（LobbyScene 方法，main:38792），
    // 三個分支由站方決定（main:3357-3387）——腳本不代使用者揀廳、不碰 net.switchLobby、
    // 不自己建廳清單、也不比對站方文案；拒按條件鏡像站方自己那顆鈕（main:3340-3343）。
    const swapLobbyBtn = gbtn("一鍵換廳", () => { const r = swapLobbyNow(); swapLobbySay(r.why); });
    swapLobbyBtn.title = "只呼叫站方自己的 pickLobby() 入口，三個分支由站方決定：無清單→切回上一廳；只剩一個可用→直接切；多個→站方開選廳窗、由你自己點那一列。連線中、站方視窗開著或站方正在選廳時拒按。腳本不代揀廳、不碰 net.switchLobby、不比對站方文案。";
    section("cfg", "站方標記", [
      makeCheck("被站方標記後仍繼續自動（風險自負）", "ignoreGfxHalt", null, "站方偵測到腳本痕跡時會在瀏覽器寫一筆 7 天的標記（ro_gfx_cal），腳本預設看到就停手：不選牌、不刷關、不套數值，所以會停在選卡畫面。打開這顆就照常自動；標記本身不會被清掉或改掉，站方要怎麼處理那筆記錄由站方決定。")
    ]);
    {
      const gl = el("div", { class: "svm-note", text: gachaLine() });
      setInterval(() => { try { gl.textContent = gachaLine(); } catch (_) {} }, 1500);
      section("event", "節慶扭蛋（燈籠節／聖誕，三站都有）", [
        makeSelect("自動抽扭蛋", "autoGacha", [["off", "關"], ["xmas", "只抽聖誕"], ["all", "燈籠節與聖誕都抽"]], "節慶面板（聖誕老人／節慶主持人那張）停在「扭蛋」分頁時，有 9 顆以上就按 ×9、不夠 9 顆就按「打開」，抽到沒球為止；開著節慶／聖誕刷關時會先抽完才按開始遊戲。"),
        makeCheck("自動勾「點香／掛上許願襪」", "autoStocking", null, "面板右下那顆勾勾（燈籠節是「點香」、聖誕是「掛上許願襪」）：面板打開時沒勾就幫你勾上。勾上後每次開始遊戲站方會用掉一個許願襪；用完了站方會自己反灰，不會再勾。"),
        makeCheck("跳過九宮格動畫", "gachaSkip", () => gachaCss(), "結果一出來直接停在那一格，不再轉 3 秒輪盤；手動按也生效。抽到什麼由伺服器決定，跳動畫不影響結果。"),
        gl
      ]);
    }
    if (SITE.key === "rift") section("event", "卡普拉卡匠·卡片升階（站方規則，失敗會扣材料與點數）", [
      makeCheck("自動升階卡片", "cuAuto", (on) => { if (!on && cardJob.phase !== "idle") cuFinish("已關閉自動升階"); }, "開著：在大廳閒著時每 15 分鐘去找「卡普拉卡匠」，把材料夠的卡一張張升到最高階；面板上有「一鍵合成」就用一鍵合成，沒有就直接按「升階」。關掉：馬上停止。升階失敗會照站方規則扣材料與點數。"),
      (() => { const n = el("div", { class: "svm-note", text: "" }); setInterval(() => { try { n.textContent = "狀態：" + (cardJob.note || (MOD.mods.cuAuto ? "等大廳閒著時開始" : "已關閉")); } catch (_) {} }, 1500); return n; })(),
    ]);
    // v1.6.26〔診斷／設定〕一鍵匯出診斷（複製到剪貼簿）＋設定匯出／匯入。全部只動腳本自己的設定，不碰站方存檔。
    // 下載與選檔都用「玩家自己按的那一下」原生觸發（<a download> 與 <label> 包 <input type=file>），不對任何節點發合成 click。
    const cfgNoteEl = el("div", { class: "svm-note", text: "診斷會把版本、網站、狀態列、刷關診斷與你的設定複製下來，回報問題時直接貼上（不含序號本身）。" });
    const cfgSay = (t) => { cfgNoteEl.textContent = t; };
    const copyText = (txt, okMsg) => {
      const fallback = () => { try { window.prompt("瀏覽器不讓腳本直接複製，請按 Ctrl+C 複製下面這段：", txt); cfgSay(okMsg + "（手動複製）"); } catch (_) { cfgSay("複製失敗"); } };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => cfgSay(okMsg), fallback);
        else fallback();
      } catch (_) { fallback(); }
    };
    const exportA = el("a", { class: "svm-linkbtn", href: "#", download: "survivors-ro-mod-設定.json", text: "匯出設定（下載檔）" });
    exportA.addEventListener("pointerdown", () => {
      try { if (exportA.dataset.url) URL.revokeObjectURL(exportA.dataset.url); } catch (_) {}
      const url = URL.createObjectURL(new Blob([cfgExportText()], { type: "application/json" }));
      exportA.dataset.url = url; exportA.href = url;
      exportA.download = "survivors-ro-mod-設定-" + SITE.key + ".json";
    });
    exportA.addEventListener("click", (e) => { if (!exportA.dataset.url) { e.preventDefault(); cfgSay("請再按一次"); } else setTimeout(() => cfgSay("設定已下載（換電腦或換網站時用「匯入設定」讀回來）"), 50); });
    const fileIn = el("input", { type: "file", accept: ".json,application/json,text/plain", style: "display:none" });
    fileIn.addEventListener("change", () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => { cfgSay(cfgImportText(String(rd.result || ""))); fileIn.value = ""; };
      rd.onerror = () => cfgSay("讀檔失敗");
      rd.readAsText(f);
    });
    const importLbl = el("label", { class: "svm-linkbtn", text: "匯入設定（選檔案）" }, [fileIn]);
    const presetNote = el("div", { class: "svm-note", text: "每個網站的設定本來就分開存；這裡每站可再存 3 組，一鍵切換。" });
    const presetRow = (slot) => el("div", { class: "svm-btns" }, [
      btn("存到" + presetLabel(slot).replace(/（.*$/, ""), () => { const ok = presetSave(slot); setTimeout(() => { try { rebuildPanel(); } catch (_) {} }, 0); presetNote.textContent = ok ? "已把目前設定存成組合" + slot : "存檔失敗"; }),
      btn("套用" + presetLabel(slot), () => { presetNote.textContent = presetApply((presetsLoad()[slot] || {}).mods, "組合" + slot); })
    ]);
    section("cfg", "設定組合（每站各自 3 組＋安全組）", [
      presetRow(1), presetRow(2), presetRow(3),
      el("div", { class: "svm-btns" }, [btn("套用「安全組」（拿得到獎勵）", () => { presetNote.textContent = presetApply(PRESET_SAFE, "安全組：遊戲速度 x1、冷卻／施法／移速 x1、不吸怪、清場 30 秒一次"); })]),
      presetNote
    ]);
    section("cfg", "診斷與設定", [
      el("div", { class: "svm-btns" }, [
        btn("一鍵匯出診斷", () => copyText(diagText(), "診斷已複製，直接貼給我就好")),
        btn("複製設定", () => copyText(cfgExportText(), "設定已複製（另一個網站或電腦按「貼上設定」）")),
        btn("貼上設定", () => { let t = null; try { t = window.prompt("把設定（JSON）貼在這裡："); } catch (_) {} if (t) cfgSay(cfgImportText(t)); }),
        exportA, importLbl,
      ]),
      cfgNoteEl,
    ]);
    section("tools", "一鍵功能（手動使用）", [
      el("div", { class: "svm-btns" }, [
        gbtn("回滿血", () => { const r = aliveRun(); if (r) r.hp = r.stats.maxHp; }),
        gbtn("升一級", () => { const r = aliveRun(); if (r) r.gainExp(Math.max(1, (r.expNext || 1) - (r.exp || 0) + 1)); }),
        gbtn("+10000 zeny", () => { const r = aliveRun(); if (r) r.zeny = (r.zeny || 0) + 10000; }),
        gbtn("立即清場一次", () => { const r = aliveRun(); if (r) killAll(r); }),
        gbtn("生成 BOSS", () => { const out = spawnBossBy(aliveRun()); toolsSay(out, "BOSS"); refreshPanelState(); }),
        gbtn("生成精英", () => { const out = spawnEliteAt(aliveRun()); toolsSay(out, "精英"); refreshPanelState(); }),
        btn("全部倍率歸 1", () => {
          MOD.mods.dmgMult = 1; MOD.mods.cdMult = 1; MOD.mods.castMult = 1;
          MOD.mods.moveMult = 1; MOD.mods.gameSpeed = 1; MOD.mods.expMult = 1;
          // 這裡 dispatch 的是我自己建的 slider，且 new Event("input") 預設 bubbles:false，
          // 既到不了 window capture、也不在站方 $D 的六種事件清單內 ⇒ 不會進 uc／up。
          // （代價：以後若改成會冒泡的 click／keydown，就會被那個計數器看到。）
          for (const k of ["dmgMult", "cdMult", "castMult", "moveMult", "gameSpeed", "expMult"]) {
            if (ui[k]) { ui[k].value = "1"; ui[k].dispatchEvent(new Event("input")); }
          }
          saveCfg();
          applyStatsNow();
        }),
        gbtn("重抓局內物件", () => { hookRunProto(MOD.run && Object.getPrototypeOf(MOD.run)); applyRunFlags(MOD.run); refreshPanelState(); })
      ]),
      toolsNoteEl = el("div", { class: "svm-note", text: "生成鈕只走站方自己的出生入口，id 現取本關關卡資料；隊友視角（非房主）一律不生成。" }),
      // v1.4.18〔T17〕：使用者回報「不會自動刷節慶」時唯一能自查的一行——舊版的原因只活在 farmNote，面板上看不到。
      farmDiagEl = el("div", { class: "svm-note svm-farmdiag", text: "刷關診斷：（面板剛建好）" }),
      el("div", { class: "svm-btns" }, [swapLobbyBtn])
    ]);

    // v1.4.20〔T26〕鏡頭控制排在最後一區：一顆保持開關＋一鈕手動，都只走站方 zoomBy。
    const camNote = el("div", { class: "svm-note", text: "鏡頭只走站方自己的 zoomBy 入口（局內與大廳寫的是同一個 targetZoom，站方自己夾 0..1）；這是純畫面，不改傷害／掉寶／任何數值。關掉「保持」後停在當前鏡頭，用滾輪自己調。" });
    section("tools", "鏡頭（純畫面，不改數值）", [
      makeCheck("全白天（野外不入夜、洞窟不暗）", "fullDay", () => { try { tickFullDay(); } catch (_) {} }, "純畫面：野外地圖的日夜循環釘在正午、天氣換成最晴的那種；洞窟、下水道、海底、螞蟻地獄這類暗地圖用站方自己的開關把暗幕關掉。不改任何數值，只影響自己這台的畫面；關掉就還原。大廳不處理。"),
      makeCheck("鏡頭保持最遠（俯視）", "camFar", (on) => { if (on) { try { toolsSay(camZoomFar(), "鏡頭"); } catch (_) {} } }),
      el("div", { class: "svm-btns" }, [
        gbtn("鏡頭拉最遠", () => { toolsSay(camZoomFar(true), "鏡頭"); refreshPanelState(); })
      ]),
      camNote
    ]);

    // v1.4.33：頁尾註解縮成兩行把冒險頁那 8px 溢出解掉；被縮掉的「重新開局會自動接上新局」
    // 與「反外掛旗標」全文搬進 title（停留提示），面板資訊不減（v1.4.21 那條守則）。
    bodyEl.append(el("div", {
      class: "svm-note svm-foot",
      text: "只作用於本地客戶端；存檔／獎勵／無盡塔由伺服器驗證，改動可能被拒或觸發旗標（完整說明在停留提示）。",
      title: "只作用於本地客戶端。重新開局會自動接上新局；存檔／獎勵／無盡塔由伺服器驗證，改動可能被拒或觸發反外掛旗標（詳見逆向報告）。"
    }));

    // v1.4.7：最上方那顆鈕原本永遠寫「收合」，收合之後那顆還在、卻看不出能點回來。改成照狀態寫「收合／觀看」，
    // 並讓整列標題（不是拖曳的那一下）也能切：收合後只剩這一列，不必精準點那顆小鈕。
    let folded = false;
    const foldBtn = el("button", { type: "button", text: "收合", title: "收合／觀看面板" });
    foldBtn.addEventListener("click", () => setFold(!folded));
    function setFold(on) {
      folded = !!on;
      bodyEl.style.display = folded ? "none" : "";
      foldBtn.textContent = folded ? "觀看" : "收合";
      panelEl.classList.toggle("svm-fold", folded);
      // 收合後高度差很多，順手把位置夾回視窗內，避免展開時被拖到邊緣、收合後下半段跑出畫面。
      chromeApply();
    }
    const head = el("div", { class: "svm-head" }, [
      el("span", { text: `修改器 v${MOD.version}·${SITE.tag}${SITE.exp ? "(實驗)" : ""}`, title: `目前站別：${SITE.name}（${(W.location && W.location.hostname) || "?"}）` }),
      foldBtn
    ]);

    // v1.4.38 左下角縮放列：放在可捲動內容之外，切到哪一頁都看得到。
    zoomOut = el("output", { text: "" });
    const zoomBar = el("div", { class: "svm-zoom", title: "面板縮放：105%＝1920×1080 的大小、140%＝2560×1440；自動＝依視窗寬度換算" }, [
      el("span", { text: "縮放" }),
      btn("−", () => setUiScale(panelScale() - SCALE_STEP)),
      zoomOut,
      btn("＋", () => setUiScale(panelScale() + SCALE_STEP)),
      btn("自動", () => setUiScale(0))
    ]);
    panelEl = el("div", { id: "svm-panel" }, [head, bodyEl, zoomBar]);
    // v1.4.46：Rift 的 document 提示框處理會對帶 title 的元素 preventDefault，把面板開關的勾選取消掉；
    // 點擊停在面板本身（冒泡階段），站方 window 擷取階段的監聽照常先收到。
    panelEl.addEventListener("click", (ev) => { ev.stopPropagation(); });
    document.body.append(panelEl);
    chromeApply();
    zoomLabel();
    // 自動模式要跟著視窗大小走；手動值不受影響，只把位置夾回視窗內。
    W.addEventListener("resize", () => { try { chromeApply(); zoomLabel(); } catch (_) {} });
    showTab(MOD.mods.activeTab);

    // 拖曳：只改面板自己的 left/top，不寫進設定鍵——重新整理就回到左上（使用者要的「進入時固定在左上」）。
    let drag = null;
    head.addEventListener("pointerdown", (ev) => {
      if (ev.target && ev.target.tagName === "BUTTON") return;
      const rect = panelEl.getBoundingClientRect();
      drag = { dx: ev.clientX - rect.left, dy: ev.clientY - rect.top };
      head.setPointerCapture && head.setPointerCapture(ev.pointerId);
    });
    head.addEventListener("pointermove", (ev) => {
      if (!drag) return;
      placePanel(ev.clientX - drag.dx, ev.clientY - drag.dy);
    });
    const endDrag = () => { drag = null; };
    head.addEventListener("pointerup", endDrag);
    head.addEventListener("pointercancel", endDrag);
    // 同一列也要能用點的：記起點，位移超過 6px 當成拖曳（拖完不誤觸收合）；點鈕本身交給鈕自己處理。
    let press = null, movedFar = false;
    head.addEventListener("pointerdown", (ev) => {
      press = { x: (ev && ev.clientX) || 0, y: (ev && ev.clientY) || 0 };
      movedFar = false;
    });
    head.addEventListener("pointermove", (ev) => {
      if (!press) return;
      const dx = Math.abs(((ev && ev.clientX) || 0) - press.x), dy = Math.abs(((ev && ev.clientY) || 0) - press.y);
      if (dx + dy > 6) movedFar = true;
    });
    head.addEventListener("pointerup", (ev) => {
      const t = ev && ev.target;
      if (t && t.tagName === "BUTTON") { press = null; return; }
      if (press && !movedFar) setFold(!folded);
      press = null;
    });

    refreshPanelState();
  }

  function init() {
    // v1.4.35：不在這裡釋放全域。1.4.28 把釋放挪到 DCL，但實機定序證明站方是在 DCL 之後才綁那顆別名（main:9318 var V3），
    // DCL 就釋放會讓她綁到原生、整條捕獲鏈斷（26 能捕、28+ 捕不到）。改回撐到第一次捕到實例再釋放（見 survDefine）。
    try { applyHidePicker(); } catch (_) {}
    try { applyRunFlags(MOD.run); } catch (_) {}
    try { buildPanel(); } catch (e) { console.warn("[svm] panel", e); }
  }

  MOD.site = SITE;
  MOD.api = {
    scoreLevelCard,
    pickBestLevel,
    pickBestChest,
    chestEligible,
    pickBestDeity,
    kiteVector,
    moveVector,
    nearestEnemy,
    nearestPickup,
    steerInsideBounds,
    vacuumRun,
    tickStage,
    tickStageOverlays,
    tickFarm,
    tickMods,
    tickGacha,
    gachaState: () => Object.assign({}, gachaSt),
    farmState,
    dupInfo,
    dupTag,
    trapState,
    trapPump,
    armTrap,
    disarmTrap,
    swapLobbyNow,
    releaseGlobalTrap,
    trapCard,
    realCards,
    firstReal,
    realOne,
    realCardAt,
    resetFarm,
    resetSynth,
    loadCfg,
    farmNpc,
    lobbyNpc,
    farmTargets,
    farmArmed,
    expeditionCandidates,
    tickStory,
    routeGoal,
    storyTarget,
    storyNav,
    warpList,
    markStuck,
    clearAhead,
    aimClear,
    nextCorner,
    legTurn,
    tickEnter,
    resetEnter,
    enterState: () => lastEnter,
    lobbyNet: () => lobbyNet,
    idleWatch,
    idleNote,
    idleArm,
    idleLeftMs,
    idleTag,
    idleDiagText,
    idleState: () => idleGuard,
    IDLE_KICK_MS,
    IDLE_WARN_MS,
    IDLE_EVENTS,
    IDLE_ACK_MAX,
    tickBoss,
    nearestBoss,
    liveBossCount,
    bossWatchLine,
    watchText,
    watchSnap,
    resetWatchBase,
    watchBase: () => watchBase,
    showTab,
    tabHosts: () => tabHosts,
    tabBtns: () => tabBtns,
    TABS: () => TABS.map(([k, l]) => `${k}=${l}`),
    applyHideLobby,
    refreshNpcs,
    skillPool,
    renderSkills,
    prefList,
    prefListOf,
    prefBonus,
    skillBox: () => skillBox,
    skillBuilds: () => skillBuilds,
    press,
    shown,
    setMove,
    resetAutoState,
    speedInfo: () => ({ ratio: speedMeter.ratio, budgetHits: speedBudgetHits, budgetMs: SPEED_BUDGET_MS }),
    hooks: () => ({ lastVac, dropMark, lastStage, lastStory, lastBoss, lastEnter, lastMoveMode, manualUntil, storyPath, storyManualUntil, storyDrop, storyWhy, storyDriveTo, picker: openPicker, farm: farmState, speedAcc, spawnCursor, bossCursor, npcSig }),
    scoreLevelCardRef: scoreLevelCard,
    hookWeaponProto,
    hookRunProto,
    hookLobby,
    hookLobbyProto,
    lobbyHookInfo,
    tickMods,
    handlePicker,
    applyRunFlags,
    applyHidePicker,
    killAll,
    spawnEliteAt,
    spawnBossBy,
    currentMobPool,
    spawnBlockReason,
    mateList,
    partySize,
    partyWatchLine,
    downedMateTarget,
    toolsSay,
    toolsNote: () => (toolsNoteEl ? toolsNoteEl.textContent : ""),
    pickerKind,
    tickPickWatchdog,
    pickStallKind,
    wdState,
    chromeApply,
    loadCfg,
    calmed,
    farmArmed,
    enterArmed,
    setCalm,
    storyCalm: () => storyCalm,
    pickLatency: () => pickLat,
    gfxWatch,
    lobbyWatch,
    parseGfxCal,
    gfx: () => gfxInfo,
    synthetic: () => ({ click: synth.click, onclick: synth.onclick, byLabel: Object.assign({}, synth.byLabel) }),
    synthBudget: () => ({ batch: pickClicks, batchMax: PICK_CLICK_MAX, run: synth.click, runMax: SYNTH_RUN_CLICK_MAX }),
    dupDiag: dupDiagText, farmDiag: farmDiagText, lobbyDiag: lobbyDiagText, raceDiag: raceDiagText, raceTag: raceTag, lobbyTag: lobbyTag, siteAutoPause: siteAutoPause, seasonalOpen: seasonalOpen, seasonKeys: () => SEASON.map((s) => s.k), seasonSwitches: () => SEASON.map((s) => `${s.k}=${s.sw}`), camZoomFar: (f) => camZoomFar(f !== false), camBusy: () => camBusy(), CAM_FAR_STEP: () => CAM_FAR,
    farmBackoff: () => FARM_BACKOFF_MS.slice(),
    farmTag: () => FARM_TAG,
    calmKeys: () => CALM_KEYS.slice(),
    tickGear, gearState: () => Object.assign({}, gearJob), sellLimit, bestUpgrade,
    stageBookScan, stageBook: () => stageBook.slice(), expModeText, fillExpSel, pickerWatch, pickerState: () => ({ seenAt: pickerSeenAt, reveal: pickerReveal }), handleResume, handleStoryEnd, loadWatch, loadingBusy, resumeState: () => ({ tries: resumeTries, last: resumeLastAt, loadingSeenAt, hudSince }), gateTarget, chestPickIndex, chestPrefRank, idsShow, idsParse, nameBook: () => nameBook, openSeason, seasonNpc, renderChests,
    setUiScale,
    panelScale,
    panelReattach: () => panelReattach,
    licState: () => ({ ok: licOk(), checking: lic.checking, reason: lic.reason, mode: lic.mode, bind: lic.bind, expMs: lic.expMs, keyId: lic.keyId }), licVerify, licCheck, licClear,
    panelClones: () => panelClones,
    panelInfo: () => ({ scale: panelScale(), x: panelPos.x, y: panelPos.y, tf: panelEl ? panelEl.style.transform : "", org: panelEl ? panelEl.style.transformOrigin : "", left: panelEl ? panelEl.style.left : "", top: panelEl ? panelEl.style.top : "" }),
    placePanel,
    saveCfg,
    refreshPanelState
  };

  // v1.4.22〔T29〕鏡像站方那四類 window 事件；站方自己在 bundle 載入期就掛好（main:17461），這裡同階段掛才不漏掉開頭那段。
  try { idleArm(); } catch (_) {}
  (function boot() {
    if (typeof document === "undefined") return;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
      init();
    }
  })();

  const timer = setInterval(() => {
    try { tickMods(); } catch (_) {}
    try {
      if (!panelEl && document.body) init();
      // v1.4.45：Rift 的載入頁會把整頁換掉，面板物件還在、卻已經不在頁面上 ⇒ 原樣掛回（保留位置與狀態）。
      else if (panelEl && document.body) {
        if (styleEl && !styleEl.isConnected) (document.head || document.documentElement).append(styleEl);
        // v1.4.48：Rift 載入頁用 document.open() 重寫文件，瀏覽器會清掉當時文件內所有節點與 window 的監聽器 ⇒ 原樣掛回只剩空殼，必須整個重建。
        if (!panelEl.isConnected) {
          try { panelEl.remove(); } catch (_) {}
          try { if (styleEl) styleEl.remove(); } catch (_) {}
          panelEl = null; styleEl = null; skillSig = ""; chestSig = ""; npcSig = "";
          idleArmedFlag = false;
          try { idleArm(); } catch (_) {}
          for (const n of document.querySelectorAll("#svm-panel")) { try { n.remove(); } catch (_) {} }
          buildPanel();
          panelReattach += 1;
        }
        // v1.4.47：Rift 載入頁把整頁 HTML 複製重建，我們的面板會留下一個沒有任何監聽的複製品疊在頁面上 ⇒ 只留自己那一個。
        for (const n of document.querySelectorAll("#svm-panel")) if (n !== panelEl) { try { n.remove(); panelClones += 1; } catch (_) {} }
      }
    } catch (_) {}
    const mm = MOD.mods;
    if (mm.autoPick || mm.autoKill || mm.lockHp || mm.god || mm.autoKite || mm.autoBoss || mm.autoReviveMate || mm.autoVacuum || mm.autoStage || mm.farmFestival || mm.farmSanta || mm.farmExpedition || mm.autoStory || mm.autoDialog || mm.autoEnter || mm.hideLobby || mm.camFar || mm.autoEquip || mm.autoSellQ !== "off" || storyCalm) {
      // 狀態列約每 4 個 poll（~250ms）刷新一次即可
      if ((tickMods._n = (tickMods._n || 0) + 1) % 4 === 0) {
        try { refreshPanelState(); } catch (_) {}
      }
    }
  }, 60);
  if (typeof timer === "object" && timer && typeof timer.unref === "function") timer.unref();
})();
