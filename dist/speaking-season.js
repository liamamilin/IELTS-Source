window.SeasonSpeaking = (() => {
  const questions = [];
  const period = '2026-09-to-12';
  const archive = 'https://tryashore.com/ielts/speaking/questions/2026-september-december';
  const source = section => ['Ashore · 9–12 月口语题单', archive + section];

  function part1(id, title, topic, prompt, plan, answer) {
    questions.push({
      id, period, kind: 'speaking', part: 'Part 1', title, topic, prompt, plan, answer,
      source: source('#part-1-topics'), evidence: '换题季汇编 · 具体月份未核实'
    });
  }
  function part2(id, title, topic, prompt, cues, plan, answer) {
    questions.push({
      id, period, kind: 'speaking', part: 'Part 2', title, topic, prompt, cues, plan, answer: answer.trim(),
      source: source('#part-2-cue-cards'), evidence: '换题季汇编 · 具体月份未核实'
    });
  }

  part1('season-home-room', '家中最喜欢的房间', '生活', 'Which room at home do you most enjoy spending time in?',
    ['说出具体空间', '用一天里的某个时刻说明原因'],
    'Probably the kitchen, especially in the early morning. There’s a window over the sink that gets the first bit of sunlight, so I usually drink my coffee there before I open my laptop. It’s a small room, but it feels like the calmest place in the flat.');
  part1('season-school-breaks', '中学课间怎么过', '教育', 'What did you normally do between lessons at secondary school?',
    ['回忆经常做的事', '添一个只有那个地方才有的细节'],
    'We usually went outside and kicked a ball around, even when the break only lasted ten minutes. The ground behind our classroom was on a slight slope, so every missed shot meant somebody had to run down the hill. We spent almost as much time retrieving the ball as playing.');
  part1('season-tiredness-work', '疲倦如何影响工作', '工作', 'What happens to the way you work when you are tired?',
    ['点出一个可观察的变化', '补充自己的应对办法'],
    'I reread things more often. If I’m answering an email late in the afternoon, I might go over the same sentence three times before I’m happy with it. When that starts happening, I get up for a short walk or save the more demanding work for the morning.');
  part1('season-favourite-fruit', '最喜欢的水果', '生活', 'If you had to pick one fruit to eat regularly, what would it be?',
    ['选一个日常水果', '说明吃它的场景和口感'],
    'I’d probably choose pears. The ripe ones are sweet without being too sharp, and I like them cold from the fridge. I often pack one when I take lunch to work because it’s easy to eat at my desk and doesn’t need much preparation.');
  part1('season-ad-purchase', '有没有被广告说动', '消费', 'Can you remember buying anything after an advertisement caught your attention?',
    ['具体到一次购买', '说清广告给了什么信息'],
    'Yes, I bought a small bike light after seeing a video of someone riding with it in heavy rain. I checked a couple of reviews first, but the video was what made me look for it. I use it every winter, so that particular advert ended up being quite useful.');
  part1('season-paper-reuse', '旧纸怎么处理', '环境', 'What do you normally do with sheets of paper you have finished using?',
    ['按能否再用区分', '用手头的具体例子收尾'],
    'If one side is still blank, I keep the sheet beside my laptop for rough notes. I use that pile for things like shopping lists or working out a figure. When both sides are full, I put the sheets in the recycling rather than leaving them on my desk.');
  part1('season-name-origin', '谁给你起的名字', '人物', 'Who was responsible for choosing your first name?',
    ['交代谁提出、谁决定', '给一个有关名字的家庭小细节'],
    'My parents chose it together. My mum liked the sound of it, while my dad wanted something my grandparents could pronounce easily. It was on the shortlist from quite early on, although apparently they waited until I was born to decide for certain.');
  part1('season-boredom', '无聊的时候做什么', '生活', 'How do you usually deal with feeling bored?',
    ['说出以前的习惯或现在的做法', '用一个简单动作说明变化'],
    'I usually try changing where I am. At home I’ll take a short walk or sit somewhere else with a book. I used to reach for my phone straight away, but a walk often helps more because I see something different and come back with a clearer head.');
  part1('season-day-off', '怎样安排一天假期', '生活', 'How would you spend an entirely free day?',
    ['描述两三项具体活动', '体现这和工作日的不同'],
    'I’d start with a late breakfast, then take the train to a town about forty minutes away. There’s a second-hand bookshop I can spend ages in. I’d leave the evening open, too. A day off feels much better when there isn’t a timetable to keep checking.');
  part1('season-give-flowers', '给别人送过花吗', '生活', 'Have you ever given flowers to somebody as a gift?',
    ['回想一次送花', '解释自己的选择'],
    'Yes, I bought some sunflowers for a friend after she moved into a new apartment. Most of her things were still in boxes, so we put the flowers in an old water jug. They made the room feel more welcoming, even before she’d unpacked the furniture.');
  part1('season-street-market', '最近一次逛街市', '消费', 'When did you last go to an outdoor market?',
    ['给一个近期时间', '加一个逛市场的发现'],
    'I went last Saturday. I was looking for vegetables, but I came home with a little wooden tray from a second-hand stall as well. The seller told me it used to hold buttons in a tailor’s shop. I probably wouldn’t have noticed it in a regular shop.');
  part1('season-new-music', '怎么发现新音乐', '文化', 'Where do you tend to find music you have not heard before?',
    ['说明两个常用来源', '举一个具体发现路径'],
    'A friend sends me a playlist at the end of each month, and I usually pick up a few songs from that. I also check the music credits after a film if something catches my ear. That’s how I discovered a singer I now listen to on my commute.');
  part1('season-best-teacher', '什么老师最适合你', '教育', 'What approach to teaching helps you learn most easily?',
    ['先说教学方式', '用反馈的一个实例解释'],
    'I learn best from someone who gives me a problem to try before explaining the full method. I make a few mistakes, but I remember the correction because I know where I went wrong. A maths teacher used to do this with short puzzles, and I still remember some of them.');
  part1('season-messy-desk', '桌面乱时的感受', '生活', 'Does a cluttered desk bother you?',
    ['给有条件的回答', '结合工作与收拾时间'],
    'It depends on what I’m doing. If I’m halfway through a project, I like having the papers in front of me because it reminds me what I still need to check. But I clear the desk before I go home. It feels much easier to start the next day.');
  part1('season-stars', '住处能看到星星吗', '环境', 'How easy is it to see stars from the area where you live?',
    ['描述城市的观测条件', '用一次外出作简单比较'],
    'It’s fairly difficult because there’s a shopping centre nearby and its signs stay on late. On a clear night I can usually make out a few bright stars. When I stayed with my aunt in the countryside, I was surprised by how many more appeared once my eyes adjusted.');
  part1('season-comedy', '喜欢哪种喜剧', '文化', 'What sort of comedy do you usually enjoy?',
    ['说清偏好的形式', '解释具体笑点'],
    'I like programmes where ordinary conversations get slightly out of hand. The funniest bits are often small misunderstandings, such as two people talking about completely different things without realising it. Big practical jokes make me uncomfortable, so I tend to avoid shows built around embarrassing strangers.');
  part1('season-earbuds', '耳塞还是头戴耳机', '科技', 'Would you choose small earbuds or a pair of over-ear headphones?',
    ['根据使用场景取舍', '举一个声音或舒适度的理由'],
    'I use earbuds on the bus because I can slip them into my pocket, but at home I prefer over-ear headphones. They sit more comfortably when I’m listening for a long time, and I don’t have to turn the volume up to block out sounds from the street.');
  part1('season-cinema', '在家看电影还是去影院', '文化', 'Do you tend to watch films at home or go to a cinema?',
    ['说明日常选择', '交代会例外的片子类型'],
    'I usually watch at home, where I can stop the film and make another cup of tea if I want to. I’ll go to the cinema for something with brilliant sound, though. A friend and I saw a space documentary there recently, and the soundtrack made a huge difference.');
  part1('season-family-recycling', '家里怎么分类回收', '环境', 'How do you handle recyclable rubbish at home?',
    ['给出家里做法', '加一个需要特别处理的类别'],
    'We have a small box by the kitchen door for things like glass and cans. Cardboard takes up more room, so I flatten it and keep it behind the box until collection day. It means sorting everything is quick when I’m doing the washing-up.');
  part1('season-morning-or-evening', '喜欢早晨还是傍晚', '生活', 'Which part of the day suits you better, mornings or evenings?',
    ['先作选择', '举一个适合该时段的具体任务'],
    'I’m much better in the morning. If I need to write something carefully, I try to do it before breakfast because there are fewer messages and fewer decisions to make. I enjoy evenings too, but I tend to use them for cooking or listening to something light.');

  part2('season-well-organised', '生活有条理的人', '人物',
    'Talk about someone you know who is particularly good at organising things.',
    ['Who the person is', 'What they have to organise', 'How you have seen them do it', 'What you think of their approach'],
    ['用一次活动展示对方的做法', '补充自己能学到的一点'], `
My colleague Ada is one of the most organised people I know. She runs a monthly book swap at our community centre, and she also has a full-time job, so she has to fit the preparation around quite a busy week.

I first noticed how she worked when I offered to help with one of the events. I expected a long set of instructions. Instead, she showed me a single sheet with each volunteer's name, the job they had agreed to do and the time they were needed. The sheet also had a space for things that were still undecided. She moved those to the top of the list, so people could see at a glance where help was needed.

About an hour before we opened, the person who had the key rang to say he was stuck in traffic. Ada already had the caretaker's number and knew which entrance we could use. We were setting up tables ten minutes later.

What I admire is how much room she leaves for things to change. I used to make lists so detailed that I stopped reading them. Now I often write down who needs to do what and leave the smaller decisions until I get there.`);

  part2('season-local-famous', '家乡小有名气的人', '人物',
    'Describe somebody who is widely recognised in the area where you live.',
    ['Who the person is', 'How you first heard about them', 'What they are known for locally', 'How you feel about their reputation'],
    ['通过一次相遇说明名气来自哪里', '强调为什么社区愿意记住对方'], `
In my area, quite a few people know a woman called Chen who runs a tiny noodle shop near the bus station. I first heard about her from my driving instructor, who said I could ask almost anyone near the station where to find her.

When I finally went, I found out that she had been there for more than twenty years. She still makes the noodles at the front of the shop, which is unusual now that most places buy them ready-made. Customers sometimes stop outside just to watch her stretch the dough, even when they've already eaten.

What makes people talk about her, though, is the way she remembers them. An older man came in while I was waiting and asked if she still did a small bowl with extra greens. She told him she had already put one on because she had seen him get off the bus. He looked delighted, and the people behind me laughed as if it happened all the time.

I like that her reputation is very local. Nobody expects her to become famous on television. If you ask people near the station, though, they'll probably tell you a story about her, and each story will sound a little different.`);

  part2('season-fast-language-learner', '擅长学语言的人', '教育',
    'Describe a person you know who is able to pick up other languages effectively.',
    ['How you know the person', 'Which language you saw them learn', 'What they did to practise', 'Why you think the approach worked'],
    ['展示一种反复练的具体方法', '说清你观察到的进步'], `
A former flatmate called Luisa comes to mind. She grew up speaking Spanish, and when she decided to learn Italian she started using it much earlier than I expected. We'd been living together for about four months when I noticed her leaving voice messages for someone in Italian.

She had joined a cooking group that met once every couple of weeks. Most of the messages were practical: what people were bringing, how long the food needed in the oven, or whether there was room for another guest. Before a meeting, she would listen for a couple of useful phrases and try them herself. If someone phrased something differently, she made a short note on her phone.

She was happy to repeat one conversation several times. I remember watching her ask three classmates how to get to a particular station. By the third answer, she was comfortable enough to ask a follow-up question instead of just thanking them.

I thought that made her a particularly good learner. She noticed patterns while doing things she genuinely wanted to do. I sometimes waited until I had the perfect sentence before I spoke. Watching her helped me see how much there was to gain from being willing to start a conversation with the words I already knew.`);

  part2('season-smart-solution', '用巧办法解决问题的人', '人物',
    'Describe someone who found a clever solution to a problem you saw.',
    ['Who the person was', 'What the problem was', 'What they did', 'Why their solution impressed you'],
    ['让听者知道原本哪里卡住了', '交代解法为什么适合当时条件'], `
I'd talk about a librarian called Rob who helped solve a problem at a Saturday repair club. We were setting up a table where volunteers checked whether small appliances were worth repairing. On busy days people could wait forty minutes without knowing when it was their turn, and some left before we spoke to them.

Someone suggested buying the kind of numbered display you get in a post office. Rob took an old magnetic whiteboard and split it into three sections with tape: waiting, being checked and ready to collect. He gave each person a number on a small card and moved a matching magnet along the board. You could see your place in the queue from the seats across the room.

It sounded almost too simple, but it solved a second problem we hadn't really talked about. People could sit down or go to the café instead of crowding around the repair table to listen for their names. We didn't have to add another volunteer just to manage the queue.

What impressed me was that Rob had paid attention to what people needed to know. Once he understood that, he could build something effective in less than twenty minutes using equipment we already had.`);

  part2('season-fitness-improvement', '认识的一个改善体能的人', '健康',
    'Talk about a person you know who took practical steps to become fitter or healthier.',
    ['Who they are', 'Why they decided to make a change', 'What they did over time', 'What change you noticed'],
    ['用小目标表现过程', '把变化落实到一个日常活动'], `
My uncle stopped using his bicycle after he changed jobs. A few years later, when he came walking with us, he had to sit down halfway up a hill he used to climb quite easily. It bothered him because he'd always loved being outdoors and he didn't want to start turning down family walks.

He began by walking to the bakery near his house a few mornings a week. The round trip took about twenty minutes, which was short enough to fit in before work. After a month or so, he took a slightly longer route home. He eventually got his old bike serviced and started riding along the river with a neighbour on Sunday mornings.

At first I thought he might lose interest when the weather changed. Instead, his neighbour suggested meeting for a short ride even when they couldn't manage the full route. It became something he looked forward to and a regular chance to catch up with someone.

The next time we walked up that hill, my uncle stopped near the top to take a photograph. As we carried on, he said he hadn't even thought about being out of breath. Seeing the difference in the same place made it easier to appreciate how much his small changes had added up to.`);

  part2('season-watched-interview', '看过的一次名人采访', '媒体',
    'Talk about a memorable interview you watched in which a well-known person was the guest.',
    ['Where you saw the interview', 'Who the guest was', 'What the interviewer asked about', 'Why a particular part stayed with you'],
    ['抓住一问一答，避免复述整段', '说明回答改了你的哪种印象'], `
I watched a television interview with a well-known wildlife presenter after a documentary about city wildlife. It was only a short programme, so I expected the questions to focus on the most dramatic scenes from the film.

Instead, the interviewer asked what an ordinary viewer could do to notice more of the wildlife around them. I remember the presenter talking about going back to one place often enough to see it change. You could watch the same tree for weeks, for instance, and notice which birds came at different times. That answer stood out because the documentary had taken the audience around several countries, and here he was saying you could start with the street outside your front door.

I took his advice in a very small way. There is a patch of grass I cross on my way to work, and I started slowing down there just after sunrise. Over a couple of months I noticed more than I had during the previous two years, including a pair of birds that always seemed to land on the same fence.

The interview changed my impression of what it takes to observe something well. I'd expected a conversation about rare animals. What I remembered was a straightforward invitation to pay attention to familiar places.`);

  part2('season-saving-special', '攒钱买一件特别的东西', '消费',
    'Describe an occasion when you put money aside to buy something that mattered to you.',
    ['What you wanted to buy', 'Why it was important to you', 'How you saved for it', 'How the purchase felt in the end'],
    ['说明如何建立具体储蓄习惯', '用购买当天的细节收束'], `
When I was a university student, I saved for a refurbished camera. A friend had invited me to help with a student magazine. I enjoyed taking pictures for it on my phone, but I wanted a camera with a lens I could adjust, especially because we often worked in rather dark rooms.

I found a model that was within reach if I saved for a few months. Each time I was paid for a shift at the campus café, I moved a small amount to a separate account. I also borrowed a camera from the media department for two weekends so I could see whether I would really use one. That convinced me I wanted a small model, since anything heavy would probably stay in my room.

When I had enough money, the assistant in the shop let me take a few photographs by the window before paying. I remember noticing how the light made a row of dusty bottles look surprisingly good. It was the kind of detail I'd barely paid attention to before.

I felt pleased about the purchase for two reasons. I'd given myself time to check what suited me, and I could afford it without using money I needed for rent. I still have the camera today.`);

  part2('season-child-skill', '童年学会的一项技能', '教育',
    'Describe a skill you learned when you were still a child.',
    ['What you learned to do', 'Who helped you', 'What was difficult at the beginning', 'How that skill has been useful since'],
    ['从最先卡住的动作讲起', '解释怎样练成以及今天什么时候还用得到'], `
One thing I learned quite young was how to read a map. My grandfather used to take me to a nature reserve near his house, and once he let me choose which path we should follow to get to a small pond.

At first I held the map the same way as a page in a book. I kept turning left when the route went right because I hadn't worked out which way we were facing. My grandfather asked me to find a bridge on the map. We were standing right next to one, and as soon as I turned the page to line the bridge up with the river, the whole picture started to make sense.

On later trips he let me carry the map for longer stretches. Once we followed a path that went nowhere, but we found our way back to a marker we had passed. I remember being more pleased about recovering from that mistake than I had been about getting the first route right.

I still use what he taught me when I arrive at an unfamiliar railway station. Looking for a landmark I can recognise often works better than staring at an arrow on my phone. It also makes exploring new places feel a bit more enjoyable.`);

  part2('season-patient-listening', '耐心听完不感兴趣的话题', '社会',
    'Describe a conversation in which you kept listening even though the subject did not really interest you.',
    ['Who was speaking', 'What the conversation was about', 'Why you kept listening', 'How you felt after the conversation'],
    ['说明留下来的真实理由', '从对方在乎的角度收尾'], `
I once went to a family lunch and sat next to a cousin I hadn't seen for years. He had just finished building a large model railway and spent most of the meal telling me how he had laid the tracks. I hardly knew anything about the subject, and for the first few minutes I found it difficult to follow.

I kept listening because I could see he was pleased to have finished it and didn't often get a chance to explain his work. Eventually I asked him what had taken the longest. He said he had kept rebuilding a corner because the trains came off the track when they went around it too quickly. The way he described finding the right shape reminded me of a problem I had at work, where a small change only showed up under certain conditions.

That gave us something to talk about. I still didn't have much interest in buying model trains, but I was curious about how he had taught himself to make all the pieces fit. We looked at some photographs after lunch, and I eventually understood why he wanted to show people what he had done.

The experience made me more willing to ask one specific question when I can't follow a conversation.`);

  part2('season-good-shop-service', '在店里得到周到服务', '消费',
    'Talk about an occasion when a member of staff in a shop gave you excellent service.',
    ['Where you were shopping', 'What help you needed', 'What the person did', 'Why their help stood out'],
    ['说明需要的是判断还是推荐', '用服务员一个具体动作作例子'], `
I was looking for a pair of walking shoes before a short holiday. I'd already been to several shops and had started wondering whether my left foot was a little wider than the right, because every pair felt fine on one side and tight on the other.

At a small outdoor shop, the person helping me asked me to try the shoes I already owned before she took anything off the shelf. She watched me walk a few times and asked when the discomfort usually started. I remembered that it got worse after lunch on longer walks. She suggested coming back later in the day to try another size and showed me how to leave a bit more space near the toes.

When I returned she had put aside two models. We compared them on a little wooden ramp in the shop, and she let me take my time. The cheaper pair actually felt better, so that was the one she recommended. She also wrote down how I had laced it so I could do the same thing at home.

I remember the visit because I understood how to judge the fit for myself afterwards. I wore the shoes throughout the holiday and never had to cut a walk short.`);

  part2('season-evening-friends', '与朋友度过的愉快夜晚', '生活',
    'Describe an evening with friends that you remember enjoying especially well.',
    ['When you met', 'Where you spent the evening', 'What you did together', 'What made the evening memorable'],
    ['给一个临时发生的转折', '讲清能记住的声音或小细节'], `
A few friends and I planned to watch a film outdoors one evening last summer. The event was cancelled because of rain, so we went to a friend's flat with the food we'd bought. There were five of us, and we ended up moving her kitchen table towards the window and sharing dinner there.

Nobody had brought enough of any one thing for a full meal. I had some cherries, somebody else had a loaf of bread, and another friend had already made a big pot of soup. It turned out to be a lovely dinner. Afterwards, one of us found an old music game on her phone, and we took turns playing the first few seconds of songs for everyone else to guess.

My favourite moment came when the rain stopped. We could hear the last of it dripping from the roof and, for a minute or two, the street outside went completely quiet. We were still laughing about a song somebody had confidently identified as the wrong artist.

I enjoyed that evening because there was no pressure to make anything happen on time. We were already together, and once the original plan disappeared, we had a surprisingly good evening with what we had brought.`);

  part2('season-special-party', '印象深刻的庆祝聚会', '生活',
    'Describe a party for a special occasion that left a strong impression on you.',
    ['What was being celebrated', 'Who was there', 'How the party was arranged', 'What you remember most clearly'],
    ['交代庆祝对象和聚会动线', '让最难忘的环节体现人物关系'], `
I went to a retirement party for a teacher at the small primary school I used to attend. It was held in the school hall, where I'd last been for an assembly many years earlier. Some of her former pupils had come back with children of their own.

The organisers set up old photographs along the walls and left little cards on the tables so people could write down something they remembered about being in her class. During the evening, one of her former colleagues read a few of the cards aloud. I remember one from a boy who said she had let him read out directions for a trip because he was too shy to give an ordinary presentation. Everyone could picture her doing that.

The teacher seemed surprised at how specific people's memories were. She could remember the trip but hadn't realised that having a simple job that day had mattered so much to him. She asked him what he did now, and he told her he trained new staff at a hospital.

That's what stayed with me. The party gave people time to tell her about the quiet changes she'd helped bring about. By the time we left, she had a thick envelope of cards to take home.`);

  part2('season-changed-plan', '临时改变了一个计划', '生活',
    'Describe a plan you had to adjust when circumstances changed.',
    ['What the original plan was', 'What made you reconsider it', 'What you decided to do instead', 'How the revised plan turned out'],
    ['先交代原安排和意外', '解释新安排如何保留了原目标'], `
A friend and I had planned a weekend walking trip to the coast. We had picked a long route along the cliffs and booked a room at the end of it. The night before we left, the forecast changed to strong winds and the local council closed part of the path.

For a while we thought we might lose the money we'd paid for the room. Then I noticed on a map that we could approach the same village from inland. There was an old railway trail between two towns and a bus from its end. The route was slightly shorter, and most of it was sheltered by trees. My friend called the place we were staying to ask about buses, while I checked whether there would be somewhere to get lunch.

It turned out to be a really good day. The trail passed a disused station where someone had put up photographs from when it was still in use. We spent some time there and arrived at our room with enough energy to go out for dinner. The next morning the wind dropped, so we walked to the sea before heading home.

I was glad we gave ourselves a bit of time to look for another route. We still got the break we had wanted and found a place neither of us knew.`);

  part2('season-late-reply', '等了很久才收到回复', '科技',
    'Talk about a message you sent and had to wait a surprisingly long time to get a reply to.',
    ['Who you contacted', 'Why their reply mattered', 'How long you waited', 'What happened when they answered'],
    ['制造一个需要回复的具体原因', '结尾说明自己以后怎么做'], `
Last year I wrote to the previous tenant of our flat to ask about a set of keys. The landlord had given us a key for the front door but we couldn't find the one for the bike shed. Our moving trolley was in there because a neighbour had let us in earlier. I really wanted to return the trolley before the hire shop closed.

I sent a message around lunchtime. For the first hour or two I assumed the previous tenant was at work and would answer later. Eventually I checked with the landlord again and found that the caretaker had a spare key. We collected the trolley and returned it with only a few minutes to spare.

The previous tenant replied nearly a week later. His phone had broken on a trip and he had only just recovered his messages. He was quite apologetic and told me the original key was actually taped to the back of a meter cupboard. I checked, and it was still there.

I laughed at how much time we had spent looking for it in obvious places. The experience also taught me to say when I need an answer and who else I can try in the meantime. A request that sounds urgent to me can look quite ordinary on someone else's screen.`);

  part2('season-changed-opinion', '改变了一个长期看法', '社会',
    'Describe a time when an experience made you change a view you had held for a while.',
    ['What you used to believe', 'What happened to challenge that view', 'Who else was involved', 'What you think now'],
    ['解释旧观点为何合理过', '用一次观察而非口号呈现转变'], `
I used to think a public library was mainly for people who wanted to borrow books. When our local council proposed spending money on a bigger library, I wondered whether a smaller checkout desk and an online catalogue would have done the same job.

A friend invited me to a repair session there. We brought a radio that wouldn't switch on, and a retired technician spent twenty minutes helping us understand what had happened. In the next room there was a class for people learning to use online public services. At the other end of the building, a teenager was working on a project with a volunteer because there wasn't much quiet space at home.

I went back a few weeks later to use one of the large tables for a community meeting. By then I knew a few people by sight. Several activities depended on having somewhere warm that people could enter without paying. It was hard to imagine an online catalogue offering that kind of access.

My view changed because I had paid attention to the easiest service to count: the number of books borrowed. I still care about that, but I now think the space itself is one of the most valuable things a library provides.`);

  part2('season-language-activity', '学外语时做过的一件事', '教育',
    'Talk about a specific activity you used to make progress in another language.',
    ['Which language you were studying', 'What activity you tried', 'How often you did it', 'Which skill it helped you improve'],
    ['展示怎样把活动变成可重复练习', '用实际进步而非泛泛评价收尾'], `
When I started learning Portuguese, I used to narrate short things I was doing in the kitchen. I'd prop my phone against a mug, start a one-minute recording and explain whatever I was preparing. On the first day, I managed to say that I was making soup and then stopped because I didn't know the words I needed to keep going.

I listened to the recording and wrote down two expressions I had wanted to use. The following evening I tried the same recipe again and made another recording. By the end of the week I could give the instructions without checking my notes, so I moved on to making tea and describing what was in my fridge.

I did this about three evenings a week for a month. The hardest part was resisting the temptation to prepare a perfect script. When I kept the recordings short, it felt easy enough to leave in a pause and carry on.

The benefit showed up a few months later on a trip. I could ask someone at a market how they prepared an ingredient and understand most of the basic instructions. It was the first time I could connect an exercise I'd done at home to a conversation I wanted to have in real life.`);

  part2('season-course-impression', '印象特别深的一门课', '教育',
    'Talk about a course you took that left a strong impression on you.',
    ['What the course was about', 'Why you decided to take it', 'What happened in one lesson', 'What you still remember or use'],
    ['集中讲一次能代表这门课的任务', '把印象落到现在仍在用的做法'], `
I took a short course in woodwork at a community workshop. I signed up because I'd bought a second-hand table with a loose leg and was tired of putting a piece of cardboard under it. I thought I would learn which tools to use. I came away with a different idea of how to check what I was making.

The teacher asked us to build a box from scraps of wood. Before we were allowed to cut anything, she had us draw the box on a piece of paper and work out how two pieces would fit together. Mine looked correct on the page, but I'd forgotten that the wood itself took up space. When I held the pieces together, one side was already too long.

Instead of fixing it for me, the teacher showed me how to mark the cut with the pieces in position. I used that trick several more times during the course. I also made a little stand that now keeps my laptop at a comfortable height.

I remember the lesson because it changed how I approach small projects. I still measure carefully, but when I can, I put the real pieces together before making a permanent cut. It's a quick check that has saved me from several mistakes.`);

  part2('season-save-time', '帮你省下很多时间的改变', '生活',
    'Describe a change to your routine that has saved you a substantial amount of time.',
    ['What you used to do', 'What you changed', 'When you made the change', 'How the time saved affects your day'],
    ['用改变前后的两个场景比较', '说明省下来的时间实际去了哪里'], `
I used to decide what to cook on my way home from work. Quite often I would remember three dishes I could make, realise I was missing an ingredient for each, and end up making a separate trip to the supermarket. It happened several times a week.

A few months ago I started keeping a list of four basic dinners that used some of the same ingredients. On Sunday I bought enough for those meals and washed or chopped whatever could be prepared in advance. The change was small. I still cooked each evening, and I could swap meals around if I felt like it. The difference was that I had everything within reach when I came through the door.

On an ordinary evening I now spend twenty or thirty minutes in the kitchen. Before that, shopping and deciding what to eat could take me another half hour. I use the extra time to go for a walk or call my parents while they are still awake.

What made it work was leaving a little flexibility. I tried planning every single meal once and gave up after three days. Keeping a short list of dishes was easy enough to carry on with, even on weeks when I was very busy.`);

  part2('season-gridlock', '在路上堵了很久', '交通',
    'Talk about a journey when you spent an unusually long time in a traffic jam.',
    ['Where you were going', 'What happened on the road', 'How you spent the time', 'How it affected the rest of the journey'],
    ['说明去哪里和为什么着急', '用等待中的一个细节体现感受'], `
I remember being stuck on a coach on my way to a friend's wedding. We'd left early because the coach was supposed to get to town a couple of hours before the ceremony. About halfway there, traffic came to a standstill. The driver found out there had been a breakdown at the entrance to a tunnel.

At first everyone kept looking at their phones to see whether the traffic was moving ahead of us. I messaged my friend to say I might miss the beginning. A woman sitting across the aisle was also going to the wedding, although we'd never met. She knew a smaller station on the edge of town and checked the local train times. Once the coach started moving, we asked the driver to let us off at a scheduled stop nearby.

We took a short train ride and arrived a few minutes before the ceremony. I was still carrying a bag of sandwiches I'd bought for the coach, so we hid it behind a chair and rushed in.

I was relieved, obviously, but I also remember the experience quite fondly. I'd spent most of the wait worrying and refreshing a map. The useful thing turned out to be talking to the person across the aisle.`);

  part2('season-ride-trip', '想去的一次骑行旅行', '旅行',
    'Describe a journey you would like to take by bicycle, motorcycle or car.',
    ['Which route you would take', 'Which kind of transport you would use', 'Whether you would go with anyone', 'What you hope to experience along the way'],
    ['确定一条路线和两个停靠点', '说明交通方式怎样改变旅行体验'], `
I'd like to follow an old canal route by bicycle over a long weekend. I have ridden short stretches near my city, but I haven't followed it as far as the next large town. The route is mostly flat, which means I could go at an ordinary pace and stop when I saw somewhere interesting.

I would ask my friend Kim to come. We both like taking photographs, and she knows how to fix a puncture much more quickly than I do. We'd start at a station, ride for a few hours and stay in a village by a lock. On the second day I'd like to stop near an old mill I've only seen in pictures. Apparently the path there passes straight under a narrow stone bridge.

The bicycle appeals to me because it gives us room to change our minds. We might reach a café just as it opens or decide to spend an extra hour somewhere. A car would get us to the same villages faster, but I think I'd be much less likely to notice the parts in between.

What I want most is a few days where distance is something I can feel through the landscape, instead of just watching a number change on a screen.`);

  part2('season-disliked-film', '一部不喜欢的电影', '文化',
    'Describe a film you saw that you would not want to watch again.',
    ['What kind of film it was', 'When and where you watched it', 'What you thought of a particular scene or feature', 'Why it did not appeal to you'],
    ['解释期待与实际观感的落差', '具体说是哪一点影响了体验'], `
I went to see a detective film with a couple of friends last winter. It had an unusual premise: a hotel guest disappears during a snowstorm, even though everyone in the building says they saw her at dinner. I liked the idea and thought we would spend the evening working out who was telling the truth.

The first half was fairly good. The hotel was beautifully filmed, and the camera sometimes stayed on a doorway long enough for you to notice somebody listening. My problem was with the ending. We found out there was a whole group of people involved, but several of them had hardly spoken before. I couldn't go back in my head and see how I might have worked it out.

My friends and I talked about it on the way home. One of them loved the surprise; I found it frustrating because I'd enjoyed paying attention to the clues. A detective film usually works for me when the ending helps me understand an earlier scene differently. This one seemed to start a new explanation in the last few minutes.

I'm glad I saw it with friends, because the conversation afterwards was fun. If I had been watching alone at home, I think I would have stopped when the plot became difficult to follow.`);

  part2('season-exciting-book', '读得停不下来的一本书', '文化',
    'Tell us about a book you found particularly exciting to read.',
    ['What the book was about', 'How you came across it', 'What made you want to keep reading', 'Who else you might recommend it to'],
    ['简述故事前提，不必剧透结尾', '指出一种让你读下去的叙事方法'], `
One book that really held my attention was The Martian by Andy Weir. I picked it up before a long train journey because my brother said it was funny as well as tense. I knew it was about an astronaut left behind on Mars, but I hadn't expected to spend so much of the journey thinking about potatoes.

What kept me reading was the way the problems followed from one another. The astronaut gets something to work, and then a completely ordinary issue, like running out of supplies or losing a piece of equipment, makes him rethink the plan. The book often gives enough information for the reader to try to predict what he should do. I remember putting it down for a moment and doing some rough arithmetic on the back of my train ticket.

I also liked that the character's humour gave you a little room to breathe. Some of the setbacks would have made the book hard to read if every page had the same serious tone.

I'd recommend it to somebody who likes a story with clear practical problems, even if they aren't a big fan of science fiction. The setting is unusual, but the feeling of trying to fix one thing before the next thing goes wrong is familiar.`);

  part2('season-celebrity-advert', '有名人出镜的一则广告', '媒体',
    'Describe an advertisement you remember that featured a famous person.',
    ['What the advertisement was promoting', 'Who appeared in it', 'What you remember the person doing', 'Whether the casting made the advert more effective'],
    ['交代产品与名人的关联', '判断自己真的记住了什么'], `
I remember a poster campaign for a local sports centre that used a well-known runner from my city. It was aimed at people who hardly exercised and wanted to try a short course. I had seen the athlete interviewed after races, so I recognised her immediately at the bus stop.

The photograph showed her at the edge of a track with a group of people in ordinary clothes. A line on the poster invited readers to come for a twenty-minute first session. What I liked was that she didn't look as if she was racing. She was standing beside the other people and showing someone how to tie the laces on a training shoe.

I think the image made the campaign more effective. I might have ignored the same invitation if it had just been a list of classes on a noticeboard. Recognising the runner made me stop, and the small details helped me see that the session was aimed at beginners. My neighbour actually signed up with a friend.

I can't remember the exact dates on the poster. What stayed with me was the idea that someone with years of experience could still show people how to start in a very ordinary way. That was a good match for what the centre was offering.`);

  part2('season-future-ambition', '一直想实现的长远目标', '生活',
    'Talk about an ambition you have had for several years and still hope to achieve.',
    ['What the ambition is', 'When it first mattered to you', 'What preparation you have already done', 'What achieving it would mean to you'],
    ['说明长期目标从哪里来', '用已做的一次准备证明你在推进'], `
For quite a few years I've wanted to run a small community workshop where people can learn basic repair skills. I first thought about it when a lamp broke in a flat I was renting. I asked a retired neighbour for advice, and he showed me how to identify the part that needed replacing. It took him very little time, but I would never have known where to start on my own.

Since then I've been to a few repair events at libraries and community centres. At first I brought things in to be fixed. More recently I have helped people book a slot and looked at simple jobs such as tightening handles or repairing torn bags. Doing that has helped me see what kind of space would work. You need somewhere people can drop in at a predictable time, and you need several volunteers with different skills.

I haven't found a permanent venue yet. My next step is to organise a trial session at a community hall with a friend who already runs sewing classes.

What would make me proud is seeing someone walk out knowing how to do a job on their own next time. That is exactly what my neighbour gave me when he helped me with the lamp.`);

  part2('season-present-friend', '想买给朋友的一件礼物', '消费',
    'Describe a gift you would like to choose for one of your friends.',
    ['Who you have in mind', 'What you would give them', 'How you came up with the idea', 'Why it would suit them'],
    ['为对方已知的习惯选礼物', '说明你会怎样挑选具体版本'], `
I'd like to give my friend Nora a small bookbinding kit. We met at a drawing class a few years ago, and she still comes with one or two loose sheets tucked into a folder. She likes drawing outside, especially if we are somewhere with an interesting view, but sometimes the paper blows away or gets creased in her bag.

The idea came to me when we went to a craft market. We watched someone sew a little notebook together, and Nora kept asking how they chose the thickness of the paper. She said she would like to make a notebook that opened flat because the pens she uses tend to leave marks near the middle of an ordinary book.

I'd choose a fairly simple kit, with an awl, needles, thread and enough material for two small notebooks. I'd also include a few sheets of the thicker paper she likes, since a standard kit might come with something quite thin.

I think it would suit her because she enjoys having a project she can do over a couple of evenings. If the first notebook turned out well, she could make another one in a different size. The thing I'd look forward to most would be seeing her use one during a drawing trip.`);

  part2('season-noisy-place', '去过的一个嘈杂地方', '城市',
    'Tell us about a place you visited where the amount of noise surprised you.',
    ['What sort of place it was', 'What brought you there', 'Which sounds you could hear', 'How you reacted to the noise'],
    ['区分背景声和最突出的声音', '说明噪音怎样改变了你的行为'], `
I went to a large indoor food market with a friend last winter. It had opened inside an old railway building, and I was curious about how the space had been used. We'd planned to get lunch there and spend some time catching up.

As soon as we stepped through the door, I noticed how much sound the building held. There was music coming from one stall, people calling out order numbers from others and the noise of metal trays being put away. The ceiling was very high and there were few soft surfaces, so even a small conversation nearby seemed to get carried across the room.

At first we found it quite lively. We managed to choose lunch and got a place at a long table. After a few minutes I realised I was leaning forward every time my friend spoke. We finished our food fairly quickly and went outside to talk. It was cold, but it felt much more comfortable than trying to hear each other indoors.

I would go back for the food, probably earlier in the day before the lunch rush. The visit made me notice how much a room's design can affect how welcoming it feels once people actually start using it.`);

  part2('season-disliked-short-trip', '经常走却不喜欢的一段短途', '交通',
    'Describe a short trip you make regularly that you find unpleasant.',
    ['Where the trip takes you', 'How you usually travel', 'Which part of it is unpleasant', 'What could make it easier'],
    ['说明为什么距离短却难熬', '用一项可行的改善收束'], `
Every couple of weeks I take the bus to a large supermarket on the edge of my city. The trip only takes about fifteen minutes and the store has things I can't find near my flat. The part I dislike is the walk between the bus stop and the building.

The bus stops on the far side of a busy road. There is a pedestrian crossing, but it's a long way from the entrance, so I have to walk almost past the store and then double back. In the evening the path is poorly lit, and the noise from the road makes it hard to have a conversation if someone comes with me. It's worse on the way home when I'm carrying several heavy bags.

I've tried going at quieter times. That helps with the noise, but buses also come less often then, so it doesn't solve everything. The biggest improvement would be a crossing closer to the stop and a wider path with decent lighting. People would be able to get to the store without taking a long detour.

I still make the trip when I need to buy several things at once. It always reminds me how much the last couple of minutes can affect a journey that otherwise runs quite smoothly.`);

  part2('season-place-to-revisit', '去过还想回去的城市', '旅行',
    'Describe a city you have visited and would be pleased to return to.',
    ['Which city it is', 'What you did on your first visit', 'What you would do differently next time', 'Why you want to go back'],
    ['用没来得及做的事解释回访理由', '让第一次和第二次行程有区别'], `
I'd like to go back to Glasgow. A friend and I visited for a weekend and spent most of our time in the city centre because we were going to an evening concert. We had a quick look around a museum, walked by the river and found a café we liked near the station.

What surprised me was how many of our conversations with people ended with them suggesting a different neighbourhood or a building we should see. A woman in the café told us about an old cinema being used for special screenings, but we already had plans that evening. Our train left fairly early on Sunday, so there wasn't enough time to find out much about it.

If I went back, I'd stay a couple of days longer and choose one area to explore on foot each morning. I would also look up the cinema beforehand and try to go to a film there. I like following the clues people leave you on a first trip, especially when they point to things they actually do themselves.

I enjoyed Glasgow because each short walk seemed to offer something else to investigate. A return visit would give me a chance to see more of the city at a much slower pace.`);

  part2('season-river-or-lake', '国内重要的一条河或湖', '环境',
    'Talk about a river or lake in your country that is important to people.',
    ['Where the body of water is', 'Whether you have been there', 'How people use or depend on it', 'What makes it important in your view'],
    ['从具体河段或湖岸写起', '把它的实际用途和个人观察联系起来'], `
The river I'd choose is the Yangtze. I can't claim to know the whole river well, but I spent a few days in Wuhan and crossed it several times, once by ferry and once over a bridge. That was when I started to understand how much of the city is organised around the water.

On an early ferry there were people going to work, a few tourists and someone carrying a small plant. Farther along I could see large vessels on the river, and later a friend showed me a riverside path where she often goes for a run. I liked the way the same piece of water could support very ordinary local journeys and connect places much farther away.

I think it's important for several reasons. Towns and industries along the Yangtze rely on it for transport and water. At the same time, many people use its banks for exercise and meeting friends. The waterfront was one of the parts of Wuhan where I felt most aware of both the size of the city and what people did in their free time.

If I returned, I'd like to see another stretch of the river outside a large city. It would be interesting to see which of the same uses are still there and which change with the landscape.`);

  function part3(id, title, topic, prompt, plan, answer) {
    questions.push({
      id, period, kind: 'speaking', part: 'Part 3', title, topic, prompt, plan, answer,
      source: ['Ieltsa · 口语 Part 3 季题', 'https://ieltsactualtests.com/speaking/part-3'],
      evidence: '换题季汇编 · 具体月份未核实'
    });
  }
  part3('season-cities-green-spaces', '城市将保留多少绿地', '城市',
    'Do you expect the amount of green space in cities to rise or fall in the future?',
    ['对比建设压力和改造机会', '举一种能增加可用绿地的方法'],
    'In rapidly growing cities I can imagine the total area falling, particularly where housing is built on the outskirts. In places that are already densely developed, a council might go in the other direction by turning an old railway or car park into a green space. The figure I would pay attention to is how many people can reach a useful green area on foot. One accessible park might matter more to residents than a large green strip that is hard to reach.');
  part3('season-crowded-city-benefits', '人口密集地区的好处', '城市',
    'What can people gain from living in densely populated areas?',
    ['从服务频率和选择范围说起', '给出需要保护的一个条件'],
    'The main advantage is that more services can operate within a small area. A neighbourhood with lots of residents can support frequent buses, different shops and classes that would struggle to get enough customers elsewhere. That can make daily life easier, especially for people who do not drive. Density works best when cities also provide quiet public spaces. A person may enjoy having everything nearby and still need somewhere to take a break from noise and crowds.');
  part3('season-true-films', '真人真事改编要多准确', '文化',
    'How closely should a film based on real events follow what actually happened?',
    ['区分节奏所需的小改动和事实改变', '引用观众可能带走的错误印象'],
    'Some changes are reasonable. A film might combine two meetings into one so the audience can follow the story, and that need not change what the people involved believed or did. I would be much more careful about changing who made a key decision or leaving out a community that played an important role. Many viewers will remember the film long after they forget its opening notice, so the overall impression should be supported by the evidence.');
  part3('season-films-other-cultures', '电影能让人理解别的文化吗', '文化',
    'How useful are films for helping viewers understand a culture they know little about?',
    ['说明电影能让观众看到什么', '用多样作品避免把一个视角当整体'],
    'A film can make unfamiliar customs easier to imagine. Something as simple as the way a family serves a meal can tell viewers a lot about relationships between generations, especially if the story gives enough context. The risk is that viewers might treat a single household as typical of everyone in the country. I think films work best as a starting point. Watching several stories from different places or listening to local filmmakers talk about their choices can give a fuller picture.');
  part3('season-school-enjoyment', '学校学习需要一直有趣吗', '教育',
    'Is it realistic or desirable to make every school lesson enjoyable for children?',
    ['区分参与感和即时快乐', '用练习技能的场景说明'],
    'I would aim for children to understand why they are doing something. That can make a difficult lesson satisfying even if parts of it are repetitive. For example, practising a few shapes in handwriting may seem dull, but a child who can finally write a letter to a friend has a reason to persist. Teachers can build in some choice and show signs of progress. I would be cautious about judging a lesson by how much fun children appeared to have at every moment.');
  part3('season-salary-satisfaction', '高薪能让员工更满意吗', '工作',
    'How effective is raising pay as a way to make people feel better about their work?',
    ['先承认薪水对生活安全的作用', '举出加薪之外需要改变的工作条件'],
    'It can make a considerable difference if a salary is too low or people feel that their contribution is undervalued. A pay increase makes it easier to plan for expenses and may help someone decide to stay. Other issues, such as an unpredictable rota or a manager who gives no feedback, can still make the job exhausting. I think employers should find out what employees are struggling with before deciding where additional money or changes in management would help most.');
  part3('season-participatory-rules', '员工该参与制定规章吗', '工作',
    'What are the advantages and limitations of letting employees help design workplace rules?',
    ['说明一线团队的信息优势', '区分征询意见与最终责任'],
    'Employees often understand how a rule will work in practice. If a manager wants to introduce a new procedure for returning equipment, people who use the equipment every day can explain which step is likely to slow down the next shift. Asking them also makes it easier to explain the final decision. The process can take too long if every detail requires a vote. I would consult the teams directly affected and make sure the final responsibility for the decision remains clear.');
  part3('season-who-controls-noise', '谁应负责管理城市噪音', '城市',
    'Who should take responsibility for controlling excessive noise in an urban area?',
    ['谈政府标准和经营者执行', '用住宅附近的场景说明分工'],
    'Local authorities can set limits and provide a way to report repeated problems. They are often in the best position to decide what is reasonable in a residential street at night. Businesses and building managers also have some control over when deliveries happen or whether equipment is insulated. For a single incident, neighbours may be able to resolve the issue by talking directly. When the same problem keeps happening, a clear public standard is useful because residents know what action they can expect.');
  part3('season-celebration-budget', '大型庆祝活动该少花钱吗', '生活',
    'Do people generally benefit from spending less on special celebrations?',
    ['区分预算压力与共同参与的价值', '给出低成本也能成立的安排'],
    'They can benefit when the spending is mainly driven by what other people did. If a family is going into debt for a party, a smaller event can remove a great deal of stress and let people focus on enjoying the day. Spending money can also be worthwhile, for instance when it helps relatives travel from different places. I would decide which expenses make it easier for people to be together and which are there mostly because someone feels they have to keep up.');
  part3('season-national-day', '各国为什么庆祝国庆日', '社会',
    'Why do national days often involve large public events?',
    ['说明共同历史和公共参与', '指出怎样让不同群体有参与感'],
    'A national day gives people a chance to take part in a shared event, even if they usually experience the country in quite different ways. A concert or a display in a public square can also help children learn why the date matters. Large celebrations work better when communities can contribute their own traditions. If everyone is expected to take part in exactly the same way, it can be harder for newcomers or smaller groups to feel represented.');

  return questions;
})();
