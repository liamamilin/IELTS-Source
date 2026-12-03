window.ExpressionJudgments = [
  {
    id: 'agreement-extent',
    question: 'school-behaviour',
    title: '同意的范围由哪条命题决定',
    scene: '提议只说「学校也应帮助学生养成良好行为」。你接受这条提议，同时认为家庭仍有责任。提议本身没有要求学校包办。',
    ask: '哪句话最准确地传达你对这条提议的态度？',
    options: [
      ['I mostly agree with this proposal.', 'mostly 让人预期你对提议的某一部分有保留。这里保留的是题目没有提出的另一条要求。'],
      ['I fully agree with this proposal.', '你接受这条提议所说的全部内容。家庭仍有责任，并不改变你对这条具体提议的赞同程度。']
    ],
    correct: 1,
    model: '先把整个主张拆出边界，再判断自己的保留是否落在边界里。fully 看是否完整达到，mostly 看大部分内容、情形或时段是否符合，highly 通常突出某种性质的强度。实际表达还要核对搭配。',
    transfer: {
      prompt: '新提议增加一条「学校也应统一规定学生在家里的行为」。你支持学校参与，但反对这条新增要求。先解释是什么变了，再用英文写一句立场。',
      check: '保留现在落在提议内容中，I mostly agree 可表达大体支持后接具体例外。若你认为新增条款足以让整项提议无法接受，也可以明确反对整项，说明你仍支持原来的窄主张。'
    },
    bridge: 'I fully agree 传达对所述提议的完整赞同。I mostly agree 给具体保留留出位置。highly competitive 突出竞争强度，highly agree 在普通雅思语境中生硬。'
  },
  {
    id: 'continuing-time',
    question: 'residence-length',
    title: '说清时间区间是否延续到现在',
    scene: '五年前你搬进这个街区，现在仍住在这里。面试官问你在目前的街区住了多久。',
    ask: '哪句话把五年和现在的关系说清楚了？',
    options: [
      ['I’ve lived here for five years.', '开始在过去，居住这件事延续到说话时。for five years 表示跨度。'],
      ['I lived in that neighbourhood for five years.', '这句话适合回顾一段已经结束的居住经历，听者会更可能以为你已经搬走。']
    ],
    correct: 0,
    model: '先在时间上标出搬入、搬出和现在，再选句型。区间还覆盖现在时，把过去的起点连到当下；区间已经结束时，按过去发生的完整事件来回顾。',
    transfer: {
      prompt: '你在原来的街区住过五年，上个月搬到了这里。分别说原来的居住时长和现在这里的时长。',
      check: '例如 I lived there for five years. I’ve lived here for a month. 原先的区间已结束，当前区间还在继续。'
    },
    bridge: 'I started living here five years ago 强调起点，I’ve lived here for five years 直接回答时长和持续状态。'
  },
  {
    id: 'percentage-comparison',
    question: 'museum-age',
    title: '先确定百分比变化的分母',
    scene: '调查中一种行为的参与率从 32% 上升至 40%。你想让读者知道两个参与率在同一张百分比图上的距离。',
    ask: '哪句直接表达这两个读数的间距？',
    options: [
      ['The rate rose by 8%.', '读者通常会把 8% 理解为以原值为基数的相对增幅。此处相对增幅其实是 25%。'],
      ['The rate rose by 8 percentage points.', '40 减 32 等于 8，百分比读数的绝对差用百分点表达。']
    ],
    correct: 1,
    model: '先问想比较的是比例本身移动了多少，还是原来那一项按比例扩张了多少。前者做减法，后者把差值除以原比例。两种说法各自对应一个明确问题。',
    transfer: {
      prompt: '参加率从 15% 到 18%。分别说它提高了多少个百分点、相对于起点提高了多少，并解释为什么结果不同。',
      check: '提高 3 个百分点。相对增幅为 3÷15＝20%。分母是原参与率 15%，因此这句和百分点回答的是不同问题。'
    },
    bridge: 'by three percentage points 描述读数的绝对差；by 20% 描述基于原值的相对增长。'
  },
  {
    id: 'observation-cause',
    question: 'vehicle-free-days',
    title: '把先后观察和成因断言分开',
    scene: '某街区限制车辆通行的当天，行人数量上升。当天还恰好是节日，旁边举办了集市。你只有这一天的数据。',
    ask: '哪句能准确表达材料支持的结论？',
    options: [
      ['More people walked through the area on the day of the restriction.', '这句话陈述了所观察到的时间和现象，保留了节日或集市可能产生影响的空间。'],
      ['The restriction caused the increase in pedestrian traffic.', '这句话把变化归因给限制措施。现有信息无法区分它与节日、集市的影响。']
    ],
    correct: 0,
    model: '用时间关系安排现象，用证据决定因果语气。要讲成因，至少要说明在可比较情况下去掉某个因素会怎样，或者还有什么观察能削弱替代解释。',
    transfer: {
      prompt: '你还观察到三个没有节日的限车周末，行人都比各自相似的普通周末多。请写一句现在可以更有依据地说的话，并指出仍可能影响比较的因素。',
      check: '可以说 The restriction appears to have contributed to the increase. 多组相似周末削弱了集市这一解释，天气、交通路线或其他活动仍可能影响结论。'
    },
    bridge: 'on the day of 表示时间重合；contributed to 表示起了作用，允许存在其他原因。'
  },
  {
    id: 'arranged-action',
    question: 'broken-lamp',
    title: '区分亲手完成和负责安排',
    scene: '台灯坏了。你预约社区维修站，带灯过去，一位志愿者找出了线路故障并完成修复。',
    ask: '你想强调是自己把维修安排好，哪句更合适？',
    options: [
      ['I repaired the lamp.', '听者通常会理解为你亲手完成了修理。在给定经历里，检测与修复是志愿者做的。'],
      ['I had the lamp repaired at a repair café.', '这句话把你放在安排维修的角色，执行者可以由下一句交代。']
    ],
    correct: 1,
    model: '先把角色分开：谁发起、谁动手、结果落在哪个对象。人在一句话里处于不同角色时，英语会改变句子的结构。选择结构之前先决定自己打算突出哪一个角色。',
    transfer: {
      prompt: '这一次，你自己更换台灯电线。志愿者只给你看了拆卸步骤。请写一句交代实际修理者的话，再写一句交代志愿者的作用。',
      check: '例如 I repaired the lamp myself. A volunteer showed me how to take it apart. 可以把动作拆开，分别给每个真实执行者。'
    },
    bridge: 'I had it repaired 表示由你安排；it was repaired 把焦点放到结果；I repaired it 则把你放到执行者的位置。'
  },
  {
    id: 'polite-action',
    question: 'delayed-train',
    title: '把礼貌写成清楚的请求',
    scene: '运输公司能核对班次和到达时间。你需要一份书面延误证明给招聘方，周五之前交。邮件前面已提供了日期和车次。',
    ask: '哪句让对方看完就知道要交付什么、什么时候交付？',
    options: [
      ['Could you send me written confirmation of the delay by Friday?', '对方可执行的动作、交付物与时间都明确，语气也给对方回应的空间。'],
      ['I hope you can deal with this as soon as possible.', '紧急性表达出来了，但 deal with this 没说明要调查、退款还是出具证明，时间也难以判断。']
    ],
    correct: 0,
    model: '先写出收件人可采取的动作与可用信息。礼貌程度是关系和语气的选择，具体程度来自你需要的结果。时间确实影响用途时再交代截止点。',
    transfer: {
      prompt: '改写给招聘方的信。你已经拿到延误证明，现在要请对方确认能否改在周五下午面试。',
      check: '例如 Could you let me know whether Friday afternoon would be possible for the interview? 谁来核实、做什么及时间都随收件人重设。'
    },
    bridge: 'Could you …? 可以提出礼貌的请求。written confirmation 与 by Friday 让请求具体。'
  },
  {
    id: 'bounded-claim',
    question: 'ecotourism',
    title: '把能成立的条件放进结论',
    scene: '一个保护区限制参观人数，门票收入用于修栈道并保护鸟巢。附近另一个地方也叫生态旅游，但没有人数限制，收入去向不清楚。',
    ask: '哪句话覆盖了你有依据的范围？',
    options: [
      ['Ecotourism always protects wildlife.', '这一断言涵盖了你提到的两个地方及更多情况。第二个地方并未满足保护机制的条件。'],
      ['Ecotourism can help protect wildlife when visitor numbers are limited and revenue funds conservation.', 'can 表示在条件满足时有这种可能，when 交代了支撑判断的条件。']
    ],
    correct: 1,
    model: '梳理从活动到结果的中间步骤，再问哪些步骤在其他地方也成立。如果保护收益依赖人数管控和实际资金去向，把两个条件保留在英文判断里，听者就知道你的论点能推到哪里。',
    transfer: {
      prompt: '一个园区确实将门票用于保护，但忽然取消了人数上限，游客踩踏增加。请用英文写出你会怎么收窄原来的观点。',
      check: '可说 Tourism revenue can support conservation, but unrestricted visitor numbers may damage the site. 资金作用仍可能成立；不能沿用原来的总体保护结论。'
    },
    bridge: 'can help 与 when 一起工作：前者给出可能性，后者说明它在什么条件下有依据。'
  },
  {
    id: 'change-or-endpoint',
    question: 'ac-rail-passengers-and-punctuality',
    title: '区分变化了多少与最后是多少',
    scene: '列车准点率从 2004 年的 92% 降到 2005 年的 89%。你现在要先报告 2005 年的结果。',
    ask: '哪句直接报告下降后的数值？',
    options: [
      ['Punctuality fell to 89%.', 'to 引出终点，89% 是下降后的实测比例。'],
      ['Punctuality fell by 89%.', 'by 引出变化幅度。这会让读者理解成它损失了原值的 89%，与表格不符。']
    ],
    correct: 0,
    model: '描述变化前先给数字标角色：起点、终点、差值。指出位置时用 to 或 from，指出差值时用 by。比例图还要判断差值的单位是百分点还是相对百分比。',
    transfer: {
      prompt: '之后准点率从 89% 回升到 96%。分别写一句强调终值、以及一句强调跨过了多大的间距。',
      check: 'It rose to 96%. It rose by seven percentage points. 若连写，可以说 It rose by seven percentage points to 96%。'
    },
    bridge: 'from 89% to 96% 给两个点，by seven percentage points 给它们之间的距离。'
  }
];
