(function(){var s=document.createElement('style');s.textContent=".cp-admin{display:flex;gap:10px;align-items:flex-start;margin:0 0 14px;padding:10px 14px;border-radius:14px;background:#FFF0F2;color:var(--ink);font-size:14px}\n.cp-admin.off{background:var(--soft);color:var(--sub)}\n.cp-admin svg{width:24px;height:24px;flex:none;stroke-width:3.4;color:#E8414F}\n.cp-admin p b{margin-right:6px}\n.cp-admin small{display:block;color:var(--sub);font-size:12px}\n.lbl{display:block;font-weight:800;font-size:15px;margin:14px 0 6px}\n.login .lbl{margin-top:0}\n.login .btn{margin-top:14px}\n.login .hint{margin:14px 0 0}\n.back{margin-top:16px;text-align:center}\n.toolbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:18px 0 6px}\n.sheet-url{margin:0 0 10px;font-size:12.5px;line-height:1.6;color:var(--sub);word-break:break-all}\n.sheet-url a{color:var(--head);font-weight:700}\n.switch{display:flex;align-items:center;gap:10px;font-weight:800}\n.switch .on{color:var(--head)}\n.switch .off{color:var(--pinkd)}\n.toggle{position:relative;width:62px;height:36px;flex:none;border-radius:99px;border:0;background:#C9CFDD;padding:0}\n.toggle::after{content:\"\";position:absolute;top:4px;left:4px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:translate .2s}\n.toggle[aria-pressed=true]{background:var(--btn)}\n.toggle[aria-pressed=true]::after{translate:26px 0}\n.btn.shop{gap:9px;width:100%;min-height:54px;padding:8px 14px;white-space:nowrap}\n.shop svg{flex:none;width:27px;height:27px}\n.shop span+svg{width:18px;height:18px;stroke-width:5}\n.tabs{display:flex;gap:2px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;margin:10px 0 18px;box-shadow:inset 0 -2px 0 var(--line)}\n.tabs button{flex:none;min-height:48px;padding:8px 12px;border:0;border-bottom:4px solid transparent;background:none;color:var(--sub);font-weight:800;font-size:15px}\n.tabs button[aria-selected=true]{color:var(--head);border-bottom-color:var(--btn)}\n@media(max-width:389px){.tabs button{padding:8px 6px}}\n.tabs svg{display:none}\n.badge{display:inline-grid;place-items:center;min-width:22px;height:22px;margin-left:4px;padding:0 6px;border-radius:99px;background:var(--pinkd);color:#fff;font-size:12px;vertical-align:2px}\n.panel-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px}\n.panel-head h2{margin:0}\n.head-btns{display:flex;gap:8px}\n.alist{display:grid;gap:10px}\n.arow{display:grid;grid-template-columns:clamp(76px,22vw,96px) minmax(0,1fr) auto;grid-template-areas:\"pic body edit\" \"stock stock stock\";gap:10px 12px;align-items:center;background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:12px 14px}\n.arow.is-off{background:var(--soft)}\n.arow>.pic{grid-area:pic;width:100%;height:auto;aspect-ratio:1;box-shadow:0 3px 8px rgba(35,49,140,.15)}\n.arow-body{grid-area:body}\n.arow>.btn{grid-area:edit}\n.arow h3{font-size:20px;font-weight:800;line-height:1.3}\n.arow .desc{font-size:14px}\n.aprice{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 12px;margin:2px 0 8px;font-size:14px;font-weight:800;line-height:1.35;color:var(--pinkd)}\n.aprice b{font-size:21px}\n.aprice .st{color:#2F6FB6}\n.aprice.none{color:var(--sub)}\n.pill{min-height:34px;padding:2px 14px;border-radius:99px;border:2px solid var(--btn);background:var(--btn);color:#fff;font-weight:800;font-size:13px}\n.pill.off{background:transparent;border-color:var(--line);color:var(--sub)}\n.pill.todo{background:var(--pinkd);border-color:var(--pinkd)}\n.stockctl{grid-area:stock;display:flex;align-items:center;gap:8px;padding-top:10px;border-top:2px dashed var(--line)}\n.stockctl .lbl{margin:0 4px 0 0}\n.snum{width:86px;min-height:46px;text-align:center;font-size:20px;font-weight:800;border-radius:12px;border:2px solid var(--line);background:var(--card)}\n.snum:focus{outline:none;border-color:var(--btn)}\n.saved{color:var(--sub);font-size:13px;margin-left:auto}\n.olist{list-style:none;margin:0;padding:0;display:grid;gap:10px}\n.orow{background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:12px 14px}\n.orow.is-done{background:var(--soft)}\n.o-top{display:flex;align-items:center;gap:10px}\n.o-no{font-size:20px;font-weight:800;color:var(--pinkd)}\n.is-done .o-no{color:var(--sub)}\n.o-time{color:var(--sub);font-size:14px;white-space:nowrap}\n.o-top .pill{margin-left:auto}\n.o-name{font-size:17px;font-weight:800;margin-top:4px}\n.o-meta{color:var(--sub);font-size:14px}\n.o-day{display:inline-flex;align-items:center;gap:5px;margin:2px 0 3px;padding:2px 10px 2px 8px;border-radius:99px;background:#E3F2FC;color:var(--head);font-size:14.5px;font-weight:800;line-height:1.6;white-space:nowrap}\n.o-day svg{width:16px;height:16px;flex:none}\n.is-done .o-day{background:#fff;color:var(--sub)}\n.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.opt{display:flex;align-items:center;gap:10px;padding:8px 10px;border:2px solid var(--line);border-radius:14px;font-size:14px;font-weight:700;cursor:pointer}\n.opt:has(input:checked){border-color:var(--btn);background:var(--sel)}\n.opt input,.sw input{position:absolute;opacity:0;width:1px;height:1px}\n.opt:focus-within,.sw:focus-within span{outline:3px solid var(--btn);outline-offset:2px}\n.sws{display:flex;flex-wrap:wrap;gap:10px}\n.sw{position:relative;cursor:pointer}\n.sw span{display:block;width:40px;height:40px;border-radius:50%;background:var(--c);border:3px solid var(--card);box-shadow:0 0 0 2px var(--line)}\n.sw input:checked+span{box-shadow:0 0 0 3px var(--btn)}\n.check{display:flex;align-items:center;gap:10px;margin-top:16px;font-weight:800}\n.check input{width:24px;height:24px;accent-color:var(--btn)}\n.lineprev{margin:0 0 18px;text-align:left}\n.lineprev-head{margin-bottom:6px;font-size:13px;font-weight:800;color:var(--sub)}\n.lineprev-chat{padding:12px;border-radius:16px;background:#8CABD9}\n.lineprev-who{margin:0 0 4px 4px;font-size:12px;font-weight:700;color:#fff}\n.lineprev-bubble{display:inline-block;max-width:94%;padding:10px 14px;border-radius:4px 18px 18px 18px;background:#fff;color:#111;font-size:14px;line-height:1.65;white-space:pre-wrap;word-break:break-word}\n.urlbox{min-height:0!important;font:13px/1.5 ui-monospace,Menlo,Consolas,monospace!important;word-break:break-all;resize:none}\n.ok{color:var(--ok)}\n.ng{color:var(--pinkd)}\n.pills{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}\n.pills button{min-height:42px;padding:6px 16px;border-radius:99px;border:2px solid var(--line);background:#fff;color:var(--sub);font-weight:800;font-size:14.5px}\n.pills button[aria-pressed=true]{border-color:var(--btn);background:var(--btn);color:#fff}\n.tx{border-radius:5px;outline:2px dashed #F07BAE;outline-offset:2px;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.tx:hover,.tx:focus-visible{outline-style:solid;outline-color:var(--btn)}\n.tx.mod{background:linear-gradient(transparent 62%,#FFE45C 62%)}\n.tx.none{font-size:12px;font-weight:700;opacity:.6}\n.btn.primary .tx,.btn.line .tx,.sl-btn .tx,.bx-tag .tx,.soldout .tx,.cp-tag .tx,.lb-tag .tx{outline-color:rgba(255,255,255,.85)}\n.btn.primary .tx.mod,.btn.line .tx.mod,.sl-btn .tx.mod,.soldout .tx.mod,.cp-tag .tx.mod,.lb-tag .tx.mod{background:linear-gradient(transparent 88%,#FFE45C 88%)}\ninput.field[data-tx]{outline:2px dashed #F07BAE;outline-offset:2px;cursor:pointer}\n@media(prefers-reduced-motion:no-preference){.tx-now{animation:txnow 1.1s ease}@keyframes txnow{0%,70%{background-color:#FFE45C}}}\n.pv{position:relative;max-width:430px;margin:0 auto 22px;padding:14px 16px 0;border:4px solid var(--line);border-radius:30px;background:#fff;overflow:hidden}\n.pv::before{content:\"見本\";position:absolute;right:14px;top:10px;z-index:4;padding:1px 11px;border-radius:99px;background:var(--navy);color:#fff;font-size:12px;font-weight:800}\n.pv .step{margin:26px 0}\n.pv>.step:first-child{margin-top:8px}\n.pv .bar{position:relative;margin-top:66px}\n.pv .lb{position:relative;top:0;right:0;margin:4px auto 0;font-size:19px}\n.pv *:not(.tx-now){animation:none!important}\n.pv h2 .tx{width:fit-content;max-width:100%}\n.thanks .tx{display:block}\n.pv .sl-stamps .stp:first-child{opacity:1}\n.pv .sl-view{overflow:visible;box-shadow:none}\n.pv .sl-track{display:grid;gap:12px;overflow:visible}\n.pv .slide{border-radius:22px;cursor:default}\n.pv .sl-ctrl{display:none}\n.pv .gal-track,.pv .bar-tip{cursor:default}\n.pv .panel{margin:20px 0}\n.pv .done{padding-top:18px}\n.pv-card{padding:16px 0 18px}\n.pv-sign{margin:-14px -16px 0;padding:26px 18px 24px;color:var(--navy);background:radial-gradient(rgba(255,255,255,.75) 2.6px,transparent 3.2px) 0 0/26px 26px,var(--pop)}\n@media(max-width:480px){.pv{margin:0 -12px 22px;padding:14px 8px 0}.pv-sign{margin:-14px -8px 0;padding:26px 14px 24px}}\n.pv-xm{width:max-content;max-width:100%;margin-bottom:10px;padding:2px 16px;border:3px solid #fff;border-radius:99px;background:#E8414F;color:#fff;font-size:14px;font-weight:800}\n.pv-xm .tx{outline-color:rgba(255,255,255,.85)}\n.pv-name{margin-bottom:14px;font-size:38px;font-weight:800;line-height:1.2;text-shadow:2px 0 #fff,-2px 0 #fff,0 2px #fff,0 -2px #fff}\n.txrows{display:grid;gap:8px;margin:0 0 22px}\n.txrow{position:relative;display:block;width:100%;padding:9px 38px 10px 14px;border:2px solid var(--line);border-radius:16px;background:#fff;text-align:left}\n.txrow small{display:block;font-size:12.5px;font-weight:700;color:var(--sub)}\n.txrow b{display:block;font-size:15.5px;font-weight:800;line-height:1.5}\n.txrow.mod b{width:fit-content;background:linear-gradient(transparent 62%,#FFE45C 62%)}\n.txrow::after{content:\"\";position:absolute;right:16px;top:50%;width:9px;height:9px;border:solid var(--btn);border-width:3px 3px 0 0;translate:0 -50%;rotate:45deg}\n.tx-was{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;padding:10px 14px;border-radius:14px;background:var(--soft);font-size:14px}\n.tx-was p{flex:1 1 190px}\n.tx-was small{display:block;font-size:12px;font-weight:700;color:var(--sub)}\n#tx-in{min-height:0;font-size:18px}\n.lp{padding:14px}\n.lp .lineprev-bubble{max-width:100%;padding:14px 16px;font-size:15.5px;line-height:1.9;white-space:normal}\n.lp-top{margin-bottom:1.1em}\n.lp-end{margin-top:1.1em}\n.lp-off{opacity:.55;text-decoration:line-through}\n.lp-more{margin:4px 0 0;text-align:center}\n.fold{margin:22px 0;border:2px solid var(--line);border-radius:var(--r);background:var(--card)}\n.fold>summary{padding:13px 16px;font-weight:800;color:var(--head);cursor:pointer}\n.fold>div{padding:2px 16px 18px}\n.sets{margin-top:14px}\n.set{margin:0 0 16px}\n.set .hint{margin-bottom:0}\n.set .btn.wide{margin-top:18px}\n.set .cp-admin{margin:0}\n#s-days{margin-top:12px}\n.dayrow{display:flex;align-items:center;gap:8px;margin-bottom:8px}\n.dayrow .field{flex:1}\n.dayrow small{color:var(--sub);white-space:nowrap}\n.shoprow b{flex:1;min-width:0;word-break:break-word}\n.shophow{padding:12px 14px;border-radius:14px;background:var(--soft)}\n.dayrow.is-old .field{color:var(--sub);background:var(--soft)}\n.field.low{min-height:0}\nselect.field{appearance:auto}\ninput[type=date].field{min-width:0;-webkit-appearance:none;appearance:none}\n.o-do{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:6px}\n.o-do .btn.small{min-height:38px;padding:3px 15px;font-size:13px}\n.o-do .btn.danger{border-color:#E7C3CF}\n.o-cut{margin-left:auto;font-size:13px;font-weight:800;color:var(--sub)}\n.is-cut .o-text,.is-cut .o-name{color:var(--sub);text-decoration:line-through}\n@media(min-width:900px){\n.pc .pv .step{max-width:none;margin:26px 0}\n.pc .pv .step>h2{font-size:21px}\n.pc .pv .cards{grid-template-columns:minmax(0,1fr);gap:22px}\n.pc .pv .slide{min-height:226px;padding:18px 14px 18px 18px;gap:8px;grid-template-columns:minmax(0,1fr) auto}\n.pc .pv .slide::before{width:220px;height:220px;right:-46px;top:-36px}\n.pc .pv .sl-deco{display:none}\n.pc .pv .sl-pic{width:150px}\n.pc .pv .sl-name{font-size:25px}\n.pc .pv .sl-desc{font-size:13px}\n.pc .pv .sl-price{font-size:25px}\n.pc .pv .sl-btn{min-height:44px;padding:6px 18px;font-size:15px}\n.pc .pv .lo-box{grid-template-columns:minmax(0,1fr);gap:20px;padding:22px 20px}\n.pc .pv .bar{margin:66px -16px 0;padding-left:16px;padding-right:16px}\n}\n.shell{--side:236px;--toma:122px;scrollbar-gutter:stable}\n.shell body{background:#FFF8FB}\n.shell .app{display:grid;grid-template:auto 1fr auto/var(--side) minmax(0,1fr);max-width:none;min-height:100vh;min-height:100dvh;margin:0;border-radius:0;box-shadow:none;background:#FFF8FB}\n.shell .demo-bar{grid-column:1/-1}\n.shell main.wrap{display:contents}\n.shell .desk{grid-area:2/2;justify-self:center;width:100%;max-width:1400px;padding:28px 34px 34px}\n.shell .foot{grid-area:3/2;padding-bottom:18px}\n.shell .side{grid-area:2/1/4/2;align-self:start;position:sticky;top:0;z-index:3;display:flex;flex-direction:column;height:100vh;height:100dvh;padding:22px 14px 12px;overflow:hidden auto;scrollbar-width:none;color:var(--navy);background:radial-gradient(rgba(255,255,255,.75) 2.6px,transparent 3.2px) 0 0/26px 26px,radial-gradient(rgba(255,255,255,.45) 1.8px,transparent 2.4px) 13px 13px/26px 26px,linear-gradient(178deg,#A5E1F8 0%,#FFB0D5 56%,#D3B5F7 100%)}\n.xmas.shell .side{padding-top:46px}\n.shell .hero,.shell .hero-in,.shell .toolbar{display:contents}\n.shell .hero::after,.shell .heart,.shell .sprinkles{content:none;display:none}\n.shell .side>*,.shell .hero-in>*{flex:none}\n.shell .hero-text,.shell .switch,.shell .tabs,.shell .shop{position:relative;z-index:1}\n.shell .hero-text{order:1;padding:0 6px 14px}\n.shell .xm-badge{margin:0 0 7px -4px;padding:1px 25px 2px;border-width:2px;font-size:12.5px}\n.shell .xm-badge::before,.shell .xm-badge::after{width:14px;height:14px}\n.shell .kicker{font-size:15px}\n.shell .hero h1{font-size:35px}\n.shell .switch{order:2;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 10px;padding:9px 14px 10px;border-radius:18px;background:rgba(255,255,255,.88);font-size:14px;line-height:1.45}\n.shell .switch b{grid-area:2/1;font-size:16px}\n.shell .toggle{grid-area:1/2/3/3;align-self:center}\n.shell .tabs{order:3;flex-direction:column;gap:7px;margin:14px 0;overflow:visible;box-shadow:none}\n.shell .tabs button{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;padding:6px 14px;border:0;border-radius:18px;background:rgba(255,255,255,.5);color:var(--navy);font-size:16px;text-align:left}\n.shell .tabs button[aria-selected=true]{background:#fff;color:var(--btn);box-shadow:0 4px 0 rgba(212,42,116,.32)}\n.shell .tabs svg{display:block;flex:none;width:25px;height:25px}\n.shell .badge{margin-left:auto}\n.shell .shop{order:4;justify-content:flex-start;gap:12px;min-height:52px;margin-bottom:16px;padding:6px 12px;font-size:15px}\n.shell .shop svg{width:25px;height:25px}\n.shell .shop span+svg{width:16px;height:16px;margin-left:auto}\n.shell .talk{order:5;align-self:stretch;width:auto;margin:auto 0 14px;padding:8px 12px 10px;border-radius:18px}\n.shell .talk::before{top:auto;bottom:-10px;right:auto;left:calc(50% - 11px);border:11px solid transparent;border-bottom:0;border-top-color:#fff}\n.shell .talk-text{min-height:3.1em;font-size:14px}\n.shell .talk-text,.gate .talk-text{word-break:auto-phrase}\n.shell .toma-btn{order:6;align-self:center}\n@media(prefers-reduced-motion:no-preference){.xmas.shell .xm-snow i{animation-name:xmfall2;animation-duration:calc(var(--d)*1.8)}@keyframes xmfall2{to{translate:var(--dx) 105vh;rotate:220deg}}}\n@media(hover:hover){.shell .tabs button:hover{background:rgba(255,255,255,.82)}.shell .tabs button[aria-selected=true]:hover{background:#fff}.otable tbody tr:hover td{background:var(--sel)}}\n@media(max-height:868px){.shell{--toma:92px}.shell .shop{min-height:48px;margin-bottom:12px}.shell .hero-text{padding-bottom:10px}.shell .tabs{gap:5px;margin:10px 0}.shell .tabs button{min-height:43px}.shell .talk{margin-bottom:12px}}\n@media(max-height:775px){.shell .talk{display:none}.shell .toma-btn{margin-top:auto}}\n@media(max-height:675px){.shell{--toma:74px}.shell .shop{min-height:44px}.shell .tabs{gap:4px;margin:8px 0}.shell .tabs button{min-height:40px}}\n@media(max-height:615px){.shell .toma-btn{display:none}}\n.shell .panel-head h2{font-size:27px}\n.shell .desk>.hint{margin-bottom:16px;font-size:15px}\n.shell .fold,.shell .shoprow,.shell .shophow{max-width:900px}\n.shell .fold[data-fold=off]{max-width:none}\n.otable{border:2px solid var(--line);border-radius:var(--r);background:#fff;overflow:clip}\n.otable table{width:100%;border-collapse:collapse;font-size:15px;line-height:1.5}\n.otable th{position:sticky;top:0;z-index:1;padding:9px 14px;background:#FFE3EF;color:var(--head);font-size:13.5px;font-weight:800;text-align:left;white-space:nowrap}\n.otable td{padding:11px 14px;border-top:2px solid var(--line);text-align:left;vertical-align:middle;overflow-wrap:anywhere;word-break:auto-phrase}\n.otable tbody tr:first-child td{border-top:0}\n.otable .is-done td{background:var(--soft)}\n.otable small{display:block;font-size:13px;color:var(--sub)}\n.otable .o-name{display:block;margin:0}\n.otable .o-text{min-width:calc(9.4em + 28px);font-weight:700}\n.otable .o-name{min-width:7em}\n.otable .is-done .o-text,.otable .is-done b{color:var(--sub)}\n.otable td:first-child,.otable td:last-child{width:1%;white-space:nowrap}\n.otable .o-do{flex-wrap:nowrap;align-items:center;justify-content:flex-start;margin:0}\n.otable .pill{min-width:78px;min-height:38px;font-size:14px}\n.otable .ok,.otable .ng{font-size:14px;font-weight:800}\n.otable .ot-line{min-width:88px}\n.otable .ot-get{min-width:108px}\n.otable .ot-get>b{display:block}\n.otable .o-day{margin:0 0 4px -4px;padding:1px 8px}\n.ot-no{color:var(--sub)}\n.otable .ot-in,.otable .ot-in2{display:none}\n.otable small.ng{color:var(--btn);font-size:13px}\n.otable .ot-pay small:not(.ot-in){white-space:nowrap}\n.shell .fold[data-fold=off]>div{padding:0}\n.shell .fold .otable{border-width:2px 0 0;border-radius:0 0 18px 18px}\n.shell .arow>.btn{justify-self:end}\n.lp-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px;align-items:start;max-width:900px}\n.lp-two .lbl{margin-top:0}\n.shell .desk>.pills{position:sticky;top:0;z-index:5;margin:0 -8px 8px;padding:10px 8px;background:#FFF8FB}\n.shell .txwrap{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:28px;align-items:start}\n.shell .txwrap .pv{width:100%;margin:0 0 22px}\n.shell .txside>.lbl:first-child,.shell #pv-rows:first-child>.lbl{margin-top:0}\n.shell .txrows{grid-template-columns:repeat(auto-fill,minmax(290px,1fr));word-break:auto-phrase}\n.shell .sets{columns:350px 2;column-gap:22px}\n.shell .set{break-inside:avoid;margin-bottom:20px}\n.shell .modal{align-items:center}\n.shell .sheet{width:min(560px,100%);padding:24px 28px 26px}\n.shell .sheet:has(#pform){width:min(700px,100%)}\n.shell #pform{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:0 12px}\n.shell #pform>*{grid-column:1/-1;order:3}\n.shell #pform>:nth-child(-n+3){order:1}\n.shell #pform>.hint{order:2}\n.shell #pform>.two{grid-column:1}\n.shell #pform>.hint+.two{grid-column:2;grid-template-columns:minmax(0,1fr);order:1}\n.shell #pform .opts{grid-template-columns:repeat(3,minmax(0,1fr));word-break:auto-phrase}\n.shell .sheet form>.row{position:sticky;bottom:-26px;z-index:1;margin:4px 0 -16px;padding:10px 0 16px;background:#fff}\n.shell,.shell .sheet{scrollbar-color:#F3A9C9 transparent}\n.shell:has(body.noscroll){background:#A09EAD}\n.shell .toast{left:calc(50% + var(--side)/2)}\n.shell .arow{grid-template-columns:76px minmax(0,1fr) 128px 84px auto 78px;grid-template-areas:\"pic name price pill stock edit\" \"pic desc price pill stock edit\";gap:0 24px;padding:14px 20px 14px 16px}\n.shell .arow-body{display:contents}\n.shell .arow h3{grid-area:name;align-self:end}\n.shell .arow .desc{grid-area:desc;align-self:start}\n.shell .arow h3:has(+.aprice){grid-row:1/3;align-self:center}\n.shell .arow .aprice{grid-area:price;flex-direction:column;margin:0}\n.shell .arow .pill{grid-area:pill;justify-self:start}\n.shell .stockctl{position:relative;padding:0;border:0}\n.shell .saved{position:absolute;left:0;right:0;top:100%;margin:0;text-align:center}\n@media(max-width:1319px){.otable .ot-line{display:none}.otable .ot-in{display:block}.otable .ot-pay{min-width:132px}}\n@media(max-width:1239px){.otable th,.otable td{padding-left:12px;padding-right:12px}.otable .o-text{min-width:calc(9.2em + 24px)}.otable .ot-get{min-width:104px}.otable .ot-pay{min-width:128px}.shell .fold .o-do{flex-direction:column;align-items:stretch;gap:6px}}\n@media(max-width:1179px){\n.shell{--side:206px}\n.shell .side{padding-left:10px;padding-right:10px}\n.shell .shop{gap:7px;padding:6px 10px;font-size:14px}\n.shell .shop svg{width:22px;height:22px}\n.shell .shop span+svg{width:15px;height:15px}\n.shell .kicker{font-size:14px}\n.shell .hero h1{font-size:31px}\n.shell .desk{padding:24px 20px 30px}\n.otable th,.otable td{padding-left:10px;padding-right:10px}\n.otable .o-text{min-width:calc(9.2em + 20px)}\n.otable .ot-get{min-width:100px}\n.otable .ot-pay{min-width:124px}\n.otable .o-do{flex-direction:column;align-items:stretch;gap:6px}\n.shell .arow{grid-template-columns:96px minmax(0,1fr) auto auto;grid-template-areas:\"pic name price edit\" \"pic desc price edit\" \"pic pill stock stock\";gap:0 26px;padding:14px 18px}\n.shell .arow .pill,.shell .stockctl{margin-top:10px}\n.shell .stockctl{justify-self:end}\n.shell .txwrap{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px}\n}\n@media(max-width:1059px){.otable .ot-pay{display:none}.otable .ot-in2{display:block;margin-top:3px}.otable .ot-get{min-width:112px}.otable .o-name{min-width:6em}}\n.gate .app{display:grid;grid-template:auto 1fr auto/minmax(0,1.08fr) minmax(0,1fr);width:calc(100% - 48px);margin:max(24px,9vh) auto 24px;overflow:clip}\n.gate{--toma:188px}\n.gate .demo-bar{grid-column:1/-1}\n.gate .hero{grid-area:2/1/4/2;padding:46px 0 26px}\n.gate .hero::after{content:none}\n.gate .hero-in{grid-template-columns:minmax(0,1fr);grid-template-areas:\"t\" \"b\" \"toma\";align-content:space-between;height:100%;padding:0 36px}\n.gate .hero-text{padding-bottom:18px}\n.gate .hero h1{font-size:54px}\n.gate .heart{display:none}\n.gate .talk{align-self:stretch;justify-self:stretch;width:auto;margin:0 0 18px}\n.gate .talk::before{top:auto;bottom:-10px;right:auto;left:calc(50% - 11px);border:11px solid transparent;border-bottom:0;border-top-color:#fff}\n.gate .toma-btn{justify-self:center}\n.gate .hero+main.wrap{grid-area:2/2;align-self:center;padding:30px 40px}\n.gate .login.panel{margin:0;padding:0;border:0}\n.gate .login.panel h2{margin-bottom:18px;font-size:25px}\n.gate .foot{grid-area:3/2;padding-bottom:22px}\n.gate.pc .sprinkles i:nth-child(1){left:6%;top:60%}\n.gate.pc .sprinkles i:nth-child(2){left:83%;top:12%}\n.gate.pc .sprinkles i:nth-child(3){left:12%;top:74%}\n.gate.pc .sprinkles i:nth-child(4){left:74%;top:24%}\n.gate.pc .sprinkles i:nth-child(5){left:86%;top:61%}\n.gate.pc .sprinkles i:nth-child(6){left:77%;top:70%}\n.gate.pc .sprinkles i:nth-child(7){left:86%;top:23%}\n.gate.pc .sprinkles i:nth-child(8){left:22%;top:63%}\n.gate.pc .sprinkles i:nth-child(9){left:9%;top:89%}\n.gate.pc .sprinkles i:nth-child(10){left:84%;top:86%}\n@media(max-height:760px){.gate{--toma:136px}.gate .app{margin-top:24px}.gate .hero{padding:42px 0 20px}.gate .hero h1{font-size:46px}.gate .hero-text{padding-bottom:12px}.gate .talk{margin-bottom:14px}}\n@media(min-width:500px) and (max-width:899px){.pc[data-mode=admin] .app{max-width:720px}}";document.head.appendChild(s);})();
window.ADMIN_JS = function (X) {
'use strict';
var S = X.S, BOOT = X.BOOT, TX = X.TX, NAMES = X.NAMES, IMAGES = X.IMAGES, PW_KEY = X.PW_KEY, $ = X.$, $$ = X.$$, esc = X.esc, num = X.num, yen = X.yen, msg = X.msg;
var findP = X.findP, byData = X.byData, replay = X.replay, store = X.store, toast = X.toast, api = X.api, pic = X.pic, icon = X.icon, tx = X.tx, nameOf = X.nameOf;
var openModal = X.openModal, closeModal = X.closeModal;
var LINE_WORDS = {
'line.top': 'ご注文ありがとうございます！\nとーまくんのアイス屋さんです\ud83c\udf68',
'line.no': '注文番号', 'line.name': 'お名前', 'line.kind': '区分', 'line.items': 'ご注文', 'line.sub': '小計', 'line.cp': 'クーポン', 'line.total': '合計',
'line.pickup': '受け取り', 'line.take': '受け取る場所', 'line.place': '場所', 'line.box': 'レンタルボックス', 'line.day': 'お届け日', 'line.pay': 'お支払い',
'line.shop': '\ud83d\udd14 注文が 入りました',
'line.end': 'お届けまで、楽しみに お待ちください。\n（このメッセージは 自動で 送っています）',
'kind.all': '一般', 'kind.all2': '定価', 'kind.staff': 'トーシン従業員', 'kind.staff2': '従業員価格',
'pickup.take': 'お持ち帰り', 'pickup.eat': 'すぐ食べる', 'box.yes': '必要', 'box.no': '不要', 'pay.cash': '現金', 'pay.less': 'キャッシュレス'
};
var LINE_NAMES = { '一般': 'kind.all', '従業員': 'kind.staff', 'お持ち帰り': 'pickup.take', 'すぐ食べる': 'pickup.eat', '必要': 'box.yes', '不要': 'box.no', '現金': 'pay.cash', 'キャッシュレス': 'pay.less' };
function lineWord_(tx, k) { return tx && typeof tx[k] === 'string' ? tx[k] : LINE_WORDS[k] || ''; }
function lineEndKey_(tx, take) { return take && tx && typeof tx['line.end2'] === 'string' ? 'line.end2' : 'line.end'; }
function dayText_(v) { var m = /^\d{4}-(\d\d)-(\d\d)$/.exec(v); return m ? +m[1] + '月' + +m[2] + '日（' + dayWeek_(v) + '）' : String(v || ''); }
function dayWeek_(v) { return '日月火水木金土'.charAt(new Date(v + 'T00:00:00Z').getUTCDay()); }
function lineRows_(o, tx) {
var yen = function (n) { return '¥' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
var name = function (v) { return LINE_NAMES[v] ? lineWord_(tx, LINE_NAMES[v]) : v; };
var rows = [], add = function (k, v, more) { rows.push({ k: k, head: lineWord_(tx, k), v: v, more: more || [] }); };
var priced = o.total !== null && o.total !== undefined;
var mixed = priced && o.lines.some(function (l) { return l.price === null || l.price === undefined; });
var take = o.pickup === 'お持ち帰り';
add('line.no', o.no);
add('line.name', o.name + ' さん');
if (o.kind) { var sub = lineWord_(tx, o.kind === '従業員' ? 'kind.staff2' : 'kind.all2'); add('line.kind', name(o.kind) + (sub ? '（' + sub + '）' : '')); }
add('line.items', '', o.lines.map(function (l) {
return '・' + l.name + ' ×' + l.qty + (priced && l.price !== null && l.price !== undefined ? '　' + yen(l.price * l.qty) : '');
}));
if (o.off) { add('line.sub', yen(o.sub)); add('line.cp', o.coupon + '　−' + yen(o.off)); }
add('line.total', o.count + 'こ' + (priced ? '　' + yen(o.total) + (mixed ? '（値段未定の分を のぞく）' : '') : ''));
add('line.pickup', name(o.pickup));
if (o.place) add(take ? 'line.take' : 'line.place', o.place);
if (take) add('line.box', name(o.box));
if (o.day) add('line.day', dayText_(o.day));
if (o.pay) add('line.pay', name(o.pay));
return rows;
}
function lineText_(o, tx) {
var out = [], top = lineWord_(tx, 'line.top'), end = lineWord_(tx, lineEndKey_(tx, o.pickup === 'お持ち帰り'));
if (top) out.push(top, '');
lineRows_(o, tx).forEach(function (r) {
if (r.head) out.push('【' + r.head + '】' + r.v);
out = out.concat(r.more);
});
if (end) out.push('', end);
return out.join('\n');
}
function lineShopText_(o, tx, url) {
var top = lineWord_(tx, 'line.shop'), out = top ? [top, ''] : [];
lineRows_(o, tx).forEach(function (r) { out.push('【' + (r.head || LINE_WORDS[r.k]) + '】' + r.v); out = out.concat(r.more); });
if (url) out.push('', '管理ページ', url);
return out.join('\n');
}
var IMAGE_CHOICES = [['', 'なし（色のアイコン）'], ['バニラ', 'バニラ（写真3まい）'], ['イチゴ', 'イチゴ（写真3まい）'], ['抹茶', '抹茶（写真3まい）'], ['チョコ', 'チョコの写真'], ['ラムレーズン', 'ラムレーズンの写真']];
var COLORS = ['#98CFE6', '#CE7492', '#75893F', '#F2D28B', '#8B5A3C', '#F4B2BA', '#4979BC', '#B9A3D9'];
var LINES = ['おしごと おつかれさま～！', '注文が 入ったら「注文」を 見てね～', 'お届けしたら「未対応」を おして「済」に してね～', '在庫や 値段は「商品」で かえられるよ～', 'LINEに とどく 文は「LINE」で かえられるよ～', '注文ページの 文や ぼくの セリフは「画面の文」で かえられるよ～', '場所や クーポンは「設定」で かえられるよ～'];
var TABS = [['orders', '注文'], ['stock', '商品'], ['line', 'LINE'], ['text', '画面の文'], ['set', '設定']];
var SCRS = [['form', '注文'], ['check', '確認'], ['done', '注文の あと'], ['close', 'お休み中'], ['pc', 'パソコン'], ['sign', '看板と セリフ']];
var folds = {};

function svg(d) { return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
var TAB_ICON = {
orders: '<rect x="9" y="9" width="30" height="34" rx="4"/><path d="M18 12V6h12v6zM17 22h14M17 30h14"/>',
stock: '<path d="M10 23h28l-3 16.4A3 3 0 0 1 32 42H16a3 3 0 0 1-3-2.6z"/><path d="M14 23a10 10 0 0 1 20 0"/><path d="M33 5l-7 18"/>',
line: '<path d="M24 8C13.5 8 5 14.7 5 23c0 4.7 2.8 8.9 7.1 11.6L11 42l8.3-4.4c1.5.3 3.1.4 4.7.4 10.5 0 19-6.7 19-15S34.5 8 24 8z"/><path d="M16 23h.01M24 23h.01M32 23h.01"/>',
text: '<path d="M31 7l10 10-23 23-12 2 2-12z"/><path d="M25 13l10 10"/>',
set: '<path d="M6 14h17M35 14h7M6 34h7M25 34h17"/><circle cx="29" cy="14" r="6"/><circle cx="19" cy="34" r="6"/>'
};
var CAL = '<rect x="6" y="9" width="36" height="34" rx="6"/><path d="M6 19h36M16 5v8M32 5v8"/>';
var SHOP = '<path d="M9 24v15a3 3 0 0 0 3 3h24a3 3 0 0 0 3-3V24"/><path d="M11 7h26l5 10.5a5.7 5.7 0 0 1-9 3.8 6 6 0 0 1-9 0 6 6 0 0 1-9 0 5.7 5.7 0 0 1-9-3.8z"/><path d="M19 42V31h10v11"/>',
OUT = '<path d="M28 7h13v13M41 7L23 25"/><path d="M35 28v10a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V16a3 3 0 0 1 3-3h10"/>', GO = '<path d="M18 9l15 15-15 15"/>';

function render() {
var main = $('#main'), side = S.admin && $('.side', main);
if (S.admin && !TABS.some(function (t) { return t[0] === S.tab; })) S.tab = 'orders';
if (side) {
$('.toolbar', side).outerHTML = barHtml(); $('.tabs', side).outerHTML = tabsHtml(); $('.desk', main).outerHTML = deskHtml();
} else {
X.heroOut();
main.innerHTML = S.admin ? '<div class="side">' + barHtml() + tabsHtml() + '</div>' + deskHtml() : loginHtml();
}
frame();
if (S.admin) { keep(); X.fontMore([S.admin.tx, S.admin.settings, S.admin.lines, S.admin.products, S.admin.orders]); }
if (S.admin && S.tab === 'text') pvDraw();
X.hero('とーまくんのアイス屋さん', '管理ページ');
}
function frame() {
var w = X.wide(), h = document.documentElement, hr = $('.hero'), side = $('#main .side');
h.classList.toggle('shell', w && !!S.admin); h.classList.toggle('gate', w && !S.admin);
if (w && side) { if (hr.parentNode !== side) side.insertBefore(hr, side.firstChild); } else X.heroOut();
if (w && !S.admin && document.activeElement === document.body) $('#pw').focus({ preventScroll: true });
}
function resize() {
if (S.admin && (S.tab === 'orders' || S.tab === 'line')) render(); else frame();
}
function loginHtml() {
return '<section class="panel login"><h2>管理ページに 入る</h2><form id="login-form" novalidate>' +
'<label class="lbl" for="pw">パスワード</label><input id="pw" class="field" type="password" autocomplete="current-password"' + (BOOT.numPw ? ' inputmode="numeric" pattern="[0-9]*"' : '') + '>' +
'<p class="err" id="login-err" hidden></p><button class="btn primary wide" type="submit">入る</button></form></section>' +
'<p class="back">' + shopBtn('', false) + '</p>';
}
function login(pw, quiet) {
var btn = $('#login-form button');
if (btn) { btn.disabled = true; btn.textContent = '確認中…'; }
api('adminLogin', pw).then(function (data) {
S.pw = pw; S.admin = data; store(PW_KEY, pw); render();
}).catch(function (e) {
var t = msg(e), bad = /パスワード|まちがい/.test(t);
if (bad) store(PW_KEY, null);
if (btn) { btn.disabled = false; btn.textContent = '入る'; }
var er = $('#login-err');
if (er && !(quiet && bad)) { er.hidden = false; er.textContent = t; }
});
}
function keep() {
var m = S.admin.menu, t = {};
Object.keys(S.admin.tx).forEach(function (k) { if (k.indexOf('line.') !== 0) t[k] = S.admin.tx[k]; });
m.tx = t; m.open = S.admin.open;
m.products.forEach(function (p) { var a = findP(S.admin.products, p.id); if (a) p.stock = a.stock; });
X.keep(m);
}
function fail(e) {
var t = msg(e); toast(t);
if (/パスワード/.test(t)) { S.admin = null; S.pw = ''; store(PW_KEY, null); closeModal(); render(); }
}
function isOff(o) { return String(o.status).indexOf('取り消し') === 0; }
function tabsHtml() {
var wait = S.admin.orders.filter(function (o) { return o.status !== '済' && !isOff(o); }).length;
return '<div class="tabs" role="tablist">' + TABS.map(function (t) {
return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + (S.tab === t[0]) + '">' + svg(TAB_ICON[t[0]]) + t[1] + (t[0] === 'orders' && wait ? '<span class="badge">' + wait + '</span>' : '') + '</button>';
}).join('') + '</div>';
}
function deskHtml() { return '<section class="desk" role="tabpanel">' + { orders: ordersHtml, stock: stockHtml, line: lineHtml, text: textHtml, set: setHtml }[S.tab]() + '</section>'; }
function barHtml() {
var a = S.admin;
return '<div class="toolbar"><div class="switch"><span id="open-label">注文の受付</span>' +
'<button type="button" class="toggle" data-act="open" aria-pressed="' + a.open + '" aria-labelledby="open-label"></button>' +
'<b class="' + (a.open ? 'on' : 'off') + '">' + (a.open ? '受付中' : '停止中') + '</b></div>' +
shopBtn(' primary', X.big()) + '</div>';
}
function pills(attr, list, now) {
return '<div class="pills">' + list.map(function (x) { return '<button type="button" ' + attr + '="' + x[0] + '" aria-pressed="' + (x[0] === now) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
}
function fold(k, title, html) { return '<details class="fold" data-fold="' + k + '"' + (folds[k] ? ' open' : '') + '><summary>' + title + '</summary><div>' + html + '</div></details>'; }
function shopBtn(cls, tab) {
var c = ' class="btn shop' + cls + '"', t = svg(SHOP) + '<span>注文ページを開く</span>' + svg(tab ? OUT : GO);
return BOOT.demo ? '<button type="button"' + c + ' data-act="demo-go" data-go="order">' + t + '</button>'
: '<a' + c + ' href="' + esc(BOOT.page || BOOT.url) + '" target="' + (tab ? '_blank' : '_top') + '" rel="noopener">' + t + '</a>';
}

function ordersHtml() {
var on = S.admin.orders.filter(function (o) { return !isOff(o); }), off = S.admin.orders.filter(isOff);
return '<div class="panel-head"><h2>注文</h2><span class="head-btns">' + (S.admin.orders.length ? '<button type="button" class="btn small" data-act="csv">CSVで 保存</button>' : '') +
'<button type="button" class="btn small" data-act="reload">最新にする</button></span></div>' +
'<p class="hint">お届けしたら「未対応」を おして「済」に してね。</p>' +
(on.length ? listHtml(on) : '<p class="empty">まだ 注文は ありません。</p>') +
(S.admin.more ? '<div class="row"><button type="button" class="btn" data-act="more">もっと 見る</button></div>' : '') +
(off.length ? fold('off', '取り消した 注文（' + off.length + '）', listHtml(off)) : '');
}
function listHtml(list) {
return X.wide() ? '<div class="otable"><table><thead><tr>' + ['番号', 'お名前', 'ご注文', '受け取り', 'お支払い', 'LINE', '対応'].map(function (t) { return '<th scope="col"' + (t === 'LINE' ? ' class="ot-line"' : t === 'お支払い' ? ' class="ot-pay"' : '') + '>' + t + '</th>'; }).join('') +
'</tr></thead><tbody>' + list.map(otrHtml).join('') + '</tbody></table></div>'
: '<ol class="olist">' + list.map(orowHtml).join('') + '</ol>';
}
function orderOf(o) {
var real = function (v) { return v && v !== '―' ? v : ''; }, take = o.pickup === 'お持ち帰り', done = o.status === '済', off = isOff(o), no = ' data-no="' + esc(o.no) + '"';
return {
cls: (done || off ? ' is-done' : '') + (off ? ' is-cut' : ''), off: off,
kind: real(o.kind) ? nameOf(o.kind) : '', pickup: nameOf(o.pickup),
day: o.day ? '<span class="o-day">' + svg(CAL) + esc(dayText_(o.day)) + '</span>' : '',
place: take || o.pickup === 'すぐ食べる' ? real(o.place) : '', box: take && o.box ? 'ボックス' + nameOf(o.box) : '',
pay: nameOf(o.pay), total: num(o.total) !== null ? yen(o.total) : '', cut: num(o.off) ? 'クーポン −' + yen(o.off) : '', line: real(o.line),
stock: off ? (o.status === '取り消し' ? '在庫は そのまま' : '在庫に もどした') : '',
pill: off ? '' : '<button type="button" class="pill ' + (done ? 'off' : 'todo') + '" data-act="ostatus"' + no + ' aria-pressed="' + done + '">' + (done ? '済' : '未対応') + '</button>',
btns: off ? '<button type="button" class="btn small" data-act="oback"' + no + '>もとに もどす</button><button type="button" class="btn small danger" data-act="odel"' + no + '>消す</button>'
: '<button type="button" class="btn small danger" data-act="ocut"' + no + '>取り消す</button>'
};
}
function orowHtml(o) {
var d = orderOf(o), meta = [d.kind, d.pickup, d.place, d.box, d.pay, d.total, d.cut, d.line && 'LINE ' + d.line].filter(Boolean).join('・');
return '<li class="orow' + d.cls + '"><div class="o-top"><b class="o-no">No.' + esc(o.no) + '</b><span class="o-time">' + esc(o.time) + '</span>' +
(d.off ? '<span class="o-cut">' + d.stock + '</span>' : d.pill) + '</div>' +
'<p class="o-name">' + esc(o.name) + '</p>' + d.day + '<p class="o-text">' + esc(o.text) + (o.count ? '（' + esc(o.count) + 'こ）' : '') + '</p><p class="o-meta">' + esc(meta) + '</p>' +
'<div class="o-do">' + d.btns + '</div></li>';
}
function otrHtml(o) {
var d = orderOf(o), items = String(o.text).replace(/(×\d+)、/g, '$1\n').split('\n'), small = function (t, c) { return t ? '<small' + (c ? ' class="' + c + '"' : '') + '>' + esc(t) + '</small>' : ''; };
var ln = /^(送れず)（(.+)）$/.exec(d.line) || ['', d.line, ''], lc = ln[1] === '送信済み' ? 'ok' : /^送れず/.test(ln[1]) ? 'ng' : 'ot-no';
var line = '<span class="' + lc + '">' + esc(ln[1] || '―') + '</span>' + small(ln[2]);
var pay = '<b>' + esc(d.total || d.pay) + '</b>' + small(d.total && d.pay) + small(d.cut) + small(ln[1] && 'LINE ' + ln[1], 'ot-in' + (lc === 'ng' ? ' ng' : '')) + small(ln[2], 'ot-in');
return '<tr class="orow-t' + d.cls + '"><td><b class="o-no">No.' + esc(o.no) + '</b>' + small(o.time) + '</td>' +
'<td><b class="o-name">' + esc(o.name) + '</b>' + small(d.kind) + '</td>' +
'<td class="o-text">' + items.map(esc).join('<br>') + (items.length > 1 && o.count ? small('あわせて ' + o.count + 'こ') : '') + '</td>' +
'<td class="ot-get">' + (o.day ? '<span class="o-day" title="お届け日 ' + esc(dayText_(o.day)) + '">' + esc(+o.day.slice(5, 7) + '/' + +o.day.slice(8) + '(' + dayWeek_(o.day) + ')') + '</span>' : '') +
'<b>' + esc(d.pickup) + '</b>' + small([d.place, d.box].filter(Boolean).join('・')) + '<div class="ot-in2">' + pay + '</div></td>' +
'<td class="ot-pay">' + pay + '</td>' +
'<td class="ot-line">' + line + '</td>' +
'<td><div class="o-do">' + d.pill + d.btns + '</div>' + small(d.stock) + '</td></tr>';
}
var csvNow = null;
function csvText(list) {
list = list.filter(function (o) { return !isOff(o); }).concat(list.filter(isOff));
var names = [], qty = list.map(function (o) {
var q = {};
String(o.text).replace(/([\s\S]+?)×(\d+)(?:、|$)/g, function (m, name, n) { q[name] = (q[name] || 0) + Number(n); if (names.indexOf(name) < 0) names.push(name); return ''; });
return q;
});
var rank = function (name) { for (var i = 0; i < S.admin.products.length; i++) if (S.admin.products[i].name === name) return i; return 999; };
names.sort(function (a, b) { return rank(a) - rank(b); });
var real = function (v) { return v && v !== '―' ? v : ''; }, n = function (v) { return num(v) === null ? '' : num(v); };
var cell = function (v) {
v = String(v);
if (/^[=+\-@\t\r]/.test(v)) v = "'" + v;
return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
};
return [['注文番号', '注文日時', 'お届け日', 'お名前', '区分', 'ご注文'].concat(names, ['合計数', '合計金額', 'クーポン割引', 'お支払い', '受け取り方', '場所', 'レンタルボックス', 'LINE', '対応'])].concat(list.map(function (o, i) {
var off = isOff(o);
return [o.no, o.time, String(o.day || '').replace(/-/g, '/'), o.name, real(o.kind) ? nameOf(o.kind) : '', o.text].concat(names.map(function (k) { return off ? '' : qty[i][k] || 0; }),
[off ? '' : n(o.count), off ? '' : n(o.total), off ? '' : n(o.off), nameOf(o.pay), nameOf(o.pickup), real(o.place), real(o.box) ? nameOf(o.box) : '', real(o.line), o.status]);
})).map(function (row) { return row.map(cell).join(','); }).join('\r\n') + '\r\n';
}
function csvGo(b) {
b.disabled = true;
var list = [], add = function (r) {
var have = list.map(function (o) { return String(o.no); }), more = r.orders.filter(function (o) { return have.indexOf(String(o.no)) < 0; });
list = list.concat(more);
return r.more && more.length ? api('adminOrders', S.pw, list.length).then(add) : null;
};
api('adminData', S.pw).then(function (res) { S.admin = res; return add(res); }).then(function () {
var d = new Date(Date.now() + 9 * 3600000).toISOString();
render();
csvNow = { name: 'アイス注文_' + d.slice(0, 10) + '_' + d.slice(11, 13) + d.slice(14, 16) + '.csv', text: '\ufeff' + csvText(list), n: list.length };
csvSave(false);
}).catch(function (e) { b.disabled = false; fail(e); });
}
function csvSave(second) {
var blob = new Blob([csvNow.text], { type: 'text/csv;charset=utf-8' }), f = null;
if (!X.isPC()) try { f = new File([blob], csvNow.name, { type: 'text/csv' }); if (!navigator.canShare || !navigator.canShare({ files: [f] })) f = null; } catch (e) { f = null; }
if (!f) return csvDown(blob);
navigator.share({ files: [f] }).then(closeModal, function (e) {
if (e && e.name === 'AbortError') return;
if (second) csvDown(blob);
else openModal('<h2 id="md-title">CSVが できました</h2><p>' + csvNow.n + 'けんの 注文が 入って います。</p><div class="row"><button type="button" class="btn" data-act="close">とじる</button><button type="button" class="btn primary" data-act="csv-save">保存する</button></div>');
});
}
function csvDown(blob) {
if (/ Line\//.test(navigator.userAgent)) return openModal('<h2 id="md-title">LINEの 中では 保存できません</h2><p>パソコンか、いつもの ブラウザで 管理ページを ひらいて、もう一度 おしてください。</p><div class="row"><button type="button" class="btn primary" data-act="close">とじる</button></div>');
var a = document.createElement('a'), u = URL.createObjectURL(blob);
a.href = u; a.download = csvNow.name; document.body.appendChild(a); a.click(); document.body.removeChild(a);
setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
closeModal(); toast(csvNow.n + 'けんの 注文を CSVに しました');
}
function openCut(no) {
var o = S.admin.orders.filter(function (x) { return String(x.no) === String(no); })[0]; if (!o) return;
openModal('<h2 id="md-title">No.' + esc(o.no) + ' を 取り消しますか？</h2><p class="o-name">' + esc(o.name) + ' さん</p><p>' + esc(o.text) + '</p>' +
'<label class="check"><input type="checkbox" id="cut-back" checked>アイスを 在庫に もどす</label>' +
'<p class="hint small">お客さんの LINEには、お知らせは とどきません。</p><p class="err" id="f-err" role="alert" hidden></p>' +
'<div class="row"><button type="button" class="btn" data-act="close">もどる</button><button type="button" class="btn primary" data-act="ocut-go" data-no="' + esc(o.no) + '">取り消す</button></div>');
}
function sent(b, p, text) {
b.disabled = true;
p.then(function (res) { S.admin = res; closeModal(); render(); toast(text + (res.note ? '（' + res.note + '）' : '')); })
.catch(function (e) { b.disabled = false; if ($('#modal').hidden) fail(e); else formErr(msg(e)); });
}

function stockHtml() {
var ps = S.admin.products;
return '<div class="panel-head"><h2>在庫と商品</h2><button type="button" class="btn primary small" data-act="new">＋ 商品を登録</button></div>' +
'<p class="hint">「−」「＋」や 数字を変えると、すぐに保存されます。定価・従業員価格は「編集」で 入れると、注文ページに 金額が出ます。</p>' +
(ps.length ? '<div class="alist">' + ps.map(arowHtml).join('') + '</div>' : '<p class="empty">まだ商品が ありません。「＋ 商品を登録」から 入れてください。</p>');
}
function apriceHtml(p) {
var l = num(p.price), st = num(p.staff);
if (l === null && st === null) return '<p class="aprice none">値段：まだ</p>';
return '<p class="aprice">' + (l !== null ? '<span>定価 <b>' + yen(l) + '</b></span>' : '') +
(st !== null ? '<span class="st">従業員 <b>' + yen(st) + '</b></span>' : '') + '</p>';
}
function arowHtml(p) {
return '<article class="arow' + (p.active ? '' : ' is-off') + '" data-id="' + esc(p.id) + '">' + pic(p, 96) +
'<div class="arow-body"><h3>' + esc(p.name) + '</h3>' + (p.desc ? '<p class="desc">' + esc(p.desc) + '</p>' : '') + apriceHtml(p) +
'<button type="button" class="pill' + (p.active ? '' : ' off') + '" data-act="active" aria-pressed="' + p.active + '">' + (p.active ? '販売中' : '休止中') + '</button></div>' +
'<button type="button" class="btn small" data-act="edit">編集</button>' +
'<div class="stockctl"><span class="lbl">在庫</span>' +
'<button type="button" class="qbtn" data-act="sdec" aria-label="' + esc(p.name) + 'の在庫を へらす">−</button>' +
'<input class="snum" type="number" inputmode="numeric" min="0" step="1" value="' + esc(p.stock) + '" aria-label="' + esc(p.name) + 'の在庫数">' +
'<button type="button" class="qbtn plus" data-act="sinc" aria-label="' + esc(p.name) + 'の在庫を ふやす">＋</button>' +
'<span class="saved" aria-live="polite"></span></div></article>';
}
function mark(row, text) {
var s = row && $('.saved', row); if (!s) return;
s.textContent = text; clearTimeout(s._t);
if (text !== '保存中…') s._t = setTimeout(function () { s.textContent = ''; }, 2500);
}
function applyStock(r) {
var p = findP(S.admin.products, r.id); if (p) p.stock = r.stock;
keep();
var row = byData('.arow', 'data-id', r.id), inp = row && $('.snum', row);
if (inp && !S.pending[r.id] && document.activeElement !== inp) inp.value = r.stock;
return row;
}
function bumpStock(id, d, row) {
var inp = $('.snum', row), before = Math.max(0, parseInt(inp.value, 10) || 0), after = Math.max(0, before + d);
if (after === before) return;
inp.value = after;
S.pending[id] = (S.pending[id] || 0) + (after - before);
mark(row, '保存中…');
clearTimeout(S.timers[id]);
S.timers[id] = setTimeout(function () {
var delta = S.pending[id]; delete S.pending[id];
if (!delta) return;
api('adminStock', S.pw, id, delta, 'add').then(function (r) { mark(applyStock(r), '保存しました'); }).catch(fail);
}, 600);
}
function setStock(input) {
var row = input.closest('.arow'), id = row.getAttribute('data-id'), v = Math.floor(Number(input.value));
if (input.value === '' || isNaN(v) || v < 0) { var p = findP(S.admin.products, id); input.value = p ? p.stock : 0; return; }
input.value = v; clearTimeout(S.timers[id]); delete S.pending[id];
mark(row, '保存中…');
api('adminStock', S.pw, id, v, 'set').then(function (r) { mark(applyStock(r), '保存しました'); }).catch(fail);
}
function saveP(data, okText) {
return api('adminSaveProduct', S.pw, data).then(function (res) { S.admin = res; render(); toast(okText); }).catch(function (e) { fail(e); if (S.admin) render(); });
}
function openForm(p) {
var isNew = !p;
p = p || { name: '', price: null, staff: null, stock: 0, desc: 'カップアイス 80ml', image: '', color: COLORS[0], active: true };
S.editing = p;
var choices = IMAGE_CHOICES.slice();
if (p.image && !IMAGES[p.image]) choices.push([p.image, 'いまの画像']);
var colors = COLORS.indexOf(p.color) < 0 && /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? [p.color].concat(COLORS) : COLORS;
openModal('<h2 id="md-title">' + (isNew ? '商品を登録' : '商品を編集') + '</h2><form id="pform" novalidate>' +
'<label class="lbl" for="f-name">商品名</label><input id="f-name" class="field" maxlength="40" value="' + esc(p.name) + '" autofocus>' +
'<div class="two"><div><label class="lbl" for="f-price">定価（円）</label><input id="f-price" class="field" type="number" inputmode="numeric" min="0" placeholder="例）300" value="' + (num(p.price) !== null ? esc(p.price) : '') + '"></div>' +
'<div><label class="lbl" for="f-staff">従業員価格（円）</label><input id="f-staff" class="field" type="number" inputmode="numeric" min="0" placeholder="例）250" value="' + (num(p.staff) !== null ? esc(p.staff) : '') + '"></div></div>' +
'<p class="hint small">どちらも 1この 値段です。定価を 入れると、注文ページに 値段と合計金額が出ます（空なら 出ません）。従業員価格を 入れると、注文ページで「一般」か「従業員」かを えらんでもらい、従業員は その値段で 合計します。</p>' +
'<div class="two"><div><label class="lbl" for="f-stock">在庫数</label><input id="f-stock" class="field" type="number" inputmode="numeric" min="0" value="' + esc(p.stock) + '"></div></div>' +
'<label class="lbl" for="f-desc">説明</label><input id="f-desc" class="field" maxlength="80" placeholder="例）カップアイス 80ml" value="' + esc(p.desc) + '">' +
'<fieldset><legend class="lbl">写真</legend><div class="opts">' + choices.map(function (c) {
return '<label class="opt"><input type="radio" name="f-image" value="' + esc(c[0]) + '"' + ((p.image || '') === c[0] ? ' checked' : '') + '>' + pic({ image: c[0], color: p.color }, 40) + '<span>' + esc(c[1]) + '</span></label>';
}).join('') + '</div></fieldset>' +
'<fieldset><legend class="lbl">色（カードの色・写真がないときの アイコンの色）</legend><div class="sws">' + colors.map(function (c) {
return '<label class="sw" style="--c:' + c + '"><input type="radio" name="f-color" value="' + c + '"' + (p.color === c ? ' checked' : '') + ' aria-label="色 ' + c + '"><span></span></label>';
}).join('') + '</div></fieldset>' +
'<label class="check"><input type="checkbox" id="f-active"' + (p.active ? ' checked' : '') + '>注文ページに出す（販売中）</label>' +
'<p class="err" id="f-err" role="alert" hidden></p>' +
'<div class="row">' + (isNew ? '' : '<button type="button" class="btn danger" data-act="del">削除</button>') +
'<button type="button" class="btn" data-act="close">やめる</button><button type="submit" class="btn primary">' + (isNew ? '登録する' : '保存する') + '</button></div></form>');
}
function formErr(text) { var e = $('#f-err'); if (e) { e.hidden = false; e.textContent = text; } }
function saveProduct() {
var p = S.editing, isNew = !p.id, picked = function (n) { var r = document.querySelector('input[name=' + n + ']:checked'); return r ? r.value : null; };
var data = {
name: $('#f-name').value.trim(), price: $('#f-price').value.trim(), staff: $('#f-staff').value.trim(), desc: $('#f-desc').value.trim(),
image: picked('f-image') || '', color: picked('f-color') || p.color, active: $('#f-active').checked
};
var stock = $('#f-stock').value.trim();
if (isNew || Number(stock) !== p.stock) data.stock = stock;
if (!data.name) return formErr('商品名を 入れてください。');
if (data.price !== '' && !(Number(data.price) >= 0)) return formErr('定価は 0 以上の数字で 入れてください。');
if (data.staff !== '' && !(Number(data.staff) >= 0)) return formErr('従業員価格は 0 以上の数字で 入れてください。');
if (data.stock !== undefined && !(stock !== '' && Number(stock) >= 0)) return formErr('在庫数は 0 以上の数字で 入れてください。');
if (!isNew) data.id = p.id;
var btn = $('#pform [type=submit]'); btn.disabled = true; btn.textContent = '保存中…';
api('adminSaveProduct', S.pw, data).then(function (res) {
S.admin = res; closeModal(); render(); toast(isNew ? '登録しました' : '保存しました');
}).catch(function (e) { btn.disabled = false; btn.textContent = isNew ? '登録する' : '保存する'; formErr(msg(e)); });
}
function deleteProduct(b) {
if (b.getAttribute('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = '本当に削除する'; return; }
b.disabled = true;
api('adminDeleteProduct', S.pw, S.editing.id).then(function (res) {
S.admin = res; closeModal(); render(); toast('削除しました');
}).catch(function (e) { b.disabled = false; formErr(msg(e)); });
}
function sampleOrder(pickup) {
var m = S.admin.menu, take = pickup === 'お持ち帰り', c = m.coupon, count = 0, sub = 0, priced = false;
var lines = (m.products.length ? m.products.slice(0, 2) : [{ name: 'アイス', price: 300 }]).map(function (p, i) {
var u = num(p.staff) !== null ? num(p.staff) : num(p.price), q = i ? 1 : 2;
count += q; if (u !== null) { sub += u * q; priced = true; }
return { name: p.name, qty: q, image: p.image, color: p.color, price: u };
});
var off = c && priced && sub >= (c.min || 0) ? Math.min(sub, c.yen || Math.floor(sub * c.rate / 100)) : 0;
return { no: '12', name: 'はなこ', kind: X.hasStaff(m) ? '従業員' : '', lines: lines, count: count, sub: priced ? sub : null, off: off, coupon: off ? X.cpLabel(c) : '', total: priced ? sub - off : null,
pay: '現金', pickup: pickup, place: ((take ? m.takes : m.places) || [])[0] || '', box: take ? '必要' : '―', day: (m.days || [])[0] || '', line: 'sent' };
}
function lineHtml() {
var ways = ['お持ち帰り', 'すぐ食べる'], who = function (k) { return '「' + nameOf(k) + '」の 人'; }, as = S.lineAs === ways[1] ? ways[1] : ways[0];
return shopHtml() + '<div class="panel-head"><h2>お客さんに とどく 文</h2></div><p class="hint">かえたい 文を おしてね。</p>' +
(X.wide() ? '<div class="lp-two">' + ways.map(function (k) { return '<div><h3 class="lbl">' + esc(who(k)) + '</h3>' + chatHtml(k) + '</div>'; }).join('') + '</div>'
: pills('data-as', ways.map(function (k) { return [k, who(k)]; }), as) + chatHtml(as)) +
fold('conn', 'LINEとの つながり', connHtml());
}
function shopHtml() {
var list = (S.admin.line || {}).shop || [], me = S.line, t = S.admin.tx, o = sampleOrder('お持ち帰り');
var mine = me && list.some(function (x) { return x.name === me.name; });
return '<div class="panel-head"><h2>お店への お知らせ</h2></div>' +
'<p class="hint">注文が 入るたびに、' + (list.length ? 'つぎの' : '登録した') + ' LINEに お知らせが とどきます。</p>' +
list.map(function (x) {
return '<div class="dayrow shoprow"><b>🔔 ' + esc(x.name || 'お名前なし') + '</b><small>' + esc(x.on) + ' から</small><button type="button" class="btn small danger" data-act="shop-off" data-id="' + esc(x.id) + '">やめる</button></div>';
}).join('') +
(mine ? '' : me ? '<div class="row"><button type="button" class="btn primary wide" data-act="shop-on">「' + esc(me.name || 'あなた') + '」さんの LINEに とどける</button></div>'
: '<p class="hint shophow">' + (list.length ? 'ほかの 人も 登録する ときは、' : '') + 'スマホの LINEで「アイス注文」を ひらき、いちばん下の 看板の ピンクの ハートから ここに 入ってください。登録の ボタンが 出ます。' + (window.API_URL ? '' : '会社の Wi-Fiで 出ない ときは、Wi-Fiを 切って ひらきなおしてください。') + '</p>') +
fold('shop', 'お店に とどく 文', '<div class="lineprev-chat lp"><p class="lineprev-who">とーまくんのアイス屋さん</p><div class="lineprev-bubble"><p class="lp-top">' + edit('line.shop', esc(lineWord_(t, 'line.shop')).replace(/\n/g, '<br>')) + '</p>' +
esc(lineShopText_(o, t).slice(lineWord_(t, 'line.shop') ? lineWord_(t, 'line.shop').length + 2 : 0)).replace(/\n/g, '<br>') + '</div></div><p class="hint small">1回の 注文で、お客さんに 1通・お店に 登録した 人数分の メッセージを つかいます（無料は 月200通まで）。</p>');
}
function chatHtml(as) {
var take = as === 'お持ち帰り', o = sampleOrder(as), t = S.admin.tx;
var ed = function (k) { return edit(k, esc(lineWord_(t, k)).replace(/\n/g, '<br>')); };
var val = { 'line.pickup': NAMES[o.pickup], 'line.box': NAMES[o.box], 'line.pay': NAMES[o.pay] };
return '<div class="lineprev-chat lp"><p class="lineprev-who">とーまくんのアイス屋さん</p><div class="lineprev-bubble">' +
'<p class="lp-top">' + ed('line.top') + '</p>' +
lineRows_(o, t).map(function (r) {
return '<p' + (r.head ? '' : ' class="lp-off"') + '>【' + ed(r.k) + '】' + (val[r.k] ? ed(val[r.k]) : esc(r.v)) + '</p>' + r.more.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
}).join('') +
'<p class="lp-end">' + ed(lineEndKey_(t, take)) + '</p></div></div>' +
(take && t['line.end2'] === undefined ? '<p class="lp-more"><button type="button" class="boxlink" data-tx="line.end2">この 人たちだけ おわりの 文を かえる</button></p>' : '');
}
function connHtml() {
var l = S.admin.line || {};
var mark = function (ok) { return ok ? '<b class="ok">✓ 入っています</b>' : '<b class="ng">まだ</b>'; };
var urlBox = function (id, label, value, rows) {
return '<label class="lbl" for="' + id + '">' + label + '</label><textarea id="' + id + '" class="field urlbox" rows="' + rows + '" readonly>' + esc(value) + '</textarea>' +
'<div class="row"><button type="button" class="btn small" data-act="copy" data-target="' + id + '">コピーする</button></div>';
};
return '<p class="hint">リッチメニューから 注文した お客さんの トークに、上の 文が 自動で とどきます。1回の 注文で 1通 つかいます（お店への お知らせは、ほかに 1人 1通）。</p>' +
'<dl class="sum">' +
'<div><dt>Messaging API（送る）</dt><dd>' + mark(l.msg) + '</dd></div>' +
'<div><dt>LINEログイン（だれの注文か）</dt><dd>' + mark(l.login) + '</dd></div>' +
'</dl>' +
(l.last ? '<p class="hint small">さいごの ようす　' + esc(l.last.time) + '　' + esc(l.last.text) + '</p>' : '') +
'<div class="row"><button type="button" class="btn" data-act="line-check">つながりを 確かめる</button></div>' +
'<p class="hint" id="line-check" aria-live="polite"></p>' +
'<p class="hint small">IDと シークレットは この ページには 出ません（入れなおす ときは、スプレッドシートの メニュー「アイス屋さん」→「LINEの設定」）。</p>' +
urlBox('line-cb', 'LINE Developers の「コールバックURL」（この 2行）', l.callbackWrap + (l.callback ? '\n' + l.callback : ''), 3) +
(l.menuUrlWrap
? urlBox('line-url-wrap', 'リッチメニュー「アイス注文」に 入れる リンク（入口ページ用・帯なし）', l.menuUrlWrap, 4) +
(l.menuUrl ? urlBox('line-url', 'いままでの リンク（Googleの 帯が 出ます）', l.menuUrl, 4) : '')
: '<p class="lbl">リッチメニュー「アイス注文」に 入れる リンク</p><p class="hint">スプレッドシートの「LINEの設定」で LINEログインの IDを 入れると、ここに 出ます。</p>');
}
function copyText(id) {
var el = document.getElementById(id); if (!el) return;
var ok = function () { toast('コピーしました'); };
var ask = function () { toast('文字を えらんだので、コピーしてください'); };
el.focus(); el.select();
try { el.setSelectionRange(0, el.value.length); } catch (e) { /* なくてもOK */ }
var done = false;
try { done = document.execCommand('copy'); } catch (e) { done = false; }
if (done) ok();
else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(ok, ask);
else ask();
}
function lineCheck(b) {
b.disabled = true;
api('adminLineCheck', S.pw).then(function (r) {
b.disabled = false;
var p = $('#line-check'); if (!p) return;
var n = r.used === undefined ? '' : '　今月 ' + r.used + '通 送りました' + (r.limit ? '（' + r.limit + '通まで）' : r.limit === null ? '（上限なし）' : '');
p.className = r.ok ? 'hint ok' : 'err';
p.textContent = r.msg + n;
}).catch(function (e) { b.disabled = false; fail(e); });
}

var WHEN = {
form: [['err.kind', '「ご注文のかた」を えらんで いない とき'], ['err.items', 'アイスを えらんで いない とき'], ['err.pickup', '受け取りかたを えらんで いない とき'], ['err.take', '受け取る場所を えらんで いない とき'],
['err.box', 'レンタルボックスを えらんで いない とき'], ['err.place', '食べる場所を えらんで いない とき'], ['err.day', 'お届け日を えらんで いない とき'], ['err.pay', 'お支払い方法を えらんで いない とき'], ['err.name', 'お名前が 空の とき'], ['err.coupon', 'クーポン番号が 空の とき'],
['bar.none', 'まだ なにも えらんで いない とき（下の 帯）'], ['bar.tbd', '値段の ない アイスが ある とき（下の 帯）'], ['bar.off', 'クーポンを つかった とき（下の 帯）'], ['items.none', '売る アイスが ない とき'], ['card.out', '売り切れの とき'], ['sl.low', 'のこりが 3こまでの とき（スライド）'],
['cp.tip', 'クーポンまで あと 少しの とき'], ['cp.tip2', 'クーポンが つかえる とき'], ['cp.used', 'クーポンが つかえた とき（ボタン）'], ['cp.ok', 'クーポンが つかえた とき'], ['cp.ok2', 'クーポンが つかえて、金額が まだ たりない とき'],
['sl.done', 'スライドで アイスを えらんだ とき'], ['sl.again', 'スライドで もう 1回 えらんだ とき'], ['name.wait', 'LINEの お名前を まって いる とき'], ['name.ng', 'LINEと つながらなかった とき'], ['name.next', 'お店の 返事が 止まって いる とき（LINEから 来た 人に）'],
['bx.h', '「どんな箱か 見てみる」の まど（見出し）'], ['bx.text', '「どんな箱か 見てみる」の まど（箱の 説明が 空の とき）'], ['bx.note', '「どんな箱か 見てみる」の まど（下の 字）'], ['bx.tag', '「どんな箱か 見てみる」の まど（写真の ふだ）'], ['bx.close', '「どんな箱か 見てみる」の まど（ボタン）']],
check: [['cf.tip', 'クーポンまで あと 少しの とき'], ['sum.sub', 'クーポンを つかった とき'], ['sum.cp', 'クーポンを つかった とき'], ['sum.place', '「すぐ食べる」の とき'], ['sum.mixed', '値段の ない アイスが ある とき'],
['go.send', '注文を 送って いる とき（バーの まど）'], ['go.see', '「注文内容を確認」を おして、在庫を たしかめて いる とき（バーの まど）'], ['go.wait', 'バーの 下'], ['go.soon', 'バーの 下（もう すこしの とき）'], ['go.long', 'バーの 下（いつもより おそい とき）']],
done: [['done.ng', 'LINEに 送れなかった とき'], ['done.day', 'お届け日を えらんで もらった とき'], ['done.note', 'お届け日を きかない とき']],
sign: [['talk.hi', 'LINEから 来た 人に'], ['talk.low', 'のこりが 3こまでの とき'], ['talk.out', '売り切れの とき'], ['talk.pc', 'パソコンの 人に'], ['talk.xmas', '12月1日〜25日'], ['talk.sent', '注文の あと（LINEの 人に）'], ['talk.day', '注文の あと（お届け日を えらんだ 人に）'], ['talk.done', '注文の あと'], ['talk.close', 'お休み中']]
};
var CP_ONLY = /^(cp\.|bar\.off|cf\.tip|sum\.(sub|cp)|err\.coupon)/;
var CAN_HIDE = /\.en$|\.hint\d?$|^(kind\.(all2|staff2)|pickup\.(take2|eat2)|box\.(yes2|no2)|name\.line2|lb\.(tag|left)|pc\.thanks|cp\.(tag2|tip2?)|s[lbt]\.kick|sl\.low|s[bt]\.text|bx\.(tag|text|note)|cf\.(tip|line)|go\.(wait|soon|long)|sum\.mixed|done\.(line|day|note)|close\.text|sign\.(xmas|top)|talk\.(hi|out|low|pc2?|xmas)|line\..+)$/;
var ONE_LINE = /^(name\.ph|cp\.ph|sign\.|talk\.|err\.|sl\.(done|again))/;
function textHtml() {
if (!SCRS.some(function (t) { return t[0] === S.scr; })) S.scr = 'form';
return '<div class="panel-head"><h2>画面の文</h2></div><p class="hint">かえたい 文を おしてね。</p>' + pills('data-scr', SCRS, S.scr) +
'<div class="txwrap"><div class="pv" id="pv"></div><div class="txside">' + (S.scr === 'sign' ? talkHtml() : '') + '<div id="pv-rows"></div></div></div>';
}
function edit(k, h) {
return '<span class="tx' + (S.admin.tx[k] === undefined ? '' : ' mod') + (h ? '' : ' none') + '" data-tx="' + k + '" role="button" tabindex="0">' + (h || '（なし）') + '</span>';
}
function signHtml(m) {
return '<div class="pv-sign"><p class="pv-xm">' + tx('sign.xmas') + '</p><p class="kicker">' + tx('sign.top') + '</p><p class="pv-name">' + tx('sign.name') + '</p>' +
(m.coupon ? '<div class="cp-tag">' + X.cpTag(m.coupon) + '</div>' : '') + '</div>';
}
var KEEP = ['menu', 'pv', 'view', 'line', 'lineErr', 'netErr', 'booting', 'qty', 'kind', 'pickup', 'box', 'place', 'take', 'day', 'pay', 'name', 'coupon', 'cpIn'];
function pvDraw() {
var box = $('#pv'), was = {}, m = JSON.parse(JSON.stringify(S.admin.menu)), scr = S.scr, seen = {}; if (!box) return;
KEEP.forEach(function (k) { was[k] = S[k]; });
m.products = m.products.slice(0, 2); S.qty = {};
if (m.products[0]) { m.products[0].stock = 8; S.qty[m.products[0].id] = 2; }
if (m.products[1]) m.products[1].stock = 0;
S.menu = m; S.pv = scr; S.view = 'form'; S.line = { key: '', name: 'はなこ' }; S.lineErr = S.netErr = S.name = S.place = S.cpIn = ''; S.booting = false; S.coupon = null;
S.kind = '従業員'; S.pickup = 'お持ち帰り'; S.box = '必要'; S.take = (m.takes || [])[0] || ''; S.day = (m.days || [])[0] || ''; S.pay = '現金';
X.edit(edit);
try {
var o = sampleOrder('お持ち帰り');
box.innerHTML = scr === 'check' ? '<div class="pv-card">' + X.check(o, 0) + '</div>' : scr === 'done' ? X.done(o) : scr === 'close' ? X.closed() : scr === 'pc' ? X.pc(m) : scr === 'sign' ? signHtml(m) : X.form(m);
if (scr === 'form') { X.refresh(); X.fit(); }
} finally {
X.edit(null);
KEEP.forEach(function (k) { S[k] = was[k]; });
}
$$('.step', box).forEach(function (el) { el.hidden = false; });
$$('.rv', box).forEach(function (el) { el.classList.add('in', 'now'); });
$$('button,a,input', box).forEach(function (el) { el.disabled = false; el.removeAttribute('href'); el.setAttribute('tabindex', '-1'); if (el.tagName === 'INPUT') el.readOnly = true; });
$$('[id]', box).forEach(function (el) { el.removeAttribute('id'); });
$$('[data-tx]', box).forEach(function (el) { seen[el.getAttribute('data-tx')] = 1; });
$('#pv-rows').innerHTML = rowsHtml((WHEN[scr] || []).filter(function (r) { return !seen[r[0]] && (m.coupon || !CP_ONLY.test(r[0])); }), scr === 'sign' ? '自動で しゃべる ことば' : 'ほかの ときに 出る 文');
}
function rowsHtml(list, title) {
return !list.length ? '' : '<h3 class="lbl">' + title + '</h3><div class="txrows">' + list.map(function (r) {
var t = curText(r[0]);
return '<button type="button" class="txrow' + (S.admin.tx[r[0]] === undefined ? '' : ' mod') + '" data-tx="' + r[0] + '"><small>' + esc(r[1]) + '</small><b>' + (t ? esc(t) : '（なし）') + '</b></button>';
}).join('') + '</div>';
}
function talkHtml() {
var items = S.admin.lines || [];
return '<h3 class="lbl"><label for="lines-text">とーまくんの セリフ（1行に 1つ・いま ' + items.length + 'こ）</label></h3>' +
'<textarea id="lines-text" class="field" rows="10" placeholder="例）&#10;いらっしゃいませ～！">' + esc(items.join('\n')) + '</textarea>' +
'<div class="row"><button type="button" class="btn primary" data-act="save-lines">セリフを 保存する</button></div>';
}
function saveLines(b) {
var list = $('#lines-text').value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
b.disabled = true;
api('adminSaveLines', S.pw, list).then(function (lines) {
S.admin.lines = S.admin.menu.lines = lines; render(); toast('セリフを 保存しました（' + lines.length + 'こ）');
}).catch(function (e) { b.disabled = false; fail(e); });
}

function firstText(k) { return k === 'line.end2' ? curText('line.end') : k === 'pc.info' ? X.pickInfo(S.admin.menu) : TX[k] !== undefined ? TX[k] : LINE_WORDS[k]; }
function curText(k) { return typeof S.admin.tx[k] === 'string' ? S.admin.tx[k] : firstText(k); }
function openText(k) {
var t = curText(k), mod = S.admin.tx[k] !== undefined, auto = firstText(k).match(/\{[^{}]+\}/g), note = [], when = '';
Object.keys(WHEN).forEach(function (s) { WHEN[s].forEach(function (r) { if (r[0] === k) when = r[1]; }); });
if (k === 'line.shop') when = '注文が 入った とき、お店の LINEに とどく';
if (k === 'line.end2') when = '「' + nameOf('お持ち帰り') + '」の 人に とどく、おわりの 文';
if (LINE_WORDS[k] && TX[k]) note.push('注文の 画面と LINEの 文の 両方が かわります。');
if (auto) note.push(auto.join('') + ' には、数字や 名前が 自動で 入ります。');
if (k === 'pc.thanks') note.push('いちばん下の 行が 大きく 出ます。');
if (CAN_HIDE.test(k)) note.push(/^line\.(?!top|end|shop)/.test(k) ? '空に すると、この 行は とどきません。' : '空に すると、出なくなります。');
S.txk = k;
openModal('<h2 id="md-title">文を かえる</h2><form id="txform" novalidate>' + (when ? '<p class="hint">' + esc(when) + '</p>' : '') +
'<textarea id="tx-in" class="field" rows="' + Math.min(9, Math.max(2, t.split('\n').length + Math.ceil(t.length / 20))) + '" maxlength="' + (k.indexOf('line.') === 0 ? 500 : 300) + '" aria-labelledby="md-title" autofocus>' + esc(t) + '</textarea>' +
note.map(function (n) { return '<p class="hint small">' + esc(n) + '</p>'; }).join('') + '<p class="err" id="f-err" role="alert" hidden></p>' +
'<div class="row"><button type="button" class="btn" data-act="close">やめる</button><button type="submit" class="btn primary">保存する</button></div>' +
(mod ? '<div class="tx-was"><p><small>もとの 文</small>' + (esc(firstText(k)).replace(/\n/g, '<br>') || '（なし）') + '</p><button type="button" class="btn small" data-act="tx-first">もとの 文に もどす</button></div>' : '') + '</form>');
var el = $('#tx-in'); try { el.setSelectionRange(t.length, t.length); } catch (e) { /* なくてもOK */ }
}
function saveText(v) {
var k = S.txk, d = {};
if (v !== null) {
v = v.replace(/\r\n?/g, '\n').replace(/[ \u3000]+$/gm, '').trim();
if (ONE_LINE.test(k)) v = v.replace(/\s*\n\s*/g, ' ');
if (!v && !CAN_HIDE.test(k)) { formErr('この 文は、空には できません。'); return; }
if (v === firstText(k)) v = null;
}
if (v === null && S.admin.tx[k] === undefined) { closeModal(); return; }
d[k] = v;
$$('#txform button').forEach(function (b) { b.disabled = true; });
api('adminSaveTexts', S.pw, d).then(function (all) {
S.admin.tx = all; keep(); closeModal();
if (S.tab === 'text' && $('#pv')) { X.fontMore(all); pvDraw(); } else render();
$$('[data-tx="' + k + '"]').forEach(function (el) { replay(el, 'tx-now'); });
toast(v === null ? 'もとの 文に もどしました' : '保存しました');
}).catch(function (e) { $$('#txform button').forEach(function (b) { b.disabled = false; }); formErr(msg(e)); });
}

function setHtml() {
var u = realSheet();
return '<div class="panel-head"><h2>設定</h2></div><div class="sets">' + ['day', 'place', 'box', 'cp', 'oa', 'pw'].map(setCard).join('') + '</div>' +
fold('sheet', 'スプレッドシート（うら側の 記録）', '<p class="hint">見なくても、お店の ことは この ページで ぜんぶ できます。</p><div class="links">' +
(BOOT.demo ? '<button type="button" class="btn small" data-act="demo-go" data-go="sheet">スプレッドシートの 見本</button>' : '') +
(u ? '<a class="btn small" href="' + esc(u) + '" target="_blank" rel="noopener">' + (BOOT.demo ? '本物の ' : '') + 'スプレッドシートを開く</a>' : '') + '</div>' +
(u ? '<p class="sheet-url">スプレッドシートの URL：<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + '</a></p>' : ''));
}
function realSheet() { return String((BOOT.demo ? BOOT.realSheet : S.admin && S.admin.sheetUrl) || ''); }
function setCard(k) {
var s = S.admin.settings, oa = S.admin.lineOa || {}, btn = '保存する';
var area = function (id, label, v, rows) { return '<label class="lbl" for="' + id + '">' + label + '</label><textarea id="' + id + '" class="field low" rows="' + rows + '">' + esc(v) + '</textarea>'; };
var line = function (id, label, v, more) { return '<label class="lbl" for="' + id + '">' + label + '</label><input id="' + id + '" class="field" type="text" autocomplete="off" value="' + esc(v) + '" ' + (more || '') + '>'; };
var title, body;
if (k === 'day') {
title = 'お届け日';
body = '<p class="hint">お客さんが えらべる 日です。</p><div id="s-days">' + (s.days.length ? s.days : ['']).map(dayRow).join('') + '</div>' +
'<p><button type="button" class="btn small" data-act="day-add">＋ 日にちを ふやす</button></p>' +
'<p class="hint small">すぎた 日は、つぎの 日から 自動で 出なく なります。ぜんぶ けすと、お届け日は ききません。</p>';
} else if (k === 'place') {
title = '場所（1行に 1つ）';
body = area('s-places', '「' + esc(nameOf('すぐ食べる')) + '」の 人に とどける 場所', s.places.join('\n'), 3) + area('s-takes', '「' + esc(nameOf('お持ち帰り')) + '」の 人に わたす 場所', s.takes.join('\n'), 3) +
'<p class="hint small">空に すると、場所は ききません。</p>';
} else if (k === 'box') {
title = 'レンタルボックス'; body = area('s-box', '箱の 説明', s.boxNote, 4);
} else if (k === 'cp') {
title = 'クーポン';
body = cpNowHtml() + line('s-code', 'クーポン番号（空なら クーポンなし）', s.cpCode, 'maxlength="60" autocapitalize="characters" spellcheck="false"') +
'<div class="two"><div>' + line('s-off', '割引', s.cpOff, 'inputmode="decimal"') + '</div><div><label class="lbl" for="s-unit">% か 円</label><select id="s-unit" class="field">' +
['%', '円'].map(function (u) { return '<option' + (s.cpUnit === u ? ' selected' : '') + '>' + u + '</option>'; }).join('') + '</select></div>' +
'<div>' + line('s-min', 'いくら以上（円）', s.cpMin, 'inputmode="numeric" placeholder="いくらでも"') + '</div><div><label class="lbl" for="s-until">いつまで</label><input id="s-until" class="field" type="date" value="' + esc(s.cpUntil) + '"></div></div>' +
line('s-title', '見出し', s.cpTitle, 'maxlength="20" placeholder="クーポン"') + '<p class="hint small">「いくら以上」と「いつまで」は、空でも だいじょうぶです。</p>';
} else if (k === 'oa') {
title = 'LINE公式アカウント';
body = '<p class="hint">パソコンで ひらいた 人に 出す、LINEの ボタンと QRコードの 行き先です。</p>' + (oa.bad ? '<p class="err">書きかたが ちがうようです（https://lin.ee/… か @から はじまる ID）。</p>' : '') +
line('s-oa', '友だち追加の URL', s.lineUrl, 'autocapitalize="off" spellcheck="false" placeholder="https://lin.ee/…"');
} else {
title = '管理ページの パスワード'; btn = 'かえる';
body = line('s-pw', '新しい パスワード（半角の 数字か 英字 4〜30文字）', '', 'maxlength="30" autocapitalize="off" spellcheck="false" autocomplete="new-password"');
}
return '<form class="panel set" data-set="' + k + '" novalidate><h2>' + title + '</h2>' + body + '<p class="err" role="alert" hidden data-err></p><button type="submit" class="btn primary wide">' + btn + '</button></form>';
}
function dayRow(v) {
var old = v && v < new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
return '<div class="dayrow' + (old ? ' is-old' : '') + '"><input class="field" type="date" aria-label="お届け日" value="' + esc(v) + '">' + (old ? '<small>すぎました</small>' : '') +
'<button type="button" class="btn small danger" data-act="day-del">けす</button></div>';
}
function cpNowHtml() {
var c = S.admin.coupon; if (!c) return '';
return '<div class="cp-admin' + (c.on ? '' : ' off') + '">' + icon('gift') + '<p><b>いま</b>' +
(c.on ? '番号「' + esc(c.codes.join('、')) + '」で ' + esc(c.label) + (c.min ? '（' + c.min.toLocaleString('ja-JP') + '円以上）' : '') + (c.until ? '・' + esc(c.until) + 'まで' : '')
: !c.codes.length ? 'クーポンは ありません' : c.expired ? '期限（' + esc(c.until) + '）が すぎたので 止まっています' : '割引が 空なので 止まっています') + '</p></div>';
}
function saveSet(f) {
var k = f.getAttribute('data-set'), v = function (id) { return $('#' + id, f).value; }, btn = $('[type=submit]', f), er = $('[data-err]', f), d;
if (k === 'day') d = { days: $$('input', f).map(function (i) { return i.value; }) };
else if (k === 'place') d = { places: v('s-places').split('\n'), takes: v('s-takes').split('\n') };
else if (k === 'box') d = { boxNote: v('s-box') };
else if (k === 'cp') d = { cpCode: v('s-code'), cpOff: v('s-off'), cpUnit: v('s-unit'), cpMin: v('s-min'), cpUntil: v('s-until'), cpTitle: v('s-title') };
else if (k === 'oa') d = { lineUrl: v('s-oa') };
else {
d = { pw: v('s-pw').trim() };
if (/^[\x21-\x7e]{4,30}$/.test(d.pw) && btn.getAttribute('data-sure') !== d.pw) { btn.setAttribute('data-sure', d.pw); btn.textContent = '「' + d.pw + '」に かえる（もう 1回 おす）'; er.hidden = true; return; }
}
btn.disabled = true; er.hidden = true;
api('adminSaveSettings', S.pw, d).then(function (res) {
if (d.pw) { S.pw = d.pw; store(PW_KEY, d.pw); BOOT.numPw = /^[0-9]+$/.test(d.pw); }
S.admin = res; keep(); f.outerHTML = setCard(k); toast(d.pw ? 'パスワードを かえました' : '保存しました');
}).catch(function (e) { btn.disabled = false; er.hidden = false; er.textContent = msg(e); });
}

function click(e) {
var t = e.target.closest('[data-tx]');
if (t) { e.preventDefault(); openText(t.getAttribute('data-tx')); return; }
if (e.target.closest('.pv')) { e.preventDefault(); return; }
var sm = e.target.closest('summary');
if (sm) { folds[sm.parentNode.getAttribute('data-fold')] = !sm.parentNode.open; return; }
var b = e.target.closest('button');
if (b && !b.disabled) act(b, b.getAttribute('data-act'));
}
function toTop(sel) {
var f = $(sel); if (!X.wide()) return;
window.scrollTo(0, 0); if (f) f.focus({ preventScroll: true });
}
function act(b, a) {
var at = function (k) { return b.getAttribute(k); }, no = at('data-no');
if (at('data-tab')) {
S.tab = at('data-tab'); render();
toTop('.tabs [aria-selected=true]'); return;
}
if (at('data-scr')) { S.scr = at('data-scr'); render(); toTop('.pills [aria-pressed=true]'); return; }
if (at('data-as')) { S.lineAs = at('data-as'); render(); return; }
var again = function (e) { b.disabled = false; fail(e); };
var row = b.closest('.arow'), id = row ? row.getAttribute('data-id') : null, p = id ? findP(S.admin.products, id) : null;
if (a === 'sinc' || a === 'sdec') bumpStock(id, a === 'sinc' ? 1 : -1, row);
else if (a === 'active' && p) { b.disabled = true; saveP({ id: id, active: !p.active }, p.active ? '「' + p.name + '」を 休止にしました' : '「' + p.name + '」を 販売中にしました'); }
else if (a === 'edit' && p) openForm(p);
else if (a === 'new') openForm(null);
else if (a === 'del') deleteProduct(b);
else if (a === 'open') {
b.disabled = true;
api('adminSetOpen', S.pw, !S.admin.open).then(function (r) { S.admin.open = r.open; keep(); $('.toolbar').outerHTML = barHtml(); toast(r.open ? '注文の受付を はじめました' : '注文の受付を 止めました'); }).catch(again);
} else if (a === 'ostatus') {
b.disabled = true;
api('adminOrderStatus', S.pw, no, at('aria-pressed') === 'true' ? '未対応' : '済').then(function (r) {
S.admin.orders.forEach(function (o) { if (String(o.no) === String(r.no)) o.status = r.status; }); render();
}).catch(again);
} else if (a === 'reload') {
b.disabled = true;
api('adminData', S.pw).then(function (res) { S.admin = res; render(); toast('最新にしました'); }).catch(again);
} else if (a === 'csv') csvGo(b);
else if (a === 'csv-save') csvSave(true);
else if (a === 'more') {
b.disabled = true;
api('adminOrders', S.pw, S.admin.orders.length).then(function (r) {
var have = S.admin.orders.map(function (o) { return o.no; });
S.admin.orders = S.admin.orders.concat(r.orders.filter(function (o) { return have.indexOf(o.no) < 0; })); S.admin.more = r.more; render();
}).catch(again);
} else if (a === 'ocut') openCut(no);
else if (a === 'ocut-go') sent(b, api('adminOrderCancel', S.pw, no, $('#cut-back').checked), 'No.' + no + ' を 取り消しました');
else if (a === 'oback') sent(b, api('adminOrderBack', S.pw, no), 'No.' + no + ' を もとに もどしました');
else if (a === 'odel') {
if (at('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = '本当に 消す'; return; }
sent(b, api('adminOrderDelete', S.pw, no), 'No.' + no + ' を 消しました');
} else if (a === 'day-add') { $('#s-days').insertAdjacentHTML('beforeend', dayRow('')); $('#s-days .dayrow:last-child input').focus(); }
else if (a === 'day-del') { var dr = b.closest('.dayrow'); if (dr.parentNode.children.length > 1) dr.parentNode.removeChild(dr); else dr.outerHTML = dayRow(''); }
else if (a === 'save-lines') saveLines(b);
else if (a === 'tx-first') saveText(null);
else if (a === 'line-check') lineCheck(b);
else if (a === 'shop-on') sent(b, api('adminLineShopOn', S.pw, S.line && S.line.key), '登録しました。LINEを 見てね');
else if (a === 'shop-off') {
if (at('data-sure') !== '1') { b.setAttribute('data-sure', '1'); b.textContent = '本当に やめる'; return; }
sent(b, api('adminLineShopOff', S.pw, at('data-id')), 'お知らせを やめました');
}
else if (a === 'copy') copyText(at('data-target'));
else if (a === 'demo-go' && window.DEMO_GO) window.DEMO_GO(at('data-go'));
}
function change(el) { if (el.classList.contains('snum')) setStock(el); }
function submit(f) {
if (f.id === 'login-form') login($('#pw').value.trim());
else if (f.id === 'pform') saveProduct();
else if (f.id === 'txform') saveText($('#tx-in').value);
else if (f.hasAttribute('data-set')) saveSet(f);
}
return { lines: LINES, render: render, resize: resize, login: login, click: click, act: act, change: change, submit: submit };
};
