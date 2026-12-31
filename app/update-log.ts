import type { Language } from './language';

export type UpdateSource = {
  label: string;
  href: string;
};

export type ContentChange = {
  id: string;
  category: string;
  title: string;
  summary: string;
  before?: string;
  after?: string;
  details?: string[];
  sources: UpdateSource[];
};

export type ContentUpdate = {
  date: string;
  changes: ContentChange[];
};

const chineseUpdates: ContentUpdate[] = [
  {
    "date": "2026-12-30",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-amicus-dec28",
        "category": "#02 H-1B 10.3 万美元附加费",
        "title": "加州 10 万美元入境费案：多州与移民律师协会向第九巡回法院提交第三方意见书",
        "summary": "在另一起 10 万美元入境费上诉案（Global Nurse Force v. Trump，26-6667）中，新泽西州等多州于 12 月 28 日提交支持原告的第三方意见书，美国移民律师协会（AILA）也于同日提交了第三方意见书。加州法院停止收费的命令在上诉期间继续有效。",
        "before": "第九巡回法院案卷列出 Cato Institute 与 Ilya Somin（12·21）、Consumer Technology Association（12·22）的第三方意见书，以及 12 月 27 日发出的庭审排期通知。",
        "after": "新增 12 月 28 日提交的两份第三方意见书：新泽西州等多州支持原告，美国移民律师协会（AILA）也提交了一份。庭审仍定于 2027 年 3 月 8 日。",
        "sources": [
          {
            "label": "第九巡回法院 26-6667 公开案卷（第 56 项 · 12·28 多州第三方意见书）",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-56"
          },
          {
            "label": "第九巡回法院 26-6667 公开案卷（第 57 项 · 12·28 AILA 第三方意见书）",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-57"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-28",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-oral-argument-mar8",
        "category": "#02 H-1B 10.3 万美元附加费",
        "title": "加州 10 万美元入境费案：第九巡回法院排定 2027 年 3 月 8 日上诉辩论",
        "summary": "在另一起 10 万美元入境费上诉案（Global Nurse Force v. Trump，26-6667）中，第九巡回法院于 12 月 27 日发出庭审排期通知，定于 2027 年 3 月 8 日上午 9:30（太平洋时间，美东 12:30）在旧金山第一法庭听取上诉辩论。负责审理的法官仍可决定不开庭，只根据书面材料审理。",
        "before": "第九巡回法院将加州入境费上诉案列入 2027 年 3 月排期，具体辩论日期未定。",
        "after": "第九巡回法院定于 2027 年 3 月 8 日上午 9:30（太平洋时间，美东 12:30）在旧金山第一法庭听取上诉辩论。加州法院停止收费的命令继续有效。",
        "sources": [
          {
            "label": "第九巡回法院 26-6667 公开案卷（第 55 项 · 12·27 庭审排期通知）",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-55"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-23",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-answering-brief-dec18",
        "category": "#02 H-1B 10.3 万美元附加费",
        "title": "加州 10 万美元入境费案：原告已向第九巡回法院提交答辩书",
        "summary": "在另一起 10 万美元入境费上诉案（Global Nurse Force v. Trump，26-6667）中，原告于 12 月 18 日提交答辩书和案卷节选。政府如要回复，须在 2027 年 1 月 8 日前递交。Cato Institute 与 Ilya Somin（12·21）、Consumer Technology Association（12·22）也提交了第三方意见书。",
        "before": "原告向第九巡回法院提交答辩书的截止日为 2026 年 12 月 18 日，政府回复期尚未起算。",
        "after": "原告已于 2026 年 12 月 18 日提交答辩书和案卷节选；政府如要回复，截止日为 2027 年 1 月 8 日。两份第三方意见书已于 12 月 21 日和 22 日提交。加州法院停止收费的命令继续有效。",
        "sources": [
          {
            "label": "第九巡回法院 26-6667 公开案卷（第 40–54 项）",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-21",
    "changes": [
      {
        "id": "uc-irvine-course-credit-cpt-dec21",
        "category": "#05 CPT 学校追踪",
        "title": "UC Irvine 常设政策页恢复列出课程学分 CPT 路径",
        "summary": "UCI 国际中心在学位要求和论文研究之外，重新列出课程学分 CPT，并明确三方合作协议与暑期选课要求。",
        "before": "只批学位或论文必需的 CPT，选修课、可选实习或可选工作不能获批。",
        "after": "列出三条路径：全专业必修的学位要求、论文型硕士或候选阶段博士论文研究，以及主修所属学院 1 学分及以上的课程学分 CPT（0 学分课程不符）。均须签学生、雇主和院系三方合作协议。",
        "sources": [
          {
            "label": "UCI 国际中心 · CPT 政策页",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "georgia-tech-cpt-agreement-appeal-dec21",
        "category": "#05 CPT 学校追踪",
        "title": "Georgia Tech 补充合作协议替代方案说明",
        "summary": "雇主无法签署 Georgia Tech 的 CPT 合作协议表时，校方现要求提交替代协议并按表格页面的申诉流程办理。",
        "before": "申请条件只列出须签署 CPT 合作协议表。",
        "after": "雇主无法签署校方表格时，须提交替代协议并按 CPT Cooperative Agreement Form 页面说明申诉。",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT 页面",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-18",
    "changes": [
      {
        "id": "stevens-cpt-spring2027-dec18",
        "category": "#05 CPT 学校追踪",
        "title": "Stevens 明确 2027 年春季 CPT 开放与审理安排",
        "summary": "ISSS 将在冬假前开放申请门户，新年开始审理，并启用新版 CPT 确认表及 2027 年春季截止日。",
        "before": "原计划 12 月中旬受理春季申请，门户开放时发邮件通知；使用旧版顾问推荐表。",
        "after": "冬假前开放春季申请门户，新年开始审理；改用 CPT 确认表，春季选课增退截止 2 月 2 日，注册和材料提交截止 2 月 16 日。",
        "sources": [
          {
            "label": "Stevens ISSS · CPT 工作授权",
            "href": "https://www.stevens.edu/academics/office-of-the-provost/isss/cpt-work-authorization"
          }
        ]
      },
      {
        "id": "ead-doe-hearing-january11-dec18",
        "category": "#09 EAD 自动延期",
        "title": "Jane Doe 案原告修改起诉状，听证改至 2027 年 1 月 11 日",
        "summary": "政府请求驳回修改后的起诉状，法院将听证和排期会议改期。现行续期规定继续适用。",
        "before": "10·30 排期通知将听证和排期会议安排在 11·16，后续排期未定。",
        "after": "11·13 原告提交修改后的起诉状；11·27 政府请求驳回；12·10 法院将听证和排期会议改至 2027 年 1 月 11 日美西上午 8:30（美东上午 11:30）。",
        "sources": [
          {
            "label": "Jane Doe 公开案卷",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-17",
    "changes": [
      {
        "id": "loyola-chicago-stevens-cpt-tracker-dec17",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Loyola Chicago 和 Stevens 的 CPT 记录",
        "summary": "Loyola Chicago 恢复审批符合课程或毕业要求的实践。Stevens 将在春季申请开放时发邮件。",
        "before": "95 条记录：92 条校方网页、3 条社区截图。共 93 所不同学校。",
        "after": "97 条记录：94 条校方网页、3 条社区截图。共 95 所不同学校。",
        "sources": [
          {
            "label": "Loyola Chicago ISSS · 12·14 移民动态",
            "href": "https://www.luc.edu/isss/immigrationandtravelresources/immigrationpolicyupdatesresources/"
          },
          {
            "label": "Stevens ISSS · 春季 CPT 申请",
            "href": "https://www.stevens.edu/academics/office-of-the-provost/isss/cpt-work-authorization"
          }
        ]
      },
      {
        "id": "bryn-mawr-cpt-winter-office-hours-dec17",
        "category": "#05 CPT 学校追踪",
        "title": "Bryn Mawr 公布国际学生办公室冬假时间",
        "summary": "ISSA 12 月 18 日下午 5 点关闭，1 月 4 日恢复办公。",
        "before": "计划申请 CPT 的学生可联系 ISSA。",
        "after": "办公室公布 12 月 18 日下午 5 点关闭和 1 月 4 日恢复办公的时间。",
        "sources": [
          {
            "label": "Bryn Mawr ISSA · 12·17 冬假通知",
            "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-16",
    "changes": [
      {
        "id": "purdue-iss-cpt-credit-dec16",
        "category": "#05 CPT 学校追踪",
        "title": "Purdue 更新秋春季全职 CPT 和论文学分要求",
        "summary": "秋春季用全职 CPT 计作全日制注册，每周须有至少 32 小时的授权工时。",
        "before": "Purdue 的页面要求论文研究型 CPT 注册 8 小时或以上的研究学分，并按学生类别说明秋春季到校修课的要求。",
        "after": "新版页面要求论文研究型 CPT 注册当期研究学分。秋春季用全职 CPT 计作全日制注册须达到每周至少 32 小时。校方要求至少在开工前 21 个工作日申请。",
        "sources": [
          {
            "label": "Purdue ISS · CPT 资格和申请步骤",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "bentley-cpt-cooperative-agreement-dec16",
        "category": "#05 CPT 学校追踪",
        "title": "Bentley 在 CPT 申请步骤中加入签署协议",
        "summary": "学生与实习主管填好并签署 CPT 表及合作协议，再通过 CISS Portal 上传。",
        "before": "页面列出雇主录用信、Workday 注册实习课和门户申请。",
        "after": "申请步骤加入与实习主管签署 CPT 表和合作协议，并要求在门户上传签好的文件。",
        "sources": [
          {
            "label": "Bentley CISS · CPT 申请步骤",
            "href": "https://www.bentley.edu/offices/center-international-student-scholars/curricular-practical-training"
          }
        ]
      },
      {
        "id": "udel-cpt-winter-office-hours-dec16",
        "category": "#05 CPT 学校追踪",
        "title": "特拉华大学公布冬假国际学生办公室办公时间",
        "summary": "负责 CPT 的 CGPS 12 月 22 日起关闭，1 月 4 日上午 8 点恢复办公。",
        "before": "学校已开放 2027 年冬季和春季选修实习 CPT 申请。",
        "after": "CGPS 公布 12 月 21 日远程办公、12 月 22 日起放假和 1 月 4 日恢复办公的安排。",
        "sources": [
          {
            "label": "University of Delaware CGPS · 冬假办公通知",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-15",
    "changes": [
      {
        "id": "duration-status-earlier-appeal-report-dec14",
        "category": "#03 D/S 固定期限",
        "title": "双方已提交 D/S 旧上诉进展报告",
        "summary": "政府正在考虑撤回针对 9 月初步禁令的上诉，现行 D/S 继续适用。",
        "before": "第一巡回法院暂停审理旧上诉 30 天，双方须在期满后报告案件进展。",
        "after": "双方 12 月 14 日报告，11 月最终判决已取代 9 月初步禁令，旧上诉看来已无须继续。政府正考虑撤回，若 30 天内未申请撤回，将再交报告。",
        "sources": [
          {
            "label": "第一巡回法院 · 12·14 双方联合进展报告",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca1.54876/gov.uscourts.ca1.54876.00108551695.0.pdf"
          }
        ]
      },
      {
        "id": "brown-university-cpt-dec15",
        "category": "#05 CPT 学校追踪",
        "title": "Brown 恢复审核符合条件的选修实践 CPT",
        "summary": "12 月 15 日起，符合条件的本科和硕士选修实践课程可支持 CPT。",
        "before": "本科 CPT 暂停，硕士只受理有必修实践的项目。",
        "after": "恢复受理计入学位的选修实习、实践和合作教育课程。2027 年春季将恢复受理完成已批准博士论文所必需的校外工作。",
        "sources": [
          {
            "label": "Brown ISSS · 12·15 CPT 政策",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      },
      {
        "id": "rutgers-cpt-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "Rutgers 公布 New Brunswick 的 CPT 延期办法",
        "summary": "在 12 月 22 日之后或春季继续 CPT，须在 RGlobal 重新申请。",
        "before": "校方继续处理 CPT，New Brunswick 学生等待后续申请说明。",
        "after": "New Brunswick 通知确认按 8 月前的标准审批，并说明延至冬假或春季学期的 CPT 申请方式。",
        "sources": [
          {
            "label": "Rutgers Global · 12·14 New Brunswick 通知",
            "href": "https://global.rutgers.edu/all-alerts"
          }
        ]
      },
      {
        "id": "university-of-wisconsin-milwaukee-cpt-dec15",
        "category": "#05 CPT 学校追踪",
        "title": "UW–Milwaukee 要求备案雇主协议",
        "summary": "所有 CPT 雇主须有校方备案的合作协议。录用信须有主管联系方式和薪酬（如有）。",
        "before": "学校可能要求与雇主签协议。",
        "after": "所有雇主均须与校方签署备案协议。实践须计学分，更换实践安排须重新申请授权。",
        "sources": [
          {
            "label": "UW–Milwaukee · CPT 资格与申请",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "uc-berkeley-dissertation-cpt-dec15",
        "category": "#05 CPT 学校追踪",
        "title": "UC Berkeley 明确论文 CPT 的单次授权期限",
        "summary": "论文 CPT 一次通常最多批一学年。",
        "before": "页面将一学年列为论文 CPT 的通常总期限。",
        "after": "页面改为每次通常最多一学年，具体结束日按导师证明中的研究需要确定。",
        "sources": [
          {
            "label": "UC Berkeley BIO · 论文 CPT",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "washu-clinical-science-cpt-dec15",
        "category": "#05 CPT 学校追踪",
        "title": "WashU 更正 Clinical Science 校外实践课号",
        "summary": "心理与脑科学博士 Clinical Science 方向的校外临床实践须修读 PSYCH 5640。",
        "before": "校方页面列为 PSYCH 5460。",
        "after": "校方改为 PSYCH 5640，实践每周最多 20 小时。",
        "sources": [
          {
            "label": "WashU OISS · Clinical Science 校外临床实践",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "duke-cpt-tracker-dec15",
        "category": "#05 CPT 学校追踪",
        "title": "学校追踪加入 Duke University",
        "summary": "Duke 11 月 24 日宣布恢复按 8 月前的 CPT 资格要求审核。",
        "before": "94 条记录：91 条校方网页、3 条社区截图。共 92 所不同学校。",
        "after": "95 条记录：92 条校方网页、3 条社区截图。共 93 所不同学校。",
        "sources": [
          {
            "label": "Duke Visa Services · 11·24 CPT 处理公告",
            "href": "https://visaservices.duke.edu/news/update-cpt-processing/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-14",
    "changes": [
      {
        "id": "cpt-umn-twin-cities-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "明尼苏达大学双城分校公布 CPT 新流程",
        "summary": "按学期申请，必修和选修实习均须提交雇主协议。",
        "before": "学校 11 月 23 日恢复处理必修和选修 CPT，并预告申请流程调整。",
        "after": "跨学期实习须逐学期申请和选课。必修和选修实习都须上传雇主填写的协议。秋春学期，符合条件的学生每周可分别做最多 20 小时 CPT 和 20 小时校内工作。",
        "sources": [
          {
            "label": "明尼苏达大学 ISSS · 12·14 CPT 新流程",
            "href": "https://isss.umn.edu/new-cpt-policies-december-2026"
          }
        ]
      },
      {
        "id": "cpt-virginia-tech-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "Virginia Tech 明确两类可申请的 CPT",
        "summary": "全项目必修的实践，或通过预考后为毕业必需的雇主研究，可申请 CPT。",
        "before": "Cranwell 表示正在研究法院命令，申请流程待公布。",
        "after": "符合两类条件之一的学生可通过 IntlHokies 申请，提交导师或学业顾问及雇主提供的材料。",
        "sources": [
          {
            "label": "Virginia Tech Cranwell · 12·14 CPT 通知",
            "href": "https://international.vt.edu/employment/cpt.html"
          }
        ]
      },
      {
        "id": "cpt-uc-berkeley-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "UC Berkeley 明确转学和升读学生的首学期 CPT 限制",
        "summary": "转学或升读的 F-1 学生从新学位项目第二学期起可申请学分型 CPT。",
        "before": "申请页列明学分型 CPT 的专业、课程和时间要求。",
        "after": "新增首学期限制。此前在其他学校或 Berkeley 另一学位项目已有一学年 F-1 身份的学生也按这个时间办理。",
        "sources": [
          {
            "label": "UC Berkeley BIO · 学分型 CPT 资格",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "cpt-uc-san-diego-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "UC San Diego 更新 CPT 申请步骤",
        "summary": "12 月 14 日起恢复申请，提交前要完成 Homebase 课程并下载结业证明。",
        "before": "学校已公布恢复日期、合作教育协议和暑期研究生免课条件。",
        "after": "递交前须完成 Homebase 的 CPT 课程和测验并下载结业证明。每个工作学季须单独申请。ISEO 建议至少在开工前三周提交。",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT 申请步骤",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "cpt-depaul-dec14",
        "category": "#05 CPT 学校追踪",
        "title": "DePaul 公布冬假 CPT 停办日期",
        "summary": "国际学生办公室从 12 月 21 日至 1 月 4 日暂停处理申请。",
        "before": "页面列出适用的实习课程和申请材料。",
        "after": "学校公布 12 月 21 日至 1 月 4 日的办公室关闭日期，期间暂停处理申请。",
        "sources": [
          {
            "label": "DePaul ISS · 冬假关闭通知",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-11",
    "changes": [
      {
        "id": "prevailing-wage-final-rule-dec11",
        "category": "#06 H-1B / PERM 最低工资",
        "title": "工资最终规则正式刊登",
        "summary": "生效日确定为 2027 年 2 月 9 日。",
        "before": "最终文本已公开，排定 12 月 11 日刊登。按排期预计 2027 年 2 月 9 日生效。",
        "after": "联邦公报 12 月 11 日正式刊登最终规则（91 FR 82032），生效日为 2027 年 2 月 9 日。",
        "sources": [
          {
            "label": "联邦公报 · 12·11 最终规则",
            "href": "https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25225.pdf"
          }
        ]
      },
      {
        "id": "boston-college-cpt-resumes-dec11",
        "category": "#05 CPT 学校追踪",
        "title": "Boston College 恢复审批计入毕业学分的 CPT",
        "summary": "与学位直接相关、属于课程并计入毕业学分的校外实践可申请。",
        "before": "学校评估是否恢复原 CPT 办法。非全专业必修实践暂停审批。",
        "after": "学校 12 月 11 日暂时恢复审批计入毕业学分的实践。必修实训、实地实习和临床实践继续审批。",
        "sources": [
          {
            "label": "Boston College · 12·11 CPT 通知",
            "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
          }
        ]
      },
      {
        "id": "george-mason-cpt-degree-requirement",
        "category": "#05 CPT 学校追踪",
        "title": "George Mason 恢复受理符合学位要求的选修实习 CPT",
        "summary": "学校 11 月 23 日更新的标准允许用合格实践满足尚未完成的学位要求。",
        "before": "只审批全专业学生毕业必修的实践。",
        "after": "实习、实训、论文研究学分或课程目录列明的必修实践可支持申请。秋春学期通常只批兼职 CPT。",
        "sources": [
          {
            "label": "George Mason OIPS · 11·23 更新的 CPT 资格",
            "href": "https://oips.gmu.edu/cpt/"
          }
        ]
      },
      {
        "id": "georgetown-spring-2027-cpt-processing",
        "category": "#05 CPT 学校追踪",
        "title": "Georgetown 开始处理 2027 年春季 CPT",
        "summary": "符合项目课程要求或相关选修课安排的实践可申请。",
        "before": "OGS 已向法学院以外的在读 F-1 学生发出 12 月 8 日的资格更新。",
        "after": "OGS 已开始办理春季申请，要求提交录用信和 CPT 合作协议。",
        "sources": [
          {
            "label": "Georgetown OGS · 春季 CPT 办理说明",
            "href": "https://internationalservices.georgetown.edu/students/employment/cpt/"
          }
        ]
      },
      {
        "id": "ucsd-cpt-webinar-slides-summer-form",
        "category": "#05 CPT 学校追踪",
        "title": "UC San Diego 发布冬季 CPT 说明会资料和暑期完成要求",
        "summary": "暑期用免课方式参加 CPT 的研究生须在秋季开学前提交完成表。",
        "before": "12 月 11 日冬季 CPT 说明会开放报名。暑期符合条件的研究生可免修 CPT 课程。",
        "after": "校方已发布说明会幻灯片。暑期免修 CPT 课程的研究生在实习结束后须通过 iServices 提交暑期实习完成表。",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT 申请说明",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "washu-cpt-law-school-research",
        "category": "#05 CPT 学校追踪",
        "title": "WashU 更新法学院 CPT 路径",
        "summary": "JD 学生可修读获准的校外实习课或导师指导的研究课。",
        "before": "WashU 的 JD 要求列出获准的校外实习课。",
        "after": "JD 可通过校外实习课或导师指导的研究课申请。JSD 和 LLM 学生走导师指导的研究课，由学院逐项批准。",
        "sources": [
          {
            "label": "WashU OISS · CPT 院系要求",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "caltech-cpt-public-evidence",
        "category": "#05 CPT 学校追踪",
        "title": "Caltech 的 CPT 暂停有校方公开材料",
        "summary": "秋季说明会资料确认，学校在 8 月联邦指引发布后暂停发出新的 CPT 授权。",
        "before": "94 条记录：90 条校方公开来源、4 条社区截图。Caltech 暂停有邮件截图。",
        "after": "94 条记录：91 条校方公开来源、3 条社区截图，涉及 92 所不同学校。Caltech 改用校方公开资料，保留原截图。",
        "sources": [
          {
            "label": "Caltech 国际学生办公室 · 秋季说明会",
            "href": "https://international.caltech.edu/documents/35614/Planning_for_Summer_Internships.pdf#page=3"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-10",
    "changes": [
      {
        "id": "prevailing-wage-final-text-dec10",
        "category": "#06 H-1B / PERM 最低工资",
        "title": "劳工部工资最终文本已预公开",
        "summary": "四档工资约为当地同职业第 34、52、70、88 百分位。",
        "before": "白宫已审完最终规则，等待公布。",
        "after": "最终文本排定 12 月 11 日正式刊登，60 天后生效，按排期预计为 2027 年 2 月 9 日。已批准的工资认定、PERM 和 LCA 按原结果执行。",
        "sources": [
          {
            "label": "联邦公报 · 12·10 预公开最终文本",
            "href": "https://public-inspection.federalregister.gov/2026-25225.pdf"
          }
        ]
      },
      {
        "id": "iu-global-cpt-review-resumes-dec10",
        "category": "#05 CPT 学校追踪",
        "title": "IU Global 恢复审核和处理 CPT",
        "summary": "冬假和春季申请使用所在校区更新后的表格。",
        "before": "IU Global 正在评估 CPT 流程，大部分新申请暂停。",
        "after": "12 月 10 日，IU Global 恢复审核。学校会联系有待审申请的学生。申请冬假或春季 CPT 的学生须提交新申请。",
        "sources": [
          {
            "label": "IU Global · 12·10 CPT 公告",
            "href": "https://www.oid.iu.edu/resources/visa-immigration-updates.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-09",
    "changes": [
      {
        "id": "prevailing-wage-review-complete-dec8",
        "category": "#06 H-1B / PERM 最低工资",
        "title": "H‑1B 和 PERM 工资规则完成白宫审查",
        "summary": "OIRA 12 月 8 日完成审查，劳工部下一步公布最终规则。",
        "before": "劳工部 11 月 6 日将最终规则草案交给 OIRA 审查。",
        "after": "OIRA 记录显示草案经修改后通过审查。现行工资标准继续适用，最终的工资等级、过渡安排和生效日期由劳工部公布。",
        "sources": [
          {
            "label": "OIRA · 1205-AC30 审查结果",
            "href": "https://www.reginfo.gov/public/Forward?SearchTarget=RegReview&textfield=1205-AC30"
          }
        ]
      },
      {
        "id": "case-western-spring-cpt-eligibility",
        "category": "#05 CPT 学校追踪",
        "title": "Case Western 公布 2027 年春季 CPT 资格",
        "summary": "实习能满足学位或毕业要求时，即使有其他办法满足该要求，也可以申请。",
        "before": "学校正在更新 CPT 流程和培训。",
        "after": "春季有两类实习可申请：项目全体学生的必修实习，以及能满足学位要求、有其他完成方式的实习。院系认定项目要求。",
        "sources": [
          {
            "label": "Case Western · 春季 CPT 办理说明",
            "href": "https://case.edu/visa/international-students/international-student-employment/f-1-student-employment-and-training"
          }
        ]
      },
      {
        "id": "cmu-cpt-elective-degree-credit",
        "category": "#05 CPT 学校追踪",
        "title": "CMU 恢复计入学位要求的选修实习 CPT",
        "summary": "实习或实践课的学分须计入学位要求。",
        "before": "校方仍在审阅法院命令、表格和办理流程。",
        "after": "学生可凭计入学位要求的选修实习课程申请。已完成论文以外全部要求的博士生也可按论文所需工作申请，并附合作雇佣协议。",
        "sources": [
          {
            "label": "CMU · CPT 申请条件",
            "href": "https://www.cmu.edu/oie/employment/f1-students/curricular-practical-training.html"
          }
        ]
      },
      {
        "id": "berkeley-thesis-cpt-adviser-letter",
        "category": "#05 CPT 学校追踪",
        "title": "UC Berkeley 细化论文 CPT 导师信要求",
        "summary": "导师须说明研究方法和数据采集计划。",
        "before": "论文 CPT 须有导师书面说明。",
        "after": "导师信须用学校或院系抬头纸，说明研究方法、数据为何必需且无替代方案、采集起止日和预计完成或答辩日期。",
        "sources": [
          {
            "label": "Berkeley International Office · CPT 申请",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "mit-thesis-cpt-adviser-letter",
        "category": "#05 CPT 学校追踪",
        "title": "MIT 论文 CPT 须另交导师支持信",
        "summary": "学生仍须交院系支持信。",
        "before": "申请 CPT 须提交院系支持信。",
        "after": "以论文或博士论文申请 CPT 时，还须提交论文导师的支持信。",
        "sources": [
          {
            "label": "MIT ISO · CPT 申请材料",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "washu-cpt-course-certificate-recommendation",
        "category": "#05 CPT 学校追踪",
        "title": "WashU 更新早期 CPT 课程证书的处理方式",
        "summary": "学校仍要求在 MyOISS 上传结业证明。",
        "before": "11 月 24 日之前完成课程的学生须重修并取得新证明。",
        "after": "学校建议较早结业的学生在申请前重看课程。结业证明仍须上传。",
        "sources": [
          {
            "label": "WashU OISS · CPT 课程与结业证明",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-08",
    "changes": [
      {
        "id": "ead-renewal-massachusetts-complaint",
        "category": "#09 EAD 自动延期",
        "title": "麻省新诉讼请求恢复 EAD 自动延期",
        "summary": "三家组织和两位庇护申请人在 12 月 2 日起诉。",
        "before": "加州法院的初步禁令保护 Jane Doe 案起诉的七个人。",
        "after": "麻省原告请求撤销 2025 年临时规则和 2026 年最终规则，并为符合条件的续期恢复最长 540 天的自动延期。现行续期规定继续适用。",
        "sources": [
          {
            "label": "麻省联邦法院 · 12·02 起诉书",
            "href": "https://www.citizen.org/wp-content/uploads/2026.12.02_1_Complaint.pdf"
          }
        ]
      },
      {
        "id": "duration-status-senate-motion-rejected",
        "category": "#03 D/S 固定停留期限",
        "title": "参议院否决开始审议 D/S 决议",
        "summary": "12 月 2 日以 46 票赞成、52 票反对否决动议。",
        "before": "要求推翻 D/S 新规的决议已列入参议院日程。",
        "after": "参议院未启动审议。法院撤销新规的判决继续有效，F-1 学生照原来的 D/S 制度维持身份。",
        "sources": [
          {
            "label": "参议院 · 12·02 表决记录",
            "href": "https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00285.htm"
          }
        ]
      },
      {
        "id": "opt-fee-pra-comments-closed",
        "category": "#01 OPT 收费提案",
        "title": "OPT 收费提案两轮意见征集均已结束",
        "summary": "新表格和数据收集部分的意见征集于 12 月 7 日截止。",
        "before": "规则本身的评论已于 11 月 9 日结束，表格部分还在征求意见。",
        "after": "DHS 接下来审阅意见，再决定是否发布最终规则。OPT 照常申请。",
        "sources": [
          {
            "label": "联邦公报 · 10·08 提案及两个截止日",
            "href": "https://www.federalregister.gov/d/2026-20660"
          }
        ]
      },
      {
        "id": "uccs-cpt-pre-august-process",
        "category": "#05 CPT 学校追踪",
        "title": "UCCS 恢复 8 月前的 CPT 流程",
        "summary": "校方于 12 月 8 日解除暂停。",
        "before": "只处理大学目录规定全体学生必修实习的申请。",
        "after": "UCCS 恢复按 8 月指引发布前的校内流程处理 CPT。",
        "sources": [
          {
            "label": "UCCS · 12·08 CPT 更新",
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates"
          }
        ]
      },
      {
        "id": "stanford-summer-cpt-law-gsb-date",
        "category": "#05 CPT 学校追踪",
        "title": "Stanford 法学院和商学院暑期 CPT 可提早开始",
        "summary": "2027 年暑期最早开始日为 6 月 6 日。",
        "before": "Stanford 公布的最早开始日为 6 月 10 日。",
        "after": "法学院和商学院最早 6 月 6 日可以开始，其他项目仍从 6 月 10 日起。",
        "sources": [
          {
            "label": "Stanford Bechtel · CPT 授权日期",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "washu-cpt-course-certificate-date",
        "category": "#05 CPT 学校追踪",
        "title": "WashU 要求上传新版 CPT 课程结业证明",
        "summary": "11 月 24 日起提交的申请须上传 11 月 24 日或之后取得的证明。",
        "before": "学校要求在 MyOISS 提交课程结业证明。",
        "after": "证明日期早于 11 月 24 日的学生要先补修课程，再在 MyOISS 上传新证明。",
        "sources": [
          {
            "label": "WashU OISS · CPT 结业证明",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "h1b-perm-oig-audit",
        "category": "#13 H-1B 行政命令",
        "title": "劳工部督察长办公室启动 H-1B 和 PERM 审计",
        "summary": "12 月 4 日公告说，审计会检查美国工人能否公平竞争已发出 PERM 劳工证的岗位。",
        "before": "督察长办公室 7 月启动 H-1B 和 PERM 欺诈调查。",
        "after": "新审计检查劳工部的 H-1B 和 PERM 项目，并为 7 月的调查提供材料。申请条件和表格照旧。",
        "sources": [
          {
            "label": "劳工部督察长办公室 · 12·04 公告",
            "href": "https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-120426.htm"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-07",
    "changes": [
      {
        "category": "#05 CPT 学校追踪",
        "id": "rochester-cpt-resumes-december7",
        "title": "Rochester 恢复按 8 月前标准审核 CPT",
        "summary": "正式实践课程和论文研究均可作为申请依据。",
        "before": "8 月 28 日起，只批准学位必需的新 CPT。",
        "after": "11 月 23 日，ISO 宣布恢复按 8 月前的标准审核。与正式实践课程相连的实习，以及与论文题目和拟研究方向直接相关的实践，都可申请。",
        "sources": [
          {
            "label": "Rochester ISO · 11·23 CPT 通知",
            "href": "https://www.rochester.edu/iso/important-update-cpt-processing-resumes-under-previous-guidance/"
          },
          {
            "label": "Rochester ISO · 申请条件与流程",
            "href": "https://www.rochester.edu/iso/current-students/working/f-1-cpt/"
          }
        ]
      },
      {
        "category": "#05 CPT 学校追踪",
        "id": "mit-thesis-cpt-full-time-december7",
        "title": "MIT 明确论文 CPT 的全职授权时段",
        "summary": "硕士和博士生以论文研究申请时，全职时段为独立活动期（IAP）和暑假。",
        "before": "校方的论文 CPT 说明列出了学期次数上限。",
        "after": "硕士和博士生以论文研究申请 CPT 时，只有在独立活动期（IAP）和暑假才可获准全职工作。",
        "sources": [
          {
            "label": "MIT ISO · 论文 CPT 要求",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "category": "#05 CPT 学校追踪",
        "id": "trine-cpt-work-location-december7",
        "title": "Trine 更新 CPT 工作地点说明",
        "summary": "申请须填工作地点，变更已获批的地点须更新 I-20。",
        "before": "官网写明全远程岗位停批，混合办公逐案审批。",
        "after": "雇主邀请函须写明工作地点，远程岗位也须填写。已获批的学生如变更工作地点，须取得新 I-20。校方规定远程工作填写当前居住地址，混合办公可在 I-20 上填居住地址或办公室地址。",
        "sources": [
          {
            "label": "Trine University · CPT 申请和工作地址",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "category": "#05 CPT 学校追踪",
        "id": "ucsd-winter-cpt-webinar-registration",
        "title": "UC San Diego 开放冬季 CPT 说明会报名",
        "summary": "说明会于 12 月 11 日中午 12 点（太平洋时间）举行。",
        "before": "校方已公布说明会时间，报名链接待开放。",
        "after": "校方已开放 12 月 11 日中午 12 点（太平洋时间）冬季 CPT 说明会的报名。",
        "sources": [
          {
            "label": "UC San Diego ISEO · 冬季 CPT 说明会",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-06",
    "changes": [
      {
        "id": "illinois-tech-spring-cpt-deadlines-december6",
        "category": "#05 CPT 学校追踪",
        "title": "Illinois Tech 公布春季 CPT 申请截止日",
        "summary": "走校本部流程且要延续现有实习的学生，最早一道截止日是 12 月 11 日。",
        "before": "春季 CPT 恢复受理，截止日期见职业服务页面。",
        "after": "走校本部流程的学生如要延续现有实习，交实践学习中心的截止日是 12 月 11 日，交 OGS 的截止日是 12 月 14 日。计划 1 月 11 日开始新实习的，两处截止日分别为 12 月 16 日和 1 月 4 日。计学分实习最晚可于 1 月 25 日开始，两处截止日分别为 1 月 13 日和 1 月 18 日。商学院、法学院和心理学学生按各自流程申请。",
        "sources": [
          {
            "label": "Illinois Tech 职业服务 · 2027 年春季 CPT 截止日",
            "href": "https://www.iit.edu/career-services/students/internships/application-procedure"
          },
          {
            "label": "Illinois Tech 全球服务办公室 · 恢复受理说明",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-05",
    "changes": [
      {
        "id": "duration-first-circuit-pause-december5",
        "category": "#03 D/S 固定期限",
        "title": "第一巡回法院暂停审理 D/S 旧上诉 30 天",
        "summary": "针对 9 月初步命令的旧上诉暂停。11 月撤销整项规则的判决继续有效。",
        "before": "政府上诉书和附录原定 11 月 9 日提交。",
        "after": "第一巡回法院 11 月 13 日暂停审理针对 9 月初步命令的上诉 30 天，并取消原书面提交日期。期满后双方须报告案件进展。",
        "sources": [
          {
            "label": "第一巡回法院 · 26-2112 公开案卷",
            "href": "https://www.courtlistener.com/docket/74908049/feed/"
          },
          {
            "label": "原告高校联盟 · 旧上诉进展",
            "href": "https://www.presidentsalliance.org/duration-of-status-litigation/"
          }
        ]
      },
      {
        "id": "uc-san-diego-cpt-december5",
        "category": "#05 CPT 学校追踪",
        "title": "UC San Diego 12 月 14 日恢复 CPT 申请",
        "summary": "iServices 将重新开放 CPT 表单。学生须提交合作教育协议，通常还须修读计学分的课程。",
        "before": "校方列出要求所有学生完成实习的项目，表示将公布法院暂缓后的安排。",
        "after": "校方定于 12 月 14 日重新开放申请。申请须有与主修相关的职位和合作教育协议。暑期参加 CPT 且秋季继续就读的研究生可免修 CPT 课程。",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT 申请页",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "ut-dallas-cpt-december5",
        "category": "#05 CPT 学校追踪",
        "title": "UT Dallas 恢复按 8 月前的标准审理 CPT",
        "summary": "实习学分计入学业进度即可按校方要求申请。",
        "before": "只处理学位目录要求的实习课程。",
        "after": "满足学生身份和院系条件、所在项目有可选实习课程，并且学分计入学业进度的学生可以申请。",
        "sources": [
          {
            "label": "UT Dallas ISSO · 11·17 CPT 说明",
            "href": "https://isso.utdallas.edu/2026/11/17/federal-cpt-policy-change-blocked-by-courts/"
          },
          {
            "label": "UT Dallas ISSO · 12·02 月报",
            "href": "https://isso.utdallas.edu/2026/12/02/immigration-news-december-2026/"
          }
        ]
      },
      {
        "id": "pace-university-cpt-added",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Pace University 的 CPT 记录",
        "summary": "计学分的选修实习可申请 CPT。",
        "before": "93 条记录：89 条校方网页、4 条社区截图；91 所不同学校。",
        "after": "94 条记录：90 条校方网页、4 条社区截图；92 所不同学校。",
        "sources": [
          {
            "label": "Pace 国际学生办公室 · 11·17 说明",
            "href": "https://www.pace.edu/iss/immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-04",
    "changes": [
      {
        "id": "h1b-entry-fee-district-hearing-order-december4",
        "category": "#02 H-1B 附加费",
        "title": "加州入境费案听证定于 2027 年 5 月 27 日",
        "summary": "加州地区法院批准双方提出的书面提交日期，将听证定在 2027 年 5 月 27 日。届时法官将听取双方请求直接判决及原告申请集体诉讼认证的意见。",
        "before": "双方提议于 2027 年 5 月 20 日听证。",
        "after": "法院 12·02 采纳书面提交日期，原告 2027 年 1 月 27 日先交申请。听证定于 5 月 27 日下午 2 点（太平洋时间）。",
        "sources": [
          {
            "label": "加州地区法院 · 12·02 排期命令（第 148 项）",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.148.0.pdf"
          }
        ]
      },
      {
        "id": "depaul-university-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "DePaul 将符合条件的选修课纳入 CPT",
        "summary": "12 月：计入毕业要求的选修实习可申请 CPT",
        "before": "培训须为项目的必修学分环节。",
        "after": "选修实习课的学分计入毕业要求，且实践与主修直接相关、属于既定课程时，可提交申请。",
        "sources": [
          {
            "label": "DePaul University · CPT 流程",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      },
      {
        "id": "illinois-institute-of-technology-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "Illinois Tech 恢复按暂停前的标准审核 CPT",
        "summary": "12·04：恢复按 8 月暂停前的标准受理 CPT",
        "before": "暂停无需所有学生完成实践的项目的 CPT。",
        "after": "12·04 恢复按原标准处理，春季申请先走职业服务流程，再提交给 OGS。",
        "sources": [
          {
            "label": "Illinois Institute of Technology (Illinois Tech) · CPT 流程",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "mit-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "MIT 将于 12·05 恢复原 CPT 资格标准",
        "summary": "12·05：恢复 8·24 前的 CPT 资格标准",
        "before": "暂停处理新的非毕业必需实践申请。",
        "after": "12·05 恢复 8·24 前的标准，符合教师评估、课程和学分条件的实习可申请。",
        "sources": [
          {
            "label": "Massachusetts Institute of Technology (MIT) · CPT 流程",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "purdue-university-iss-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "Purdue ISS 明确暑期为最后一学期时的要求",
        "summary": "符合条件的选修课可申请 CPT，须签合作协议",
        "before": "本科生暑期只须注册 CPT 课程。",
        "after": "通常只须注册 CPT 课程。暑期是最后一学期时，只有项目规定所有学生都必须完成该实践才能申请。",
        "sources": [
          {
            "label": "Purdue University (ISS) · CPT 流程",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "washington-university-in-st-louis-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "WashU 补充医学院 CPT 路径",
        "summary": "符合条件的课程或毕业必需实践可申请 CPT",
        "before": "校方公布符合条件的课程和毕业必需实践两类申请依据。",
        "after": "MD 和医学科学家培养项目学生须修读 M8 1535 Explore 或参加 Medical Scholars Program。修课期间须为兼职，医学科学家培养项目另需事先取得书面批准。",
        "sources": [
          {
            "label": "Washington University in St. Louis (WashU) · CPT 流程",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "stanford-university-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "Stanford 公布冬季 CPT 日期和非必修实习条件",
        "summary": "校方申请页列出非学位必修实习的 CPT 条件",
        "before": "校方准备冬季流程。",
        "after": "申请页列明非必修实习的学分课程条件和 12·12 至次年 3·28 的冬季授权日期范围。",
        "sources": [
          {
            "label": "Stanford University · CPT 流程",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "university-of-arizona-cpt-december-4",
        "category": "#05 CPT 学校追踪",
        "title": "Arizona 公布 CPT 条件和 MyGlobal 表单",
        "summary": "CPT 资格和 MyGlobal 申请表已公布",
        "before": "11·25 公告称更新后的申请要求和表单将在 12·05 前发布。",
        "after": "办理页已列明校方审核条件并链接 MyGlobal CPT 申请表。",
        "sources": [
          {
            "label": "University of Arizona · CPT 流程",
            "href": "https://international.arizona.edu/international-students/cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-03",
    "changes": [
      {
        "id": "h1b-entry-fee-court-schedules-december3",
        "category": "#02 H-1B 附加费",
        "title": "10 万美元入境费案的两宗上诉更新排期",
        "summary": "加州案原告答辩改至 12·18。麻省案安排在 2027 年 1 月 7 日辩论。",
        "before": "加州案原告答辩及地区法院拟议排期原定 12·04 到期。",
        "after": "第九巡回法院把答辩期限延至 12·18，并把上诉列入 2027 年 3 月排期。第一巡回法院定于 2027 年 1 月 7 日听取麻省案上诉辩论。加州地区法院双方已于 12·01 提交拟议排期。",
        "sources": [
          {
            "label": "第九巡回法院 · 11·09 延长答辩期限",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0.33.0.pdf"
          },
          {
            "label": "第九巡回法院 · 11·12 加快排期命令",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0.34.0.pdf"
          },
          {
            "label": "第一巡回法院 · 11·24 庭审排期通知",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca1.54417/gov.uscourts.ca1.54417.108542198.0.pdf"
          },
          {
            "label": "地区法院 · 12·01 双方拟议排期（第 147 项）",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.147.0.pdf"
          }
        ]
      },
      {
        "id": "purdue-university-iss-cpt-december-3",
        "category": "#05 CPT 学校追踪",
        "title": "Purdue ISS 恢复符合条件的选修课 CPT",
        "summary": "符合条件的选修课可申请 CPT，须签合作协议",
        "before": "仅列学位必需实践和符合条件的论文研究两类申请。",
        "after": "新增目录中正式列出、且要求完成实践的选修课或限选课路径。学生、雇主和导师须签合作协议。",
        "sources": [
          {
            "label": "Purdue ISS · CPT 资格及申请",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "university-of-washington-cpt-december-3",
        "category": "#05 CPT 学校追踪",
        "title": "UW 将于 12·07 恢复审核非必修学分 CPT",
        "summary": "12·07：重开申请表，恢复审核非必修学分 CPT",
        "before": "秋季按原安排办理，学校准备公布冬季及春季的授权办法。",
        "after": "12·07 重开申请表，受理必修和符合条件的非必修学分 CPT。冬季已获批的学生继续按原授权办理。",
        "sources": [
          {
            "label": "UW ISS · 12·03 公告",
            "href": "https://iss.washington.edu/update-to-cpt-lawsuit-uw-policies/"
          }
        ]
      },
      {
        "id": "unc-charlotte-cpt-december-3",
        "category": "#05 CPT 学校追踪",
        "title": "UNC Charlotte 将恢复处理 2027 年春季 CPT",
        "summary": "12·03：宣布恢复处理 2027 年春季 CPT",
        "before": "只批准目录中规定项目所有学生都必须参加的校外实习。",
        "after": "学校恢复春季申请处理。申请页列出必修课程、选修学分和博士论文三条路径。",
        "sources": [
          {
            "label": "UNC Charlotte ISSO · 12·03 公告",
            "href": "https://isso.charlotte.edu/our-population/alerts/"
          },
          {
            "label": "UNC Charlotte · CPT 申请页",
            "href": "https://isso.charlotte.edu/current-students/employment/f-1-curricular-practical-training-cpt-0/"
          }
        ]
      },
      {
        "id": "william-and-mary-cpt-december-3",
        "category": "#05 CPT 学校追踪",
        "title": "William & Mary 列明学分课程 CPT 申请条件",
        "summary": "符合条件的学分课程可申请 CPT",
        "before": "只处理学位必需的实践，其他 CPT 申请继续暂停。",
        "after": "现行申请页列出必修实习或实训，以及符合条件的计学分课程。",
        "sources": [
          {
            "label": "William & Mary · CPT 申请页",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/f1student/employment/cpt/"
          },
          {
            "label": "William & Mary · 12·03 政策更新",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
          }
        ]
      },
      {
        "id": "georgia-institute-of-technology-cpt-december-3",
        "category": "#05 CPT 学校追踪",
        "title": "Georgia Tech 更新 CPT 表单和流程",
        "summary": "CPT 表单和流程已更新，秋季授权仍不延期",
        "before": "新申请表延后至法院决定后发布，秋季授权不延期。",
        "after": "申请按新版流程先经 CareerBuzz、再进 iStart。2026 年秋季 CPT 仍不批延期。",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT 申请流程",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-02",
    "changes": [
      {
        "id": "university-of-central-florida-cpt-december-2",
        "category": "#05 CPT 学校追踪",
        "title": "UCF 将恢复按 8 月前的标准审核 CPT",
        "summary": "UCF Global 将恢复按 8 月前的标准审核 CPT。",
        "before": "校外实践须为该学位所有学生的毕业要求。",
        "after": "12·02：恢复按 8 月前的标准审核 CPT",
        "sources": [
          {
            "label": "UCF Global · 12·02 公告",
            "href": "https://global.ucf.edu/immigrationupdates/"
          }
        ]
      },
      {
        "id": "university-of-denver-cpt-december-2",
        "category": "#05 CPT 学校追踪",
        "title": "Denver 恢复选修学分 CPT",
        "summary": "ISSS 自 11·30 起恢复受理选修实习或实践课程 CPT。",
        "before": "暂停非毕业必需的选修实践课程 CPT，只受理学位或论文所需的实践。",
        "after": "11·30：恢复符合条件的选修学分 CPT",
        "sources": [
          {
            "label": "Denver ISSS · 11·30 公告",
            "href": "https://internationalization.du.edu/isss/resources/immigration-updates"
          }
        ]
      },
      {
        "id": "university-of-wisconsin-milwaukee-cpt-december-2",
        "category": "#05 CPT 学校追踪",
        "title": "UW–Milwaukee 恢复符合条件的选修课程 CPT",
        "summary": "可用计入学位要求的选修实习或合作教育课程申请 CPT，实践须为完成该课程所必需。",
        "before": "仅受理同一项目所有学生毕业都必须做的实践。",
        "after": "恢复符合条件的选修课程 CPT",
        "sources": [
          {
            "label": "UW–Milwaukee · CPT 申请页",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "bowling-green-state-university-cpt-december-2",
        "category": "#05 CPT 学校追踪",
        "title": "BGSU 继续按现有流程办理 CPT",
        "summary": "BGSU 12 月通知说，学生继续按学校现有流程申请 CPT。",
        "before": "新申请按 8 月收紧要求审核，学校将重新审查已批的 CPT。",
        "after": "12 月：继续按学校现有流程办理 CPT",
        "sources": [
          {
            "label": "BGSU · 12 月 CPT 通知",
            "href": "https://www.bgsu.edu/international-programs-and-partnerships/immigration-updates-f-1-j-1-students"
          }
        ]
      },
      {
        "id": "university-of-alabama-cpt-december-2",
        "category": "#05 CPT 学校追踪",
        "title": "Alabama 更新 CPT 申请材料",
        "summary": "ISSS 已恢复按现行联邦法规审核 CPT，并更新了申请材料和学生就业页面。",
        "before": "学校已恢复审核 CPT，申请材料待更新。",
        "after": "恢复按联邦法规审核 CPT，申请材料已更新",
        "sources": [
          {
            "label": "Alabama ISSS · CPT 通知和表格",
            "href": "https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/"
          }
        ]
      },
      {
        "id": "bentley-washu-cpt-school-records",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Bentley 和 WashU 的 CPT 记录",
        "summary": "Bentley 接受符合条件的选修学分。WashU 接受符合条件的课程或毕业必需的实践。",
        "before": "91 条记录，其中 87 条校方网页、4 条社区截图，涉及 89 所不同学校。",
        "after": "93 条记录，其中 89 条校方网页、4 条社区截图，涉及 91 所不同学校。",
        "sources": [
          {
            "label": "Bentley CISS · CPT 申请页",
            "href": "https://www.bentley.edu/offices/center-international-student-scholars/curricular-practical-training"
          },
          {
            "label": "WashU OISS · CPT 申请页",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-01",
    "changes": [
      {
        "id": "h1b-entry-fee-district-briefing",
        "category": "#02 H-1B 附加费",
        "title": "地区法院继续审理 10 万美元入境费案",
        "summary": "9·30 停止收费的命令继续有效。",
        "before": "地区法院要求政府交出行政记录。",
        "after": "10 万美元入境费案：双方在地区法院确认政府已按时交出行政记录。法院会继续收取书面意见，并要求双方在 12·04 前提交共同拟定的时间表。",
        "sources": [
          {
            "label": "11·24 地区法院会议记录",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#entry-146"
          }
        ]
      },
      {
        "id": "i539-i765-mailing-addresses",
        "category": "#03 D/S",
        "title": "USCIS 调整 I-539 和 I-765 邮寄地址",
        "summary": "按申请理由查询邮寄地址。",
        "before": "按原地址表邮寄。",
        "after": "USCIS 12·01 调整了 I-539 和 I-765 的邮寄地址。邮寄前按申请理由查看对应的地址表。寄往原地址的申请，邮戳在 2027 年 1 月 4 日或之前的，USCIS 仍会接收。",
        "sources": [
          {
            "label": "USCIS · I-539 表格页",
            "href": "https://www.uscis.gov/i-539"
          },
          {
            "label": "USCIS · I-765 表格页",
            "href": "https://www.uscis.gov/i-765"
          }
        ]
      },
      {
        "id": "delaware-cpt-elective-resumes",
        "category": "#05 CPT 学校追踪",
        "title": "特拉华大学恢复受理选修实习 CPT",
        "summary": "适用于 2027 年冬季和春季。",
        "before": "校方暂停签发新的非必修 CPT。",
        "after": "CGPS 恢复受理 2027 年冬季和春季的选修实习 CPT。实践须对应当期已注册、计学分的校方课程。由教师评估实践，院系确认它符合学业要求。跨学期实习每学期重新申请。拿到注明 CPT 授权的新 I-20 后再开工。",
        "sources": [
          {
            "label": "特拉华大学 · 12·01 公告",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          }
        ]
      },
      {
        "id": "uva-cpt-authorization-resumes",
        "category": "#05 CPT 学校追踪",
        "title": "UVA 恢复 CPT 审批",
        "summary": "校方 12·01 公布恢复办理。",
        "before": "新选修学分型 CPT 暂停，学位必修的实习照常办。",
        "after": "UVA 12·01 宣布恢复 CPT 审批。学校按 11·17 全国暂缓令恢复办理。",
        "sources": [
          {
            "label": "UVA · 12·01 CPT 更新",
            "href": "https://issp.virginia.edu/cpt-update"
          }
        ]
      },
      {
        "id": "jmu-cpt-processing-resumes",
        "category": "#05 CPT 学校追踪",
        "title": "JMU 宣布恢复处理 CPT",
        "summary": "学校可能要求补充材料。",
        "before": "学校审查期间，新申请和待审申请暂不决定。",
        "after": "JMU 在 11·17 法院暂停两份 8 月指引后宣布恢复处理 CPT。学校可能要求补充材料。",
        "sources": [
          {
            "label": "JMU · 11 月移民公告",
            "href": "https://www.jmu.edu/global/isss/announcements.shtml"
          }
        ]
      },
      {
        "id": "suffolk-cpt-continued",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Suffolk University 的 CPT 记录",
        "summary": "校方 11·27 说明学生继续按现有流程申请。",
        "before": "90 条记录，其中 86 条校方网页、4 条社区截图，涉及 88 所不同学校。",
        "after": "91 条记录，其中 87 条校方网页、4 条社区截图，涉及 89 所不同学校。",
        "sources": [
          {
            "label": "Suffolk ISSO · 11·27 CPT 说明",
            "href": "https://www.suffolk.edu/global/international-students/isso/immigration-news-announcements"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-30",
    "changes": [
      {
        "id": "georgetown-cpt-december8",
        "category": "#05 CPT 学校追踪",
        "title": "Georgetown 将 CPT 资格更新推迟到 12·08 前",
        "summary": "OGS 继续评估 F-1 CPT 资格。",
        "before": "预计 12·01 前公布资格更新。",
        "after": "OGS 11·30 将公布资格更新的日期改为 12·08 前。",
        "sources": [
          {
            "label": "Georgetown · 11·30 更新",
            "href": "https://internationalservices.georgetown.edu/immigration-updates/"
          }
        ]
      },
      {
        "id": "harvard-cpt-program-eligibility",
        "category": "#05 CPT 学校追踪",
        "title": "Harvard 更新 CPT 资格说明",
        "summary": "资格因学院和学位项目而异。",
        "before": "校方页面要求实践必须是学位正式规定的必修环节。",
        "after": "校方页面改为按学院和学位项目说明资格。学位必需的实践仍需要录用信、有效 F-1 身份和合作协议。",
        "sources": [
          {
            "label": "Harvard HIO · CPT 资格",
            "href": "https://www.hio.harvard.edu/employment-training/curricular-practical-training"
          }
        ]
      },
      {
        "id": "stanford-cpt-winter-procedures",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Stanford 的 CPT 记录",
        "summary": "校方正在准备 2027 年冬季的申请流程，已批 CPT 可按原授权继续。",
        "before": "89 条记录：85 条校方网页、4 条社区截图；87 所不同学校。",
        "after": "90 条记录：86 条校方网页、4 条社区截图；88 所不同学校。Stanford 暂停非毕业必需的 CPT，正在准备冬季流程。",
        "sources": [
          {
            "label": "Stanford Bechtel · 11·20 通知",
            "href": "https://bechtel.stanford.edu/news/cpt-court-issues-preliminary-injunction-concerning-august-2026-broadcast-messages"
          },
          {
            "label": "Stanford Bechtel · CPT 申请页",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-25",
    "changes": [
      {
        "id": "arizona-cpt-return",
        "category": "#05 CPT 学校追踪",
        "title": "Arizona 将恢复按 8 月前办法受理 CPT",
        "summary": "12·05 前公布更新后的表单和申请要求。",
        "before": "非项目必需的 CPT 暂停处理，只批课程或论文必需的实践。",
        "after": "ISS 11·25 公告说明将恢复按 8 月前办法受理，实践属于既定课程的一部分即可考虑；新表单和申请要求将在 12·05 前公布。",
        "sources": [
          {
            "label": "校方公告",
            "href": "https://international.arizona.edu/iss/announcements"
          }
        ]
      },
      {
        "id": "cooper-mit-jhu-procedures",
        "category": "#05 CPT 学校追踪",
        "title": "Cooper Union、MIT 和 Johns Hopkins 评估法院命令后的 CPT 流程",
        "summary": "各校正在准备或评估新流程，学生按现有申请安排办理。",
        "before": "Cooper Union、MIT 和 Johns Hopkins 条目只列原有暂停或限制。",
        "after": "补充 Cooper Union 和 MIT 对 11·17 法院命令的流程审查，以及 Johns Hopkins 与法律顾问讨论后续办理安排；保留当前受理条件。",
        "sources": [
          {
            "label": "校方公告",
            "href": "https://cooper.edu/admissions/international/Changes-to-CPT-policy"
          },
          {
            "label": "MIT ISO",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          },
          {
            "label": "Johns Hopkins OIS",
            "href": "https://ois.jhu.edu/students/current-f-1-students/f-1-training-and-employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "northwestern-precompletion-opt-option",
        "category": "#05 CPT 学校追踪",
        "title": "Northwestern 增加毕业前 OPT 的申请路径",
        "summary": "雇主不签 CPT 合作协议时，可申请毕业前 OPT，获批后开展实践。",
        "before": "条目列明 CPT 合作协议要求。",
        "after": "增加 11·25 页面说明：雇主或实习机构不签协议时，学生可申请毕业前 OPT，获批后开展实践。",
        "sources": [
          {
            "label": "校方公告",
            "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "rutgers-new-brunswick-email",
        "category": "#05 CPT 学校追踪",
        "title": "Rutgers 将向 New Brunswick 学生邮件发送 CPT 专项安排",
        "summary": "通知预计在未来几周发送。",
        "before": "条目列明学校正在评估法院命令，后续变化另行通知。",
        "after": "补充面向 New Brunswick 学生的通知：未来几周会通过邮件发送 CPT 专项安排。",
        "sources": [
          {
            "label": "校方公告",
            "href": "https://global.rutgers.edu/all-alerts"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-24",
    "changes": [
      {
        "id": "uiuc-agreement-suspended",
        "category": "#05 CPT 学校追踪",
        "title": "UIUC 暂停三方协议要求",
        "summary": "11·23 起可像以前一样凭录用信申请 CPT。",
        "before": "条目只列有正式实践课程或论文研究支持的 CPT。",
        "after": "补充校方 11·24 公告：11·23 起暂停要求三方合作协议，学生可凭录用信申请；课程或论文研究要求和工作前 CPT 授权继续适用。",
        "sources": [
          {
            "label": "UIUC · 11·24 CPT 公告",
            "href": "https://blogs.illinois.edu/view/8569/687632551"
          }
        ]
      },
      {
        "id": "bmc-prepares-cpt-procedures",
        "category": "#05 CPT 学校追踪",
        "title": "Bryn Mawr 正准备法院暂缓后的 CPT 流程",
        "summary": "ISSA 公布 11·17 法院暂缓，并准备校内申请说明。",
        "before": "条目停留在 9·15 新选修型 CPT 暂停。",
        "after": "补充 ISSA 正在准备新流程，学生可向 ISSA 咨询申请安排。",
        "sources": [
          {
            "label": "Bryn Mawr · ISSA 公告",
            "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
          }
        ]
      },
      {
        "id": "umd-spring-start-correction",
        "category": "#05 CPT 学校追踪",
        "title": "UMD 春季 CPT 最早开始日改为 1·26",
        "summary": "冬季最晚结束日仍为 1·27。",
        "before": "春季 CPT 最早于 2027 年 1·27 开始。",
        "after": "校方当前日历将春季最早开始日列为 2027 年 1·26；冬季最晚结束日仍为 1·27。",
        "sources": [
          {
            "label": "UMD · CPT 日历",
            "href": "https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "ds-uscis-form-editions",
        "category": "#03 D/S 规则",
        "title": "USCIS 更新撤销规则后的表格说明",
        "summary": "继续使用 I-539 的 08/28/24 版和 I-765 的 08/21/25 版。",
        "before": "页面列明法院撤销整项规则及地区法院结案。",
        "after": "增加 USCIS 11·24 公告：撤销规则后仍接受上述版本，09/15/26 版两种表格暂停接受，直到另行通知。",
        "sources": [
          {
            "label": "USCIS · 11·24 表格说明",
            "href": "https://www.uscis.gov/i-539"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-23",
    "changes": [
      {
        "id": "umd-winter-spring-cpt-dates",
        "category": "#05 CPT 学校追踪",
        "title": "补充 UMD 冬春 CPT 日期",
        "summary": "校方日历以 2027 年 1·27 作为冬季最晚结束和春季最早开始日。",
        "before": "条目列明哪些 CPT 继续受理、哪些仍暂停，没有冬春 CPT 日期。",
        "after": "增加校方当前日历：冬季 CPT 最晚于 2027 年 1·27 结束，春季 CPT 最早同日开始。学校的申请资格要求照常适用。",
        "sources": [
          {
            "label": "UMD · CPT 学期日历",
            "href": "https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "plu-ucdavis-cpt-return",
        "category": "#05 CPT 学校追踪",
        "title": "PLU 恢复选修 CPT；UC Davis 冬季恢复课程学分 CPT",
        "summary": "PLU 须关联课程或学分，并遵守学期工时限制；UC Davis 宣布冬季学季恢复办理。",
        "before": "PLU 只批全专业学生毕业必须完成的实践；UC Davis 暂停课程学分型 CPT。",
        "after": "PLU 11·20 宣布恢复与专业相关、关联现有课程或选修实习／独立研究学分的 CPT，秋春每周最多 20 小时。UC Davis 11·23 宣布冬季学季恢复处理课程学分 CPT，开始实践前须获 SISS 授权。",
        "sources": [
          {
            "label": "PLU · 11·20 公告",
            "href": "https://www.plu.edu/iss/announcements/"
          },
          {
            "label": "UC Davis · 11·23 冬季 CPT 通知",
            "href": "https://siss.ucdavis.edu/news/federal-government-updates-international-students-and-scholars"
          }
        ]
      },
      {
        "id": "utah-cpt-pre-august-review",
        "category": "#05 CPT 学校追踪",
        "title": "Utah 恢复必修及选修 CPT 审核",
        "summary": "2027 年春季申请窗口为 12·07 至 1·29。",
        "before": "9·03 起暂停非必修的新 CPT，UAtlas 可收申请但等待审核。",
        "after": "11·23 通知恢复按 8 月前标准审核，必修和选修实践均可考虑，须与专业直接相关、属于既定课程。2027 年春季申请 12·07 开放、1·29 截止，开始实践前须取得 CPT I-20；已有授权照获批条件继续。",
        "sources": [
          {
            "label": "Utah · 11·23 CPT 通知",
            "href": "https://isss.utah.edu/news/posts/2026/federal-court-temporarily-blocks-guidance-on-cpt.php"
          }
        ]
      },
      {
        "id": "minnesota-cmu-cpt-november23",
        "category": "#05 CPT 学校追踪",
        "title": "Minnesota 已恢复处理 CPT；CMU 评估后续流程",
        "summary": "Minnesota 确认 11·23 起恢复必修及选修 CPT，CMU 正与法律顾问审阅命令和表格。",
        "before": "Minnesota 预告 11·23 开放申请表；CMU 条目仍引用 10·08 的诉讼介绍。",
        "after": "Minnesota 11·23 确认当天起已恢复处理必修及选修 CPT，申请流程有调整。CMU 11·23 通知称，OIE 正与总法律顾问审阅法院命令、CPT 表格和流程，后续将公布办理说明。",
        "sources": [
          {
            "label": "Minnesota · 11·23 更新",
            "href": "https://isss.umn.edu/fstudents/employment/cpt"
          },
          {
            "label": "CMU OIE · 11·23 通知",
            "href": "https://www.cmu.edu/oie/news-and-events/2026-2027/october/cpt-lawsuit.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-22",
    "changes": [
      {
        "id": "unl-cpt-pre-august-guidelines",
        "category": "#05 CPT 学校追踪",
        "title": "加入 Nebraska–Lincoln：恢复 8 月前 CPT 办法",
        "summary": "ISSO 已恢复审核和处理申请；学生先与学业顾问确认资格。",
        "before": "88 条记录：84 条校方网页、4 条社区截图；86 所不同学校。",
        "after": "89 条记录：85 条校方网页、4 条社区截图；87 所不同学校。UNL 11·17 通知确认，校方法律顾问审阅法院命令后，ISSO 恢复按 8 月前的指引审核和处理 CPT 申请。",
        "sources": [
          {
            "label": "UNL · 11·17 CPT 通知（页面更新 11·19）",
            "href": "https://global.unl.edu/isso/immigration/us-immigration-policy-regulatory-updates/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-21",
    "changes": [
      {
        "id": "csulb-cpt-pre-august-guidelines",
        "category": "#05 CPT 学校追踪",
        "title": "加入 CSU Long Beach：按 8 月前办法申请 CPT",
        "summary": "专业课程相关实践可申请；秋春限兼职，暑期可全职。",
        "before": "87 条记录：83 条校方网页、4 条社区截图；85 所不同学校。",
        "after": "88 条记录：84 条校方网页、4 条社区截图；86 所不同学校。CSULB 11·20 通知允许按 8·12 前办法申请，须修相关学分课程并先取得 CPT I-20。秋春 CPT 与校内工作合计每周不超过 20 小时；全职 CPT 只在暑期开放。",
        "sources": [
          {
            "label": "CSULB · 11·20 CPT 更新",
            "href": "https://www.csulb.edu/international/current-students/curricular-practical-training"
          }
        ]
      },
      {
        "id": "gw-elective-cpt-november18",
        "category": "#05 CPT 学校追踪",
        "title": "GW 明确选修课程可以支持 CPT",
        "summary": "须计入学位进度，并在实践学期注册相应课程取得学分。",
        "before": "9·02 公告暂停非全专业必修的新 CPT。",
        "after": "11·18 公告允许专业现有的选修实习或体验课程支持 CPT，要求实践与课程直接相关、计入学位进度并同期修课取得学分。已有 CPT 按获批条件继续。",
        "sources": [
          {
            "label": "GW · 11·18 课程要求说明",
            "href": "https://internationalservices.gwu.edu/important-update-federal-court-blocks-sevp-cpt-guidance-clarifications-institutional-cpt-policy"
          }
        ]
      },
      {
        "id": "bu-spring-cpt-required-training",
        "category": "#05 CPT 学校追踪",
        "title": "BU 明确春季仍限全专业必修 CPT",
        "summary": "学校正与院系及总法律顾问准备后续课程实践办法。",
        "before": "按 8·28 公告，学位必需 CPT 继续，其他模式在校内审查期间暂停。",
        "after": "11·19 更新明确春季继续只批同一项目所有学生必需的实践。学校正起草有关实习、临床轮转等课程实践的指引，并准备下一学年的 CPT 办法。",
        "sources": [
          {
            "label": "BU · 11·19 更新",
            "href": "https://www.bu.edu/isso/2026/11/17/judge-issues-preliminary-injunction-in-lawsuit-challenging-sevp-cpt-guidance/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-20",
    "changes": [
      {
        "id": "cornell-uic-cpt-november20",
        "category": "#05 CPT 学校追踪",
        "title": "Cornell 申请已开放；UIC 沿用 8 月前办法",
        "summary": "Cornell 开放先前符合条件的申请；UIC 按原有流程审核与课程相关的实践。",
        "before": "Cornell 计划 11·20 重开申请；UIC 按 10·07 通知逐案审核 CPT 资格并关注诉讼。",
        "after": "Cornell 确认 CPT 申请现已开放，涵盖工程 Co-op、课程学分及必要博士研究。UIC 明确在案件审理期间沿用 8 月前办法，合格实习、co-op 及其他课程内实践可按原有流程获批。",
        "sources": [
          {
            "label": "Cornell · 11·20 申请已开放",
            "href": "https://international.globallearning.cornell.edu/alerts/cpt-applications-reopening-november-20"
          },
          {
            "label": "UIC · 11·20 CPT 通知",
            "href": "https://ois.uic.edu/news-stories/update-on-f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "rutgers-bc-cpt-procedures-november20",
        "category": "#05 CPT 学校追踪",
        "title": "Rutgers 和 Boston College 公布法院暂缓后的安排",
        "summary": "Rutgers 按现行规定继续审核；Boston College 将在后续几周通知是否恢复原办法。",
        "before": "Rutgers 仍列所有学生必修条件；Boston College 暂停非必修 CPT。",
        "after": "Rutgers 与总法律顾问及各校区国际办公室评估后续安排，按现行校规和联邦规定继续审核。Boston College 正评估是否恢复原办法，将在后续几周通知学生和院系；此前非必修 CPT 暂停继续。",
        "sources": [
          {
            "label": "Rutgers · 11·17 CPT 通知",
            "href": "https://global.rutgers.edu/all-alerts"
          },
          {
            "label": "Boston College · 11·20 CPT 通知",
            "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-19",
    "changes": [
      {
        "id": "three-cpt-schools-november19",
        "category": "#05 CPT 学校追踪",
        "title": "加入 Minnesota、Pitt 和 Virginia Tech",
        "summary": "Minnesota 11·23 开放申请表；Pitt 恢复 8 月前办法；Virginia Tech 将发后续说明。",
        "before": "84 条记录：80 条校方网页、4 条社区截图；82 所不同学校。",
        "after": "87 条记录：83 条校方网页、4 条社区截图；85 所不同学校。Minnesota 恢复必修和选修 CPT，申请表 11·23 开放。Pitt 恢复学位要求或合格学分型 CPT；Virginia Tech 正与校方讨论后续安排。",
        "sources": [
          {
            "label": "Minnesota · 11·18 通知",
            "href": "https://isss.umn.edu/fstudents/employment/cpt"
          },
          {
            "label": "Pitt · CPT 办理办法",
            "href": "https://www.ois.pitt.edu/curricular-practical-training"
          },
          {
            "label": "Virginia Tech · 11·18 通知",
            "href": "https://international.vt.edu/employment/cpt.html"
          }
        ]
      },
      {
        "id": "osu-northwestern-cpt-credit-november19",
        "category": "#05 CPT 学校追踪",
        "title": "Ohio State 和 Northwestern 扩大课程型 CPT 审核",
        "summary": "课程联系、修课及学业批准仍是申请条件。",
        "before": "Ohio State 排除选修实践；Northwestern 要求所有学生必修，并限制完成必修实践后的额外 CPT。",
        "after": "Ohio State 允许取得学分、经顾问确认课程联系的非学位必需实践。Northwestern 按主修和课程联系审核，要求注册相关学术课程及合作协议。两校均须先取得 CPT I-20 才能开工。",
        "sources": [
          {
            "label": "Ohio State · 当前 CPT 规定",
            "href": "https://oia.osu.edu/international-students/employment/curricular-practical-training"
          },
          {
            "label": "Northwestern · 11·19 更新",
            "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "ncstate-cpt-coop-november19",
        "category": "#05 CPT 学校追踪",
        "title": "NC State 恢复 co-op 路径，保留学期内全职限制",
        "summary": "研究生必修学期的 co-op 限兼职，全职仍须满足学位或论文要求。",
        "before": "按 8·24 指引排除选修实习、co-op 和选修研究。",
        "after": "列出课程要求、必要论文研究和专业相关 co-op 路径；实习至少 6 周。研究生必修学期 co-op 限每周 20 小时，全职 CPT 仍须为学位或论文必需。原有春季申请和授权日期保留。",
        "sources": [
          {
            "label": "NC State · 11·19 更新",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "campus-cpt-next-procedures-november19",
        "category": "#05 CPT 学校追踪",
        "title": "Oklahoma 春季重开；Georgetown 12·01 前说明资格",
        "summary": "IU、W&M 和 CU Boulder 也公布法院暂缓后的流程安排。",
        "before": "Oklahoma 从 8·24 起的新请求全部暂停；Georgetown 仍列所有学生必修条件；CU Boulder 按列明专业处理。",
        "after": "Oklahoma 秋季继续关闭，2027 春季重开。Georgetown 将在 12·01 前公布资格更新。CU Boulder 暂关申请表以更新流程。IU 正评估流程；W&M 维持学位必修实践继续、其他请求暂停的安排。",
        "sources": [
          {
            "label": "Oklahoma · 11·19 更新",
            "href": "https://www.ou.edu/globalengagement/iss/curricular-practical-training"
          },
          {
            "label": "Georgetown · 11·19 通知",
            "href": "https://internationalservices.georgetown.edu/immigration-updates/"
          },
          {
            "label": "IU · 11·19 通知",
            "href": "https://www.oid.iu.edu/resources/visa-immigration-updates.html"
          },
          {
            "label": "W&M · 11·19 更新",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
          },
          {
            "label": "CU Boulder · 11·17 更新",
            "href": "https://www.colorado.edu/isss/2026/08/20/change-cpt-authorization-policy-faqs"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-18",
    "changes": [
      {
        "id": "cornell-cpt-reopens-november20",
        "category": "#05 CPT 学校追踪",
        "title": "加入 Cornell：11·20 重开部分 CPT 申请",
        "summary": "11·18 校方通知明确重开日期，覆盖工程 Co-op、课程学分及必要博士研究。",
        "before": "83 条记录：79 条校方网页、4 条社区截图；81 所不同学校。",
        "after": "84 条记录：80 条校方网页、4 条社区截图；82 所不同学校。Cornell 将在 11·20 向先前符合条件的学生重开申请，学位必需实践照常。",
        "sources": [
          {
            "label": "Cornell · 11·18 重开申请通知",
            "href": "https://international.globallearning.cornell.edu/alerts/cpt-applications-reopening-november-20"
          }
        ]
      },
      {
        "id": "campus-cpt-procedures-november18",
        "category": "#05 CPT 学校追踪",
        "title": "Columbia、Berkeley 恢复；其他学校公布后续流程",
        "summary": "Columbia 恢复考虑选修 CPT，Berkeley 恢复课程学分型 CPT。",
        "before": "Columbia 正准备指引；Berkeley 的课程学分型 CPT 暂停。",
        "after": "Columbia 11·18 恢复考虑选修 CPT，要求课程联系及学生、学院、实习机构三方协议；Berkeley 恢复课程学分型 CPT，要求至少提前两周申请。CSU 按现行法规审核；Dearborn、UCCS 和 UCSD 将继续公布办理说明。Yale 让因 8 月指引被拒或搁置的学生联系 OISS 询问重新评估。",
        "sources": [
          {
            "label": "Columbia · 11·18 校方通知",
            "href": "https://immigration.columbia.edu/news/important-updates-cpt-opt-duration-status"
          },
          {
            "label": "Berkeley · CPT 申请规定",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          },
          {
            "label": "CSU · 11·17 通知",
            "href": "https://international.colostate.edu/international-student-updates-immigration-visa-travel-information/"
          },
          {
            "label": "Dearborn · 11·18 更新",
            "href": "https://umdearborn.edu/office-international-affairs/important-updates"
          },
          {
            "label": "UCCS · 11·17 更新",
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates"
          },
          {
            "label": "UCSD · CPT 公告",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          },
          {
            "label": "Yale · 11·17 办理说明",
            "href": "https://oiss.yale.edu/immigration/immigration-changes/immigration-faqs-for-international-students-and-"
          }
        ]
      },
      {
        "id": "trine-remote-cpt-and-semester-course",
        "category": "#05 CPT 学校追踪",
        "title": "Trine 不再接受全远程 CPT，课程须读完整学期",
        "summary": "混合办公逐案审核；CPT 授权提前结束，学生仍须完成整学期课程并缴费。",
        "before": "课程注册和退课按 CPT 授权持续时间办理，授权结束后可退出课程。",
        "after": "全远程岗位不再受理，混合办公逐案审核；授权开工日后一周内自动注册。授权在学期中结束也须继续完成该学期课程，同学期的新 CPT 沿用原课程。",
        "sources": [
          {
            "label": "Trine · CPT 远程工作与课程规则",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "ds-case-closed-november16",
        "category": "#03 D/S 定期停留规则",
        "title": "法院依 11·16 撤销判决结案",
        "summary": "地区法院依同日原告胜诉的判决结束案件，现行 D/S 继续适用，政府仍可上诉。",
        "before": "法院 11·16 撤销整项规则。",
        "after": "法院同日另发结案命令，依撤销规则的判决结束地区法院案件。",
        "sources": [
          {
            "label": "法院 11·16 结案命令",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.74.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-17",
    "changes": [
      {
        "id": "cpt-nationwide-stay-november17",
        "category": "#05 CPT 指引",
        "title": "法院 11·17 在全国暂停两份 8 月通知",
        "summary": "选修实习计学分的 CPT 可重新按原有法规审核，各校陆续调整流程。",
        "before": "指引执行中；11·06 听证后等待裁定。",
        "after": "两份指引在全国暂停执行；初步禁令另保护起诉协会及其成员、员工和学生，包括通知发布前的 CPT。",
        "sources": [
          {
            "label": "法院 11·17 暂缓与初步禁令",
            "href": "https://www.nafsa.org/sites/default/files/media/document/District-Judge-Julia-E-Kobick-Memorandum-and-Order-on-Plaintiffs-Motion-for-a-Preliminary-Injuntion-11-17.pdf"
          }
        ]
      },
      {
        "id": "perm-proposal-published-november17",
        "category": "#12 PERM 改革提案",
        "title": "提案正式刊登，评论至 2027·01·19",
        "summary": "两年裁员限制和至少 90 天招聘要求进入公众评论程序。",
        "before": "11·16 预览公开，计划 11·17 正式刊登。",
        "after": "11·17 正式刊登（91 FR 73916），公众评论截止日为 2027·01·19。",
        "sources": [
          {
            "label": "Federal Register · 11·17 正式提案",
            "href": "https://www.federalregister.gov/d/2026-23370"
          }
        ]
      },
      {
        "id": "campus-cpt-responses-november17",
        "category": "#05 CPT 学校追踪",
        "title": "学校公布暂缓后的恢复及等待安排",
        "summary": "Buffalo、Alabama、Kansas、WMU、UIUC 和 Texas A&M 恢复或扩大审核；其他学校陆续准备流程。",
        "before": "多校仅受理全专业必修实践；WMU 原定 2027 春季起收紧。",
        "after": "上述六校恢复原有标准或停止全专业必修限制；Oregon 列入选修实习。Michigan 要求非必需实践先等说明；Columbia 准备指引；Penn 准备重审流程；UW 暂时维持秋季安排。Brown 正讨论下一步，UVA 公布法院命令消息。",
        "sources": [
          {
            "label": "Buffalo",
            "href": "https://www.buffalo.edu/international-student-services/immigration-visa/f-1-student/curricular-practical-training--cpt-.html"
          },
          {
            "label": "Alabama",
            "href": "https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/"
          },
          {
            "label": "Kansas",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          },
          {
            "label": "WMU",
            "href": "https://wmich.edu/international/immigration/news"
          },
          {
            "label": "UIUC",
            "href": "https://blogs.illinois.edu/view/8569/1744245392"
          },
          {
            "label": "Texas A&M",
            "href": "https://global.tamu.edu/isss/employment-internships/curricular-practical-training.html"
          },
          {
            "label": "Michigan",
            "href": "https://internationalcenter.umich.edu/about/news/federal-court-temporarily-blocks-sevp-guidance-curricular-practical-training-cpt"
          },
          {
            "label": "Columbia",
            "href": "https://isso.columbia.edu/news/court-orders-injunction-and-stay-federal-cpt-advisories"
          },
          {
            "label": "Penn",
            "href": "https://global.upenn.edu/isss/news-articles/federal-court-stays-august-2026-cpt-guidance/"
          },
          {
            "label": "UW",
            "href": "https://iss.washington.edu/preliminary-injunction-cpt/"
          },
          {
            "label": "University of Oregon",
            "href": "https://isss.uoregon.edu/curricular-practical-training-cpt"
          },
          {
            "label": "Brown University",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          },
          {
            "label": "University of Virginia (UVA)",
            "href": "https://issp.virginia.edu/cpt-update"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-16",
    "changes": [
      {
        "id": "ds-rule-vacated-november16",
        "category": "#03 D/S 定期停留规则",
        "title": "法院 11·16 撤销整项规则",
        "summary": "法院根据双方书面材料判原告胜诉，现行 D/S 制度继续适用。",
        "before": "全国暂缓，等待地区法院最终判决。",
        "after": "整项最终规则被撤销，固定期限、额外延期和学业限制均失去法律效力。",
        "sources": [
          {
            "label": "法院 11·16 命令",
            "href": "https://www.presidentsalliance.org/wp-content/uploads/2026/11/2026-11-16-District-Judge-dckt-73_0.pdf"
          }
        ]
      },
      {
        "id": "perm-proposal-preview-november16",
        "category": "#12 PERM 改革提案",
        "title": "提案预览公开，拟收紧裁员和招聘要求",
        "summary": "提案计划 11·17 刊登，现行 PERM 规则继续适用。",
        "before": "OIRA 已审完，等待提案；五项变化属于业内预测。",
        "after": "11·16 提案预览已公开：相关裁员后两年内拟禁止递交，招聘广告至少 90 天，递交后相关裁员须在 5 个工作日内报告。五项变化改为提案具体要求。",
        "sources": [
          {
            "label": "Federal Register · PERM 提案预览",
            "href": "https://public-inspection.federalregister.gov/2026-23370.pdf"
          }
        ]
      },
      {
        "id": "gatech-cpt-forms-delayed-november16",
        "category": "#05 CPT 学校追踪",
        "title": "Georgia Tech 延后新 CPT 表单开放",
        "summary": "OIE 将新表单开放时间改为法院决定后，秋季 CPT 仍不批延期。",
        "before": "新申请表和合作协议表最迟 11·16 提供。",
        "after": "因诉讼仍在进行，表单延后至法院作出决定后开放；博士证明细节在表单发布时提供。",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT 页面",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-15",
    "changes": [
      {
        "id": "opt-aau-comments-added-november15",
        "category": "#01 OPT 收费提案",
        "title": "加入 AAU 11·09 反对意见",
        "summary": "美国大学协会要求撤回收费提案，质疑收费授权、理由和对学生与学校的负担。",
        "before": "时间线记录 11·09 评论结束，背景中尚无 AAU 提交的意见。",
        "after": "新增 AAU 11·09 提交意见的事件和全文来源；背景说明协会要求撤回提案及其理由。收费金额、提案状态和 12·07 材料收集评论截止日照旧。",
        "sources": [
          {
            "label": "AAU · 11·09 OPT 收费公众意见全文",
            "href": "https://www.aau.edu/uploads/files/general/Final-AAU-Comment-100k-OPT-Fees.pdf"
          }
        ]
      },
      {
        "id": "uccs-cpt-added-november15",
        "category": "#05 CPT 学校追踪",
        "title": "加入 UCCS 10·01 CPT 办理通知",
        "summary": "该校只处理目录中要求全体学生完成的实习 CPT 申请。",
        "before": "82 条记录：78 条校方网页、4 条社区截图；80 所不同学校。",
        "after": "加入 UCCS 校方网页后，共 83 条记录：79 条校方网页、4 条社区截图；81 所不同学校。办理条件来自 10·01 通知。",
        "sources": [
          {
            "label": "UCCS ISSS · 10·01 CPT 办理通知",
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-14",
    "changes": [
      {
        "id": "deference-comments-closed-november13",
        "category": "#14 工作签证续期：拟取消“上次批过就参照”的原则",
        "title": "11·13 评论结束，等待 DHS 决定最终规则",
        "summary": "公众意见征集已结束，DHS 接下来阅读、回应意见，再决定最终条文；现行延期审查规定继续适用。",
        "before": "正式提案 · 评论截至 11 月 13 日；提案已公布，正在收集公众意见。",
        "after": "正式提案 · 11·13 评论已结束；公众意见已结束，等待 DHS 决定最终规则。11·13 意见截止从未来节点移入已发生的里程碑。",
        "sources": [
          {
            "label": "Federal Register · 10·14 提案与 11·13 评论结束状态",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility"
          },
          {
            "label": "eCFR · 现行参照上次批准条款",
            "href": "https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.1#p-214.1(c)(5)"
          }
        ]
      },
      {
        "id": "cooper-union-cpt-added-november14",
        "category": "#05 CPT 学校追踪",
        "title": "加入 Cooper Union 的 CPT 暂停通知",
        "summary": "学校 8·27 通知暂停全部 CPT 申请，现行就业页面也保留这项安排。",
        "before": "81 条记录：77 条校方网页、4 条社区截图；79 所不同学校。",
        "after": "加入 Cooper Union 校方网页后，共 82 条记录：78 条校方网页、4 条社区截图；80 所不同学校。暂停安排来自 8·27 通知。",
        "sources": [
          {
            "label": "Cooper Union ISSO · 8·27 CPT 暂停通知",
            "href": "https://cooper.edu/admissions/international/Changes-to-CPT-policy"
          },
          {
            "label": "Cooper Union · 现行 F-1 就业页面",
            "href": "https://cooper.edu/admissions/international/student-employment"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-13",
    "changes": [
      {
        "id": "tamu-cpt-399-691-november13",
        "category": "#05 CPT 学校追踪",
        "title": "Texas A&M 列明 399、691 课程及合作协议条件",
        "summary": "必修 399 课程可作为 CPT 依据；691 研究须同时满足研究和论文必需条件，院系与雇主共同签署合作协议表。",
        "before": "8·24 之后的新申请必须同时满足两条：实践为全体学生毕业要求，并有合作协议。不满足的申请会被拒绝。",
        "after": "8·24 之后的新申请须满足项目实践要求并有合作协议。新增 FAQ 说明：所有学生都必须修读的 399 High-Impact Experience 课程可作为 CPT 依据，即使实习不是取得该课程学分的唯一方式；只是在技术选修课清单中选择实习课不符合资格。论文型硕士或博士使用 691 Research，须由院系说明：取得校外数据、设备或实验室条件是完成研究所必需，论文完成又依赖这项研究。院系须上传课程目录中的实践要求；目录尚未更新时，可提交项目手册截图，并书面确认正在更新下一学年目录。雇主与院系都须填写并签署 ISSS 的 CPT 合作协议及雇主信息表，由院系通过 ISSS Portal 上传；双方还须直接沟通。8·24 当日或之前提交或获批的 CPT 照常，修改授权时按新条件审核。",
        "sources": [
          {
            "label": "Texas A&M ISSS · CPT 新增 FAQ",
            "href": "https://global.tamu.edu/isss/employment-internships/curricular-practical-training.html"
          },
          {
            "label": "Texas A&M ISSS · CPT 合作协议及雇主信息表",
            "href": "https://global.tamu.edu/_files/_documents/isss-documents/cpt-cooperative-agreement-and-employer-info-form.pdf"
          }
        ]
      },
      {
        "id": "brown-concurrent-masters-cpt-november13",
        "category": "#05 CPT 学校追踪",
        "title": "Brown 补充博士同时攻读硕士的 CPT 条件",
        "summary": "11·13 页面补充 Concurrent Secondary Master's Degree：博士生不能凭同时攻读的硕士项目申请 CPT。",
        "before": "ISSS 11·09 更新的规定暂停 F-1 本科生 CPT，期限未定，包括可选职业实践方向、独立研究课和 Brown in Washington 等可选校外学期。硕士只接受 PRIME、数据科学、公共事务、教学、城市教育政策和公共卫生 6 个有必修实践要求的项目。博士生通常不符合资格；已获批的博士论文计划要求在校外机构工作才能完成论文的，ISSS 可在极少数情形下考虑。申请须有 Brown 与雇主的合作协议，并在取得 CPT I-20 后开始工作。",
        "after": "ISSS 11·13 更新的规定暂停 F-1 本科生 CPT，期限未定，包括可选职业实践方向、独立研究课和 Brown in Washington 等可选校外学期。硕士只接受 PRIME、数据科学、公共事务、教学、城市教育政策和公共卫生 6 个有必修实践要求的项目。博士生通常不符合资格；已获批的博士论文计划要求在校外机构工作才能完成论文的，ISSS 可在极少数情形下考虑。在读博士通过 Open Graduate Education 或 Concurrent Secondary Master's Degree 同时攻读硕士，不能凭该硕士项目申请 CPT。申请须有 Brown 与雇主的合作协议，并在取得 CPT I-20 后开始工作。",
        "sources": [
          {
            "label": "Brown ISSS · 11·13 更新的 CPT 规定",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-12",
    "changes": [
      {
        "id": "brown-cpt-degree-scope-november12",
        "category": "#05 CPT 学校追踪",
        "title": "Brown 本科 CPT 暂停，按学位列出资格",
        "summary": "11·09 更新的规定：本科 CPT 无限期暂停；6 个硕士项目可申请，博士论文必需实践仅在极少数情形下考虑。",
        "before": "只批所有学生毕业都必须完成的实践；全校政策和项目正在核对，待审申请由顾问联系。",
        "after": "本科 CPT 暂停，含可选职业实践方向、独立研究课和 Brown in Washington 等可选校外学期。硕士仅限 PRIME、数据科学、公共事务、教学、城市教育政策、公共卫生 6 个项目。已获批的博士论文计划要求在校外机构工作才能完成论文的，可向 ISSS 申请个别考虑。",
        "sources": [
          {
            "label": "Brown ISSS · 11·09 更新的 CPT 规定",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      },
      {
        "id": "uci-jd-summer-cpt-november12",
        "category": "#05 CPT 学校追踪",
        "title": "UC Irvine 项目表新增 J.D.，限暑期",
        "summary": "国际中心的学位必需实践项目表列入法学院 J.D.，只适用于暑期。",
        "before": "学校记录概述学位必需项目及论文必需实践条件，未单列法学院 J.D.。",
        "after": "学校记录补充法学院 J.D. 已列入项目表，限暑期；学位或论文必需实践与合作协议等条件继续适用。",
        "sources": [
          {
            "label": "UC Irvine 国际中心 · CPT 项目表",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-11",
    "changes": [
      {
        "id": "grace-period-comments-closed-november10",
        "category": "#08 失业后 60 天宽限期提案",
        "title": "公众评论结束，现行宽限期继续适用",
        "summary": "提案评论于 11·10 结束。DHS 接下来审阅、回应意见，再决定是否发布最终规则。",
        "before": "正式提案，公众评论截至 11 月 10 日；流程显示正在评论，下一步列有评论截止日。",
        "after": "评论已结束，11·10 成为已发生的里程碑；流程显示评论完成、等待最终规则。现行最长 60 天失业宽限期继续适用。",
        "sources": [
          {
            "label": "Federal Register · 9·11 提案及已结束的评论期",
            "href": "https://www.federalregister.gov/documents/2026/09/11/2026-18631/eliminating-the-discretionary-60-day-grace-period"
          }
        ]
      },
      {
        "id": "ohio-denver-cpt-public-notices",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Ohio State 和 Denver 校方 CPT 记录",
        "summary": "新增两所学校的既有公开规定：学位必需实践及符合条件的论文研究可申请，选修实践受限。",
        "before": "79 条记录：75 条校方网页、4 条社区截图；77 所不同学校。",
        "after": "81 条记录：77 条校方网页、4 条社区截图；79 所不同学校。Ohio State 列明学位必需实践和博士论文必需数据研究的条件，院系主任须书面说明论文研究的必要性。Denver 8·31 通知保留学位必需和已批准论文必需的实践，博士生须进入论文阶段。两份既有规定新增收录；UCLA 与 Extension、Purdue ISS 与 ECE 仍各按一所大学去重。",
        "sources": [
          {
            "label": "Ohio State OIA · CPT 条件",
            "href": "https://oia.osu.edu/international-students/employment/curricular-practical-training"
          },
          {
            "label": "University of Denver ISSS · 8·31 CPT 通知",
            "href": "https://internationalization.du.edu/isss/resources/immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-10",
    "changes": [
      {
        "id": "opt-rule-comments-closed-november9",
        "category": "#01 OPT 收费提案",
        "title": "规则评论结束，PRA 意见征集继续",
        "summary": "规则本身的评论于 11·09 结束；表格和数据收集部分仍到 12·07。收费尚未生效。",
        "before": "正式提案，规则公众评论到 11 月 9 日；下一步列有 11·09 评论截止。",
        "after": "规则评论已结束，11·09 移入已发生的里程碑。表格和数据收集部分（PRA）的意见征集到 12·07，之后 DHS 决定最终条文。",
        "sources": [
          {
            "label": "Federal Register · OPT 收费提案及已结束的评论期",
            "href": "https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees"
          }
        ]
      },
      {
        "id": "mit-2027-cpt-calendar-november10",
        "category": "#05 CPT 学校追踪",
        "title": "MIT 调整 2027 暑期和秋季 CPT 日期",
        "summary": "暑期可延至 8 月 20 日，秋季从 8 月 21 日开始；申请资格要求继续适用。",
        "before": "2027 暑期 05·20—08·17；秋季 08·18—12·17。",
        "after": "2027 暑期 05·20—08·20（兼职或全职）；秋季 08·21—12·17（仅兼职）。",
        "sources": [
          {
            "label": "MIT ISO · CPT 日期表",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "ucsb-cpt-course-requirement-november10",
        "category": "#05 CPT 学校追踪",
        "title": "UCSB 明确修课学生的实践要求",
        "summary": "CPT 须配合要求所有修课学生完成实践的课程。",
        "before": "官网列出 CPT 申请流程，并把实践表述为与学位相关且为项目组成部分。",
        "after": "OISS 页面要求实践与学位相关、是课程要求的一部分，并修读要求所有修课学生完成实践的课程。获批后领取 CPT I-20，按授权日期开始。",
        "sources": [
          {
            "label": "UCSB OISS · CPT 资格与申请",
            "href": "https://oiss.ucsb.edu/curricular-practical-training"
          }
        ]
      },
      {
        "id": "ucla-extension-cpt-public-notice",
        "category": "#05 CPT 学校追踪",
        "title": "新增 UCLA Extension 证书项目记录",
        "summary": "非证书项目所有学生必需的 CPT 申请暂停。学校追踪增至 79 条记录，仍为 77 所不同大学。",
        "before": "78 条记录：74 条校方网页、4 条社区截图；77 所不同大学。",
        "after": "79 条记录：75 条校方网页、4 条社区截图；77 所不同大学。UCLA Extension 暂停处理 8·12 起递交、实践并非证书项目所有学生必需环节的申请。该校方通知现新增收录，范围为 Extension 证书项目。UCLA 与其 Extension、Purdue ISS 与 ECE 分别按同一所大学去重。",
        "sources": [
          {
            "label": "UCLA Extension · 国际学生 CPT 通知及所属院系",
            "href": "https://www.uclaextension.edu/international-students"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-07",
    "changes": [
      {
        "id": "wage-final-rule-oira-november6",
        "category": "#06 工资门槛",
        "title": "工资最终规则进入 OIRA 审查",
        "summary": "公布前审查已开始；现行工资标准继续适用。",
        "before": "评论期已结束，等待 DOL 推进最终规则。",
        "after": "OIRA 11·06 收到 DOL 最终规则，阶段推进为最终规则审查。下一步等 OIRA 审完、DOL 公布条文和生效日。提案的四级百分位仍标为提案数字。",
        "sources": [
          {
            "label": "OIRA · 11·06 最终规则审查记录",
            "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1596562"
          }
        ]
      },
      {
        "id": "cpt-hearing-held-november6",
        "category": "#05 CPT 指引诉讼",
        "title": "CPT 已听证，等待法院裁定",
        "summary": "法官听取双方意见后，决定稍后裁定是否暂停指引。",
        "before": "11·06 听证列为下一步，流程标为待发生。",
        "after": "法院 11·06 已听取双方关于暂缓请求的意见，并留待裁定。听证移入里程碑，下一步等待裁定，指引继续执行。",
        "sources": [
          {
            "label": "法院 11·06 庭审记录 · 第 33 项",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-33"
          }
        ]
      },
      {
        "id": "duration-government-record-excerpts-november6",
        "category": "#03 D/S 全国暂缓诉讼",
        "title": "政府补交行政记录目录和摘录",
        "summary": "政府把判决请求所引用的材料交给法院，全国暂缓继续。",
        "before": "最新提交事件为双方 11·02 书面回应。",
        "after": "补入政府 11·06 提交通知：提交此前判决请求引用的行政记录目录及摘录，供法官审阅。全国暂缓和 11·09 上诉书排期保持。",
        "sources": [
          {
            "label": "政府 11·06 提交通知 · 第 72 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.72.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-06",
    "changes": [
      {
        "id": "unc-charlotte-cpt-public-notice",
        "category": "#05 CPT 学校追踪",
        "title": "新增 UNC Charlotte 校方记录",
        "summary": "校外实习须在课程目录中列为所有学生完成学位或论文的必需环节。学校追踪增至 78 条记录、77 所学校。",
        "before": "77 条记录：73 条校方网页、4 条社区截图；76 所不同学校。",
        "after": "78 条记录：74 条校方网页、4 条社区截图；77 所不同学校。UNC Charlotte 10·21 通知只允许课程目录明确要求所有学生完成的校外实习，选修或可选实习课不符合 CPT 条件。这份通知此前已发布，现在新增收录。",
        "sources": [
          {
            "label": "UNC Charlotte ISSO · 10·21 CPT 通知",
            "href": "https://isso.charlotte.edu/our-population/alerts/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-05",
    "changes": [
      {
        "id": "brown-colorado-state-cpt-public-notices",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Brown 与科罗拉多州立大学校方记录",
        "summary": "两校只批课程要求中的必需实践；学校追踪增至 77 条记录、76 所学校。",
        "before": "75 条记录：71 条校方网页、4 条社区截图；74 所不同学校。",
        "after": "77 条记录：73 条校方网页、4 条社区截图；76 所不同学校。Brown 9·02 通知只处理所有学生毕业都必需的实践；CSU 8·24 通知只批学位或主修课程中明确要求的实践，续期和新实践均按新标准审查。两份通知此前已发布，现在新增收录。",
        "sources": [
          {
            "label": "Brown University · 9·02 校方通知",
            "href": "https://isss.brown.edu/news/2026-09-02/cpt-update"
          },
          {
            "label": "Colorado State University (CSU) · 8·24 校方通知",
            "href": "https://international.colostate.edu/international-student-updates-immigration-visa-travel-information/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-04",
    "changes": [
      {
        "id": "cpt-reply-and-audio-november4",
        "category": "#05 CPT 指引诉讼",
        "title": "原告已交回应，11·06 听证开放电话旁听",
        "summary": "原告要求暂停两份通知；指引继续执行，11·06 听证照常。",
        "before": "原告 11·04 回应截止，之后在 11·06 美东下午 3 点听证。",
        "after": "原告 11·04 已提交回应，主张两份通知改变长期 CPT 做法、应先征求公众意见。法院同日准许公众登记后电话旁听。将回应移入已发生事件，下一步为 11·06 听证。",
        "sources": [
          {
            "label": "原告 11·04 回应 · 第 32 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.32.0.pdf"
          },
          {
            "label": "法院 11·04 电话旁听命令 · 第 31 项",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-31"
          }
        ]
      },
      {
        "id": "ead-doe-hearing-november16",
        "category": "#09 EAD 自动延期诉讼",
        "title": "Jane Doe 案安排 11·16 听证",
        "summary": "法院将听取政府结束案件的请求，并召开排期会议。",
        "before": "只列 Jane Doe 案后续命令，日期未定。",
        "after": "补入法院 10·22 要求双方说明最终规则如何影响案件的命令，以及 10·30 将听证改至 11·16 的通知。听证为美西下午 4 点／美东晚上 7 点；一般规则继续执行。",
        "sources": [
          {
            "label": "法院 10·22 命令及 10·30 改期通知 · 第 50、53 项",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc#entry-53"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-03",
    "changes": [
      {
        "id": "duration-plaintiffs-response-november2",
        "category": "#03 D/S 全国暂缓诉讼",
        "title": "原告 11·02 回应政府，要求撤销整项新规",
        "summary": "原告反对政府的成本收益分析和公众评论程序，并要求法院判原告胜诉。全国暂缓继续。",
        "before": "当前程序记录政府 11·02 的回复，等待地区法院判决和 11·09 政府上诉书。",
        "after": "加入原告 11·02 的回应：主张 DHS 没有充分衡量成本收益、考虑 SEVIS 替代方案和公众意见，32 天评论期太短；请求驳回政府的判决请求并撤销整项新规。双方书面回应均已提交，全国暂缓继续。",
        "sources": [
          {
            "label": "原告 11·02 回应 · 第 71 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.71.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-02",
    "changes": [
      {
        "id": "duration-government-reply-november2",
        "category": "#03 D/S 全国暂缓诉讼",
        "title": "政府已交 11·02 回复，双方争议包括是否撤销整项规则",
        "summary": "政府请求法院判其胜诉，原告请求撤销整项规则；全国暂缓继续。",
        "before": "当前程序列 11·02 最后一轮回复截止及 11·09 政府上诉书，等待法院判决。",
        "after": "记录政府第 70 项回复：请求判政府胜诉，备选主张发回 DHS 但保留规则、限缩救济；补入原告第 69 项补充意见。将已发生的政府回复放入时间线，下一已排定期限保留 11·09。",
        "sources": [
          {
            "label": "Government reply 70",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.70.0.pdf"
          },
          {
            "label": "Plaintiffs’ memorandum 69",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.69.0.pdf"
          }
        ]
      },
      {
        "id": "ncsu-spring-calendar-toledo-processing",
        "category": "#05 CPT 学校追踪",
        "title": "NC State 更新春季日历；Toledo 公布新版表单并恢复合格申请处理",
        "summary": "学校数量保持 75 条记录、74 所不同学校；两校仍按必需实践条件审批。",
        "before": "NC State 条目只写必修／论文资格条件；Toledo 条目只列 9·08 资格要求及合格实践可以申请。",
        "after": "NC State 春季申请 11·02 开放，最早 12·13 开始；2027 全职 01·25、兼职 03·06、延期 03·12 截止，暑期申请 03·22 开放。Toledo 已提供修订表单并恢复处理满足所有相关学生毕业要求的实践。",
        "sources": [
          {
            "label": "NC State OIS CPT dates",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          },
          {
            "label": "Toledo OISSS immigration update",
            "href": "https://www.utoledo.edu/cisp/international/immigration-update/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-01",
    "changes": [
      {
        "id": "ead-seven-plaintiff-injunction-text",
        "category": "#09 EAD 自动延期诉讼",
        "title": "补入只救济七名原告的初步禁令",
        "summary": "Jane Doe 案的初步禁令（9·11 录入）保护起诉的七个人；其他人按 10·14 生效的最终规则办。",
        "before": "已列出取消自动延期和 10·14 的最终规则，没有 Jane Doe 案的个案命令。",
        "after": "新增 9·10 签署、9·11 录入的初步禁令及来源、时间线和诉讼标记，写明只保护起诉的七个人，法院允许先就这个命令上诉。一般规则状态仍为已执行。",
        "sources": [
          {
            "label": "Jane Doe order 46 · PDF page 17",
            "href": "https://www.adhikarilaw.com/wp-content/uploads/2026/09/Jane-Doe-1-v.-United-States-Department-of-Homeland-Security-8-26-cv-00060-C.D.-Cal.-Sep-11-2026-ECF-No.-46_TRO.pdf"
          },
          {
            "label": "Jane Doe public docket",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc"
          }
        ]
      },
      {
        "id": "pcc-depaul-cpt-public-records",
        "category": "#05 CPT 学校追踪",
        "title": "新增 PCC 与 DePaul 校方 CPT 记录",
        "summary": "PCC 暂停非必需课程的 CPT；DePaul 列出三类合格课程结构，须 ISS 个案审批。",
        "before": "73 条记录：69 条校方网页、4 条社区截图；72 所不同学校。",
        "after": "75 条记录：71 条校方网页、4 条社区截图；74 所不同学校。PCC 通知未标日期；DePaul 就业页标注 9·14 更新，列出可在论文与计学分实习之间选择的必需路径。两校政策此前已发布，本次新收录。",
        "sources": [
          {
            "label": "Portland Community College (PCC)",
            "href": "https://www.pcc.edu/international-students/student-resources/"
          },
          {
            "label": "DePaul University",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-31",
    "changes": [
      {
        "id": "duration-cross-motions-text-confirmed",
        "category": "#03 D/S 全国暂缓诉讼",
        "title": "取得双方 10·30 判决请求原文",
        "summary": "政府要求全部胜诉，退一步也希望只把规则发回 DHS 修改而不撤销，或缩小暂缓范围；原告要求全部胜诉、撤销新规。法院尚未裁定。",
        "before": "只列出第 66、67 项，没有写明谁提交、请求什么；第 68、69 项还没列。",
        "after": "补入第 66、67、68 项正文：双方都请求法院判自己全部胜诉，政府退一步也希望只把规则发回修改而不撤销，或缩小暂缓范围。同步状态、摘要、流程、时间线、诉讼标记和简报；全国暂缓、11·02 回复和 11·09 上诉排期不变。",
        "sources": [
          {
            "label": "第 66 项政府判决请求",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.66.0.pdf"
          },
          {
            "label": "第 67 项政府支持意见",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.67.0.pdf"
          },
          {
            "label": "第 68 项原告判决请求",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.68.0.pdf"
          }
        ]
      },
      {
        "id": "case-western-uno-cpt-public-records",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Case Western 与 Nebraska–Omaha 校方记录",
        "summary": "Case Western 暂停新申请；UNO 只批所有学生毕业必修的实习。",
        "before": "71 条记录：67 条校方网页、4 条社区截图；70 所不同学校。",
        "after": "73 条记录：69 条校方网页、4 条社区截图；72 所不同学校。Case Western 自 9·08 暂停新申请并修订流程；UNO 9·17 通知要求所有学生毕业必修，并须先取得带 CPT 授权的 I-20。两校通知此前已发布，本次新收录。",
        "sources": [
          {
            "label": "Case Western Reserve University (CWRU)",
            "href": "https://case.edu/visa/international-students/international-student-employment/f-1-student-employment-and-training"
          },
          {
            "label": "University of Nebraska at Omaha (UNO)",
            "href": "https://web.unomaha.edu/curricular-practical-training-cpt-information"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-30",
    "changes": [
      {
        "id": "cpt-reply-permission-and-november4",
        "category": "#05 CPT 指引诉讼",
        "title": "法院准许原告 11·04 前提交最多 15 页回复",
        "summary": "法院准许原告 11·04 前提交回复；11·06 听证照常，指引继续执行。",
        "before": "只列了政府 10·28 的反对意见和 11·06 听证，没有原告回应这一步。",
        "after": "加入 10·29 申请、10·30 准许及 11·04 回复日期，同步摘要、状态、诉讼路径、时间线与简报。",
        "sources": [
          {
            "label": "第 29 项电子命令",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-29"
          },
          {
            "label": "第 28 项回复许可动议全文",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.28.0.pdf"
          }
        ]
      },
      {
        "id": "duration-october30-document-types",
        "category": "#03 D/S 全国暂缓诉讼",
        "title": "补入 10·30 新案卷条目",
        "summary": "公开案卷新增判决请求（第 66、67 项）。",
        "before": "案卷只列到第 65 项，下一步写的是 10·30 判决请求截止。",
        "after": "新增第 66、67 项到时间线和简报；11·02 回复和 11·09 上诉排期不变，全国暂缓继续。",
        "sources": [
          {
            "label": "地区案卷第 66、67 项（仅文件类型）",
            "href": "https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/?order_by=desc#entry-66"
          }
        ]
      },
      {
        "id": "mit-cpt-calendar-2027",
        "category": "#05 CPT 学校追踪 · MIT",
        "title": "补入修订后的 2027 CPT 日历窗口",
        "summary": "春季改为 01·30 开始、暑期改为 08·17 结束、秋季改为 08·18 开始；资格要求不变。",
        "before": "条目只写了暂停不是学位必修的新 CPT、学校会联系已批秋季 CPT 的学生，没有 2027 日历。",
        "after": "补入 2027 春季 01·30—05·19、暑期 05·20—08·17、秋季 08·18—12·17，并保留学期内仅兼职、部分学生更晚开始和须实际获批的条件。",
        "sources": [
          {
            "label": "MIT ISO · 现行 CPT 页面日期表",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "illinois-arizona-uconn-public-cpt",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Illinois Tech、Arizona 和 UConn 校方记录",
        "summary": "三校都限制非必需 CPT：Illinois Tech 暂停无强制实践的项目，Arizona 保留学位／论文必需个案，UConn 要求公开的所有学生必修课程要求。",
        "before": "68 条记录：64 条校方网页、4 条社区截图；67 所不同学校。",
        "after": "71 条记录：67 条校方网页、4 条社区截图；70 所不同学校。",
        "sources": [
          {
            "label": "Illinois Institute of Technology (Illinois Tech)",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          },
          {
            "label": "University of Arizona",
            "href": "https://international.arizona.edu/international-students/cpt"
          },
          {
            "label": "University of Connecticut (UConn)",
            "href": "https://international.global.uconn.edu/2026/08/30/immigration-changes-regarding-internships/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-29",
    "changes": [
      {
        "id": "h1b-fee-entry144-text-and-date-conflict",
        "category": "#02 H-1B 附加费 · 10 万美元入境费案",
        "title": "另项收费案：法院拒绝暂停地区诉讼",
        "summary": "第 144 项记录法院拒绝第 133 项暂停动议，并要求政府提交行政记录。",
        "before": "10·28 只列了一条案卷标题，没有动议结果、会议日期和新排期。",
        "after": "新增第 144 项会议记录：拒绝暂停地区诉讼、要求提交行政记录。记录里的会议和期限日期前后不一，等法院澄清后再列入。上诉排期 11·06／12·04 不变；103,265 美元提案状态不变。",
        "sources": [
          {
            "label": "法院第 144 项纯文字记录",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#entry-144"
          }
        ]
      },
      {
        "id": "georgia-tech-fall-cpt-extension-restriction",
        "category": "#05 CPT 学校追踪 · Georgia Tech",
        "title": "补入秋季 CPT 延期不获授权的校方限制",
        "summary": "OIE 新增秋季 CPT 延期限制；新表单最迟 11·16 提供的说明仍在。",
        "before": "条目只列了新表单和学位必修项目。",
        "after": "状态和详情加入：2026 秋季 CPT 的延期请求不再授权。",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT 官方页面",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "trine-cpt-start-and-renewal-transition",
        "category": "#05 CPT 学校追踪 · Trine",
        "title": "更新新生开工、申请处理及 2027·06·13 续期过渡截止日",
        "summary": "新生不能因提前取得 I-20 而提前开工；原一年期续期说明已被过渡安排替换。",
        "before": "条目里还留着一年期续期的旧说法，和 2027 春季按学期授权对不上。",
        "after": "续期过渡最迟 2027·06·13，或更早的项目／资格终止日；新生最早按开课日工作，2027 春季为 01·11。补入 OPT 随 SEVIS transfer release 结束、缺件／填错须重新申请、续期待审期间不延长旧授权；页面上不一致的说法提示向 DSO 确认。",
        "sources": [
          {
            "label": "Trine · 研究生 CPT 官方页面",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "queens-bgsu-public-cpt-records",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Queens College 暂停与 BGSU 复核现有授权的公开记录",
        "summary": "Queens College 暂停申请；BGSU 按所有学生必修标准审查，既有授权必要时可能撤销。",
        "before": "66 条记录：62 条校方网页、4 条社区截图；65 所不同学校，还没有这两所。",
        "after": "68 条记录：64 条校方网页、4 条社区截图；67 所不同学校。Queens College 的学位必需实践须先联系 ISSO；BGSU 会复核已有授权，必要时撤销。",
        "sources": [
          {
            "label": "Queens College (CUNY)",
            "href": "https://www.qc.cuny.edu/academics/iss/iss-virtual-office-assistant/cpt/"
          },
          {
            "label": "Bowling Green State University (BGSU)",
            "href": "https://www.bgsu.edu/international-programs-and-partnerships/immigration-updates-f-1-j-1-students"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-28",
    "changes": [
      {
        "id": "cpt-government-opposition-october28",
        "category": "#05 CPT 指引诉讼",
        "title": "政府提交反对暂缓意见，11·06 听证安排未变",
        "summary": "政府反对暂缓，主张原告无诉讼资格、广播不是最终行政行动；11·06 听证照常。",
        "before": "当前程序在等政府 10·28 答复。",
        "after": "摘要、状态、诉讼路径、时间线及简报补入政府反对意见，移除已履行的答复期限；保留 10·19 延期记录和 11·06 下午 3 时（美东）听证。",
        "sources": [
          {
            "label": "政府反对意见全文 · 第 27 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.27.0.pdf"
          },
          {
            "label": "地区法院案卷 · 第 26 项超页命令及第 27 项提交",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/"
          }
        ]
      },
      {
        "id": "h1b-fee-october28-docket-title",
        "category": "#02 H-1B 附加费 · 10 万美元入境费案",
        "title": "补入 10·28 案卷条目",
        "summary": "另项收费案案卷新增会议和暂停动议相关条目；移除已过的 10·27 会议。",
        "before": "下一步还列着 10·27 Zoom 案件管理会议。",
        "after": "时间线及简报补入 10·28 新条目；10·27 会议移入历史。103,265 美元提案状态不变。",
        "sources": [
          {
            "label": "法院案卷 · 10·28 新条目（仅标题）",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#minute-entry-483258424"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-27",
    "changes": [
      {
        "id": "cpt-wyoming-public-notice",
        "category": "#05 CPT 学校追踪",
        "title": "新增 Wyoming 校方通知：收紧标准下继续接受 CPT 请求",
        "summary": "10·26 通知称仍能批准部分请求，但许多学生的机会减少。",
        "before": "65 条证据记录：61 条校方网页、4 条社区截图；64 所不同学校，未收录 Wyoming。",
        "after": "66 条记录：62 条校方网页、4 条社区截图；65 所不同学校。学生可继续找机会并尽早提交 ISS 审核。",
        "sources": [
          {
            "label": "University of Wyoming · 10·26 校方通讯",
            "href": "https://www.uwyo.edu/uwgrad/newsletter/isa-immigration-support-fall2026.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-26",
    "changes": [
      {
        "id": "duration-independent-appeal-schedule",
        "category": "#03 D/S 诉讼",
        "title": "补入上诉排期：政府上诉书／附录 11·09 到期",
        "summary": "第一巡回法院 10·19 排定政府上诉书和附录 11·09 到期；全国暂缓继续。",
        "before": "11·09 只来自政府第 63 项文件的说法，下一步没有日期。",
        "after": "加入第一巡回 26-2112 公开案卷，当前摘要、下一步和简报列明 11·09 政府上诉书／附录；答辩在上诉书送达后 30 天、回复在答辩送达后 10 天。",
        "sources": [
          {
            "label": "第一巡回法院 26-2112 公开案卷 · 10·09 与 10·19 排期记录",
            "href": "https://www.courtlistener.com/docket/74908049/feed/"
          }
        ]
      },
      {
        "id": "targeted-perm-enforcement-and-cloudera",
        "category": "#13 跨部门审查 · 相关 PERM 执法",
        "title": "补入微软、Adobe 等定向 PERM 暂停公告及 Cloudera 和解",
        "summary": "企业个案、既往 LCA 数据复查和 AC29 规则制定分开列；Cloudera 的 24 个月从最近一次撤回申请日起算。",
        "before": "条目只有行政命令和以前 LCA 的复查，没有 10·08 点名企业的 PERM 暂停和 10·16 Cloudera 和解。",
        "after": "增加白宫 10·08 发布会上的定向暂停公告，以及 DOJ 公布的 Cloudera 和解第 17 段：撤回相关未决 PERM，自最近一次撤回日起自我禁入 24 个月，期间不得提交 ETA Form 9089 或刊登 PERM 招聘广告。",
        "sources": [
          {
            "label": "白宫 · 10·08 发布会视频",
            "href": "https://www.whitehouse.gov/videos/vice-president-jd-vance-holds-press-conference-on-fighting-visa-fraud/"
          },
          {
            "label": "DOJ · 10·16 Cloudera 和解公告",
            "href": "https://www.justice.gov/opa/pr/us-departments-justice-and-labor-secure-settlement-cloudera-enforce-two-year-perm-debarment"
          },
          {
            "label": "Cloudera 和解原文 · 第 17 段",
            "href": "https://www.justice.gov/crt/media/1465571/dl?inline="
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-25",
    "changes": [
      {
        "id": "duration-order64-and-record65-confirmed",
        "category": "#03 D/S 诉讼",
        "title": "法院延期命令：动议 10·30、回复 11·02",
        "summary": "第 64 项命令把动议延到 10·30，回复仍为 11·02；全国暂缓继续。",
        "before": "10·23 只有裁定和第 65 项的标题，下一步没有日期，旧的未来期限暂不显示。",
        "after": "补入第 64 项命令及第 65 项行政记录索引。当前下一步及简报列出 10·30 动议、11·02 回复。",
        "sources": [
          {
            "label": "法院第 64 项完整电子命令",
            "href": "https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/?order_by=desc#entry-64"
          },
          {
            "label": "第 65 项行政记录索引提交通知",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.65.0.pdf"
          },
          {
            "label": "地区法院案卷另一镜像",
            "href": "https://clearinghouse.net/case/48393/"
          }
        ]
      },
      {
        "id": "perm-oira-conclusion-october23",
        "category": "#12 PERM 劳工认证改革",
        "title": "OIRA 于 10·23 以 Consistent with Change 结案",
        "summary": "发布前审查完成；下一步是 DOL 公开 NPRM。",
        "before": "网站显示 OIRA 审查中，链接的是 9·14 收件记录。",
        "after": "以结案记录 rrid=1533011 为首要来源，状态与流程改为 OIRA 已完成、等待 NPRM；同步摘要、下一步、情景和简报，保留送审历史。",
        "sources": [
          {
            "label": "OIRA 结案详情 · 1205-AC29",
            "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1533011"
          },
          {
            "label": "OIRA 按 RIN 的跨记录检索",
            "href": "https://www.reginfo.gov/public/Forward?SearchTarget=RegReview&textfield=1205-AC29"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-23",
    "changes": [
      {
        "id": "duration-october22-extension-request",
        "category": "#03 D/S 诉讼",
        "title": "政府申请延长书面期限",
        "summary": "10·22 第 63 项请求把动议延到 10·30、回复延到 11·06；全国暂缓不变。",
        "before": "最新程序文件为 10·16 第 61 项命令：行政记录 10·23、动议 10·26、回复 11·02。",
        "after": "加入第 63 项申请、时间线和简报；第 61 项期限在法院裁定前保持不变。",
        "sources": [
          {
            "label": "政府 10·22 延期动议 · 第 63 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.63.0.pdf"
          }
        ]
      },
      {
        "id": "trine-spring2027-semester-cpt",
        "category": "#05 CPT 学校记录 · Trine",
        "title": "Trine 新增 2027 春季按学期授权及重新申请要求",
        "summary": "同一雇主也须每学期获批；11·16 前既有批准不因本次调整撤销。",
        "before": "只列了开放申请、2026–27 截止日和审批流程；原页下一个开始日是 2026·12·14 和 2027·05·24，授权一年。",
        "after": "改列 2027 春季起按学期授权、开课日起止限制、每学期重新申请、续期不自动延长，以及已有批准不受影响。下一可开始日更新为 2027·01·11、2027·06·14，截止日不变。",
        "sources": [
          {
            "label": "Trine · CPT Information",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "duration-october23-ruling-record-gap",
        "category": "#03 D/S 诉讼",
        "title": "补入 10·23 延期裁定记录",
        "summary": "D/S 案新增延期裁定和第 65 项通知。",
        "before": "只列了第 63 项申请；下一步和简报还把 10·26、11·02 当作现行期限。",
        "after": "加入 10·23 新记录；原 10·26、11·02 期限暂停展示，等裁定正文。",
        "sources": [
          {
            "label": "法院公开案卷摘要 · 10·23 新记录",
            "href": "https://www.courtlistener.com/docket/74661796/feed/"
          }
        ]
      },
      {
        "id": "cpt-georgia-tech-public-source",
        "category": "#05 CPT 学校记录 · Georgia Tech",
        "title": "新增 Georgia Tech 官方资格与表单时间说明",
        "summary": "新表单最迟 11·16 提供，本硕限定列出的学位必需项目，博士须为论文必需。",
        "before": "64 条证据记录：60 条校方网页、4 条社区截图；63 所不同学校，未收录 Georgia Tech。",
        "after": "65 条记录：61 条校方网页、4 条社区截图；64 所不同学校。列明合格本硕项目、博士论文条件及合作协议要求；新表单最迟 11·16 提供。",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-21",
    "changes": [
      {
        "id": "duration-october16-summary-judgment-order",
        "category": "#03 D/S 固定停留期限",
        "title": "补入 10·16 判决日程命令",
        "summary": "第 61 项命令排定行政记录 10·23、判决请求 10·26、回复 11·02；全国暂缓继续。",
        "before": "下一步没有日期，在等法院处理双方方案。",
        "after": "详情、当前程序、里程碑、下一步和 30 天简报列出法院确定的三个书面期限。",
        "sources": [
          {
            "label": "地区法院 10·16 命令 · 第 61 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.61.0.pdf"
          }
        ]
      },
      {
        "id": "cpt-october19-response-extension",
        "category": "#05 CPT 诉讼",
        "title": "政府答复延至 10·28，11·06 听证安排未变",
        "summary": "10·19 第 22 项命令把政府答复期限延到 10·28；指引继续执行。",
        "before": "仅列 11·06 听证，未列政府答复延长期限。",
        "after": "摘要、当前程序、下一步和简报加入 10·28 政府答复期限。",
        "sources": [
          {
            "label": "法院第 22 项电子命令",
            "href": "https://www.courtlistener.com/docket/74919449/feed/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-october15-20-filings",
        "category": "#02 H-1B 附加费（10 万美元入境费案）",
        "title": "补入另项收费案双方意见及联合案件管理说明",
        "summary": "10·15 原告反对、10·19 政府回复、10·20 联合说明；9·30 命令继续有效。",
        "before": "只列了政府暂停地区诉讼的请求和第九巡回法院的排期通知。",
        "after": "加入第 140、141、142 项及来源，把已提交的 10·20 联合说明从下一步移入历史；10·27 会议照 9·30 命令列示。",
        "sources": [
          {
            "label": "原告 10·15 反对意见 · 第 140 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.140.0.pdf"
          },
          {
            "label": "政府 10·19 回复 · 第 141 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.141.0.pdf"
          },
          {
            "label": "双方 10·20 联合说明 · 第 142 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.142.0.pdf"
          }
        ]
      },
      {
        "id": "cpt-adelphi-ncstate-wmu-public-records",
        "category": "#05 CPT 学校记录",
        "title": "补入 Adelphi、NC State 与 Western Michigan 官方政策",
        "summary": "学校列表由 61 条增至 64 条记录：60 条校方网页、4 条社区截图；63 所不同学校。",
        "before": "61 条记录：57 条校方网页、4 条社区截图；60 所不同学校，还没有这三所。",
        "after": "Adelphi 10·15 修订强调课程必需与合作协议；NC State 限学位必需或严格论文研究；WMU 10·16 通知从 2027 春季起收紧。",
        "sources": [
          {
            "label": "Adelphi · 10·15 CPT 政策",
            "href": "https://www.adelphi.edu/policies/curricular-practical-training-cpt-policy/"
          },
          {
            "label": "NC State · CPT",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          },
          {
            "label": "Western Michigan · 10·16 通知",
            "href": "https://wmich.edu/international/immigration/news"
          }
        ]
      },
      {
        "id": "cpt-uic-october16-hearing-notice",
        "category": "#05 CPT 学校记录",
        "title": "UIC 通知补充 11·06 听证",
        "summary": "10·16 修改的校方通知新增听证日期，CPT 授权资格不变。",
        "before": "UIC 条目只写了诉讼和资格核对，没有听证日期。",
        "after": "条目加入 11·06 听证。",
        "sources": [
          {
            "label": "UIC · 10·16 修改的通知",
            "href": "https://ois.uic.edu/news-stories/sevps-cpt-memos-challenged-in-court/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-14",
    "changes": [
      {
        "id": "h1b-separate-fee-appeal-26-6667-schedule",
        "category": "#02 H-1B 附加费 · 10 万美元入境费案",
        "title": "10 万美元入境费案：上诉案号和书面意见日期确定",
        "summary": "第九巡回法院上诉案号 26-6667：政府上诉书 11·06、原告答辩 12·04。",
        "before": "只记录了政府 10·09 上诉和暂停地区诉讼的请求，没有案号和书面意见日期。",
        "after": "补入法院 10·09 的排期通知（10·14 录入地区案卷）：26-6667 上诉书 11·06、答辩 12·04，政府可在答辩送达后 21 天内回复。上诉期间 9·30 命令继续有效。",
        "sources": [
          {
            "label": "第九巡回上诉案号与书面排期通知 · 地区案卷第 138 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.138.0.pdf"
          }
        ]
      },
      {
        "id": "nonimmigrant-deference-october-14-published",
        "category": "#14 工作身份续期审查",
        "title": "取消“上次批过就参照”原则的提案正式刊登，评论 11·13 截止",
        "summary": "10·14 刊登于 91 FR 65119，评论 11·13 截止。",
        "before": "状态是预览、预定 10·14 刊登，评论期只写了“刊登后 30 天”。",
        "after": "改为正式提案、评论中，原文链接换成联邦公报刊登版，下一步和 30 天简报列出 11·13 评论截止。",
        "sources": [
          {
            "label": "Federal Register · 10·14 NPRM",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility"
          }
        ]
      },
      {
        "id": "ead-auto-extension-october-14-final-rule",
        "category": "#09 EAD 续期自动延期",
        "title": "取消部分 EAD 续期自动延期的最终规则刊登并生效",
        "summary": "10·14 刊登于 91 FR 65306 并当天生效，照原样保留 2025 年的临时规则；分界日仍是 2025·10·30。",
        "before": "状态是最终规则预览、预定 10·14 刊登。",
        "after": "改为最终规则 10·14 生效，原文链接换成刊登版；写明取消自动延期从 2025·10·30 就已开始。",
        "sources": [
          {
            "label": "Federal Register · 10·14 最终规则",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20955/removal-of-automatic-extensions-for-certain-employment-authorization-documents"
          }
        ]
      },
      {
        "id": "cpt-relief-hearing-november-6",
        "category": "#05 CPT 指引",
        "title": "CPT 诉讼定于 11·06 听证",
        "summary": "AAU v. DHS 案（第 19 项，10·13）把是否暂停 CPT 指引的听证定在 11·06 美东下午 3 点。",
        "before": "写的是还没有听证或恢复日期。",
        "after": "状态、时间线、下一步、诉讼标记和 30 天简报加入 11·06 听证；指引照常执行。",
        "sources": [
          {
            "label": "AAU v. DHS 地区法院案卷",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-ninth-circuit-appeal",
        "category": "#02 H-1B 附加费",
        "title": "10 万美元入境费案：政府上诉并申请暂停地区诉讼",
        "summary": "Global Nurse Force 案中，政府 10·09 就 9·30 命令向第九巡回法院上诉，并申请暂停地区诉讼；上诉期间命令继续有效。这和 103,265 美元附加费提案无关。",
        "before": "9·30 之后的进展还没列，10·20、10·27 的排期照常显示。",
        "after": "背景、时间线和简报补入上诉和暂停诉讼请求，并注明 10·20、10·27 排期可能调整。",
        "sources": [
          {
            "label": "Global Nurse Force 案卷公开镜像",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/"
          }
        ]
      },
      {
        "id": "october-14-content-review-corrections",
        "category": "内容核对",
        "title": "逐条核对政策，修正范围说法和放错位置的例子",
        "summary": "对照联邦公报、行政命令原文、OIRA 记录和法院案卷核对 14 条政策；文号、刊登日、评论截止和生效日都对得上，另修正了下面几处。",
        "details": [
          "#13 行政命令：第 3(a) 节要求在 LCA、petition、签证和入境四个环节都考虑裁员，重点提示改为四个环节都写到；命令没有定义“处境相近”的美国员工，删去“其他部门的裁员不算”的说法。",
          "#07 H-1B 分类改革、#11 H-4 EAD、#05 CPT 指引：把放错位置的例子移回对应的影响标题下。",
          "把会过时的“今天／明天”改成具体日期（EAD 自动延期、H-4 和 3 条学校记录）；CPT 详情里的诉讼说明改用指引而不是规则的说法。"
        ],
        "sources": [
          {
            "label": "Federal Register · 行政命令 14431",
            "href": "https://www.federalregister.gov/documents/2026/09/23/2026-19555/enhancing-program-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-13",
    "changes": [
      {
        "id": "nonimmigrant-deference-october-13-preview",
        "category": "#14 工作身份续期审查",
        "title": "新增：取消 I-129“上次批过就参照”原则的提案预览",
        "summary": "10·13 公开 46 页提案预览（RIN 1615-AD26），预定 10·14 刊登。",
        "before": "还没有收录 AD26；H-1B 综合改革（AD00）另外跟踪。",
        "after": "新增独立条目、原文和简报：雇主、员工和基本事实都没变的续期，将不再一般参照上次的批准。",
        "details": [
          "预览里评论期写的是“刊登后 30 天”，具体日期等正式版。"
        ],
        "sources": [
          {
            "label": "官方 NPRM 预览 · FR Doc. 2026-20941",
            "href": "https://public-inspection.federalregister.gov/2026-20941.pdf"
          }
        ]
      },
      {
        "id": "ead-auto-extension-october-13-final-preview",
        "category": "#09 EAD 续期自动延期",
        "title": "补入已执行的取消 EAD 自动延期规则和最终规则预览",
        "summary": "最终规则预览照原样保留 2025·10·30 的临时规则，预定 10·14 刊登；取消从 2025·10·30 就已开始。",
        "before": "没有单独展示 AD05；H-4 条目只跟踪以后可能取消申请资格的议程。",
        "after": "新增独立条目，分清 2025·10·30 分界日、分界日前的合格续期和法律例外，并在 H-4 详情里关联说明。",
        "details": [
          "部分 H-4、c9 等续期不再凭收据自动延期；有效的卡和 H-4 申请资格不受影响。",
          "STEM OPT 的 180 天延期、法律和 TPS 公告的例外、E／L 配偶凭身份工作，都另有规定。"
        ],
        "sources": [
          {
            "label": "2025·10·30 临时最终规则 · 已生效",
            "href": "https://www.govinfo.gov/content/pkg/FR-2025-10-30/pdf/2025-19702.pdf"
          },
          {
            "label": "10·13 最终稿预览 · 照原样定稿",
            "href": "https://public-inspection.federalregister.gov/2026-20955.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-12",
    "changes": [
      {
        "id": "duration-plaintiffs-october-9-plan",
        "category": "#03 D/S 诉讼",
        "title": "D/S 案：原告要求尽快判决撤销新规",
        "summary": "第 60 项：原告反对暂停地区诉讼，要求法院马上作出撤销新规的最终判决。",
        "before": "已收录第 59 项政府请求，还没有原告的立场。",
        "after": "详情、时间线和 30 天简报补入原告立场。",
        "details": [
          "原告提出的备选日程：10·16 交行政记录、10·23 补充意见、10·30 回复。",
          "上诉书的 21 天期限，从上诉法院排期入卷那天开始算。"
        ],
        "sources": [
          {
            "label": "10·09 原告程序方案 · 第 60 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.60.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-11",
    "changes": [
      {
        "id": "opt-fee-october-8-nprm",
        "category": "#01 OPT 收费",
        "title": "OPT 收费正式提案：第一次 7 万、之后 3 万，由学校先交",
        "summary": "10·08 提案公布金额、推荐前交费、学校可把钱转给学生或雇主，以及过渡安排；规则评论 11·09 截止，PRA 评论 12·07 截止。",
        "before": "标题还是媒体报道的“10 万美元一笔”，状态停在 OIRA 审完。",
        "after": "改为正式提案、评论中：第一次 7 万美元，交过之后每次 OPT 3 万美元；学校先交，可以转给学生或雇主。",
        "details": [
          "毕业前、毕业后和 STEM OPT 都收；只换雇主不收。",
          "从最终规则公布后第 60 天开始收；以前用过 OPT 但没交过第一次费的，先交 7 万。已有的 EAD 不受影响。"
        ],
        "sources": [
          {
            "label": "Federal Register · 10·08 NPRM",
            "href": "https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees"
          }
        ]
      },
      {
        "id": "cpt-associations-october-5-lawsuit",
        "category": "#05 CPT 指引",
        "title": "补入：四个高校协会起诉，请法院暂停 CPT 指引",
        "summary": "10·05 起诉（AAU v. DHS，1:26-cv-14520）并请求暂停指引，10·06 提交理由；在法院裁定前指引照常执行。",
        "before": "只跟踪两份 SEVP 广播和学校执行情况，还没有这起诉讼。",
        "after": "详情、流程说明和简报加入这起诉讼，并写明它和 D/S 案分开审理。",
        "sources": [
          {
            "label": "10·05 诉状",
            "href": "https://www.nafsa.org/sites/default/files/media/document/CPT%20Complaint%20AAU%20v.%20DHS%20.pdf"
          },
          {
            "label": "初步禁令及暂缓申请",
            "href": "https://www.aau.edu/uploads/files/general/Motion-for-Preliminary-Injunction-and-Stay-of-Agency-Action-CPT-Case.pdf"
          }
        ]
      },
      {
        "id": "duration-october-conference-and-procedure",
        "category": "#03 D/S 诉讼",
        "title": "D/S 案 10·02 进度会议已开，政府提交下一步请求",
        "summary": "第 56 项记录会议；第 59 项政府请求暂停地区诉讼等上诉，或采用备选日程。",
        "before": "10·02 会议还列为未来事件，案卷只到 9·30 上诉。",
        "after": "会议移入历史，补入 10·09 双方提交；政府称已申请加快上诉。",
        "sources": [
          {
            "label": "10·09 政府意见 · 第 59 项",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.59.0.pdf"
          },
          {
            "label": "法院案卷公开镜像 · 第 56、59—60 项",
            "href": "https://clearinghouse.net/case/48393/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-september-30-order",
        "category": "#02 H-1B 收费",
        "title": "补入：法院 9·30 禁止征收另一笔 10 万美元入境费",
        "summary": "Global Nurse Force 案第 130 号命令撤销收费政策，并禁止按原公告和延长公告收费，除非先走完公开征求意见的程序。",
        "before": "10 万美元入境费的背景只到 6·08 撤销、7·24 拒绝暂缓和 9·18 延长。",
        "after": "补入 9·30 命令，以及 10·20 联合说明和 10·27 会议日期；这些和 103,265 美元附加费提案无关。",
        "details": [
          "会议和后续日期按 9·30 命令列出。"
        ],
        "sources": [
          {
            "label": "GovInfo · Global Nurse Force 第 130 号命令",
            "href": "https://www.govinfo.gov/content/pkg/USCOURTS-cand-4_25-cv-08454/pdf/USCOURTS-cand-4_25-cv-08454-17.pdf"
          }
        ]
      },
      {
        "id": "cpt-four-public-school-additions-october-11",
        "category": "CPT 学校清单",
        "title": "新增 Yale、Oklahoma、UVA、UIC 的校方网页记录",
        "summary": "新增四条校方网页记录。",
        "before": "57 条记录：53 条校方网页、4 条社区截图；56 所不同学校。",
        "after": "61 条记录：57 条校方网页、4 条社区截图；60 所不同学校。",
        "details": [
          "Yale 10·07：只批专业所有学生毕业必须做的实习；Oklahoma 10·08：8·24 起的新申请仍然暂停。",
          "UVA：学位必修的照常办，选修学分型 CPT 暂停；UIC 10·07：逐个核对资格、关注诉讼。"
        ],
        "sources": [
          {
            "label": "Yale OISS · 10·07",
            "href": "https://oiss.yale.edu/news/cpt-update-sevp-broadcast-messages-and-pending-litigation"
          },
          {
            "label": "Oklahoma ISS · 10·08 页面",
            "href": "https://www.ou.edu/globalengagement/iss/curricular-practical-training"
          },
          {
            "label": "UVA ISSP · CPT Update",
            "href": "https://issp.virginia.edu/cpt-update"
          },
          {
            "label": "UIC OIS · 10·07",
            "href": "https://ois.uic.edu/news-stories/sevps-cpt-memos-challenged-in-court/"
          }
        ]
      },
      {
        "id": "kansas-degree-required-cpt-page",
        "category": "CPT 学校",
        "title": "Kansas：现在可以批学位必修的 CPT",
        "summary": "ISS 页首撤下了全部暂停的通知，现在写的是可以为学位必修的实习／实践授权 CPT。",
        "before": "条目称暂停全部 CPT 请求。",
        "after": "改为记录现在的学位必修 CPT 和申请流程。",
        "sources": [
          {
            "label": "Kansas ISS · F-1 CPT",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          }
        ]
      },
      {
        "id": "nyu-tandon-pause-notice-absent",
        "category": "CPT 学校",
        "title": "NYU Tandon 数学系撤下旧的暂停通知",
        "summary": "现在的页面列出一般的 CPT 申请步骤；院系没有公布恢复日期，申请前请先问院系。",
        "before": "条目称校方页面明确自 9·01 暂停 CPT 审批。",
        "after": "改为记录旧通知已撤下、现在的申请步骤；本条仅限 Tandon 数学系。",
        "sources": [
          {
            "label": "NYU Tandon Mathematics · Internships",
            "href": "https://math.nyu.edu/dynamic/sites/tandon/internships/"
          }
        ]
      }
    ]
  },
  {
    date: '2026-10-01',
    changes: [
      {
        id: 'cmu-cpt-official-notice-added',
        category: 'CPT 学校清单',
        title: '补入 CMU 的 CPT 收紧通知和现行申请要求',
        summary: '补入 CMU OIE 8·27 公告和现行 CPT 页面：只批所有学生毕业必修的实习，选修实习改申请毕业前 OPT；论文相关的校外工作还在审。',
        before: '56 条记录：52 条校方网页、4 条社区截图；55 所不同学校。未收录 CMU。',
        after: '57 条记录：53 条校方网页、4 条社区截图；56 所不同学校。新增 CMU 校方网页记录。',
        details: ['CMU 的 CPT 页面还在修订；计算机系（CSD）博士页和 OIE 说法不一致，以 OIE 为准。'],
        sources: [
          { label: 'CMU OIE · 8·27 CPT 公告', href: 'https://www.cmu.edu/oie/news-and-events/2025-2026/august/cpt-broadcast-message.html' },
          { label: 'CMU OIE · 现行 CPT 页面', href: 'https://www.cmu.edu/oie/employment/f1-students/curricular-practical-training.html' },
          { label: 'CMU CSD · 博士 CPT 资源页', href: 'https://www.csd.cs.cmu.edu/academics/doctoral-resources/applying-for-cpt-or-opt' },
        ],
      },
      {
        id: 'duration-government-appeal-september-30',
        category: 'D/S 诉讼',
        title: 'D/S 案政府上诉，全国暂缓继续有效',
        summary: '9·30 地区案卷第 53—55 项：政府上诉，第一巡回法院案号 26-2112。上诉期间 9·14 的全国暂缓继续有效。',
        before: '诉讼进展止于 9·14 全国暂缓及 10·02 状态会议排期。',
        after: '加入 9·30 上诉和案号，全国暂缓状态不变。',
        sources: [{ label: '法院案卷公开镜像 · 第 53—55 项', href: 'https://www.courtlistener.com/docket/74661796/feed/' }],
      },
      {
        id: 'ucsd-cpt-current-application-process',
        category: 'CPT 学校',
        title: 'UC San Diego 官网列出合格专业的申请流程',
        summary: 'ISEO 撤下了“全部 CPT 请求暂停”的通知，列出审核通过的专业和 iServices、院系、ISEO 的审批流程。',
        before: '学校条目仍标为暂停全部 F-1 CPT 请求。',
        after: '改为记录合格专业的申请方式；没列出的专业可以请院系申请审核。',
        sources: [{ label: 'UC San Diego ISEO · F-1 CPT', href: 'https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html' }],
      },
      {
        id: 'northwestern-cpt-september-29-cleanup',
        category: 'CPT 学校',
        title: 'Northwestern 9·29 页面删掉了冲突的旧说法',
        summary: 'OISS 页面仍要求实习是所有学生毕业必修的，并删掉了 9·25 页面下方“integral to or required”的旧说法。',
        before: '条目提醒同页下方仍有旧版措辞。',
        after: '更新为 9·29 页面统一使用“所有学生必修”的标准，旧通知截图保留作对照。',
        sources: [{ label: 'Northwestern OISS · Curricular Practical Training', href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/' }],
      },
    ],
  },
  {
    date: '2026-09-28',
    changes: [
      {
        id: 'northwestern-cpt-september-25-page',
        category: 'CPT 学校',
        title: 'Northwestern 公布“所有学生必修”的条件和 CPT 申请步骤',
        summary: 'OISS 9·25 更新的页面：实习必须是项目所有学生毕业都要做的；做完必修实习后不能再申请额外 CPT；申请需要合作协议、学业负责人确认和 CPT I-20。',
        before: '条目只依据 9·03 通知写了非必修 CPT 停批，没有现在的申请流程。',
        after: '改为 9·25 页面的资格和办理条件，旧通知截图保留作对照。',
        sources: [{ label: 'Northwestern OISS · Curricular Practical Training', href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/' }],
      },
      {
        id: 'oregon-cpt-current-page-clarification',
        category: 'CPT 学校',
        title: 'Oregon CPT 页面加入 DMA 项目和新的学分说明',
        summary: 'ISSS 页面把 DMA 结业项目列为可能符合的必修实践，并说学分数按项目和导师商定；原来统一一学分的最低要求已撤下。',
        before: '条目列了所有学生必修、硕士论文／毕业项目和博士论文，没有 DMA 和现在的学分说明。',
        after: '补齐现在的范围和学分说明；只为拿选修实习学分仍然不能申请 CPT。',
        sources: [{ label: 'University of Oregon ISSS · Curricular Practical Training', href: 'https://isss.uoregon.edu/curricular-practical-training-cpt' }],
      },
    ],
  },
  {
    date: '2026-09-27',
    changes: [
      {
        id: 'ucsb-cpt-current-page',
        category: 'CPT 学校',
        title: 'UCSB 官网重新列出 CPT 申请流程',
        summary: '校方页面说明怎么申请、获批后怎么领 CPT I-20；之前的暂停通知已撤下。',
        before: '条目依据 8 月截图和旧公告，写的是 UCSB 自 8·17 暂停签发 CPT。',
        after: '改为描述现在官网上的流程，旧截图保留作对照。',
        sources: [{ label: 'UCSB OISS · Curricular Practical Training', href: 'https://oiss.ucsb.edu/curricular-practical-training' }],
      },
      {
        id: 'h1b-separate-100k-proclamation-context',
        category: 'H-1B 收费',
        title: '分清另一笔 10 万美元入境费和 103,265 美元附加费提案',
        summary: '白宫 9·18 把针对部分境外 H-1B 的 10 万美元入境费延长到 2027·09·21；但收这笔钱的政策已被地区法院撤销，第一巡回法院也拒绝暂缓，所以目前收不了。103,265 美元附加费是 DHS 另外的提案。',
        before: '#02 只讲了 103,265 美元提案，没有交代另一笔 10 万美元入境费的延期和诉讼。',
        after: '详情和 30 天简报把两件事分开写，附上白宫公告和两级法院的命令。',
        sources: [
          { label: 'White House · September 18 proclamation', href: 'https://www.whitehouse.gov/presidential-actions/2026/09/restriction-on-entry-of-certain-nonimmigrant-workers-faad/' },
          { label: 'District of Massachusetts · June 8 order', href: 'https://oag.ca.gov/system/files/attachments/press-docs/H1B%20Order.pdf' },
          { label: 'First Circuit · July 24 order', href: 'https://www.ca1.uscourts.gov/sites/ca1/files/opnfiles/26-1699O-01A.pdf' },
        ],
      },
    ],
  },
  {
    date: '2026-09-26',
    changes: [
      {
        id: 'h1b-fee-comments-closed',
        category: 'H-1B 拟议收费',
        title: '#02 103,265 美元附加费提案评论期结束',
        summary: '评论 9·24 截止；DHS 还没发最终规则。',
        before: '状态是“正式提案 · 评论截至 9 月 24 日”，9·24 列在下一步，首页还有提交评论的入口。',
        after: '状态改为“正式提案 · 评论期已结束”；9·24 移入时间线，下一步是 DHS 审评论，去掉提交评论入口。',
        sources: [{ label: 'Federal Register · 2026-17324', href: 'https://www.federalregister.gov/documents/2026/08/25/2026-17324/fee-for-certain-h-1b-petitions' }],
      },
      {
        id: 'cpt-four-public-notices-added',
        category: 'CPT 学校',
        title: '新增 PLU、IU Global、Rutgers 与 UCF 的公开 CPT 通知',
        summary: 'PLU 9·25 公告：只批毕业必修的实习。另外三校较早的通知分别是：暂停大部分申请、明确合格的照常办、只批所有学生必修的。',
        before: '52 条记录：48 条校方网页、4 条社区截图；51 所不同学校。',
        after: '56 条记录：52 条校方网页、4 条社区截图；55 所不同学校。新增四条校方网页记录。',
        sources: [
          { label: 'Pacific Lutheran University ISS', href: 'https://www.plu.edu/iss/announcements/' },
          { label: 'Indiana University · IU Global', href: 'https://www.oid.iu.edu/resources/visa-immigration-updates.html' },
          { label: 'Rutgers Global Alerts', href: 'https://global.rutgers.edu/all-alerts' },
          { label: 'UCF Global', href: 'https://global.ucf.edu/immigrationupdates/' },
        ],
      },
    ],
  },
  {
    date: '2026-09-24',
    changes: [
      {
        id: 'cpt-texas-state-added',
        category: 'CPT 学校',
        title: '补入 Texas State 的 CPT 条件',
        summary: '校方说明：只选实习课或拿学分不够，实习必须是课程必修；申请流程照常，没有全面暂停。',
        before: '51 条记录：47 条校方网页、4 条社区截图；50 所不同学校。',
        after: '52 条记录：48 条校方网页、4 条社区截图；51 所不同学校。',
        sources: [{ label: 'Texas State University ISSS', href: 'https://www.international.txst.edu/current-f1-students/work-authorization/cpt.html' }],
      },
      {
        id: 'cpt-columbia-hardship-fund',
        category: 'CPT 学校',
        title: 'Columbia 更新 CPT 应对时间线及困难基金信息',
        summary: '校方 9·24 页面列出对受影响学生的安排，2026 秋季困难补助 9·23 开放申请；CPT 审批标准没变。',
        before: 'CPT 条目写了 Columbia 的必修要求、暂停范围和已有授权的处理，没有困难补助。',
        after: '补入 9·24 的时间表和 9·23 开放困难补助；审批标准不变。',
        sources: [{ label: 'Columbia ISSO · F-1 CPT', href: 'https://isso.columbia.edu/content/f-1-cpt-curricular-practical-training' }],
      },
    ],
  },
{
  "date": "2026-09-23",
  "changes": [
    {
      "id": "duration-cra-senate-calendar",
      "category": "国会动向",
      "title": "推翻 D/S 新规的决议进入参议院待议清单",
      "summary": "S.J.Res.213 9·17 经请愿进入参议院待议清单（第 668 号）；众议院版本是 H.J.Res.215。",
      "before": "D/S 条目只记录了 9·14 提出决议，没有编号。",
      "after": "补入两院决议编号、9·17 进入待议清单的时间点和 GovInfo 来源，并加入 30 天简报。还没有表决；法院暂缓另外跟踪。",
      "sources": [
        {
          "label": "GovInfo · S.J.Res.213 列入议程文本",
          "href": "https://www.govinfo.gov/app/details/BILLS-119sjres213pcs"
        },
        {
          "label": "GovInfo · H.J.Res.215",
          "href": "https://www.govinfo.gov/app/details/BILLS-119hjres215ih"
        }
      ]
    },
    {
      "id": "h1b-program-integrity-fr-text-verified",
      "category": "行政命令",
      "title": "#12 联邦公报刊登版和白宫原文一致",
      "summary": "联邦公报刊登版（91 FR 60501—60503）和白宫原文内容一致，只有排版、页码和签名行不同。",
      "before": "编号和刊登信息来自联邦公报的检索结果。",
      "after": "来源和时间线补上 91 FR 页码；命令内容、状态和 10·18 期限不变。",
      "sources": [
        {
          "label": "GovInfo · 2026-19555",
          "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-23/pdf/2026-19555.pdf"
        }
      ]
    },
    {
      "id": "cpt-vanderbilt-stony-brook-uci",
      "category": "CPT 学校",
      "title": "补录 Vanderbilt 与 Stony Brook，更新 UC Irvine",
      "summary": "新增两校的公开通知；UC Irvine 页面改为常设政策说明，并新增论文必需 CPT。",
      "before": "49 条记录：45 条校方网页、4 条社区截图；48 所不同学校。",
      "after": "51 条记录：47 条校方网页、4 条社区截图；50 所不同学校。UT Dallas、UC Irvine、Washington State 更新了核对日期。",
      "sources": [
        {
          "label": "Vanderbilt University",
          "href": "https://www.vanderbilt.edu/isss/2026/09/15/updates-to-curricular-practical-training-eligibility/"
        },
        {
          "label": "Stony Brook University",
          "href": "https://www.stonybrook.edu/visa/resources/news-and-events/immigration-policy-updates/cpt-new-guidance.html"
        },
        {
          "label": "UC Irvine",
          "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
        }
      ]
    },
    {
      "id": "h1b-program-integrity-eo-14431",
      "category": "行政命令",
      "title": "#12 补上编号：第 14431 号行政命令",
      "summary": "联邦公报 9·23 刊登了 9·18 签署的 H-1B 裁员审查行政命令，编号 EO 14431（FR Doc. 2026-19555）。",
      "before": "文件编号显示为“2026-09-18 行政命令”，还没有编号；来源是白宫原文和论坛讨论。",
      "after": "文件编号改为“行政命令 14431”，新增 9·23 联邦公报刊登的时间点和来源。命令内容、状态和 10·18 开始复查 LCA 的期限不变。",
      "details": [
        "编号和刊登信息来自联邦公报官网的检索结果。"
      ],
      "sources": [
        {
          "label": "联邦公报 · EO 14431",
          "href": "https://www.federalregister.gov/documents/2026/09/23/2026-19555/enhancing-program-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-22",
  "changes": [
    {
      "id": "cpt-kennesaw-toledo",
      "category": "CPT 学校",
      "title": "补录 Kennesaw State 与 Toledo 的 CPT 限制",
      "summary": "两校公开页面收紧了非必修实习的 CPT 资格。",
      "before": "47 条记录：43 条校方网页、4 条社区截图；46 所不同学校。",
      "after": "49 条记录：45 条校方网页、4 条社区截图；48 所不同学校。Kennesaw State 只开放三个专业；Toledo 没有全面暂停。",
      "sources": [
        {
          "label": "Kennesaw State University",
          "href": "https://campus.kennesaw.edu/current-students/academics/global-education/international-student-scholar-services/f-1/curricular-practical-training.php"
        },
        {
          "label": "University of Toledo",
          "href": "https://www.utoledo.edu/cisp/international/CPT.html"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-20",
  "changes": [
    {
      "id": "duration-cra-introduced",
      "category": "国会动向",
      "title": "D/S：补入推翻新规的国会决议",
      "summary": "补入参议员官网 9·14 的公告和决议文本：要用《国会审查法》（CRA）推翻 D/S 新规。",
      "before": "D/S 条目记录了法院全国暂缓和 10·02 进度会议，没有国会决议。",
      "after": "新增决议提出的时间点、原文来源和简报；决议还要两院通过、总统签署才生效，和法院暂缓分开跟踪。",
      "sources": [
        {
          "label": "Durbin 官网公告",
          "href": "https://www.durbin.senate.gov/newsroom/press-releases/durbin-blumenthal-padilla-whitehouse-jayapal-raskin-introduce-cra-resolution-of-disapproval-regarding-regulation-that-changes-how-international-students-and-journalists-maintain-immigration-status"
        },
        {
          "label": "联合否决决议文本",
          "href": "https://www.durbin.senate.gov/download/cra-on-student-visa-rule&download=1"
        }
      ]
    },
    {
      "id": "cpt-wm-rochester-purdue-evidence",
      "category": "CPT 学校",
      "title": "新增两校通知，Purdue ISS 用公开网页确认",
      "summary": "补入 William & Mary 9·16 和 Rochester 8·28 的公告，并用 Purdue ISS 的公开网页确认了原来邮件里的说法。",
      "before": "45 条证据记录：40 条校方网页、5 条社区截图；44 所不同学校。",
      "after": "47 条记录：43 条校方网页、4 条社区截图；46 所不同学校。Purdue ECE 和 ISS 仍是同一所学校的两条记录。",
      "sources": [
        {
          "label": "William & Mary",
          "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
        },
        {
          "label": "University of Rochester",
          "href": "https://www.rochester.edu/provost/important-update-for-international-students-on-cpt/"
        },
        {
          "label": "Purdue ISS · CPT",
          "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-19",
  "changes": [
    {
      "id": "h1b-program-integrity-added",
      "category": "行政命令",
      "title": "新增 #12 H-1B 裁员审查行政命令",
      "summary": "总统 9·18 签署行政命令：各部门审 H-1B 时要考虑雇主的相关裁员，劳工部 30 天内开始复查以前的 LCA。",
      "before": "网站收录 11 项政策，还没有这份行政命令。",
      "after": "新增 #12，共 12 项政策。状态：已签署，各部门落实中；行政命令不经过提案和公众评论。",
      "details": [
        "命令要求考虑的裁员要同时满足三条：递交申请的雇主、同类岗位、过去一年内或已计划。裁员是审查时要考虑的一项因素。",
        "10·18（签署后 30 天）是劳工部开始复查以前 LCA 的最晚日期。",
        "#02 的 103,265 美元附加费是 DHS 的另一份提案，分开跟踪。"
      ],
      "sources": [
        {
          "label": "白宫 · 9·18 行政命令全文",
          "href": "https://www.whitehouse.gov/presidential-actions/2026/09/enhancing-program-integrity-and-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b-nonimmigrant-visa-program/"
        }
      ]
    }
  ]
},
  {
    date: '2026-09-17',
    changes: [{
      id: 'perm-modernization-added',
      category: '规则制定',
      title: 'H-1B 路径新增 #11 PERM 改革',
      summary: 'DOL 的 PERM 改革提案（RIN 1205-AC29）9·14 送交 OIRA 审查，涉及招聘方式、裁员保护和雇主合规。',
      before: 'H-1B 路径此前没有单列 RIN 1205-AC29，网站共收录 10 项政策。',
      after: '新增 #11，共 11 项政策。状态：OIRA 审查中；具体条款、评论期和生效日期等提案公布。',
      details: ['计划表里的 2026 年 7 月是原定公布提案的月份。本项和 #06 工资提案（RIN 1205-AC30）分开跟踪。'],
      sources: [
        { label: 'OIRA · RIN 1205-AC29 · September 14', href: 'https://www.reginfo.gov/public/do/eoDetails?rrid=1532863' },
        { label: '统一议程 · PERM 改革', href: 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1205-AC29' },
      ],
    }, {
      id: 'perm-modernization-directions',
      category: '内容补充',
      title: 'PERM 条目改写，补上五种业内推测',
      summary: '#11 的中文说明改写得更直白，新增业内预测的五项招聘变化，并补上 8·04 司法部和 OpenAI 的和解。',
      before: '原来只笼统写了“招聘和留档要求可能提高”，没有列出可能的渠道变化，也没有提到司法部和解。',
      after: '新增“业内预测的五项变化”：取消强制报纸广告；改用社交媒体等现代渠道、去掉电台电视；不再要求邮寄简历；在公司招聘页面发布职位；通过 ATS 接收申请。页面写明这些是预测，不是已公布的条款。',
      details: [
        '2026-08-04 司法部与 OpenAI 就 PERM 招聘歧视达成 320 万美元和解，要求它公开发布职位、接受网上申请；司法部认定“只收邮寄纸质申请”和“深夜投放电台广告”会劝退美国求职者。这和上面几项预测方向一致。',
        '规则还在 OIRA 审查，五项预测都还没生效，具体以提案为准。',
      ],
      sources: [
        { label: '司法部 · OpenAI PERM 和解（2026-08-04）', href: 'https://www.justice.gov/opa/pr/civil-rights-division-secures-settlement-openai-discriminating-against-us-workers' },
        { label: 'OIRA · RIN 1205-AC29 · September 14', href: 'https://www.reginfo.gov/public/do/eoDetails?rrid=1532863' },
        { label: '统一议程 · PERM 改革', href: 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1205-AC29' },
      ],
    }, {
      id: 'ut-dallas-cpt-catalog-requirement',
      category: 'CPT 学校',
      title: 'UT Dallas 改为只批学位目录要求的实习课',
      summary: 'ISSO 9·17 新通知取代了 8·25 的“流程不变”：按 SEVP 的澄清，只有学位目录写明要修实习课的学生才能批 CPT，没有个案例外。',
      before: '条目原来写的是“截至 8·25 流程不变”。',
      after: '改为“9·17 起只批学位目录要求的实习课”。目录没有这项要求的学生不能批；需要在校外做论文研究的研究生可以申请 Academic CPT。',
      details: ['同时把 UC Irvine 的条目从“8·17 起暂停 Course Credit CPT”更新为页首 9·14 的三项条件：学位要求、所有学生必修、学校和雇主有合作协议。'],
      sources: [
        { label: 'UT Dallas ISSO · 9·17 CPT 政策通知', href: 'https://isso.utdallas.edu/2026/09/17/update-on-cpt-policy-sevp-broadcast/' },
        { label: 'UC Irvine International Center · CPT 页面', href: 'https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/' },
      ],
    }],
  },
{
  "date": "2026-09-16",
  "changes": [
    {
      "id": "cpt-bryn-mawr-buffalo-dearborn",
      "category": "CPT 学校",
      "title": "新增 Bryn Mawr、Buffalo、Michigan–Dearborn 的 CPT 通知",
      "summary": "Bryn Mawr 9·15 宣布暂停新的选修型 CPT；补入 Buffalo 的学位必修例外，以及 Dearborn 只开放两个硕士项目。",
      "before": "37 条公开校方证据、5 条社区证据，共 42 条，覆盖 41 所不同学校／校区。",
      "after": "40 条公开校方证据、5 条社区证据，共 45 条，覆盖 44 所不同学校／校区。Purdue 两条院系／校级证据仍只计一所学校。",
      "details": [
        "Buffalo 和 Dearborn 已批的 2026 秋季 CPT 可以继续。Dearborn 只开放应用行为分析和临床健康心理学两个硕士项目，本条只适用于 Dearborn 校区。",
        "Berkeley 明确说 CPT 指引和 D/S 新规分开执行：D/S 被暂缓，选修型 CPT 仍然暂停。"
      ],
      "sources": [
        {
          "label": "Bryn Mawr · 9/15",
          "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
        },
        {
          "label": "University at Buffalo · CPT FAQ",
          "href": "https://www.buffalo.edu/international-student-services/immigration-visa/f-1-student/curricular-practical-training--cpt-/cpt-policy-change---faqs.html"
        },
        {
          "label": "Michigan–Dearborn · OIA",
          "href": "https://umdearborn.edu/office-international-affairs/important-updates"
        },
        {
          "label": "UC Berkeley · CPT",
          "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-14",
  "changes": [
    {
      "id": "duration-nationwide-stay",
      "category": "03 · D/S",
      "title": "法院全国暂缓 D/S 新规，原定 9·15 生效日作废",
      "summary": "法院美东下午 4:55 发出初步禁令，在全国范围推迟整项新规生效，并禁止 DHS/ICE 执行。",
      "before": "9·03 听证后等裁定；如果法院不暂缓，新规 9·15 生效。",
      "after": "全国暂缓持续到法院另有命令或作出最终判决；新规还没被永久撤销，也没有新的生效日。10·02 中午 12 点在波士顿第 1 法庭开进度会议。",
      "details": [
        "法院意见（第 50 项）第 46—48 页写明暂缓适用于全国，不只是起诉学校；第 51 项命令第 2—5 段写明范围和期限。",
        "原告要求直接撤销新规的请求被驳回，但可以再提。8 月的 CPT 指引是另一份文件，不受这个命令影响。"
      ],
      "sources": [
        {
          "label": "9·14 初步禁令 · 第 51 项",
          "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.51.0.pdf"
        },
        {
          "label": "9·14 法院意见 · 第 50 项",
          "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.50.0.pdf"
        },
        {
          "label": "案卷第 52 项 · 状态会议",
          "href": "https://www.courtlistener.com/docket/74661796/feed/"
        }
      ]
    },
    {
      "id": "cpt-uw-followup-wsu",
      "category": "CPT 学校",
      "title": "补入 UW 的后续处理和 WSU 2027 春季的全职 CPT 限制",
      "summary": "UW 9·08 通知：秋季待审的非必修 CPT 一律驳回。新增 WSU 8·07 公告，这是学校自己的计划，早于 8 月 SEVP 指引。",
      "before": "UW 原来只记录了新申请暂停。当时共 41 条记录（36 条校方网页、5 条社区截图），覆盖 40 所学校。",
      "after": "UW 写明待审申请怎么处理、需要顾问证明。加上 WSU 后共 42 条记录（37 条校方网页、5 条社区截图），覆盖 41 所学校。",
      "details": [
        "WSU 从 2027 春季起限制学期内的全职 CPT，课程必修的实习除外；暑期和兼职不受影响。",
        "这是 WSU 学校自己的规定，不是联邦政策。"
      ],
      "sources": [
        {
          "label": "UW · 9·08 后续通知",
          "href": "https://iss.washington.edu/follow-up-on-cpt-policy/"
        },
        {
          "label": "WSU · 8·07 公告",
          "href": "https://ip.wsu.edu/august-7th-2026-special-immigration-advisory/"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-13",
  "changes": [
    {
      "id": "cpt-bc-jhu",
      "category": "CPT 学校",
      "title": "新增 Boston College 和 Johns Hopkins 的 CPT 通知",
      "summary": "BC 暂停不是所有学生必修的校外 CPT。JHU 新申请和待审申请只批毕业必修、符合 SEVP 备忘录的实践。",
      "before": "共 39 条记录（34 条校方网页、5 条社区截图），覆盖 38 所学校。",
      "after": "共 41 条记录（36 条校方网页、5 条社区截图），覆盖 40 所学校。JHU 页面下方的旧选修说法以页首通知为准。",
      "sources": [
        {
          "label": "Boston College OISS · September 9",
          "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
        },
        {
          "label": "Johns Hopkins OIS · CPT",
          "href": "https://ois.jhu.edu/students/current-f-1-students/f-1-training-and-employment/curricular-practical-training/"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-12",
  "changes": [
{
  "id": "duration-hearing-transcript",
  "category": "诉讼",
  "title": "补入 D/S 庭审记录和 9·14 的裁定目标",
  "summary": "庭审记录第 70 页：法官希望最晚 9·14 作出决定，也提到可能先发短期临时禁令。",
  "before": "原来只写了 9·03 听证后留待裁定，没有庭审原文和时间目标。",
  "after": "新增 NAFSA 托管的官方庭审记录、9·14 的目标日期和可能先发的短期临时禁令，并写清法官提问和政府答辩分别是谁说的。",
  "sources": [
    {
      "label": "Official September 3 hearing transcript · p. 70",
      "href": "https://www.nafsa.org/sites/default/files/media/document/PI%20Hearing%20Court%20Transcript.pdf#page=70"
    }
  ]
},
{
  "id": "opt-oira-completed",
  "category": "规则制定",
  "title": "OPT 收费规则 9·11 审完",
  "summary": "OIRA 的结论是 Consistent with Change（要求修改后同意发布）；提案还没公布。",
  "before": "网站显示 OIRA 审查中，用的是旧的审查记录。",
  "after": "改为 9·11 审完（有修改）。金额、由谁交、适用范围和豁免要等提案公布。",
  "sources": [
    {
      "label": "OIRA · RIN 1653-AB01",
      "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1506461"
    }
  ]
},
{
  "id": "comment-direction-review",
  "category": "公众评论",
  "title": "四项政策的公众评论统计改按“支持还是反对收紧”归类",
  "summary": "重新审了同一批 800 条样本：只要评论表达了支持或反对收紧，就计入相应一方，不再要求评论明确提到提案的具体条款。共 123 条改了归类。",
  "before": "按具体提案立场统计（反对／支持／条件或混合／不明确）：H-1B 为 110／49／11／30。宽限期 150／30／12／8。工资门槛 120／35／18／27。I-765 152／1／1／46。",
  "after": "按政策方向统计（反对收紧／支持收紧／条件或混合／不明确）：H-1B 为 110／83／1／6。宽限期 156／32／6／6。工资门槛 119／67／2／12。I-765 195／1／0／4。",
  "details": [
    "要求进一步收紧、甚至取消相关签证的，归为支持收紧；维护合法工作机会的，归为反对收紧。",
    "样本编号、随机种子和采样时间都没变；正文或附件读不到的评论，逐条标注。"
  ],
  "sources": [
    {
      "label": "Regulations.gov · H-1B 用工评论 3552",
      "href": "https://www.regulations.gov/comment/USCIS-2026-0298-3552"
    },
    {
      "label": "Regulations.gov · I-765 工作许可诉求 4483",
      "href": "https://www.regulations.gov/comment/USCIS-2026-0067-4483"
    }
  ]
},
{
  "id": "jmu-cpt-pause",
  "category": "CPT 学校清单",
  "title": "新增 JMU 的 CPT 暂停通知",
  "summary": "JMU 在审查课程和流程期间，新申请和待审申请暂不作决定。",
  "before": "38 条记录：33 条校方网页、5 条社区截图，覆盖 37 所学校／校区。",
  "after": "39 条记录：34 条校方网页、5 条社区截图，覆盖 38 所学校／校区。",
  "details": [
    "页面日期是 9·10，CPT 一栏的标题写的是 2026 年 8 月。",
    "通知没有给出恢复日期。"
  ],
  "sources": [
    {
      "label": "JMU · Immigration Announcements",
      "href": "https://www.jmu.edu/global/isss/announcements.shtml"
    }
  ]
},
    {
      "id": "grace-nprm-published",
      "category": "规则制定",
      "title": "取消 60 天宽限期的提案正式刊登",
      "summary": "提案 9·11 正式刊登，评论 11·10 美东午夜前截止。",
      "before": "9·10 预览公开，预定 9·11 刊登，评论截止日等正式版。",
      "after": "9·11 刊登于 91 FR 57807，评论到 2026-11-10。现行宽限期照常。",
      "sources": [
        {
          "label": "Federal Register · 91 FR 57807",
          "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-11/pdf/2026-18631.pdf"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-10",
  "changes": [
{
  "id": "h1b-fee-table13-correction",
  "category": "规则制定",
  "title": "H-1B 附加费提案发布更正",
  "summary": "9·10 更正替换了 Table 13 的历史申请数；103,265 美元、适用范围和 9·24 评论截止都没变。",
  "sources": [
    {
      "label": "Federal Register C1-2026-17324",
      "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-10/pdf/C1-2026-17324.pdf"
    }
  ]
},
{
  "id": "penn-resumption-georgetown-cpt",
  "category": "CPT 学校清单",
  "title": "Penn 有条件恢复办理 CPT；新增 Georgetown",
  "summary": "Penn 9·10 页首通知：符合条件的申请恢复办理。Georgetown 9·09：选修实习不能申请。",
  "before": "Penn 原来记录为新申请和待审申请暂停决定。当时共 37 条记录（32 条校方网页、5 条社区截图），覆盖 36 所学校／校区。",
  "after": "Penn 改为按课程要求有条件恢复办理。加上 Georgetown 共 38 条记录（33 条校方网页、5 条社区截图），覆盖 37 所学校／校区。",
  "details": [
    "Penn 要求院系确认课程要求、雇主签合作协议，并拿到新的 I-20。",
    "Georgetown 已联系待审学生和已获秋季授权的学生，讨论影响和选择。"
  ],
  "sources": [
    {
      "label": "Penn ISSS · September 10",
      "href": "https://global.upenn.edu/isss/cpt/"
    },
    {
      "label": "Georgetown OGS · September 9",
      "href": "https://internationalservices.georgetown.edu/immigration-updates/"
    }
  ]
},
    {
      "id": "grace-period-nprm-preview",
      "category": "规则制定",
      "title": "取消 60 天宽限期的提案预览公开",
      "summary": "#08：提案预览写明涉及八类工作签证及其家属。",
      "before": "OIRA 已审完，等提案公布，日期未定。",
      "after": "9·10 预览公开，预定 9·11 正式刊登。拟取消 E-1、E-2、E-3、H-1B、H-1B1、L-1、O-1、TN 及其家属在工作提前结束后最长 60 天的宽限期。评论期为刊登后 60 天。有其他合法身份的人不受影响。",
      "sources": [
        {
          "label": "Federal Register 2026-18631",
          "href": "https://public-inspection.federalregister.gov/2026-18631.pdf"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-09",
  "changes": [
{
  "id": "penn-neu-cpt-public-sources",
  "category": "CPT 学校清单",
  "title": "新增 Penn 暂停审批和 Northeastern 工程学院硕士实习限制",
  "summary": "根据校方网页新增两条记录。Penn 通知 8·27 发布、页面 8·31 更新；NEU 的规定没有写发布日期。",
  "before": "35 条记录：30 条校方网页、5 条社区截图，覆盖 34 所学校／校区；还没有 Penn 和 Northeastern。",
  "after": "37 条记录：32 条校方网页、5 条社区截图，覆盖 36 所学校／校区。Penn 暂停对新申请和待审申请作决定；Northeastern 工程学院硕士只能做一次 co-op／实习，最长 8 个月。",
  "details": [
    "Penn 已批的 CPT 不受这次暂停影响。",
    "NEU 这条只适用于工程学院硕士。"
  ],
  "sources": [
    {
      "label": "Penn ISSS CPT",
      "href": "https://global.upenn.edu/isss/cpt/"
    },
    {
      "label": "Northeastern COE graduate co-op FAQ",
      "href": "https://coe.northeastern.edu/academics-experiential-learning/co-op-experiential-learning/co-op/graduate-co-op/co-op-faqs/"
    }
  ]
},
    {
      "id": "ucla-cpt-public-source",
      "category": "CPT 学校清单",
      "title": "UCLA 改用校方公开通知作依据",
      "summary": "Dashew Center 公开了 9·08 通知，补充了论文研究、已有授权和合作协议的要求。学校数不变。",
      "before": "UCLA 原来只有邮件截图：暂停不是学位必修的课程学分／推荐信 CPT。当时 35 条记录中 29 条校方网页、6 条社区截图。",
      "after": "UCLA 改为校方公开通知：不是所有学生毕业必修的课程学分／推荐信 CPT 暂停，学位必修的照常。35 条记录变为 30 条校方网页、5 条社区截图，仍覆盖 34 所学校／校区。",
      "details": [
        "论文、研究或 capstone 需要的实践，必须是 UCLA General Catalog 里所有学生的项目要求。",
        "8·12 前已批并签发 CPT I-20 的不受影响；所有 CPT 申请都要附院系和雇主的合作协议。"
      ],
      "sources": [
        {
          "label": "UCLA Dashew Center · September 8 notice",
          "href": "https://internationalcenter.ucla.edu/September8message"
        },
        {
          "label": "UCLA Dashew Center Messages",
          "href": "https://internationalcenter.ucla.edu/dashew-center-messages"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-08",
  "changes": [
    {
      "id": "northwestern-cpt-september3-policy",
      "category": "CPT 学校清单",
      "title": "Northwestern 明确：不是所有学生必修的 CPT 不批",
      "summary": "校方 CPT 页面链接的 9·03 通知写明：除非 SEVP 改指引，学校不能批准不是项目所有学生必修的实践。",
      "before": "不是所有学生必修的 CPT 申请暂停；学校审核期间只处理所有学生必修的。",
      "after": "不再批不是所有学生必修的 CPT，除非 SEVP 改指引；OISS 正和各项目核对资格。",
      "sources": [
        {
          "label": "Northwestern OISS CPT webpage",
          "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
        },
        {
          "label": "Northwestern OISS September 3 notice",
          "href": "https://mailchi.mp/37923185e320/international-student-newsletter-month-day-5100682"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-07",
  "changes": [
    {
      "id": "gmu-cpt-public-source",
      "category": "CPT 学校清单",
      "title": "新增 George Mason 的 CPT 说明，记录增至 35 条",
      "summary": "OIPS 公开的政策审核说明：2026 秋季的 CPT，证明不了是项目所有学生毕业必修的，暂停审理。",
      "before": "34 条记录：28 条校方网页、6 条社区截图，去重后 33 所学校／校区；还没有 George Mason。",
      "after": "35 条记录：29 条校方网页、6 条社区截图，去重后 34 所学校／校区。新增 George Mason。",
      "details": [
        "选修课，或只是多个可选毕业方式之一的实习，都不符合标准。",
        "Purdue ECE 与校级 ISS 合并计为一所；UMD College Park 与 UMBC 继续按独立校区分别计数。"
      ],
      "sources": [
        {
          "label": "George Mason OIPS：Important CPT Policy Review",
          "href": "https://oips.gmu.edu/current-immigration-information/"
        }
      ]
    },
    {
      "id": "purdue-ece-research-scope-clarification",
      "category": "CPT 证据摘要更正",
      "title": "Purdue ECE 摘要补回“论文研究另问 ISS”",
      "summary": "原邮件最后一段说，论文研究需要的工作要另外问 ISS，之前的摘要漏了这句。",
      "before": "院系邮件截图写的是本学期不签 CPT。",
      "after": "院系邮件截图：本学期不批非必修的实习／co-op CPT；论文研究需要的工作另问 ISS。这是 ECE 院系的说法。",
      "sources": [
        {
          "label": "Purdue ECE 原邮件截图（末段）",
          "href": "/cpt-evidence/cpt_purdue.jpeg"
        }
      ]
    },
    {
      "id": "duration-status-academic-restrictions-clarification",
      "category": "政策说明更正",
      "title": "#03 讲清退博后的 OPT 问题和再读学位的限制",
      "summary": "之前的例子没解释新规怎么影响退博拿硕士后的 OPT，也漏了“同级或更低学位”限制只算生效后的学位。现在按最终规则和 Rice 的说明补上。",
      "before": "退博拿硕士后写的是“确认能否申请 OPT”；拿完美国学位后原则上不能再读同级或更低学位。",
      "after": "新规禁止研究生在读期间换学位层级。Rice 说明学校可以发硕士学位，但不能把博士 SEVIS 记录改成硕士，所以不能凭这个硕士申请 OPT。同级或更低学位的限制，不算新规生效前拿到的学位。",
      "sources": [
        {
          "label": "2026 最终规则",
          "href": "https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant"
        },
        {
          "label": "Rice 博士退出与学位限制说明",
          "href": "https://oiss.rice.edu/dhs-final-rule-elimination-duration-status-new-academic-mobility-restrictions"
        }
      ]
    }
  ]
},
  {
    "date": "2026-09-06",
    "changes": [
      {
        "id": "cpt-broadcast-august12-correction",
        "category": "政策内容更正",
        "title": "#05 更正 CPT 指引的起始日期",
        "summary": "8·12 广播第二页已经提出“所有学生毕业必修”的标准；9·01 日志把它只算在 8·24 名下，现在更正。8·24 的问答是进一步解释选修课、美国学生和合作协议。",
        "before": "8·12 只写成合规提醒；更窄的 integral 标准和学校的反应都从 8·24 算起。",
        "after": "8·12 就已要求 CPT 是学位不可缺少、所有学生必修的环节，8·24 进一步解释；学校反应的时间线改为从 8·12 之后开始。",
        "sources": [
          {
            "label": "SEVP 8·12 Broadcast，第 2 页",
            "href": "https://www.ice.gov/doclib/sevis/pdf/bcm260801.pdf"
          },
          {
            "label": "SEVP 8·24 Broadcast（MIT 保存的原文）",
            "href": "https://iso.mit.edu/wp-content/uploads/2026/08/2026_0824_SEVP_BroadcastMessage2608-02_CPT_Guidance.pdf"
          }
        ]
      },
      {
        "id": "cpt-school-records-2026-09-06",
        "category": "CPT 学校清单",
        "title": "新增 9 所学校的 CPT 记录",
        "summary": "新增 Utah、Delaware、UC San Diego、UMBC、GWU、CU Boulder、UW–Milwaukee、Oregon 和 Kansas。加上 UCI 改用校方网页，记录从 25 条增至 34 条，覆盖 33 所学校。日期写的是各校原通知的发布日期。",
        "before": "25 条记录 · 18 条校方网页 / 7 条邮件截图，24 所不同院校。",
        "after": "34 条记录 · 28 条校方网页 / 6 条邮件截图，33 所不同院校。",
        "details": [
          "University of Utah：9·03 起暂停不是所有学生必修的新 CPT（optional CPT）。UAtlas 仍可提交，但审核结束前不批。已有的 CPT 按当前 I-20 上的雇主、地点和日期继续。",
          "University of Delaware：9·02 公告，CGPS 暂停选修型（optional）CPT。学生仍可提交，但审核结束前不发新授权，处理也可能变慢。",
          "UC San Diego：ISEO 页面暂停 iServices 里的全部 CPT 请求。9·02 说明会第 12 页说计划 9 月中旬重开，并要求院系证明实习是必修的。",
          "University of Maryland, Baltimore County：OISS 9·04 更新，待审和新的申请都只批专业所有学生必修的实践；已签发的 2026 秋季 CPT 不会撤销。本条为 UMBC 校区。",
          "George Washington University：ISO 9·02 公告，不再批准不是学位项目所有学生必修的新 CPT；已有的 CPT 按当前 I-20 的条件继续。",
          "University of Colorado Boulder：8·31 更新，只批校方列出的、学位或主修毕业必修的实践，minor 不算；只为拿选修学分的实习不批。已批的 2026 秋季 CPT 不受影响。",
          "University of Wisconsin-Milwaukee：8·24 起只批学位项目所有学生明确必修的实践；8·24 前已批的 CPT 可以用到当前授权结束。",
          "University of Oregon：只为拿选修实习学分的 CPT 不再批。新政策要求实践是课程和学位的必要部分；页面另列所有学生必修、必修的硕士论文／毕业项目和博士论文这几种情况，研究类要导师详细说明。",
          "University of Kansas：ISS 2026 年 8 月更新，在确定哪些情况还能批之前，暂停所有 CPT 请求。"
        ],
        "sources": [
          {
            "label": "University of Utah CPT",
            "href": "https://www.isss.utah.edu/news/posts/2026/cpt-broadcast-message-update.php"
          },
          {
            "label": "University of Delaware CPT",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          },
          {
            "label": "UC San Diego CPT",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          },
          {
            "label": "UC San Diego 9·02 说明会，第 12 页",
            "href": "https://iseo.ucsd.edu/_files/student-services/working-in-us/Students_Understanding_CPT_9_2_26.pdf"
          },
          {
            "label": "University of Maryland, Baltimore County CPT",
            "href": "https://isss.umbc.edu/updates/"
          },
          {
            "label": "George Washington University CPT",
            "href": "https://internationalservices.gwu.edu/updated-guidance-curricular-practical-training-cpt"
          },
          {
            "label": "University of Colorado Boulder CPT",
            "href": "https://www.colorado.edu/isss/2026/08/20/change-cpt-authorization-policy-faqs"
          },
          {
            "label": "University of Wisconsin-Milwaukee CPT",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          },
          {
            "label": "University of Oregon CPT",
            "href": "https://isss.uoregon.edu/curricular-practical-training-cpt"
          },
          {
            "label": "University of Kansas CPT",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          }
        ]
      },
      {
        "id": "uci-cpt-public-source",
        "category": "CPT 学校清单",
        "title": "UCI 改用校方网页作依据",
        "summary": "国际中心公开的 CPT 页面确认 8·17 起暂停 Course Credit CPT。UCI 移到校方网页组，原邮件截图保留。",
        "before": "只有邮件截图：暂停 Course Credit CPT，毕业必修的照常。",
        "after": "公开网页确认 8·17 起暂停 Course Credit CPT；学位必修 CPT 要有 UCI 课程目录里的毕业要求作依据。",
        "sources": [
          {
            "label": "UCI International Center CPT 页面",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "columbia-cpt-scope",
        "category": "CPT 学校清单",
        "title": "Columbia 写明暂停范围和已批 CPT 的处理",
        "summary": "用 ISSO 的 CPT 专页补上具体暂停范围，以及 8·24 前已批 CPT 怎么处理。",
        "before": "按新标准复核 CPT 申请和已批授权，受影响的学生由 ISSO 单独通知。",
        "after": "只批课程要求里、所有学生必修、并有合作协议的 CPT，其他暂停；8·24 前批下的不撤销。",
        "sources": [
          {
            "label": "Columbia ISSO CPT 页面",
            "href": "https://isso.columbia.edu/content/f-1-cpt-curricular-practical-training"
          }
        ]
      }
    ]
  },
  {
    date: '2026-09-05',
    changes: [
      {
        id: 'cpt-school-records-2026-09-05',
        category: 'CPT 学校清单',
        title: '新增 USC、Alabama，并改正计数方式',
        summary:
          '新增 USC 和 University of Alabama，记录从 23 条增至 25 条；加上 UCSB、NYU 改用校方网页，校方网页组从 14 条增至 18 条，邮件截图组从 9 条减至 7 条。同一所学校不同范围的通知，以前被当成不同学校计数，现在改为按“学校／院系记录”计数。',
        before: '23 所学校 · 14 所校方网页 / 9 所截图、邮件或论坛材料',
        after: '25 条学校／院系记录 · 18 条校方网页 / 7 条邮件截图，对应 24 所不同院校',
        details: [
          'USC：8·25 公告，8·24 起只批毕业必修的 CPT；8·24 前签发的 2026 秋季 CPT 不会撤销。',
          'University of Alabama：8·31 公告，院系要证明实践是项目或方向所有学生必修的、或是完成论文必需的，并附课程目录依据。',
          'Purdue ECE 和 Purdue ISS 是同一所学校的两条记录。以前的日志把记录数写成了学校数，这里更正。',
        ],
        sources: [
          { label: 'USC OIS 8·25 CPT 公告', href: 'https://ois.usc.edu/important-update-regarding-curricular-practical-training/' },
          { label: 'University of Alabama 8·31 CPT 公告', href: 'https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/' },
          { label: 'Purdue ECE 邮件截图', href: '/cpt-evidence/cpt_purdue.jpeg' },
          { label: 'Purdue ISS 邮件截图', href: '/cpt-evidence/cpt_purdue_iss.jpeg' },
        ],
      },
      {
        id: 'nyu-tandon-math-cpt-public-source',
        category: 'CPT 学校清单',
        title: 'NYU Tandon 数学系改用院系网页作依据',
        summary:
          'NYU Tandon 数学系的实习页写明 9·01 起暂停国际学生 CPT 审批。原来的论坛报告改为院系网页，范围限于这个数学系的本科生和研究生。',
        before: 'New York University：8·31 论坛报告说暂停 CPT，还没有校方公开页面。',
        after: 'New York University (Tandon Mathematics)：院系网页确认 9·01 起暂停审批，只适用于这个数学系。',
        sources: [
          { label: 'NYU Tandon 数学系实习政策页', href: 'https://math.nyu.edu/dynamic/sites/tandon/internships/' },
        ],
      },
      {
        id: 'ucsb-cpt-public-source',
        category: 'CPT 学校清单',
        title: 'UCSB 改用校方网页作依据',
        summary:
          'UCSB OISS 公开的 CPT 页面写明，8·17 起暂停签发 CPT，正在咨询法律顾问。该条移到校方网页组，两张邮件截图保留。',
        before: '只有邮件截图：暂停不是学位必修的新 CPT，已有的 CPT 不受影响。',
        after: '公开公告确认 8·17 起暂停签发 CPT，没有细分类别。',
        sources: [
          { label: 'UCSB OISS CPT 页面', href: 'https://oiss.ucsb.edu/curricular-practical-training' },
        ],
      },
    ],
  },
  {
    date: '2026-09-04',
    changes: [
      {
        id: 'mit-cpt-public-source',
        category: 'CPT 学校清单',
        title: 'MIT 改用校方网页作依据',
        summary:
          'MIT International Students Office 的公开 CPT 页面写明：8·24 当天已收到或待审、而且不是所有学生必修的新 CPT 申请暂停；学校会联系已获 2026 秋季 CPT 的学生商量后续。MIT 因此从邮件截图组移到校方网页组。',
        before: '23 所 · 13 所校方网页 / 10 所截图、邮件或论坛材料。MIT 原来只有通知截图。',
        after: '23 所 · 14 所校方网页 / 9 所截图、邮件或论坛材料。MIT 现在有校方公开页面支持。',
        sources: [
          {
            label: 'MIT International Students Office CPT 页面',
            href: 'https://iso.mit.edu/employment/f-1-curricular-practical-training/',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-03',
    changes: [
      {
        id: 'duration-hearing-under-advisement',
        category: '诉讼进展',
        title: 'D/S 听证已举行，申请留待裁定',
        summary:
          '法院案卷第 47 项确认 9·03 的禁令听证已经开过。双方陈述完后，法院留待裁定，也就是没有当庭作出裁决，之后会继续审议、另发书面命令。',
        before: '2026-09-03 上午 11:00 的初步禁令听证还没开。',
        after: '听证已开、双方陈述完毕，法院留待裁定。',
        details: [
          '目前新规没有被暂停。',
          '如果法院在 9·15 前不暂缓，新规按计划 9·15 生效。',
        ],
        sources: [
          {
            label: '案卷第 47 项电子书记员笔记（CourtListener/RECAP）',
            href: 'https://www.courtlistener.com/docket/74661796/feed/',
          },
        ],
      },
      {
        id: 'duration-government-opposition',
        category: '诉讼进展',
        title: 'D/S 案：政府提交反对意见',
        summary:
          '政府 9·02 提交超页申请，并附上反对意见（Exhibit A）：请法院驳回 APA § 705 暂缓、初步禁令，以及在行政记录提交前直接判决的请求，并主张就算暂缓，也只应保护原告。9·03 听证和 9·15 生效日照旧。',
        before: '政府答辩期限延至 2026-09-02，禁令申请在等政府答辩。',
        after: '政府 2026-09-02 提交反对意见；法院还没裁定。',
        details: [
          '政府说，四年上限到了还没毕业的学生，可以申请延期。',
          '政府认为原告说的招生减少、合规成本和项目调整只是推测或经济损失，不算无法弥补的损害。',
          '政府反对在全国范围暂停，认为就算给救济，也只应限于本案原告及其成员。',
        ],
        sources: [
          {
            label: '政府 9·02 反对意见（57 页 PDF）',
            href: 'https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.46.1.pdf',
          },
          {
            label: '诉讼 docket 汇总',
            href: 'https://clearinghouse.net/case/48393/',
          },
        ],
      },
      {
        id: 'cpt-school-evidence-2026-09-03',
        category: 'CPT 学校清单',
        title: '学校清单扩至 23 所，校方网页增至 13 所',
        summary:
          '清单从 21 所增至 23 所；有校方网页支持的从 11 所增至 13 所，截图、邮件或论坛材料组仍是 10 所。新增 University of Maryland, College Park 和 Trine University。',
        before: '21 所 · 11 所校方网页 / 10 所截图、邮件或论坛材料',
        after: '23 所 · 13 所校方网页 / 10 所截图、邮件或论坛材料',
        details: [
          'University of Maryland, College Park 9·02 公布：暂停既不是专业必修、也不是必修课程或论文研究要求的未批 CPT；已批的可以继续。',
          'Trine University 研究生 CPT 页面仍列着 2026–27 的申请截止日，说申请一直开放、按收到顺序审理；页面没有单独提到 8·24 指引。',
        ],
        sources: [
          {
            label: 'University of Maryland, College Park CPT 页面',
            href: 'https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt',
          },
          {
            label: 'Trine University CPT 页面',
            href: 'https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-02',
    changes: [
      {
        id: 'uc-berkeley-cpt-criteria',
        category: 'CPT 学校清单',
        title: 'UC Berkeley 明确论文型 CPT 条件',
        summary:
          '校方 CPT 页面写明论文型 CPT 的条件：只限已 Advanced to Candidacy 的论文型硕士或博士；实践必须是完成论文所必需，而且无法由其他研究或数据收集方式合理替代；逐个审批，并需要导师书面证明。Course Credit CPT 仍暂停。',
        before: '已暂停 Course Credit CPT。Degree-required 与 thesis/dissertation-required CPT 继续。',
        after: 'Course Credit CPT 仍暂停。论文型 CPT 只批同时满足四个条件的个案：已进入候选阶段、确有必要、无法替代、有导师证明。',
        sources: [
          {
            label: 'UC Berkeley International Office CPT 页面',
            href: 'https://internationaloffice.berkeley.edu/students/employment/cpt',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-01',
    changes: [
      {
        id: 'duration-hearing',
        category: '日期调整',
        title: '听证日期由 9·09 更正为 9·03',
        summary:
          '之前引用的二手报道把初步禁令听证写成 9·09，现按法院官方日历和案卷改为 2026-09-03 上午 11:00（美东）。',
        before: '2026-09-09 · 初步禁令听证（错误）',
        after: '2026-09-03 · 初步禁令听证',
        sources: [
          {
            label: '法院官方日历',
            href: 'https://forms.mad.uscourts.gov/courtlist.html',
          },
          {
            label: '诉讼 docket 汇总',
            href: 'https://clearinghouse.net/case/48393/',
          },
          {
            label: '原告方案件页面',
            href: 'https://www.presidentsalliance.org/duration-of-status-litigation/',
          },
        ],
      },
      {
        id: 'cpt-guidance-dates',
        category: '政策内容',
        title: '#05 分开说明 8·12 和 8·24 两份 CPT 指引',
        summary:
          'CPT 条目现在分别说明两份 ICE/SEVP 广播：8·12 提醒学校和 DSO 的合规责任，8·24 提出更窄的“integral”标准和合作协议要求。学校调整 CPT 的起点相应改为 8·24。（这一说法 9·06 又做了更正：8·12 已提出该标准。）',
        before: '8·12 起 · 高校按收紧后的资格标准调整 CPT',
        after: '8·12 合规提醒；8·24 收紧资格标准，学校随后调整',
        sources: [
          {
            label: 'SEVP 8·12 Broadcast',
            href: 'https://www.ice.gov/doclib/sevis/pdf/bcm260801.pdf',
          },
          {
            label: 'SEVP 8·24 Broadcast',
            href: 'https://www.ice.gov/doclib/sevis/pdf/bcm_260802.pdf',
          },
        ],
      },
      {
        id: 'cpt-school-evidence',
        category: 'CPT 学校清单',
        title: '学校清单扩至 21 所，证据类别同步更新',
        summary:
          '清单由 13 所扩至 21 所。有校方网页支持当前状态的学校由 6 所增至 11 所，只有截图、邮件或论坛文字材料的学校由 7 所增至 10 所。',
        before: '13 所 · 6 所校方网页 / 7 所论坛材料',
        after: '21 所 · 11 所校方网页 / 10 所截图、邮件或论坛材料',
        details: [
          'University of Michigan 从论坛材料升级为校方网页来源。',
          'Northwestern、Columbia、Harvard 按校方页面加入清单。',
          'New York University 根据 8·31 论坛报告加入，标为等待校方公开页面。',
          'University of Washington 根据校方通知加入：暂停不是所有学生必修的新 CPT，已批的可以继续。',
          'Goldey-Beacom College 和 Purdue University ISS 根据本站保存的校方邮件截图加入；Purdue ISS 和 Purdue ECE 分开记录。',
          'MIT 的公开 CPT 页面还没写最新的暂停范围，所以先移到截图组；条目改为部分不是所有学生必修的新 CPT 暂停。',
        ],
        sources: [
          {
            label: 'University of Washington',
            href: 'https://iss.washington.edu/update-on-cpt-policy/',
          },
          {
            label: 'Michigan',
            href: 'https://internationalcenter.umich.edu/about/news/updated-guidance-curricular-practical-training-cpt',
          },
          {
            label: 'Northwestern',
            href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/',
          },
          {
            label: 'Columbia',
            href: 'https://communications.news.columbia.edu/news/important-updates-regarding-cpt-f-1-students',
          },
          {
            label: 'Harvard',
            href: 'https://www.hio.harvard.edu/employment-training/curricular-practical-training',
          },
          {
            label: 'Goldey-Beacom 邮件截图',
            href: '/cpt-evidence/cpt_goldey_beacom.jpeg',
          },
          {
            label: 'Purdue ISS 邮件截图',
            href: '/cpt-evidence/cpt_purdue_iss.jpeg',
          },
          {
            label: 'MIT 通知截图',
            href: '/cpt-evidence/cpt_mit.jpeg',
          },
        ],
      },
    ],
  },
];

const englishUpdates: ContentUpdate[] = [
  {
    "date": "2026-12-30",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-amicus-dec28",
        "category": "#02 $103,265 H-1B Surcharge",
        "title": "California $100,000 entry-fee appeal: states and AILA filed friend-of-the-court briefs in the Ninth Circuit",
        "summary": "In the separate $100,000 entry-fee appeal (Global Nurse Force v. Trump, No. 26-6667), New Jersey and other states filed a friend-of-the-court brief supporting plaintiffs on December 28, and the American Immigration Lawyers Association (AILA) also filed one the same day. The California order blocking collection stays in force during the appeal.",
        "before": "The Ninth Circuit docket listed friend-of-the-court briefs from the Cato Institute and Professor Ilya Somin (December 21) and the Consumer Technology Association (December 22), plus the December 27 oral-argument notice.",
        "after": "Added two December 28 friend-of-the-court briefs: New Jersey and other states supporting plaintiffs, and the American Immigration Lawyers Association (AILA). Oral argument remains scheduled for March 8, 2027.",
        "sources": [
          {
            "label": "Ninth Circuit 26-6667 public docket (entry 56 · December 28 multistate amicus brief)",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-56"
          },
          {
            "label": "Ninth Circuit 26-6667 public docket (entry 57 · December 28 AILA amicus brief)",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-57"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-28",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-oral-argument-mar8",
        "category": "#02 $103,265 H-1B Surcharge",
        "title": "California $100,000 entry-fee appeal: Ninth Circuit sets oral argument for March 8, 2027",
        "summary": "In the separate $100,000 entry-fee appeal (Global Nurse Force v. Trump, No. 26-6667), the Ninth Circuit issued a notice on December 27 setting oral argument for Monday, March 8, 2027, at 9:30 a.m. Pacific (12:30 p.m. Eastern) in Courtroom 1 in San Francisco. The panel may still decide the appeal on the written briefs.",
        "before": "The Ninth Circuit placed the California entry-fee appeal on its March 2027 calendar without a set argument date.",
        "after": "Ninth Circuit oral argument is scheduled for March 8, 2027, at 9:30 a.m. Pacific (12:30 p.m. Eastern) in Courtroom 1 in San Francisco. The California order blocking collection stays in force.",
        "sources": [
          {
            "label": "Ninth Circuit 26-6667 public docket (entry 55 · December 27 oral-argument notice)",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/?order_by=desc#entry-55"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-23",
    "changes": [
      {
        "id": "h1b-entry-fee-ca9-answering-brief-dec18",
        "category": "#02 $103,265 H-1B Surcharge",
        "title": "California $100,000 entry-fee appeal: plaintiffs filed their answering brief in the Ninth Circuit",
        "summary": "In the separate $100,000 entry-fee appeal (Global Nurse Force v. Trump, No. 26-6667), plaintiffs filed their answering brief and excerpts of record on December 18. Any government reply is due January 8, 2027. Friend-of-the-court briefs from the Cato Institute and Professor Ilya Somin (December 21) and the Consumer Technology Association (December 22) followed.",
        "before": "Plaintiffs’ answering brief was due December 18, 2026, and the government’s reply clock had not started.",
        "after": "Plaintiffs filed their answering brief and excerpts of record on December 18, 2026; any government reply is due January 8, 2027. Two friend-of-the-court briefs were filed December 21 and 22. The California order blocking collection stays in force.",
        "sources": [
          {
            "label": "Ninth Circuit 26-6667 public docket (entries 40–54)",
            "href": "https://www.courtlistener.com/docket/74966923/global-nurse-force-et-al-v-trump-et-al/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-21",
    "changes": [
      {
        "id": "uc-irvine-course-credit-cpt-dec21",
        "category": "#05 CPT School Tracker",
        "title": "UC Irvine restores Course Credit CPT on its standing policy page",
        "summary": "UCI’s International Center now lists a Course Credit CPT pathway alongside degree-required and thesis/dissertation CPT, with a three-party cooperative agreement and Summer Session alignment rules.",
        "before": "Only degree- or thesis-required CPT was allowed; elective courses, optional internships and optional employment were ineligible.",
        "after": "Lists three pathways: a degree requirement for all students in the major, thesis-track master’s or doctoral candidacy research, and a graded course of 1 or more units in the major’s academic school (0-unit courses do not qualify). All require a three-party cooperative agreement signed by the student, employer and department.",
        "sources": [
          {
            "label": "UCI International Center · CPT policy page",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "georgia-tech-cpt-agreement-appeal-dec21",
        "category": "#05 CPT School Tracker",
        "title": "Georgia Tech adds an alternative-agreement option for CPT",
        "summary": "When an employer cannot sign Georgia Tech’s CPT Cooperative Agreement Form, students must submit an alternative form or agreement through the appeal process on the form page.",
        "before": "Eligibility criteria listed only a signed CPT Cooperative Agreement Form.",
        "after": "If an employer cannot sign the Georgia Tech form, an alternative form or agreement is required through the appeal process outlined on the CPT Cooperative Agreement Form page.",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT page",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-18",
    "changes": [
      {
        "id": "stevens-cpt-spring2027-dec18",
        "category": "#05 CPT School Tracker",
        "title": "Stevens sets Spring 2027 CPT opening and review timing",
        "summary": "ISSS will open the portal before winter break, begin reviewing requests in the new year, and switch to a new CPT Attestation Form with Spring 2027 deadlines.",
        "before": "ISSS planned to begin accepting spring requests in mid-December and email students when the portal opened, using the Advisor Recommendation Form.",
        "after": "The portal opens before winter break and review begins in the new year; requests now use the CPT Attestation Form, with Spring 2027 add/drop ending February 2 and the registration and application deadline on February 16.",
        "sources": [
          {
            "label": "Stevens ISSS · CPT work authorization",
            "href": "https://www.stevens.edu/academics/office-of-the-provost/isss/cpt-work-authorization"
          }
        ]
      },
      {
        "id": "ead-doe-hearing-january11-dec18",
        "category": "#09 EAD automatic extension",
        "title": "Jane Doe plaintiffs amend complaint; hearing reset to January 11, 2027",
        "summary": "The government moved to dismiss the amended complaint, and the court continued the hearing and scheduling conference. Current renewal rules still apply.",
        "before": "An October 30 notice set the hearing and scheduling conference for November 16, with later dates open.",
        "after": "Plaintiffs filed an amended complaint on November 13, the government moved to dismiss on November 27, and on December 10 the court reset the hearing and scheduling conference to January 11, 2027 at 8:30 a.m. Pacific (11:30 a.m. Eastern).",
        "sources": [
          {
            "label": "Jane Doe public docket",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-17",
    "changes": [
      {
        "id": "loyola-chicago-stevens-cpt-tracker-dec17",
        "category": "#05 CPT School Tracker",
        "title": "Added Loyola Chicago and Stevens to the CPT tracker",
        "summary": "Loyola Chicago resumes reviewing training tied to course or graduation requirements. Stevens will email students when spring applications open.",
        "before": "95 evidence entries: 92 public university pages and three community reports, covering 93 distinct schools.",
        "after": "97 evidence entries: 94 public university pages and three community reports, covering 95 distinct schools.",
        "sources": [
          {
            "label": "Loyola Chicago ISSS · December 14 immigration updates",
            "href": "https://www.luc.edu/isss/immigrationandtravelresources/immigrationpolicyupdatesresources/"
          },
          {
            "label": "Stevens ISSS · spring CPT applications",
            "href": "https://www.stevens.edu/academics/office-of-the-provost/isss/cpt-work-authorization"
          }
        ]
      },
      {
        "id": "bryn-mawr-cpt-winter-office-hours-dec17",
        "category": "#05 CPT School Tracker",
        "title": "Bryn Mawr posts winter break hours",
        "summary": "ISSA closes December 18 at 5 p.m. and reopens January 4.",
        "before": "Students planning to apply for CPT could contact ISSA.",
        "after": "ISSA announced a December 18 closure at 5 p.m. and a January 4 reopening.",
        "sources": [
          {
            "label": "Bryn Mawr ISSA · December 17 winter break notice",
            "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-16",
    "changes": [
      {
        "id": "purdue-iss-cpt-credit-dec16",
        "category": "#05 CPT School Tracker",
        "title": "Purdue updates fall and spring CPT enrollment and research-credit rules",
        "summary": "Students using full-time CPT as the equivalent of full-time enrollment in fall or spring must be authorized for at least 32 hours of work a week.",
        "before": "Purdue listed eight or more research credits for thesis or dissertation CPT and gave separate fall and spring campus-enrollment instructions by student type.",
        "after": "The current page requires research credits for thesis or dissertation CPT. Full-time CPT used as the equivalent of full-time enrollment in fall or spring must be at least 32 work hours a week. Apply at least 21 business days before work begins.",
        "sources": [
          {
            "label": "Purdue ISS · CPT eligibility and application steps",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "bentley-cpt-cooperative-agreement-dec16",
        "category": "#05 CPT School Tracker",
        "title": "Bentley adds a signed agreement to its CPT application steps",
        "summary": "Complete and sign the CPT form and cooperative agreement with your supervisor and upload them in the CISS Portal.",
        "before": "The page listed the offer letter, Workday course registration and portal request.",
        "after": "The steps now tell students to sign the CPT form and cooperative agreement with their supervisor and upload the signed documents in the portal.",
        "sources": [
          {
            "label": "Bentley CISS · CPT application steps",
            "href": "https://www.bentley.edu/offices/center-international-student-scholars/curricular-practical-training"
          }
        ]
      },
      {
        "id": "udel-cpt-winter-office-hours-dec16",
        "category": "#05 CPT School Tracker",
        "title": "University of Delaware posts winter break office hours",
        "summary": "CGPS, which handles CPT, closes December 22 and reopens January 4 at 8 a.m.",
        "before": "The university was accepting elective CPT requests for winter and spring 2027.",
        "after": "CGPS announced remote work December 21, closure starting December 22 and reopening January 4.",
        "sources": [
          {
            "label": "University of Delaware CGPS · winter office notice",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-15",
    "changes": [
      {
        "id": "duration-status-earlier-appeal-report-dec14",
        "category": "#03 D/S Fixed Admission Period",
        "title": "Parties file joint report in earlier D/S appeal",
        "summary": "The government is considering withdrawing the appeal of September’s preliminary injunction. The existing D/S framework remains in effect.",
        "before": "The First Circuit paused the earlier appeal for 30 days and called for a status report at the end.",
        "after": "Both sides reported December 14 that the final judgment superseded the preliminary injunction and the earlier appeal appears to have nothing left to resolve. The government is considering withdrawing it and will report again in 30 days if it has yet to request withdrawal.",
        "sources": [
          {
            "label": "First Circuit · December 14 joint status report",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca1.54876/gov.uscourts.ca1.54876.00108551695.0.pdf"
          }
        ]
      },
      {
        "id": "brown-university-cpt-dec15",
        "category": "#05 CPT School Tracker",
        "title": "Brown resumes reviewing CPT for qualifying elective training",
        "summary": "Qualifying undergraduate and master’s elective training can support CPT from December 15.",
        "before": "Undergraduate CPT was suspended. Master’s requests were limited to programs with required training.",
        "after": "Brown resumes review of degree-credit elective internships, practica and co-ops. In spring 2027 it will resume accepting requests for off-campus work required to complete an approved dissertation.",
        "sources": [
          {
            "label": "Brown ISSS · December 15 CPT policy",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      },
      {
        "id": "rutgers-cpt-dec14",
        "category": "#05 CPT School Tracker",
        "title": "Rutgers publishes CPT extension steps for New Brunswick",
        "summary": "File a new request in RGlobal to extend CPT beyond December 22 or into spring.",
        "before": "Rutgers continued processing CPT while New Brunswick students awaited further instructions.",
        "after": "The New Brunswick notice confirms review under the pre-August criteria and explains how to request CPT extending into the break or spring semester.",
        "sources": [
          {
            "label": "Rutgers Global · December 14 New Brunswick notice",
            "href": "https://global.rutgers.edu/all-alerts"
          }
        ]
      },
      {
        "id": "university-of-wisconsin-milwaukee-cpt-dec15",
        "category": "#05 CPT School Tracker",
        "title": "UW–Milwaukee requires a school agreement for each employer",
        "summary": "All CPT employers need an agreement on file. Offer letters must list supervisor contact information and any pay.",
        "before": "The school could require a cooperative agreement with the work site.",
        "after": "All employers must have a school agreement on file. Training must be credit-bearing, and students must apply again for authorization if the training changes.",
        "sources": [
          {
            "label": "UW–Milwaukee · CPT eligibility and applications",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "uc-berkeley-dissertation-cpt-dec15",
        "category": "#05 CPT School Tracker",
        "title": "UC Berkeley clarifies the length of each thesis CPT authorization",
        "summary": "Thesis or dissertation CPT is generally authorized for up to one academic year at a time.",
        "before": "The page described one academic year as the usual total limit for thesis or dissertation CPT.",
        "after": "The page now applies the usual one-year limit to each authorization. The end date follows the research need documented by the adviser.",
        "sources": [
          {
            "label": "UC Berkeley BIO · thesis and dissertation CPT",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "washu-clinical-science-cpt-dec15",
        "category": "#05 CPT School Tracker",
        "title": "WashU corrects the course number for its Clinical Science practicum",
        "summary": "Psychological & Brain Sciences PhD students in Clinical Science must enroll in PSYCH 5640 for an external clinical practicum.",
        "before": "The university page listed PSYCH 5460.",
        "after": "The university now lists PSYCH 5640, with practicum work capped at 20 hours a week.",
        "sources": [
          {
            "label": "WashU OISS · Clinical Science external practicum",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "duke-cpt-tracker-dec15",
        "category": "#05 CPT School Tracker",
        "title": "CPT tracker adds Duke University",
        "summary": "Duke announced November 24 that it had resumed reviewing CPT under pre-August eligibility criteria.",
        "before": "94 evidence entries: 91 public university pages and three community reports, covering 92 distinct schools.",
        "after": "95 evidence entries: 92 public university pages and three community reports, covering 93 distinct schools.",
        "sources": [
          {
            "label": "Duke Visa Services · November 24 CPT processing notice",
            "href": "https://visaservices.duke.edu/news/update-cpt-processing/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-14",
    "changes": [
      {
        "id": "cpt-umn-twin-cities-dec14",
        "category": "#05 CPT School Tracker",
        "title": "Minnesota Twin Cities publishes new CPT procedures",
        "summary": "Apply one semester at a time and provide an employer agreement for required or elective training.",
        "before": "The school resumed required and elective CPT processing November 23 and announced changes to its procedures.",
        "after": "Apply and enroll separately for each semester of training. Upload the agreement completed by the employer for required or elective training. Eligible students can request up to 20 hours of CPT and work up to 20 hours on campus per week in fall and spring.",
        "sources": [
          {
            "label": "University of Minnesota ISSS · December 14 CPT procedures",
            "href": "https://isss.umn.edu/new-cpt-policies-december-2026"
          }
        ]
      },
      {
        "id": "cpt-virginia-tech-dec14",
        "category": "#05 CPT School Tracker",
        "title": "Virginia Tech identifies two paths to CPT",
        "summary": "Students can request CPT for training required of everyone in their program or for employer-based research required for graduation after preliminary exams.",
        "before": "Cranwell was reviewing the court order, with application instructions to follow.",
        "after": "Eligible students can apply in IntlHokies with documentation from their faculty member or academic adviser and employer.",
        "sources": [
          {
            "label": "Virginia Tech Cranwell · December 14 CPT notice",
            "href": "https://international.vt.edu/employment/cpt.html"
          }
        ]
      },
      {
        "id": "cpt-uc-berkeley-dec14",
        "category": "#05 CPT School Tracker",
        "title": "UC Berkeley clarifies first-semester CPT limits for transfers and new degree levels",
        "summary": "F-1 transfer and change-of-level students can seek Course Credit CPT from the second semester of the new degree program.",
        "before": "The application page listed major, course and timing requirements.",
        "after": "The first-semester restriction also applies to students who completed an academic year in F-1 status at another school or in a different Berkeley degree program.",
        "sources": [
          {
            "label": "UC Berkeley BIO · Course Credit CPT eligibility",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "cpt-uc-san-diego-dec14",
        "category": "#05 CPT School Tracker",
        "title": "UC San Diego updates its CPT application steps",
        "summary": "Requests resume December 14. Complete the Homebase course and download your certificate before filing.",
        "before": "The school had announced its reopening date, cooperative education agreement and summer course exemption for graduate students.",
        "after": "Complete the Homebase CPT course and quiz and download the certificate before filing. Apply separately each work quarter. ISEO recommends filing at least three weeks before work starts.",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT application steps",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "cpt-depaul-dec14",
        "category": "#05 CPT School Tracker",
        "title": "DePaul posts its winter break CPT processing pause",
        "summary": "International Student and Scholar Services pauses request processing December 21 through January 4.",
        "before": "The page listed qualifying internship courses and application documents.",
        "after": "The office announces that it will pause processing during the December 21 through January 4 closure.",
        "sources": [
          {
            "label": "DePaul ISS · winter break closure",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-11",
    "changes": [
      {
        "id": "prevailing-wage-final-rule-dec11",
        "category": "#06 H-1B / PERM wage floors",
        "title": "Final wage rule published",
        "summary": "The rule sets February 9, 2027 as its effective date.",
        "before": "The final text was on public inspection, with publication scheduled December 11 and effectiveness expected February 9, 2027.",
        "after": "The Federal Register published the final rule on December 11 (91 FR 82032). It takes effect February 9, 2027.",
        "sources": [
          {
            "label": "Federal Register · December 11 final rule",
            "href": "https://www.govinfo.gov/content/pkg/FR-2026-12-11/pdf/2026-25225.pdf"
          }
        ]
      },
      {
        "id": "boston-college-cpt-resumes-dec11",
        "category": "#05 CPT school tracker",
        "title": "Boston College resumes approvals for credit-bearing CPT",
        "summary": "Off-campus training can qualify when it is part of the curriculum, directly related to the degree and earns credit toward it.",
        "before": "Boston College was reviewing whether to restore its former policy. Training not required of all program students remained paused.",
        "after": "On December 11, Boston College temporarily resumed approving qualifying credit-bearing training. Required practicums, field placements and clinical placements continue.",
        "sources": [
          {
            "label": "Boston College · December 11 CPT notice",
            "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
          }
        ]
      },
      {
        "id": "george-mason-cpt-degree-requirement",
        "category": "#05 CPT school tracker",
        "title": "George Mason considers electives that fulfill a degree requirement",
        "summary": "The November 23 policy update allows qualifying training that meets an outstanding degree requirement.",
        "before": "Only training required of all students in the degree program was approved.",
        "after": "Internship, practicum, fieldwork or thesis credit and required training listed in the catalog can qualify. Fall and spring CPT are usually part-time.",
        "sources": [
          {
            "label": "George Mason OIPS · CPT criteria updated November 23",
            "href": "https://oips.gmu.edu/cpt/"
          }
        ]
      },
      {
        "id": "georgetown-spring-2027-cpt-processing",
        "category": "#05 CPT school tracker",
        "title": "Georgetown is processing spring 2027 CPT requests",
        "summary": "Training can qualify through a program’s curriculum requirements or eligible electives.",
        "before": "OGS had sent a December 8 eligibility update to current F-1 students outside the Law Center.",
        "after": "OGS is processing spring requests. Applicants submit an offer letter and a CPT cooperative agreement.",
        "sources": [
          {
            "label": "Georgetown OGS · Spring CPT instructions",
            "href": "https://internationalservices.georgetown.edu/students/employment/cpt/"
          }
        ]
      },
      {
        "id": "ucsd-cpt-webinar-slides-summer-form",
        "category": "#05 CPT school tracker",
        "title": "UC San Diego posts winter CPT slides and summer completion instructions",
        "summary": "Graduate students using the summer CPT course exemption must file the completion request before fall classes start.",
        "before": "Registration was open for the December 11 webinar. Eligible graduate students could use a summer CPT course exemption.",
        "after": "ISEO posted the webinar slides. Graduate students using the exemption submit the Summer Coop Completion Request in iServices after their employment ends.",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT instructions",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "washu-cpt-law-school-research",
        "category": "#05 CPT school tracker",
        "title": "WashU updates Law School CPT pathways",
        "summary": "JD students can use an eligible externship course or Supervised Research.",
        "before": "WashU listed an eligible externship course for JD students.",
        "after": "JD students can use an externship course or Supervised Research. JSD and LLM students can use Supervised Research with case-by-case approval.",
        "sources": [
          {
            "label": "WashU OISS · CPT requirements by school",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "caltech-cpt-public-evidence",
        "category": "#05 CPT school tracker",
        "title": "Caltech’s CPT pause has public university documentation",
        "summary": "A fall briefing confirms that Caltech paused new CPT authorizations after the August federal guidance.",
        "before": "94 evidence entries: 90 public university sources and four community reports. The Caltech entry relied on an email screenshot.",
        "after": "94 evidence entries: 91 public university sources and three community reports, covering 92 distinct institutions. The Caltech entry links the public briefing and retains the screenshot.",
        "sources": [
          {
            "label": "Caltech International Student Programs · Fall briefing",
            "href": "https://international.caltech.edu/documents/35614/Planning_for_Summer_Internships.pdf#page=3"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-10",
    "changes": [
      {
        "id": "prevailing-wage-final-text-dec10",
        "category": "#06 H-1B / PERM wage floors",
        "title": "Final wage rule text goes on public inspection",
        "summary": "The four wage levels are about the 34th, 52nd, 70th and 88th percentiles for the occupation and area.",
        "before": "White House review was complete and publication was pending.",
        "after": "The final text is scheduled for formal publication December 11 and takes effect 60 days later, expected February 9, 2027. Previously approved wage determinations, PERM applications and LCAs retain their approvals.",
        "sources": [
          {
            "label": "Federal Register · December 10 public-inspection copy",
            "href": "https://public-inspection.federalregister.gov/2026-25225.pdf"
          }
        ]
      },
      {
        "id": "iu-global-cpt-review-resumes-dec10",
        "category": "#05 CPT school tracker",
        "title": "IU Global resumes CPT review and processing",
        "summary": "Students seeking winter break or spring CPT use their campus’s updated forms.",
        "before": "IU Global was reviewing its CPT procedures, and most new requests were paused.",
        "after": "On December 10, IU Global resumed review. The university will contact students with pending requests. Students seeking winter break or spring CPT should submit a new request.",
        "sources": [
          {
            "label": "IU Global · December 10 CPT notice",
            "href": "https://www.oid.iu.edu/resources/visa-immigration-updates.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-09",
    "changes": [
      {
        "id": "prevailing-wage-review-complete-dec8",
        "category": "#06 H-1B / PERM wage floors",
        "title": "H-1B and PERM wage rule clears White House review",
        "summary": "OIRA completed its review December 8. DOL next publishes the final rule.",
        "before": "DOL submitted a draft final rule to OIRA for review on November 6.",
        "after": "OIRA recorded that the draft cleared with changes. Current wages still apply. DOL will publish the final wage levels, transition terms and effective date.",
        "sources": [
          {
            "label": "OIRA · 1205-AC30 review conclusion",
            "href": "https://www.reginfo.gov/public/Forward?SearchTarget=RegReview&textfield=1205-AC30"
          }
        ]
      },
      {
        "id": "case-western-spring-cpt-eligibility",
        "category": "#05 CPT school tracker",
        "title": "Case Western publishes spring 2027 CPT eligibility",
        "summary": "Training that meets a degree requirement can qualify even when students can fulfill that requirement another way.",
        "before": "The university was updating CPT procedures and training.",
        "after": "Two routes qualify for spring: training required for everyone in the program, and training that satisfies a degree requirement with alternative ways to complete it. The department determines program requirements.",
        "sources": [
          {
            "label": "Case Western · Spring CPT instructions",
            "href": "https://case.edu/visa/international-students/international-student-employment/f-1-student-employment-and-training"
          }
        ]
      },
      {
        "id": "cmu-cpt-elective-degree-credit",
        "category": "#05 CPT school tracker",
        "title": "CMU accepts CPT for electives that count toward the degree",
        "summary": "The internship or practicum credit must count toward degree requirements.",
        "before": "The university was reviewing the court order, forms and processing procedures.",
        "after": "Elective internship credit that counts toward the degree can support CPT. Doctoral students who have finished all other requirements can also apply for necessary dissertation work with a cooperative employment agreement.",
        "sources": [
          {
            "label": "CMU · CPT eligibility",
            "href": "https://www.cmu.edu/oie/employment/f1-students/curricular-practical-training.html"
          }
        ]
      },
      {
        "id": "berkeley-thesis-cpt-adviser-letter",
        "category": "#05 CPT school tracker",
        "title": "UC Berkeley specifies what thesis CPT adviser letters must cover",
        "summary": "The adviser must explain the research method and data collection plan.",
        "before": "Thesis CPT required written documentation from the adviser.",
        "after": "The letter must use university or department letterhead and explain the research methods, why the data are needed and unavailable another way, collection dates and the planned completion or defense date.",
        "sources": [
          {
            "label": "Berkeley International Office · CPT applications",
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
          }
        ]
      },
      {
        "id": "mit-thesis-cpt-adviser-letter",
        "category": "#05 CPT school tracker",
        "title": "MIT requires a separate adviser letter for thesis CPT",
        "summary": "The department support letter remains required.",
        "before": "A department support letter was required for CPT.",
        "after": "Thesis or dissertation CPT also requires a support letter from the thesis adviser.",
        "sources": [
          {
            "label": "MIT ISO · CPT documentation",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "washu-cpt-course-certificate-recommendation",
        "category": "#05 CPT school tracker",
        "title": "WashU updates instructions for older CPT course certificates",
        "summary": "Students still upload a course certificate in MyOISS.",
        "before": "Students who completed the course before November 24 had to retake it and get a new certificate.",
        "after": "WashU now recommends reviewing the updated course before applying if it was completed earlier. Students still upload a course completion certificate.",
        "sources": [
          {
            "label": "WashU OISS · CPT course and certificate",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-08",
    "changes": [
      {
        "id": "ead-renewal-massachusetts-complaint",
        "category": "#09 EAD automatic extension",
        "title": "New Massachusetts lawsuit seeks to restore automatic EAD extensions",
        "summary": "Three organizations and two asylum seekers filed their complaint on December 2.",
        "before": "A California preliminary injunction protects the seven Jane Doe plaintiffs.",
        "after": "The Massachusetts plaintiffs seek to overturn the 2025 interim rule and the 2026 final rule and to restore up to 540 days of automatic extension for eligible renewals. Current renewal rules still apply.",
        "sources": [
          {
            "label": "Massachusetts federal court · December 2 complaint",
            "href": "https://www.citizen.org/wp-content/uploads/2026.12.02_1_Complaint.pdf"
          }
        ]
      },
      {
        "id": "duration-status-senate-motion-rejected",
        "category": "#03 D/S fixed stay periods",
        "title": "Senate votes against taking up the D/S resolution",
        "summary": "The December 2 motion failed, 46 votes to 52.",
        "before": "The resolution seeking to overturn the D/S rule was on the Senate calendar.",
        "after": "The Senate did not take up the resolution. The court judgment setting aside the rule remains in force, and F-1 students continue under the existing D/S framework.",
        "sources": [
          {
            "label": "U.S. Senate · December 2 roll call",
            "href": "https://www.senate.gov/legislative/LIS/roll_call_votes/vote1192/vote_119_2_00285.htm"
          }
        ]
      },
      {
        "id": "opt-fee-pra-comments-closed",
        "category": "#01 OPT fee proposal",
        "title": "Both comment periods close on the OPT fee proposal",
        "summary": "The comment period for new forms and data collection closed December 7.",
        "before": "Rule comments closed November 9. The forms comment period was still open.",
        "after": "DHS next reviews the comments and decides whether to issue a final rule. OPT applications continue as usual.",
        "sources": [
          {
            "label": "Federal Register · October 8 proposal and both deadlines",
            "href": "https://www.federalregister.gov/d/2026-20660"
          }
        ]
      },
      {
        "id": "uccs-cpt-pre-august-process",
        "category": "#05 CPT school tracker",
        "title": "UCCS restores its pre-August CPT process",
        "summary": "The university lifted its suspension on December 8.",
        "before": "UCCS only processed CPT for internships required of every student by the university catalog.",
        "after": "UCCS returned to the campus CPT process it used before the August guidance.",
        "sources": [
          {
            "label": "UCCS · December 8 CPT update",
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates"
          }
        ]
      },
      {
        "id": "stanford-summer-cpt-law-gsb-date",
        "category": "#05 CPT school tracker",
        "title": "Stanford Law and Business students can start summer CPT earlier",
        "summary": "The earliest start date for summer 2027 is June 6 for these two schools.",
        "before": "Stanford listed June 10 as the earliest start date.",
        "after": "Law and Business can start June 6. The date for other programs stays June 10.",
        "sources": [
          {
            "label": "Stanford Bechtel · CPT authorization dates",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "washu-cpt-course-certificate-date",
        "category": "#05 CPT school tracker",
        "title": "WashU requires the updated CPT course certificate",
        "summary": "Applications filed from November 24 need a certificate dated November 24 or later.",
        "before": "WashU required a course completion certificate in MyOISS.",
        "after": "Students with an older certificate must retake the course and upload their new certificate to MyOISS.",
        "sources": [
          {
            "label": "WashU OISS · CPT course certificate",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "h1b-perm-oig-audit",
        "category": "#13 H-1B executive order",
        "title": "Labor Department watchdog launches H-1B and PERM audit",
        "summary": "The December 4 announcement says the audit will check whether U.S. workers could fairly compete for certified jobs.",
        "before": "The inspector general’s office began investigating H-1B and PERM fraud in July.",
        "after": "The audit examines the department’s H-1B and PERM programs and supports the July investigation. Application requirements and forms remain the same.",
        "sources": [
          {
            "label": "DOL Office of Inspector General · December 4 announcement",
            "href": "https://www.oig.dol.gov/public/Press%20Releases/OIG-Press-Release-120426.htm"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-07",
    "changes": [
      {
        "category": "#05 CPT school tracker",
        "id": "rochester-cpt-resumes-december7",
        "title": "Rochester restores its pre-August CPT criteria",
        "summary": "Training tied to qualifying coursework or thesis research may qualify.",
        "before": "Since August 28, new approvals were limited to degree-required training.",
        "after": "ISO announced November 23 that review would resume under its pre-August criteria, including training linked to a formal work component of a course or directly related to a student’s thesis and proposed research.",
        "sources": [
          {
            "label": "Rochester ISO · November 23 CPT notice",
            "href": "https://www.rochester.edu/iso/important-update-cpt-processing-resumes-under-previous-guidance/"
          },
          {
            "label": "Rochester ISO · CPT eligibility and applications",
            "href": "https://www.rochester.edu/iso/current-students/working/f-1-cpt/"
          }
        ]
      },
      {
        "category": "#05 CPT school tracker",
        "id": "mit-thesis-cpt-full-time-december7",
        "title": "MIT specifies when thesis CPT can be full-time",
        "summary": "Full-time thesis and dissertation CPT is available during IAP and summer vacation.",
        "before": "The thesis CPT instructions listed the number of terms students can use.",
        "after": "Master’s and doctoral students applying for CPT for thesis or dissertation research can receive full-time authorization only during the Independent Activities Period (IAP) and summer vacation.",
        "sources": [
          {
            "label": "MIT ISO · thesis and dissertation CPT",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "category": "#05 CPT school tracker",
        "id": "trine-cpt-work-location-december7",
        "title": "Trine updates its CPT work-location instructions",
        "summary": "Give the work location in the application and obtain a new I-20 when an authorized location changes.",
        "before": "Trine’s CPT page ruled out fully remote jobs and reviewed hybrid jobs individually.",
        "after": "The offer letter must give the work location, including for remote jobs. Students changing an authorized work location need a new I-20. Trine lists the current residential address for remote work and either the residential or office address for hybrid work.",
        "sources": [
          {
            "label": "Trine University · CPT applications and work locations",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "category": "#05 CPT school tracker",
        "id": "ucsd-winter-cpt-webinar-registration",
        "title": "UC San Diego opens winter CPT webinar registration",
        "summary": "The webinar is December 11 at noon Pacific.",
        "before": "ISEO listed the time and said a registration link was coming.",
        "after": "Registration is open for ISEO’s winter CPT webinar on December 11 at noon Pacific.",
        "sources": [
          {
            "label": "UC San Diego ISEO · winter CPT webinar",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-06",
    "changes": [
      {
        "id": "illinois-tech-spring-cpt-deadlines-december6",
        "category": "#05 CPT school tracker",
        "title": "Illinois Tech posts spring CPT deadlines",
        "summary": "December 11 is the first deadline for students continuing an internship through the Mies Campus process.",
        "before": "Spring CPT processing resumed. Career Services lists the deadlines.",
        "after": "Under the Mies Campus process, students continuing an internship must submit to the Experiential Learning Center by December 11 and to OGS by December 14. For a new January 11 start, those deadlines are December 16 and January 4. For-credit internships starting on the last available date, January 25, have deadlines of January 13 and January 18. Business, law and psychology students follow their own application processes.",
        "sources": [
          {
            "label": "Illinois Tech Career Services · Spring 2027 CPT deadlines",
            "href": "https://www.iit.edu/career-services/students/internships/application-procedure"
          },
          {
            "label": "Illinois Tech Office of Global Services · CPT processing update",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-05",
    "changes": [
      {
        "id": "duration-first-circuit-pause-december5",
        "category": "#03 D/S fixed admission period",
        "title": "First Circuit pauses the earlier D/S appeal for 30 days",
        "summary": "The appeal of the September preliminary order is on hold. The November judgment vacating the rule remains in force.",
        "before": "The government’s appeal brief and appendix were originally due November 9.",
        "after": "On November 13, the First Circuit paused the appeal of the September preliminary order for 30 days and canceled the briefing schedule. The parties must file a status report at the end of the pause.",
        "sources": [
          {
            "label": "First Circuit · 26-2112 public docket",
            "href": "https://www.courtlistener.com/docket/74908049/feed/"
          },
          {
            "label": "Plaintiffs’ coalition · earlier appeal",
            "href": "https://www.presidentsalliance.org/duration-of-status-litigation/"
          }
        ]
      },
      {
        "id": "uc-san-diego-cpt-december5",
        "category": "#05 CPT school tracker",
        "title": "UC San Diego reopens CPT requests December 14",
        "summary": "The CPT form will reopen in iServices. Applicants need a cooperative education agreement and usually a course for credit.",
        "before": "UC San Diego listed programs requiring internships of all students and said it would announce procedures after the court’s stay.",
        "after": "Requests reopen December 14. Applicants need a job related to their major and a cooperative education agreement. Graduate students on summer CPT who enroll in the fall can skip the CPT course.",
        "sources": [
          {
            "label": "UC San Diego ISEO · CPT application page",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          }
        ]
      },
      {
        "id": "ut-dallas-cpt-december5",
        "category": "#05 CPT school tracker",
        "title": "UT Dallas resumes pre-August CPT review",
        "summary": "Internship credits that count toward degree progress can support CPT.",
        "before": "The school limited CPT to internship courses required by the degree catalog.",
        "after": "Students meeting F-1 and academic requirements can apply when the program offers an internship course and the credits count toward degree progress.",
        "sources": [
          {
            "label": "UT Dallas ISSO · November 17 CPT update",
            "href": "https://isso.utdallas.edu/2026/11/17/federal-cpt-policy-change-blocked-by-courts/"
          },
          {
            "label": "UT Dallas ISSO · December 2 newsletter",
            "href": "https://isso.utdallas.edu/2026/12/02/immigration-news-december-2026/"
          }
        ]
      },
      {
        "id": "pace-university-cpt-added",
        "category": "#05 CPT school tracker",
        "title": "Added Pace University to the CPT tracker",
        "summary": "Elective internships for course credit can qualify for CPT.",
        "before": "93 evidence entries: 89 public university pages and 4 community reports; 91 distinct institutions.",
        "after": "94 evidence entries: 90 public university pages and 4 community reports; 92 distinct institutions.",
        "sources": [
          {
            "label": "Pace International Students and Scholars · November 17 update",
            "href": "https://www.pace.edu/iss/immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-04",
    "changes": [
      {
        "id": "h1b-entry-fee-district-hearing-order-december4",
        "category": "#02 H-1B surcharge",
        "title": "California entry-fee case hearing set for May 27",
        "summary": "The California district court adopted the parties’ briefing dates and set a hearing for May 27, 2027. The judge will hear the parties’ requests for a decision on the written record and the plaintiffs’ request to proceed as a class.",
        "before": "Both sides proposed a May 20, 2027 hearing.",
        "after": "The December 2 order adopts written filing dates, with plaintiffs’ initial motions due January 27. The hearing is set for May 27 at 2 p.m. Pacific.",
        "sources": [
          {
            "label": "California district court · December 2 scheduling order (entry 148)",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.148.0.pdf"
          }
        ]
      },
      {
        "id": "depaul-university-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "DePaul adds qualifying electives to its CPT criteria",
        "summary": "December: qualifying electives that count toward graduation can support CPT",
        "before": "Training had to be a required, credit-bearing part of the program.",
        "after": "Elective internships can qualify when they carry credit toward graduation, relate directly to the major and form part of the curriculum.",
        "sources": [
          {
            "label": "DePaul University · CPT procedures",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      },
      {
        "id": "illinois-institute-of-technology-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "Illinois Tech resumes CPT review under pre-pause criteria",
        "summary": "December 4: Illinois Tech resumes processing under its pre-pause CPT criteria",
        "before": "CPT was paused for programs without a mandatory practical-training requirement.",
        "after": "Processing resumed under the prior criteria on December 4. Spring applicants complete their career-office steps before applying to OGS.",
        "sources": [
          {
            "label": "Illinois Institute of Technology (Illinois Tech) · CPT procedures",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "mit-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "MIT to restore its prior CPT eligibility policy December 5",
        "summary": "December 5: MIT returns to its pre-August 24 CPT eligibility policy",
        "before": "New training that was not required for completion of the degree was paused.",
        "after": "The pre-August 24 criteria return December 5. Internships can qualify under the faculty review, course and credit requirements.",
        "sources": [
          {
            "label": "Massachusetts Institute of Technology (MIT) · CPT procedures",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "purdue-university-iss-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "Purdue ISS clarifies summer enrollment in the final term",
        "summary": "Qualifying elective coursework can support CPT, with a signed agreement",
        "before": "Summer instructions said undergraduates only needed to enroll in the CPT course.",
        "after": "The CPT course alone normally suffices for summer enrollment. In their final term, undergraduates can apply only for training required for every student in their program to graduate.",
        "sources": [
          {
            "label": "Purdue University (ISS) · CPT procedures",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "washington-university-in-st-louis-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "WashU adds Medical School CPT pathways",
        "summary": "Eligible courses and graduation-required training can support CPT",
        "before": "The university listed eligible courses and graduation-required training as bases for applying.",
        "after": "MD and Medical Scientist Training Program students must enroll in M8 1535 Explore or the Medical Scholars Program. Training is part-time while taking courses, and Medical Scientist Training Program students need prior written approval.",
        "sources": [
          {
            "label": "Washington University in St. Louis (WashU) · CPT procedures",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "stanford-university-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "Stanford posts winter CPT dates and conditions for non-required internships",
        "summary": "Stanford posts CPT criteria for training that is not required for the degree",
        "before": "Bechtel was preparing its winter process.",
        "after": "The application page lists the course conditions for non-required internships and a winter authorization window of December 12 through March 28.",
        "sources": [
          {
            "label": "Stanford University · CPT procedures",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "university-of-arizona-cpt-december-4",
        "category": "#05 CPT school tracker",
        "title": "Arizona publishes CPT requirements and the MyGlobal form",
        "summary": "Arizona publishes CPT criteria and the MyGlobal application",
        "before": "The November 25 announcement said updated requirements and forms would be available by December 5.",
        "after": "The application page now lists the eligibility criteria and links to the MyGlobal CPT form.",
        "sources": [
          {
            "label": "University of Arizona · CPT procedures",
            "href": "https://international.arizona.edu/international-students/cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-03",
    "changes": [
      {
        "id": "h1b-entry-fee-court-schedules-december3",
        "category": "#02 H-1B surcharge",
        "title": "Appeal schedules updated in the $100,000 entry-fee cases",
        "summary": "The California plaintiffs’ brief is due December 18. The Massachusetts appeal has oral argument on January 7, 2027.",
        "before": "The California plaintiffs’ appellate answer and the proposed district schedule were listed as due December 4.",
        "after": "The Ninth Circuit moved the answering brief to December 18 and placed the appeal on the March 2027 calendar. The First Circuit set Massachusetts oral argument for January 7, 2027. The California district court parties filed their proposed schedule on December 1.",
        "sources": [
          {
            "label": "Ninth Circuit · November 9 extension order",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0.33.0.pdf"
          },
          {
            "label": "Ninth Circuit · November 12 expedited calendar order",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0/gov.uscourts.ca9.46c3aba8-db6e-4a39-b672-7ef72c3706d0.34.0.pdf"
          },
          {
            "label": "First Circuit · November 24 notice of oral argument",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.ca1.54417/gov.uscourts.ca1.54417.108542198.0.pdf"
          },
          {
            "label": "District court · December 1 proposed schedule (entry 147)",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.147.0.pdf"
          }
        ]
      },
      {
        "id": "purdue-university-iss-cpt-december-3",
        "category": "#05 CPT school tracker",
        "title": "Purdue ISS restores CPT for qualifying elective courses",
        "summary": "Qualifying elective coursework can support CPT, with a signed agreement",
        "before": "Eligibility listed degree-required training and qualifying thesis or dissertation research.",
        "after": "Elective or selective courses listed in the catalog now qualify when the course requires the training. The student, employer and adviser must sign an agreement.",
        "sources": [
          {
            "label": "Purdue ISS · CPT eligibility and application",
            "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
          }
        ]
      },
      {
        "id": "university-of-washington-cpt-december-3",
        "category": "#05 CPT school tracker",
        "title": "UW to resume elective-credit CPT review December 7",
        "summary": "December 7: UW relaunches the form and resumes elective-credit CPT review",
        "before": "Autumn arrangements continued while ISS prepared winter and spring guidance.",
        "after": "The form reopens December 7 for required and qualifying non-required, credit-bearing CPT. Existing winter authorizations continue.",
        "sources": [
          {
            "label": "UW ISS · December 3 announcement",
            "href": "https://iss.washington.edu/update-to-cpt-lawsuit-uw-policies/"
          }
        ]
      },
      {
        "id": "unc-charlotte-cpt-december-3",
        "category": "#05 CPT school tracker",
        "title": "UNC Charlotte to resume Spring 2027 CPT processing",
        "summary": "December 3: UNC Charlotte announces CPT processing for Spring 2027",
        "before": "The August restrictions limited approval to internships required of all students and listed in the catalog.",
        "after": "Spring processing will resume. The application page lists required-course, elective-credit and doctoral-research pathways.",
        "sources": [
          {
            "label": "UNC Charlotte ISSO · December 3 announcement",
            "href": "https://isso.charlotte.edu/our-population/alerts/"
          },
          {
            "label": "UNC Charlotte · CPT application page",
            "href": "https://isso.charlotte.edu/current-students/employment/f-1-curricular-practical-training-cpt-0/"
          }
        ]
      },
      {
        "id": "william-and-mary-cpt-december-3",
        "category": "#05 CPT school tracker",
        "title": "William & Mary lists CPT conditions for credit-bearing courses",
        "summary": "Qualifying credit-bearing courses can support CPT",
        "before": "Degree-required CPT continued while other requests remained paused.",
        "after": "The current application page lists required internships or practicums and qualifying credit-bearing courses.",
        "sources": [
          {
            "label": "William & Mary · CPT application page",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/f1student/employment/cpt/"
          },
          {
            "label": "William & Mary · December 3 immigration update",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
          }
        ]
      },
      {
        "id": "georgia-institute-of-technology-cpt-december-3",
        "category": "#05 CPT school tracker",
        "title": "Georgia Tech updates CPT forms and procedures",
        "summary": "CPT forms and procedures updated, with no Fall 2026 extensions",
        "before": "New forms were delayed pending the court decision. Fall CPT extensions were paused.",
        "after": "The updated process starts in CareerBuzz and continues in iStart. Fall 2026 CPT extensions remain unavailable.",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT application procedures",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-02",
    "changes": [
      {
        "id": "university-of-central-florida-cpt-december-2",
        "category": "#05 CPT school tracker",
        "title": "UCF to resume CPT review under pre-August criteria",
        "summary": "UCF Global will resume reviewing CPT using the criteria in place before the August guidance.",
        "before": "Off-campus training had to be a graduation requirement for everyone in the degree program.",
        "after": "December 2: UCF to resume CPT review under pre-August criteria",
        "sources": [
          {
            "label": "UCF Global · December 2 announcement",
            "href": "https://global.ucf.edu/immigrationupdates/"
          }
        ]
      },
      {
        "id": "university-of-denver-cpt-december-2",
        "category": "#05 CPT school tracker",
        "title": "Denver restores elective course-credit CPT",
        "summary": "Beginning November 30, ISSS again considers CPT for training required by an internship or experiential learning course in which the student enrolls and earns at least one credit.",
        "before": "Elective-course CPT was paused. Degree- or thesis-required training remained eligible.",
        "after": "November 30: Denver restores CPT for qualifying elective courses",
        "sources": [
          {
            "label": "Denver ISSS · November 30 announcement",
            "href": "https://internationalization.du.edu/isss/resources/immigration-updates"
          }
        ]
      },
      {
        "id": "university-of-wisconsin-milwaukee-cpt-december-2",
        "category": "#05 CPT school tracker",
        "title": "UW–Milwaukee restores CPT for qualifying elective courses",
        "summary": "An optional internship or co-op course can support CPT when it counts toward a degree requirement and the course requires the work.",
        "before": "Only training required for every student in the degree program was eligible.",
        "after": "Qualifying elective courses can support CPT again",
        "sources": [
          {
            "label": "UW–Milwaukee · CPT application page",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "bowling-green-state-university-cpt-december-2",
        "category": "#05 CPT school tracker",
        "title": "BGSU continues its standard CPT process",
        "summary": "BGSU’s December notice directs students to follow its established CPT application process.",
        "before": "New requests followed the August restrictions, and previously approved CPT was subject to review.",
        "after": "December: BGSU continues its standard CPT process",
        "sources": [
          {
            "label": "BGSU · December CPT notice",
            "href": "https://www.bgsu.edu/international-programs-and-partnerships/immigration-updates-f-1-j-1-students"
          }
        ]
      },
      {
        "id": "university-of-alabama-cpt-december-2",
        "category": "#05 CPT school tracker",
        "title": "Alabama updates its CPT application materials",
        "summary": "ISSS resumed normal CPT review under existing federal regulations.",
        "before": "CPT processing had resumed, with changes to the application materials still to come.",
        "after": "CPT processing has resumed and application materials are updated",
        "sources": [
          {
            "label": "Alabama ISSS · CPT notice and forms",
            "href": "https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/"
          }
        ]
      },
      {
        "id": "bentley-washu-cpt-school-records",
        "category": "#05 CPT school tracker",
        "title": "Added Bentley and WashU to the CPT tracker",
        "summary": "Bentley considers qualifying elective credit. WashU considers eligible courses or graduation-required training.",
        "before": "91 records: 87 university webpages and 4 community screenshots, across 89 distinct schools.",
        "after": "93 records: 89 university webpages and 4 community screenshots, across 91 distinct schools.",
        "sources": [
          {
            "label": "Bentley CISS · CPT application page",
            "href": "https://www.bentley.edu/offices/center-international-student-scholars/curricular-practical-training"
          },
          {
            "label": "WashU OISS · CPT application page",
            "href": "https://oiss.washu.edu/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-12-01",
    "changes": [
      {
        "id": "h1b-entry-fee-district-briefing",
        "category": "#02 H-1B surcharge",
        "title": "District court continues the $100,000 entry fee case",
        "summary": "The September 30 order blocking collection is still in force.",
        "before": "The district court had ordered the government to produce the administrative record.",
        "after": "$100,000 entry fee case: both sides confirmed in district court that the government turned over its administrative record on time. The court intends to proceed with written arguments and ordered a proposed joint schedule by December 4.",
        "sources": [
          {
            "label": "November 24 district court minutes",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#entry-146"
          }
        ]
      },
      {
        "id": "i539-i765-mailing-addresses",
        "category": "#03 Duration of Status",
        "title": "USCIS changes mailing locations for I-539 and I-765",
        "summary": "Check the mailing address for your filing category.",
        "before": "Mail filings used the previous address tables.",
        "after": "On December 1, USCIS changed mailing locations for I-539 and I-765. Check the address table for your filing category before mailing. USCIS will still accept forms sent to a previous address if postmarked on or before January 4, 2027.",
        "sources": [
          {
            "label": "USCIS · I-539 form page",
            "href": "https://www.uscis.gov/i-539"
          },
          {
            "label": "USCIS · I-765 form page",
            "href": "https://www.uscis.gov/i-765"
          }
        ]
      },
      {
        "id": "delaware-cpt-elective-resumes",
        "category": "#05 CPT school tracker",
        "title": "University of Delaware resumes accepting elective CPT requests",
        "summary": "The change covers Winter and Spring 2027.",
        "before": "The university had paused new non-required CPT authorizations.",
        "after": "CGPS is accepting elective CPT requests for Winter and Spring 2027. The training must connect to an approved course you take for credit that term. A faculty member evaluates the work and the department confirms it fits your studies. Apply separately for each term of a multi-term internship. Get an updated CPT I-20 before you start.",
        "sources": [
          {
            "label": "University of Delaware · December 1 announcement",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          }
        ]
      },
      {
        "id": "uva-cpt-authorization-resumes",
        "category": "#05 CPT school tracker",
        "title": "UVA resumes CPT authorization",
        "summary": "The university announced that it is resuming authorization on December 1.",
        "before": "New elective course-credit CPT was paused. Degree-required training continued.",
        "after": "On December 1, UVA announced that it is resuming CPT authorization following the November 17 nationwide stay.",
        "sources": [
          {
            "label": "UVA · December 1 CPT update",
            "href": "https://issp.virginia.edu/cpt-update"
          }
        ]
      },
      {
        "id": "jmu-cpt-processing-resumes",
        "category": "#05 CPT school tracker",
        "title": "JMU announces it will resume CPT processing",
        "summary": "The university may request additional information.",
        "before": "JMU had paused decisions on new and pending requests.",
        "after": "After the November 17 court order paused both August broadcasts, JMU announced that it would resume processing CPT requests. The school may ask for more information.",
        "sources": [
          {
            "label": "JMU · November immigration announcement",
            "href": "https://www.jmu.edu/global/isss/announcements.shtml"
          }
        ]
      },
      {
        "id": "suffolk-cpt-continued",
        "category": "#05 CPT school tracker",
        "title": "Added Suffolk University to the CPT tracker",
        "summary": "The November 27 notice says students should follow existing application procedures.",
        "before": "90 records: 86 university webpages and 4 community screenshots, across 88 distinct schools.",
        "after": "91 records: 87 university webpages and 4 community screenshots, across 89 distinct schools.",
        "sources": [
          {
            "label": "Suffolk ISSO · November 27 CPT instructions",
            "href": "https://www.suffolk.edu/global/international-students/isso/immigration-news-announcements"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-30",
    "changes": [
      {
        "id": "georgetown-cpt-december8",
        "category": "#05 CPT school tracker",
        "title": "Georgetown moves CPT eligibility update to December 8",
        "summary": "OGS is still reviewing F-1 CPT eligibility.",
        "before": "Eligibility updates were expected by December 1.",
        "after": "On November 30, OGS moved the date for sharing any eligibility updates to December 8.",
        "sources": [
          {
            "label": "Georgetown · November 30 update",
            "href": "https://internationalservices.georgetown.edu/immigration-updates/"
          }
        ]
      },
      {
        "id": "harvard-cpt-program-eligibility",
        "category": "#05 CPT school tracker",
        "title": "Harvard revises its CPT eligibility guidance",
        "summary": "Eligibility varies by school and degree program.",
        "before": "The university page required training to be a formal degree requirement.",
        "after": "The page now explains eligibility by school and degree program. Degree-required training still needs a job offer, valid F-1 status and a cooperative agreement.",
        "sources": [
          {
            "label": "Harvard HIO · CPT eligibility",
            "href": "https://www.hio.harvard.edu/employment-training/curricular-practical-training"
          }
        ]
      },
      {
        "id": "stanford-cpt-winter-procedures",
        "category": "#05 CPT school tracker",
        "title": "Added Stanford to the CPT school tracker",
        "summary": "Stanford is preparing Winter 2027 procedures. Existing CPT may continue under the terms of the I-20.",
        "before": "89 evidence entries: 85 public university pages and 4 community screenshots, covering 87 distinct schools.",
        "after": "90 evidence entries: 86 public university pages and 4 community screenshots, covering 88 distinct schools. Stanford has paused non-required CPT and is preparing winter procedures.",
        "sources": [
          {
            "label": "Stanford Bechtel · November 20 notice",
            "href": "https://bechtel.stanford.edu/news/cpt-court-issues-preliminary-injunction-concerning-august-2026-broadcast-messages"
          },
          {
            "label": "Stanford Bechtel · CPT applications",
            "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-25",
    "changes": [
      {
        "id": "arizona-cpt-return",
        "category": "#05 CPT school tracker",
        "title": "Arizona to resume CPT review under pre-August procedures",
        "summary": "Updated forms and application requirements are due by December 5.",
        "before": "Non-required CPT processing was suspended; only curriculum- or thesis-required training qualified.",
        "after": "The November 25 ISS announcement says pre-August review will resume for training integral to the curriculum, with updated forms and requirements by December 5.",
        "sources": [
          {
            "label": "University announcement",
            "href": "https://international.arizona.edu/iss/announcements"
          }
        ]
      },
      {
        "id": "cooper-mit-jhu-procedures",
        "category": "#05 CPT school tracker",
        "title": "Cooper Union, MIT and Johns Hopkins review CPT procedures after the court order",
        "summary": "The schools are preparing or reviewing procedures while current application arrangements continue.",
        "before": "The entries listed only the earlier pauses or restrictions.",
        "after": "Add Cooper Union and MIT review of procedures after the November 17 order, and Johns Hopkins consultation with counsel about processing. Preserve current eligibility conditions.",
        "sources": [
          {
            "label": "University announcement",
            "href": "https://cooper.edu/admissions/international/Changes-to-CPT-policy"
          },
          {
            "label": "MIT ISO",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          },
          {
            "label": "Johns Hopkins OIS",
            "href": "https://ois.jhu.edu/students/current-f-1-students/f-1-training-and-employment/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "northwestern-precompletion-opt-option",
        "category": "#05 CPT school tracker",
        "title": "Northwestern adds a pre-completion OPT option",
        "summary": "If an employer will not sign the CPT agreement, students may apply for pre-completion OPT and train after approval.",
        "before": "The entry listed the CPT cooperative-agreement requirement.",
        "after": "Add the November 25 page instruction allowing students to apply for pre-completion OPT if the employer or internship provider will not sign the agreement. Training begins after approval.",
        "sources": [
          {
            "label": "University announcement",
            "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "rutgers-new-brunswick-email",
        "category": "#05 CPT school tracker",
        "title": "Rutgers to email New Brunswick students further CPT guidance",
        "summary": "The notice says guidance will arrive in the coming weeks.",
        "before": "The entry said the university was reviewing the court order and would announce updates.",
        "after": "Add the notice to New Brunswick students saying CPT-specific guidance will be emailed in the coming weeks.",
        "sources": [
          {
            "label": "University announcement",
            "href": "https://global.rutgers.edu/all-alerts"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-24",
    "changes": [
      {
        "id": "uiuc-agreement-suspended",
        "category": "#05 CPT school tracker",
        "title": "UIUC suspends the three-party agreement requirement",
        "summary": "From November 23, students may apply with an offer letter as before.",
        "before": "The entry listed CPT supported by a formal practical course or thesis research.",
        "after": "Add the November 24 announcement: the three-party agreement requirement was suspended November 23. Apply with an offer letter; curriculum or thesis requirements and CPT authorization before work continue to apply.",
        "sources": [
          {
            "label": "UIUC · November 24 CPT announcement",
            "href": "https://blogs.illinois.edu/view/8569/687632551"
          }
        ]
      },
      {
        "id": "bmc-prepares-cpt-procedures",
        "category": "#05 CPT school tracker",
        "title": "Bryn Mawr prepares CPT procedures after the court order",
        "summary": "ISSA announces the November 17 court order and prepares application guidance.",
        "before": "The entry showed only the September 15 pause on new optional CPT.",
        "after": "Add that ISSA is preparing updated procedures; students can contact ISSA about applications.",
        "sources": [
          {
            "label": "Bryn Mawr · ISSA announcements",
            "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
          }
        ]
      },
      {
        "id": "umd-spring-start-correction",
        "category": "#05 CPT school tracker",
        "title": "UMD moves earliest spring CPT start to January 26",
        "summary": "The latest winter end remains January 27.",
        "before": "Spring CPT could start no earlier than January 27, 2027.",
        "after": "The current school calendar lists January 26, 2027 as the earliest spring start; the latest winter end remains January 27.",
        "sources": [
          {
            "label": "UMD · CPT calendar",
            "href": "https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "ds-uscis-form-editions",
        "category": "#03 D/S rule",
        "title": "USCIS updates form instructions after vacatur",
        "summary": "Continue using I-539 edition 08/28/24 and I-765 edition 08/21/25.",
        "before": "The page described vacatur of the entire rule and closure of the district-court case.",
        "after": "Add the November 24 USCIS notice: those editions remain accepted after vacatur. The 09/15/26 editions of both forms remain unaccepted until further notice.",
        "sources": [
          {
            "label": "USCIS · November 24 form notice",
            "href": "https://www.uscis.gov/i-539"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-23",
    "changes": [
      {
        "id": "umd-winter-spring-cpt-dates",
        "category": "#05 CPT school tracker",
        "title": "Add UMD winter and spring CPT dates",
        "summary": "The school calendar lists January 27, 2027 as the latest winter end and earliest spring start.",
        "before": "The entry listed which CPT requests continued or remained paused, without winter or spring CPT dates.",
        "after": "Add the current school calendar: winter CPT ends no later than January 27, 2027 and spring CPT starts no earlier than that date. The school’s eligibility requirements continue to apply.",
        "sources": [
          {
            "label": "UMD · CPT term calendar",
            "href": "https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "plu-ucdavis-cpt-return",
        "category": "#05 CPT school tracker",
        "title": "PLU returns to elective CPT; UC Davis resumes course-credit CPT for winter",
        "summary": "PLU requires coursework or credit and term-specific hour limits; UC Davis announces winter-quarter processing.",
        "before": "PLU allowed only training every program student needs to graduate; UC Davis paused course-credit CPT.",
        "after": "PLU’s November 20 notice restores major-related CPT linked to a course or elective internship or independent-study credit, with 20 hours weekly in fall and spring. UC Davis’s November 23 notice announces course-credit CPT processing for winter quarter; obtain SISS authorization before training.",
        "sources": [
          {
            "label": "PLU · November 20 announcement",
            "href": "https://www.plu.edu/iss/announcements/"
          },
          {
            "label": "UC Davis · November 23 winter CPT notice",
            "href": "https://siss.ucdavis.edu/news/federal-government-updates-international-students-and-scholars"
          }
        ]
      },
      {
        "id": "utah-cpt-pre-august-review",
        "category": "#05 CPT school tracker",
        "title": "Utah resumes required and elective CPT review",
        "summary": "Spring 2027 applications run from December 7 through January 29.",
        "before": "New non-required CPT was paused from September 3; UAtlas accepted requests while approval awaited review.",
        "after": "The November 23 notice restores pre-August review criteria, including required and elective training directly related to the major and established curriculum. Spring 2027 applications open December 7 and close January 29; obtain the CPT I-20 before training. Existing authorizations continue under their approved terms.",
        "sources": [
          {
            "label": "Utah · November 23 CPT notice",
            "href": "https://isss.utah.edu/news/posts/2026/federal-court-temporarily-blocks-guidance-on-cpt.php"
          }
        ]
      },
      {
        "id": "minnesota-cmu-cpt-november23",
        "category": "#05 CPT school tracker",
        "title": "Minnesota CPT processing has resumed; CMU reviews next steps",
        "summary": "Minnesota confirms required and elective processing from November 23; CMU is reviewing the order and forms with counsel.",
        "before": "Minnesota planned to open its application form November 23; the CMU entry still cited its October 8 litigation notice.",
        "after": "Minnesota’s November 23 update confirms that required and elective CPT processing has resumed with changes to the process. CMU’s November 23 notice says OIE is reviewing the court order, CPT forms and procedures with general counsel and will publish further instructions.",
        "sources": [
          {
            "label": "Minnesota · November 23 update",
            "href": "https://isss.umn.edu/fstudents/employment/cpt"
          },
          {
            "label": "CMU OIE · November 23 notice",
            "href": "https://www.cmu.edu/oie/news-and-events/2026-2027/october/cpt-lawsuit.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-22",
    "changes": [
      {
        "id": "unl-cpt-pre-august-guidelines",
        "category": "#05 CPT school tracker",
        "title": "Add Nebraska–Lincoln: pre-August CPT procedures resume",
        "summary": "ISSO has resumed reviewing and processing applications; students should confirm eligibility with their academic adviser.",
        "before": "88 evidence entries: 84 public university pages and 4 community reports; 86 distinct institutions.",
        "after": "89 evidence entries: 85 public university pages and 4 community reports; 87 distinct institutions. UNL’s November 17 notice confirms that, after university counsel reviewed the court order, ISSO resumed reviewing and processing CPT applications under pre-August guidelines.",
        "sources": [
          {
            "label": "UNL · November 17 CPT notice (page updated November 19)",
            "href": "https://global.unl.edu/isso/immigration/us-immigration-policy-regulatory-updates/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-21",
    "changes": [
      {
        "id": "csulb-cpt-pre-august-guidelines",
        "category": "#05 CPT school tracker",
        "title": "Add CSU Long Beach: CPT applications follow pre-August guidelines",
        "summary": "Training must link to the major and curriculum; fall and spring are part-time, with full-time CPT available in summer.",
        "before": "87 evidence entries: 83 public university pages and 4 community reports; 85 distinct institutions.",
        "after": "88 evidence entries: 84 public university pages and 4 community reports; 86 distinct institutions. CSULB’s November 20 update allows applications under pre-August 12 guidelines, with academic-credit enrollment and the CPT I-20 before work. Fall and spring CPT plus on-campus work is capped at 20 combined hours weekly; full-time CPT is available only in summer.",
        "sources": [
          {
            "label": "CSULB · November 20 CPT update",
            "href": "https://www.csulb.edu/international/current-students/curricular-practical-training"
          }
        ]
      },
      {
        "id": "gw-elective-cpt-november18",
        "category": "#05 CPT school tracker",
        "title": "GW confirms elective courses can support CPT",
        "summary": "The course must count toward degree progress, with academic credit and enrollment during the training term.",
        "before": "The September 2 notice paused new CPT not required of all students in the degree.",
        "after": "The November 18 notice allows established elective internship or experiential courses to support CPT. Training must connect directly to the course and count toward degree progress, with same-term enrollment for academic credit. Existing CPT continues under its approved conditions.",
        "sources": [
          {
            "label": "GW · November 18 curriculum criteria",
            "href": "https://internationalservices.gwu.edu/important-update-federal-court-blocks-sevp-cpt-guidance-clarifications-institutional-cpt-policy"
          }
        ]
      },
      {
        "id": "bu-spring-cpt-required-training",
        "category": "#05 CPT school tracker",
        "title": "BU keeps spring CPT limited to all-students requirements",
        "summary": "ISSO is preparing further curricular-training guidance with academic departments and General Counsel.",
        "before": "Under the August 28 notice, degree-required CPT continued and other models were paused during institutional review.",
        "after": "The November 19 update specifies that spring CPT continues only for training required of every student in a particular program. BU is drafting guidance for internships, clinical rotations and other curricular training, while preparing CPT guidelines for the next academic year.",
        "sources": [
          {
            "label": "BU · November 19 update",
            "href": "https://www.bu.edu/isso/2026/11/17/judge-issues-preliminary-injunction-in-lawsuit-challenging-sevp-cpt-guidance/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-20",
    "changes": [
      {
        "id": "cornell-uic-cpt-november20",
        "category": "#05 CPT school tracker",
        "title": "Cornell applications now open; UIC continues pre-August rules",
        "summary": "Cornell opens applications for previously eligible students; UIC reviews curriculum-based training through its established process.",
        "before": "Cornell planned to reopen applications November 20; UIC reviewed CPT eligibility case by case under its October 7 notice and monitored the lawsuit.",
        "after": "Cornell confirms CPT applications are now open for engineering co-op, course credit and necessary doctoral research. UIC says pre-August rules remain in effect during the case; eligible internships, co-ops and other curriculum-based training may be authorized through existing procedures.",
        "sources": [
          {
            "label": "Cornell · November 20 applications open",
            "href": "https://international.globallearning.cornell.edu/alerts/cpt-applications-reopening-november-20"
          },
          {
            "label": "UIC · November 20 CPT notice",
            "href": "https://ois.uic.edu/news-stories/update-on-f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "rutgers-bc-cpt-procedures-november20",
        "category": "#05 CPT school tracker",
        "title": "Rutgers and Boston College announce steps after the court pause",
        "summary": "Rutgers continues review under current rules; Boston College will announce whether it returns to prior policies in coming weeks.",
        "before": "Rutgers still listed an all-students degree requirement; Boston College paused non-required CPT.",
        "after": "Rutgers is reviewing next steps with General Counsel and campus international offices, while continuing to review requests under current university and federal guidance. Boston College is assessing a return to prior policies and will notify students and departments in coming weeks; its earlier non-required CPT pause continues.",
        "sources": [
          {
            "label": "Rutgers · November 17 CPT notice",
            "href": "https://global.rutgers.edu/all-alerts"
          },
          {
            "label": "Boston College · November 20 CPT notice",
            "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-19",
    "changes": [
      {
        "id": "three-cpt-schools-november19",
        "category": "#05 CPT School Tracker",
        "title": "Minnesota, Pitt and Virginia Tech added",
        "summary": "Minnesota opens its form November 23; Pitt restores pre-August procedures; Virginia Tech will issue further instructions.",
        "before": "84 evidence entries: 80 public university pages and 4 community reports; 82 distinct institutions.",
        "after": "87 evidence entries: 83 public university pages and 4 community reports; 85 distinct institutions. Minnesota will process required and elective CPT, with its form opening November 23. Pitt restores degree-required or qualifying credit-based CPT; Virginia Tech is reviewing next steps with university leadership.",
        "sources": [
          {
            "label": "Minnesota · November 18 notice",
            "href": "https://isss.umn.edu/fstudents/employment/cpt"
          },
          {
            "label": "Pitt · CPT procedures",
            "href": "https://www.ois.pitt.edu/curricular-practical-training"
          },
          {
            "label": "Virginia Tech · November 18 notice",
            "href": "https://international.vt.edu/employment/cpt.html"
          }
        ]
      },
      {
        "id": "osu-northwestern-cpt-credit-november19",
        "category": "#05 CPT School Tracker",
        "title": "Ohio State and Northwestern broaden curriculum-based CPT review",
        "summary": "A curriculum connection, course enrollment and academic approval remain required.",
        "before": "Ohio State excluded optional training. Northwestern required training of all students and restricted additional CPT after required training was completed.",
        "after": "Ohio State allows non-degree-required training for academic credit with adviser confirmation of its curriculum connection. Northwestern reviews the major and curriculum connection and requires enrollment in a related academic course and a cooperative agreement. Both schools require a CPT I-20 before work.",
        "sources": [
          {
            "label": "Ohio State · Current CPT requirements",
            "href": "https://oia.osu.edu/international-students/employment/curricular-practical-training"
          },
          {
            "label": "Northwestern · November 19 update",
            "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "ncstate-cpt-coop-november19",
        "category": "#05 CPT School Tracker",
        "title": "NC State restores the co-op route with term-time full-time limits",
        "summary": "Graduate co-op in required semesters is part-time; full-time CPT remains tied to degree or thesis requirements.",
        "before": "The August 24 approach excluded elective internships, co-ops and research.",
        "after": "The page lists curriculum-required training, essential thesis research and major-related co-op, with at least six weeks of training. Graduate co-op in required semesters is limited to 20 hours weekly; full-time CPT must still be degree- or thesis-required. Existing spring request and authorization dates remain.",
        "sources": [
          {
            "label": "NC State · November 19 update",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "campus-cpt-next-procedures-november19",
        "category": "#05 CPT School Tracker",
        "title": "Oklahoma reopens in spring; Georgetown to update eligibility by December 1",
        "summary": "IU, W&M and CU Boulder also announce procedures following the court’s stay.",
        "before": "Oklahoma paused all new requests from August 24. Georgetown listed an all-student requirement; CU Boulder processed only listed programs.",
        "after": "Oklahoma keeps fall requests closed and reopens for Spring 2027. Georgetown will communicate eligibility updates by December 1. CU Boulder temporarily closes its request form while procedures are updated. IU is reviewing processes; W&M keeps processing degree-required training and pauses other requests.",
        "sources": [
          {
            "label": "Oklahoma · November 19 update",
            "href": "https://www.ou.edu/globalengagement/iss/curricular-practical-training"
          },
          {
            "label": "Georgetown · November 19 notice",
            "href": "https://internationalservices.georgetown.edu/immigration-updates/"
          },
          {
            "label": "IU · November 19 notice",
            "href": "https://www.oid.iu.edu/resources/visa-immigration-updates.html"
          },
          {
            "label": "W&M · November 19 update",
            "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
          },
          {
            "label": "CU Boulder · November 17 update",
            "href": "https://www.colorado.edu/isss/2026/08/20/change-cpt-authorization-policy-faqs"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-18",
    "changes": [
      {
        "id": "cornell-cpt-reopens-november20",
        "category": "#05 CPT School Tracker",
        "title": "Cornell added: some CPT applications reopen November 20",
        "summary": "The November 18 notice sets a reopening date for engineering co-op, course-credit training and necessary doctoral research.",
        "before": "83 evidence entries: 79 public university pages and 4 community reports; 81 distinct institutions.",
        "after": "84 evidence entries: 80 public university pages and 4 community reports; 82 distinct institutions. Cornell will reopen applications November 20 for previously eligible students; degree-required training continues.",
        "sources": [
          {
            "label": "Cornell · November 18 reopening announcement",
            "href": "https://international.globallearning.cornell.edu/alerts/cpt-applications-reopening-november-20"
          }
        ]
      },
      {
        "id": "campus-cpt-procedures-november18",
        "category": "#05 CPT School Tracker",
        "title": "Columbia and Berkeley resume; other schools announce next steps",
        "summary": "Columbia is again considering elective CPT, and Berkeley has resumed Course Credit CPT.",
        "before": "Columbia was preparing guidance; Berkeley’s Course Credit CPT was paused.",
        "after": "Columbia’s November 18 notice restores consideration of elective CPT with a curriculum link and an agreement signed by the student, school and internship organization. Berkeley has resumed Course Credit CPT and requires applications at least two weeks ahead. CSU reviews requests under current regulations; Dearborn, UCCS and UCSD will provide further processing instructions. Yale directs students whose requests were denied or held under the August guidance to ask OISS about reconsideration.",
        "sources": [
          {
            "href": "https://immigration.columbia.edu/news/important-updates-cpt-opt-duration-status",
            "label": "Columbia · November 18 notice"
          },
          {
            "href": "https://internationaloffice.berkeley.edu/students/employment/cpt",
            "label": "Berkeley · CPT requirements"
          },
          {
            "href": "https://international.colostate.edu/international-student-updates-immigration-visa-travel-information/",
            "label": "CSU · November 17 notice"
          },
          {
            "href": "https://umdearborn.edu/office-international-affairs/important-updates",
            "label": "Dearborn · November 18 update"
          },
          {
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates",
            "label": "UCCS · November 17 update"
          },
          {
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html",
            "label": "UCSD · CPT announcement"
          },
          {
            "href": "https://oiss.yale.edu/immigration/immigration-changes/immigration-faqs-for-international-students-and-",
            "label": "Yale · November 17 instructions"
          }
        ]
      },
      {
        "id": "trine-remote-cpt-and-semester-course",
        "category": "#05 CPT School Tracker",
        "title": "Trine ends fully remote CPT and requires full-semester course completion",
        "summary": "Hybrid work is reviewed individually. Students must complete and pay for the semester’s CPT course even if authorization ends early.",
        "before": "Course registration and withdrawal followed the authorization period; students could leave the course after authorization ended.",
        "after": "Fully remote jobs are no longer accepted; hybrid jobs are reviewed individually. Registration occurs automatically within a week after the authorized start date. Students finish the course even if CPT ends mid-semester; a new CPT authorization in the same semester uses the existing course.",
        "sources": [
          {
            "label": "Trine · Remote-work and CPT-course rules",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "ds-case-closed-november16",
        "category": "#03 D/S Fixed-Stay Rule",
        "title": "Court closed the case under its November 16 vacatur judgment",
        "summary": "The district court closed the case in accordance with the same-day judgment for the plaintiffs. Existing D/S continues; the government can appeal.",
        "before": "The court vacated the entire rule November 16.",
        "after": "A separate order that day closed the district-court case in accordance with the judgment vacating the rule.",
        "sources": [
          {
            "label": "Court’s November 16 order closing the case",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.74.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-17",
    "changes": [
      {
        "id": "cpt-nationwide-stay-november17",
        "category": "#05 CPT Guidance",
        "title": "Court stayed both August broadcasts nationwide November 17",
        "summary": "CPT based on elective internship credit can again be reviewed under the existing regulation; schools are adjusting procedures.",
        "before": "Guidance in use; ruling pending after the November 6 hearing.",
        "after": "Both broadcasts stayed nationwide. A separate preliminary injunction protects the plaintiff associations, their members, employees and students, including CPT predating the broadcasts.",
        "sources": [
          {
            "label": "Court’s November 17 stay and preliminary injunction",
            "href": "https://www.nafsa.org/sites/default/files/media/document/District-Judge-Julia-E-Kobick-Memorandum-and-Order-on-Plaintiffs-Motion-for-a-Preliminary-Injuntion-11-17.pdf"
          }
        ]
      },
      {
        "id": "perm-proposal-published-november17",
        "category": "#12 PERM Reform Proposal",
        "title": "Proposal published; comments due January 19, 2027",
        "summary": "The two-year layoff restriction and at least 90 days of recruiting enter public comments.",
        "before": "Preview released November 16; publication scheduled November 17.",
        "after": "Published November 17 (91 FR 73916); comments close January 19, 2027.",
        "sources": [
          {
            "label": "Federal Register · November 17 proposal",
            "href": "https://www.federalregister.gov/d/2026-23370"
          }
        ]
      },
      {
        "id": "campus-cpt-responses-november17",
        "category": "#05 CPT School Tracker",
        "title": "Schools announce resumed processing and waiting arrangements",
        "summary": "Buffalo, Alabama, Kansas, WMU, UIUC and Texas A&M resume or broaden review; other schools are preparing procedures.",
        "before": "Many schools processed only training required of every student; WMU planned tighter limits from Spring 2027.",
        "after": "Those six schools restored earlier standards or stopped the all-student requirement; Oregon lists elective internships. Michigan asks non-required applicants to wait, Columbia is preparing guidance, Penn is preparing reconsideration, and UW retains autumn arrangements for now. Brown is discussing next steps; UVA announced the court’s order.",
        "sources": [
          {
            "label": "Buffalo",
            "href": "https://www.buffalo.edu/international-student-services/immigration-visa/f-1-student/curricular-practical-training--cpt-.html"
          },
          {
            "label": "Alabama",
            "href": "https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/"
          },
          {
            "label": "Kansas",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          },
          {
            "label": "WMU",
            "href": "https://wmich.edu/international/immigration/news"
          },
          {
            "label": "UIUC",
            "href": "https://blogs.illinois.edu/view/8569/1744245392"
          },
          {
            "label": "Texas A&M",
            "href": "https://global.tamu.edu/isss/employment-internships/curricular-practical-training.html"
          },
          {
            "label": "Michigan",
            "href": "https://internationalcenter.umich.edu/about/news/federal-court-temporarily-blocks-sevp-guidance-curricular-practical-training-cpt"
          },
          {
            "label": "Columbia",
            "href": "https://isso.columbia.edu/news/court-orders-injunction-and-stay-federal-cpt-advisories"
          },
          {
            "label": "Penn",
            "href": "https://global.upenn.edu/isss/news-articles/federal-court-stays-august-2026-cpt-guidance/"
          },
          {
            "label": "UW",
            "href": "https://iss.washington.edu/preliminary-injunction-cpt/"
          },
          {
            "label": "University of Oregon",
            "href": "https://isss.uoregon.edu/curricular-practical-training-cpt"
          },
          {
            "label": "Brown University",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          },
          {
            "label": "University of Virginia (UVA)",
            "href": "https://issp.virginia.edu/cpt-update"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-16",
    "changes": [
      {
        "id": "ds-rule-vacated-november16",
        "category": "#03 D/S Fixed-Stay Rule",
        "title": "Court vacates the entire rule November 16",
        "summary": "The court ruled for plaintiffs on the written record; existing D/S continues.",
        "before": "Nationwide stay, with final district-court judgment pending.",
        "after": "The entire final rule is vacated; fixed stay periods, extra extensions and academic restrictions lose legal effect.",
        "sources": [
          {
            "label": "Court’s November 16 order",
            "href": "https://www.presidentsalliance.org/wp-content/uploads/2026/11/2026-11-16-District-Judge-dckt-73_0.pdf"
          }
        ]
      },
      {
        "id": "perm-proposal-preview-november16",
        "category": "#12 PERM Reform Proposal",
        "title": "Proposal preview sets out stricter layoff and recruiting requirements",
        "summary": "Publication is scheduled November 17; current PERM rules continue.",
        "before": "OIRA review complete, awaiting the proposal; five changes labeled practitioner predictions.",
        "after": "November 16 preview: a proposed two-year filing bar after relevant layoffs, at least 90 days of ads and reporting relevant post-filing layoffs within five business days. Five changes now describe the proposal’s terms.",
        "sources": [
          {
            "label": "Federal Register · PERM proposal preview",
            "href": "https://public-inspection.federalregister.gov/2026-23370.pdf"
          }
        ]
      },
      {
        "id": "gatech-cpt-forms-delayed-november16",
        "category": "#05 CPT School Tracker",
        "title": "Georgia Tech delays new CPT forms",
        "summary": "OIE now links form release to a court decision; Fall CPT extensions remain unavailable.",
        "before": "New request and agreement forms due by November 16.",
        "after": "Because litigation is ongoing, forms are delayed until a court decision; doctoral documentation details follow form release.",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT page",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-15",
    "changes": [
      {
        "id": "opt-aau-comments-added-november15",
        "category": "#01 Proposed OPT Fees",
        "title": "Add AAU’s November 9 opposition comments",
        "summary": "AAU asks DHS to withdraw the fee proposal, challenging its legal authority, rationale and burdens on students and universities.",
        "before": "The timeline recorded the November 9 comment closing; the background did not include AAU’s submission.",
        "after": "Add AAU’s November 9 comment filing and full text, with its withdrawal request and reasons in the background. Fee amounts, proposal status and the December 7 data-collection comment deadline stay the same.",
        "sources": [
          {
            "label": "AAU · November 9 full OPT fee comments",
            "href": "https://www.aau.edu/uploads/files/general/Final-AAU-Comment-100k-OPT-Fees.pdf"
          }
        ]
      },
      {
        "id": "uccs-cpt-added-november15",
        "category": "#05 CPT School Tracker",
        "title": "Add UCCS’s October 1 CPT processing notice",
        "summary": "The school processes CPT only for training the university catalog requires of every student in the program.",
        "before": "82 evidence entries: 78 public university pages and 4 community reports; 80 distinct institutions.",
        "after": "Adding UCCS’s public page brings the total to 83 evidence entries: 79 public university pages and 4 community reports; 81 distinct institutions. The processing conditions come from the October 1 notice.",
        "sources": [
          {
            "label": "UCCS ISSS · October 1 CPT processing notice",
            "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-14",
    "changes": [
      {
        "id": "deference-comments-closed-november13",
        "category": "#14 Proposed End to Deference to Prior Approvals in Work-Visa Renewals",
        "title": "Comments closed November 13; DHS next decides on a final rule",
        "summary": "Public comments have closed. DHS next reads and responds to comments before deciding the final text; current extension-review rules remain in place.",
        "before": "Proposed rule · Comments due November 13; Proposal published; public comments open.",
        "after": "Proposed rule · Comments closed November 13; Public comments closed; awaiting DHS’s final-rule decision. The November 13 deadline moves from next steps to a completed milestone.",
        "sources": [
          {
            "label": "Federal Register · October 14 proposal and closed-comment status",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility"
          },
          {
            "label": "eCFR · current deference provision",
            "href": "https://www.ecfr.gov/current/title-8/chapter-I/subchapter-B/part-214/section-214.1#p-214.1(c)(5)"
          }
        ]
      },
      {
        "id": "cooper-union-cpt-added-november14",
        "category": "#05 CPT School Tracker",
        "title": "Add Cooper Union’s CPT pause notice",
        "summary": "The August 27 notice pauses all CPT applications; the current employment page retains the pause.",
        "before": "81 evidence entries: 77 public university pages and 4 community reports; 79 distinct institutions.",
        "after": "Adding Cooper Union’s public page brings the total to 82 evidence entries: 78 public university pages and 4 community reports; 80 distinct institutions. The pause comes from the August 27 notice.",
        "sources": [
          {
            "label": "Cooper Union ISSO · August 27 CPT pause notice",
            "href": "https://cooper.edu/admissions/international/Changes-to-CPT-policy"
          },
          {
            "label": "Cooper Union · current F1 employment page",
            "href": "https://cooper.edu/admissions/international/student-employment"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-13",
    "changes": [
      {
        "id": "tamu-cpt-399-691-november13",
        "category": "#05 CPT School Tracker",
        "title": "Texas A&M specifies CPT conditions for 399, 691 and agreements",
        "summary": "Required 399 courses can support CPT. For 691, CPT must be essential to research that the thesis or dissertation depends on. Departments and employers sign the cooperative-agreement form.",
        "before": "New applications after August 24 must satisfy both the program-wide graduation requirement and cooperative-agreement standards.",
        "after": "New applications after August 24 must meet the program’s training requirement and have a cooperative agreement. The new FAQ allows a 399 High-Impact Experience course required of all degree candidates as a CPT basis, even if an internship is not the only way to earn 399 credit. Choosing an internship from technical electives does not qualify. For a thesis-track master’s or PhD student using 691 Research, the department must explain why access to outside data, equipment or laboratories is essential to the research and why the thesis or dissertation depends on that research. Departments upload the catalog’s training requirement. If the catalog is outdated, a program-handbook screenshot is accepted with written confirmation that the next academic year’s catalog is being updated. The employer and department both complete and sign the ISSS CPT Cooperative Agreement and Employer Information Form; the department uploads it in the ISSS Portal. They must also communicate directly. Requests submitted or authorized on or before August 24 continue; changes to authorizations are reviewed under the new conditions.",
        "sources": [
          {
            "label": "Texas A&M ISSS · new CPT FAQ",
            "href": "https://global.tamu.edu/isss/employment-internships/curricular-practical-training.html"
          },
          {
            "label": "Texas A&M ISSS · CPT Cooperative Agreement and Employer Information Form",
            "href": "https://global.tamu.edu/_files/_documents/isss-documents/cpt-cooperative-agreement-and-employer-info-form.pdf"
          }
        ]
      },
      {
        "id": "brown-concurrent-masters-cpt-november13",
        "category": "#05 CPT School Tracker",
        "title": "Brown clarifies CPT for PhD students taking a concurrent master’s",
        "summary": "The November 13 page adds Concurrent Secondary Master’s Degree enrollment: a concurrent master’s does not qualify a PhD student for CPT.",
        "before": "The November 9 ISSS update suspends F-1 undergraduate CPT indefinitely, including optional professional tracks, independent study and optional semester-away programs such as Brown in Washington. Master’s requests are accepted only from six programs with mandatory training: PRIME, Data Science, Public Affairs, Teaching, Urban Education Policy and Public Health. PhD students generally do not qualify; ISSS may consider very limited cases where an approved dissertation proposal requires employment with an external organization to complete the dissertation. Requests need a cooperative agreement between Brown and the employer; work begins after the CPT I-20 is issued.",
        "after": "The November 13 ISSS update suspends F-1 undergraduate CPT indefinitely, including optional professional tracks, independent study and optional semester-away programs such as Brown in Washington. Master’s requests are accepted only from six programs with mandatory training: PRIME, Data Science, Public Affairs, Teaching, Urban Education Policy and Public Health. PhD students generally do not qualify; ISSS may consider very limited cases where an approved dissertation proposal requires employment with an external organization to complete the dissertation. Concurrent master’s enrollment through Open Graduate Education or the Concurrent Secondary Master’s Degree program does not qualify a PhD student for CPT. Requests need a cooperative agreement between Brown and the employer; work begins after the CPT I-20 is issued.",
        "sources": [
          {
            "label": "Brown ISSS · CPT requirements updated November 13",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-12",
    "changes": [
      {
        "id": "brown-cpt-degree-scope-november12",
        "category": "#05 CPT School Tracker",
        "title": "Brown suspends undergraduate CPT and lists eligibility by degree",
        "summary": "The November 9 update suspends undergraduate CPT indefinitely; six master’s programs are eligible and dissertation-required training is considered only in very limited cases.",
        "before": "Only training every student needs to graduate; campus policies and programs under review, with advisers contacting pending applicants.",
        "after": "Undergraduate CPT is suspended, including optional professional tracks, independent study and optional semester-away programs such as Brown in Washington. Master’s requests are limited to PRIME, Data Science, Public Affairs, Teaching, Urban Education Policy and Public Health. ISSS may consider limited cases where an approved dissertation proposal requires employment with an external organization to complete the dissertation.",
        "sources": [
          {
            "label": "Brown ISSS · CPT requirements updated November 9",
            "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt"
          }
        ]
      },
      {
        "id": "uci-jd-summer-cpt-november12",
        "category": "#05 CPT School Tracker",
        "title": "UC Irvine adds J.D. to its table, for summer only",
        "summary": "The International Center’s degree-required training table includes the School of Law’s J.D. for summer only.",
        "before": "The school record summarized degree- and thesis-required training without separately listing the School of Law’s J.D.",
        "after": "The record now specifies that the School of Law’s J.D. appears in the program table for summer only. Degree- or thesis-required training and cooperative-agreement conditions continue to apply.",
        "sources": [
          {
            "label": "UC Irvine International Center · CPT program table",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-11",
    "changes": [
      {
        "id": "grace-period-comments-closed-november10",
        "category": "#08 60-Day Grace Period Proposal",
        "title": "Comments closed; the current grace period continues",
        "summary": "Comments closed November 10. DHS next reads and responds to comments before deciding whether to issue a final rule.",
        "before": "Proposed rule with comments through November 10; the process showed active comments and listed the deadline as next.",
        "after": "Comments are complete, November 10 is a completed milestone, and a final rule is the next stage. The current grace period of up to 60 days after job loss remains available.",
        "sources": [
          {
            "label": "Federal Register · September 11 proposal and closed comment period",
            "href": "https://www.federalregister.gov/documents/2026/09/11/2026-18631/eliminating-the-discretionary-60-day-grace-period"
          }
        ]
      },
      {
        "id": "ohio-denver-cpt-public-notices",
        "category": "#05 CPT School Tracker",
        "title": "Add Ohio State and Denver public CPT records",
        "summary": "Add two schools’ existing public requirements: degree-required training and qualifying thesis research are eligible; optional training is restricted.",
        "before": "79 evidence entries: 75 public university pages and four community reports; 77 distinct institutions.",
        "after": "81 evidence entries: 77 public university pages and four community reports; 79 distinct institutions. Ohio State specifies conditions for degree-required training and doctoral research producing data necessary for the dissertation, explained in writing by the department chair. Denver’s August 31 notice retains degree-required and approved thesis-required training; doctoral students must reach the dissertation stage. These existing requirements are newly included. UCLA/Extension and Purdue ISS/ECE each still count as one university.",
        "sources": [
          {
            "label": "Ohio State OIA · CPT requirements",
            "href": "https://oia.osu.edu/international-students/employment/curricular-practical-training"
          },
          {
            "label": "University of Denver ISSS · August 31 CPT notice",
            "href": "https://internationalization.du.edu/isss/resources/immigration-updates"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-10",
    "changes": [
      {
        "id": "opt-rule-comments-closed-november9",
        "category": "#01 OPT Fee Proposal",
        "title": "Rule comments closed; PRA comments continue",
        "summary": "Comments on the rule closed November 9; forms and data-collection comments run through December 7. Fees are not in effect.",
        "before": "Proposed rule with comments through November 9; November 9 comment deadline listed as next.",
        "after": "Rule comments are closed, and November 9 is a completed milestone. Comments on forms and data collection (PRA) continue through December 7; DHS then decides the final text.",
        "sources": [
          {
            "label": "Federal Register · OPT fee proposal and closed comment window",
            "href": "https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees"
          }
        ]
      },
      {
        "id": "mit-2027-cpt-calendar-november10",
        "category": "#05 CPT School Tracker",
        "title": "MIT adjusts Summer and Fall 2027 CPT dates",
        "summary": "Summer can run through August 20 and Fall starts August 21; existing eligibility conditions continue.",
        "before": "Summer 2027 May 20–August 17; Fall August 18–December 17.",
        "after": "Summer 2027 May 20–August 20 (part- or full-time); Fall August 21–December 17 (part-time only).",
        "sources": [
          {
            "label": "MIT ISO · CPT date table",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "ucsb-cpt-course-requirement-november10",
        "category": "#05 CPT School Tracker",
        "title": "UCSB specifies the course practical-work requirement",
        "summary": "CPT must accompany a course requiring practical work from every enrolled student.",
        "before": "The page listed CPT application steps and described training as related to and integral to the degree.",
        "after": "OISS requires training related to the degree and integral to the curriculum, with enrollment in a course requiring practical work from every student. Approved students receive a CPT I-20 and start on the authorized date.",
        "sources": [
          {
            "label": "UCSB OISS · CPT eligibility and application",
            "href": "https://oiss.ucsb.edu/curricular-practical-training"
          }
        ]
      },
      {
        "id": "ucla-extension-cpt-public-notice",
        "category": "#05 CPT School Tracker",
        "title": "Add UCLA Extension certificate-program evidence",
        "summary": "CPT not required of every student in the certificate program is paused. The tracker reaches 79 entries and remains at 77 distinct universities.",
        "before": "78 evidence entries: 74 public university pages and four community reports; 77 distinct universities.",
        "after": "79 evidence entries: 75 public university pages and four community reports; 77 distinct universities. UCLA Extension suspends applications submitted since August 12 for training not required of every student in the certificate program. This existing university notice is newly included for Extension certificate programs. UCLA and its Extension, and Purdue ISS and ECE, each count as one university.",
        "sources": [
          {
            "label": "UCLA Extension · international-student CPT notice and institutional affiliation",
            "href": "https://www.uclaextension.edu/international-students"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-07",
    "changes": [
      {
        "id": "wage-final-rule-oira-november6",
        "category": "#06 Wage floors",
        "title": "Wage final rule enters OIRA review",
        "summary": "Review before publication has started; current wage levels continue to apply.",
        "before": "Comments had closed; the site awaited DOL’s next final-rule step.",
        "after": "OIRA received DOL’s final rule on November 6. The process now shows active final-rule review, followed by publication and the effective date. The four proposed percentiles remain identified as proposal figures.",
        "sources": [
          {
            "label": "OIRA · November 6 final-rule review",
            "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1596562"
          }
        ]
      },
      {
        "id": "cpt-hearing-held-november6",
        "category": "#05 CPT guidance litigation",
        "title": "CPT hearing held; court ruling pending",
        "summary": "After hearing both sides, the judge will decide later whether to pause the guidance.",
        "before": "The November 6 hearing was a next step and an upcoming litigation marker.",
        "after": "The court heard both sides on November 6 and took the request under advisement. The hearing is now a milestone; the next step is a ruling. The guidance remains in use.",
        "sources": [
          {
            "label": "Court’s November 6 hearing notes · entry 33",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-33"
          }
        ]
      },
      {
        "id": "duration-government-record-excerpts-november6",
        "category": "#03 D/S nationwide-stay litigation",
        "title": "Government files record index and excerpts",
        "summary": "The government filed materials cited in its request for judgment; the nationwide stay continues.",
        "before": "The latest filing event was the parties’ November 2 written responses.",
        "after": "Add the government’s November 6 notice filing an index and excerpts of the administrative record cited in its earlier request for judgment. The nationwide stay and November 9 appeal-brief schedule remain.",
        "sources": [
          {
            "label": "Government’s November 6 filing notice · entry 72",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.72.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-06",
    "changes": [
      {
        "id": "unc-charlotte-cpt-public-notice",
        "category": "#05 CPT school tracker",
        "title": "Add UNC Charlotte’s public university notice",
        "summary": "Off-campus internships must be catalog requirements for every student’s degree or dissertation. The tracker now has 78 entries across 77 institutions.",
        "before": "77 evidence entries: 73 public university pages and 4 community reports; 76 distinct institutions.",
        "after": "78 evidence entries: 74 public university pages and 4 community reports; 77 distinct institutions. UNC Charlotte’s October 21 notice limits CPT to off-campus internships the catalog requires of all students; optional or elective internship courses do not qualify. This previously published notice is newly added to the tracker.",
        "sources": [
          {
            "label": "UNC Charlotte ISSO · October 21 CPT notice",
            "href": "https://isso.charlotte.edu/our-population/alerts/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-05",
    "changes": [
      {
        "id": "brown-colorado-state-cpt-public-notices",
        "category": "#05 CPT school tracker",
        "title": "Add Brown and Colorado State university notices",
        "summary": "Both schools restrict CPT to required curricular training; the tracker now has 77 evidence entries for 76 institutions.",
        "before": "75 evidence entries: 71 public university pages and four community reports; 74 distinct institutions.",
        "after": "77 evidence entries: 73 public university pages and four community reports; 76 distinct institutions. Brown’s September 2 notice permits only training every student needs to graduate. CSU’s August 24 notice requires training explicitly required by the degree or major; extensions and new experiences follow the updated standard. Both notices were published earlier and are newly tracked.",
        "sources": [
          {
            "label": "Brown University · September 2 notice",
            "href": "https://isss.brown.edu/news/2026-09-02/cpt-update"
          },
          {
            "label": "Colorado State University (CSU) · August 24 notice",
            "href": "https://international.colostate.edu/international-student-updates-immigration-visa-travel-information/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-04",
    "changes": [
      {
        "id": "cpt-reply-and-audio-november4",
        "category": "#05 CPT guidance litigation",
        "title": "Plaintiffs replied; November 6 hearing allows public telephone access",
        "summary": "Plaintiffs seek a pause of the notices; the guidance remains in use and the November 6 hearing stands.",
        "before": "Plaintiffs’ reply was due November 4, followed by the November 6 hearing at 3 p.m. ET.",
        "after": "Plaintiffs filed their November 4 reply, arguing that the notices changed longstanding CPT practice and required public comment. The court also allowed registered public telephone access. The reply is now a past event; the next step is the November 6 hearing.",
        "sources": [
          {
            "label": "Plaintiffs’ November 4 reply · entry 32",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.32.0.pdf"
          },
          {
            "label": "Court’s November 4 telephone-access order · entry 31",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-31"
          }
        ]
      },
      {
        "id": "ead-doe-hearing-november16",
        "category": "#09 EAD automatic-extension litigation",
        "title": "Jane Doe case has a November 16 hearing",
        "summary": "The court will hear the government’s request to end the case and hold a scheduling conference.",
        "before": "Later Jane Doe orders were listed with no date.",
        "after": "Adds the October 22 order asking how the final rule affects the case and the October 30 notice moving the hearing to November 16. The hearing is 4 p.m. Pacific / 7 p.m. Eastern; the general rule remains in force.",
        "sources": [
          {
            "label": "Court’s October 22 order and October 30 scheduling notice · entries 50, 53",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc#entry-53"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-03",
    "changes": [
      {
        "id": "duration-plaintiffs-response-november2",
        "category": "#03 D/S nationwide-stay litigation",
        "title": "Plaintiffs’ November 2 response asks to strike down the whole rule",
        "summary": "Plaintiffs challenge the government’s cost-benefit analysis and public-comment process and ask the court to rule for them. The nationwide pause continues.",
        "before": "The current stage recorded the government’s November 2 reply, with a district-court ruling pending and the government’s appellate brief due November 9.",
        "after": "Adds plaintiffs’ November 2 response: DHS inadequately weighed costs and benefits, considered SEVIS alternatives and addressed public comments; the 32-day comment period was too short. Plaintiffs ask the court to deny the government’s request for judgment and strike down the whole rule. Both sides have filed responses, and the nationwide pause continues.",
        "sources": [
          {
            "label": "Plaintiffs’ November 2 response · entry 71",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.71.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-02",
    "changes": [
      {
        "id": "duration-government-reply-november2",
        "category": "#03 D/S nationwide-pause litigation",
        "title": "Government files November 2 reply; dispute includes striking down the whole rule",
        "summary": "The government seeks judgment in its favor; plaintiffs seek to strike down the rule. Nationwide relief continues.",
        "before": "Current procedure listed November 2 final replies and November 9 government appeal briefing, with a ruling pending.",
        "after": "Record government reply 70 seeking judgment in its favor, or return to DHS while keeping the rule and narrower relief; add plaintiffs’ memorandum 69. Move the filed government reply into the timeline and retain November 9 as the next scheduled deadline.",
        "sources": [
          {
            "label": "Government reply 70",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.70.0.pdf"
          },
          {
            "label": "Plaintiffs’ memorandum 69",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.69.0.pdf"
          }
        ]
      },
      {
        "id": "ncsu-spring-calendar-toledo-processing",
        "category": "#05 CPT school tracker",
        "title": "NC State updates Spring dates; Toledo publishes revised forms and resumes qualifying processing",
        "summary": "Counts remain 75 evidence entries and 74 institutions; both retain mandatory-training conditions.",
        "before": "NC State described only required-training/research eligibility; Toledo listed September 8 requirements and qualifying applications.",
        "after": "NC State opens Spring applications November 2, with starts from December 13; 2027 full-time requests close January 25, part-time March 6 and extensions March 12. Summer applications open March 22. Toledo offers revised forms and resumes processing training that satisfies every relevant student’s graduation requirement.",
        "sources": [
          {
            "label": "NC State OIS CPT dates",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          },
          {
            "label": "Toledo OISSS immigration update",
            "href": "https://www.utoledo.edu/cisp/international/immigration-update/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-11-01",
    "changes": [
      {
        "id": "ead-seven-plaintiff-injunction-text",
        "category": "#09 EAD automatic-extension litigation",
        "title": "Add the preliminary injunction limited to seven plaintiffs",
        "summary": "The Jane Doe preliminary injunction (entered September 11) protects the seven people who sued; everyone else follows the final rule in effect since October 14.",
        "before": "The end of automatic extensions and the October 14 final rule were listed, but not the Jane Doe order.",
        "after": "Add the preliminary injunction signed September 10 and entered September 11, with sources, timeline entry and litigation marker, limiting relief to the seven people who sued; the court allowed an immediate appeal of the order. The general rule remains in force.",
        "sources": [
          {
            "label": "Jane Doe order 46 · PDF page 17",
            "href": "https://www.adhikarilaw.com/wp-content/uploads/2026/09/Jane-Doe-1-v.-United-States-Department-of-Homeland-Security-8-26-cv-00060-C.D.-Cal.-Sep-11-2026-ECF-No.-46_TRO.pdf"
          },
          {
            "label": "Jane Doe public docket",
            "href": "https://www.courtlistener.com/docket/72122041/jane-doe-1-v-united-states-department-of-homeland-security/?order_by=desc"
          }
        ]
      },
      {
        "id": "pcc-depaul-cpt-public-records",
        "category": "#05 CPT school tracker",
        "title": "Add official PCC and DePaul CPT records",
        "summary": "PCC pauses CPT for non-required courses; DePaul lists three qualifying program structures, each reviewed by ISS.",
        "before": "73 evidence entries: 69 official university/college pages and four community screenshots; 72 distinct institutions.",
        "after": "75 evidence entries: 71 official pages and four community screenshots; 74 distinct institutions. PCC’s notice is undated. DePaul’s policy is labeled September 14 and includes a program requirement that can be met by either a thesis or a credit-bearing internship. Both policies were published earlier and are newly tracked.",
        "sources": [
          {
            "label": "Portland Community College (PCC)",
            "href": "https://www.pcc.edu/international-students/student-resources/"
          },
          {
            "label": "DePaul University",
            "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-31",
    "changes": [
      {
        "id": "duration-cross-motions-text-confirmed",
        "category": "#03 D/S nationwide-stay litigation",
        "title": "Obtain both sides’ October 30 summary-judgment motions",
        "summary": "The government asks to win every claim, or at least to have the rule sent back to DHS without being struck down, or the pause narrowed; plaintiffs ask to win every count. No ruling yet.",
        "before": "Only entries 66 and 67 were listed, without who filed them or what they asked for; entries 68 and 69 were not listed yet.",
        "after": "Add full entries 66/67/68: both sides ask for judgment on all claims, with the government’s fallback of sending the rule back without striking it down, or narrowing the pause. Update status, summaries, procedure, timeline, litigation marker and briefing; the nationwide stay, November 2 replies and November 9 appellate schedule are unchanged.",
        "sources": [
          {
            "label": "Government motion 66",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.66.0.pdf"
          },
          {
            "label": "Government memorandum 67",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.67.0.pdf"
          },
          {
            "label": "Plaintiffs’ renewed motion 68",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.68.0.pdf"
          }
        ]
      },
      {
        "id": "case-western-uno-cpt-public-records",
        "category": "#05 CPT school tracker",
        "title": "Add official Case Western and Nebraska–Omaha records",
        "summary": "Case Western pauses new applications; UNO approves only internships required for every student’s graduation.",
        "before": "71 evidence entries: 67 public university pages and four community screenshots; 70 distinct institutions.",
        "after": "73 evidence entries: 69 public university pages and four community screenshots; 72 distinct institutions. Case Western pauses new applications from September 8 while revising its process. UNO’s September 17 notice requires an all-student graduation requirement and a CPT-authorized I-20 before starting. Both notices were published earlier and are newly tracked.",
        "sources": [
          {
            "label": "Case Western Reserve University (CWRU)",
            "href": "https://case.edu/visa/international-students/international-student-employment/f-1-student-employment-and-training"
          },
          {
            "label": "University of Nebraska at Omaha (UNO)",
            "href": "https://web.unomaha.edu/curricular-practical-training-cpt-information"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-30",
    "changes": [
      {
        "id": "cpt-reply-permission-and-november4",
        "category": "#05 CPT guidance litigation",
        "title": "Court permits a reply of up to 15 pages by November 4",
        "summary": "Plaintiffs may reply by November 4; the November 6 hearing stands and the guidance remains in use.",
        "before": "Only the October 28 government opposition and the November 6 hearing were listed, without the plaintiffs’ reply.",
        "after": "Add the October 29 request, October 30 permission and November 4 reply date to summaries, status, litigation track, timeline and briefing.",
        "sources": [
          {
            "label": "Electronic court order 29",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/?order_by=desc#entry-29"
          },
          {
            "label": "Full reply-permission motion 28",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.28.0.pdf"
          }
        ]
      },
      {
        "id": "duration-october30-document-types",
        "category": "#03 D/S nationwide-stay litigation",
        "title": "Add October 30 docket entries",
        "summary": "Summary-judgment filings (entries 66 and 67) appear on the public docket.",
        "before": "The docket listing ended at entry 65, and the next step was the October 30 deadline for judgment requests.",
        "after": "Add entries 66/67 to the timeline and briefing; the November 2 replies and November 9 appellate schedule are unchanged, and the nationwide stay continues.",
        "sources": [
          {
            "label": "District entries 66/67 (document types only)",
            "href": "https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/?order_by=desc#entry-66"
          }
        ]
      },
      {
        "id": "mit-cpt-calendar-2027",
        "category": "#05 CPT school tracker · MIT",
        "title": "Add revised 2027 CPT calendar windows",
        "summary": "Spring now starts January 30, Summer ends August 17 and Fall starts August 18; eligibility rules are unchanged.",
        "before": "The entry covered the pause on new CPT not required for the degree and the school contacting students with approved Fall CPT, without the 2027 calendar.",
        "after": "Add Spring January 30–May 19, Summer May 20–August 17 and Fall August 18–December 17, with term-time part-time limits, later starts for some students and approval required in each case.",
        "sources": [
          {
            "label": "MIT ISO · Current CPT date table",
            "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/"
          }
        ]
      },
      {
        "id": "illinois-arizona-uconn-public-cpt",
        "category": "#05 CPT school tracker",
        "title": "Add official Illinois Tech, Arizona and UConn records",
        "summary": "All three restrict non-required CPT: Illinois Tech pauses programs without mandatory training, Arizona keeps narrow degree/thesis cases, and UConn requires a published all-student requirement.",
        "before": "68 evidence entries: 64 public university pages and four community screenshots; 67 distinct institutions.",
        "after": "71 evidence entries: 67 public university pages and four community screenshots; 70 distinct institutions.",
        "sources": [
          {
            "label": "Illinois Institute of Technology (Illinois Tech)",
            "href": "https://www.iit.edu/global-services/student-employment/curricular-practical-training-cpt"
          },
          {
            "label": "University of Arizona",
            "href": "https://international.arizona.edu/international-students/cpt"
          },
          {
            "label": "University of Connecticut (UConn)",
            "href": "https://international.global.uconn.edu/2026/08/30/immigration-changes-regarding-internships/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-29",
    "changes": [
      {
        "id": "h1b-fee-entry144-text-and-date-conflict",
        "category": "#02 H-1B surcharge · separate $100,000 case",
        "title": "Separate fee case: district-stay motion denied",
        "summary": "Entry 144 records denial of stay motion 133 and orders the administrative record produced.",
        "before": "October 28 listed a new docket entry; its contents were added once available.",
        "after": "Add minute entry 144: stay of district proceedings denied and record production ordered. The conference and deadline dates in the entry are inconsistent and will be added once the court clarifies them. The November 6/December 4 appellate schedule and the $103,265 proposal’s status are unchanged.",
        "sources": [
          {
            "label": "Court text-only entry 144",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#entry-144"
          }
        ]
      },
      {
        "id": "georgia-tech-fall-cpt-extension-restriction",
        "category": "#05 CPT school tracker · Georgia Tech",
        "title": "Add official restriction on Fall CPT extensions",
        "summary": "OIE adds a Fall CPT extension restriction while still promising new forms by November 16.",
        "before": "The entry listed only the new forms and degree-required programs.",
        "after": "Status and detail now state that extensions for Fall 2026 CPT will not be authorized.",
        "sources": [
          {
            "label": "Georgia Tech OIE · Official CPT page",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      },
      {
        "id": "trine-cpt-start-and-renewal-transition",
        "category": "#05 CPT school tracker · Trine",
        "title": "Update new-student starts, application handling and June 13, 2027 renewal transition",
        "summary": "An early I-20 does not permit work before classes begin; transition instructions replace the old one-year renewal wording.",
        "before": "The entry still carried the old one-year renewal wording, which didn’t fit the Spring 2027 semester approvals.",
        "after": "Transition extensions end by June 13, 2027 or an earlier program/eligibility end. New students start no earlier than classes, January 11 for Spring 2027. Add OPT ending on SEVIS transfer release, resubmission for incomplete or incorrect applications and no extension of current authorization while a renewal is pending; inconsistent page wording is flagged for DSO confirmation.",
        "sources": [
          {
            "label": "Trine · Official graduate CPT page",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "queens-bgsu-public-cpt-records",
        "category": "#05 CPT school tracker",
        "title": "Add Queens College pause and BGSU review of existing CPT",
        "summary": "Queens College pauses applications; BGSU applies the all-student requirement and may rescind existing approvals when necessary.",
        "before": "66 evidence entries: 62 public university pages and four community screenshots; 65 distinct institutions, without these two schools.",
        "after": "68 evidence entries: 64 public university pages and four community screenshots; 67 distinct institutions. Degree-required training at Queens College needs ISSO guidance first; BGSU will reevaluate existing approvals and rescind them when necessary.",
        "sources": [
          {
            "label": "Queens College (CUNY)",
            "href": "https://www.qc.cuny.edu/academics/iss/iss-virtual-office-assistant/cpt/"
          },
          {
            "label": "Bowling Green State University (BGSU)",
            "href": "https://www.bgsu.edu/international-programs-and-partnerships/immigration-updates-f-1-j-1-students"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-28",
    "changes": [
      {
        "id": "cpt-government-opposition-october28",
        "category": "#05 CPT guidance litigation",
        "title": "Government opposition filed; November 6 hearing unchanged",
        "summary": "The government opposes relief, arguing plaintiffs lack standing and the broadcasts are not final agency action; the November 6 hearing stands.",
        "before": "The current step was waiting for the government’s October 28 response.",
        "after": "Summaries, status, litigation track, timeline and briefing now include the government’s opposition, and the completed response deadline is removed from upcoming events. The October 19 extension stays in history and the November 6 hearing at 3 p.m. ET remains scheduled.",
        "sources": [
          {
            "label": "Full government opposition · entry 27",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.307243/gov.uscourts.mad.307243.27.0.pdf"
          },
          {
            "label": "District docket · excess-page order 26 and filing 27",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/"
          }
        ]
      },
      {
        "id": "h1b-fee-october28-docket-title",
        "category": "#02 H-1B surcharge · separate $100,000 case",
        "title": "Add October 28 docket entry",
        "summary": "The separate fee case adds an entry on the conference and stay motion; the past October 27 conference is removed from upcoming events.",
        "before": "Next steps still listed the October 27 Zoom case-management conference.",
        "after": "The timeline and briefing add the October 28 entry; October 27 moves to history. The $103,265 proposal’s status is unchanged.",
        "sources": [
          {
            "label": "Court docket · October 28 new entry (title only)",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/?order_by=desc#minute-entry-483258424"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-27",
    "changes": [
      {
        "id": "cpt-wyoming-public-notice",
        "category": "#05 CPT school tracker",
        "title": "Add Wyoming’s notice: CPT requests continue under narrowed standards",
        "summary": "The October 26 notice says some requests can still be approved, with fewer opportunities for many students.",
        "before": "65 evidence entries: 61 public university pages and four community reports; 64 distinct institutions, without Wyoming.",
        "after": "66 evidence entries: 62 public university pages and four community reports; 65 distinct institutions. Students can keep looking and submit early for ISS review.",
        "sources": [
          {
            "label": "University of Wyoming · October 26 university newsletter",
            "href": "https://www.uwyo.edu/uwgrad/newsletter/isa-immigration-support-fall2026.html"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-26",
    "changes": [
      {
        "id": "duration-independent-appeal-schedule",
        "category": "#03 D/S litigation",
        "title": "Add the appellate schedule: opening brief/appendix due November 9",
        "summary": "The First Circuit set the government’s opening brief and appendix for November 9; the nationwide stay continues.",
        "before": "November 9 came only from the government’s motion 63, and the next step had no date.",
        "after": "Add the First Circuit 26-2112 public docket. Current summary, next steps and briefing list November 9 for the opening brief/appendix, with the response 30 days after service and the reply 10 days after that.",
        "sources": [
          {
            "label": "First Circuit 26-2112 public docket · October 9 and October 19 schedule records",
            "href": "https://www.courtlistener.com/docket/74908049/feed/"
          }
        ]
      },
      {
        "id": "targeted-perm-enforcement-and-cloudera",
        "category": "#13 Interagency review · Related PERM enforcement",
        "title": "Added targeted PERM announcement and Cloudera settlement",
        "summary": "Employer-specific actions are listed apart from prior-LCA review and AC29 rulemaking; Cloudera’s 24 months run from its latest withdrawal.",
        "before": "The entry covered the executive order and the review of past LCAs, without the October 8 PERM suspension for named companies or the October 16 Cloudera settlement.",
        "after": "Add the targeted suspension announced at the October 8 White House press conference and DOJ’s Cloudera settlement paragraph 17: withdraw affected pending PERMs, then self-debar for 24 months from the latest withdrawal, with no ETA Form 9089 filings or PERM recruitment ads.",
        "sources": [
          {
            "label": "White House · October 8 press-conference video",
            "href": "https://www.whitehouse.gov/videos/vice-president-jd-vance-holds-press-conference-on-fighting-visa-fraud/"
          },
          {
            "label": "DOJ · October 16 Cloudera settlement announcement",
            "href": "https://www.justice.gov/opa/pr/us-departments-justice-and-labor-secure-settlement-cloudera-enforce-two-year-perm-debarment"
          },
          {
            "label": "Cloudera settlement · paragraph 17",
            "href": "https://www.justice.gov/crt/media/1465571/dl?inline="
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-25",
    "changes": [
      {
        "id": "duration-order64-and-record65-confirmed",
        "category": "#03 D/S litigation",
        "title": "Extension order: motions October 30, replies November 2",
        "summary": "Order 64 moves motions to October 30 and keeps replies due November 2; the nationwide stay continues.",
        "before": "October 23 showed only the ruling and entry 65 titles; the next step had no date and old upcoming deadlines were hidden.",
        "after": "Add order 64 and record-index notice 65. Current next steps and upcoming briefing show the October 30 motion and November 2 reply dates.",
        "sources": [
          {
            "label": "Court entry 64: complete electronic order",
            "href": "https://www.courtlistener.com/docket/74661796/presidents-alliance-on-higher-education-and-immigration-v-united-states/?order_by=desc#entry-64"
          },
          {
            "label": "Record-index filing notice 65",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.65.0.pdf"
          },
          {
            "label": "Second district docket mirror",
            "href": "https://clearinghouse.net/case/48393/"
          }
        ]
      },
      {
        "id": "perm-oira-conclusion-october23",
        "category": "#12 PERM labor certification reform",
        "title": "OIRA concluded review October 23 as Consistent with Change",
        "summary": "Prepublication review is complete; next, DOL publishes the NPRM.",
        "before": "The site showed OIRA review in progress, linking to the September 14 submission.",
        "after": "Lead with conclusion detail rrid=1533011 and mark OIRA complete, awaiting an NPRM. Update summary, next steps, scenario and briefing while keeping the submission history.",
        "sources": [
          {
            "label": "OIRA conclusion detail · 1205-AC29",
            "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1533011"
          },
          {
            "label": "OIRA cross-record RIN search",
            "href": "https://www.reginfo.gov/public/Forward?SearchTarget=RegReview&textfield=1205-AC29"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-23",
    "changes": [
      {
        "id": "duration-october22-extension-request",
        "category": "#03 D/S litigation",
        "title": "Government seeks briefing extensions",
        "summary": "October 22 entry 63 asks for motions on October 30 and replies on November 6; the nationwide stay is unchanged.",
        "before": "Latest procedural document was order 61 of October 16: record October 23, motions October 26, replies November 2.",
        "after": "Add motion 63 to the timeline and briefing; order 61’s deadlines stand until the court rules.",
        "sources": [
          {
            "label": "Government October 22 extension motion · entry 63",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.63.0.pdf"
          }
        ]
      },
      {
        "id": "trine-spring2027-semester-cpt",
        "category": "#05 CPT school record · Trine",
        "title": "Trine adds semester authorizations and renewals from Spring 2027",
        "summary": "New approval each semester even with the same employer; pre-November 16 approvals are not rescinded by this change.",
        "before": "The tracker listed open applications, 2026–27 deadlines and review steps; the page’s next start dates were December 14, 2026 and May 24, 2027, with one-year approvals.",
        "after": "Add semester authorizations, class-date limits, new applications each semester, no automatic extension from renewal requests, and protection for existing approvals. Next available starts become January 11 and June 14, 2027; deadlines are unchanged.",
        "sources": [
          {
            "label": "Trine · CPT Information",
            "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx"
          }
        ]
      },
      {
        "id": "duration-october23-ruling-record-gap",
        "category": "#03 D/S litigation",
        "title": "Add October 23 extension ruling",
        "summary": "The D/S docket adds an extension ruling and notice 65.",
        "before": "Only motion 63 was listed; next steps and the briefing still showed October 26 and November 2 as current deadlines.",
        "after": "Add the October 23 records; the October 26 and November 2 deadline cards are held back until the ruling’s text is available.",
        "sources": [
          {
            "label": "Public court docket feed · October 23 records",
            "href": "https://www.courtlistener.com/docket/74661796/feed/"
          }
        ]
      },
      {
        "id": "cpt-georgia-tech-public-source",
        "category": "#05 CPT school record · Georgia Tech",
        "title": "Add Georgia Tech’s official criteria and form-availability date",
        "summary": "New forms are due by November 16; listed bachelor’s/master’s programs and indispensable doctoral research are eligible categories.",
        "before": "64 evidence entries: 60 public university pages and four community reports; 63 distinct institutions, without Georgia Tech.",
        "after": "65 evidence entries: 61 public pages and four community reports; 64 distinct institutions. List eligible bachelor’s and master’s programs, the doctoral dissertation condition and the agreement requirement; new forms are due by November 16.",
        "sources": [
          {
            "label": "Georgia Tech OIE · CPT",
            "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-21",
    "changes": [
      {
        "id": "duration-october16-summary-judgment-order",
        "category": "#03 D/S fixed admission periods",
        "title": "Add the October 16 summary-judgment schedule",
        "summary": "Order 61 sets the record for October 23, motions for October 26 and replies for November 2; the nationwide stay continues.",
        "before": "Next steps had no fixed date while court treatment of the parties’ proposals was awaited.",
        "after": "The detail, current process, milestones, next steps and 30-day briefing show the three court-ordered deadlines.",
        "sources": [
          {
            "label": "District court October 16 order · entry 61",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.61.0.pdf"
          }
        ]
      },
      {
        "id": "cpt-october19-response-extension",
        "category": "#05 CPT litigation",
        "title": "Government response extended to October 28; November 6 hearing unchanged",
        "summary": "October 19 order 22 extends the government’s response to October 28; the guidance remains in use.",
        "before": "Only the November 6 hearing was listed, without the extended government response date.",
        "after": "The summary, current process, next steps and briefing add the October 28 response deadline.",
        "sources": [
          {
            "label": "Electronic court order 22",
            "href": "https://www.courtlistener.com/docket/74919449/feed/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-october15-20-filings",
        "category": "#02 H-1B surcharge (separate $100,000 case)",
        "title": "Add both parties’ filings and the joint case management statement",
        "summary": "The October 15 opposition, October 19 reply and October 20 joint statement; the September 30 order remains in force.",
        "before": "Latest documents covered the government’s district-stay request and the Ninth Circuit scheduling notice.",
        "after": "Add entries 140, 141 and 142 with sources, moving the filed October 20 statement from next steps to history; the October 27 conference is listed per the September 30 order.",
        "sources": [
          {
            "label": "Plaintiffs’ October 15 opposition · entry 140",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.140.0.pdf"
          },
          {
            "label": "Government October 19 reply · entry 141",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.141.0.pdf"
          },
          {
            "label": "October 20 joint statement · entry 142",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.142.0.pdf"
          }
        ]
      },
      {
        "id": "cpt-adelphi-ncstate-wmu-public-records",
        "category": "#05 CPT school records",
        "title": "Add official Adelphi, NC State and Western Michigan policies",
        "summary": "The list increases from 61 to 64 evidence entries: 60 public university pages and four community reports, covering 63 distinct institutions.",
        "before": "61 evidence entries: 57 public university pages and four community reports; 60 distinct institutions. These three schools were not listed.",
        "after": "Adelphi’s October 15 revision requires curricular necessity and a cooperative agreement; NC State limits CPT to degree requirements or indispensable thesis research; WMU’s October 16 notice tightens CPT from Spring 2027.",
        "sources": [
          {
            "label": "Adelphi · October 15 CPT policy",
            "href": "https://www.adelphi.edu/policies/curricular-practical-training-cpt-policy/"
          },
          {
            "label": "NC State · CPT",
            "href": "https://internationalservices.ncsu.edu/curricular-practical-training/"
          },
          {
            "label": "Western Michigan · October 16 notice",
            "href": "https://wmich.edu/international/immigration/news"
          }
        ]
      },
      {
        "id": "cpt-uic-october16-hearing-notice",
        "category": "#05 CPT school records",
        "title": "UIC notice adds the November 6 hearing",
        "summary": "The notice modified October 16 adds a hearing date; CPT eligibility is unchanged.",
        "before": "The UIC record described litigation and eligibility review without the hearing date.",
        "after": "The record adds the November 6 hearing.",
        "sources": [
          {
            "label": "UIC · notice modified October 16",
            "href": "https://ois.uic.edu/news-stories/sevps-cpt-memos-challenged-in-court/"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-14",
    "changes": [
      {
        "id": "h1b-separate-fee-appeal-26-6667-schedule",
        "category": "#02 H-1B surcharge (separate $100,000 payment litigation)",
        "title": "$100,000 fee case: appeal number and brief dates set",
        "summary": "Ninth Circuit appeal 26-6667: government brief November 6, plaintiffs’ answer December 4.",
        "before": "Only the October 9 appeal and request to pause the district case were listed, without a case number or brief dates.",
        "after": "Add the court’s October 9 schedule (entered in the district docket October 14): appeal 26-6667, government brief November 6, answer December 4, optional reply within 21 days after that. The September 30 order stays in force during the appeal.",
        "sources": [
          {
            "label": "Ninth Circuit appeal number and briefing schedule · district entry 138",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.138.0.pdf"
          }
        ]
      },
      {
        "id": "nonimmigrant-deference-october-14-published",
        "category": "#14 Work-petition renewals",
        "title": "Proposal ending deference to prior approvals published; comments close November 13",
        "summary": "Published October 14 at 91 FR 65119; comments close November 13.",
        "before": "The entry showed a preview due October 14, with the comment period only as “30 days after publication.”",
        "after": "Now shows a published proposal open for comment, links the Federal Register version and lists the November 13 deadline in next steps and the 30-day briefing.",
        "sources": [
          {
            "label": "Federal Register · October 14 NPRM",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20941/removing-deference-to-prior-uscis-determinations-of-eligibility"
          }
        ]
      },
      {
        "id": "ead-auto-extension-october-14-final-rule",
        "category": "#09 EAD renewal extensions",
        "title": "The final rule removing certain EAD renewal extensions is published and effective",
        "summary": "Published October 14 at 91 FR 65306 and effective that day, keeping the 2025 interim rule unchanged; the cutoff is still October 30, 2025.",
        "before": "The entry showed a public final-rule preview scheduled for October 14 publication.",
        "after": "Now shows the final rule effective October 14 and links the published version, noting that automatic extensions ended on October 30, 2025.",
        "sources": [
          {
            "label": "Federal Register · October 14 final rule",
            "href": "https://www.federalregister.gov/documents/2026/10/14/2026-20955/removal-of-automatic-extensions-for-certain-employment-authorization-documents"
          }
        ]
      },
      {
        "id": "cpt-relief-hearing-november-6",
        "category": "#05 CPT guidance",
        "title": "CPT lawsuit hearing set for November 6",
        "summary": "AAU v. DHS (entry 19, October 13) set the hearing on pausing the CPT guidance for November 6 at 3 p.m. ET.",
        "before": "The entry said there was no hearing or reopening date yet.",
        "after": "Status, timeline, next steps, the litigation marker and the 30-day briefing add the November 6 hearing; the guidance still applies.",
        "sources": [
          {
            "label": "AAU v. DHS district docket",
            "href": "https://www.courtlistener.com/docket/74919449/association-of-american-universities-v-us-department-of-homeland/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-ninth-circuit-appeal",
        "category": "#02 H-1B surcharge",
        "title": "$100,000 fee case: government appeals and asks to pause the district case",
        "summary": "In Global Nurse Force, the government appealed the September 30 order to the Ninth Circuit on October 9 and asked to pause the district case; the order stays in force during the appeal. This is unrelated to the $103,265 surcharge proposal.",
        "before": "Developments after September 30 were not yet listed, and the October 20 and 27 dates were shown as scheduled.",
        "after": "Background, timeline and briefing add the appeal and stay motion and note that the October 20 and 27 settings may change.",
        "sources": [
          {
            "label": "Global Nurse Force public docket mirror",
            "href": "https://www.courtlistener.com/docket/71541425/global-nurse-force-v-trump/"
          }
        ]
      },
      {
        "id": "october-14-content-review-corrections",
        "category": "Content review",
        "title": "Policy-by-policy check fixes scope wording and misplaced examples",
        "summary": "All 14 policies were checked against the Federal Register, the executive order, OIRA records and court dockets. Document numbers and dates all match; the fixes below were made.",
        "details": [
          "#13 Executive order: section 3(a) covers layoffs at the LCA, petition, visa and entry stages, so the key point now names all four; the order doesn’t define “similarly situated” workers, so the claim that other departments’ layoffs don’t count was removed.",
          "#07 H-1B classification reform, #11 H-4 EAD and #05 CPT guidance: misplaced examples moved under the impact they illustrate.",
          "“Today/tomorrow” wording was replaced with dates (EAD extensions, H-4 and three school records); the CPT litigation note now talks about guidance rather than a rule."
        ],
        "sources": [
          {
            "label": "Federal Register · Executive Order 14431",
            "href": "https://www.federalregister.gov/documents/2026/09/23/2026-19555/enhancing-program-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-13",
    "changes": [
      {
        "id": "nonimmigrant-deference-october-13-preview",
        "category": "#14 Work-petition renewals",
        "title": "New: preview of the proposal ending I-129 deference to prior approvals",
        "summary": "The 46-page proposal preview (RIN 1615-AD26) was released October 13, due to be published October 14.",
        "before": "AD26 was not tracked; the broader H-1B reform (AD00) was tracked separately.",
        "after": "Adds a separate entry, source and briefing: renewals with the same employer, worker and facts would no longer generally follow the earlier approval.",
        "details": [
          "The preview gives comments 30 days after publication; the exact date comes with the published version."
        ],
        "sources": [
          {
            "label": "Official NPRM preview · FR Doc. 2026-20941",
            "href": "https://public-inspection.federalregister.gov/2026-20941.pdf"
          }
        ]
      },
      {
        "id": "ead-auto-extension-october-13-final-preview",
        "category": "#09 EAD renewal extensions",
        "title": "Add the EAD automatic-extension removal and its final-rule preview",
        "summary": "The final-rule preview keeps the October 30, 2025 interim rule unchanged, due October 14; the extensions ended on October 30, 2025.",
        "before": "AD05 was not shown separately; the H-4 entry tracked only the possible future repeal of eligibility.",
        "after": "A separate entry explains the October 30, 2025 cutoff, eligible earlier renewals and legal exceptions, with a link from the H-4 page.",
        "details": [
          "Some H-4, c9 and other renewals no longer get an automatic extension on the receipt; valid cards and H-4 eligibility are unaffected.",
          "The STEM OPT 180-day extension, legal and TPS exceptions, and E/L spouses’ status-based work each follow their own rules."
        ],
        "sources": [
          {
            "label": "October 30, 2025 interim rule · in effect",
            "href": "https://www.govinfo.gov/content/pkg/FR-2025-10-30/pdf/2025-19702.pdf"
          },
          {
            "label": "October 13 final-rule preview · unchanged adoption",
            "href": "https://public-inspection.federalregister.gov/2026-20955.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-12",
    "changes": [
      {
        "id": "duration-plaintiffs-october-9-plan",
        "category": "#03 D/S litigation",
        "title": "D/S case: plaintiffs ask for a quick ruling striking down the rule",
        "summary": "Entry 60: plaintiffs oppose pausing the district case and ask for an immediate final ruling striking down the rule.",
        "before": "Entry 59, the government’s request, was listed; plaintiffs’ position was not.",
        "after": "The detail page, timeline and 30-day briefing add plaintiffs’ position.",
        "details": [
          "Plaintiffs’ alternative schedule: administrative record October 16, supplemental briefs October 23, replies October 30.",
          "The 21-day period for the appeal brief starts when the appeals court enters its schedule."
        ],
        "sources": [
          {
            "label": "October 9 plaintiffs’ procedural plan · entry 60",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.60.0.pdf"
          }
        ]
      }
    ]
  },
  {
    "date": "2026-10-11",
    "changes": [
      {
        "id": "opt-fee-october-8-nprm",
        "category": "#01 OPT fees",
        "title": "OPT fee proposal: $70,000 first, $30,000 after, paid by schools",
        "summary": "The October 8 proposal sets the amounts, payment before the recommendation, schools’ ability to pass on the cost and transition terms. Rule comments close November 9, PRA comments December 7.",
        "before": "The title used the media-reported single $100,000 fee, and the status stopped at OIRA review.",
        "after": "Now a published proposal open for comment: $70,000 the first time, $30,000 for each OPT after that; schools pay first and can pass on the cost.",
        "details": [
          "Pre-completion, post-completion and STEM OPT are covered; changing employers alone costs nothing.",
          "Fees start 60 days after the final rule is published; anyone who used OPT before but never paid the first fee pays $70,000 first. Existing EADs are unaffected."
        ],
        "sources": [
          {
            "label": "Federal Register · October 8 NPRM",
            "href": "https://www.federalregister.gov/documents/2026/10/08/2026-20660/optional-practical-training-fees"
          }
        ]
      },
      {
        "id": "cpt-associations-october-5-lawsuit",
        "category": "#05 CPT guidance",
        "title": "Add: four higher-education groups sue to pause the CPT guidance",
        "summary": "AAU v. DHS (1:26-cv-14520) was filed October 5 with a request to pause the guidance, and arguments followed October 6; the guidance applies until the court rules.",
        "before": "Only the two SEVP broadcasts and school practice were tracked, not the lawsuit.",
        "after": "The detail page, process copy and briefing add the case and explain that it is separate from the D/S case.",
        "sources": [
          {
            "label": "October 5 complaint",
            "href": "https://www.nafsa.org/sites/default/files/media/document/CPT%20Complaint%20AAU%20v.%20DHS%20.pdf"
          },
          {
            "label": "Preliminary-injunction/stay motion",
            "href": "https://www.aau.edu/uploads/files/general/Motion-for-Preliminary-Injunction-and-Stay-of-Agency-Action-CPT-Case.pdf"
          }
        ]
      },
      {
        "id": "duration-october-conference-and-procedure",
        "category": "#03 D/S litigation",
        "title": "D/S case: October 2 conference held; government files next-step requests",
        "summary": "Entry 56 records the conference; in entry 59 the government asks to pause the district case pending appeal or adopt an alternative schedule.",
        "before": "The October 2 conference was still listed as upcoming, and the docket ended at the September 30 appeal.",
        "after": "The conference moves to history and the October 9 filings are added; the government says it asked to speed up the appeal.",
        "sources": [
          {
            "label": "October 9 government brief · entry 59",
            "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.59.0.pdf"
          },
          {
            "label": "Public docket mirror · entries 56, 59–60",
            "href": "https://clearinghouse.net/case/48393/"
          }
        ]
      },
      {
        "id": "h1b-separate-fee-september-30-order",
        "category": "#02 H-1B fees",
        "title": "Add: September 30 order blocking the separate $100,000 entry fee",
        "summary": "Global Nurse Force order 130 strikes down the collection policy and bars collection under both proclamations until the government goes through public notice and comment.",
        "before": "Background on the $100,000 entry fee ended with the June 8 ruling, July 24 stay denial and September 18 extension.",
        "after": "Adds the September 30 order and the October 20 statement and October 27 conference dates; none of this affects the $103,265 surcharge proposal.",
        "details": [
          "Conference and later dates are listed as set in the September 30 order."
        ],
        "sources": [
          {
            "label": "GovInfo · Global Nurse Force order 130",
            "href": "https://www.govinfo.gov/content/pkg/USCOURTS-cand-4_25-cv-08454/pdf/USCOURTS-cand-4_25-cv-08454-17.pdf"
          }
        ]
      },
      {
        "id": "cpt-four-public-school-additions-october-11",
        "category": "CPT school list",
        "title": "Add official CPT pages for Yale, Oklahoma, UVA and UIC",
        "summary": "Four official-page records added.",
        "before": "57 evidence entries: 53 public university pages and 4 community reports; 56 distinct institutions.",
        "after": "61 evidence entries: 57 public university pages and 4 community reports; 60 distinct institutions.",
        "details": [
          "Yale (October 7): only training every student must do to graduate; Oklahoma (October 8): requests since August 24 still paused.",
          "UVA: degree-required training continues, elective course-credit CPT paused; UIC (October 7): eligibility checked case by case while the lawsuit proceeds."
        ],
        "sources": [
          {
            "label": "Yale OISS · October 7",
            "href": "https://oiss.yale.edu/news/cpt-update-sevp-broadcast-messages-and-pending-litigation"
          },
          {
            "label": "Oklahoma ISS · October 8 page",
            "href": "https://www.ou.edu/globalengagement/iss/curricular-practical-training"
          },
          {
            "label": "UVA ISSP · CPT Update",
            "href": "https://issp.virginia.edu/cpt-update"
          },
          {
            "label": "UIC OIS · October 7",
            "href": "https://ois.uic.edu/news-stories/sevps-cpt-memos-challenged-in-court/"
          }
        ]
      },
      {
        "id": "kansas-degree-required-cpt-page",
        "category": "CPT schools",
        "title": "Kansas now approves degree-required CPT",
        "summary": "ISS took down its notice pausing all requests and now says it will authorize CPT for degree-required internships and practica.",
        "before": "The entry said all CPT requests were paused.",
        "after": "Now records the current degree-required CPT route and how to apply.",
        "sources": [
          {
            "label": "Kansas ISS · F-1 CPT",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          }
        ]
      },
      {
        "id": "nyu-tandon-pause-notice-absent",
        "category": "CPT schools",
        "title": "NYU Tandon Mathematics takes down its old pause notice",
        "summary": "The page now lists general CPT application steps; the department hasn’t announced a reopening date, so check with it before applying.",
        "before": "The entry said the university page expressly paused approvals from September 1.",
        "after": "Now records that the old notice is gone and lists the current steps; this entry covers Tandon Mathematics only.",
        "sources": [
          {
            "label": "NYU Tandon Mathematics · Internships",
            "href": "https://math.nyu.edu/dynamic/sites/tandon/internships/"
          }
        ]
      }
    ]
  },
  {
    date: '2026-10-01',
    changes: [
      {
        id: 'cmu-cpt-official-notice-added',
        category: 'CPT school list',
        title: 'Add CMU’s CPT notice and current application rules',
        summary: 'Adds CMU OIE’s August 27 notice and current CPT page: only internships every student must do to graduate; electives use pre-completion OPT; thesis-related outside work is still under review.',
        before: '56 evidence entries: 52 public university pages and 4 community reports; 55 distinct institutions. CMU was missing.',
        after: '57 evidence entries: 53 public university pages and 4 community reports; 56 distinct institutions. Adds CMU’s official page.',
        details: ['CMU’s CPT page is still being revised; the CSD doctoral page differs from OIE, and OIE governs.'],
        sources: [
          { label: 'CMU OIE · August 27 CPT notice', href: 'https://www.cmu.edu/oie/news-and-events/2025-2026/august/cpt-broadcast-message.html' },
          { label: 'CMU OIE · Current CPT page', href: 'https://www.cmu.edu/oie/employment/f1-students/curricular-practical-training.html' },
          { label: 'CMU CSD · Doctoral CPT resources', href: 'https://www.csd.cs.cmu.edu/academics/doctoral-resources/applying-for-cpt-or-opt' },
        ],
      },
      {
        id: 'duration-government-appeal-september-30',
        category: 'D/S litigation',
        title: 'Government appeals D/S ruling; nationwide stay stays in place',
        summary: 'District entries 53–55 (September 30): the government appealed; First Circuit No. 26-2112. The September 14 nationwide stay stays in place during the appeal.',
        before: 'The litigation timeline ended with the September 14 stay and October 2 conference schedule.',
        after: 'Adds the appeal and case number; the stay status is unchanged.',
        sources: [{ label: 'Public court docket mirror · entries 53–55', href: 'https://www.courtlistener.com/docket/74661796/feed/' }],
      },
      {
        id: 'ucsd-cpt-current-application-process',
        category: 'CPT schools',
        title: 'UC San Diego now lists applications for qualifying CPT programs',
        summary: 'ISEO took down its notice pausing all CPT requests and now lists approved programs and the iServices, department and ISEO review steps.',
        before: 'The school entry still said all F-1 CPT requests were paused.',
        after: 'Now records how qualifying programs apply; unlisted programs can ask their department to request review.',
        sources: [{ label: 'UC San Diego ISEO · F-1 CPT', href: 'https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html' }],
      },
      {
        id: 'northwestern-cpt-september-29-cleanup',
        category: 'CPT schools',
        title: 'Northwestern removes conflicting old wording on September 29',
        summary: 'The OISS page still requires training every student must do to graduate and drops the older “integral to or required” wording from the September 25 page.',
        before: 'The entry warned that older wording remained lower on the same page.',
        after: 'Reflects the September 29 page’s single “required of every student” standard; the old screenshot is kept for comparison.',
        sources: [{ label: 'Northwestern OISS · Curricular Practical Training', href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/' }],
      },
    ],
  },
  {
    date: '2026-09-28',
    changes: [
      {
        id: 'northwestern-cpt-september-25-page',
        category: 'CPT schools',
        title: 'Northwestern publishes its all-student requirement and CPT steps',
        summary: 'The OISS page updated September 25: training must be something every student in the program does to graduate; no extra CPT after that; applications need a cooperative agreement, academic sign-off and a CPT I-20.',
        before: 'The entry relied on the September 3 notice and didn’t describe the current application process.',
        after: 'The entry now states the eligibility and process on the September 25 page and retains the earlier screenshot as history.',
        sources: [{ label: 'Northwestern OISS · Curricular Practical Training', href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/' }],
      },
      {
        id: 'oregon-cpt-current-page-clarification',
        category: 'CPT schools',
        title: 'Oregon CPT page adds DMA projects and revises credit guidance',
        summary: 'The ISSS page adds required DMA culminating projects and says credit is set by program and advisor; the old one-credit minimum has been removed.',
        before: 'The entry listed program-wide requirements and required master’s and doctoral research, without DMA or the current credit guidance.',
        after: 'Adds the current scope and credit guidance; CPT just for elective internship credit is still not allowed.',
        sources: [{ label: 'University of Oregon ISSS · Curricular Practical Training', href: 'https://isss.uoregon.edu/curricular-practical-training-cpt' }],
      },
    ],
  },
  {
    date: '2026-09-27',
    changes: [
      {
        id: 'ucsb-cpt-current-page',
        category: 'CPT schools',
        title: 'UCSB now displays a CPT application process',
        summary: 'The university page explains how to apply and get a CPT I-20 once approved; the earlier pause notice has been taken down.',
        before: 'The entry described issuance as paused since August 17 based on earlier university material and screenshots.',
        after: 'Now describes the current page; older screenshots are kept for comparison.',
        sources: [{ label: 'UCSB OISS · Curricular Practical Training', href: 'https://oiss.ucsb.edu/curricular-practical-training' }],
      },
      {
        id: 'h1b-separate-100k-proclamation-context',
        category: 'H-1B fees',
        title: 'Separate the $100,000 entry fee from the proposed $103,265 surcharge',
        summary: 'On September 18 the White House extended the $100,000 entry fee for some H-1B petitions for people abroad to September 21, 2027. But a district court struck down the collection policy and the First Circuit refused to pause that ruling, so it cannot be collected now. It is separate from the $103,265 surcharge proposal.',
        before: '#02 covered only the $103,265 proposal, without the extension and lawsuits over the other $100,000 fee.',
        after: 'The detail page and 30-day briefing now treat the two separately and link the proclamation and both court orders.',
        sources: [
          { label: 'White House · September 18 proclamation', href: 'https://www.whitehouse.gov/presidential-actions/2026/09/restriction-on-entry-of-certain-nonimmigrant-workers-faad/' },
          { label: 'District of Massachusetts · June 8 order', href: 'https://oag.ca.gov/system/files/attachments/press-docs/H1B%20Order.pdf' },
          { label: 'First Circuit · July 24 order', href: 'https://www.ca1.uscourts.gov/sites/ca1/files/opnfiles/26-1699O-01A.pdf' },
        ],
      },
    ],
  },
  {
    date: '2026-09-26',
    changes: [
      {
        id: 'h1b-fee-comments-closed',
        category: 'Proposed H-1B fee',
        title: '#02 $103,265 surcharge proposal: comments closed',
        summary: 'Comments closed September 24; DHS has not issued a final rule.',
        before: 'Status said “Proposed rule · Comments due September 24”; the deadline was in future steps and the site offered a submit-comment link.',
        after: 'Status says “Proposed rule · Comment period closed”; September 24 is a past milestone, DHS review is next, and the submit-comment link is removed.',
        sources: [{ label: 'Federal Register · 2026-17324', href: 'https://www.federalregister.gov/documents/2026/08/25/2026-17324/fee-for-certain-h-1b-petitions' }],
      },
      {
        id: 'cpt-four-public-notices-added',
        category: 'CPT schools',
        title: 'Add public CPT notices from PLU, IU Global, Rutgers and UCF',
        summary: 'PLU’s September 25 notice limits CPT to graduation-required training. Earlier notices from the other three: most requests paused; clearly qualifying requests continue; only training required of every student.',
        before: '52 evidence entries: 48 public university pages and 4 community reports; 51 distinct institutions.',
        after: '56 evidence entries: 52 public university pages and 4 community reports; 55 distinct institutions. Four official pages added.',
        sources: [
          { label: 'Pacific Lutheran University ISS', href: 'https://www.plu.edu/iss/announcements/' },
          { label: 'Indiana University · IU Global', href: 'https://www.oid.iu.edu/resources/visa-immigration-updates.html' },
          { label: 'Rutgers Global Alerts', href: 'https://global.rutgers.edu/all-alerts' },
          { label: 'UCF Global', href: 'https://global.ucf.edu/immigrationupdates/' },
        ],
      },
    ],
  },
  {
    date: '2026-09-24',
    changes: [
      {
        id: 'cpt-texas-state-added',
        category: 'CPT campuses',
        title: 'Add Texas State’s CPT conditions',
        summary: 'The university says an internship course or credit alone isn’t enough; training must be required by the curriculum. Applications continue; there is no blanket pause.',
        before: '51 evidence entries: 47 public university pages and 4 community reports; 50 distinct institutions.',
        after: '52 evidence entries: 48 public university pages and 4 community reports; 51 distinct institutions.',
        sources: [{ label: 'Texas State University ISSS', href: 'https://www.international.txst.edu/current-f1-students/work-authorization/cpt.html' }],
      },
      {
        id: 'cpt-columbia-hardship-fund',
        category: 'CPT campuses',
        title: 'Columbia updates its CPT response timeline and hardship fund information',
        summary: 'The September 24 university page describes support for affected students and says the Fall 2026 hardship fund opened September 23; CPT approval standards remain unchanged.',
        before: 'The CPT entry described Columbia’s requirement, pause scope and existing authorizations without the hardship fund.',
        after: 'Add the September 24 response timeline and September 23 fund opening; the approval policy is unchanged.',
        sources: [{ label: 'Columbia ISSO · F-1 CPT', href: 'https://isso.columbia.edu/content/f-1-cpt-curricular-practical-training' }],
      },
    ],
  },
{
  "date": "2026-09-23",
  "changes": [
    {
      "id": "duration-cra-senate-calendar",
      "category": "Congress",
      "title": "Resolution to overturn D/S rule placed on the Senate calendar",
      "summary": "S.J.Res.213 was placed on the Senate calendar by petition on September 17 (No. 668); the House version is H.J.Res.215.",
      "before": "The D/S entry recorded only the September 14 introduction, without the resolution number.",
      "after": "Adds both resolution numbers, the September 17 calendar date and GovInfo sources, plus a 30-day briefing item. No vote has been held; the court stay is tracked separately.",
      "sources": [
        {
          "label": "GovInfo · S.J.Res.213 as placed on the calendar",
          "href": "https://www.govinfo.gov/app/details/BILLS-119sjres213pcs"
        },
        {
          "label": "GovInfo · H.J.Res.215",
          "href": "https://www.govinfo.gov/app/details/BILLS-119hjres215ih"
        }
      ]
    },
    {
      "id": "h1b-program-integrity-fr-text-verified",
      "category": "Executive order",
      "title": "#12 Federal Register text matches the White House text",
      "summary": "The Federal Register version (91 FR 60501–60503) matches the White House text apart from formatting, page markers and the signature line.",
      "before": "The number and publication details came from Federal Register search listings.",
      "after": "The source and timeline add the 91 FR pages; the order’s content, status and October 18 deadline are unchanged.",
      "sources": [
        {
          "label": "GovInfo · 2026-19555",
          "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-23/pdf/2026-19555.pdf"
        }
      ]
    },
    {
      "id": "cpt-vanderbilt-stony-brook-uci",
      "category": "CPT campuses",
      "title": "Add Vanderbilt and Stony Brook; update UC Irvine",
      "summary": "Two campus notices added; the UC Irvine page is now a standing policy page with a new thesis/dissertation CPT route.",
      "before": "49 evidence entries: 45 public university pages and 4 community reports; 48 distinct institutions.",
      "after": "51 evidence entries: 47 public university pages and 4 community reports; 50 distinct institutions. UT Dallas, UC Irvine and Washington State have updated check dates.",
      "sources": [
        {
          "label": "Vanderbilt University",
          "href": "https://www.vanderbilt.edu/isss/2026/09/15/updates-to-curricular-practical-training-eligibility/"
        },
        {
          "label": "Stony Brook University",
          "href": "https://www.stonybrook.edu/visa/resources/news-and-events/immigration-policy-updates/cpt-new-guidance.html"
        },
        {
          "label": "UC Irvine",
          "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
        }
      ]
    },
    {
      "id": "h1b-program-integrity-eo-14431",
      "category": "Executive order",
      "title": "#12 now carries its number: Executive Order 14431",
      "summary": "The Federal Register published the September 18 H-1B layoff-review order on September 23 as EO 14431 (FR Doc. 2026-19555).",
      "before": "The document ID read “September 18, 2026 executive order” without a number; sources were the White House text and a forum discussion.",
      "after": "The document ID now reads “Executive Order 14431”, with a September 23 Federal Register milestone and source. The order’s content, status and the October 18 deadline to begin the LCA review are unchanged.",
      "details": [
        "The number and publication details come from Federal Register search listings."
      ],
      "sources": [
        {
          "label": "Federal Register · EO 14431",
          "href": "https://www.federalregister.gov/documents/2026/09/23/2026-19555/enhancing-program-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-22",
  "changes": [
    {
      "id": "cpt-kennesaw-toledo",
      "category": "CPT campuses",
      "title": "Add Kennesaw State and Toledo CPT restrictions",
      "summary": "Both universities’ pages narrow CPT for non-required training.",
      "before": "47 evidence entries: 43 public university pages and 4 community reports; 46 distinct institutions.",
      "after": "49 evidence entries: 45 public university pages and 4 community reports; 48 distinct institutions. Kennesaw State limits CPT to three programs; Toledo has no blanket pause.",
      "sources": [
        {
          "label": "Kennesaw State University",
          "href": "https://campus.kennesaw.edu/current-students/academics/global-education/international-student-scholar-services/f-1/curricular-practical-training.php"
        },
        {
          "label": "University of Toledo",
          "href": "https://www.utoledo.edu/cisp/international/CPT.html"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-20",
  "changes": [
    {
      "id": "duration-cra-introduced",
      "category": "Congress",
      "title": "D/S: add the congressional resolution to overturn the rule",
      "summary": "Adds the senator’s September 14 announcement and resolution text seeking to overturn the D/S rule under the Congressional Review Act (CRA).",
      "before": "The entry tracked the nationwide stay and October 2 conference, without the congressional resolution.",
      "after": "Adds the introduction date, sources and briefing; the resolution needs both chambers and the President to take effect, and is tracked apart from the court stay.",
      "sources": [
        {
          "label": "Senator Durbin announcement",
          "href": "https://www.durbin.senate.gov/newsroom/press-releases/durbin-blumenthal-padilla-whitehouse-jayapal-raskin-introduce-cra-resolution-of-disapproval-regarding-regulation-that-changes-how-international-students-and-journalists-maintain-immigration-status"
        },
        {
          "label": "Joint resolution text",
          "href": "https://www.durbin.senate.gov/download/cra-on-student-visa-rule&download=1"
        }
      ]
    },
    {
      "id": "cpt-wm-rochester-purdue-evidence",
      "category": "CPT schools",
      "title": "Add two campus notices and verify Purdue ISS with a public page",
      "summary": "Add William & Mary’s September 16 and Rochester’s August 28 notices; confirm the earlier Purdue ISS email through its public webpage.",
      "before": "45 evidence entries: 40 public university pages and 5 community screenshots; 44 distinct schools.",
      "after": "47 entries: 43 public university pages and 4 community screenshots; 46 distinct schools. Purdue ECE and ISS remain two records of one institution.",
      "sources": [
        {
          "label": "William & Mary",
          "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/immigration-updates/"
        },
        {
          "label": "University of Rochester",
          "href": "https://www.rochester.edu/provost/important-update-for-international-students-on-cpt/"
        },
        {
          "label": "Purdue ISS · CPT",
          "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-19",
  "changes": [
    {
      "id": "h1b-program-integrity-added",
      "category": "Executive order",
      "title": "Added #12: H-1B layoff-review executive order",
      "summary": "The President signed an order on September 18: agencies must consider employers’ relevant layoffs when reviewing H-1B cases, and DOL must start re-checking past LCAs within 30 days.",
      "before": "The site tracked 11 policies and did not yet include this order.",
      "after": "Added #12, for 12 policies in total. Status: signed, agencies implementing; an executive order has no proposal or comment stage.",
      "details": [
        "The layoffs to be considered must meet three conditions: the employer filing the case, similar jobs, and within the past year or planned. Layoffs become one factor in the review.",
        "October 18 (30 days after signing) is the latest date for DOL to start re-checking past LCAs.",
        "The #02 $103,265 surcharge is a separate DHS document, tracked apart from this order."
      ],
      "sources": [
        {
          "label": "White House · September 18 executive order",
          "href": "https://www.whitehouse.gov/presidential-actions/2026/09/enhancing-program-integrity-and-integrity-and-interagency-coordination-in-the-administration-of-the-h-1b-nonimmigrant-visa-program/"
        }
      ]
    }
  ]
},
  {
    date: '2026-09-17',
    changes: [{
      id: 'perm-modernization-added',
      category: 'Rulemaking',
      title: 'Added #11 PERM reform to the H-1B path',
      summary: 'DOL’s PERM reform proposal (RIN 1205-AC29) went to OIRA for review on September 14, covering recruiting, layoff protections and employer compliance.',
      before: 'The H-1B path did not separately track RIN 1205-AC29; the site contained 10 policies.',
      after: 'Added #11, for 11 policies in total. Status: under OIRA review; details, comment period and start date will come with the proposal.',
      details: ['July 2026 in the rulemaking plan was the original target for the proposal. This is tracked separately from the #06 wage proposal (RIN 1205-AC30).'],
      sources: [
        { label: 'OIRA · RIN 1205-AC29 · September 14', href: 'https://www.reginfo.gov/public/do/eoDetails?rrid=1532863' },
        { label: 'Unified Agenda · PERM reform', href: 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1205-AC29' },
      ],
    }, {
      id: 'perm-modernization-directions',
      category: 'Content',
      title: 'PERM entry: clearer Chinese copy and five practitioner expectations',
      summary: 'Rewrote the #11 Chinese copy in plainer language and added five expected recruitment changes, plus the August 4 Justice Department settlement that already reflects several of them.',
      before: 'The entry said only that recruitment and recordkeeping requirements might tighten, without listing possible channel changes or the DOJ settlement.',
      after: 'Added “five changes practitioners expect”: dropping the mandatory newspaper ad, moving to modern channels and cutting radio and television, ending mailed-resume requirements, posting roles on the company careers page, and accepting applications through the ATS. The page labels all five as expectations, not published terms.',
      details: [
        'On August 4, 2026, the Justice Department reached a $3.2 million PERM discrimination settlement with OpenAI requiring it to post roles on its public careers site and accept electronic applications; DOJ also found that paper-mail-only applications and late-night radio ads discouraged U.S. workers. That matches several of the expected directions.',
        'The rule remains in OIRA prepublication review; none of the five expectations is in effect, and the NPRM text will control.',
      ],
      sources: [
        { label: 'Justice Department · OpenAI PERM settlement (August 4, 2026)', href: 'https://www.justice.gov/opa/pr/civil-rights-division-secures-settlement-openai-discriminating-against-us-workers' },
        { label: 'OIRA · RIN 1205-AC29 · September 14', href: 'https://www.reginfo.gov/public/do/eoDetails?rrid=1532863' },
        { label: 'Unified Agenda · PERM reform', href: 'https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1205-AC29' },
      ],
    }, {
      id: 'ut-dallas-cpt-catalog-requirement',
      category: 'CPT schools',
      title: 'UT Dallas now approves only catalog-required internship courses',
      summary: 'ISSO published a new notice on September 17 that supersedes its August 25 “no changes” post. Under SEVP’s elective-course clarification, only students whose degree catalog lists an internship course requirement can be approved for CPT, with no case-by-case exceptions.',
      before: 'The entry said “process unchanged as of August 25.”',
      after: 'Changed to “from September 17, only catalog-required internship courses are approved.” Students without that catalog requirement cannot be approved; graduate students who must complete research off campus for a thesis or dissertation may use Academic CPT.',
      details: ['This audit also updated the UC Irvine entry from “Course Credit CPT paused since August 17” to the newer September 14 three-condition test shown at the top of the page: a degree requirement, required of all students in the program, and a cooperative agreement between the school and the employer.'],
      sources: [
        { label: 'UT Dallas ISSO · September 17 CPT policy notice', href: 'https://isso.utdallas.edu/2026/09/17/update-on-cpt-policy-sevp-broadcast/' },
        { label: 'UC Irvine International Center · CPT page', href: 'https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/' },
      ],
    }],
  },
{
  "date": "2026-09-16",
  "changes": [
    {
      "id": "cpt-bryn-mawr-buffalo-dearborn",
      "category": "CPT schools",
      "title": "Add CPT notices from Bryn Mawr, Buffalo and Michigan–Dearborn",
      "summary": "Bryn Mawr announced a new optional-CPT pause on September 15; add Buffalo’s degree-required exception and Dearborn’s two eligible MS programs.",
      "before": "37 public university entries and 5 community entries: 42 records covering 41 distinct institutions/campuses.",
      "after": "40 public university entries and 5 community entries: 45 records covering 44 distinct institutions/campuses. The two Purdue office/department records still count as one institution.",
      "details": [
        "Buffalo and Dearborn let approved Fall 2026 CPT continue. Dearborn opens only the Applied Behavior Analysis and Clinical Health Psychology MS programs; this entry covers the Dearborn campus only.",
        "Berkeley says the CPT guidance and the D/S rule run separately: the D/S rule is stayed, and optional CPT remains paused."
      ],
      "sources": [
        {
          "label": "Bryn Mawr · 9/15",
          "href": "https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements"
        },
        {
          "label": "University at Buffalo · CPT FAQ",
          "href": "https://www.buffalo.edu/international-student-services/immigration-visa/f-1-student/curricular-practical-training--cpt-/cpt-policy-change---faqs.html"
        },
        {
          "label": "Michigan–Dearborn · OIA",
          "href": "https://umdearborn.edu/office-international-affairs/important-updates"
        },
        {
          "label": "UC Berkeley · CPT",
          "href": "https://internationaloffice.berkeley.edu/students/employment/cpt"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-14",
  "changes": [
    {
      "id": "duration-nationwide-stay",
      "category": "03 · D/S",
      "title": "Court pauses the D/S rule nationwide; September 15 start date off",
      "summary": "At 4:55 p.m. ET the court issued a preliminary injunction postponing the entire rule nationwide and barring DHS/ICE from enforcing it.",
      "before": "A ruling was pending after the September 3 hearing; without a stay, the rule would start September 15.",
      "after": "The nationwide pause lasts until the court orders otherwise or rules on the merits; the rule has not been permanently struck down and has no new start date. A status conference is set for October 2 at noon in Courtroom 1, Boston.",
      "details": [
        "The opinion (entry 50, pp. 46–48) says the pause applies nationwide, not just to the schools that sued; order 51, paragraphs 2–5, sets its scope and length.",
        "Plaintiffs’ request to strike down the rule outright was denied, but they may ask again. The August CPT guidance is a separate document and is not affected."
      ],
      "sources": [
        {
          "label": "September 14 injunction · entry 51",
          "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.51.0.pdf"
        },
        {
          "label": "September 14 opinion · entry 50",
          "href": "https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.50.0.pdf"
        },
        {
          "label": "Docket entry 52 · status conference",
          "href": "https://www.courtlistener.com/docket/74661796/feed/"
        }
      ]
    },
    {
      "id": "cpt-uw-followup-wsu",
      "category": "CPT schools",
      "title": "Add UW follow-up requirements and WSU Spring 2027 full-time CPT restriction",
      "summary": "UW’s September 8 notice dismisses pending non-required autumn CPT. WSU’s August 7 notice is added; it is the university’s own plan and predates the August SEVP guidance.",
      "before": "UW recorded only a pause on new requests; 36 public university entries plus 5 community entries, 41 entries covering 40 distinct schools.",
      "after": "UW now specifies pending-request treatment and adviser attestation. Adding WSU yields 37 public entries plus 5 community entries, 42 entries covering 41 distinct schools.",
      "details": [
        "WSU restricts full-time CPT during the school year from Spring 2027, except curriculum-required internships; summer and part-time CPT are not affected.",
        "This is WSU’s own policy, not a federal one."
      ],
      "sources": [
        {
          "label": "UW · September 8 follow-up",
          "href": "https://iss.washington.edu/follow-up-on-cpt-policy/"
        },
        {
          "label": "WSU · August 7 notice",
          "href": "https://ip.wsu.edu/august-7th-2026-special-immigration-advisory/"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-13",
  "changes": [
    {
      "id": "cpt-bc-jhu",
      "category": "CPT schools",
      "title": "Add Boston College and Johns Hopkins university CPT notices",
      "summary": "BC pauses off-campus CPT not required of every student; JHU processes new and pending requests only for degree-required training consistent with SEVP memos.",
      "before": "34 public university evidence entries and 5 community entries: 39 entries across 38 distinct schools.",
      "after": "41 entries (36 public university pages, 5 community entries) across 40 schools. Older elective wording lower on the JHU page is superseded by its notice.",
      "sources": [
        {
          "label": "Boston College OISS · September 9",
          "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/maintain/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html"
        },
        {
          "label": "Johns Hopkins OIS · CPT",
          "href": "https://ois.jhu.edu/students/current-f-1-students/f-1-training-and-employment/curricular-practical-training/"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-12",
  "changes": [
{
  "id": "duration-hearing-transcript",
  "category": "Litigation",
  "title": "Add the D/S hearing transcript and the September 14 target",
  "summary": "Transcript page 70: the judge hoped to decide by September 14 and mentioned possibly issuing a short temporary restraining order first.",
  "before": "The entry said only that the matter was under advisement after September 3, without the transcript or timing.",
  "after": "Adds the NAFSA-hosted official transcript, the September 14 target and the possible short restraining order, with the judge’s questions and the government’s answers attributed.",
  "sources": [
    {
      "label": "Official September 3 hearing transcript · p. 70",
      "href": "https://www.nafsa.org/sites/default/files/media/document/PI%20Hearing%20Court%20Transcript.pdf#page=70"
    }
  ]
},
{
  "id": "opt-oira-completed",
  "category": "Rulemaking",
  "title": "OPT fee rule cleared OIRA review September 11",
  "summary": "OIRA’s conclusion was Consistent with Change (cleared after changes); the proposal had not been published.",
  "before": "The site showed pending OIRA review using the older review record.",
  "after": "Now shows review finished with changes on September 11. The amount, who pays, coverage and exemptions will come with the proposal.",
  "sources": [
    {
      "label": "OIRA · RIN 1653-AB01",
      "href": "https://www.reginfo.gov/public/do/eoDetails?rrid=1506461"
    }
  ]
},
{
  "id": "comment-direction-review",
  "category": "Public comments",
  "title": "Comment statistics for four policies now sorted by support for or opposition to tightening",
  "summary": "The same 800 sampled comments were re-reviewed: any comment that supports or opposes tightening now counts on that side, without needing to mention specific provisions. 123 classifications changed.",
  "before": "Proposal-specific counts (oppose / support / conditional or mixed / unclear): H-1B 110/49/11/30; grace period 150/30/12/8; wages 120/35/18/27; I-765 152/1/1/46.",
  "after": "Directional counts (oppose tightening / support tightening / conditional or mixed / unclear): H-1B 110/83/1/6; grace period 156/32/6/6; wages 119/67/2/12; I-765 195/1/0/4.",
  "details": [
    "Calls for tighter restrictions or visa abolition count as support for tightening; defending lawful work access counts as opposition.",
    "Sample IDs, random seeds and sampling times are unchanged; comments whose text or attachments could not be read are marked individually."
  ],
  "sources": [
    {
      "label": "Regulations.gov · H-1B hiring comment 3552",
      "href": "https://www.regulations.gov/comment/USCIS-2026-0298-3552"
    },
    {
      "label": "Regulations.gov · I-765 work-access comment 4483",
      "href": "https://www.regulations.gov/comment/USCIS-2026-0067-4483"
    }
  ]
},
{
  "id": "jmu-cpt-pause",
  "category": "CPT school list",
  "title": "Add JMU public CPT pause notice",
  "summary": "JMU pauses decisions on new and pending CPT requests while reviewing programs and processes.",
  "before": "38 evidence entries: 33 public university sources and 5 community reports; 37 institutions or separate campuses.",
  "after": "39 evidence entries: 34 public university sources and 5 community reports; 38 institutions or separate campuses.",
  "details": [
    "The page is dated September 10; the CPT section is headed August 2026.",
    "The notice gives no reopening date."
  ],
  "sources": [
    {
      "label": "JMU · Immigration Announcements",
      "href": "https://www.jmu.edu/global/isss/announcements.shtml"
    }
  ]
},
    {
      "id": "grace-nprm-published",
      "category": "Rulemaking",
      "title": "Proposal to end the 60-day grace period published",
      "summary": "The proposal was published September 11; comments close before midnight ET on November 10.",
      "before": "September 10 preview, with publication scheduled September 11 and exact comment deadline unconfirmed.",
      "after": "Published September 11 at 91 FR 57807; comments open until November 10, 2026. The current grace period still applies.",
      "sources": [
        {
          "label": "Federal Register · 91 FR 57807",
          "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-11/pdf/2026-18631.pdf"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-10",
  "changes": [
{
  "id": "h1b-fee-table13-correction",
  "category": "Rulemaking",
  "title": "Correction issued for the H-1B surcharge proposal",
  "summary": "The September 10 correction replaced the historical filing counts in Table 13; the $103,265 amount, scope and September 24 deadline are unchanged.",
  "sources": [
    {
      "label": "Federal Register C1-2026-17324",
      "href": "https://www.govinfo.gov/content/pkg/FR-2026-09-10/pdf/C1-2026-17324.pdf"
    }
  ]
},
{
  "id": "penn-resumption-georgetown-cpt",
  "category": "CPT school evidence",
  "title": "Penn conditionally resumes CPT processing; add Georgetown guidance",
  "summary": "Penn’s September 10 top notice resumes eligible requests; Georgetown’s September 9 update excludes elective internships.",
  "before": "Penn was listed as pausing decisions on new and pending requests; 37 entries (32 public, 5 community) covered 36 institutions or separate campuses.",
  "after": "Penn now conditionally resumes processing under current curriculum rules. With Georgetown, 38 entries (33 public, 5 community) cover 37 schools or campuses.",
  "details": [
    "Penn requires department confirmation, an employer cooperative agreement and a new I-20.",
    "Georgetown has contacted pending applicants and students with fall authorization about impacts and options."
  ],
  "sources": [
    {
      "label": "Penn ISSS · September 10",
      "href": "https://global.upenn.edu/isss/cpt/"
    },
    {
      "label": "Georgetown OGS · September 9",
      "href": "https://internationalservices.georgetown.edu/immigration-updates/"
    }
  ]
},
    {
      "id": "grace-period-nprm-preview",
      "category": "Rulemaking",
      "title": "Proposal to end the 60-day grace period previewed",
      "summary": "#08: the preview lists eight work-visa types and their families.",
      "before": "OIRA review complete; public proposal and publication date pending.",
      "after": "Previewed September 10, due to be published September 11. It would end the grace period of up to 60 days for E-1, E-2, E-3, H-1B, H-1B1, L-1, O-1 and TN workers and their families after a job ends early. Comments run 60 days after publication. People with another lawful status are not affected.",
      "sources": [
        {
          "label": "Federal Register 2026-18631",
          "href": "https://public-inspection.federalregister.gov/2026-18631.pdf"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-09",
  "changes": [
{
  "id": "penn-neu-cpt-public-sources",
  "category": "CPT school evidence",
  "title": "Add Penn’s approval pause and Northeastern COE master’s placement limit",
  "summary": "Two records added from official pages. Penn’s notice is dated August 27 on a page updated August 31; the NEU rule has no publication date.",
  "before": "35 entries: 30 public university sources and 5 community records, covering 34 distinct institutions or separate campuses. Penn and Northeastern were not listed.",
  "after": "37 entries: 32 public university sources and 5 community records, covering 36 distinct institutions or separate campuses. Penn pauses decisions on new and pending requests; Northeastern COE master’s students are limited to one co-op/internship, up to eight months.",
  "details": [
    "Penn’s existing CPT approvals are not affected by the pause.",
    "The NEU entry applies to College of Engineering master’s students only."
  ],
  "sources": [
    {
      "label": "Penn ISSS CPT",
      "href": "https://global.upenn.edu/isss/cpt/"
    },
    {
      "label": "Northeastern COE graduate co-op FAQ",
      "href": "https://coe.northeastern.edu/academics-experiential-learning/co-op-experiential-learning/co-op/graduate-co-op/co-op-faqs/"
    }
  ]
},
    {
      "id": "ucla-cpt-public-source",
      "category": "CPT school evidence",
      "title": "UCLA now backed by an official notice",
      "summary": "The Dashew Center published a September 8 notice covering research cases, existing approvals and cooperative agreements. The school count is unchanged.",
      "before": "UCLA relied on an email screenshot describing a pause on non-degree-required course-credit and support-letter CPT. The 35 entries comprised 29 public university sources and 6 community records.",
      "after": "UCLA now has a public source: non-degree-required course-credit and support-letter CPT is suspended; degree-required CPT continues. The 35 entries now comprise 30 public university sources and 5 community records, still covering 34 distinct institutions or separate campuses.",
      "details": [
        "Dissertation, thesis, research, or capstone training must be a program-wide requirement listed in the UCLA General Catalog.",
        "CPT approved with an I-20 issued before August 12 is unaffected. All CPT applications require a department-employer cooperative agreement."
      ],
      "sources": [
        {
          "label": "UCLA Dashew Center · September 8 notice",
          "href": "https://internationalcenter.ucla.edu/September8message"
        },
        {
          "label": "UCLA Dashew Center Messages",
          "href": "https://internationalcenter.ucla.edu/dashew-center-messages"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-08",
  "changes": [
    {
      "id": "northwestern-cpt-september3-policy",
      "category": "CPT school tracker",
      "title": "Northwestern: no CPT unless every student must do it",
      "summary": "The September 3 notice linked from the CPT page says the school cannot approve training not required of every student unless SEVP changes its guidance.",
      "before": "CPT not required for every student was on hold during the university review.",
      "after": "Northwestern cannot approve experiential learning that is not required for every student unless SEVP guidance changes; OISS is working with programs to determine eligibility.",
      "sources": [
        {
          "label": "Northwestern OISS CPT webpage",
          "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/"
        },
        {
          "label": "Northwestern OISS September 3 notice",
          "href": "https://mailchi.mp/37923185e320/international-student-newsletter-month-day-5100682"
        }
      ]
    }
  ]
},
{
  "date": "2026-09-07",
  "changes": [
    {
      "id": "gmu-cpt-public-source",
      "category": "CPT SCHOOL LIST",
      "title": "Add George Mason’s public CPT notice; evidence entries increase to 35",
      "summary": "OIPS’s policy-review notice pauses Fall 2026 CPT unless the training is shown to be required of every student in the program to graduate.",
      "before": "34 evidence entries: 28 public university webpages and 6 community records, covering 33 distinct institutions or separate campuses. George Mason was not listed.",
      "after": "35 evidence entries: 29 public university pages and 6 community records, covering 34 distinct schools or campuses. George Mason added.",
      "details": [
        "An elective, or an internship that is only one of several ways to graduate, does not qualify.",
        "Purdue ECE and university-level ISS count as one institution; UMD College Park and UMBC remain separate campuses."
      ],
      "sources": [
        {
          "label": "George Mason OIPS: Important CPT Policy Review",
          "href": "https://oips.gmu.edu/current-immigration-information/"
        }
      ]
    },
    {
      "id": "purdue-ece-research-scope-clarification",
      "category": "CPT EVIDENCE SUMMARY CORRECTION",
      "title": "Purdue ECE summary restores “ask ISS about thesis research”",
      "summary": "The email’s last paragraph tells students to ask ISS about work needed for thesis research; the earlier summary left this out.",
      "before": "A department email screenshot said it would not sign CPT this semester.",
      "after": "Department email screenshot: no non-required internship/co-op CPT this semester; ask ISS about thesis research work. This is the ECE department’s position.",
      "sources": [
        {
          "label": "Original Purdue ECE email screenshot (final paragraph)",
          "href": "/cpt-evidence/cpt_purdue.jpeg"
        }
      ]
    },
    {
      "id": "duration-status-academic-restrictions-clarification",
      "category": "Policy clarification",
      "title": "#03 Explains OPT after leaving a PhD and limits on another degree",
      "summary": "The earlier example didn’t explain how the rule affects OPT after leaving a PhD with a master’s, or that the same-or-lower-level limit counts only degrees earned after the rule starts. Both are now explained using the final rule and Rice’s guidance.",
      "before": "After a PhD exit with a master’s, “check OPT eligibility”; completing a U.S. F-1 degree generally barred another same/lower-level program.",
      "after": "The rule bars switching degree level mid-program. Rice explains that it can award the master’s but cannot change the doctoral SEVIS record, so the master’s cannot be used for OPT. Degrees earned before the rule starts don’t count toward the same-or-lower-level limit.",
      "sources": [
        {
          "label": "2026 final rule",
          "href": "https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant"
        },
        {
          "label": "Rice guidance on PhD exit and degree restrictions",
          "href": "https://oiss.rice.edu/dhs-final-rule-elimination-duration-status-new-academic-mobility-restrictions"
        }
      ]
    }
  ]
},
  {
    "date": "2026-09-06",
    "changes": [
      {
        "id": "cpt-broadcast-august12-correction",
        "category": "POLICY CORRECTION",
        "title": "#05 Corrects when the CPT guidance started",
        "summary": "Page 2 of the August 12 broadcast already set the “required of every student to graduate” standard; the September 1 log credited it only to August 24, which is now corrected. The August 24 FAQ explained electives, U.S. students and cooperative agreements.",
        "before": "August 12 was described only as a compliance reminder; the narrower “integral” standard and school responses were dated from August 24.",
        "after": "August 12 already required CPT to be indispensable to the degree and required of every student; August 24 explained further. School responses now date from after August 12.",
        "sources": [
          {
            "label": "SEVP August 12 Broadcast, page 2",
            "href": "https://www.ice.gov/doclib/sevis/pdf/bcm260801.pdf"
          },
          {
            "label": "SEVP August 24 Broadcast preserved by MIT",
            "href": "https://iso.mit.edu/wp-content/uploads/2026/08/2026_0824_SEVP_BroadcastMessage2608-02_CPT_Guidance.pdf"
          }
        ]
      },
      {
        "id": "cpt-school-records-2026-09-06",
        "category": "CPT SCHOOL LIST",
        "title": "Public CPT records added for nine institutions",
        "summary": "Adds Utah, Delaware, UC San Diego, UMBC, GWU, CU Boulder, UW–Milwaukee, Oregon and Kansas. With UCI moving to an official page, the list grows from 25 to 34 records covering 33 schools. Dates shown are each school’s original notice date.",
        "before": "25 records · 18 university webpages / 7 email screenshots; 24 distinct institutions.",
        "after": "34 records · 28 university webpages / 6 email screenshots; 33 distinct institutions.",
        "details": [
          "University of Utah: from September 3, new optional CPT (not required of every student) is paused. Requests can still be submitted in UAtlas but won’t be approved until review ends. Existing CPT continues under the employer, location and dates on the current I-20.",
          "University of Delaware: the September 2 notice says CGPS paused optional CPT. Students can still submit requests, but no new optional CPT will be issued until review ends, and processing may slow.",
          "UC San Diego: the ISEO page pauses all CPT requests in iServices. Page 12 of the September 2 presentation plans to reopen in mid-September and requires the department to confirm the internship is required.",
          "University of Maryland, Baltimore County: the September 4 OISS update limits pending and new requests to training required of every student in the program; Fall 2026 CPT already issued will not be revoked. This entry covers UMBC.",
          "George Washington University: the September 2 ISO notice stops new CPT not required of every student in the degree program; existing CPT continues under the current I-20.",
          "University of Colorado Boulder: the August 31 update approves only listed programs where training is required for the degree or major; a minor doesn’t count, and elective internship credit alone isn’t enough. Approved Fall 2026 CPT is unaffected.",
          "University of Wisconsin-Milwaukee: since August 24, only training clearly required of every student in the program; CPT approved before August 24 stays valid until it ends.",
          "University of Oregon: no more CPT just for elective internship credit. The new policy requires training to be an essential part of the curriculum and degree; the page lists program-wide requirements and work needed for a required master’s thesis or final project or a dissertation, with detailed faculty documentation for research.",
          "University of Kansas: ISS’s August 2026 update pauses all CPT requests while it works out which cases can still be approved."
        ],
        "sources": [
          {
            "label": "University of Utah CPT",
            "href": "https://www.isss.utah.edu/news/posts/2026/cpt-broadcast-message-update.php"
          },
          {
            "label": "University of Delaware CPT",
            "href": "https://www.udel.edu/academics/global/isss/announcements/"
          },
          {
            "label": "UC San Diego CPT",
            "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html"
          },
          {
            "label": "UC San Diego September 2 presentation, page 12",
            "href": "https://iseo.ucsd.edu/_files/student-services/working-in-us/Students_Understanding_CPT_9_2_26.pdf"
          },
          {
            "label": "University of Maryland, Baltimore County CPT",
            "href": "https://isss.umbc.edu/updates/"
          },
          {
            "label": "George Washington University CPT",
            "href": "https://internationalservices.gwu.edu/updated-guidance-curricular-practical-training-cpt"
          },
          {
            "label": "University of Colorado Boulder CPT",
            "href": "https://www.colorado.edu/isss/2026/08/20/change-cpt-authorization-policy-faqs"
          },
          {
            "label": "University of Wisconsin-Milwaukee CPT",
            "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/"
          },
          {
            "label": "University of Oregon CPT",
            "href": "https://isss.uoregon.edu/curricular-practical-training-cpt"
          },
          {
            "label": "University of Kansas CPT",
            "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training"
          }
        ]
      },
      {
        "id": "uci-cpt-public-source",
        "category": "CPT SCHOOL LIST",
        "title": "UCI upgraded to university-webpage evidence",
        "summary": "The International Center public CPT page confirms an August 17 pause in Course Credit CPT. UCI moves to the university-webpage group and retains its original email screenshot.",
        "before": "Email screenshot only: Course Credit CPT paused; mandatory graduation requirements continued.",
        "after": "A public page supports an August 17 Course Credit CPT pause. Degree Requirement CPT must be documented as a graduation requirement in the UCI catalog.",
        "sources": [
          {
            "label": "UCI International Center CPT page",
            "href": "https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/"
          }
        ]
      },
      {
        "id": "columbia-cpt-scope",
        "category": "CPT SCHOOL LIST",
        "title": "Columbia clarifies the pause and existing authorizations",
        "summary": "The ISSO CPT page supplies the specific pause scope and treatment of authorizations approved before August 24.",
        "before": "CPT authorizations and requests under review; ISSO would contact affected students.",
        "after": "Only CPT integral to the curriculum, required for all students, and supported by a cooperative agreement is approved. Other cases are paused; pre-August 24 approvals will not be rescinded.",
        "sources": [
          {
            "label": "Columbia ISSO CPT page",
            "href": "https://isso.columbia.edu/content/f-1-cpt-curricular-practical-training"
          }
        ]
      }
    ]
  },
  {
    date: '2026-09-05',
    changes: [
      {
        id: 'cpt-school-records-2026-09-05',
        category: 'CPT SCHOOL LIST',
        title: 'Add USC and Alabama; fix how records are counted',
        summary:
          'USC and the University of Alabama bring the list from 23 to 25 records; with UCSB and NYU moving to official pages, official-page records rise from 14 to 18 and email screenshots fall from 9 to 7. Separate notices from one school used to be counted as separate schools; the count is now by school/department record.',
        before: '23 schools · 14 university webpages / 9 screenshot, email, or forum reports',
        after: '25 school/department records · 18 university webpages / 7 email screenshots; 24 distinct institutions',
        details: [
          'USC: its August 25 notice approves only graduation-required CPT from August 24; Fall 2026 CPT issued before August 24 will not be revoked.',
          'University of Alabama: its August 31 notice requires departments to show, with catalog evidence, that training is required of every student in the program or track, or needed to finish a thesis.',
          'Purdue ECE and Purdue ISS are two records for one school. Earlier logs called the record count a school count; this corrects it.',
        ],
        sources: [
          { label: 'USC OIS August 25 CPT notice', href: 'https://ois.usc.edu/important-update-regarding-curricular-practical-training/' },
          { label: 'University of Alabama August 31 CPT notice', href: 'https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/' },
          { label: 'Purdue ECE email screenshot', href: '/cpt-evidence/cpt_purdue.jpeg' },
          { label: 'Purdue ISS email screenshot', href: '/cpt-evidence/cpt_purdue_iss.jpeg' },
        ],
      },
      {
        id: 'nyu-tandon-math-cpt-public-source',
        category: 'CPT SCHOOL LIST',
        title: 'NYU Tandon Mathematics now backed by a department page',
        summary:
          'The NYU Tandon Mathematics internship page says international-student CPT approvals have been paused since September 1. The earlier forum report is replaced by the department page, covering the department’s undergraduate and graduate students.',
        before: 'New York University: an August 31 forum report said CPT was paused, without an official page yet.',
        after: 'New York University (Tandon Mathematics): the department page confirms a September 1 approval pause, covering that department only.',
        sources: [
          { label: 'NYU Tandon mathematics internship policies', href: 'https://math.nyu.edu/dynamic/sites/tandon/internships/' },
        ],
      },
      {
        id: 'ucsb-cpt-public-source',
        category: 'CPT SCHOOL LIST',
        title: 'UCSB now backed by an official page',
        summary:
          'The public UCSB OISS CPT page says CPT issuance has been paused since August 17 while the office consults legal counsel. The entry moves to the university-webpage group and retains both email screenshots.',
        before: 'Email screenshots only: new CPT that was not degree-required was paused, while existing authorizations were unaffected.',
        after: 'A public notice confirms CPT issuance paused since August 17, without separating categories.',
        sources: [
          { label: 'UCSB OISS CPT page', href: 'https://oiss.ucsb.edu/curricular-practical-training' },
        ],
      },
    ],
  },
  {
    date: '2026-09-04',
    changes: [
      {
        id: 'mit-cpt-public-source',
        category: 'CPT SCHOOL LIST',
        title: 'MIT now backed by an official page',
        summary:
          'The MIT International Students Office CPT page says new requests received or pending on August 24 for training not required of every student are paused, and that it will contact students who already have Fall 2026 CPT. MIT moves from the email-screenshot group to the official-page group.',
        before: '23 schools · 13 official pages / 10 screenshot, email or forum reports; MIT had only a notice screenshot.',
        after: '23 schools · 14 official pages / 9 screenshot, email or forum reports; MIT is now backed by an official page.',
        sources: [
          {
            label: 'MIT International Students Office CPT page',
            href: 'https://iso.mit.edu/employment/f-1-curricular-practical-training/',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-03',
    changes: [
      {
        id: 'duration-hearing-under-advisement',
        category: 'LITIGATION',
        title: 'D/S hearing held; matter taken under advisement',
        summary:
          'Docket entry 47 confirms the September 3 injunction hearing took place. After arguments, the court took the matter under advisement: it did not rule from the bench and will decide later in a written order.',
        before: 'The preliminary-injunction hearing was set for 11:00 a.m. on September 3.',
        after: 'The hearing was held and arguments finished; the matter is under advisement.',
        details: [
          'The rule is not paused yet.',
          'Unless the court pauses it first, the rule takes effect as planned on September 15.',
        ],
        sources: [
          {
            label: 'Docket entry 47 electronic clerk’s notes (CourtListener/RECAP)',
            href: 'https://www.courtlistener.com/docket/74661796/feed/',
          },
        ],
      },
      {
        id: 'duration-government-opposition',
        category: 'LITIGATION',
        title: 'D/S case: government files its opposition',
        summary:
          'On September 2 the government asked to exceed the page limit and attached its opposition (Exhibit A): it asks the court to deny an APA § 705 stay, a preliminary injunction and any judgment before the administrative record is filed, and argues relief should cover only the plaintiffs. The September 3 hearing and September 15 start date stay as scheduled.',
        before: 'The government response was due September 2; the injunction request was awaiting that response.',
        after: 'The government attached its proposed opposition to its September 2 page-limit motion; the court has not ruled.',
        details: [
          'The government says students still studying when the four-year cap arrives can apply to extend their stay.',
          'It calls the enrollment losses, compliance costs and program changes the plaintiffs describe speculative or purely economic, not irreparable harm.',
          'It opposes nationwide relief and argues that any remedy should be limited to the plaintiffs and their members.',
        ],
        sources: [
          {
            label: 'Government’s September 2 proposed opposition exhibit (57-page PDF)',
            href: 'https://storage.courtlistener.com/recap/gov.uscourts.mad.305059/gov.uscourts.mad.305059.46.1.pdf',
          },
          {
            label: 'Docket summary',
            href: 'https://clearinghouse.net/case/48393/',
          },
        ],
      },
      {
        id: 'cpt-school-evidence-2026-09-03',
        category: 'CPT SCHOOL LIST',
        title: 'School list grows to 23; 13 backed by official pages',
        summary:
          'The list grows from 21 to 23 schools; schools backed by official pages rise from 11 to 13, with 10 still relying on screenshots, emails or forum posts. Adds the University of Maryland, College Park and Trine University.',
        before: '21 schools · 11 university webpages / 10 screenshot, email, or forum reports',
        after: '23 schools · 13 university webpages / 10 screenshot, email, or forum reports',
        details: [
          'The University of Maryland, College Park stated on September 2 that unapproved CPT outside a program-wide requirement, required course, or thesis or dissertation research requirement is paused; previously authorized CPT may continue.',
          'Trine University’s graduate CPT page still lists 2026–27 deadlines and says applications stay open and are reviewed in order received; it doesn’t mention the August 24 guidance.',
        ],
        sources: [
          {
            label: 'University of Maryland, College Park CPT page',
            href: 'https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt',
          },
          {
            label: 'Trine University CPT page',
            href: 'https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-02',
    changes: [
      {
        id: 'uc-berkeley-cpt-criteria',
        category: 'CPT SCHOOL LIST',
        title: 'UC Berkeley spells out thesis CPT conditions',
        summary:
          'The university CPT page now states the narrow thesis and dissertation criteria explicitly: only thesis-track master’s or doctoral students who have Advanced to Candidacy may apply, and the practical training must be necessary to complete the thesis or dissertation, not reasonably replaceable by another research or data-collection method, and documented by the faculty adviser. Course Credit CPT remains paused.',
        before: 'Course-credit CPT is paused; degree-required and thesis/dissertation-required CPT continue.',
        after: 'Course Credit CPT stays paused; thesis and dissertation CPT is approved only when all four conditions are met: candidacy, necessity, no reasonable substitute and faculty documentation.',
        sources: [
          {
            label: 'UC Berkeley International Office CPT page',
            href: 'https://internationaloffice.berkeley.edu/students/employment/cpt',
          },
        ],
      },
    ],
  },
  {
    date: '2026-09-01',
    changes: [
      {
        id: 'duration-hearing',
        category: 'DATE CHANGE',
        title: 'Hearing date corrected from September 9 to September 3',
        summary:
          'A secondary report previously placed the preliminary-injunction hearing on September 9. The date is now corrected to September 3, 2026, at 11:00 a.m. Eastern Time based on the court’s official calendar and docket.',
        before: 'September 9, 2026 · Preliminary-injunction hearing (incorrect)',
        after: 'September 3, 2026 · Preliminary-injunction hearing',
        sources: [
          {
            label: 'Official court calendar',
            href: 'https://forms.mad.uscourts.gov/courtlist.html',
          },
          {
            label: 'Docket summary',
            href: 'https://clearinghouse.net/case/48393/',
          },
          {
            label: 'Plaintiffs’ case page',
            href: 'https://www.presidentsalliance.org/duration-of-status-litigation/',
          },
        ],
      },
      {
        id: 'cpt-guidance-dates',
        category: 'POLICY CONTENT',
        title: '#05 Separates the August 12 and August 24 CPT notices',
        summary:
          'The CPT entry now describes the two ICE/SEVP broadcasts separately: August 12 stressed school and DSO compliance; August 24 set the narrower “integral” standard and the cooperative-agreement rule. School responses were re-dated to August 24. (Corrected again on September 6: August 12 had already set the standard.)',
        before: 'From August 12 · Universities respond to the tighter eligibility standard',
        after: 'August 12 compliance reminder; August 24 eligibility tightened and schools respond',
        sources: [
          {
            label: 'SEVP August 12 Broadcast',
            href: 'https://www.ice.gov/doclib/sevis/pdf/bcm260801.pdf',
          },
          {
            label: 'SEVP August 24 Broadcast',
            href: 'https://www.ice.gov/doclib/sevis/pdf/bcm_260802.pdf',
          },
        ],
      },
      {
        id: 'cpt-school-evidence',
        category: 'CPT SCHOOL LIST',
        title: 'School list grows to 21; evidence groups updated',
        summary:
          'The list expanded from 13 to 21 schools. Entries whose current status is supported by university webpages increased from 6 to 11, while screenshot, email, or forum-text entries increased from 7 to 10.',
        before: '13 schools · 6 university webpages / 7 forum reports',
        after: '21 schools · 11 university webpages / 10 screenshot, email, or forum reports',
        details: [
          'The University of Michigan entry moved from forum-only evidence to a university webpage.',
          'Northwestern, Columbia, and Harvard were added from university webpages.',
          'New York University was added from an August 31 forum report and remains marked as awaiting a public university page.',
          'The University of Washington was added from its university notice: new CPT not required for every student is paused, while previously authorized CPT may continue.',
          'Goldey-Beacom College and Purdue University ISS were added from university email screenshots stored on this site; Purdue ISS remains separate from Purdue ECE.',
          'MIT’s public CPT page did not yet show the latest pause, so it moved to the screenshot group; the entry now describes the narrower pause in the university’s notice.',
        ],
        sources: [
          {
            label: 'University of Washington',
            href: 'https://iss.washington.edu/update-on-cpt-policy/',
          },
          {
            label: 'Michigan',
            href: 'https://internationalcenter.umich.edu/about/news/updated-guidance-curricular-practical-training-cpt',
          },
          {
            label: 'Northwestern',
            href: 'https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/',
          },
          {
            label: 'Columbia',
            href: 'https://communications.news.columbia.edu/news/important-updates-regarding-cpt-f-1-students',
          },
          {
            label: 'Harvard',
            href: 'https://www.hio.harvard.edu/employment-training/curricular-practical-training',
          },
          {
            label: 'Goldey-Beacom email screenshot',
            href: '/cpt-evidence/cpt_goldey_beacom.jpeg',
          },
          {
            label: 'Purdue ISS email screenshot',
            href: '/cpt-evidence/cpt_purdue_iss.jpeg',
          },
          {
            label: 'MIT notice screenshot',
            href: '/cpt-evidence/cpt_mit.jpeg',
          },
        ],
      },
    ],
  },
];

export function getUpdateLog(language: Language): ContentUpdate[] {
  return language === 'en' ? englishUpdates : chineseUpdates;
}
