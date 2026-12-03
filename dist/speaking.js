window.Speaking = (() => {
  const bank = [];
  const archive = month => ['Langujet · ' + month + ' 回忆汇编', 'https://langujet.com/ielts-recent-questions/' + month + '-2026/'];
  const reddit = slug => ['Reddit · 考生分享', 'https://www.reddit.com/r/IELTS/comments/' + slug + '/'];
  const july = archive('july'), aug = archive('august'), sep = archive('september');
  const sepParks = reddit('1wagzzm/speaking_cue_cards_recently_asked');
  const octCity = reddit('1x1na8j/just_got_my_ielts_results');
  const novAnimal = reddit('1y597jl/just_did_my_ielts_and_my_experience');
  const decFriend = reddit('1y9e392/bit_the_bullet_pretty_happy_with_the_outcome');
  const decWaste = reddit('1y9izfg/got_what_i_wanted_for_my_applications');
  const dec = ['BandLadder · 12 月回忆汇编', 'https://bandladder.com/ielts-predictions/month/december-2026'];
  function add(id, date, n, title, topic, prompt, source, plan, answer, cues = [], evidence) {
    bank.push({id, date, part: 'Part ' + n, kind: 'speaking', title, topic, prompt, source, plan, answer: answer.trim(), cues,
      evidence: evidence || (source[0].startsWith('Reddit') ? '考生回忆 · 公开报告日' : '第三方回忆汇编')});
  }
  add('shopping-habit','2026-07-03',1,'购物习惯','生活','How do you feel about going shopping?',july,
    ['先说喜欢的购物场景','补一个不喜欢的对照'],
    'It depends on what I’m buying. I enjoy going to the weekend market because I usually come home with something unexpected, like a new kind of fruit. For things like socks or chargers, though, I’d happily order them online and get on with my day.');
  add('fix-things','2026-07-07',1,'自己修东西','生活','Are you good at fixing things around the house?',july,
    ['直接说明擅长的范围','用一个最近的例子'],
    'I’m fine with small jobs, like tightening a loose chair leg. Last weekend I fixed a squeaky door with a little oil. Anything to do with wiring is outside my comfort zone, so I’d call someone who knows what they’re doing.');
  add('type-daily','2026-07-27',1,'每天打字','科技','Is typing a regular part of your day?',july,
    ['回答频率','举出两种使用环境'],
    'Yes, I type every day. Most of it is work messages and notes, so I’m on a keyboard for hours. When I’m trying to get my thoughts in order, though, I still reach for paper because it forces me to slow down.');
  add('plants','2026-07-07',2,'喜欢种植物的人','人物','Talk about someone in your life who enjoys growing plants.',july,
    ['抓住一个难忘的细节','解释种植如何影响这个人'],
    `I’d like to talk about my aunt, who grows vegetables on a balcony barely big enough for a chair. I used to assume she bought the pots just to make the flat look nicer. Then I visited one spring and found lettuce growing in an old washing-up bowl and spring onions lined up in empty milk cartons.

She started gardening after she moved away from the town where she grew up. Her parents had kept a small vegetable patch, and tending the plants made the apartment feel more familiar. Now she checks them before she makes her morning coffee. If she notices something unusual, she writes it down in a notebook instead of immediately buying a new product to deal with it.

My favourite example was the summer her tomatoes refused to ripen. She moved one pot to a sunnier corner and left the other where it was. A couple of weeks later she showed me the difference as if she were presenting the results of an experiment. I got to take home the first ripe one.

What I like about her hobby is that it turns a cramped space into somewhere people want to spend time. It also gives her a small, predictable thing to look forward to, even on a difficult day.`,
    ['Who the person is','What they grow','How they got started','What you find memorable about their hobby']);
  add('new-law','2026-07-14',2,'希望推出的新法律','社会','Describe a law you would like your country to introduce.',reddit('1uw2wer/got_my_ielts_results_today_thought_id_share_the'),
    ['提出一个具体规则','用实际处境解释效果和边界'],
    `I’d introduce a rule requiring large apartment buildings to provide a reasonably secure place to park bicycles. At the moment, some buildings have dozens of spaces for cars but nowhere to leave a bike overnight.

I thought about this when a colleague bought a bike to commute to work. She lived on the fourth floor and had to carry it up the stairs every day. After a month she went back to taking the bus, even though cycling saved her fifteen minutes. I can imagine lots of people making the same decision simply because parking is inconvenient.

The rule would apply to newly built developments and to major renovations. Developers could turn part of a garage into a locked room or install covered racks with a secure frame to attach a lock to. I’d leave the details flexible, especially for older buildings that genuinely have very little space.

I like the idea because it removes a small obstacle before people have to deal with it. I wouldn’t expect everybody to take up cycling, particularly in bad weather or on long journeys. Still, if people had somewhere safe to keep a bike, more of them might use one for a short trip to the shops or to a nearby station.`,
    ['What the law would require','Who it would affect','Why you would introduce it','How it could help']);
  add('future-crime','2026-07-14',3,'犯罪率下降后仍需要警察吗','社会','If crime rates fell in the future, what role would the police still need to play?',reddit('1uw2wer/got_my_ielts_results_today_thought_id_share_the'),
    ['把工作范围拓展到预防与应急','说明低发生率不等于零需求'],
    'They would still need to respond to emergencies and investigate the cases that do occur. A lower crime rate could free police to spend more time on prevention, such as working with shops in areas where theft is concentrated. I’d also expect some resources to shift towards crimes that are harder to notice, including online fraud. The overall rate tells you how common crime is, but it doesn’t tell you what kind of expertise is needed.');
  add('shelter-signs','2026-07-12',2,'一次帮别人的经历','人物','Describe an occasion when you gave someone help they needed.',july,
    ['用具体任务说明做了什么','让对方学会自己处理'],
    `Last winter I helped a neighbour called Mei put together some signs for a small animal shelter. She was organising an open day and had a spreadsheet full of names and feeding instructions, but the volunteers needed something they could read from the other side of a cage.

At first I was going to make all the signs myself. Once we sat down together, I realised she would have to update them every time an animal moved, so I made a simple template instead. We decided which details needed to be large and which ones could go in smaller print. Then I showed her how to duplicate the layout on her phone.

The first sign took us almost an hour. The next three took about five minutes each. When I visited the shelter the following weekend, she had even added coloured corners to indicate which dogs needed a quieter space. I hadn’t thought of that, and it made the system much clearer.

I remember the experience because it was a small favour with a lasting result. I also learned to ask people what they need to do after I leave. In this case, being able to change the signs later was more valuable than getting the prettiest possible set on the first day.`,
    ['Who you helped','What problem they faced','What you did','What happened afterwards']);

  add('paper-reading','2026-08-12',1,'纸书还是屏幕','生活','When you read, do you prefer a physical book or a screen?',aug,
    ['按阅读目的区分','说出具体原因'],
    'For a novel I’d choose a paper book. I remember where a scene is on the page, and it’s easier to put my phone away. If I’m reading something for work, I prefer a screen because I can search the text and jump straight to the section I need.');
  add('science-school','2026-08-25',1,'学校里的科学课','教育','What did you think of science lessons at school?',aug,
    ['给出总体感受','举一个实验的细节'],
    'I liked the practical lessons. I remember growing two bean plants, one by a window and one in a cupboard, and measuring them every few days. The chapter on photosynthesis was hard to picture before that. The experiment gave me something I could actually see and remember.');
  add('broken-lamp','2026-08-06',2,'家里坏掉后修好的物品','生活','Describe an item at home that broke and was repaired later.',aug,
    ['补一个真实的故障症状','讲清诊断、修理和感受'],
    `The thing that comes to mind is the desk lamp I’ve had since I was a student. One evening I was reading when the light started cutting out every time I moved the arm. I tried a new bulb, but it made no difference.

I was about to order a replacement when a friend mentioned a repair café at the local library. I took the lamp there the following Saturday. A volunteer unplugged it, checked it over and found that years of adjusting the arm had worn a part of the cable. She had a suitable spare and fitted it while I watched. I spent most of the time holding the lamp steady and asking questions.

We tested it before I left. I moved the arm all the way up and down and the light stayed on. I think I was smiling more than the volunteer expected, partly because I’d kept the lamp and partly because I finally understood why it had failed.

The lamp is still on my desk now. That morning made me more willing to check whether something can be repaired before getting rid of it, especially if the rest of it is still in good condition.`,
    ['What the item was','How it broke','How it was fixed','What the experience meant to you']);
  add('cake','2026-08-12',2,'收到的特别蛋糕','生活','Talk about a cake someone gave you that stands out in your memory.',aug,
    ['讲清楚赠送的缘由','用动作和细节体现心意'],
    `A friend called Lin made me a lemon cake when I finished a course that I’d been doing after work. I hadn’t told many people about the course, so I assumed we were just meeting to have dinner. When she opened a small blue box and said, “This is for all those Thursday nights,” I knew she had remembered how long I had been studying.

The cake was quite plain on the outside. There was no fancy writing, just a thin layer of icing and a few strips of lemon peel. When we cut into it, the centre was still soft and slightly warm. She had baked it that afternoon and carried it across town on the bus.

What made it especially thoughtful was that I’d once mentioned my grandmother used to make lemon cake in summer. I had completely forgotten saying it. Lin had tried two recipes before settling on one that was less sweet, which was exactly how I liked it.

We shared the cake with two friends at the table next to ours after they asked what we were celebrating. It ended up being a much nicer evening than anything I had planned. Whenever I remember that course now, I think of the cake as much as the certificate.`,
    ['Who gave you the cake','When you received it','What it was like','Why it was memorable']);

  add('parks-childhood','2026-09-08',1,'小时候常去公园吗','生活','When you were a child, how often did you go to parks?',sepParks,
    ['给频率和时间','描写一个具体活动'],
    'Most Sundays, if it wasn’t raining. My dad would take me to a park near our flat, and I would try to make it all the way around the pond on my scooter. I still remember the spot where the path dipped and I always had to put a foot down.');
  add('punctuality','2026-09-02',1,'你守时吗','生活','How good are you at arriving on time?',sep,
    ['给出通常做法','补一个有条件的例外'],
    'I’m usually on time. If I’m meeting someone somewhere unfamiliar, I check the route beforehand and leave a bit of extra time. I’m less strict when it’s a casual get-together, but I’ll still send a message if I know I’m going to be late.');
  add('teamwork','2026-09-03',2,'一次团队合作','工作','Describe an experience of working together with a group.',sep,
    ['说明职责互相依赖的地方','给出一个具体分歧及处理办法'],
    `A few months ago I helped organise a book exchange at a community centre. There were four of us. One person contacted the venue, another handled posters, and a third looked after volunteers. I was responsible for working out how people would drop off books and find something to take home.

Our first plan was to sort every book by genre as it arrived. At a trial run we realised this would leave a long line at the entrance. One teammate suggested using broad categories, and I asked if we could also label tables in advance. We ended up with three main sections and a separate box for anything we couldn’t classify quickly.

On the day itself I had to leave the entrance for ten minutes to fetch more signs. When I came back, a volunteer was explaining our system to a group of new arrivals without any help. That was the moment I knew the plan actually worked.

I enjoyed the project because everyone brought a different skill, and nobody treated their original idea as something that had to be defended. What I’d do differently next time is schedule the trial run earlier, so we have more time to make changes.`,
    ['What the group was trying to achieve','What your responsibility was','What difficulty you faced','What you learned']);
  add('useful-technology','2026-09-08',2,'常用的一项科技','科技','Describe a piece of technology that you find particularly useful.',sepParks,
    ['选一件工具','说清使用频率与具体帮助'],
    `I’d choose a small e-reader that I take with me on the train. It has an electronic ink screen, which looks a bit like printed paper, and it lasts for weeks between charges. I bought it after I started a commute that took about forty minutes each way.

I use it most weekdays, usually for the first half of the journey while I can still concentrate. At first I expected to use the built-in dictionary constantly. In practice the feature I rely on most is that it remembers my page. I can read for five minutes while I wait on the platform and pick up the same sentence later without thinking about it.

One evening the train was stopped for nearly an hour. My phone battery was almost gone, but I had a novel with me on the reader and ended up finishing two chapters. That made me realise I no longer saw travel time purely as a delay.

The device is helpful because it removes little barriers to reading. My bag is lighter, I can adjust the text size, and there are no messages popping up on the screen. I still buy printed books, especially illustrated ones, but this is the device that makes me read most days.`,
    ['What it is','How you use it','How often you use it','Why it helps you']);
  add('goals-youth','2026-09-08',3,'年轻人需要人生目标吗','教育','How important is it for young people to have a goal in life?',sepParks,
    ['给一个有条件的立场','用阶段目标解释为什么'],
    'A goal helps if it gives someone a reason to practise or seek advice. For instance, a teenager who wants to publish a short film can learn a lot by setting a date to show it to friends. I wouldn’t tie that to a career choice too early, though. At that age, a useful goal can be a short experiment. It gives a young person something to work towards while leaving them free to change direction after they learn what they enjoy.');
  add('shoes-online','2026-09-08',1,'网购鞋子','消费','Have you ever ordered shoes over the internet?',sepParks,
    ['直接回答','用一次退换货解释之后的选择'],
    'Yes. I once ordered running shoes that looked identical to an old pair, but they were much tighter across the toes. Returning them took a week, so now I try a new model in a shop first. I’m happy to reorder online once I know the fit.');

  add('old-buildings','2026-10-08',1,'老建筑','文化','Do you like visiting old buildings?',octCity,
    ['补一个喜欢的细节','把话题连到最近的经历'],
    'Yes, especially if the building is still being used. There’s a library near me in a former post office, and you can still see the little windows where people used to buy stamps. I like noticing details that tell you what daily life there was like.');
  add('city-to-live','2026-10-08',2,'想居住的另一座城市','城市','Describe a city other than your hometown where you think you would enjoy living.',octCity,
    ['具体到一个日常生活场景','说明吸引力和现实取舍'],
    `I’d choose Taipei. I visited for a week a few years ago, and I remember how quickly I settled into a routine there. I could walk out of the guesthouse, get breakfast from a small stall and be on the metro a few minutes later.

What appeals to me most is how close the city feels to quieter places. One afternoon I took a train to the edge of town, went for a walk in the hills and was back in time to meet a friend for dinner. Where I live now, I generally need a car for that kind of outing. Being able to do it on an ordinary weekday would make a real difference to me.

I also liked the neighbourhoods that had a mix of small businesses and places to sit. I could imagine having a favourite noodle shop and recognising the people who worked there. Of course, a holiday can hide practical problems. I would want to check the rent and visit in the wet season before deciding.

The city stands out because I can picture a normal Tuesday there. I’d go to work, meet someone for dinner and still have a choice of places to walk afterwards.`,
    ['Which city it is','What you know about it','What life there might be like','Why it appeals to you'],'考生回忆 · 考试日期');
  add('ecotourism','2026-10-08',3,'生态旅游能保护自然吗','环境','In what circumstances can tourism help to protect natural areas?',octCity,
    ['指出保护生效所需的条件','用门票用途解释机制'],
    'It can help when the people managing a site can limit visitor numbers and keep some of the money locally. A fee for a guided wetland walk, for example, could pay for maintaining paths and employing guides who know which nesting areas need to be left alone. If a tour operator brings in large groups and most of the money leaves the area, the label “eco” achieves very little. I’d look at where the revenue goes and whether visits are capped.'),
  add('recommend-place','2026-10-17',2,'去过并愿意推荐的地方','旅行','Talk about a place you have visited and would recommend to someone else.',reddit('1x89ko9/feelings_after_october_17_ielts'),
    ['描述一个只能在那里体验的细节','说清适合推荐给什么人'],
    `I would recommend a small railway museum outside the city where I live. I went there with my cousin on a Sunday because rain had cancelled our plan to go hiking. From the outside it looked like an ordinary station, and we almost walked past it.

One of the volunteers showed us a carriage where people used to sleep on overnight journeys. I’d seen photographs of those carriages, but I hadn’t realised how narrow the beds were or that the ladders folded into the wall. He let us sit at a little table and showed us a route that once took fourteen hours. The trains on part of that route now take less than half that time.

Later we went outside to watch a short demonstration of how two carriages were joined together. I liked seeing a job that passengers never usually think about. We had expected to stay for half an hour and ended up there for most of the afternoon.

I’d recommend it to people who like hearing how things work, including families with older children. It’s small enough to see without getting exhausted, and the volunteers give you enough time to ask questions. I’d check the timetable first, because some demonstrations only run at weekends.`,
    ['Where you went','When and why you visited','What you did there','Who you would recommend it to'],'考生回忆 · 考试日期');

  add('animal-story','2026-11-25',2,'有动物的故事','文化','Describe a story involving animals that you particularly enjoyed.',novAnimal,
    ['简述剧情和动物的作用','解释一个最打动你的情节'],
    `I’d talk about The Tale of Peter Rabbit, which my grandmother read to me when I was little. It’s about a young rabbit who goes into a vegetable garden even though his mother has warned him to stay away. The gardener spots him, and Peter spends most of the story trying to find a way out.

What I remember best is that he loses his jacket and shoes while he’s escaping. As a child I found that funny because rabbits in our garden never wore clothes, but I also felt genuinely worried for him. My grandmother would pause at the part where Peter couldn’t find the gate and ask me where I thought he should look. I always thought I had a better plan than he did.

I read the story again a few years ago when I was looking after my niece. She asked why Peter went in, and we ended up talking about how tempting something can be when you’ve just been told to leave it alone. We even drew a map of the garden afterwards.

I like the story because the animal is doing things children can recognise: being curious, making a poor decision and finding a way home. The little details make Peter feel like someone you know.`,
    ['What the story is','Which animal appears','What happens to it','Why you enjoy the story']);
  add('happy-person','2026-11-18',2,'身边乐观的人','人物','Describe someone you know who seems to be a cheerful person.',reddit('1xyhth0/got_my_ielts_academic_results_ama'),
    ['用相处的场景说明性格','举出对方遇到小挫折时的反应'],
    `The person I have in mind is my neighbour Rosa. We met in the laundry room after I moved in, when she helped me work out why a washing machine kept swallowing my coins. We’ve been saying hello and occasionally having coffee ever since.

Rosa makes a point of finding something to enjoy in whatever she’s doing. She likes the walk to the bakery, she remembers the names of the dogs in the building, and she gets genuinely excited when someone tells her they’ve learned to make a new dish. She gives other people time to tell their stories, which is one reason it’s easy to spend time with her.

Last year a storm damaged the plants on her balcony. I expected her to be annoyed because she’d grown them from seeds, and she was upset for a while. The following weekend she invited a few neighbours to help choose replacements, and by the end of it we were swapping pots and planning what to grow next year.

That’s why I think she is a happy person. She gives herself things to look forward to and brings other people along. When I leave one of our conversations, I usually find myself paying more attention to the small things that went well that day.`,
    ['Who the person is','How you know them','What they are like','Why they seem happy']);
  add('budget-visit','2026-11-08',2,'花费很低的出游','旅行','Describe an enjoyable place you visited without spending much money.',reddit('1xqwz66/got_my_ielts_results_first_attempt_heres_my'),
    ['交代实际花费和节省方法','重点仍是地方和体验'],
    `I went to a riverside nature reserve last autumn with a former classmate. Neither of us wanted to spend much that weekend, so we packed sandwiches and took a local bus instead of booking an organised trip. Entry was free, and the bus fare was our only real expense.

We got there just before ten and found a raised walkway through the reeds. The river looked empty at first. After we stood still for a while, we could see tiny fish close to the bank and a grey bird hunting farther away. A man who was taking photographs told us where to look and lent us his binoculars for a few minutes.

At lunchtime we sat on a bench behind a line of trees, where it was warm enough to stay outside. My sandwich had got rather squashed in my bag, but I remember how good it tasted after a couple of hours of walking. We stayed until the afternoon light started to fade.

I’d go again because the place was easy to get to and there was enough to explore without planning every minute. It reminded me that a cheap day out can still feel like a proper change of scene.`,
    ['Where you went','What you spent money on','What you did there','Why the visit was worthwhile']);
  add('teen-skill','2026-11',2,'青少年时期学到的技能','教育','Describe a practical skill you learned in your teenage years.', ['EduStars Academy · 10–11 月回忆汇编','https://edustarsacademy.com/ielts/speaking-questions/'],
    ['讲一次初学失败','说明练到什么程度'],
    `When I was about fifteen, I learned to make a simple meal from my father. He sometimes came home late, and I liked the idea of being able to get dinner started before he arrived. We began with tomato and egg stir-fry because the ingredients were cheap and we already had them at home.

My first attempt was a bit of a disaster. I put the tomatoes in before the pan was hot and forgot to prepare the eggs, so the mixture ended up watery and I spent the rest of the time looking for clean bowls. The next time my father showed me how to lay everything out and cook the eggs first. I wrote the order down and stuck it to the cupboard.

After a few weekends I could make the dish without looking at the note. The first time I cooked it for friends, I added a little ginger because one of them liked it. I was pleased that I knew the basics well enough to change something without worrying that I’d ruin dinner.

The skill made me feel more independent, and it changed how I learn. When a task seems difficult, I often practise one version until I can see which parts are safe to change.`,
    ['What the skill was','Who helped you','How you practised it','What it gave you']);

  add('headphones','2026-12-01',1,'使用耳机的频率','科技','How often do you use headphones?',decFriend,
    ['说明常用场景','给出一个不使用的场景'],
    'I use them almost every day, mainly on the bus or when I’m working at a café. I usually listen to a podcast on my way home. If I’m walking along a busy road, I take them off because I like being able to hear what’s going on around me.');
  add('remember-names','2026-12-02',1,'记人名','生活','Do you find it easy to remember people’s names?',dec,
    ['说出自己遇到的困难','举一种具体做法'],
    'I’m better at remembering faces than names. At a large meeting I’ll forget a name almost immediately if several people are introduced at once. I’ve started using the name when I say goodbye, and that extra repetition usually helps it stick.', [], '第三方汇编 · 记录日');
  add('old-friend','2026-12-01',2,'认识很久的朋友','人物','Describe a friend you have known for many years.',decFriend,
    ['从相识讲到现在','用一个共同片段说明关系'],
    `I’m going to talk about Sam, whom I met in my first year of secondary school. On the first day the teacher asked us to work in pairs, and we were the only two people who hadn’t found a partner. Our first conversation was mostly about how neither of us could work out the timetable.

We became friends because we both liked cycling. On Saturday mornings we would meet near the station and try a different route out of town. We once followed a canal path for so long that we missed the last train home. Sam called his older sister for help, and we spent the wait sharing a bag of very stale biscuits.

We live in different cities now. We don’t speak every week, but we try to meet somewhere halfway every few months. He also sends me a picture whenever he passes the station where our rides used to start.

What I value is how easy it is to pick up the conversation after a gap. I can tell him I’m worried about something without needing to explain all the background. The friendship has changed as we’ve moved around, but we’ve kept showing up for each other in ways that fit our lives today.`,
    ['Who your friend is','How you met','What you have done together','Why the friendship has lasted']);
  add('scrolling','2026-12-01',2,'容易浪费时间的活动','科技','Describe something you do that often takes more time than you would like.',decWaste,
    ['用一次失控的经历开场','说明它为什么吸引人及调整方法'],
    `I sometimes spend far too long looking at short cooking videos. I usually start after dinner with a reasonable idea, like finding a quick way to use up some vegetables. The app shows me the next video automatically, and I can get from a recipe for soup to a comparison of coffee grinders without noticing the time.

A couple of weeks ago I picked up my phone at about nine and told myself I’d stop after one video. When I finally put it down, it was almost ten. I hadn’t chosen a recipe, and I was too tired to do the reading I’d planned. The strange thing is that I do enjoy the videos. A good cook can explain a technique in thirty seconds that I’d struggle to learn from a recipe alone.

I’ve started saving one or two useful videos straight away and closing the app before opening the next recommendation. I also keep my phone in the kitchen if I’m planning to read in the evening. The habit hasn’t gone completely, but I’m less likely to lose a whole hour now.

I think I’ll still watch cooking videos. What I want to change is the gap between going there for a purpose and staying because there is always something else to watch.`,
    ['What the activity is','When you tend to do it','Why you enjoy it','Why it feels like time wasted']);
  add('adult-friends','2026-12-01',3,'成年后怎么交朋友','社会','How does forming friendships in adulthood differ from making friends as a child?',decFriend,
    ['比较自然重复见面机会','说明成人更能主动选择活动'],
    'Children often see the same people at school or near home, so they get plenty of chances to talk without arranging anything. Adults tend to have tighter schedules, and people may live far apart. A weekly sports class or volunteer shift can help because it recreates that repeated contact. Adults may be better at choosing people with shared values, but I think it still takes time and several ordinary conversations before either person feels comfortable calling it a friendship.');
  add('waste-companies','2026-12-01',3,'垃圾处理公司的成效','环境','What would you look at to judge whether a city’s waste services are effective?',decWaste,
    ['从收集、分拣到去向建立标准','用可观察指标说明'],
    'I’d start with whether the service is easy to use. Regular collections and simple labels make it more likely that people separate waste properly. Then I’d want to know what happens after collection. For example, a city might pick up a lot of plastic but send most of it to landfill because it is mixed with food. Publishing the proportion that is actually recycled would tell residents more than reporting how many bins were emptied.');

  add('concentrate','2026-08-25',1,'集中注意力','生活','Do you find it easy to focus for long periods?',aug,
    ['直接说明什么情况下容易','说出一个改善办法'],
    'I can concentrate quite well when I know exactly what I’m trying to finish. If the task is vague, I tend to switch between tabs. It helps to write down the first small step, put my phone away and give myself half an hour to get started.');
  add('ai-innovation','2026-08-26',3,'AI 创新的利弊','科技','What benefits and drawbacks can new AI tools bring to ordinary workplaces?',
    ['Arun IELTS Classes · 学生考后转述','https://www.youtube.com/watch?v=3nKR_e4zuVI'],
    ['区分例行工作与判断任务','用一个工作场景展开'],
    'They can take over some repetitive work. For example, a team might use a tool to group customer questions, which leaves staff more time for difficult cases. The risk is that a plausible summary can hide an important exception. If a complaint involves a payment or a deadline, someone still needs to check the original message. I’d judge the value of a tool by whether it makes people better informed as well as faster.');
  add('artefacts','2026-11-03',3,'出土文物归谁','文化','Should an archaeological object stay in the country where it was discovered, or should it go to the place it originally came from?',
    reddit('1xn5spz/very_happy_with_my_ielts_general_results'),
    ['先看发掘和交易是否合法','再讨论遗址语境与共同管理'],
    'I’d start with how the object moved. If it was taken illegally, there’s a strong case for returning it to the community it came from. When an object has genuinely been part of two places for centuries, the decision is less straightforward. For example, a trade object may help explain the history of a port where it was found. A shared exhibition or a long-term loan could let both communities tell that story while keeping the object properly protected.');
  add('garden','2026-12-02',1,'花园和户外空间','环境','Do you enjoy spending time in gardens?',
    reddit('1ya98ci/got_my_results_in_less_than_30_hours_messed_up'),
    ['选一个自己常去的地方','解释什么感觉或用途'],
    'Yes, if there’s a quiet place to sit. There’s a small public garden behind my library, and I sometimes go there after work. I’m usually only there for fifteen minutes, but it helps me stop thinking about my inbox before I go home.', [], '考生回忆 · 主题改写');

  return bank;
})();
