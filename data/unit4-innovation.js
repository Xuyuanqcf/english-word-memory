/*
 * Unit 4 Innovation 期末考试范围词库。
 *
 * 只收录教材词表明确列出的 Short reading 14 AWL + 15 Offlist，以及
 * Extended reading 12 AWL + 17 Offlist，共 58 个范围词。
 * Highlighted、练习答案、词根、同义词和视听说词汇不属于考试范围，完整扩展版保存在
 * 本地归档 `本地归档/Unit4_非考试范围扩展/`，不进入应用或线上缓存。
 */
(() => {
  const US_PHONETICS = {
    acquire: "əkˈwaɪər",
    annual: "ˈænjuəl",
    capability: "ˌkeɪpəˈbɪləti",
    capacity: "kəˈpæsɪti",
    commission: "kəˈmɪʃən",
    conversion: "kənˈvərʒən",
    formula: "ˈfɔrmjələ",
    infrastructure: "ˌɪnfrəˈstrəktʃər",
    initiative: "ˌɪˈnɪʃətɪv",
    intervention: "ˌɪntərˈvɛnʃən",
    ministry: "ˈmɪnɪstri",
    subsidy: "ˈsəbsɪdi",
    transfer: "ˈtrænsfər",
    aircraft: "ˈɛrˌkræft",
    automotive: "ˌɔtəˈmoʊtɪv",
    concession: "kənˈsɛʃən",
    hybrid: "ˈhaɪbrɪd",
    infant: "ˈɪnfənt",
    inroads: "ˈɪnˌroʊdz",
    locomotive: "ˌloʊkəˈmoʊtɪv",
    massive: "ˈmæsɪv",
    plug: "pləg",
    renewable: "riˈnuəbəl",
    retrieve: "rɪˈtriv",
    spark: "spɑrk",
    tariff: "ˈtɛrəf",
    turbine: "ˈtərbaɪn",
    accessibility: "əkˌsɛsəˈbɪləti",
    analogy: "əˈnælədʒi",
    depress: "dɪˈprɛs",
    exclusively: "ɪkˈsklusɪvli",
    finalize: "ˈfaɪnəˌlaɪz",
    implementation: "ˌɪmpləmɛnˈteɪʃən",
    insightful: "ˈɪnˌsaɪtfəl",
    intense: "ˌɪnˈtɛns",
    pose: "poʊz",
    procedure: "prəˈsidʒər",
    restriction: "riˈstrɪkʃən",
    trigger: "ˈtrɪgər",
    aesthetics: "ɛsˈθɛtɪks",
    autonomy: "əˈtɑnəmi",
    crew: "kru",
    disregard: "ˌdɪsrɪˈgɑrd",
    feasibility: "ˌfizəˈbɪləti",
    impairment: "ɪmˈpɛrmənt",
    inhabitant: "ɪnˈhæbɪtənt",
    iterate: "ˈɪtəˌreɪt",
    loop: "lup",
    manufacture: "ˌmænjəˈfæktʃər",
    nuisance: "ˈnusəns",
    physiology: "ˌfɪziˈɑlədʒi",
    prototype: "ˈproʊtəˌtaɪp",
    stigmatization: "ˌstɪgmətəˈzeɪʃən",
    tailored: "ˈteɪlərd",
    transgenerational: "ˌtrænsdʒenəˈreɪʃənəl",
    wizard: "ˈwɪzərd",
  };

  const block = (reading, group, rows) =>
    rows.map((row, index) => {
      const [word, pos, senses, forms, example, translation] = row;
      return {
        id: `4-${reading}-${group}-${index + 1}`,
        word,
        phonetics: { uk: [], us: [`/${US_PHONETICS[word]}/`] },
        pos,
        senses: senses.split("|"),
        forms: forms.split("|"),
        example,
        translation,
        unit: 4,
        units: [4],
        unitName: "Innovation",
        reading,
        group,
        sourceLabel: `Unit 4 · ${reading === "A" ? "短篇" : "长篇"} · ${group}`,
      };
    });

  const entries = [
    ...block("A", "AWL", [
      ["acquire", "v.", "获得；习得；购得", "acquires|acquired|acquiring|acquisition", "Through trial and error, Huawei acquired the engineering knowledge it needed.", "通过反复试错，华为获得了所需的工程知识。"],
      ["annual", "adj. / n.", "每年的；年度的|年刊；一年生植物", "annually|annual report|annual growth", "The firm's annual report explains how it invests in research.", "公司的年度报告说明了它如何投资研发。"],
      ["capability", "n.", "能力；才能；性能", "capabilities|capable|incapable", "Both companies are strengthening their research capabilities.", "两家公司都在加强研发能力。"],
      ["capacity", "n.", "容量；产能；能力", "capacities|production capacity|at full capacity", "New machinery could increase production capacity by 25 percent.", "新机器可以把生产能力提高 25%。"],
      ["commission", "n. / v.", "委员会；佣金|正式委托；委任", "commissions|commissioned|commissioning|European Commission", "The company commissioned designs from outside firms.", "这家公司委托外部公司进行设计。"],
      ["conversion", "n.", "转化；转变；改造", "conversions|convert|converted|converting", "The conversion of older factories to cleaner energy will take years.", "把老工厂改用更清洁的能源需要数年时间。"],
      ["formula", "n.", "公式；方案；配方", "formulas|formulae|successful formula", "Local demand plus technology transfer became a successful formula.", "本地需求加技术转让成了一种成功方案。"],
      ["infrastructure", "n.", "基础设施；基础建设", "infrastructures|infrastructural|recharging infrastructure", "Investment in recharging infrastructure supports electric vehicles.", "对充电基础设施的投资支持了电动汽车发展。"],
      ["initiative", "n.", "倡议；新方案；主动性", "initiatives|initiate|initiated|take the initiative", "The Belt and Road Initiative supports infrastructure investment.", "“一带一路”倡议支持基础设施建设投资。"],
      ["intervention", "n.", "干预；介入", "interventions|intervene|intervened|government intervention", "The success of government intervention depended on local market demand.", "政府干预能否成功，取决于本地市场需求。"],
      ["ministry", "n.", "（政府的）部；部门", "ministries|minister|ministerial", "China's Ministry of Railways launched the high-speed rail programme.", "中国铁道部启动了这个高速铁路项目。"],
      ["subsidy", "n.", "补贴；补助金", "subsidies|subsidize|subsidized", "Government subsidies supported hospital purchases of Chinese equipment.", "政府补贴支持医院采购中国制造的设备。"],
      ["transfer", "v. / n.", "转移；转让|转移；换乘", "transfers|transferred|transferring|technology transfer", "Technology transfer helped Chinese firms gain engineering knowledge.", "技术转让帮助中国企业获得了工程知识。"],
    ]),
    ...block("A", "OFF", [
      ["aircraft", "n.", "飞机；航空器", "aircraft|aircraft manufacturing|passenger aircraft", "Commercial aircraft require millions of components.", "商用飞机需要数百万个零部件。"],
      ["automotive", "adj.", "汽车的；汽车工业的", "automotive industry|automobile|automotive manufacturing", "Automotive manufacturing learned more slowly in the period described.", "在文中所述时期，汽车制造业的学习速度较慢。"],
      ["concession", "n.", "让步；特许权；租借地", "concessions|concede|concessionary", "The government granted concessions to private telephone companies.", "政府向私营电话公司授予了特许经营权。"],
      ["hybrid", "n. / adj.", "混合物；混合体|混合动力的", "hybrids|electric hybrid|hybrid vehicle", "The tayberry is a hybrid of a blackberry and a raspberry.", "泰莓是黑莓和覆盆子的杂交品种。"],
      ["infant", "n. / adj.", "婴儿；幼儿|初创的；新生的", "infants|infant industry|infant formula", "Governments sometimes protect an infant industry while it is young.", "政府有时会在新兴产业刚起步时予以保护。"],
      ["inroads", "n.", "侵入；进展；突破", "inroad|make inroads into|made inroads into", "Chinese medical-equipment firms have made inroads into overseas markets.", "中国医疗设备企业已进入海外市场并取得进展。"],
      ["locomotive", "n.", "机车；火车头", "locomotives|locomotive design", "The CRH380 was the first locomotive designed by Chinese industry.", "CRH380 是中国工业界设计的第一款机车。"],
      ["massive", "adj.", "巨大的；大量的；沉重的", "more massive|most massive|massively", "The plan sparked massive investment in wind generation.", "该计划引发了风力发电领域的巨额投资。"],
      ["plug", "n. / v.", "插头；插座|插入；接通电源", "plugs|plugged|plugging|plug in|plug-in", "Electric plug-ins still made up a small share of car sales.", "插电式汽车在汽车销量中仍只占很小比例。"],
      ["renewable", "adj.", "可再生的；可恢复的", "renew|renewed|renewal|renewable energy", "The plan aimed to get 30 percent of energy from renewable sources.", "该计划目标是从可再生能源获得 30% 的能源。"],
      ["retrieve", "v.", "取回；检索；挽回", "retrieves|retrieved|retrieving|retrieval", "The system can retrieve the information quickly.", "这个系统可以迅速检索信息。"],
      ["spark", "v. / n.", "引发；激起|火花；诱因", "sparks|sparked|sparking|spark massive investment", "Demand for high-speed trains sparked massive investment.", "高速列车的需求引发了巨额投资。"],
      ["tariff", "n.", "关税；价目表", "tariffs|impose a tariff|tariff barrier", "High tariffs on imported cars limited competition.", "进口汽车的高关税限制了竞争。"],
      ["turbine", "n.", "涡轮机；汽轮机", "turbines|wind turbine|gas turbine", "Wind turbines transform moving air into electricity.", "风力涡轮机把流动的空气转化为电能。"],
    ]),
    ...block("B", "AWL", [
      ["accessibility", "n.", "无障碍；可及性；易理解性", "accessible|accessibly|inaccessible|accessible to", "The sink table was designed for transgenerational accessibility.", "这款洗手台按跨代通用的无障碍理念设计。"],
      ["analogy", "n.", "类推；类比；相似", "analogies|analogous|draw an analogy between", "He drew an analogy between the brain and a vast computer.", "他把大脑比作一台庞大的计算机。"],
      ["depress", "v.", "压低；使沮丧；使萧条", "depresses|depressed|depressing|depression", "The research results were depressing because many homes were unsuitable.", "研究结果令人沮丧，因为许多住宅都不合适。"],
      ["exclusively", "adv.", "专门地；唯一地；排他地", "exclusive|exclude|exclusion|exclusivity", "Its functions are not exclusively tailored to older people.", "它的功能并非只针对老年人设计。"],
      ["finalize", "v.", "最后确定；定稿；定案", "finalizes|finalized|finalizing|finalization", "We will finalize the paper after presenting the conclusions.", "我们将在陈述结论后完成论文定稿。"],
      ["implementation", "n.", "实施；执行；落实", "implement|implemented|implementing|implementable", "The final prototype encouraged the company to go through with implementation.", "最终原型促使公司继续推进实施。"],
      ["insightful", "adj.", "有深刻见解的；富有洞察力的", "insightfully|insight|insights", "This is a critical study that features an insightful analysis.", "这是一项包含深刻分析的批判性研究。"],
      ["intense", "adj.", "强烈的；紧张的；密集的", "intensely|intensity|intensify", "The team faced intense pressure to turn a concept into a product.", "团队面临把概念变成产品的巨大压力。"],
      ["pose", "v.", "提出；造成；摆姿势", "poses|posed|posing|pose a challenge", "Communication between the two locations posed a serious challenge.", "两个地点之间的沟通构成了严重挑战。"],
      ["procedure", "n.", "程序；过程；手续", "procedures|procedural", "The speaker explained the procedure for applying for a patent.", "演讲者解释了申请专利的程序。"],
      ["restriction", "n.", "限制；约束；限制规定", "restrictions|restrict|restricted|restrictive", "The final product faced strict price and manufacturing restrictions.", "最终产品面临严格的价格和制造限制。"],
      ["trigger", "n. / v.", "诱因；扳机|触发；激起", "triggers|triggered|triggering|triggered by", "Fear is often used as a trigger to buy a product.", "恐惧常被用作促使人们购买产品的诱因。"],
    ]),
    ...block("B", "OFF", [
      ["aesthetics", "n.", "美学；审美；外观美感", "aesthetic|aesthetically|aesthetic appeal", "The new building has little aesthetic appeal.", "这座新建筑缺乏审美吸引力。"],
      ["autonomy", "n.", "自主；自主权；自治", "autonomous|autonomously", "The team wanted older people to gain more autonomy at home.", "团队希望老年人在家中获得更多自主权。"],
      ["crew", "n.", "全体工作人员；一队人员；船员", "crews|crew member|crew up", "The Potsdam crew spent two and a half days a week on the challenge.", "波茨坦团队的成员每周花两天半完成这项挑战。"],
      ["disregard", "v. / n.", "忽视；漠视|漠视；不顾", "disregards|disregarded|disregarding|with disregard for", "People may disregard signs of aging until they can no longer be ignored.", "人们可能一直忽视衰老的迹象，直到再也无法忽略。"],
      ["feasibility", "n.", "可行性；可能性", "feasible|infeasible|technically feasible", "The team studied the technical feasibility of the design.", "团队研究了这个设计的技术可行性。"],
      ["impairment", "n.", "损伤；损害；障碍", "impair|impaired|impairing|hearing impairment", "People prefer to hide the impairments of old age.", "人们往往更愿意掩饰年老带来的功能损伤。"],
      ["inhabitant", "n.", "居民；栖居者", "inhabitants|inhabit|inhabited|inhabitable", "The students interviewed inhabitants of an elderly house near Paris.", "学生们采访了巴黎附近一家养老住宅的居民。"],
      ["iterate", "v.", "反复改进；重复；迭代", "iterates|iterated|iterating|iteration|iterative", "They iterated their prototype and improved it step by step.", "他们反复修改原型，并逐步改进它。"],
      ["loop", "n. / v.", "循环；环；回路|使成环；循环", "loops|looped|looping|feedback loop|iteration loop", "Positive feedback may form a vicious cycle or loop.", "正反馈可能形成恶性循环。"],
      ["manufacture", "v. / n.", "制造；生产|制造业；制造品", "manufactures|manufactured|manufacturing|manufacturer", "The furniture had to be manufactured in France.", "这件家具必须在法国制造。"],
      ["nuisance", "n.", "讨厌的人或事；困扰", "nuisances|a public nuisance", "Filling out all these forms is a nuisance.", "填写所有这些表格真让人心烦。"],
      ["physiology", "n.", "生理学；生理机能", "physiological|physiologist|physiologically", "The team interviewed experts in elderly psychology and physiology.", "团队采访了老年心理学和生理学专家。"],
      ["prototype", "n.", "原型；样机；雏形", "prototypes|prototypical|prototyping", "Manufacturers built a prototype for the forthcoming trade fair.", "制造商为即将举行的交易会制作了一台样机。"],
      ["stigmatization", "n.", "污名化；使蒙受污名", "stigmatize|stigmatized|stigmatizing|stigma", "The team wanted to avoid the stigmatization of elderly users.", "团队希望避免给老年使用者贴上负面标签。"],
      ["tailored", "adj.", "专门调整的；定制的", "tailor|tailoring|tailor-made|tailored to", "Its functions are not exclusively tailored to older people.", "它的功能并非只针对老年人设计。"],
      ["transgenerational", "adj.", "跨代的；代际相传的", "generation|intergenerational|across generations", "The sink table was designed for transgenerational accessibility.", "这款洗手台按跨代通用的无障碍理念设计。"],
      ["wizard", "n.", "巫师；高手；奇才", "wizards|wizardry|Wizard of Oz prototype", "The first design was a “Wizard of Oz” prototype operated behind the scenes.", "第一版设计是一个由幕后人员操作原型的“绿野仙踪”式测试。"],
    ]),
  ];

  const existingGroups = {
    component: "AWL",
    barrier: "OFF",
  };
  window.LEXICON.forEach((entry) => {
    if (!existingGroups[entry.word]) return;
    entry.units = [...new Set([...(entry.units || [entry.unit]), 4])];
    entry.unit4Groups = [existingGroups[entry.word]];
  });
  window.LEXICON.push(...entries);
  const shortAwl = [
    "acquire",
    "annual",
    "capability",
    "capacity",
    "commission",
    "component",
    "conversion",
    "formula",
    "infrastructure",
    "initiative",
    "intervention",
    "ministry",
    "subsidy",
    "transfer",
  ];
  const shortOfflist = [
    "aircraft",
    "automotive",
    "barrier",
    "concession",
    "hybrid",
    "infant",
    "inroads",
    "locomotive",
    "massive",
    "plug",
    "renewable",
    "retrieve",
    "spark",
    "tariff",
    "turbine",
  ];
  const extendedAwl = entries
    .filter((entry) => entry.reading === "B" && entry.group === "AWL")
    .map((entry) => entry.word);
  const extendedOfflist = entries
    .filter((entry) => entry.reading === "B" && entry.group === "OFF")
    .map((entry) => entry.word);
  window.UNIT4_INNOVATION = {
    name: "Unit 4 Innovation",
    scope: "教材附录 AWL + Offlist",
    shortAwl,
    shortOfflist,
    extendedAwl,
    extendedOfflist,
    awl: [...shortAwl, ...extendedAwl],
    offlist: [...shortOfflist, ...extendedOfflist],
    entries,
    existing: Object.keys(existingGroups),
    archivedOutsideScope: "本地归档/Unit4_非考试范围扩展/",
  };
})();
