import type { PolicyContent } from '../policy-types.ts';

export const prevailingWage: PolicyContent = {
  id: 'prevailing-wage',
  path: 'H-1B',
  tone: 'amber',
  effectState: 'not-in-effect',
  checkedOn: "2026-12-11",
  related: ['h1b-weighted-selection', 'h1b-fee'],
  process: {
    kind: 'federal-rulemaking',
    lastCompletedStage: 4,
    activeStage: null,
    nextStage: 5,
  },
  sources: [
    {
      href: 'https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25225.pdf',
      zh: '联邦公报 · 12·11 最终规则（91 FR 82032）',
      en: 'Federal Register · December 11 final rule (91 FR 82032)',
    },
    {
      href: 'https://public-inspection.federalregister.gov/2026-25225.pdf',
      zh: '联邦公报 · 12·10 最终规则预公开文本',
      en: 'Federal Register · December 10 final-rule public inspection copy',
    },
    {
      "href": "https://www.reginfo.gov/public/Forward?SearchTarget=RegReview&textfield=1205-AC30",
      "zh": "OIRA · 12·08 完成最终规则审查（1205-AC30）",
      "en": "OIRA · December 8 final-rule review conclusion (1205-AC30)"
    },
    {
      href: 'https://www.federalregister.gov/d/2026-06017',
      zh: 'Federal Register NPRM',
      en: 'Federal Register NPRM',
    },
    {
      href: 'https://www.dol.gov/newsroom/releases/eta/eta20260326-0',
      zh: 'DOL 3 月提案说明',
      en: 'DOL summary of the March proposal',
    },
    {
      href: 'https://www.uscardforum.com/t/topic/439546',
      zh: '美卡论坛讨论',
      en: 'USCardForum discussion',
    },
  ],
  zh: {
    title: "H-1B / PERM 最低工资上调",
    short: 'H-1B / PERM 最低工资',
    searchTitle: "H-1B / PERM 最低工资上调：四档标准和生效时间",
    searchDescription: "H-1B 和 PERM 最低工资最终规则已刊登。入门档从约第 17 百分位提高到第 34 百分位。新标准于 2027 年 2 月 9 日生效。",
    status: "最终规则已刊登 · 2027 年 2 月 9 日生效",
    effectLabel: '尚未生效',
    agency: 'DOL',
    documentId: '91 FR 82032 · 1205-AC30',
    tldr: "劳工部上调 H-1B 和 PERM 担保使用的四档最低工资。入门档从同地区同职业约第 17 百分位提高到第 34 百分位。联邦公报 12 月 11 日刊登最终规则。新标准于 2027 年 2 月 9 日生效，此前按现行标准办理。",
    tags: ['OPT → H-1B', 'H-1B', 'PERM'],
    summary: "最终规则把 H-1B、H-1B1、E-3 和 PERM 使用的四档工资标准从同地区同职业约第 17、34、50、67 百分位，提高到约第 34、52、70、88 百分位。第 34 百分位就是把同地区做同一职业的人按工资从低到高排，门槛高于其中约 34% 的人。新标准用于 2027 年 2 月 9 日起提交的相关工资认定和 LCA。已批准的工资认定、PERM 和 LCA 按原结果执行。",
    audience: "H-1B、H-1B1（新加坡、智利公民的工作签证）、E-3（澳大利亚公民的工作签证）和 PERM 绿卡的申请人，以及要付工资的雇主。OPT 期间准备找 H-1B 担保的同学尤其要留意。",
    caveat: "已批准的工资认定、PERM 和 LCA 按原结果执行。需要递交新 LCA 的延期或换雇主申请，要按新递交的情形判断。",
    background: "雇主为 H-1B 递交 LCA（劳工条件申请）、为 PERM 绿卡申请工资认定时，都须先确定岗位的最低工资。劳工部用劳工统计局的 OEWS 工资数据，按职业和地区分四档，一级对应入门岗位，四级对应资深岗位。新规则用第 34 和第 88 百分位定一级和四级，再把两档的工资差额等分，得出中间两级，约为第 52 和第 70 百分位。\n2025 年 9 月 19 日，总统公告要求劳工部调整工资等级。劳工部 2026 年 3 月 27 日公布提案，公众评论于 5 月 26 日截止。白宫 OIRA 11 月 6 日收到最终规则草案，12 月 8 日完成审查。劳工部 12 月 10 日公开最终文本，联邦公报于次日正式刊登。最终规则保留 3 月提案的法规条文。\n新算法从生效日开始一次性适用。自该日起提交的工资认定请求按新规则处理。生效日起递交的 LCA 分两种情形用新算法。一是用 OEWS 工资数据。二是雇主在生效日或之后拿到劳工部工资认定，或到递交 LCA 时仍没有这份认定。要求复核工资认定时，以原申请日适用的算法为准。",
    teaser: "除了一次性费用，每年多付的工资也会让雇主更不愿担保。",
    headline: "多年的工资成本，可能成为又一道担保门槛。",
    analysis: "雇主因新标准增加的是持续的工资成本。入门岗位如果原先按较低的工资档位做预算，雇主可能需要提高 offer 或调整招聘计划。实际差额由岗位、地区、工资数据和雇主现有薪资决定。",
    impacts: [
      {
        title: '对求职者：有些岗位可能不再担保',
        text: '雇主付不到新的最低工资，这类岗位可能就不招外籍员工了。入门岗位和预算紧的单位受影响更大。',
        examples: [
          '假设某个岗位现在的最低工资要求是每年 8 万美元，雇主也按这个数给了 offer。如果新标准把它提到 9 万，而且适用于这份申请，雇主就得把 offer 提到至少 9 万；公司不愿加钱，就没法按原工资办。（金额仅为举例。）',
          '小林和小陈都因为新标准需要涨工资。小林的公司愿意把 offer 提上去，小陈的公司不肯加预算。要求一样，但只有愿意涨薪的雇主才能继续办。',
        ],
      },
      {
        title: '对在职员工：下一次申请时也会遇到',
        text: '延期或换雇主需要新的 LCA 时，也要按当时的规则重新核工资，不只是第一次担保才受影响。',
        examples: [
          '小陈上次办 H-1B 时工资符合当时的要求。现在他跳槽，新公司给同样的工资。如果新标准已经生效、这个岗位的最低工资涨了，新公司就得把 offer 提上去。上次够，这次不一定够。',
          '小王的 H-1B 和原来的 LCA（劳工条件申请）都快到期，公司准备帮他续三年，得重新办一份 LCA。公司、岗位、地点都没变，但如果新标准适用于这次申请，就得按新标准重新核他的工资；低于新的最低工资，公司就必须给他涨薪，不愿意加预算就没法按现在的工资续。公司须看新 LCA 的递交日，以及生效前是否拿到了工资认定。',
        ],
      },
      {
        title: '对绿卡：PERM 预算也要重算',
        text: '生效日起提交 PERM 工资认定时，雇主需要按新工资档位重新做预算。',
        examples: [
          '小李的公司准备给他办 PERM 绿卡，用人预算按现在的工资定的。如果新标准提高了这个岗位的最低工资，公司就得重算今后的人工成本。这是每年都要多付的工资，不是一次性费用，公司可能会重新考虑还办不办。',
        ],
      },
    ],
    outlook: "接下来看劳工部何时更新申请指引和工资查询工具。新标准从 2027 年 2 月 9 日起适用。",
    scenarios: [
      {
        "name": "新岗位担保",
        "headline": "入门岗位的工资预算可能上调",
        "assumption": "雇主在生效日后提交适用新算法的 LCA。",
        "effects": "雇主用岗位所在地的新工资数据核算最低线。有些岗位会涨薪，有些雇主会缩减担保。",
        "signals": "LCA 递交日期、所用工资数据、岗位和地区。"
      },
      {
        "name": "延期或换雇主",
        "headline": "需要新的 LCA 时再核工资",
        "assumption": "现有 H-1B 员工办延期或换雇主，雇主需要提交新的 LCA。",
        "effects": "新递交的 LCA 如果符合新规则的适用条件，雇主须按新工资计算。",
        "signals": "是否需要新的 LCA、递交日期和已有工资认定。"
      },
      {
        "name": "PERM 工资认定",
        "headline": "生效日决定用哪套算法",
        "assumption": "雇主准备向劳工部提交工资认定。",
        "effects": "生效日起提交的请求用新算法。生效前已经批准的工资认定继续按原结果执行。",
        "signals": "工资认定原申请的递交日期和有效期。"
      }
    ],
    scope: [
      {
        "label": "适用范围",
        "text": "H-1B、H-1B1、E-3 的 LCA 和 PERM 工资认定。"
      },
      {
        "label": "四档新标准",
        "text": "一级和四级为第 34、88 百分位。二级和三级在两者的工资之间等距计算，约为第 52、70 百分位。"
      },
      {
        "label": "哪些申请按新标准",
        "text": "生效日起递交的工资认定请求用新算法。此后递交的 LCA，若使用 OEWS 数据，或劳工部的工资认定是在生效日或之后发出、或仍待签发，也用新算法。"
      }
    ],
    milestones: [
      {
        "date": "2025-09-19",
        "text": "总统公告要求 DOL 着手调整 H-1B 工资等级。"
      },
      {
        "date": "2026-03-27",
        "text": "DOL 公布提案：四级工资提高到第 34、52、70、88 百分位。"
      },
      {
        "date": "2026-05-26",
        "text": "60 天公众评论期结束，DOL 开始审阅意见。"
      },
      {
        "date": "2026-11-06",
        "text": "DOL 将工资最终规则送 OIRA，进入公布前审查。"
      },
      {
        "date": "2026-12-08",
        "text": "OIRA 完成最终规则审查，登记结果为草案经修改后通过。"
      },
      {
        "date": "2026-12-10",
        "text": "联邦公报预公开最终文本，保留 3 月提案的四档工资算法和适用条件。"
      },
      {
        "date": "2026-12-11",
        "text": "联邦公报正式刊登最终规则（91 FR 82032），生效日为 2027 年 2 月 9 日。"
      }
    ],
    next: [
      {
        "date": "2027-02-09",
        "text": "新工资标准开始适用于当天及以后递交的相关工资认定和 LCA。"
      }
    ],
    process: {
      "detail": "OIRA 12 月 8 日审完。最终文本 12 月 10 日预公开，联邦公报于 12 月 11 日正式刊登。",
      "currentSummary": "最终规则已刊登，等待生效",
      "waitingFor": "2027 年 2 月 9 日生效。此前按现行工资标准办理。"
    },
  },
  en: {
    title: "Higher H-1B / PERM Prevailing Wage Floors",
    short: 'H-1B / PERM Wage Floors',
    searchTitle: "H-1B and PERM Prevailing Wages: New Levels and Start Date",
    searchDescription: "The final H-1B and PERM wage rule raises the entry level from about the 17th to the 34th percentile. It takes effect February 9, 2027.",
    status: "Final rule published · Effective February 9, 2027",
    effectLabel: 'Not in effect',
    agency: 'DOL',
    documentId: '91 FR 82032 · 1205-AC30',
    tldr: "DOL is raising all four wage floors used for H-1B and PERM sponsorship. The entry-level floor rises from about the 17th to the 34th percentile for the same occupation and area. The Federal Register published the final rule December 11. It takes effect February 9, 2027. Current levels apply until then.",
    tags: ['OPT → H-1B', 'H-1B', 'PERM'],
    summary: "The final rule raises the four wage levels used for H-1B, H-1B1, E-3 and PERM from roughly the 17th, 34th, 50th and 67th percentiles to about the 34th, 52nd, 70th and 88th. The 34th percentile is higher than about 34% of wages for that occupation in the area. The new method applies to wage determination requests and qualifying LCAs filed on or after February 9, 2027. Previously approved wage determinations, PERM applications and LCAs retain their approvals.",
    audience:
      "Applicants for H-1B, H-1B1 (the work visa for citizens of Singapore and Chile), E-3 (the work visa for Australian citizens) and PERM green cards, and the employers paying them. Students on OPT hoping for H-1B sponsorship should pay particular attention.",
    caveat: "Previously approved wage determinations, PERM applications and LCAs retain their approvals. If an extension or job change requires a new LCA, check which rules apply to the new filing.",
    background: "When an employer files a Labor Condition Application (LCA) for H-1B or requests a prevailing wage determination for PERM, it needs the applicable minimum wage for the job. DOL uses Bureau of Labor Statistics OEWS data to set four levels by occupation and area. Under the final rule, Levels I and IV use the 34th and 88th percentiles. Levels II and III are spaced evenly in dollars between the two, corresponding to about the 52nd and 70th percentiles.\nA presidential proclamation directed DOL to revise the levels on September 19, 2025. DOL published its proposal March 27, 2026, and comments closed May 26. The White House's OIRA received the draft final rule November 6 and concluded review December 8. DOL released the final text December 10. The Federal Register published it the next day. The final rule kept the March proposal's regulatory text.\nThe new method starts in full on the effective date. It applies to wage determination requests filed on or after that date. For LCAs filed from that date, the new method applies whenever the employer uses OEWS wage data. It also applies if DOL issued the employer’s wage determination on or after the effective date or the employer still has no determination. Requests to review a wage determination use the method that applied on the original filing date.",
    teaser:
      "Beyond one-time fees, paying more every year would make employers less willing to sponsor.",
    headline:
      "Years of higher salary could become another barrier to sponsorship.",
    analysis: "Higher wage floors can raise the employer’s recurring salary costs. Employers that budgeted around a lower entry-level wage may have to increase offers or adjust hiring plans. The dollar difference depends on the job, location, wage source and salary the employer already pays.",
    impacts: [
      {
        title: 'For job seekers: some jobs may stop offering sponsorship',
        text: 'If an employer can’t pay the new minimum, it may stop hiring visa holders for that job. Entry-level roles and tight-budget employers are hit hardest.',
        examples: [
          'Say a job’s minimum wage is $80,000 a year today and the offer matches it. If the new standard raises it to $90,000 and applies to this petition, the employer must raise the offer to at least $90,000; without the extra budget, it cannot file at the original salary. (Figures are illustrative.)',
          'Under the new standard, both Lin and Chen would need a raise. Lin’s company agrees; Chen’s won’t add budget. Same requirement, but only the employer willing to pay more can go ahead.',
        ],
      },
      {
        title:
          'For current workers: it can hit at your next filing',
        text: 'When an extension or job change needs a new LCA, your pay is checked against the rules in force then, not just at first sponsorship.',
        examples: [
          'Chen’s pay met the minimum for his last H-1B. A new employer now offers the same salary. If the new standard is in effect and the minimum for this job has gone up, the new employer has to raise the offer. Enough last time may not be enough now.',
          'Wang’s H-1B and his Labor Condition Application (LCA) both expire soon, and the company wants to extend him for three years, which needs a new LCA. Same company, job and location, but if the new standard applies, his pay is checked against it; if he is below the new minimum, the company must give him a raise, or it cannot extend him at his current pay. The employer checks the new LCA’s filing date and whether it obtained a DOL wage determination before the effective date.',
        ],
      },
      {
        title: 'For green cards: PERM budgets need a rethink',
        text: 'For a PERM wage request filed from the effective date, an employer may need to revise its budget using the new wage levels.',
        examples: [
          'Li’s company is starting his PERM green card and budgeted at today’s wage. If the new standard raises the minimum for his job, the company has to redo its salary costs. That is extra pay every year, not a one-time fee, and the company may reconsider whether to continue.',
        ],
      },
    ],
    outlook: "Watch for updates to DOL filing instructions and the wage lookup tool. The new levels apply starting February 9, 2027.",
    scenarios: [
      {
        "name": "New job sponsorship",
        "headline": "Employers may need a higher entry-level budget",
        "assumption": "The employer files an LCA covered by the new method after the effective date.",
        "effects": "The employer checks the minimum against the new local wage data. Some will raise pay and some may sponsor fewer positions.",
        "signals": "LCA filing date, wage data source, occupation and work location."
      },
      {
        "name": "Extension or job change",
        "headline": "A new LCA can trigger a new wage check",
        "assumption": "A current H-1B worker needs an extension or a new employer, and the employer must file a new LCA.",
        "effects": "If the filing meets the rule’s applicability conditions, the employer uses the new wage method.",
        "signals": "Whether a new LCA is required, its filing date and any existing wage determination."
      },
      {
        "name": "PERM wage determination",
        "headline": "The effective date determines the method",
        "assumption": "An employer is preparing to request a wage determination from DOL.",
        "effects": "Requests filed from the effective date use the revised method. A wage determination approved before then retains its approval.",
        "signals": "The original filing date and validity of the wage determination."
      }
    ],
    scope: [
      {
        "label": "Who it covers",
        "text": "LCAs for H-1B, H-1B1 and E-3, and wage determinations for PERM."
      },
      {
        "label": "New wage levels",
        "text": "Levels I and IV use the 34th and 88th percentiles. Levels II and III are evenly spaced in dollars between them, at about the 52nd and 70th percentiles."
      },
      {
        "label": "Which filings use the new method",
        "text": "New wage determination requests and qualifying LCAs filed from the effective date. An LCA qualifies if it uses OEWS data or if DOL issued the wage determination on or after that date or has yet to issue one."
      }
    ],
    milestones: [
      {
        "date": "2025-09-19",
        "text": "A presidential proclamation told DOL to start revising H-1B wage levels."
      },
      {
        "date": "2026-03-27",
        "text": "DOL published the proposal: four levels at the 34th, 52nd, 70th and 88th percentiles."
      },
      {
        "date": "2026-05-26",
        "text": "The 60-day public comment period closed and DOL began reviewing comments."
      },
      {
        "date": "2026-11-06",
        "text": "DOL sent the wage final rule to OIRA for review before publication."
      },
      {
        "date": "2026-12-08",
        "text": "OIRA concluded final-rule review and recorded that the draft passed with changes."
      },
      {
        "date": "2026-12-10",
        "text": "The Federal Register released the final text for public inspection, retaining the four-level method and applicability terms from the March proposal."
      },
      {
        "date": "2026-12-11",
        "text": "The Federal Register published the final rule (91 FR 82032) with a February 9, 2027 effective date."
      }
    ],
    next: [
      {
        "date": "2027-02-09",
        "text": "The new wage levels start to apply to wage determination requests and qualifying LCAs filed on or after this date."
      }
    ],
    process: {
      "detail": "OIRA concluded review December 8. The final text went on public inspection December 10. The Federal Register published it December 11.",
      "currentSummary": "Final rule published, awaiting effective date",
      "waitingFor": "The new levels take effect February 9, 2027. Current levels apply until then."
    },
  },
};
