/* 作品详情页 · one template for all four drinks.
   Opens from the menu: the scene flies out of the menu into the hero, the slip's facts become the
   spec table (and "decode"), the body reads like a quiet magazine spread, every picture sits in a
   blurred frame made of itself and focuses as it arrives, and the last screen pours the next drink.
   Text marked 【待替换】 is a placeholder for Qiuye's real content. */
(function () {
  var Q = window.QZ; if (!Q || !Q.P) return;
  var P = Q.P, N = P.length, H = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SLUG = ['rose', 'second-chance', 'oops', 'on-the-way'];

  // ---------------- content ----------------
  // Each work = a hero + chapters. A chapter: big title, a one-line lead (what this proves), a few notes
  // (design decisions), then Qiuye's own portfolio spread(s) as the picture — click to read it full size.
  // tag = which kind of job the chapter speaks to (策划 / 视觉 / 开发 / 产品).
  var PF = function (n) { return 'assets/pf/p' + (n < 10 ? '0' : '') + n + '.webp'; };
  var D = [
    { // 寻玫瑰
      team: '四人团队 · 我是组长', year: '2024', video: { img: PF(10), cap: '预告 / 实机视频' },
      secs: [
        { id: 'drink', en: 'The Drink', cn: '这杯酒', tag: '策划',
          lead: '学校给的主题是「爱的诠释」。我们以《小王子》为蓝本，把寻找玫瑰的旅程抽象成一场解谜。',
          notes: ['四个人、八周，从讨论到做完一款游戏', '我是组长，同时负责第二关设计和全部动画', '玩家在房子和花园两关里找线索、穿过魔法传送门'],
          spread: [[11, '项目介绍 · 为什么做、团队分工、游戏概览']] },
        { id: 'macro', en: 'Level Design · Macro', cn: '关卡宏观设计', tag: '策划',
          lead: '先定节奏，再定谜题：用情绪曲线和难度曲线排两关的起伏。',
          notes: ['核心玩法：拾取放置 + 视觉错觉解谜，都贴着原著', '每个高潮点对应原著里的一个片段'],
          spread: [[12, '曲线设计 · 两关的情绪 / 难度起伏']] },
        { id: 'micro', en: 'Level Design · Micro', cn: '关卡微观设计', tag: '策划',
          lead: '我给每个关卡点都画了插画，标出玩家在这一步看到什么、做什么。',
          notes: ['从「大人只看得到箱子的外形」到「这不是我要的羊」，每一步都在复述原著'],
          spread: [[13, '关卡点插画 · Ⅰ–Ⅵ']] },
        { id: 'space', en: 'Spatial Design', cn: '空间设计', tag: '视觉',
          lead: '第一关是卧室——孩子的小世界；第二关是玫瑰园迷宫，象征爱与关系。',
          notes: ['卧室：动画书架、纱帘隔出的小空间、星空天窗', '花园：参考别墅平面，做成可以迷路的回廊'],
          spread: [[14, '两关的空间设计']] },
        { id: 'proto', en: 'Prototype & Iteration', cn: '原型与迭代', tag: '产品',
          lead: '白盒里先跑通路线，再用光、书堆、发光水晶和围栏把玩家「引」过去。',
          notes: ['被挡住的传送门角落 → 提示玩家先移开障碍', '围栏（阻挡点）改变路线，视觉引导把注意力带到门口'],
          spread: [[15, '白盒 → 成品的对比']] },
        { id: 'shots', en: 'Served', cn: '成品', tag: '视觉',
          lead: '地下室、花园大门、玫瑰回廊、图书馆走廊。',
          notes: [], spread: [[16, '游戏截图']] }
      ] },
    { // 没有下次
      team: '个人作品', year: '2024', video: { img: PF(1), cap: '实机视频' },
      secs: [
        { id: 'drink', en: 'The Drink', cn: '这杯酒', tag: '策划',
          lead: '罪人可以重新开始，可受害者呢？这个游戏的核心理念是：第二次机会，应该由受害者来决定。',
          notes: ['起因是身边的一件事：一位长辈酒驾撞了老人，判决之后仍在偷偷酒后开车', '「判决之后，还剩下什么？」——我想让玩家站在受害者的位置回答它',
            '工具：RPG Maker 做原型，Blender + Unreal 做游戏，Ai / Ps 做美术'],
          spread: [[2, '项目介绍 · 出发点、参考案例、开发工具']] },
        { id: 'mech', en: 'Core Mechanics', cn: '核心机制', tag: '策划',
          lead: '一把刀，两个世界。玩家用「自杀」在现在和过去之间切换——既是体验受害者当时的痛苦，也是赎罪。',
          notes: ['每关只能用两次，超过就重来；次数写进剧情，也标在 UI 上', '两个世界的物件有差异，解谜就是找差异', '地图只显示进过的房间（Cartography）'],
          spread: [[3, '核心机制 · 刀、时间切换、地图']] },
        { id: 'levels', en: 'Level Design', cn: '关卡设计', tag: '策划',
          lead: '四关，从教学一路走到审判。',
          notes: [],
          tabs: [
            [4, '第一关 · 教学', '在初始关卡拿到刀，从文件里收集三条信息；可交互物件上打一束黄光做视觉引导。'],
            [5, '第二关 · 穿越', '第一次进入过去：过去世界里所有可交互物件都用亮红色标出，记忆点只存在于过去。'],
            [6, '第三关 · 室外', '沿消防梯从楼上走到一楼。抬高的风格化视角；进入过去时抽掉环境音和音乐，制造不安。'],
            [7, '第四关 · 审判', '玩家发现主角就是凶手。受害者的母亲出现，玩家换成她的身份做出判决：原谅，或不原谅。']] },
        { id: 'pipe', en: 'Dev Pipeline', cn: '开发流程', tag: '开发',
          lead: '先用最便宜的方式验证，再把钱花在画面上。',
          steps: ['手绘草图 + 参考', 'RPG Maker 原型测试', 'Blender 粗模', 'Unreal 材质 / 显隐效果', '渲染测试'],
          spread: [[8, '开发流程 · 从草图到成品画面']] },
        { id: 'test', en: 'Playtest', cn: '玩家测试', tag: '产品',
          lead: '找了三位玩家试玩，每一条反馈都换来一次改动。',
          cards: [
            ['Player A · Zixuan Tang', '两个世界的颜色让人分不清哪个是现在、哪个是过去，过去太亮了。', '重调过去世界的色调，让两个世界一眼可分'],
            ['Player B · Zhiyi Xu', 'UI 太素了，感觉没做完。', '重做 UI，加上旧纸张和印章的质感'],
            ['Player C · Xianya Dai', '控制房间显隐的蓝图太复杂了，可以更简单。', '把蓝图收成四个相同的程序，复用']],
          spread: [[9, '玩家测试 · 反馈与修改前后对比']] }
      ] },
    { // 哎呀，选错了？
      team: '双人团队', year: '2024', video: { img: PF(24), cap: '展出 / 实机视频' },
      secs: [
        { id: 'research', en: 'Research', cn: '调研', tag: '产品',
          lead: '从纹身开始：纹身曾是身份和社会标记。那社交媒体上的头像，算不算一种「赛博隐形纹身」？',
          notes: ['纹身的历史、刻板印象、和社会地位的关系', '网络上的声音：纹身常被看作叛逆和边缘'],
          spread: [[25, '项目调研 · 灵感来源、纹身研究']] },
        { id: 'concept', en: 'Design Concept', cn: '设计概念', tag: '产品',
          lead: '问卷和访谈之后，我们把「潜意识标记」变成人生路上的选择：自然、日常、娱乐，三条路。',
          notes: ['问卷：上一次换头像是什么时候、为什么换', '访谈：上班族、学生、管理层', '中间是日常世界，两边是更理想、更不真实的路'],
          spread: [[26, '一手调研 + 设计概念']] },
        { id: 'mech', en: 'Core Mechanics', cn: '核心机制', tag: '策划',
          lead: '用身体玩：踩下压力传感器跳跃、下蹲躲障碍，走到哪台电视前，就选了哪条路。',
          notes: ['红外传感器选路，三台电视代表三条路', '娱乐路线跟着节奏走，日常路线点赞会「升天」'],
          spread: [[27, '核心机制 · 游戏流程图']] },
        { id: 'make', en: 'Production', cn: '制作过程', tag: '开发',
          lead: '白盒测试 → Arduino 编程和 Unreal 蓝图 → 调试连线 → 建模 → 场景搭建。',
          notes: ['我负责：游戏设计、场景搭建、玩法蓝图、Arduino 跳跃代码', '队友负责：建模、意象、材质蓝图、Arduino 红外代码'],
          spread: [[28, '制作过程']] },
        { id: 'out', en: 'Served', cn: '展出', tag: '视觉',
          lead: '三台电视立在秋天的树林里。', notes: [], spread: [[29, '最终成果 · 展出现场']] }
      ] },
    { // 上班路上
      team: '个人作品 · UNESCO 项目', year: '2024', video: { img: PF(30), cap: '项目封面' },
      secs: [
        { id: 'explore', en: 'Explore', cn: '调研', tag: '产品',
          lead: '从联合国可持续发展目标 8「体面工作」出发，研究全球和中国的青年就业问题，最后落在年轻人走进职场这件事上。',
          notes: ['思维导图 → 宏观数据 → 国内现状', '结论：项目聚焦青年就业'],
          tabs: [[31, '思维导图', '把可持续发展目标拆开，找到和个人发展最相关的那一条。'],
                 [32, '宏观背景', '目标 8 的现状，以及 2000 年代互联网泡沫之后的就业变化。'],
                 [33, '国内现状', '高学历要求、部分领域难就业、所学和所用不匹配。']] },
        { id: 'flow', en: 'Workflow', cn: '工作流设计', tag: '策划',
          lead: '让玩家代入一个刚毕业的人，亲手体验找工作。',
          notes: ['人物卡、岗位卡：用大家对职业的刻板印象做一点黑色幽默', '测试之后加了回合上限'],
          spread: [[34, '工作流调研 · 卡牌设计']] },
        { id: 'process', en: 'Process', cn: '制作', tag: '视觉',
          lead: '卡牌拼贴、盒子激光切割、棋子 3D 打印后手工喷漆。',
          notes: [], spread: [[35, '卡牌、盒子、棋子的制作']] },
        { id: 'rules', en: 'Rules', cn: '规则', tag: '策划',
          lead: '3–4 人，15 回合。扮演刚毕业的年轻人，在公司之间找实习、转正；幸福值最高的人获胜。',
          notes: ['付不起房租就只能回老家', '社会事件卡每回合翻开，影响所有人'],
          tabs: [[36, '机制介绍', '背景、人数、组件、胜负条件和基本规则。'],
                 [37, '回合与骰子', '难度骰、培训区、房租，以及每个回合的行动顺序。']] },
        { id: 'out', en: 'Served', cn: '成品', tag: '视觉',
          lead: '整套桌游：棋盘、人物卡、岗位卡、事件卡、培训箱、货币和难度骰。',
          tabs: [[38, '组件', '完整组件一览。'], [39, '实际游玩', '翻开社会事件、申请工作、补充卡牌、拿分、放置。'],
                 [40, 'UNESCO 认证', '这个项目获得了联合国教科文组织的认证。']] }
      ] }
  ];
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };

  // a picture in a frame made of its own blur; it focuses when it scrolls in. Click → read it full size.
  function ff(src, cap, cls) {
    return '<figure class="ff ' + (cls || '') + '" data-zoom="' + src + '"><div class="ff-b" style="background-image:url(' + src + ')"></div>' +
      '<img class="ff-i" src="' + src + '" alt="' + esc(cap || '') + '" loading="lazy"></figure>';
  }

  function chapter(s, k, i) {
    var no = (k < 9 ? '0' : '') + (k + 1);
    var h = '<section class="dt-ch" id="dt-' + s.id + '">' +
      '<header class="dt-ch-h"><span class="dt-ch-no">' + no + '</span><h2><b>' + esc(s.en) + '</b><i>' + esc(s.cn) + '</i></h2></header>' +
      '<div class="dt-ch-txt"><p class="dt-ch-lead">' + esc(s.lead) + '</p>' +
      (s.notes && s.notes.length ? '<ul class="dt-ch-notes">' + s.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '') + '</div>';
    if (s.steps) h += '<ol class="dt-steps">' + s.steps.map(function (t, q) { return '<li><b>' + (q + 1) + '</b>' + esc(t) + '</li>'; }).join('') + '</ol>';
    if (s.cards) h += '<div class="dt-cards">' + s.cards.map(function (c) {
      return '<div class="dt-card"><span>' + esc(c[0]) + '</span><q>' + esc(c[1]) + '</q><p><b>&#8594; 改动</b>' + esc(c[2]) + '</p></div>'; }).join('') + '</div>';
    if (s.spread) h += s.spread.map(function (p) { return ff(PF(p[0]), p[1], 'ff-spread'); }).join('');
    if (s.tabs) {
      h += '<div class="dt-tabs" data-tabs><div class="dt-tab-bar">' + s.tabs.map(function (t, q) {
        return '<button class="dt-tab' + (q ? '' : ' on') + '" type="button" data-q="' + q + '"><b>' + (q < 9 ? '0' : '') + (q + 1) + '</b>' + esc(t[1]) + '</button>'; }).join('') + '</div>' +
        s.tabs.map(function (t, q) {
          return '<div class="dt-tab-p' + (q ? '' : ' on') + '" data-q="' + q + '"><p class="dt-tab-cap">' + esc(t[2]) + '</p>' + ff(PF(t[0]), t[1], 'ff-spread') + '</div>'; }).join('') + '</div>';
    }
    return h + '</section>';
  }

  function slip(i, look) {
    var src = document.querySelectorAll('#wTickets .tk')[i];
    if (!src) return '';
    var t = src.cloneNode(true);
    t.className = 'tk show dt-tk';
    var go = t.querySelector('.tk-go'); if (go) go.remove();
    var note = t.querySelector('.tk-note'), extra = document.createElement('div');
    extra.className = 'dt-tk-x';
    extra.innerHTML = '<p>' + esc(P[i].desc) + '</p>';
    if (note) note.parentNode.replaceChild(extra, note);
    return t.outerHTML;
  }

  function page(i) {
    var p = P[i], d = D[i], n = (i + 1) % N, nx = P[n], no = '0' + (i + 1);
    var look = d.secs.map(function (s, k) {
      return '<button class="dt-chip" type="button" data-to="' + s.id + '"><i>0' + (k + 1) + '</i>' + esc(s.cn) + '</button>';
    }).join('');
    return '' +
    '<section class="dt-hero">' +
      '<h1 class="sr-only">' + esc(p.cn) + ' · ' + esc(p.name) + '</h1>' +
            '<div class="dt-stage" data-drag="s"><img class="dt-tray" src="assets/tray_' + (i % 4 + 1) + '.webp" alt=""><img class="dt-scene" src="' + p.scene + '" alt="' + esc(p.cn) + ' 场景"></div>' +
      '<div class="dt-menu" data-drag="m"><div class="dt-mz"><span class="dt-mrail"></span><div class="dt-mclip">' + slip(i, look) + '</div></div></div>' +
      '<nav class="dt-index" aria-label="章节">' + look + '</nav><span class="dt-hint">SCROLL &#8595;</span>' +
    '</section>' +
    '<div class="dt-body">' + d.secs.map(function (s, k) { return chapter(s, k, i); }).join('') +
      '<section class="dt-ch dt-end"><header class="dt-ch-h"><span class="dt-ch-no">' + ((d.secs.length + 1) < 10 ? '0' : '') + (d.secs.length + 1) + '</span><h2><b>Last Call</b><i>最后一口</i></h2></header>' +
        '<p class="dt-quote">&#8220;' + esc(p.note) + '&#8221;</p>' +
        '<div class="dt-links"><a class="dt-pill" href="#" onclick="return false">视频 VIDEO &#8599;</a><a class="dt-pill" href="#" onclick="return false">完整作品集 PDF &#8599;</a></div>' +
      '</section>' +
    '</div>' +
    '<section class="dt-next" data-next="' + n + '" style="--nlt:' + Q.LIGHTS[n] + ';--ndk:' + Q.DARKS[n] + ';--nac:' + nx.ac + '">' +
      '<div class="dt-next-in">' +
        '<span class="dt-next-k">下一杯 · NEXT DRINK</span>' +
        '<img class="dt-next-img" src="' + nx.scene + '" alt="">' +
        '<b class="dt-next-t">' + esc(nx.cn) + '</b><i class="dt-next-e">' + esc(nx.drink[0]) + ' · ' + esc(nx.drink[1]) + '</i>' +
        '<button class="dt-pour" type="button" aria-label="下一杯：' + esc(nx.cn) + '"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="dt-pour-r" cx="50" cy="50" r="46"/></svg><span>0</span></button>' +
        '<span class="dt-next-s">继续往下滑，倒满就上 · KEEP SCROLLING TO POUR</span>' +
      '</div>' +
    '</section>';
  }

  // ---------------- shell ----------------
  var dt = document.createElement('div');
  dt.className = 'dt'; dt.id = 'dt'; dt.setAttribute('aria-hidden', 'true'); dt.setAttribute('role', 'dialog');
  dt.innerHTML = '<div class="dt-bg"></div><div class="dt-bar"><button class="dt-back" type="button">&#8592; 回到菜单 <i>BACK</i></button><span class="dt-count"></span></div><div class="dt-page"></div>';
  document.body.appendChild(dt);
  var pageEl = dt.querySelector('.dt-page'), count = dt.querySelector('.dt-count');
  var cur = -1, srcImg = null, busy = false, io = null;

  function theme(i) {
    dt.style.setProperty('--lt', Q.LIGHTS[i]); dt.style.setProperty('--dk', Q.DARKS[i]); dt.style.setProperty('--ac', P[i].ac);
    count.textContent = '0' + (i + 1) + ' / 0' + N;
  }

  // visible box of an <img> drawn with object-fit: contain
  function contentRect(img) {
    var r = img.getBoundingClientRect(), nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
    var s = Math.min(r.width / nw, r.height / nh), w = nw * s, h = nh * s;
    return { left: r.left + (r.width - w) / 2, top: r.top + (r.height - h) / 2, width: w, height: h };
  }
  function fly(src, a, b, dur) {
    return new Promise(function (done) {
      if (calm || !a || !b) return done();
      var c = new Image(); c.src = src; c.className = 'dt-fly';
      c.style.cssText = 'left:' + b.left + 'px;top:' + b.top + 'px;width:' + b.width + 'px;height:' + b.height + 'px;' +
        'transform:translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width) + ',' + (a.height / b.height) + ')';
      document.body.appendChild(c);
      c.getBoundingClientRect();
      c.style.transition = 'transform ' + dur + 'ms cubic-bezier(.7,0,.2,1)';
      c.style.transform = 'none';
      setTimeout(function () { done(c); }, dur);
    });
  }

  // text "decodes" into place, like a slip printer catching up
  var GLY = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=/<>';
  function scramble(el, delay) {
    var to = el.textContent, len = to.length, t0 = performance.now() + (delay || 0), dur = 420 + len * 18;
    if (calm) return;
    (function step(now) {
      var k = Math.max(0, (now - t0) / dur), out = '';
      for (var q = 0; q < len; q++) {
        var ch = to[q];
        out += (ch === ' ' || ch === '·' || q / len < k * 1.15 - 0.15) ? ch : GLY[(Math.random() * GLY.length) | 0];
      }
      el.textContent = k >= 1 ? to : out;
      if (k < 1) requestAnimationFrame(step);
    })(performance.now());
  }

  function wire() {
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { root: dt, rootMargin: '0px 0px -12% 0px' });
    pageEl.querySelectorAll('.ff, .dt-ch').forEach(function (el) { io.observe(el); });
  }

  function render(i) {
    cur = i; theme(i);
    pageEl.innerHTML = page(i);
    dt.scrollTop = 0; poured = false; setPour(0);
    wire(); applyTune();
  }

  function intro(fromRect, src) {
    var hero = pageEl.querySelector('.dt-scene');
    dt.classList.remove('shown'); void dt.offsetWidth;
    var go = function () {
      var to = contentRect(hero);
      hero.style.visibility = 'hidden';
      dt.classList.add('shown');
      fly(src, fromRect, to, 820).then(function (c) {
        hero.style.visibility = '';
        if (c) requestAnimationFrame(function () { c.remove(); });
        busy = false;
      });
    };
    if (hero.complete && hero.naturalWidth) go(); else hero.onload = go;
  }

  function open(i, img, keepHash) {
    if (busy || i < 0 || i >= N) return;
    busy = true;
    var from = img && img.naturalWidth ? contentRect(img) : null;
    srcImg = img || null;
    render(i);
    H.classList.add('dt-open'); dt.setAttribute('aria-hidden', 'false');
    if (srcImg) srcImg.style.visibility = 'hidden';
    if (!keepHash) history.pushState({ dt: i }, '', '#/work/' + SLUG[i]);
    intro(from, P[i].scene);
  }

  function close(fromPop) {
    if (cur < 0 || busy) return;
    busy = true;
    var hero = pageEl.querySelector('.dt-scene'), i = cur;
    var back = Q.jump(i) ? Q.cardImg(i) : null, heroVisible = dt.scrollTop < innerHeight * 0.5 && back;
    var done = function () {
      H.classList.remove('dt-open'); dt.setAttribute('aria-hidden', 'true'); dt.classList.remove('shown', 'leaving');
      if (back) back.style.visibility = '';
      pageEl.innerHTML = ''; cur = -1; busy = false;
    };
    if (srcImg && srcImg !== back) srcImg.style.visibility = '';
    if (heroVisible && !calm) {
      if (back) back.style.visibility = 'hidden';
      var a = contentRect(hero); hero.style.visibility = 'hidden';
      dt.classList.add('leaving');
      fly(P[i].scene, a, contentRect(back), 700).then(function (c) { done(); if (c) requestAnimationFrame(function () { c.remove(); }); });
    } else {
      dt.classList.add('leaving');
      setTimeout(done, calm ? 0 : 450);
    }
    if (!fromPop && location.hash.indexOf('#/work/') === 0) history.pushState({}, '', location.pathname + location.search);
  }

  // next drink: the ring fills as you scroll into the last screen; full → pour the next one
  var poured = false, ring = null, holdT = 0;
  function setPour(k) {
    var r = pageEl.querySelector('.dt-pour-r'), t = pageEl.querySelector('.dt-pour span');
    if (!r) return;
    r.style.strokeDashoffset = (289 * (1 - k)).toFixed(1);
    t.textContent = Math.round(k * 100);
  }
  function nextDrink() {
    if (poured || busy) return;
    poured = true; busy = true;
    var sec = pageEl.querySelector('.dt-next'), n = +sec.dataset.next, img = sec.querySelector('.dt-next-img');
    var from = contentRect(img);
    Q.jump(n);
    if (srcImg) srcImg.style.visibility = '';
    srcImg = Q.cardImg(n); if (srcImg) srcImg.style.visibility = 'hidden';
    render(n);
    history.replaceState({ dt: n }, '', '#/work/' + SLUG[n]);
    intro(from, P[n].scene);
  }
  dt.addEventListener('scroll', function () {
    dt.classList.toggle('past', dt.scrollTop > innerHeight * 0.85);
    var sec = pageEl.querySelector('.dt-next'); if (!sec || poured) return;
    var r = sec.getBoundingClientRect(), vh = innerHeight;
    var k = Math.max(0, Math.min(1, (vh - r.top) / r.height));
    setPour(k);
    clearTimeout(holdT);
    if (k >= 0.995) holdT = setTimeout(nextDrink, 280);           // a beat at the brim, then pour
  }, { passive: true });

  dt.addEventListener('click', function (e) {
    if (e.target.closest('.dt-back')) return close();
    if (e.target.closest('.dt-pour')) return nextDrink();
    var tb = e.target.closest('.dt-tab');
    if (tb) {
      var box = tb.closest('[data-tabs]'), q = tb.dataset.q;
      box.querySelectorAll('.dt-tab, .dt-tab-p').forEach(function (el) { el.classList.toggle('on', el.dataset.q === q); });
      box.querySelectorAll('.dt-tab-p.on .ff').forEach(function (f) { f.classList.add('in'); });
      return;
    }
    var z = e.target.closest('[data-zoom]');
    if (z) return zoom(z.dataset.zoom, z.querySelector('.ff-i'));
    var c = e.target.closest('.dt-chip');
    if (c) { var t = pageEl.querySelector('#dt-' + c.dataset.to); if (t) dt.scrollTo({ top: t.offsetTop - 70, behavior: calm ? 'auto' : 'smooth' }); }
  });
  // full-size reader for a spread: fills the width, scroll to read; click / Esc to put it back
  var zv = document.createElement('div'); zv.className = 'dt-zoom'; zv.innerHTML = '<img alt=""><span>点击任意处关闭 · ESC</span>';
  document.body.appendChild(zv);
  function zoom(src) { zv.querySelector('img').src = src; zv.scrollTop = 0; zv.classList.add('on'); }
  zv.addEventListener('click', function () { zv.classList.remove('on'); });
  addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (zv.classList.contains('on')) return zv.classList.remove('on');
    if (cur >= 0) close();
  });
  addEventListener('popstate', function () {
    var m = location.hash.match(/^#\/work\/([\w-]+)/), i = m ? SLUG.indexOf(m[1]) : -1;
    if (i < 0) { if (cur >= 0) close(true); }
    else if (i !== cur) { if (cur >= 0) { render(i); intro(null); } else open(i, null, true); }
  });

  // ---------------- ?tune: drag the slip and the scene, slide sizes, copy the numbers ----------------
  var TUNE = /[?&]tune\b/.test(location.search), tv = {};
  var KNOBS = [
    ['菜单', [['mx', '左右', 0, 70, 'vw', .5], ['my', '上下', 0, 50, 'vh', .5], ['mz', '大小', .8, 2.4, '', .05]]],
    ['场景', [['sx', '左右', 10, 100, 'vw', .5], ['sy', '上下', 0, 70, 'vh', .5], ['sh', '大小', 15, 100, 'vh', .5]]],
    ['托盘', [['dz', '大小', .5, 1.8, '', .02]]]
  ];
  var UNIT = {}; KNOBS.forEach(function (g) { g[1].forEach(function (k) { UNIT[k[0]] = k[4]; }); });
  try { tv = JSON.parse(localStorage.getItem('qz-tune') || '{}'); } catch (e) { tv = {}; }
  function applyTune() {
    if (!TUNE) return;
    var h = pageEl.querySelector('.dt-hero'); if (!h) return;
    Object.keys(tv).forEach(function (k) { h.style.setProperty('--' + k, tv[k] + UNIT[k]); });
    if (panel) panel.querySelectorAll('input').forEach(function (inp) {
      var v = tv[inp.name] != null ? tv[inp.name] : parseFloat(getComputedStyle(h).getPropertyValue('--' + inp.name));
      inp.value = v; inp.nextElementSibling.textContent = (+v).toFixed(UNIT[inp.name] ? 1 : 2) + UNIT[inp.name];
    });
  }
  function saveTune() { try { localStorage.setItem('qz-tune', JSON.stringify(tv)); } catch (e) {} applyTune(); }
  var panel = null;
  if (TUNE) {
    H.classList.add('dt-tuning');
    panel = document.createElement('div'); panel.className = 'dt-tune';
    panel.innerHTML = KNOBS.map(function (g) {
      return '<h4>' + g[0] + '</h4>' + g[1].map(function (k) {
        return '<label><span>' + k[1] + '</span><input type="range" name="' + k[0] + '" min="' + k[2] + '" max="' + k[3] + '" step="' + k[5] + '"><output></output></label>'; }).join('');
    }).join('') + '<div class="dt-tune-b"><button type="button" data-a="copy">复制数值</button><button type="button" data-a="reset">重置</button></div>' +
      '<p>菜单和场景也可以直接用鼠标拖。调好后点「复制数值」，把复制的内容发给我就行。数值只存在你这台电脑的浏览器里，别人看不到。</p>';
    document.body.appendChild(panel);
    panel.addEventListener('input', function (e) { var t = e.target; if (t.name) { tv[t.name] = +t.value; saveTune(); } });
    panel.addEventListener('click', function (e) {
      var a = e.target.dataset && e.target.dataset.a; if (!a) return;
      if (a === 'reset') { tv = {}; try { localStorage.removeItem('qz-tune'); } catch (x) {} var h = pageEl.querySelector('.dt-hero'); if (h) h.removeAttribute('style'); applyTune(); }
      if (a === 'copy') {
        var h2 = pageEl.querySelector('.dt-hero'), cs = getComputedStyle(h2);
        var txt = '.dt-hero { ' + Object.keys(UNIT).map(function (k) { return '--' + k + ': ' + cs.getPropertyValue('--' + k).trim() + ';'; }).join(' ') + ' }';
        (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { e.target.textContent = '已复制 ✓'; }, function () { window.prompt('复制下面这段发给我：', txt); });
        setTimeout(function () { e.target.textContent = '复制数值'; }, 1600);
      }
    });
    var drag = null;
    dt.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('[data-drag]'); if (!el || e.target.closest('.dt-chip')) return;
      var h = pageEl.querySelector('.dt-hero'), cs = getComputedStyle(h), m = el.dataset.drag === 'm';
      drag = { x: e.clientX, y: e.clientY, kx: m ? 'mx' : 'sx', ky: m ? 'my' : 'sy' };
      drag.vx = parseFloat(cs.getPropertyValue('--' + drag.kx)); drag.vy = parseFloat(cs.getPropertyValue('--' + drag.ky));
      el.setPointerCapture(e.pointerId); e.preventDefault();
    });
    dt.addEventListener('pointermove', function (e) {
      if (!drag) return;
      tv[drag.kx] = Math.round((drag.vx + (e.clientX - drag.x) / innerWidth * 100) * 2) / 2;
      tv[drag.ky] = Math.round((drag.vy + (e.clientY - drag.y) / innerHeight * 100) * 2) / 2;
      saveTune();
    });
    dt.addEventListener('pointerup', function () { drag = null; });
  }

  Q.open = function (i, img) { open(i, img); };
  // a link straight to a work (e.g. sent with an application): open it on arrival
  var m0 = location.hash.match(/^#\/work\/([\w-]+)/);
  if (m0 && SLUG.indexOf(m0[1]) >= 0) setTimeout(function () { open(SLUG.indexOf(m0[1]), null, true); }, 60);
})();
