const projects=[
{id:'rps',tag:['INTERACTIVE SIMULATION','交互模拟'],title:['Rock–paper–scissors replicator dynamics','石头剪刀布：复制子动态'],subtitle:['Cyclic competition on the simplex','单纯形上的循环竞争'],text:["Players repeatedly choose rock, paper or scissors, and better-performing choices become more common. This simulation shows how the proportions of those choices change over time.", "一群人反复选择石头、布或剪刀，收益较好的选择会变得更普遍。模拟展示这三种选择所占的比例如何随时间变化。"],equation:'ẋᵢ = xᵢ [(Ax)ᵢ − xᵀAx]',credit:['Individual simulation · voluntary course presentation','个人模拟项目 · 自愿课程展示'],files:[['simulation.html','Open original simulation','打开原始模拟'],['rps-presentation.mp4','Presentation recording','展示录像']],embed:'simulation.html',video:'rps-presentation.mp4'},
{id:'market',tag:['GAME THEORY APPLICATION','博弈论应用'],title:['Market maker spread competition','做市商价差竞争'],subtitle:['Learning under asymmetric information','非对称信息下的学习'],text:['Our group project models competing market makers choosing narrow, medium or wide spreads while facing informed and noise traders. The tightest quote attracts order flow, creating a trade-off between winning trades and exposure to adverse selection. The report combines payoff analysis with repeated play, epsilon-greedy learning and regret matching, examining how adaptive behaviour changes profitability and competitive performance.','小组项目研究做市商在知情交易者和噪声交易者之间，如何选择窄、中、宽三档价差。最窄报价吸引订单流，因此获得交易与承担逆向选择风险之间存在权衡。论文结合收益分析、重复博弈、epsilon-greedy 学习和遗憾匹配，探讨适应行为如何影响盈利与竞争表现。'],equation:'E[Π(s)] = s − pᵢ',credit:['Group project · Rohan Rayani, Yuchen Wang, Chen Lin & Suweda Abdirahman','小组项目 · Rohan Rayani、Yuchen Wang、Chen Lin 与 Suweda Abdirahman'],files:[['market-making.pdf','Read group paper','阅读小组论文']],pdf:'market-making.pdf'},
{id:'norms',tag:['POPULATION GAMES','群体博弈'],title:['Dynamics of social norm evolution','社会规范的演化动态'],subtitle:['From individual revisions to collective conventions','从个体策略修正到群体规范'],text:['This paper develops a stochastic evolutionary model using independent revision clocks, then derives deterministic population dynamics and the best-response formulation. A two-population contract game compares equal and unequal agreements. The analysis identifies equilibria and their basins of attraction, showing how initial social conditions can sustain different conventions. A modified payoff allows agreement when an advantaged agent offers more generous terms than the other agent expects.','论文以独立的策略修正时钟构建随机演化模型，再推导确定性群体动态与最佳响应形式。双群体契约博弈比较平等与不平等契约，分析均衡及其吸引域，展示初始社会条件如何支持不同规范。修改后的收益设定允许优势群体提出比另一方预期更优厚的条件时达成契约。'],equation:'ẋᵖ ∈ mᵖBᵖ(x) − xᵖ',credit:['Individual paper · Yuchen Wang','个人论文 · Yuchen Wang'],files:[['social-norms.pdf','Read paper','阅读论文'],['social-norms-slides.pdf','Presentation slides','展示幻灯片'],['social-norms-presentation.mp4','Presentation recording','展示录像']],pdf:'social-norms.pdf',slides:'social-norms-slides.pdf',video:'social-norms-presentation.mp4'}];

const rpsSymbols = [
  [
    "How to read the simulation",
    "如何看懂模拟"
  ],
  [
    "xᵢ: the share choosing an option now. zᵢ: its average share over time. For example, 0.60 means 60%.",
    "xᵢ：现在选择某种策略的人所占比例。zᵢ：这个比例的时间平均。例如，0.60 就是 60%。"
  ],
  [
    "b: the cost of losing, with a win worth 1. T: elapsed simulation time.",
    "b：输一次的损失，赢一次的收益设为 1。T：已运行的模拟时间。"
  ],
  [
    "Inward spiral (b below 1): choices settle towards an equal mix—about one-third each. Outward spiral (b above 1): choices take turns dominating, with no fixed final split.",
    "向内旋转（b 小于 1）：三种选择逐渐趋于平衡，各约占三分之一。向外旋转（b 大于 1）：三种选择轮流占主导，没有固定的最终比例。"
  ],
  [
    "At b = 1, the shares keep cycling. These patterns assume all three choices are present and do not start exactly balanced.",
    "b 等于 1 时，比例持续循环。上述变化假设一开始三种选择都存在，而且不恰好均衡。"
  ]
];
let language='en';
function render(){const n=language==='en'?0:1;document.documentElement.lang=language==='en'?'en':'zh-CN';document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset[language]);document.querySelector('#language').textContent=n?'English':'中文';document.querySelector('#collection').innerHTML=projects.map(p=>`<article id="${p.id}"><div class="project-intro"><div><span class="tag">${p.tag[n]}</span><h3>${p.title[n]}</h3><p>${p.subtitle[n]}</p><div class="equation">${p.equation}</div><small>${p.credit[n]}</small></div><div class="description"><p>${p.text[n]}</p>${p.id==='rps'?`<h4>${rpsSymbols[0][n]}</h4>${rpsSymbols.slice(1).map(row=>`<p>${row[n]}</p>`).join('')}`:''}</div></div><div class="files"><h4>${n?'原始资料':'Original materials'}</h4><div class="links">${p.files.map(f=>`<a href="assets/${f[0]}" target="_blank" rel="noopener">${f[n+1]}</a>`).join('')}</div>${p.embed?`<details><summary>${n?'运行交互模拟':'Run the interactive simulation'}</summary><small>${n?'原始模拟保持英文；样式和公式依赖网络资源。':'The original simulation remains in English; styling and equations use online resources.'}</small><iframe loading="lazy" sandbox="allow-scripts" title="Rock paper scissors simulation" src="assets/${p.embed}"></iframe></details>`:''}${p.pdf?`<details><summary>${n?'在线阅读论文':'Read the paper here'}</summary><iframe loading="lazy" title="${p.title[n]} PDF" src="assets/${p.pdf}"></iframe></details>`:''}${p.slides?`<details><summary>${n?'查看幻灯片':'View the slides'}</summary><iframe loading="lazy" title="Presentation slides" src="assets/${p.slides}"></iframe></details>`:''}${p.video?`<details><summary>${n?'观看展示录像':'Watch the presentation'}</summary><video controls preload="none" playsinline src="assets/${p.video}">${n?'请使用上方链接打开视频。':'Use the link above to open the recording.'}</video></details>`:''}</div></article>`).join('')}
document.querySelector('#language').addEventListener('click',()=>{language=language==='en'?'zh':'en';render()});render();
