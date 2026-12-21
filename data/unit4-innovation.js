/*
 * Unit 4 Innovation 期末考试范围词库。
 *
 * 只收录教材附录明确列出的 12 个 AWL 与 17 个 Offlist，共 29 个词。
 * 练习答案里的搭配、词根、同义词和视听说词汇不属于考试范围，完整扩展版保存在
 * 本地归档 `本地归档/Unit4_非考试范围扩展/`，不进入应用或线上缓存。
 */
(() => {
  const US_PHONETICS = {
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

  const block = (group, rows) =>
    rows.map((row, index) => {
      const [word, pos, senses, forms, example, translation] = row;
      return {
        id: `4-B-${group}-${index + 1}`,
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
        reading: "B",
        group,
        sourceLabel: `Unit 4 · 长篇 · ${group}`,
      };
    });

  const entries = [
    ...block("AWL", [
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
    ...block("OFF", [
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

  window.LEXICON.push(...entries);
  window.UNIT4_INNOVATION = {
    name: "Unit 4 Innovation",
    scope: "教材附录 AWL + Offlist",
    awl: entries.filter((entry) => entry.group === "AWL").map((entry) => entry.word),
    offlist: entries.filter((entry) => entry.group === "OFF").map((entry) => entry.word),
    entries,
    archivedOutsideScope: "本地归档/Unit4_非考试范围扩展/",
  };
})();
