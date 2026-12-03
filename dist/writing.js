window.Writing = (() => {
  const bank = [];
  const archive = (month) => ['IELTS Writing Practice · 月度回忆', 'https://ieltswritingpractice.app/recent-ielts-writing-questions/2026-' + month + '/'];
  const reddit = (slug) => ['Reddit · 考生分享', 'https://www.reddit.com/r/IELTS/comments/' + slug + '/'];
  const december = ['BandLadder · 12 月回忆汇编', 'https://bandladder.com/ielts-predictions/month/december-2026'];
  function essay(id, date, title, topic, prompt, source, plan, answer, evidence = '月度回忆') {
    bank.push({id, date, title, topic, prompt, source, plan, answer: answer.trim(), evidence, part: 'Task 2', kind: 'writing', minimum: 250});
  }
  function task(id, date, title, topic, prompt, source, plan, answer, options = {}) {
    bank.push({id, date, title, topic, prompt, source, plan, answer: answer.trim(), part: 'Task 1', kind: 'writing', minimum: 150, ...options});
  }

  essay('driving-age', '2026-07', '提高最低驾驶年龄', '交通', 'Some people believe that raising the minimum legal age for driving cars and motorbikes would do more to improve road safety than any other measure. How far do you agree?', archive('07'), ['承认限制新手上路可能降低部分风险', '对比循序上路、道路设计和执法', '强调哪项措施更值得优先'], `
Raising the minimum age for driving could prevent some crashes, particularly where teenagers can obtain a licence after very little supervised practice. However, I disagree that an age increase is the most effective route to safer roads. A system that limits inexperienced drivers' exposure to risk, combined with improvements to road design, is likely to do more.

There is a reasonable case for a higher age limit. Younger drivers tend to have less experience judging speed and distance, and passengers of a similar age may distract them. If people must wait an extra year to ride a motorbike or drive alone, some of the most vulnerable trips may never take place. The difficulty is that a delayed start does not by itself teach people to recognise hazards. Someone who first drives at nineteen may still panic when a pedestrian steps into the road. A graduated licence, which allows supervised practice before permitting solo driving at night, addresses that weakness more directly.

Age restrictions also affect only a small share of road users. Lower speed limits around schools, properly designed crossings and consistent enforcement of drink-driving laws protect pedestrians and cyclists from dangerous drivers of all ages. These measures can also improve safety for people who rely on motorcycles or cars to reach work, especially in areas with limited public transport. For example, a raised pedestrian crossing near a school makes drivers slow down even when no police officer is present.

In short, the minimum driving age is one useful lever, but it should sit within a wider strategy. Priority should go to training and street design because both reduce risk even after drivers have passed their test.
`);

  essay('work-hours', '2026-07', '限制工作时长', '工作', 'A number of countries have put a legal ceiling on employees’ working hours. Why have they done so, and is the change mainly beneficial or harmful?', archive('07'), ['说明过劳的健康与安全成本', '讨论用工弹性与加班收入', '提出例外与执行的条件'], `
Some governments have introduced limits on working hours because employees often have little power to refuse overtime and because exhaustion creates costs for society. In my view, these laws are generally beneficial, provided that they are enforced and allow narrowly defined exceptions.

One reason for regulation is the imbalance of bargaining power in the workplace. An employee who needs a stable income may feel unable to turn down extra shifts, especially if promotion depends on being available at short notice. Over time, long hours can leave workers with too little sleep or time to care for their families. There is also a public safety argument. A tired delivery driver or hospital worker may make an error that harms someone else, so the effects extend beyond the employee and employer.

A well-designed limit gives staff predictable time to recover and makes companies plan their workloads more realistically. Consider a warehouse where the same staff routinely work late to meet seasonal demand. A clear ceiling encourages managers to hire temporary workers or adjust dispatch schedules. Admittedly, some employees welcome overtime pay, and a rigid rule may be difficult to apply during an emergency or in a small business. These concerns can be addressed by averaging hours over a limited period, paying a premium for exceptional overtime and recording it accurately. Employers should also be prevented from treating unpaid work at home as a way around the law.

Overall, limits on working hours tackle a problem that individuals cannot always solve through negotiation. Their benefits in health and safety outweigh the loss of flexibility when exceptions are transparent and rare.
`);

  essay('younger-older-contact', '2026-08', '年轻人与老年人交流减少', '社会', 'Young people in many places have less contact with older generations than in the past. What explains this decline, and what could encourage more interaction?', archive('08'), ['从分居与日程解释自然接触减少', '提出低门槛、经常性的共同活动', '说明怎样让双方都有收获'], `
In many countries, young and old people spend less time together than they once did. The trend is partly a consequence of people living in different places and following different routines. It could be reversed by creating regular settings in which the generations have a practical reason to cooperate.

The most obvious change is that employment and education increasingly draw young adults away from their families. A graduate who moves to a large city may speak to grandparents by phone but miss the everyday contact that comes from sharing meals or running errands together. Even when generations live nearby, their schedules may barely overlap. Younger people often spend their evenings with colleagues or online, while some older adults are reluctant to travel after dark. The resulting separation owes as much to convenience as to differences in attitudes.

Schools and community organisations could respond by arranging activities that benefit both sides. For example, a library could run a weekly session where teenagers help older visitors use online services and older visitors share local history for a school project. Meeting repeatedly would give participants time to develop trust and move beyond polite small talk. Local councils could also improve transport to shared spaces and choose daytime activities where possible. A well-equipped community centre will have little impact if reaching it requires two buses or if its events take place during school hours.

In conclusion, less interaction between generations largely reflects changes in where people live and how they spend their time. Making intergenerational activities accessible, purposeful and regular would give both age groups a reason to keep coming back.
`);

  essay('flight-car-limits', '2026-08', '限制非必要航班还是用车', '环境', 'Some people argue that action on transport pollution should focus on optional flights, such as holiday trips, instead of restricting car use. To what extent do you agree?', archive('08'), ['承认长途飞行单次排放高', '区分有替代方案的日常用车和无替代人群', '提出并行政策及公平条件'], `
Leisure flights are a reasonable target for transport policy because a single long journey can have a substantial environmental impact. Nevertheless, I only partly agree that reducing unnecessary flying should take precedence over limiting car use. The most effective approach depends on which trips can realistically be replaced.

There are good reasons to address air travel. Many people fly several times a year for holidays or short breaks, and increasingly cheap tickets make such trips seem routine. A levy that rises with the number of flights a person takes would place more of the cost on frequent travellers than on someone making an occasional family visit. In places served by fast rail, governments could also make trains a practical alternative by improving ticket integration and reliability. These measures would encourage travellers to reconsider discretionary flights without requiring them to give up all long-distance travel.

However, widespread car use creates problems that flight policy cannot solve, including roadside pollution and congestion. In dense cities, residents may drive a short distance simply because parking is cheap or buses are slow. Reliable public transport and safe cycle routes can reduce these trips while making streets easier to use. By contrast, a broad driving charge could be unfair in rural districts where people have no practical substitute for a car. Urban restrictions should therefore be paired with better alternatives, and their design should reflect local conditions.

In conclusion, optional flights deserve closer attention, especially where frequent travellers have other choices. At the same time, policies that replace avoidable car journeys can bring immediate local benefits. Both proposals are worthwhile when they target trips people can reasonably change.
`);

  essay('language-class-size', '2026-09', '语言班的班级规模', '教育', 'Some people favour teaching languages in small groups. Others say the number of learners in a class makes little difference. Discuss both views and state your opinion.', archive('09'), ['小班提供更多开口和纠错机会', '大班可靠分组与任务设计弥补', '按学习目标判断班额的重要性'], `
Class size is often treated as a reliable measure of language teaching quality. Some learners prefer small groups, whereas others argue that the number of students matters little. I believe size makes a meaningful difference where spoken interaction and individual feedback are priorities, though a well-organised large class can still be effective.

In a small group, each student usually has more time to speak and ask questions. This is particularly valuable for beginners, who may struggle to identify the cause of a misunderstanding on their own. A teacher working with eight students can hear each learner pronounce a new word, observe their difficulties and offer targeted feedback. In a class of thirty, even a capable teacher may only have time to correct a handful of errors. Smaller groups can also make hesitant students feel more comfortable participating.

On the other hand, certain activities do not depend heavily on the ratio of teachers to students. A clear explanation of a grammatical pattern can reach thirty learners as easily as ten. Large classes can also offer a wider range of conversation partners. If students work in pairs and rotate regularly, they may spend more time speaking than learners in a small class dominated by the teacher. The quality of the task and the teacher's ability to supervise it are therefore important. Large groups can work well when feedback is built into the lesson through peer review, recording or short individual check-ins.

Overall, class size is one factor among several. I would prioritise small groups for learners who need frequent correction and speaking practice, while using carefully designed larger lessons for shared explanations and structured group work.
`);

  essay('newsprint', '2026-09-12', '为什么新闻读者选择报纸', '媒体', 'Why do some people still prefer printed newspapers as a source of news when they can follow news through other forms of media?', reddit('1we9bo2/i_took_my_test_today_and_i_dont_know_how_to_feel'), ['说明阅读节奏与版面带来的好处', '讨论编辑筛选和稳定订阅习惯', '承认即时新闻有别的渠道'], `
Despite the convenience of digital news, some readers still choose a printed newspaper. Their preference can be explained by the way print shapes attention and by the value they place on a familiar editorial selection.

A newspaper offers a contained reading experience. Readers can move from the front page to local coverage or the opinion section without being interrupted by notifications, suggested videos or continually updated headlines. They can also see how much space editors give to different stories, which helps them judge what is worth reading in detail. Someone taking a train to work, for instance, may find it easier to finish an investigation in print than to read the same piece on a phone where messages arrive every few minutes. In this sense, print serves a different purpose from an app designed to deliver news the moment it happens.

Another reason is habit reinforced by perceived reliability. A reader who has subscribed to a local paper for years may recognise its reporters, know how to find corrections and trust its knowledge of the area. Local developments, such as a change to a bus route or a council decision, may also be easier to follow in a single edition than across several online feeds. These advantages do not guarantee the accuracy of a printed story, and reputable digital outlets offer many of the same benefits. Nevertheless, an established title gives readers a consistent point of reference, particularly when online sources vary greatly in quality.

In summary, people who choose newspapers often value an uninterrupted format and a familiar editorial judgment. Instant access suits breaking news, while a printed edition can appeal to those who prefer to read a selected set of stories at their own pace.
`, '考生回忆 · 题意不完整');

  essay('school-behaviour', '2026-10-08', '学校也应培养良好行为吗', '教育', 'Schools are expected to teach academic subjects. Should they also take responsibility for helping students develop good behaviour? Explain how far you agree.', reddit('1x1na8j/just_got_my_ielts_results'), ['界定学校能够训练的公共行为', '承认家庭承担的责任与分工', '结合课堂例子说明怎样做'], `
Schools are primarily responsible for academic instruction, but they also bring children together in a setting where their behaviour affects others. I agree that helping students develop considerate and responsible habits belongs within a school's role, as long as this work supports learning and respects the part played by families.

A classroom offers opportunities to practise behaviour that children cannot learn from a textbook alone. Students have to share materials, listen to people whose views differ and recover from disagreements. Teachers are in a position to model how these situations should be handled. For instance, during a group science project they can teach students to allocate roles, explain disagreements using evidence and respond politely to criticism. If these habits are taught explicitly, students spend less time resolving avoidable conflicts and have more time for subject learning.

Families should still have the central role in deciding which traditions and personal values to pass on. Schools serve children from diverse backgrounds, so teachers should concentrate on standards that everyone needs in a shared environment, such as honesty, punctuality and respect. Trying to police every aspect of a student's life would be impractical and could create conflict with parents. A better approach is to explain expectations, enforce them consistently and contact families when a problem persists. This lets adults work together without making schools responsible for decisions outside their reach.

In conclusion, good behaviour and academic achievement support one another. Schools should teach the habits that allow a group to learn together and cooperate with families when further guidance is needed. That is a realistic extension of their educational role.
`, '考生回忆 · 考试日期');

  essay('who-can-make-art', '2026-10', '人人都能创作艺术吗', '文化', 'Some people think anyone can create art, while others reserve the term for work made by people with unusual talent. Discuss both positions and give your own view.', archive('10'), ['解释大众创作的价值', '承认技艺和专业判断的门槛', '区分创作资格与成果质量'], `
The increasing ease of making and sharing creative work has revived an old debate: can anyone make art, or does the term apply only to the work of exceptionally talented people? I believe anyone can create art, although the quality of the outcome depends on skills that take time to develop.

Those who defend a broad definition point out that art is a form of communication. A teenager who uses a few photographs and a short poem to capture the experience of moving house can express an idea even without advanced technique. The work may be uneven, yet it still has an intentional form and can affect an audience. An inclusive definition also encourages experimentation. Many people discover a talent for drawing or music only after they have had the chance to practise in a supportive environment.

The narrower view has some force when it is applied to professional standards. Artists who can control colour, sound or language with precision can produce effects that beginners cannot reliably achieve. A composer may, for example, use changes in rhythm to sustain tension over a long piece, a task that calls for an ear trained by years of listening and practice. Audiences are entitled to distinguish between a first attempt and a carefully realised work. However, this distinction concerns accomplishment, and denying less polished work the name of art would exclude much that is meaningful to its makers and viewers.

In my view, artistic creation is open to everyone. Recognition and excellence are harder to achieve, and professional standards can coexist with a definition that gives newcomers room to develop.
`);

  essay('instant-services', '2026-11', '即时服务与耐心', '科技', 'More people now expect products, services and information to be available almost immediately. Why has this expectation grown? Is it a positive or negative change overall?', archive('11'), ['移动支付与即时反馈改变预期', '用医疗或公共服务说明效率收益', '说明哪些决定需要保留等待时间'], `
People increasingly expect to receive goods, information and services as soon as they ask for them. Digital systems have made quick responses routine, and competition among businesses has raised expectations further. I see the trend as broadly positive when speed removes pointless delays, although it can be harmful when it becomes the main measure of quality.

Several developments explain the change. A customer can pay for a purchase on a phone, track an order and see its estimated arrival without speaking to anyone. The same person can open a banking app late at night and make a transfer that once required a visit to a branch. Such experiences train people to expect immediate action in other settings. Companies reinforce the expectation by advertising delivery within hours or offering refunds for delays, making speed a feature customers can compare before buying.

There are clear benefits. Fast access to a medical result or an emergency travel update can save time and allow people to make better decisions. Reducing the wait for routine government documents can also help people who cannot easily take time off work. The gains become less clear when a task needs reflection. For example, a news organisation that values being first above checking its information may publish a misleading headline. Similarly, constantly promising rapid delivery can put delivery workers under pressure to take risks. Service providers should distinguish between steps that can be automated safely and those that require a person to check the outcome.

Overall, higher expectations of speed have improved many everyday experiences. The challenge is to retain time for judgment wherever accuracy, safety or fair treatment matters.
`);

  essay('elite-sport-facilities', '2026-12-01', '公共资金与精英运动场馆', '体育', 'Some governments fund specialist training venues for elite athletes and do not open them to the general public. Do you regard this as a positive or negative development?', reddit('1y9h6df/its_finally_over_and_i_am_satisfied_with_the_result'), ['承认专业设备和训练环境的必要性', '比较排他使用的机会成本', '提出分时共享与基层通道'], `
Governments sometimes build specialist facilities that only elite athletes can use. Dedicated training space can help competitors prepare safely for major events, but I view permanent exclusion of the public as largely negative, especially where recreational facilities are scarce.

Top athletes have legitimate needs that ordinary sports centres cannot always meet. A national cycling team, for instance, needs uninterrupted access to a velodrome and may rely on equipment that only trained staff can supervise. Allowing visitors into the middle of a training session could increase the risk of accidents and make a programme harder to run. Some concentration of resources is also sensible when a facility is too expensive for each local club to provide separately. These arguments justify reserving certain areas and times for professional athletes.

The problem arises when specialised access becomes a blanket rule. Taxpayers can reasonably expect public investment to support wider opportunities, especially if local schools and community clubs lack safe places to train. Excluding them can also weaken the pathway into elite sport: talented young people who cannot afford private facilities may never develop the skills needed to qualify for a national programme. A better arrangement would protect athletes' scheduled sessions while opening appropriate sections of a venue at other times. Junior coaching sessions or supervised community bookings could extend access without interfering with performance training. Where equipment genuinely cannot be shared, the venue could still offer outreach programmes or subsidised places for developing athletes.

In conclusion, elite athletes need reliable, well-equipped training spaces. Nevertheless, an entirely closed facility is difficult to justify when public money could produce both competitive results and broader participation through limited, planned access.
`, '考生回忆 · 公开报告日');

  essay('manager-pay', '2026-12-01', '高管与员工的薪酬差距', '工作', 'Senior managers are often paid much more than other employees. To what extent do you agree that this pay gap is a good thing?', december, ['承认责任与人才稀缺可说明部分差距', '区分可解释的差距与缺乏约束的高薪', '提出透明薪酬和长期考核'], `
Senior managers often receive salaries far above those of other employees. Some difference in pay is justified by the decisions managers make and the skills required to do their jobs. However, I only partly agree that a large gap benefits an organisation, since its value depends on how pay is set and what it rewards.

A senior manager may be responsible for thousands of jobs and for decisions that affect an organisation for years. A hospital director, for example, has to balance clinical priorities, budgets and staff shortages, often with incomplete information. Paying a competitive salary can help an employer attract candidates with experience in handling such problems. It can also give employees a reason to pursue more demanding roles. A clear salary difference is therefore reasonable when managers carry greater responsibility and their performance is fairly assessed.

A very large gap, by contrast, can undermine trust when workers see little connection between executive pay and results. If a company awards substantial bonuses while freezing the pay of staff who delivered a successful project, workers may conclude that their contribution has been overlooked. The organisation may then face higher turnover and find it harder to retain experienced people. One solution is to make the criteria for senior pay transparent and base a meaningful share of it on long-term outcomes, such as customer retention and staff development. Profit is important, but rewarding it alone may encourage managers to cut training or maintenance to improve a single year's figures.

In conclusion, higher management pay can be justified, but a wide gap is beneficial only if it reflects sustained performance and recognises the role played by the rest of the workforce.
`, '第三方汇编 · 记录日');

  essay('annual-licences', '2026-12-01', '驾照是否应每年续期', '交通', 'It has been suggested that making drivers renew their licences every year would improve road safety. How far do you agree?', reddit('1y9izfg/got_what_i_wanted_for_my_applications'), ['区分行政续期与能力检查', '讨论风险分层和资源分配', '提出能直接影响道路风险的措施'], `
Annual renewal of driving licences has been proposed as a way to make roads safer. I agree that more frequent checks could help in particular cases, but I disagree with requiring every driver to renew a licence each year. A blanket rule would create substantial administrative work while doing little to identify the people most likely to cause a crash.

The effect of renewal depends on what it involves. If drivers simply submit a form and pay a fee, the process gives authorities a chance to update contact details but tells them almost nothing about a person's ability to drive. If every renewal includes a practical test, the system could catch some deteriorating skills, yet it would also require large numbers of examiners. That could lengthen waiting times for new drivers or for motorists who need a test for a specific reason. People in remote areas would face additional travel costs even if their driving records were excellent.

Targeted checks would make better use of these resources. Drivers with repeated serious offences could be required to complete training and demonstrate safe driving before regaining a full licence. An eyesight check could be requested when a medical condition makes it relevant. At the same time, predictable enforcement of speed limits and improvements to dangerous junctions would reduce risks on ordinary journeys, including those involving drivers with recently renewed licences. Such measures address both the behaviour of individuals and the conditions in which mistakes happen.

In conclusion, licensing should allow authorities to respond when there is evidence of a safety problem. Annual renewal for everyone is a blunt measure, and targeted assessment combined with safer streets would be more effective.
`, '考生回忆 · 公开报告日');

  task('shopping-sales', '2026-07-12', '线上零售销售额', '消费', 'The table shows online sales in four retail sectors in a country in 2015 and 2025. Report the main features and make relevant comparisons.', ['Langujet · 7 月题目汇编', 'https://langujet.com/ielts-recent-questions/july-2026/'], ['找出销售额最高与增幅最大的行业', '比较书籍和食品起点与终点'], `
The table compares online sales in four retail sectors in an unspecified country in 2015 and 2025. Sales are shown in millions of dollars.

Overall, all four sectors recorded higher sales in the later year. Electronics remained the largest category, while food showed the greatest increase in absolute terms and moved above books. Books had the smallest gain.

Electronics sales rose from 120 million dollars in 2015 to 210 million in 2025, an increase of 90 million. Clothing ranked second in both years. Its online sales more than doubled, rising from 75 million to 165 million. The gap between clothing and electronics was therefore the same in both years, at 45 million dollars.

The two smaller categories developed differently. Book sales grew by 16 million dollars, from 54 million to 70 million. Food began at just 18 million, a third of the figure for books. By 2025 it had climbed to 112 million, an increase of 94 million and 42 million more than books.
`, {evidence: '图表改编 · 报告所列日期', chart: {headers: ['行业', '2015 · $m', '2025 · $m'], rows: [['Electronics',120,210],['Clothing',75,165],['Books',54,70],['Food',18,112]]}});

  task('museum-season', '2026-08', '博物馆夏冬入馆人数', '文化', 'The figures below compare the average number of people entering a museum at six times of day in summer and winter. Summarise the main patterns.', archive('08'), ['先比较全日季节差异和共同峰值', '再对比峰值差与下午收窄'], `
The table compares average visitor numbers at a museum at two-hour intervals between 9 a.m. and 7 p.m. in summer and winter.

Overall, there are more visitors in summer than in winter at every time shown, and both seasons reach their highest figure at 1 p.m. The gap is most pronounced around midday and is much smaller in the evening.

In summer, the figure rises sharply from 180 at 9 a.m. to 610 at 11 a.m. It then reaches a peak of 800 at 1 p.m., before dropping to 530 at 3 p.m. By 7 p.m. the number has fallen to 65, roughly a twelfth of its midday level.

The winter numbers follow a similar pattern at a lower level. The count begins at 90 and rises to 250 at 11 a.m. and 340 at 1 p.m. The difference between the seasons is 460 at the peak, compared with 290 at 3 p.m. By 7 p.m. only 30 visitors enter in winter, leaving a difference of 35.
`, {evidence:'图表改编 · 月度回忆', chart:{headers:['Time','Summer · visitors','Winter · visitors'],rows:[['09:00',180,90],['11:00',610,250],['13:00',800,340],['15:00',530,240],['17:00',290,120],['19:00',65,30]]}});

  task('museum-age', '2026-09-28', '不同年龄段的博物馆到访率', '文化', 'The data give the percentage of people in three age groups who went to a museum at least annually between 1980 and 2010. Describe the main changes and compare the groups.', archive('09'), ['概述三组走势', '找出领先组和变化最大的组', '用百分点比较首尾'], `
The table gives the proportion of people in three age groups who visited a museum at least once per year in 1980, 1990, 2000 and 2010.

Overall, attendance increased in each age group. People aged 35 to 54 recorded the highest rate throughout, while the group aged 55 and over made the biggest gain. The group aged 18 to 34 was the only one whose rate declined in the final decade.

The middle group stood at 37% in 1980. Its figure rose steadily to 43% in 1990 and 50% in 2000, before reaching 56% in 2010. In the youngest group, the share started at 31% and increased to 48% in 2000, only two percentage points below the middle group. It then slipped to 45% by the end of the period.

The oldest group was least likely to visit throughout. Its attendance rate nevertheless more than doubled from 18% to 39%. As a result, the difference between the youngest and oldest groups fell from 13 percentage points to six.
`, {evidence:'图表改编 · 有日期的回忆', chart:{headers:['Age','1980','1990','2000','2010'],rows:[['18–34','31%','38%','48%','45%'],['35–54','37%','43%','50%','56%'],['55+','18%','24%','32%','39%']]}});

  task('museum-layout', '2026-10-08', '博物馆改造前后', '文化', 'The layout below compares the same museum before and after redevelopment. Describe the main changes and identify features that stayed in place.', reddit('1x1na8j/just_got_my_ielts_results'), ['概述功能和动线变化', '按北侧和入口侧组织细节'], `
The table sets out the changes to a museum's layout following redevelopment. It identifies the uses of six areas before and after the work.

Overall, the museum gained space for temporary displays and visitor services, while the main exhibition gallery and the position of the entrance remained the same. Most changes involved converting existing areas to new uses.

Before redevelopment, the northern part of the museum contained a permanent gallery on the western side and storage rooms on the eastern side. The gallery was retained, but the storage area was converted into a temporary exhibition room. At the centre of the building, the original stairs were kept and a lift was installed alongside them, providing another way to reach the upper floor.

At the southern end, visitors still enter through the same doors. The ticket counter that previously occupied the space to the left of the entrance moved into the entrance lobby, leaving room for a café. The former shop on the opposite side was replaced by a combined shop and information desk.
`, {evidence:'布局改编 · 考生回忆', chart:{headers:['Position','Before','After'],rows:[['North-west','Permanent gallery','Permanent gallery'],['North-east','Storage','Temporary gallery'],['Centre','Stairs','Stairs + lift'],['South lobby','Entrance','Entrance + ticket counter'],['South-west','Ticket counter','Café'],['South-east','Shop','Shop + information desk']]}});

  task('delayed-train', '2026-11-03', '火车晚点影响面试', '工作', 'Your train was delayed while you were travelling to a job interview. Write to the rail company. Explain your journey and the delay, describe its effect on the interview, and say what you would like the company to do.', reddit('1xn5spz/very_happy_with_my_ielts_general_results'), ['开头交代来信目的与车次', '说明时间线和实际影响', '提出可执行的诉求'], `
Dear Sir or Madam,

I am writing to request confirmation of a delay to the 8:15 service from Westford to Leeds on 2 November and to enquire about compensation for the journey.

The train was due to arrive at 9:05, which would have given me nearly an hour to reach a ten o'clock job interview. However, we stopped outside Leeds for more than fifty minutes, and the service did not reach the station until 10:02. I contacted the company interviewing me as soon as it became clear that I could not arrive on time.

The interview panel had another appointment immediately afterwards. They rearranged my interview for the following week, but I had to take an additional morning off work and buy another rail ticket for the new date.

Could you please send me written confirmation of the delay so I can provide it to the employer? I would also appreciate advice on claiming a partial refund. My booking reference is WF6274, and I can provide a copy of the ticket if needed.

Yours faithfully,
Jordan Lee
`, {evidence:'考生回忆 · 公开报告日', module:'G 类书信'});

  task('retail-table', '2026-12-01', '网店与百货公司的经营对比', '消费', 'The table compares online retail platforms and department-store chains in a country in one year. Summarise the key differences in business numbers, revenue and average order value.', reddit('1y9izfg/got_what_i_wanted_for_my_applications'), ['概述渠道在总收入和客单价上的反差', '比较订单量并用少量数字支撑'], `
The table compares online retail platforms and department-store chains in terms of their number, annual revenue, order volume and average order value in a single country.

Overall, there were more online platforms than department-store chains, and online retailers together handled substantially more purchases and earned more revenue. However, spending per order was higher in department stores.

There were 32 online platforms in the table, compared with 12 department-store chains. Online retail generated 840 million dollars in annual revenue, exceeding the figure for the department-store sector by 240 million. The difference was more marked in the volume of transactions. Online platforms processed 14 million orders, nearly two and a half times the six million recorded by department stores.

The pattern was reversed for the average amount spent on each purchase. Department-store transactions averaged 100 dollars, whereas online shoppers spent 60 dollars per order. As a result, although online retailers handled well over twice as many transactions, their total revenue was only 40% higher than that of the traditional stores.
`, {evidence:'图表改编 · 公开报告日', chart:{headers:['Measure','Online platforms','Department-store chains'],rows:[['Businesses',32,12],['Revenue · $m',840,600],['Orders · million',14,6],['Average order · $',60,100]]}});

  essay('breadth-at-university', '2026-12-02', '大学应要求学生跨学科选课吗', '教育', 'Universities should make students take at least some courses outside their main field. To what extent do you agree?', december, ['给出适度必修的立场', '用跨学科任务说明迁移价值', '处理专业课时间和课程相关性'], `
Universities increasingly have to decide how much of a degree should be devoted to a single subject. I agree that students should normally take at least one course outside their main field, as long as the requirement is flexible and leaves enough time for advanced study in the discipline they chose.

A carefully selected course can supply skills that students are unlikely to acquire from their main programme alone. An engineering student taking a public policy class, for example, may learn how communities weigh the costs and benefits of transport projects. That experience can help the student explain technical decisions to people who do not share the same training. The benefit also works in the other direction. A history student who studies elementary statistics may become more confident about evaluating figures in historical sources and distinguishing an isolated example from a broader pattern.

However, an extensive requirement could leave less time for essential work. Students on some professional degrees already have laboratory sessions, placements and exams scheduled tightly across the year. Asking them to complete several unrelated modules could produce superficial engagement and place extra demands on students who have to work alongside their studies. A more sensible policy would allow departments to offer a short menu of complementary subjects or recognise a project supervised by staff from two disciplines. Assessment could then ask students to apply the new material to a real question in their own field.

In conclusion, a modest breadth requirement can help students use what they know in unfamiliar settings. Universities should give students meaningful choices and keep the requirement small enough to protect depth in their chosen subject.
`, '第三方汇编 · 记录日');

  task('solar-water', '2026-08-23', '太阳能净水流程', '环境', 'The stages below show how a small solar-powered system treats water and supplies it to users. Describe the main stages of the process.', ['Langujet · 8 月题目汇编', 'https://langujet.com/ielts-recent-questions/august-2026/'], ['先概述两条线路，电力与水', '按顺序说明抽水、过滤、储存和分发'], `
The table describes a system that uses solar energy to pump water and make it available for drinking. It includes a supply of electricity, a series of water treatment stages and an outlet for users.

Overall, sunlight is converted into electricity, which powers the pump that draws water from a well. The water is then filtered and held in a raised tank before it is supplied to users by gravity.

At the beginning of the process, a solar panel receives sunlight and generates electricity. This output is managed by a controller, which supplies power to a pump located inside the well. When operating, the pump draws untreated water upwards through a pipe leading out of the well.

Next, the water passes through a sediment filter that removes larger particles. It then goes through a second, finer treatment stage before entering the storage tank. The tank is positioned above the tap, so the treated water can flow to the outlet without a second pump. Users can then collect the water in their own containers.
`, {evidence:'流程改编 · 有日期的回忆', chart:{headers:['Stage','Equipment','Function'],rows:[['1','Solar panel and controller','Provide electricity to pump'],['2','Pump in well','Raise untreated water'],['3','Sediment filter','Remove larger particles'],['4','Fine filter','Treat the water further'],['5','Raised tank','Store treated water'],['6','Tap','Dispense water by gravity']]}});

  task('silk-workers', '2026-11-19', '英格兰和威尔士丝织业', '工作', 'The table compares the number of silk factories and the size of their workforces in England and Wales on four dates between 1851 and 1901. Report the main features.', archive('11'), ['指出工厂数先升后降而员工持续减少', '用首尾和峰值比较'], `
The table compares the number of silk factories in England and Wales with their total workforce in four years from 1851 to 1901.

Overall, the workforce fell steadily throughout the period, while the number of factories first increased and then declined. By the end of the period there were fewer mills and fewer employees than at the start. The average number of workers per factory also decreased substantially.

In 1851, 280 mills employed 49,000 workers. Ten years later there were 420 factories, the highest total in the table, although employment had fallen to 44,000. This meant that the average factory had about 105 employees in 1861, compared with 175 a decade earlier.

Both figures went down over the rest of the period. In 1881 there were 335 factories with 28,000 workers. By 1901 the number of mills had fallen by a further 75 to 260, and the workforce had dropped to 17,000. The average size of a factory was then about 65 workers, less than half its 1851 level.
`, {evidence:'图表改编 · 有日期的回忆', chart:{headers:['Year','Silk factories','Employees'],rows:[[1851,280,'49,000'],[1861,420,'44,000'],[1881,335,'28,000'],[1901,260,'17,000']]}});


  essay('adult-literacy-barriers', '2026-12-02', '成人读写困难及政府对策', '教育',
    'Some adults still struggle to read and write. What disadvantages can they face, and what could governments do to improve their situation?',
    reddit('1yb4paj/happy_with_what_i_got'),
    ['分别说明工作机会和公共服务的门槛', '把课程可及性与公共信息简化配对', '给出成人能持续参加的具体条件'], `
Adults with limited literacy often lose opportunities because routine tasks assume they can understand and produce written information. Governments can help by making practical tuition accessible and by making essential services easier to use while people develop those skills.

One disadvantage concerns work. A capable employee may be able to repair equipment or deal with customers but still miss a promotion if applying requires a long online form or a written assessment. Limited literacy can also make routine public services harder to navigate. Someone who cannot understand a letter from a hospital may miss an appointment, while a tenant who struggles to read a contract may find it difficult to check what a landlord has agreed to do. Asking relatives for help can be a reasonable short-term response, but it leaves adults dependent on somebody else's time and may require them to share personal information.

Publicly funded classes could address these barriers if they are designed around adult life. Lessons at libraries or community centres can use real materials such as work rotas, labels and application forms. Offering classes outside working hours, providing childcare and keeping enrolment confidential would make attendance easier for people who might otherwise stay away. The government should also ensure that essential notices use plain language and that users can reach a person by phone or in person. Those options would help residents deal with urgent issues while classes build longer-term independence.

In conclusion, literacy support can improve both employment prospects and access to services. Practical lessons and more accessible public information would give adults help now and a greater ability to manage written tasks on their own later.
`, '考生自述 · 公开分享日');

  essay('commercial-space-tourism', '2026-12-02', '商业太空旅游是积极发展吗', '科技',
    'Commercial companies are beginning to offer trips into space for private customers. Do you consider this a positive or negative development?',
    reddit('1ya98ci/got_my_results_in_less_than_30_hours_messed_up'),
    ['承认商业需求可能支持工程创新', '衡量排放和公共机会成本', '给出当前条件下的总体判断'], `
Private companies have begun offering customers the opportunity to travel beyond the Earth. Such trips could support some useful engineering advances, but I consider the expansion of space tourism mainly negative at present because its benefits are narrowly shared and its wider costs are difficult to justify.

There is a case for allowing the industry to develop. If companies can sell flights, they have an additional source of money for improving launch systems and training engineers. A system that can be used repeatedly may eventually be less expensive than one that needs to be rebuilt after every launch. Some technical advances could in time support projects with a public purpose, such as carrying research instruments. The difficulty is that the needs of leisure passengers and those of scientists are often different. A brief tourist flight does not automatically lead to better scientific equipment or cheaper access for universities.

The costs are more immediate. Launches require substantial energy, and regular tourist flights would add to the environmental effects of an activity from which very few people currently benefit. In addition, local authorities may be expected to provide infrastructure or emergency services near launch sites. If taxpayers are asked to carry part of the cost, it is reasonable to ask what they gain in return. Public investment would be easier to defend where it supports clearly defined aims such as monitoring forests, improving communications or conducting research.

Overall, commercial passenger flights are an impressive technical achievement, but making them a regular entertainment product is hard to justify under current conditions. A stronger case would require demonstrably lower environmental costs and wider benefits beyond the people who can afford a ticket.
`, '考生自述 · 公开分享日');

  essay('public-health-responsibility', '2026-12-01', '公共健康靠政府还是个人', '健康',
    'Some people say governments should take greater responsibility for improving public health. Others think that people themselves should take the main responsibility. Discuss both views and give your opinion.',
    reddit('1y9gmda/got_my_results_im_grateful'),
    ['解释个人有可持续的日常选择', '说明政府如何改变选择条件', '明确公共政策与个人行动的分工'], `
There is disagreement about whether governments or individuals should do more to improve public health. Individuals clearly make choices that affect their own health, but I believe governments have the greater responsibility because they determine many of the conditions under which those choices are made.

People who favour individual responsibility point out that public policy cannot decide what every person eats, how much they exercise or whether they ask for medical advice. A person who builds some physical activity into a regular routine can often do more for their health than someone who goes for an occasional check-up and changes nothing afterwards. Personal involvement matters especially when a treatment depends on decisions made at home, such as following a prescribed exercise programme. People are also more likely to sustain a habit when it fits their interests and timetable.

However, access to healthy options varies considerably. A person who works irregular hours may find it difficult to attend a clinic that is open only during the working day. A family may want their children to walk to school but live beside a road with no safe crossing. These problems require public decisions about clinic opening hours, transport planning and the use of local budgets. Governments can also act on risks that one person cannot control, such as poor air quality. An individual can avoid a busy street on certain days, but only collective action can substantially reduce pollution across a city.

In conclusion, people should take practical steps to protect their health, and governments should make those steps accessible. A good policy gives individuals real choices and deals with public risks that no one can manage alone.
`, '考生自述 · 公开分享日');

  const classSize = bank.find(item => item.id === 'language-class-size');
  classSize.otherDates = ['2026-09-30', '2026-10-14', '2026-11-04'];
  classSize.extraSources = [['IELTS Writing Practice · 往期重复报告', 'https://ieltswritingpractice.app/recent-ielts-writing-questions/2026-12/']];

  return bank;
})();
