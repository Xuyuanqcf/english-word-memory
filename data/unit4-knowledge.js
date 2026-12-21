/*
 * Unit 4 Innovation 期末考试范围的词族与易混辨析。
 * 词族可以把范围词连接到派生词和近义词，但主词条只属于 AWL 与 Offlist。
 */
(() => {
  const term = (word, pos, meaning) => ({ word, pos, meaning });
  const contrastTerm = (word, pos, meaning, cue) => ({ word, pos, meaning, cue });
  const family = (id, relation, title, note, rows) => ({
    id,
    relation,
    title,
    note,
    terms: rows.map((row) => term(...row)),
  });
  const contrast = (id, title, rule, rows) => ({
    id,
    title,
    rule,
    terms: rows.map((row) => contrastTerm(...row)),
  });

  globalThis.WORD_KNOWLEDGE.families.push(
    family("u4-scope-access", "派生链", "access / accessible / accessibility", "access 是进入或使用权；accessible 指可到达、可获得；accessibility 是宾语位置上的“可及性、无障碍性”。", [
      ["access", "n. / v.", "通道；使用权；访问"],
      ["accessible", "adj.", "可到达的；可获得的"],
      ["accessibility", "n.", "无障碍；可及性"],
      ["inaccessible", "adj.", "无法到达的"],
      ["accessible to", "phr.", "可供……使用"],
    ]),
    family("u4-scope-analogy", "派生链", "analogy / analogous：按对应关系作比较", "analogy 是在两个不同事物间找结构上的相似；analogous 是形容词“类似的”。", [
      ["analogy", "n.", "类推；类比；相似"],
      ["analogies", "n.", "类比（复数）"],
      ["analogous", "adj.", "类似的；可类比的"],
      ["draw an analogy between", "phr.", "在……之间作类比"],
    ]),
    family("u4-scope-depress", "派生链", "depress：向下压", "depress 既可使情绪低落，也可指压低价格、经济或活力；depressing 是令人沮丧的。", [
      ["depress", "v.", "压低；使沮丧；使萧条"],
      ["depressed", "adj.", "沮丧的；萧条的"],
      ["depressing", "adj.", "令人沮丧的"],
      ["depression", "n.", "抑郁；萧条；压低"],
    ]),
    family("u4-scope-exclusive", "同根词族", "exclude / exclusive：排除在外、只给特定对象", "exclusive 作形容词是独有的、排他的；exclusively 是副词“专门地、唯一地”；exclude 是动词“排除”。", [
      ["exclude", "v.", "排除；不包括"],
      ["exclusive", "adj.", "独有的；排他的"],
      ["exclusively", "adv.", "专门地；唯一地"],
      ["exclusion", "n.", "排除；排斥"],
      ["exclusivity", "n.", "专属性；排他性"],
    ]),
    family("u4-scope-final", "派生链", "final / finalize：最后、最终确定", "final 是最后的；finalize 是动词“最终确定”；finalization 是定稿或定案过程。", [
      ["final", "adj. / n.", "最终的；决赛"],
      ["finalize", "v.", "最后确定；定稿"],
      ["finalized", "adj. / v.", "已定案的"],
      ["finalization", "n.", "最终确定"],
    ]),
    family("u4-scope-implement", "派生链", "implement / implementation：落到操作中", "implement 是动词“付诸实施”；implementation 是实施过程；两词词性不同，不能互换。", [
      ["implement", "v. / n.", "实施；工具"],
      ["implemented", "adj. / v.", "已实施的"],
      ["implementing", "v.", "正在实施"],
      ["implementation", "n.", "实施；执行；落实"],
    ]),
    family("u4-scope-insight", "派生链", "insight / insightful：看见内在本质", "insight 是深入看到本质的理解；insightful 是“有深刻见解的”；insightfully 是副词。", [
      ["insight", "n.", "洞察力；深刻见解"],
      ["insights", "n.", "见解（复数）"],
      ["insightful", "adj.", "有深刻见解的"],
      ["insightfully", "adv.", "富有洞察力地"],
    ]),
    family("u4-scope-intense", "派生链", "intense / intensity：强度很高", "intense 表示程度强烈或过程紧张；intensity 是强度；intensify 是动词“加强”。", [
      ["intense", "adj.", "强烈的；紧张的"],
      ["intensely", "adv.", "强烈地；紧张地"],
      ["intensity", "n.", "强度；紧张程度"],
      ["intensify", "v.", "加强；加剧"],
    ]),
    family("u4-scope-pose", "词形与搭配", "pose：把问题或局面摆出来", "pose a question 是提出问题，pose a threat/challenge 是构成威胁或挑战，pose for a photo 是摆姿势。", [
      ["pose", "v.", "提出；造成；摆姿势"],
      ["posed", "v.", "提出；造成（过去式）"],
      ["pose a challenge", "phr.", "构成挑战"],
      ["pose a threat", "phr.", "构成威胁"],
    ]),
    family("u4-scope-procedure", "派生链", "proceed / procedure：向前走、按步骤做", "procedure 是完成某任务的一套程序；process 更广，可指持续变化的全过程。", [
      ["proceed", "v.", "继续进行；前往"],
      ["procedure", "n.", "程序；过程；手续"],
      ["procedures", "n.", "程序（复数）"],
      ["procedural", "adj.", "程序的；手续上的"],
    ]),
    family("u4-scope-restrict", "派生链", "restrict / restriction：拉紧、限定", "restrict 是动词“限制”；restriction 是限制规定；restrictive 是“限制性的”。", [
      ["restrict", "v.", "限制；约束"],
      ["restricted", "adj.", "受限制的"],
      ["restriction", "n.", "限制；限制规定"],
      ["restrictive", "adj.", "限制性的"],
    ]),
    family("u4-scope-trigger", "派生链", "trigger：扳机、触发因素", "trigger 作名词是扳机或诱因，作动词是“触发”；triggered 是被触发的或由某事引发的。", [
      ["trigger", "n. / v.", "扳机；诱因；触发"],
      ["triggered", "adj. / v.", "被触发的"],
      ["triggering", "n. / v.", "触发；激起"],
      ["trigger a response", "phr.", "引起反应"],
    ]),
    family("u4-scope-aesthetics", "派生链", "aesthetic / aesthetics：审美与美感", "aesthetic 可作形容词“审美的”；aesthetics 是名词“美学、外观美感”；aesthetically 是“在审美上”。", [
      ["aesthetic", "adj. / n.", "审美的；美学"],
      ["aesthetics", "n.", "美学；审美；外观美感"],
      ["aesthetically", "adv.", "审美上；美观地"],
      ["aesthetic appeal", "n.", "审美吸引力"],
    ]),
    family("u4-scope-autonomy", "同根词族", "autos + nomos：自己制定规则", "autonomy 是自主权或自治；autonomous 是自主的；independence 更强调不依赖。", [
      ["autonomy", "n.", "自主；自主权；自治"],
      ["autonomous", "adj.", "自主的；自治的"],
      ["autonomously", "adv.", "自主地"],
      ["independent", "adj.", "独立的"],
    ]),
    family("u4-scope-crew", "词形与搭配", "crew：一起工作的一队人", "crew 是集合名词，可指船员、机组或项目团队；crews 指多个团队。", [
      ["crew", "n.", "全体工作人员；一队人"],
      ["crews", "n.", "多个团队；船员（复数）"],
      ["crew member", "n.", "队员；机组人员"],
      ["crew up", "phr.", "搞砸（口语）"],
    ]),
    family("u4-scope-regard", "派生链", "regard / disregard：看待、顾及", "disregard 是不顾或不理会；regardless of 是“不管”；ignore 是普通动词“忽略”。", [
      ["regard", "v. / n.", "看待；尊重；关注"],
      ["disregard", "v. / n.", "忽视；漠视"],
      ["disregarded", "v.", "忽视（过去式）"],
      ["regardless of", "phr.", "不管；不顾"],
    ]),
    family("u4-scope-feasible", "派生链", "feasibility：能做成的性质", "feasible 是可行的；feasibility 是可行性；infeasible 是不可行的。", [
      ["feasible", "adj.", "可行的"],
      ["infeasible", "adj.", "不可行的"],
      ["feasibility", "n.", "可行性；可能性"],
      ["technical feasibility", "n.", "技术可行性"],
    ]),
    family("u4-scope-impair", "派生链", "impair / impairment：能力或功能受损", "impair 是动词“损害”；impaired 可指受损的；impairment 是损伤或障碍。", [
      ["impair", "v.", "损害；削弱"],
      ["impaired", "adj.", "受损的；有障碍的"],
      ["impairment", "n.", "损伤；损害；障碍"],
      ["hearing impairment", "n.", "听力障碍"],
    ]),
    family("u4-scope-inhabit", "派生链", "inhabit / inhabitant：住在其中", "inhabit 是居住于；inhabitant 是居民；inhabited 是有人居住的。", [
      ["inhabit", "v.", "居住于；栖居"],
      ["inhabitant", "n.", "居民；栖居者"],
      ["inhabitants", "n.", "居民（复数）"],
      ["inhabited", "adj.", "有人居住的"],
    ]),
    family("u4-scope-iterate", "同根词族", "iterate：一轮轮重复并改进", "iterate 是对版本或步骤反复执行并改进；reiterate 是再次强调；repetition 只是重复，不必改进。", [
      ["iterate", "v.", "反复改进；重复；迭代"],
      ["iterated", "adj. / v.", "反复改进的"],
      ["iteration", "n.", "迭代；反复"],
      ["iterative", "adj.", "迭代的；反复改进的"],
    ]),
    family("u4-scope-loop", "词形与搭配", "loop：首尾相接的环或循环", "loop 可指回路、循环或反馈环；feedback loop 是反馈循环；iteration loop 是反复改进的循环。", [
      ["loop", "n. / v.", "循环；环；回路"],
      ["loops", "n.", "循环（复数）"],
      ["feedback loop", "n.", "反馈循环"],
      ["iteration loop", "n.", "迭代循环"],
    ]),
    family("u4-scope-manufacture", "派生链", "manufacture / manufacturer：制造", "manufacture 是制造或制造业；manufacturer 是制造商；manufacturing 是制造过程。", [
      ["manufacture", "v. / n.", "制造；生产；制造业"],
      ["manufactured", "adj.", "制造的；人造的"],
      ["manufacturer", "n.", "制造商"],
      ["manufacturing", "n.", "制造业；制造过程"],
    ]),
    family("u4-scope-nuisance", "词形与搭配", "nuisance：令人烦恼的人或事", "nuisance 是可数名词，强调麻烦；它不一定造成严重伤害，annoyance 更直接指恼怒情绪。", [
      ["nuisance", "n.", "讨厌的人或事；困扰"],
      ["nuisances", "n.", "麻烦事（复数）"],
      ["a public nuisance", "n.", "妨害公众的事物"],
      ["annoyance", "n.", "烦恼；令人生气的事"],
    ]),
    family("u4-scope-physiology", "派生链", "physiology：身体的运行机制", "physiology 是生理学或生理机能；physiological 是生理的；physiologist 是生理学家。", [
      ["physiology", "n.", "生理学；生理机能"],
      ["physiological", "adj.", "生理的"],
      ["physiologist", "n.", "生理学家"],
      ["physically", "adv.", "身体上；物理上"],
    ]),
    family("u4-scope-prototype", "派生链", "prototype：最早供测试的类型", "prototype 是供测试和改进的原型或样机；prototypical 是典型的；prototyping 是原型制作。", [
      ["prototype", "n.", "原型；样机"],
      ["prototypes", "n.", "原型（复数）"],
      ["prototypical", "adj.", "典型的；原型的"],
      ["prototyping", "n.", "原型制作"],
    ]),
    family("u4-scope-stigma", "派生链", "stigma / stigmatization：污名及其形成过程", "stigma 是污名本身；stigmatize 是使某人蒙污名；stigmatization 是名词“污名化过程”。", [
      ["stigma", "n.", "污名；耻辱"],
      ["stigmatize", "v.", "使蒙污名；污名化"],
      ["stigmatized", "adj.", "被污名化的"],
      ["stigmatization", "n.", "污名化；使蒙受污名"],
    ]),
    family("u4-scope-tailor", "派生链", "tailor / tailored：按需要专门调整", "tailor 作动词是“专门调整”；tailored 是形容词“专为……调整的”；tailor-made 是定制的。", [
      ["tailor", "v. / n.", "按需调整；裁缝"],
      ["tailored", "adj.", "专门调整的；定制的"],
      ["tailoring", "n.", "裁制；按需调整"],
      ["tailor-made", "adj.", "定制的；特别合适的"],
      ["tailored to", "phr.", "专为……设计"],
    ]),
    family("u4-scope-generation", "构词链", "transgenerational：跨越一代又一代", "generation 是一代人；intergenerational 是代际之间的；transgenerational 强调跨越多个世代。", [
      ["generation", "n.", "一代；产生"],
      ["intergenerational", "adj.", "代际之间的"],
      ["transgenerational", "adj.", "跨代的；代际相传的"],
      ["across generations", "phr.", "跨越数代人"],
    ]),
    family("u4-scope-wizard", "词形与搭配", "wizard：巫师，也指技术高手", "wizard 是男巫或某领域高手；Wizard of Oz prototype 是让幕后人员代替尚未完成的自动功能。", [
      ["wizard", "n.", "巫师；高手；奇才"],
      ["wizards", "n.", "巫师（复数）"],
      ["wizardry", "n.", "魔法；高超技艺"],
      ["Wizard of Oz prototype", "n.", "“绿野仙踪”式原型"],
    ]),
  );

  globalThis.WORD_KNOWLEDGE.contrasts.push(
    contrast("u4-scope-accessibility", "accessibility · access · inclusion", "accessibility 强调环境或信息能被有不同需要的人使用；access 是进入或使用权；inclusion 是让每个人真正参与其中。", [
      ["accessibility", "n.", "无障碍；可及性", "常描述产品、建筑、网站是否消除障碍"],
      ["access", "n. / v.", "通道；访问", "强调能否进入或取得"],
      ["inclusion", "n.", "包容；纳入", "强调每个人是否真正参与"],
      ["exclusion", "n.", "排除；排斥", "与 inclusion 相对，也可由 exclude 派生"],
    ]),
    contrast("u4-scope-exclusively", "exclusively · only · solely", "exclusively 强调“专门、排他地，不给其他对象”；only 最普通；solely 强调唯一原因或唯一依靠。", [
      ["exclusively", "adv.", "专门地；排他地", "The service is exclusively for members."],
      ["only", "adv.", "仅仅；唯一地", "范围和语气最普通"],
      ["solely", "adv.", "唯一地；完全地", "常强调唯一原因或依靠"],
      ["exclusive", "adj.", "独有的；排他的", "exclusively 的形容词形式"],
    ]),
    contrast("u4-scope-analogy", "analogy · metaphor · simile", "analogy 重在解释结构关系；metaphor 把 A 直接说成 B；simile 用 like/as 明示比较。", [
      ["analogy", "n.", "类比", "draw an analogy between the brain and a computer"],
      ["metaphor", "n.", "隐喻", "The mind is a computer"],
      ["simile", "n.", "明喻", "The mind is like a computer"],
      ["comparison", "n.", "比较", "可比较相同点，也可比较不同点"],
    ]),
    contrast("u4-scope-aesthetics", "aesthetics · aesthetic · beauty", "aesthetics 是研究美感的名词或外观美感；aesthetic 是形容词或单数“审美观”；beauty 是美的性质或具体美好之物。", [
      ["aesthetics", "n.", "美学；外观美感", "design and aesthetics"],
      ["aesthetic", "adj. / n.", "审美的；审美观", "aesthetic appeal"],
      ["aesthetically", "adv.", "审美上；从美观角度", "The product is aesthetically appealing."],
      ["beauty", "n.", "美；美好的事物", "更直接，不必指理论或设计风格"],
    ]),
    contrast("u4-scope-disregard", "disregard · ignore · neglect · overlook", "disregard 是明知却不顾；ignore 是故意不理会；neglect 是未尽照顾责任；overlook 可能只是没注意或有意不追究。", [
      ["disregard", "v. / n.", "不顾；漠视", "disregard a warning"],
      ["ignore", "v.", "忽视；不理会", "I smiled, but she ignored me"],
      ["neglect", "v. / n.", "疏忽；未照顾", "neglect a duty or child"],
      ["overlook", "v.", "忽略；没注意；宽恕", "可能无意，也可能有意不追究"],
    ]),
    contrast("u4-scope-impairment", "impair · impaired · impairment", "impair 是动词；impaired 描述功能受损；impairment 是损伤或障碍的名词。", [
      ["impair", "v.", "损害；削弱", "Alcohol can impair memory."],
      ["impaired", "adj.", "受损的；有障碍的", "visually impaired"],
      ["impairment", "n.", "损伤；障碍", "hearing impairment"],
      ["disability", "n.", "残障；失能", "范围更广，不一定因病或伤造成"],
    ]),
    contrast("u4-scope-iterate", "iterate · repeat · replicate", "iterate 是重复一轮并改进；repeat 只是再做一次；replicate 是照原样复制或复现。", [
      ["iterate", "v.", "反复改进；迭代", "iterate a prototype"],
      ["repeat", "v.", "重复", "不必然包含改进"],
      ["replicate", "v.", "复制；复现", "replicate an experiment"],
      ["reproduce", "v.", "再现；繁殖", "reproduce a result"],
    ]),
    contrast("u4-scope-nuisance", "nuisance · annoyance · trouble", "nuisance 指惹麻烦的人或事；annoyance 强调令人心烦；trouble 更广，可指困难或危险。", [
      ["nuisance", "n.", "讨厌的人或事", "Forms can be a nuisance."],
      ["annoyance", "n.", "烦恼；令人生气的事", "侧重恼怒情绪"],
      ["trouble", "n.", "麻烦；困难", "范围更广"],
      ["inconvenience", "n.", "不便", "侧重打乱方便或安排"],
    ]),
    contrast("u4-scope-stigma", "stigma · stigmatize · stigmatization", "stigma 是污名；stigmatize 是动词“污名化”；stigmatization 是这一过程或结果的名词。", [
      ["stigma", "n.", "污名；耻辱", "the stigma of aging"],
      ["stigmatize", "v.", "使蒙污名", "Products can stigmatize their users."],
      ["stigmatization", "n.", "污名化过程", "the stigmatization of older people"],
      ["stereotyped", "adj.", "被套上刻板印象的", "stereotype 指过度简化的群体印象"],
    ]),
    contrast("u4-scope-tailored", "tailor · tailored · tailor-made", "tailor 是动词“调整”；tailored 是形容词“按需要调整过的”；tailor-made 强调专门定做，语气更强。", [
      ["tailor", "v. / n.", "按需调整；裁缝", "tailor a service to user needs"],
      ["tailored", "adj.", "专门调整的；定制的", "tailored to older users"],
      ["tailor-made", "adj.", "定做的；特别合适的", "a tailor-made solution"],
      ["customized", "adj.", "按客户要求定制的", "customize a product"],
    ]),
  );
})();
