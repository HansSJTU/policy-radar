import type { Language } from './language';

export type EvidenceScreenshot = {
  src: string;
  width: number;
  height: number;
};

type SchoolCopy = { state: string; detail: string };

type VerifiedSchoolRecord = {
  id: string;
  checkedOn: string;
  school: string;
  href: string;
  tone: 'pause' | 'tighten' | 'continue';
  zh: SchoolCopy;
  en: SchoolCopy;
  screenshots: EvidenceScreenshot[];
};

type CommunitySchoolRecord = {
  id: string;
  checkedOn: string;
  school: string;
  zh: SchoolCopy;
  en: SchoolCopy;
  screenshots: EvidenceScreenshot[];
};

// Localized views used by the page.
export type VerifiedSchool = Omit<VerifiedSchoolRecord, 'zh' | 'en'> &
  SchoolCopy;
export type CommunitySchool = Omit<CommunitySchoolRecord, 'zh' | 'en'> & {
  state: string;
  detail: string;
};

// Per-record evidence review dates are backed by local audit notes in docs/audits/.
// A community screenshot review does not confirm its current policy status.
export const verifiedSchools: VerifiedSchoolRecord[] = [
  {
    "id": "university-of-nebraska-lincoln",
    "school": "University of Nebraska–Lincoln (UNL)",
    "href": "https://global.unl.edu/isso/immigration/us-immigration-policy-regulatory-updates/",
    "tone": "continue",
    "zh": {
      "state": "11·17：恢复按 8 月前办法审核和处理 CPT",
      "detail": "校方法律顾问审阅法院命令后，ISSO 恢复按 8 月前的指引审核和处理 CPT 申请。学生须先与学业顾问确认资格，再递交所需材料。"
    },
    "en": {
      "state": "November 17: CPT review and processing resume under pre-August guidelines",
      "detail": "After university counsel reviewed the court order, ISSO resumed reviewing and processing CPT applications under the guidelines in place before August. Students should confirm eligibility with their academic adviser and submit the required paperwork."
    },
    "checkedOn": "2026-12-23",
    "screenshots": []
  },
  {
    "id": "california-state-university-long-beach",
    "school": "California State University Long Beach (CSULB)",
    "href": "https://www.csulb.edu/international/current-students/curricular-practical-training",
    "tone": "continue",
    "zh": {
      "state": "11·20：按 8 月前办法申请 CPT，须与专业课程相关",
      "detail": "校方 11·20 更新允许学生继续按 8·12 前的办法申请 CPT。实践须与专业直接相关、属于课程内容，并注册实习课或同等课程取得学分。开工前须获学业顾问及国际学生顾问批准，并取得 CPT I-20。秋季和春季只批兼职 CPT，与校内工作合计每周不超过 20 小时；全职 CPT 只在暑期开放。"
    },
    "en": {
      "state": "November 20: pre-August CPT applications continue with a curriculum link",
      "detail": "The November 20 university update allows students to apply under the guidelines in place before August 12. Training must relate directly to the major and curriculum, with enrollment in an internship course or equivalent for academic credit. Obtain approval from academic and international student advisers and the CPT I-20 before work. Fall and spring CPT is part-time only, with CPT and on-campus work capped at 20 combined hours weekly; full-time CPT is available only in summer."
    },
    "checkedOn": "2026-12-23",
    "screenshots": []
  },
  {
    "id": "university-of-minnesota-twin-cities",
    "school": "University of Minnesota Twin Cities",
    "href": "https://isss.umn.edu/new-cpt-policies-december-2026",
    "tone": "continue",
    "zh": {
      "state": "CPT 按学期申请，必修和选修都须提交雇主协议",
      "detail": "ISSS 自 11 月 23 日起受理必修和选修 CPT。跨学期实习须分学期申请和选课。选修实习和 co-op 须在实习当期修课，暑期可选暑期或秋季的课。课程须与学位层级相同。必修和选修实习都须在 MyISSS 上传雇主填写的协议。秋春学期，符合条件的学生每周可分别做最多 20 小时 CPT 和 20 小时校内工作。部分已完成课程的研究生和获准延长 I-20 学业期限的学生可申请超过 20 小时的 CPT。递交前完成 ISSS 在线 CPT 课程，拿到注明授权的 I-20 后再开工。"
    },
    "en": {
      "state": "Apply each semester and provide an employer agreement",
      "detail": "ISSS has processed required and elective CPT since November 23. Apply and enroll separately for each semester of a placement. Elective and co-op CPT require a course during the training term, with summer or fall courses allowed for summer CPT. The course must match your degree level. Upload the employer agreement in MyISSS for both required and elective training. In fall and spring, eligible students can request up to 20 hours of CPT and work up to 20 hours on campus per week. Some graduate students who have finished coursework and students with an approved I-20 program extension can request more than 20 hours of CPT. Complete the ISSS online CPT workshop before applying and obtain a CPT I-20 before work."
    },
    "checkedOn": "2026-12-23",
    "screenshots": []
  },
  {
    "id": "university-of-pittsburgh",
    "school": "University of Pittsburgh",
    "href": "https://www.ois.pitt.edu/curricular-practical-training",
    "tone": "continue",
    "zh": {
      "state": "恢复 8 月前 CPT 办法，可凭学位要求或学分申请",
      "detail": "OIS 在 11·17 法院命令后恢复 8 月前的 CPT 办法。学位必需实践，或计入特定学位要求、写入院系规定的学分实践，可申请。秋春通常限兼职；暑期可全职，最后一学期及特定项目另有条件。先完成 CPT 教程并经院系确认，再向 My OIS 申请；预留两周处理，取得 CPT I-20 后才能工作。"
    },
    "en": {
      "state": "Pre-August CPT procedures resume for degree-required or qualifying credit-bearing training",
      "detail": "After the November 17 order, OIS is restoring pre-August CPT procedures. Training may qualify when required for the degree or when it earns credit toward a specific degree requirement documented by the program. Fall and spring usually require part-time CPT; summer permits full-time CPT, with final-term and program conditions. Complete the CPT tutorial, confirm academic eligibility and apply in My OIS. Allow two weeks and obtain the CPT I-20 before work."
    },
    "checkedOn": "2026-12-23",
    "screenshots": []
  },
  {
    "id": "virginia-tech",
    "school": "Virginia Tech",
    "href": "https://international.vt.edu/employment/cpt.html",
    "tone": "tighten",
    "zh": {
      "state": "12·14：受理全项目必修实践或毕业必需研究的 CPT",
      "detail": "Cranwell 12 月 14 日公布两条申请路径。第一，项目所有学生都须完成、且列在成绩单上的必修实践。第二，通过预考后，为毕业必须在雇主处做的研究。符合条件的学生可通过 IntlHokies 门户申请，并提交导师或学业顾问及雇主提供的材料。学校提供材料模板。"
    },
    "en": {
      "state": "December 14: CPT requests open for required training or research",
      "detail": "Cranwell listed two paths on December 14. First, training that every student in the program must complete and that appears on the transcript. Second, employer-based research required for graduation after preliminary exams. Eligible students can apply in IntlHokies with documents from their faculty member or academic adviser and employer. The school provides templates."
    },
    "checkedOn": "2026-12-23",
    "screenshots": []
  },
  {
    "id": "cornell-university",
    "checkedOn": "2026-12-23",
    "school": "Cornell University",
    "href": "https://international.globallearning.cornell.edu/alerts/cpt-applications-reopening-november-20",
    "tone": "continue",
    "zh": {
      "state": "11·20：工程 Co-op、课程学分及必要博士研究 CPT 申请已开放",
      "detail": "International Services 11·20 更新：CPT 申请现已开放。先前符合条件的工程 Co-op 学生、课程内带学分实践，以及博士候选人为完成论文而需要校外资源的实践，可按 F-1 CPT 页面流程申请。学位本来要求的实践继续符合资格。"
    },
    "en": {
      "state": "November 20: CPT applications now open for engineering co-op, course credit and necessary doctoral research",
      "detail": "International Services confirmed November 20 that CPT applications are now open. Previously eligible engineering co-op students, students taking curriculum-based credit-bearing courses and PhD candidates needing external resources for dissertation research can apply under the F-1 CPT webpage’s procedures. Degree-required experiential learning remains eligible."
    },
    "screenshots": []
  },
  {
    "id": "university-of-colorado-colorado-springs",
    "checkedOn": "2026-12-23",
    "school": "University of Colorado Colorado Springs (UCCS)",
    "href": "https://international.uccs.edu/international-students-and-scholars/important-immigration-updates",
    "tone": "continue",
    "zh": {
      "state": "12·08 恢复 8 月前的 CPT 审核流程",
      "detail": "UCCS 12 月 8 日解除暂停，恢复按 8 月指引发布前的校内流程处理 CPT。"
    },
    "en": {
      "state": "December 8: UCCS restores its pre-August CPT process",
      "detail": "UCCS lifted its suspension on December 8 and returned to the campus CPT process it used before the August messages."
    },
    "screenshots": []
  },
  {
    "id": "cooper-union",
    "checkedOn": "2026-12-23",
    "school": "The Cooper Union",
    "href": "https://cooper.edu/admissions/international/Changes-to-CPT-policy",
    "tone": "pause",
    "zh": {
      "state": "11·17：ISSO 正准备法院暂缓后的 CPT 申请说明",
      "detail": "ISSO 的 11·17 更新说明，法院已暂缓执行 8 月的 CPT 收紧通知，学校正准备新的申请说明。8 月开始的全部 CPT 申请暂停安排仍待 ISSO 调整；学生请留意 ISSO 网站和校内邮件。"
    },
    "en": {
      "state": "November 17: ISSO preparing CPT guidance after the court pause",
      "detail": "The November 17 ISSO update says the court has paused enforcement of the August CPT restrictions and the school is preparing updated application guidance. The pause on all CPT applications introduced in August awaits an ISSO change. Watch the ISSO website and university email for instructions."
    },
    "screenshots": []
  },
  {
    "id": "ohio-state-university",
    "checkedOn": "2026-12-23",
    "school": "The Ohio State University (OSU)",
    "href": "https://oia.osu.edu/international-students/employment/curricular-practical-training",
    "tone": "continue",
    "zh": {
      "state": "课程学分型实践可申请；须有顾问确认课程联系",
      "detail": "OIA 现行规定允许非学位必需的实践：学生须取得实践学分，由学业顾问确认它属于仍在进行的既定课程，并在授权学期注册、完成指定实习课或独立研究课。学位必需实践继续符合条件。博士候选阶段的论文实践须产生必要数据，由学业顾问书面说明。至少提前 5 个工作日申请，拿到 CPT I-20 后才能开工。"
    },
    "en": {
      "state": "Course-credit training eligible with an adviser-confirmed curriculum connection",
      "detail": "OIA allows training that is not degree-required when it earns academic credit and the academic adviser confirms it is integral to the established curriculum still in progress. Register for and complete the designated internship or independent-study course in the authorized semester. Degree-required training remains eligible. Post-candidacy doctoral training must produce necessary dissertation data, with a written explanation from the academic adviser. Apply at least five business days ahead and receive the CPT I-20 before work."
    },
    "screenshots": []
  },
  {
    "id": "university-of-denver",
    "checkedOn": "2026-12-17",
    "school": "University of Denver",
    "href": "https://internationalization.du.edu/isss/resources/immigration-updates",
    "tone": "continue",
    "zh": {
      "state": "11·30：恢复符合条件的选修学分 CPT",
      "detail": "ISSS 自 11·30 起恢复受理选修实习或实践课程 CPT。课程须至少计 1 学分，学生须注册，实践须为完成该课程所必需。学位必修和已获批准的论文所需实践也可申请。博士生须已进入论文阶段，才能按博士论文所需的实践申请。申请须附合作协议。"
    },
    "en": {
      "state": "November 30: Denver restores CPT for qualifying elective courses",
      "detail": "Beginning November 30, ISSS again considers CPT for training required by an internship or experiential learning course in which the student enrolls and earns at least one credit. Degree-required training and training necessary for an approved thesis or dissertation also qualify. Doctoral students must have advanced to candidacy for the dissertation route. Submit a completed cooperative agreement with the request."
    },
    "screenshots": []
  },
  {
    "id": "ucla-extension",
    "checkedOn": "2026-12-23",
    "school": "UCLA Extension",
    "href": "https://www.uclaextension.edu/international-students",
    "tone": "pause",
    "zh": {
      "state": "非证书项目所有学生必需的 CPT 暂停",
      "detail": "ISS 暂停处理 2026 年 8 月 12 日起递交、实践不是所有学生完成证书项目的必需环节的 CPT 申请，直至另行通知。条目涵盖 UCLA Extension 证书项目。"
    },
    "en": {
      "state": "CPT paused when not required of every student in the certificate program",
      "detail": "ISS has suspended review and processing of CPT applications submitted on or after August 12, 2026 when the training is not an official certificate requirement for every student in the program, until further notice. This entry covers UCLA Extension certificate programs."
    },
    "screenshots": []
  },
  {
    "id": "unc-charlotte",
    "checkedOn": "2026-12-23",
    "school": "University of North Carolina at Charlotte (UNC Charlotte)",
    "href": "https://isso.charlotte.edu/our-population/alerts/",
    "tone": "continue",
    "zh": {
      "state": "12·03：宣布恢复处理 2027 年春季 CPT",
      "detail": "UNC Charlotte ISSO 将恢复处理 2027 年春季申请。校方列出三类实习：必修课程要求的实习、计 1 至 3 学分的选修实习、博士论文收集数据所需的实习。申请须有合作协议，开工前至少留出 10 个工作日供学校处理。"
    },
    "en": {
      "state": "December 3: UNC Charlotte announces CPT processing for Spring 2027",
      "detail": "UNC Charlotte ISSO will resume processing Spring 2027 requests. The school lists internships required to complete a mandatory course, electives carrying one to three credits, and internships needed to obtain data for a doctoral dissertation. The application requires a cooperative agreement. Allow at least 10 business days for processing before work starts."
    },
    "screenshots": []
  },
  {
    "id": "brown-university",
    "checkedOn": "2026-12-23",
    "school": "Brown University",
    "href": "https://isss.brown.edu/international-students/currently-brown/f-1-students/employment/cpt",
    "tone": "continue",
    "zh": {
      "state": "12·15：恢复受理符合条件的选修实践 CPT",
      "detail": "Brown 从 12 月 15 日起恢复审核计入学位的选修实习、实践和合作教育课程，毕业必修实践继续受理。本科例子包括 Brown in Washington、Brown/RISD 实习课和创业实践课 ENGN 1931T。可用选修实践课程申请的硕士项目包括生物技术、生物医学工程、部分工程专业和健康信息学。2027 年春季，ISSS 将恢复受理完成已获批博士论文项目所必需的校外工作，具体条件将在开学前公布。校方要求与专业直接相关的实践和雇主合作协议。拿到 CPT I-20 后再开工。"
    },
    "en": {
      "state": "December 15: Brown resumes review for qualifying elective training",
      "detail": "Starting December 15, Brown again reviews elective internship, practicum and co-op courses that award credit toward the degree. Degree-required training continues. Undergraduate examples include Brown in Washington, the Brown/RISD internship course and entrepreneurship practicum ENGN 1931T. The elective route includes some master’s programs in biotechnology, biomedical engineering, engineering and health informatics. In spring 2027, ISSS will resume accepting requests for off-campus work required to complete an approved dissertation project. It will publish the criteria before the semester begins. Training must relate directly to the major and requires an employer agreement. Obtain a CPT I-20 before work."
    },
    "screenshots": []
  },
  {
    "id": "colorado-state-university",
    "checkedOn": "2026-12-23",
    "school": "Colorado State University (CSU)",
    "href": "https://international.colostate.edu/international-student-updates-immigration-visa-travel-information/",
    "tone": "tighten",
    "zh": {
      "state": "11·17：按现行法规审核实践请求",
      "detail": "CSU 11·17 通知确认 8 月 CPT 指引已被法院暂停执行。ISSS 按现行法律、法规及可用的联邦指引审核实践请求；学生接受工作前须咨询 ISSS，并遵守原有 CPT 和 OPT 授权流程。"
    },
    "en": {
      "state": "November 17: practical-training requests reviewed under current regulations",
      "detail": "CSU’s November 17 notice confirms that the August CPT guidance is stayed. ISSS will review practical-training requests under current law, regulatory requirements and available federal guidance. Consult ISSS before accepting employment and follow existing CPT and OPT authorization procedures."
    },
    "screenshots": []
  },
  {
    "id": "portland-community-college",
    "checkedOn": "2026-12-23",
    "school": "Portland Community College (PCC)",
    "href": "https://www.pcc.edu/international-students/student-resources/",
    "tone": "tighten",
    "zh": {
      "state": "暂停：非必修课程不再签发 CPT",
      "detail": "OISS 公开 CPT 段落称，收到 2026 年 8 月 SEVP 广播后，已停止为完成学位或项目并非必需的课程签发 CPT，并正与移民律师修订政策。"
    },
    "en": {
      "state": "Paused: no CPT for courses the program doesn’t require",
      "detail": "The public OISS CPT section says that, following the August 2026 SEVP broadcasts, it stopped issuing CPT for classes not required to complete a degree or program and is revising its policy with immigration attorneys."
    },
    "screenshots": []
  },
  {
    "id": "depaul-university",
    "checkedOn": "2026-12-23",
    "school": "DePaul University",
    "href": "https://offices.depaul.edu/global-engagement/student-resources/student-services/Pages/employment.aspx",
    "tone": "continue",
    "zh": {
      "state": "12 月：计入毕业要求的选修实习可申请 CPT",
      "detail": "DePaul ISS 按每份申请审核。训练须与主修直接相关，并属于既定课程的一部分。必修课、项目毕业要求、可用实习满足的项目要求，以及计入毕业要求的选修实习课，都可作为申请依据。学生、雇主和院系须完成合作协议。ISS 在 12 月 21 日至 1 月 4 日关闭，期间暂停处理申请。拿到 CPT I-20 后才能开工。"
    },
    "en": {
      "state": "December: qualifying electives that count toward graduation can support CPT",
      "detail": "DePaul ISS reviews each request. Training must directly relate to the major and form part of the established curriculum. A required course, a program-wide graduation requirement, a program requirement with an approved internship option, or elective internship credit that counts toward graduation can support a request. The student, employer and department complete a cooperative agreement. ISS pauses processing during its December 21 through January 4 closure. Get a CPT I-20 before starting."
    },
    "screenshots": []
  },
  {
    "id": "case-western-reserve-university",
    "checkedOn": "2026-12-23",
    "school": "Case Western Reserve University (CWRU)",
    "href": "https://case.edu/visa/international-students/international-student-employment/f-1-student-employment-and-training",
    "tone": "tighten",
    "zh": {
      "state": "2027 年春季：两类学位要求相关的实习可申请 CPT",
      "detail": "Case Western 公布春季 CPT 资格。如果实习是项目全体学生的毕业必修环节，可以申请。如果实习能满足学位或毕业要求，即使该要求还有其他完成方式，也可以申请。院系认定项目要求。每次申请前须完成 CPT 培训，校方将另行公布春季课程和申请材料。"
    },
    "en": {
      "state": "Spring 2027: two degree-related pathways can qualify for CPT",
      "detail": "Case Western published spring CPT eligibility. Students can apply for training required of everyone in their degree program. They can also apply if the training fulfills a degree or graduation requirement that can be met in other ways. The department determines program requirements. A workshop is required for every request. The university will post the spring workshop schedule and application materials."
    },
    "screenshots": []
  },
  {
    "id": "university-of-nebraska-omaha",
    "checkedOn": "2026-12-23",
    "school": "University of Nebraska at Omaha (UNO)",
    "href": "https://web.unomaha.edu/curricular-practical-training-cpt-information",
    "tone": "tighten",
    "zh": {
      "state": "只批所有学生毕业都必须做的实习；先拿到 I-20 再上班",
      "detail": "UNO 政策更新页把这份 ISSS 通知列为 9·17 CPT 信息：经 Nebraska 系统法律办公室审阅，只能批准项目内每位学生毕业都必需的实习。学生须向学业顾问确认学分和所有学生的毕业要求，经 iGlobal 申请并取得带 CPT 授权的 I-20 后才能开始。本条为 Omaha 校区。"
    },
    "en": {
      "state": "Only internships every student must do to graduate; get the I-20 before starting",
      "detail": "UNO’s policy-update page lists this ISSS notice as its September 17 CPT information. After Nebraska System legal review, only internships required for every student’s graduation can be approved. Students confirm internship credit and the all-student requirement with advisers, apply in iGlobal and receive a CPT-authorized I-20 before starting. This entry covers the Omaha campus."
    },
    "screenshots": []
  },
  {
    "id": "illinois-institute-of-technology",
    "checkedOn": "2026-12-17",
    "school": "Illinois Institute of Technology (Illinois Tech)",
    "href": "https://www.iit.edu/career-services/students/internships/application-procedure",
    "tone": "continue",
    "zh": {
      "state": "12·04：恢复按 8 月暂停前的标准受理 CPT",
      "detail": "Illinois Tech 恢复按 8 月暂停前的标准受理申请。2027 年春季申请人先按职业服务办公室的流程办理，再把 CPT 申请交给 OGS。走校本部流程的学生如要延续现有实习，交实践学习中心的截止日是 12 月 11 日，交 OGS 的截止日是 12 月 14 日。计划 1 月 11 日开始新实习的，两处截止日分别为 12 月 16 日和 1 月 4 日。计学分实习最晚可于 1 月 25 日开始，两处截止日分别为 1 月 13 日和 1 月 18 日。商学院、法学院和心理学学生按各自流程申请。"
    },
    "en": {
      "state": "December 4: Illinois Tech resumes processing under its pre-pause CPT criteria",
      "detail": "Illinois Tech is processing requests under the criteria in place before the August pause. For Spring 2027, follow Career Services procedures, then submit the CPT request to the Office of Global Services. Under the Mies Campus process, students continuing an internship must submit to the Experiential Learning Center by December 11 and to OGS by December 14. For a new January 11 start, those deadlines are December 16 and January 4. For-credit internships starting on the last available date, January 25, have deadlines of January 13 and January 18. Business, law and psychology students follow their own application processes."
    },
    "screenshots": []
  },
  {
    "id": "university-of-arizona",
    "checkedOn": "2026-12-23",
    "school": "University of Arizona",
    "href": "https://international.arizona.edu/international-students/cpt",
    "tone": "continue",
    "zh": {
      "state": "CPT 资格和 MyGlobal 申请表已公布",
      "detail": "Arizona ISS 的办理页公布了 CPT 资格和 MyGlobal 申请表。实践须与主修直接相关并属于既定课程，可以是项目必修、为完成论文或硕士项目所需，或计学分且与课程直接相关的实践。开工前须取得 ISS 授权和更新的 I-20。"
    },
    "en": {
      "state": "Arizona publishes CPT criteria and the MyGlobal application",
      "detail": "Arizona ISS has posted its CPT requirements and MyGlobal request form. Training must directly relate to the major and form part of the established curriculum. It may be program-required, needed for a thesis, dissertation or master’s project, or count for credit and be integral to the curriculum. Get ISS authorization and an updated I-20 before starting."
    },
    "screenshots": []
  },
  {
    "id": "university-of-connecticut",
    "checkedOn": "2026-12-23",
    "school": "University of Connecticut (UConn)",
    "href": "https://international.global.uconn.edu/2026/08/30/immigration-changes-regarding-internships/",
    "tone": "tighten",
    "zh": {
      "state": "只批课程要求里写明所有人必须做的实习",
      "detail": "CISS 公告称暂不处理非必需 CPT：实习或 practicum 必须是全体项目学生必需，学生和导师须指出已公布的课程要求。可以通过门户递交，但选修实习课不够格。公告标注 8·30 发布。"
    },
    "en": {
      "state": "Only internships the published curriculum requires of everyone",
      "detail": "The CISS notice says non-required CPT is not being processed: internships or practica must be required of all program students, and students and advisers must point to the published requirement. Requests can still be submitted through the portal, but elective internship courses do not qualify. The notice is dated August 30."
    },
    "screenshots": []
  },
  {
    "id": "queens-college-cuny",
    "checkedOn": "2026-12-23",
    "school": "Queens College (CUNY)",
    "href": "https://www.qc.cuny.edu/academics/iss/iss-virtual-office-assistant/cpt/",
    "tone": "pause",
    "zh": {
      "state": "CPT 申请暂停；学位必修的实习请先联系 ISSO",
      "detail": "ISS 公开页称，因 8·12、8·24 SEVP 广播正在复核流程，CPT 申请暂停；未获授权前不要申请或开始校外实践。学位必需的实践，须在确定岗位或开工日期前先联系 ISSO。本条仅限 Queens College。"
    },
    "en": {
      "state": "CPT applications paused; contact ISSO first about degree-required training",
      "detail": "The ISS page says CPT applications are paused while processes are reviewed after the August 12/24 broadcasts; do not apply or start off-campus training without authorization. Students whose degree requires training should contact ISSO before committing to a placement or start date. This entry covers Queens College only."
    },
    "screenshots": []
  },
  {
    "id": "bowling-green-state-university",
    "checkedOn": "2026-12-23",
    "school": "Bowling Green State University (BGSU)",
    "href": "https://www.bgsu.edu/international-programs-and-partnerships/immigration-updates-f-1-j-1-students",
    "tone": "continue",
    "zh": {
      "state": "12 月：继续按学校现有流程办理 CPT",
      "detail": "BGSU 12 月通知说，学生继续按学校现有流程申请 CPT。院系确认实践与课程和学业目标相符。学生在开工前须取得院系和国际学生办公室所需的批准。"
    },
    "en": {
      "state": "December: BGSU continues its standard CPT process",
      "detail": "BGSU’s December notice directs students to follow its established CPT application process. Academic departments confirm how the training fits the curriculum and academic goals. Obtain the required academic and immigration approvals before beginning work."
    },
    "screenshots": []
  },
  {
    "id": "university-of-wyoming",
    "checkedOn": "2026-12-23",
    "school": "University of Wyoming",
    "href": "https://www.uwyo.edu/uwgrad/newsletter/isa-immigration-support-fall2026.html",
    "tone": "tighten",
    "zh": {
      "state": "10·26：仍接受申请，但能批的变少",
      "detail": "ISS 10·26 通讯称，已与学校总法律顾问审查 CPT 政策：在 SEVP 收紧后的定义下仍能批准部分申请，但很多学生的机会会减少。学生可以继续找机会并向 ISS 提交请求，越早提交越好，方便向教师核实。"
    },
    "en": {
      "state": "October 26: still taking requests, but fewer will qualify",
      "detail": "The October 26 newsletter says ISS reviewed CPT policy with UW’s Office of General Counsel. Some requests can still be approved under SEVP’s narrower definitions, but many students will have fewer opportunities. Students can keep looking and should submit requests early so ISS can follow up with faculty."
    },
    "screenshots": []
  },
  {
    "id": "university-of-oklahoma",
    "checkedOn": "2026-12-23",
    "school": "University of Oklahoma",
    "href": "https://www.ou.edu/globalengagement/iss/curricular-practical-training",
    "tone": "pause",
    "zh": {
      "state": "秋季继续暂停；2027 春季重开 CPT 请求",
      "detail": "ISS 11·19 更新说明：2026 秋季 CPT 请求继续关闭，2027 春季将重开。学校正评估 11·17 法院命令并重新审视办理办法。学生可先与院系及 ISS 核对课程内实践安排，后续申请按校方公布的流程办理。"
    },
    "en": {
      "state": "Fall requests remain closed; CPT requests reopen for Spring 2027",
      "detail": "The November 19 ISS update keeps Fall 2026 CPT requests closed and says requests will reopen for Spring 2027. ISS is reviewing the November 17 court order and reevaluating its procedures. Students can discuss curriculum-based training with their academic department and ISS and follow the school’s updated application instructions."
    },
    "screenshots": []
  },
  {
    "id": "yale-university",
    "checkedOn": "2026-12-23",
    "school": "Yale University",
    "href": "https://oiss.yale.edu/immigration/immigration-changes/immigration-faqs-for-international-students-and-",
    "tone": "tighten",
    "zh": {
      "state": "11·17：因 8 月指引被拒或搁置的申请可询问重新评估",
      "detail": "OISS 11·17 说明法院已暂停 8 月两份 CPT 指引。计划实习或学分实践的学生，应联系 OISS 顾问确认申请条件；此前因这两份指引被拒或搁置的申请，可询问是否能重新评估。开始工作前须获批并取得更新的 I-20，院系应先与 OISS 协调再向学生作安排。"
    },
    "en": {
      "state": "November 17: ask OISS to reconsider requests denied or held under the August guidance",
      "detail": "OISS’s November 17 update says the court has paused both August CPT broadcasts. Students considering internships or training for academic credit should ask an OISS adviser about eligibility. Students whose requests were denied or held because of those broadcasts can ask whether their requests can be reviewed again. OISS approval and an updated I-20 are required before work, and departments should coordinate with OISS before making arrangements."
    },
    "screenshots": []
  },
  {
    "id": "university-of-virginia",
    "checkedOn": "2026-12-17",
    "school": "University of Virginia (UVA)",
    "href": "https://issp.virginia.edu/cpt-update",
    "tone": "continue",
    "zh": {
      "state": "12·01：恢复 CPT 审批",
      "detail": "UVA 12·01 宣布恢复 CPT 审批。学校按 11·17 全国暂缓令恢复办理。"
    },
    "en": {
      "state": "December 1: CPT authorization resumes",
      "detail": "On December 1, UVA announced that it is resuming CPT authorization following the November 17 nationwide stay."
    },
    "screenshots": []
  },
  {
    "id": "university-of-illinois-chicago",
    "checkedOn": "2026-12-23",
    "school": "University of Illinois Chicago (UIC)",
    "href": "https://ois.uic.edu/news-stories/update-on-f-1-curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "11·20：沿用 8 月前 CPT 办法，合格实践继续审核",
      "detail": "OIS 11·20 通知说明，8 月前的 CPT 办法在案件审理期间继续适用。与专业课程相关的合格实习、co-op 及其他实践，可按现有政策和流程获批。学生继续走原有申请流程，有资格或授权问题请联系 OIS 顾问。UIC Chicago 与 UIUC 分开记录。"
    },
    "en": {
      "state": "November 20: pre-August CPT rules continue; eligible training can be authorized",
      "detail": "OIS’s November 20 notice says the longstanding pre-August CPT rules remain in effect while the case proceeds. Eligible internships, co-ops and other training integral to the academic program may be authorized under existing policies and procedures. Follow the established application process and contact an OIS adviser about eligibility or authorization. UIC Chicago is listed separately from UIUC."
    },
    "screenshots": []
  },
  {
    id: 'carnegie-mellon-university',
    "checkedOn": "2026-12-23",
    school: 'Carnegie Mellon University (CMU)',
    href: 'https://www.cmu.edu/oie/employment/f1-students/curricular-practical-training.html',
    tone: 'continue',
    zh: {
      state: "计入学位要求的选修实习可申请 CPT",
      detail: "CMU 国际教育办公室接受学位必修实习，也允许用学分计入学位要求的选修实习或实践课程申请 CPT。学生须在实习当期注册对应课程。已完成论文以外全部学位要求的博士生，如果必须在公司工作才能取得论文所需的数据、设备或信息，也可申请，并须交合作雇佣协议。",
    },
    en: {
      state: "Elective internship credit that counts toward the degree can support CPT",
      detail: "CMU’s Office of International Education accepts required training and elective internships or practica whose credit counts toward degree requirements. Enroll in the corresponding course during the CPT term. Doctoral students who have completed all other degree requirements can also apply when company employment is needed to access dissertation data, equipment or information. Submit a cooperative employment agreement for this route.",
    },
    screenshots: [],
  },
  {
    id: 'pacific-lutheran-university',
    "checkedOn": "2026-12-23",
    school: 'Pacific Lutheran University',
    href: 'https://www.plu.edu/iss/announcements/',
    tone: 'continue',
    zh: {
      state: '11·20：宣布恢复课程相关的选修 CPT',
      detail: 'ISS 宣布在法院禁令有效期间恢复原有 CPT 办法。校外实习或工作须与专业直接相关，并关联现有课程，或注册选修实习、独立研究学分。秋春每周最多 20 小时；寒假、J-term 和暑期，学生在非全日制修课时可每周最多工作 40 小时。',
    },
    en: {
      state: 'November 20: elective CPT linked to coursework will return',
      detail: 'ISS announced a return to its earlier CPT policy while the injunction is in place. Off-campus training must relate directly to the major and connect to an existing course or elective internship or independent-study credit. Fall and spring are limited to 20 hours per week. Winter break, J-term and summer allow up to 40 hours weekly when the student is not enrolled full-time.',
    },
    screenshots: [],
  },
  {
    "id": "indiana-university-iu-global",
    "checkedOn": "2026-12-23",
    "school": "Indiana University (IU Global)",
    "href": "https://www.oid.iu.edu/resources/visa-immigration-updates.html",
    "tone": "continue",
    "zh": {
      "state": "12·10：恢复审核和处理 CPT 申请",
      "detail": "IU Global 12 月 10 日宣布恢复审核和处理 CPT 申请。学校会联系已有待审申请的学生。申请 2026 年冬假或 2027 年春季 CPT 的学生须提交新申请，并使用所在校区国际学生办公室更新后的表格。"
    },
    "en": {
      "state": "December 10: IU Global resumes CPT review and processing",
      "detail": "On December 10, IU Global announced that it was resuming CPT review and processing. The university will contact students with pending requests. Students seeking CPT for winter break 2026 or spring 2027 should submit a new request using their campus international office’s updated forms."
    },
    "screenshots": []
  },
  {
    "id": "rutgers-university",
    "checkedOn": "2026-12-23",
    "school": "Rutgers University (Rutgers Global)",
    "href": "https://global.rutgers.edu/all-alerts",
    "tone": "continue",
    "zh": {
      "state": "12·14：按 8 月前标准审批，New Brunswick 延期须重新申请",
      "detail": "Rutgers Global 继续按 8 月前的规则审核 CPT。已获批的学生可按原授权工作。New Brunswick 校区 12 月 14 日发布通知：需要在 12 月 22 日后或春季学期继续做 CPT 的学生，须通过 RGlobal 门户重新申请。其他校区的学生向本校区国际办公室确认安排。"
    },
    "en": {
      "state": "December 14: pre-August CPT review continues; New Brunswick extensions require a new request",
      "detail": "Rutgers Global continues reviewing CPT under the rules in place before August. Students with approval may work under their existing authorization. A December 14 notice for New Brunswick says students extending CPT beyond December 22 or into spring must file a new request in RGlobal. Students at other campuses should check with their campus international office."
    },
    "screenshots": []
  },
  {
    "id": "university-of-central-florida",
    "checkedOn": "2026-12-23",
    "school": "University of Central Florida",
    "href": "https://global.ucf.edu/immigrationupdates/",
    "tone": "continue",
    "zh": {
      "state": "12·02：恢复按 8 月前的标准审核 CPT",
      "detail": "UCF Global 将恢复按 8 月前的标准审核 CPT。院系推荐、属于既定课程一部分的实习可以申请，即使该学位并未要求每位学生都参加实习。开始校外实践前，须取得 UCF Global 的 CPT 授权。"
    },
    "en": {
      "state": "December 2: UCF to resume CPT review under pre-August criteria",
      "detail": "UCF Global will resume reviewing CPT using the criteria in place before the August guidance. Academically recommended internships can qualify even if the degree does not require every student to do one. Obtain CPT authorization from UCF Global before starting off-campus training."
    },
    "screenshots": []
  },
  {
    id: 'texas-state-university',
    "checkedOn": "2026-12-23",
    school: 'Texas State University',
    href: 'https://www.international.txst.edu/current-f1-students/work-authorization/cpt.html',
    tone: 'tighten',
    zh: {
      state: '必须是课程必修；只选实习课或拿学分不够',
      detail:
        'ISSS 要求实践是学术项目及课程要求的必需部分，可能需要院系证明；只注册实习课或拿学分不够。页面仍列兼职、全职 CPT 和申请流程，没有全面暂停。',
    },
    en: {
      state: 'Must be required by the curriculum; an internship course or credit alone isn’t enough',
      detail:
        'ISSS requires practical training to be a mandatory part of the academic program and established curriculum, possibly with department certification; course enrollment or credit alone is not enough. Part-time and full-time CPT and the application process remain listed; there is no blanket pause.',
    },
    screenshots: [],
  },
  {
    id: 'vanderbilt-university',
    "checkedOn": "2026-12-23",
    school: 'Vanderbilt University',
    href: 'https://www.vanderbilt.edu/isss/2026/09/15/updates-to-curricular-practical-training-eligibility/',
    tone: 'tighten',
    zh: {
      state: '9·15：只批学位所有学生都必须做的实习',
      detail:
        'ISSS 9·15 公告称，已按 SEVP 指引及对“integral”的更窄解释调整做法：只为同一学位项目全体学生必需的实践授权 CPT；选修实习和其他非完成学位所必需的实践不符合资格。',
    },
    en: {
      state:
        'September 15: only training every student in the degree must do',
      detail:
        'The September 15 ISSS notice says Vanderbilt has aligned its practice with SEVP guidance and its narrower reading of “integral”: CPT is authorized only for practical training required of all students in the same degree program, and elective internships and other training not required for degree completion do not qualify.',
    },
    screenshots: [],
  },
  {
    id: 'stony-brook-university',
    "checkedOn": "2026-12-23",
    school: 'Stony Brook University',
    href: 'https://www.stonybrook.edu/visa/resources/news-and-events/immigration-policy-updates/cpt-new-guidance.html',
    tone: 'tighten',
    zh: {
      state: '9·08：光有学分或选课不够，必须是所有人必修',
      detail:
        'VIS 9·08 公告按 SEVP 两份广播修订 CPT 资格与审核流程：实践须是课程要求中对全体学生必修的部分，且完成学位取决于它。作为选修的实习或研究课，即使能满足学位要求也不符合；不做实践也能通过其他课程或选项毕业的，不予授权；院系过去批过同类学生，今后也要重新审。VIS 逐案审核，院系须出具证明，必要时补材料。',
    },
    en: {
      state:
        'September 8: credit or enrollment alone isn’t enough; it must be required of everyone',
      detail:
        'The September 8 VIS notice revises CPT eligibility and review under the two SEVP broadcasts: training must be a required part of the established curriculum for all students, with degree completion depending on it. An elective internship or research course does not qualify even if it satisfies a degree requirement; CPT is not authorized when the degree can be completed through another option without practical training; and past department approvals no longer carry over. VIS reviews each request, departments must certify the requirement, and more documentation may be requested.',
    },
    screenshots: [],
  },
  {
    id: 'kennesaw-state-university',
    "checkedOn": "2026-12-23",
    school: 'Kennesaw State University',
    href: 'https://campus.kennesaw.edu/current-students/academics/global-education/international-student-scholar-services/f-1/curricular-practical-training.php',
    tone: 'tighten',
    zh: {
      state: '2026 秋季起，只限教育、护理和社会工作专业',
      detail:
        'ISSS 页首通知只允许教育、护理和社会工作项目中全体学生毕业必需的实践，不再批准选修课或 Directed Study CPT。页面下方的旧选修及论文分类已被页首通知取代。',
    },
    en: {
      state:
        'From Fall 2026: only Education, Nursing and Social Work programs',
      detail:
        'The ISSS notice at the top limits CPT to graduation-required training for all students in Education, Nursing and Social Work, excluding elective and Directed Study courses. The older elective and thesis categories lower on the page are superseded by that notice.',
    },
    screenshots: [],
  },
  {
    id: 'university-of-toledo',
    "checkedOn": "2026-12-23",
    school: 'University of Toledo',
    href: 'https://www.utoledo.edu/cisp/international/immigration-update/',
    tone: 'tighten',
    zh: {
      state: '已恢复处理必修实践 CPT，采用新版申请表',
      detail:
        "OISSS 按 SEVP 2608-02 要求实践是课程要求中必需的组成部分；只注册实习课或拿学分不够。符合条件的必需实践仍可申请兼职或全职 CPT，秋春学期全职须为学位所必需。 另一个校方移民更新页现明确：修订后的申请表已上线，OISSS 已恢复处理符合要求的请求。学术／co-op／学院审批人须确认实践是所有相关学生都必须完成的毕业要求，且已注册相应必修课程；须先取得 CPT I-20 并等到授权开始日。",
    },
    en: {
      state:
        'Required-training CPT processing resumed with revised forms',
      detail:
        "Under SEVP 2608-02, OISSS requires training to be an integral, required part of the established curriculum; course enrollment or credit alone is not enough. Qualifying required training can still get part-time or full-time CPT; full-time during Fall/Spring must be degree-required. The official immigration-update page now states that revised request forms are available and OISSS has resumed processing qualifying requests. Academic/co-op/college approvers must confirm a mandatory graduation requirement for all students in the curriculum and required enrollment. The authorized I-20 and its start date must precede work.",
    },
    screenshots: [],
  },
  {
    "id": "william-and-mary",
    "checkedOn": "2026-12-23",
    "school": "William & Mary",
    "href": "https://www.wm.edu/offices/revescenter/issp/visasandimmigration/f1student/employment/cpt/",
    "tone": "continue",
    "zh": {
      "state": "符合条件的学分课程可申请 CPT",
      "detail": "William & Mary 将 CPT 申请指向 ISSP 的现行流程。实习或实践须满足主修或学业项目的必修实习要求，或用于完成该项目中计学分的课程，例如实习课或独立研究。请至少提前两周通过 iStart 申请，拿到授权再开工。"
    },
    "en": {
      "state": "Qualifying credit-bearing courses can support CPT",
      "detail": "William & Mary directs CPT applicants to its current ISSP procedures. Training can fulfill a required internship or practicum in the program, or meet the requirements of a credit-bearing course, such as an internship course or independent study. Apply through iStart at least two weeks before work starts and wait for authorization."
    },
    "screenshots": []
  },
  {
    id: 'university-of-rochester',
    "checkedOn": "2026-12-23",
    school: 'University of Rochester',
    href: 'https://www.rochester.edu/iso/current-students/working/f-1-cpt/',
    tone: "continue",
    "zh": {
      "state": "11·23：恢复按 8 月前的标准审核 CPT",
      "detail": "ISO 11 月 23 日宣布恢复按 8 月前的标准审核。与正式实践课程相连的实习，以及与论文题目和拟研究方向直接相关的实践，都可申请。校方列出的路径包括计学分的课程、目录内的合作教育项目和学位必需的实践。学生须至少在开工一周前通过 URcompass 提交。院系审核后由 ISO 批准，拿到注明 CPT 的 I-20 后再开工。"
    },
    "en": {
      "state": "November 23: CPT review resumes under the pre-August criteria",
      "detail": "On November 23, ISO announced that it would resume review under its pre-August criteria. Training linked to a course with a formal work component, or directly related to a student’s thesis and proposed research, may qualify. Rochester lists course credit, catalog-listed co-ops and degree requirements as application pathways. Submit through URcompass at least one week before work begins. The academic department reviews the request before ISO approves it. Get the CPT I-20 before starting."
    },
    screenshots: [],
  },
  {
    "id": "purdue-university-iss",
    "checkedOn": "2026-12-23",
    "school": "Purdue University (ISS)",
    "href": "https://www.purdue.edu/gpp/iss/student/f1/employment/cpt.html",
    "tone": "continue",
    "zh": {
      "state": "符合条件的选修课可申请 CPT，须签合作协议",
      "detail": "Purdue ISS 接受目录中正式列出的选修课或限选课。实践须为完成该课所必需，并与主修直接相关。学位必需的实践和符合条件的硕士或博士论文研究也可申请。学生、雇主和 Purdue 导师须签合作协议。至少在开工前 21 个工作日申请。ISS 收齐材料和导师推荐后通常需要 7 至 10 个工作日。论文研究型 CPT 须注册当期研究学分。在秋季或春季，用全职 CPT 计作全日制注册的学生，授权工时须达到每周至少 32 小时。本科生和非论文型硕士在最后一学期只有参加项目所有学生都必须完成的实践才可申请 CPT。"
    },
    "en": {
      "state": "Qualifying elective coursework can support CPT, with a signed agreement",
      "detail": "Purdue ISS accepts elective or selective courses listed in the university catalog when the course requires the training and the work directly relates to the major. Degree-required training and qualifying master’s or doctoral research also remain eligible. The student, employer and Purdue adviser must sign the cooperative agreement. Apply at least 21 business days before work begins. ISS usually needs seven to ten business days after receiving all materials and the adviser’s recommendation. Thesis or dissertation CPT requires research credits in that term. In fall or spring, students using full-time CPT as the equivalent of full-time enrollment need authorization for at least 32 work hours per week. Undergraduates and non-thesis master’s students in their final semester can apply for training required of everyone in their program."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_purdue_iss.jpeg",
        "width": 1206,
        "height": 1018
      }
    ]
  },
  {
    id: 'bryn-mawr-college',
    "checkedOn": "2026-12-23",
    school: 'Bryn Mawr College',
    href: 'https://www.brynmawr.edu/inside/offices-services/impact-center/international-advising/issa-announcements',
    tone: 'pause',
    zh: {
      state: '11·17：法院暂缓收紧标准，ISSA 正准备新流程',
      detail:
        '法院 11·17 暂停执行 8 月的 CPT 收紧通知。ISSA 正准备校内 CPT 申请说明。9·15 开始的新选修型 CPT 暂停安排仍待校方调整；有申请计划的学生可联系 ISSA。办公室 12 月 18 日下午 5 点关闭，1 月 4 日恢复办公。',
    },
    en: {
      state: 'November 17: court blocks restrictions; ISSA prepares updated procedures',
      detail:
        'The court blocked enforcement of the August CPT restrictions November 17. ISSA is preparing updated application guidance. The pause on new optional CPT introduced September 15 awaits a university change; students planning to apply can contact ISSA. The office closes December 18 at 5 p.m. and reopens January 4.',
    },
    screenshots: [],
  },
  {
    "id": "university-at-buffalo",
    "checkedOn": "2026-12-23",
    "school": "University at Buffalo",
    "href": "https://www.buffalo.edu/international-student-services/immigration-visa/f-1-student/curricular-practical-training--cpt-.html",
    "tone": "continue",
    "zh": {
      "state": "11·17：恢复按 8 月前标准审核 CPT",
      "detail": "ISS 宣布恢复按 8 月前标准审核 CPT。实习仍须与专业课程相关，并按校方要求提交课程和学分材料；已批的 2026 秋季 CPT 可以照计划继续。"
    },
    "en": {
      "state": "November 17: pre-August CPT review standards restored",
      "detail": "ISS will again review CPT under its pre-August standards. Training still needs a connection to the curriculum and the school’s course and credit documentation. Approved Fall 2026 CPT can continue as planned."
    },
    "screenshots": []
  },
  {
    "id": "university-of-michigan-dearborn",
    "checkedOn": "2026-12-17",
    "school": "University of Michigan–Dearborn",
    "href": "https://umdearborn.edu/office-international-affairs/important-updates",
    "tone": "pause",
    "zh": {
      "state": "11·18：非全专业必修实践先等后续流程",
      "detail": "OIA 正与总法律顾问讨论法院暂缓后的 CPT 流程。现阶段只有全专业学生必修的实践可在 M-International 提交新请求，其他学生先等 OIA 通知。原列合格项目为 MS in Applied Behavior Analysis 和 MS in Clinical Health Psychology；已批的 2026 秋季 CPT 照常。本条仅限 Dearborn 校区。"
    },
    "en": {
      "state": "November 18: wait for further procedures for training not required of everyone",
      "detail": "OIA is consulting General Counsel about CPT procedures after the court’s stay. For now, submit new requests in M-International only for training required of all students in the degree program; other students should await OIA instructions. The previously listed eligible programs are the MS in Applied Behavior Analysis and MS in Clinical Health Psychology. Approved Fall 2026 CPT continues. This entry covers Dearborn only."
    },
    "screenshots": []
  },
  {
    "id": "uc-berkeley",
    "checkedOn": "2026-12-23",
    "school": "UC Berkeley",
    "href": "https://internationaloffice.berkeley.edu/students/employment/cpt",
    "tone": "continue",
    "zh": {
      "state": "11·17：恢复 Course Credit CPT；须提前两周申请",
      "detail": "BIO 恢复处理课程学分型 CPT。学生须有与主修专业相关的实践，注册同期、带学分的课程，并取得院系推荐。转学或升读新学位层级的 F-1 学生，从新项目第二学期起可申请学分型 CPT。此前在其他学校或 Berkeley 另一学位项目已有一学年 F-1 身份的学生也按同一时间申请。一般处理时间为完整申请送达 BIO 后 5 个工作日，校方要求至少在开工前两周提交。学位必需和必要论文研究两条路径继续；工作第一天须持有效 CPT I-20。 Degree Requirement CPT 仍要求全专业学生必修；Thesis/Dissertation Requirement CPT 限已 Advanced to Candidacy 的论文型硕士或博士，实践须为完成论文所必需、无法由其他研究或数据收集方式合理替代，并有导师书面证明。一次通常可批最多一学年，结束日期按导师信写明的研究需要确定。 导师信须用学校或院系抬头纸，写明研究题目和方法、数据为何必需且无替代方案、采集起止日和预计论文完成或答辩日期。"
    },
    "en": {
      "state": "November 17: Course Credit CPT resumed; apply at least two weeks ahead",
      "detail": "BIO has resumed Course Credit CPT. Students need training related to their major, concurrent enrollment for credit and an academic adviser’s recommendation. F-1 transfer and change-of-level students can apply for Course Credit CPT from the second semester of their new degree program, even after an academic year in F-1 status at another school or in another Berkeley degree program. Normal processing takes five business days after BIO receives a complete request; submit at least two weeks before work begins. Degree-required and necessary thesis-research routes continue. Have a valid CPT I-20 on the first day of work. Degree Requirement CPT still requires training of every student in the program. Thesis/Dissertation Requirement CPT is limited to thesis-track master’s or doctoral students who have Advanced to Candidacy, when the necessary research cannot reasonably be replaced by another research or data-collection method and is documented in writing by the faculty adviser. BIO generally authorizes up to one academic year at a time and sets the end date based on the research need in the letter. The adviser’s letter must use university or department letterhead and explain the research topic and methods, why the data are required and unavailable by another method, the collection dates and the planned thesis completion or dissertation defense date."
    },
    "screenshots": []
  },
  {
    id: 'uc-davis',
    "checkedOn": "2026-12-17",
    school: 'UC Davis',
    href: 'https://siss.ucdavis.edu/news/federal-government-updates-international-students-and-scholars',
    tone: 'continue',
    zh: {
      state: '11·23：冬季学季将恢复办理课程学分 CPT',
      detail: '学校 11·23 通知宣布，冬季学季将恢复处理课程学分 CPT。学位要求 CPT 继续办理，已有授权按 CPT I-20 的条件继续。开始实习或实践前，须先取得 SISS 的 CPT 授权。',
    },
    en: {
      state: 'November 23: course-credit CPT processing will resume for winter quarter',
      detail:
        'The November 23 notice announces resumed course-credit CPT processing for winter quarter. Degree-required CPT continues, and existing authorizations continue under the terms on the CPT I-20. Obtain SISS CPT authorization before starting training.',
    },
    screenshots: [],
  },
  {
    id: 'boston-university',
    "checkedOn": "2026-12-23",
    school: 'Boston University',
    href: 'https://www.bu.edu/isso/2026/11/17/judge-issues-preliminary-injunction-in-lawsuit-challenging-sevp-cpt-guidance/',
    tone: 'pause',
    zh: {
      state: '春季仍限全专业必修 CPT，校方准备后续办法',
      detail: "ISSO 11·19 更新法院暂缓后的安排：春季继续为同一项目所有学生都必须完成的实践授权 CPT。学校正与院系及总法律顾问合作，起草有关实习、临床轮转和其他课程实践的指引，并准备下一学年的 CPT 办法。",
    },
    en: {
      state: 'Spring CPT remains limited to all-students requirements; further guidelines in preparation',
      detail:
        "ISSO’s November 19 update says spring CPT continues for experiences required of every student in a particular program. ISSO is working with academic departments and General Counsel on guidance for internships, clinical rotations and other curricular training, while preparing CPT guidelines for the next academic year.",
    },
    screenshots: [],
  },
  {
    "id": "uiuc",
    "checkedOn": "2026-12-23",
    "school": "University of Illinois Urbana-Champaign (UIUC)",
    "href": "https://blogs.illinois.edu/view/8569/687632551",
    "tone": "continue",
    "zh": {
      "state": "11·23 起暂停要求三方协议，可凭录用信申请 CPT",
      "detail": "ISSS 恢复按原有法规审核：实践须通过有正式工作环节的课程，或与拟定的论文研究直接相关，并属于既定课程的一部分。校方 11·24 公告确认，11·23 起暂停要求学生、院系和雇主签署三方合作协议，可像以前一样凭录用信申请。工作前仍须取得 CPT I-20。UIUC 与 UIC Chicago 分开记录。"
    },
    "en": {
      "state": "From November 23: three-party agreement requirement suspended; apply with an offer letter",
      "detail": "ISSS resumed review under the existing regulation: training must be part of the curriculum through a course with a formal work component or be directly related to proposed thesis research. The November 24 announcement confirms that the requirement for an agreement signed by the student, department and employer was suspended November 23. Students may apply with an offer letter as before. A CPT I-20 is required before work begins. UIUC is listed separately from UIC Chicago."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_uiuc_notice.jpeg",
        "width": 1206,
        "height": 2622
      }
    ]
  },
  {
    "id": "texas-a-m",
    "checkedOn": "2026-12-17",
    "school": "Texas A&M",
    "href": "https://global.tamu.edu/isss/employment-internships/curricular-practical-training.html",
    "tone": "continue",
    "zh": {
      "state": "11·17：停止执行全专业必修限制，按个人学位计划申请",
      "detail": "ISSS 停止执行实习必须是全专业学生必修的限制。484、684 等实习课程须列入学生获批的个人学位计划；雇主与院系仍须按校方流程完成合作协议，工作前取得 CPT I-20。"
    },
    "en": {
      "state": "November 17: all-student requirement lifted; apply under the individual degree plan",
      "detail": "ISSS is no longer implementing the requirement that training be mandatory for every student in the program. Internship courses such as 484 and 684 must be on the student’s approved individual degree plan. Employers and departments still complete the school’s cooperative-agreement process, with a CPT I-20 before work begins."
    },
    "screenshots": []
  },
  {
    id: 'ut-dallas',
    "checkedOn": "2026-12-23",
    school: 'UT Dallas',
    href: 'https://isso.utdallas.edu/2026/11/17/federal-cpt-policy-change-blocked-by-courts/',
    tone: "continue",
    "zh": {
      "state": "恢复按 8 月前的标准审核，实习学分须计入学业进度",
      "detail": "UT Dallas ISSO 恢复按 8 月前的标准审核 CPT。学生须符合 F-1 和院系条件，所在项目须有可选的实习课程，学分须计入学业进度。先由所在学院的职业服务中心和院系审核实习并办理选课，再由 ISSO 审核 CPT。曾按 8 月指引被拒、仍有有效实习邀请的学生，可通过 Orion 向职业服务中心重新提交。"
    },
    "en": {
      "state": "Pre-August CPT review resumes when internship credits count toward the degree",
      "detail": "UT Dallas ISSO has resumed CPT review under its pre-August criteria. Students must meet the F-1 and academic requirements, have an internship course available in their program, and earn credit that counts toward degree progress. Start with your career center and academic department for internship and course approval. ISSO then reviews the CPT request. Students denied under the August guidance who still have an active offer can resubmit through their career center in Orion."
    },
    screenshots: [],
  },
  {
    "id": "university-of-michigan",
    "checkedOn": "2026-12-17",
    "school": "University of Michigan",
    "href": "https://internationalcenter.umich.edu/about/news/federal-court-temporarily-blocks-sevp-guidance-curricular-practical-training-cpt",
    "tone": "tighten",
    "zh": {
      "state": "11·17：准备后续指引，非学位必需实践先等申请说明",
      "detail": "International Center 正评估法院命令，并将与院系沟通 CPT 流程变化。申请非学位必需实践的学生，应先等更新说明再通过 M-Passport 递交。M-Passport 申请处理通常需 1 至 2 周。"
    },
    "en": {
      "state": "November 17: further guidance being prepared; wait before applying for non-required training",
      "detail": "The International Center is reviewing the court’s order and will communicate CPT procedure changes to departments. Students seeking training that is not degree-required should wait for updated instructions before submitting in M-Passport. M-Passport requests generally take one to two weeks to process."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_michigan_notice.jpeg",
        "width": 1544,
        "height": 916
      }
    ]
  },
  {
    "id": "northwestern-university",
    "checkedOn": "2026-12-23",
    "school": "Northwestern University",
    "href": "https://www.northwestern.edu/international/international-students/student-employment/f-1-practical-training/curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "11·19：按课程联系审核，须注册相关学术课程",
      "detail": "OISS 11·25 更新后，实践须与主修相关，并属于既定课程的一部分。学生须注册与实践相关的学术课程，取得实习机构和校内学业负责人的合作协议，经 OISS 审批并领取 CPT I-20 后开工。学期内实践须同期修课；暑期可在暑期或紧接的秋季修相关课程。每个学期分别申请，一般需 7 个工作日处理。雇主或实习机构不签合作协议时，学生可申请毕业前 OPT，获批后开展实践。9·03 的通知截图保留作对照。"
    },
    "en": {
      "state": "November 19: curriculum-based review with enrollment in a related academic course",
      "detail": "The November 25 OISS page requires training related to the major and integral to the curriculum. Enroll in a related academic course and obtain a cooperative agreement signed by the internship provider and academic approver. OISS must issue the CPT I-20 before work. During the academic year, take the course in the work term; summer CPT may use a summer or following-fall course. Apply separately each term; processing normally takes up to seven business days. If the employer or internship provider will not sign the cooperative agreement, students may apply for pre-completion OPT and begin the training after approval. The September 3 screenshot is retained for comparison."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_northwestern_notice.png",
        "width": 1284,
        "height": 1690
      }
    ]
  },
  {
    "id": "columbia-university",
    "checkedOn": "2026-12-17",
    "school": "Columbia University",
    "href": "https://immigration.columbia.edu/news/important-updates-cpt-opt-duration-status",
    "tone": "continue",
    "zh": {
      "state": "11·18：恢复考虑选修 CPT，须有课程联系和三方协议",
      "detail": "ISSO 恢复考虑属于既定课程一部分的选修 CPT。实践须与学生的培养或学位项目密切相关，并由学生、学院和实习／安置机构签署协议。校方提供推荐模板。"
    },
    "en": {
      "state": "November 18: elective CPT considered again; curriculum link and three-party agreement required",
      "detail": "ISSO will again consider elective CPT that is integral to the established curriculum. The work must be integral to the student’s training or degree program and supported by an agreement signed by the student, school and placement agency or internship. The university provides a recommended template."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_columbia_notice.webp",
        "width": 1080,
        "height": 2047
      }
    ]
  },
  {
    id: 'harvard-university',
    "checkedOn": "2026-12-23",
    school: 'Harvard University',
    href: 'https://www.hio.harvard.edu/employment-training/curricular-practical-training',
    tone: 'tighten',
    zh: {
      state: 'CPT 资格因学院和学位项目而异',
      detail:
        '实践须与专业相关，并属于既定课程的一部分。学位必需的实践需要录用信、有效 F-1 身份和与项目要求相符的合作协议。请向 HIO 顾问确认所在项目的申请条件。',
    },
    en: {
      state: 'CPT eligibility varies by school and degree program',
      detail:
        'The training must relate to the major and be part of the established curriculum. Degree-required training needs a job offer, valid F-1 status and a cooperative agreement tied to the program requirement. Ask your HIO adviser about eligibility in your program.',
    },
    screenshots: [],
  },
  {
    "id": "university-of-washington",
    "checkedOn": "2026-12-23",
    "school": "University of Washington (UW)",
    "href": "https://iss.washington.edu/update-to-cpt-lawsuit-uw-policies/",
    "tone": "continue",
    "zh": {
      "state": "12·07：重开申请表，恢复审核非必修学分 CPT",
      "detail": "UW ISS 12·07 重开 CPT 申请表，受理必修和非必修实践。实习须属于学业的一部分。院系须确认实习与项目的关系，并为非必修实习核对学生已注册计入主修或学位要求的课程。冬季已获批的学生照原授权办理。"
    },
    "en": {
      "state": "December 7: UW relaunches the form and resumes elective-credit CPT review",
      "detail": "UW ISS relaunched the CPT form on December 7 for required and non-required training. The internship must be integral to the program. For non-required internships, the department verifies the academic connection and enrollment in approved credit that applies to the major or degree. Students with winter approval can proceed under their existing authorization."
    },
    "screenshots": []
  },
  {
    id: 'university-of-maryland-college-park',
    "checkedOn": "2026-12-23",
    school: 'University of Maryland, College Park',
    href: 'https://marylandglobal.umd.edu/global-learning-all/international-students-scholars/employment-taxes/employment-f-1-international-students/curricular-practical-training-cpt',
    tone: 'pause',
    zh: {
      state: '暂停：既不是专业必修、也不是论文必需的新 CPT',
      detail:
        'ISSS 暂停不属于三类要求的未批准 CPT：全专业必修、必修课程、论文／学位论文研究要求。UNIV099、ENCO099、BMGT099 等非必修实习暂不受理。已获批的 CPT 可以继续。校方当前日历列明，冬季 CPT 最晚于 2027 年 1·27 结束，春季 CPT 最早于 2027 年 1·26 开始。',
    },
    en: {
      state:
        'Paused: new CPT not required by the program or for thesis research',
      detail:
        'ISSS paused unapproved requests unless the training is required for every student, is part of a required course, or is necessary for thesis or dissertation research. UNIV099, ENCO099, BMGT099, and other non-required internships are not being accepted; previously authorized CPT may continue. The current calendar lists January 27, 2027 as the latest winter CPT end and January 26, 2027 as the earliest spring CPT start.',
    },
    screenshots: [],
  },
  {
    "id": "trine-university",
    "checkedOn": "2026-12-23",
    "school": "Trine University",
    "href": "https://www.trine.edu/international/hybrid/experiential-learning/cpt-information.aspx",
    "tone": "tighten",
    "zh": {
      "state": "变更工作地点须更新 I-20；学生须完成整学期 CPT 课程",
      "detail": "雇主邀请函须写明工作地点，远程岗位也须填写。已获批的学生如变更工作地点，须取得新 I-20。校方规定远程工作填写当前居住地址，混合办公可在 I-20 上填居住地址或办公室地址。学生须完成整个学期的 CPT 课程并缴费，即使授权在学期中结束。课程通常在授权开工日后一周内自动注册；同学期换一份新 CPT 时沿用同一课程。研究生 CPT 页：2027 春季起按学期授权，同一雇主也须重新申请；新生最早在开课日（2027 春季为 01·11）开始工作，提前拿到 I-20 也不能提前开工。OPT 在 SEVIS transfer release date 结束，转学后须重新获批 CPT。缺件或填错的申请直接退回，问题解决后重新提交。续期改为过渡延期，最迟到 2027·06·13 或更早的项目／资格结束日；续期待审期间旧授权不延长。11·16 前已批的授权不撤销。秋季首次 CPT 截止 2026·11·16，下一开始日 2027·01·11；春季截止 2027·04·05，下一开始日 2027·06·14。"
    },
    "en": {
      "state": "A new I-20 is required for a new work location; finish the semester’s CPT course",
      "detail": "The offer letter must give the work location, including for remote jobs. Students changing an authorized work location need a new I-20. Trine lists the current residential address for remote work and either the residential or office address for hybrid work. Students must pay for and complete the full semester’s CPT course even if authorization ends mid-semester. Registration is normally automatic within one week after the authorized start date; a new CPT authorization in the same semester uses the same course section. The graduate CPT page: from Spring 2027 CPT is approved semester by semester, including renewals with the same employer. New students cannot work before classes start (January 11, 2027 for Spring), even with an earlier I-20. OPT ends on the SEVIS transfer release date, and work under CPT then needs new approval. Incomplete or incorrect applications are rejected and must be resubmitted once fixed. Renewals become transition extensions ending by June 13, 2027, or an earlier program/eligibility end; a pending renewal does not extend the current authorization. Approvals before November 16 are not rescinded. The initial Fall deadline is November 16, 2026 (next start January 11); Spring is April 5 (next start June 14)."
    },
    "screenshots": []
  },
  {
    "id": "mit",
    "checkedOn": "2026-12-17",
    "school": "Massachusetts Institute of Technology (MIT)",
    "href": "https://iso.mit.edu/employment/f-1-curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "12·05：恢复 8·24 前的 CPT 资格标准",
      "detail": "MIT ISO 自 12·05 起恢复 8·24 前的标准。除项目所有学生都必须完成的实践外，由 MIT 教师评估、学分计入毕业要求的实习也可按校方标准申请。学生须在 CPT 当期注册并完成相关课程，实践须与学位专业直接相关。硕士和博士生以论文研究申请 CPT 时，只有在独立活动期（IAP）和暑假才可获准全职工作。 论文 CPT 除院系支持信外，还须提交论文导师的支持信。"
    },
    "en": {
      "state": "December 5: MIT returns to its pre-August 24 CPT eligibility policy",
      "detail": "MIT ISO returned to its pre-August 24 criteria on December 5. In addition to training required for all students in a program, internships evaluated by an MIT professor can qualify when the units count toward graduation under the university’s rules. Enroll in and complete the relevant course in the CPT term. The training must directly relate to the degree field. Master’s and doctoral students applying for CPT for thesis or dissertation research can receive full-time authorization only during the Independent Activities Period (IAP) and summer vacation. Thesis or dissertation CPT requires a thesis adviser’s support letter in addition to the department’s letter."
    },
    "screenshots": [
      {
        "src": "/cpt-evidence/cpt_mit.jpeg",
        "width": 1080,
        "height": 2341
      }
    ]
  },
  {
    id: 'ucsb',
    "checkedOn": "2026-12-23",
    school: 'UC Santa Barbara (UCSB)',
    href: 'https://oiss.ucsb.edu/curricular-practical-training',
    tone: 'tighten',
    zh: {
      state: "课程须要求所有修课学生完成实践",
      detail:
        "OISS 现行页面说明符合条件者可通过 UCSBGlobal 申请，获批后领取带 CPT 授权的 I-20。实践须与学位相关、是课程要求的一部分。学生须修读要求所有修课学生完成实践的课程。此前 8 月的暂停通知已撤下。附图为旧公告，保留供对照。",
    },
    en: {
      state: "The course must require practical work of every enrolled student",
      detail:
        "The current OISS page directs eligible students to apply through UCSBGlobal; approved students receive a CPT-authorized I-20. Training must relate to the degree and be integral to the curriculum. Students must enroll in a course that requires practical work from every enrolled student. The August pause notice has been taken down. The screenshot shows the earlier notice for comparison.",
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_ucsb_1.jpeg', width: 1080, height: 1677 },
      { src: '/cpt-evidence/cpt_ucsb_2.jpeg', width: 1080, height: 1508 },
    ],
  },
  {
    id: 'new-york-university-tandon-mathematics',
    "checkedOn": "2026-12-23",
    school: 'New York University (Tandon Mathematics)',
    href: 'https://math.nyu.edu/dynamic/sites/tandon/internships/',
    tone: "tighten",
    zh: {
      state: "页面列申请步骤；原暂停通知已撤下",
      detail:
        "Tandon 数学系当前实习页列出课程注册、向 OGS 提交材料及获批后工作的步骤，先前自 9·01 暂停 CPT 的通知已撤下；院系没有公布恢复日期，申请前请先问院系。本条仅限 Tandon 数学系。",
    },
    en: {
      state:
        "Application steps listed; earlier pause notice removed",
      detail:
        "The current Tandon Mathematics internship page lists course registration, OGS documents and authorization before work; the earlier September 1 pause notice has been removed. The department has not announced a reopening date, so check with it before applying. This entry covers Tandon Mathematics only.",
    },
    screenshots: [],
  },
  {
    id: 'university-of-southern-california',
    "checkedOn": "2026-12-23",
    school: 'University of Southern California',
    href: 'https://ois.usc.edu/important-update-regarding-curricular-practical-training/',
    tone: 'tighten',
    zh: {
      state: '8·24 起只批毕业必修的 CPT',
      detail:
        'OIS 不再批不是专业所有学生必修的选修课型 CPT。补材料核对可能让审批变慢。8·24 前签发的 2026 秋季 CPT 不会撤销。',
    },
    en: {
      state: 'Since August 24, only CPT required for graduation',
      detail:
        'OIS no longer approves elective-course CPT that isn’t required of every student in the program. Document checks may slow approvals; Fall 2026 CPT issued before August 24 will not be revoked.',
    },
    screenshots: [],
  },
  {
    "id": "university-of-alabama",
    "checkedOn": "2026-12-23",
    "school": "University of Alabama",
    "href": "https://international.ua.edu/news/curricular-practical-training-cpt-changes-effective-immediately/",
    "tone": "continue",
    "zh": {
      "state": "恢复按联邦法规审核 CPT，申请材料已更新",
      "detail": "ISSS 已恢复按现行联邦法规审核 CPT，并更新了申请材料和学生就业页面。学生可按新公布的表格和要求申请。"
    },
    "en": {
      "state": "CPT processing has resumed and application materials are updated",
      "detail": "ISSS resumed normal CPT review under existing federal regulations. The CPT application packet and student employment page have been updated. Students can apply using the published materials."
    },
    "screenshots": []
  },
  {
    id: 'uc-irvine',
    "checkedOn": "2026-12-23",
    school: 'UC Irvine (UCI)',
    href: 'https://ic.uci.edu/welcome-students/students-current-students/students-current-employment-information/curricular-practical-training/',
    tone: 'continue',
    zh: {
      state: '常设政策页恢复列出课程学分 CPT 路径，须签三方合作协议',
      detail:
        "UCI 国际中心常设政策页列出三条 CPT 路径：全专业必修的学位要求、硕士／博士论文研究（限已进入候选阶段的论文型硕士或博士生，且无法用其他方法合理替代），以及课程学分要求（在主修所属学院修读 1 学分及以上的计分课程，且课程要求实习或实地研究；0 学分课程不符合条件；双专业本科生须修读与实习直接相关主修所属学院的课程）。所有申请均须提交由学生、雇主和院系签署的三方合作协议，并在开工前取得已签名的 CPT I-20。学年期间课程学分 CPT 限兼职（每周不超过 20 小时）；暑期在读生可全职，但课程学分 CPT 须注册暑期课程且实习日期须落在课程起止日内，暑期毕业的最后一个学季不得全职 CPT。校方审理时间为 10 个工作日。附图为此前暂停 Course Credit CPT 的邮件截图，保留供对照。",
    },
    en: {
      state: 'Standing policy page restores Course Credit CPT pathway, with a three-party cooperative agreement',
      detail:
        "UCI’s standing International Center policy page now lists three CPT pathways: a degree requirement for all students in the major, master’s thesis or doctoral dissertation research (for thesis-track master’s students and doctoral students who have Advanced to Candidacy, when it cannot reasonably be replaced by another method), and a course credit requirement (a graded course of 1 or more units in the major’s academic school that requires an internship or field study; 0-unit courses do not qualify, and double-major undergraduates must use a course in the school of the major directly related to the internship). All requests require a three-party cooperative agreement signed by the student, employer and academic department, plus a signed CPT I-20 before work starts. Course Credit CPT is limited to part-time (20 hours or less per week) during the academic year. Continuing students may work full-time in summer, but Course Credit CPT requires Summer Session enrollment and dates aligned with that course; students graduating in summer may not work full-time CPT in their final quarter. Processing takes 10 business days. The screenshot shows the earlier pause email for comparison.",
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_uci.jpeg', width: 1080, height: 1731 },
    ],
  },
  {
    id: 'university-of-utah',
    "checkedOn": "2026-12-23",
    school: 'University of Utah',
    href: 'https://isss.utah.edu/news/posts/2026/federal-court-temporarily-blocks-guidance-on-cpt.php',
    tone: 'continue',
    zh: {
      state: '11·23：恢复必修及选修 CPT 审核；春季 12·07 开放申请',
      detail:
        'ISSS 恢复按 8 月前标准审核 CPT，必修和选修实习均可考虑，须与专业直接相关、属于既定课程的一部分。2027 年春季申请窗口为 12·07 至 1·29；开始实践前须取得 CPT I-20。已有授权按 I-20 所列雇主、日期和工时继续。',
    },
    en: {
      state:
        'November 23: required and elective CPT review resumes; spring applications open December 7',
      detail:
        'ISSS is resuming CPT review under pre-August criteria, including required and elective training that directly relates to the major and forms part of the established curriculum. Spring 2027 applications open December 7 and close January 29. Obtain the CPT I-20 before training. Existing authorizations continue under the employer, dates and hours on the I-20.',
    },
    screenshots: [],
  },
  {
    "id": "university-of-delaware",
    "checkedOn": "2026-12-23",
    "school": "University of Delaware",
    "href": "https://www.udel.edu/academics/global/isss/announcements/",
    "tone": "continue",
    "zh": {
      "state": "12·01：恢复受理冬季和春季选修实习 CPT",
      "detail": "CGPS 恢复受理 2027 年冬季和春季的选修实习 CPT。实践须对应当期已注册、计学分的校方课程。由教师评估实践，院系确认它符合学业要求。跨学期实习每学期重新申请。CGPS 12 月 21 日远程办公，12 月 22 日起放假，1 月 4 日上午 8 点恢复办公。拿到注明 CPT 授权的新 I-20 后再开工。"
    },
    "en": {
      "state": "December 1: Elective CPT requests resume for winter and spring",
      "detail": "CGPS is accepting elective CPT requests for Winter and Spring 2027. The training must connect to an approved course you take for credit that term. A faculty member evaluates the work and the department confirms it fits your studies. Apply separately for each term of a multi-term internship. CGPS works remotely December 21, closes for the break starting December 22 and reopens January 4 at 8 a.m. Get an updated CPT I-20 before you start."
    },
    "screenshots": []
  },
  {
    "id": "uc-san-diego",
    "checkedOn": "2026-12-23",
    "school": "UC San Diego",
    "href": "https://iseo.ucsd.edu/student-services/working-in-us/f1-cpt.html",
    "tone": "continue",
    "zh": {
      "state": "12·14 起恢复 CPT 申请，须提交合作教育协议",
      "detail": "12 月 14 日起，学生可在 iServices 提交 CPT 申请。每个工作学季须单独申请。递交前须完成 Homebase 的 CPT 课程和测验，并下载结业证明。ISEO 建议至少在开工前三周提交。学生须有与主修直接相关的职位，并提交合作教育协议。通常须在工作当季修读计学分的 CPT 课程；暑期参加 CPT 且秋季继续就读的研究生可免修该课。院系批准后，ISEO 通常需要 10 个工作日。学校 12 月 23 日至 1 月 1 日关闭。校方已发布 12 月 11 日冬季 CPT 说明会的幻灯片。暑期采用免修 CPT 课程方式的研究生须在实习结束后、秋季学期首日前，通过 iServices 提交暑期实习完成表。拿到注明 CPT 授权的 I-20 后，按获准日期开始工作。"
    },
    "en": {
      "state": "CPT requests reopen December 14, with a cooperative education agreement",
      "detail": "From December 14, students can file CPT requests in iServices. File a separate request for each work quarter. Complete the Homebase CPT course and quiz and download your certificate before filing. ISEO recommends applying at least three weeks before work starts. Students need a job directly related to their major and a cooperative education agreement. Enroll in a credit-bearing CPT course in the quarter of employment. Graduate students on summer CPT who continue enrolling in the fall can skip the course. Allow ISEO 10 business days after department approval. Campus closes December 23 through January 1. ISEO posted the slides from its December 11 winter CPT webinar. Graduate students using the summer course exemption must submit the Summer Coop Completion Request in iServices after their employment ends and before the first day of fall quarter. Start work on the authorized date after receiving your CPT I-20."
    },
    "screenshots": []
  },
  {
    id: 'university-of-maryland-baltimore-county',
    "checkedOn": "2026-12-23",
    school: 'University of Maryland, Baltimore County',
    href: 'https://isss.umbc.edu/updates/',
    tone: 'tighten',
    zh: {
      state: '待审和新的 CPT 只限专业必修的实习',
      detail:
        'OISS 9·04 更新：待审和新的申请，都按“专业所有学生必修”的标准审。已签发的 2026 秋季 CPT 不会撤销。本条为 UMBC 校区。',
    },
    en: {
      state:
        'Pending and new CPT limited to program-required training',
      detail:
        'The September 4 OISS update applies the “required of every student in the program” standard to pending and new requests. Fall 2026 CPT already issued will not be revoked. This entry covers the UMBC campus.',
    },
    screenshots: [],
  },
  {
    id: 'george-washington-university',
    "checkedOn": "2026-12-23",
    school: 'George Washington University',
    href: 'https://internationalservices.gwu.edu/important-update-federal-court-blocks-sevp-cpt-guidance-clarifications-institutional-cpt-policy',
    tone: 'continue',
    zh: {
      state: '11·18：选修课程型 CPT 可申请，须有学分并同期修课',
      detail:
        'ISO 11·18 公告允许选修课程支持 CPT。实践须直接对应专业现有的实习或体验课程，并计入学位进度；学生须在实践所在学期注册该课程、取得学分。申请前先与学业顾问确认课程，再向 ISO 提交。已有 CPT 按获批日期、雇主及修课条件继续。',
    },
    en: {
      state: 'November 18: elective-course CPT qualifies with credit and same-term enrollment',
      detail:
        'ISO’s November 18 notice allows elective courses to support CPT. Training must be tied to an existing experiential, internship or practicum course in the academic program and count toward degree progress. Enroll in that course for academic credit during the training term. Confirm the course with an academic adviser before applying to ISO. Existing CPT continues under its approved dates, employer details and course-enrollment conditions.',
    },
    screenshots: [],
  },
  {
    "id": "university-of-colorado-boulder",
    "checkedOn": "2026-12-23",
    "school": "University of Colorado Boulder (CU Boulder)",
    "href": "https://www.colorado.edu/isss/2026/08/20/change-cpt-authorization-policy-faqs",
    "tone": "pause",
    "zh": {
      "state": "暂关 CPT 申请表，更新法院暂缓后的办理办法",
      "detail": "ISSS 正根据 11·17 法院命令更新申请条件、材料和流程，期间 CPT Request 电子表格暂不可用；有问题请直接联系 ISSS。已授权的 2026 秋季 CPT 照常。"
    },
    "en": {
      "state": "CPT request form temporarily unavailable while procedures are updated",
      "detail": "ISSS is updating CPT eligibility information, materials and procedures following the November 17 court order. The CPT Request e-form is temporarily unavailable; contact ISSS directly with questions. Already authorized Fall 2026 CPT continues."
    },
    "screenshots": []
  },
  {
    "id": "university-of-wisconsin-milwaukee",
    "checkedOn": "2026-12-23",
    "school": "University of Wisconsin-Milwaukee",
    "href": "https://uwm.edu/cie/services/students/employment/curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "选修课程可支持 CPT，雇主须有校方备案协议",
      "detail": "选修实习或合作教育课程须计入学位要求，实践须为完成课程所必需。学位必修和论文所需实践也可申请计学分的 CPT。雇主须与 UWM 签协议并由校方备案。录用信须列明主管姓名和联系方式，以及薪酬（如有）。校方委员会按学期审核。更换实践安排须重新申请授权。"
    },
    "en": {
      "state": "Qualifying electives can support CPT, with an employer agreement on file",
      "detail": "An optional internship or co-op course can support CPT when it counts toward a degree requirement and the course requires the work. Degree-required and thesis or dissertation training can also qualify for credit-bearing CPT. The employer must have an affiliation agreement on file with UWM. The offer letter must include the supervisor’s name and contact information and any pay. The university committee reviews requests by term. Apply again for authorization if the training changes."
    },
    "screenshots": []
  },
  {
    "id": "university-of-oregon",
    "checkedOn": "2026-12-23",
    "school": "University of Oregon",
    "href": "https://isss.uoregon.edu/curricular-practical-training-cpt",
    "tone": "continue",
    "zh": {
      "state": "选修实习可申请 CPT；须同期注册学分",
      "detail": "校方列出的资格包括学位必需实践、选修实习要求和必要的论文研究。选修实习须注册学分；博士论文实践须符合候选资格及导师证明等校方要求。"
    },
    "en": {
      "state": "Elective internships can qualify for CPT with concurrent credit enrollment",
      "detail": "The school lists degree-required training, elective internship requirements and necessary thesis research as qualifying routes. Elective internships require credit enrollment. Doctoral research training must meet the school’s candidacy and faculty-documentation requirements."
    },
    "screenshots": []
  },
  {
    "id": "university-of-kansas",
    "checkedOn": "2026-12-23",
    "school": "University of Kansas",
    "href": "https://iss.ku.edu/f-1-cpt-curricular-practical-training",
    "tone": "continue",
    "zh": {
      "state": "11·17：恢复 8 月前标准；专业选修实习课程可支持 CPT",
      "detail": "ISSS 恢复按 8 月前的指引办理。实践须属于专业课程的一部分；学位必修或专业选修的实习课程都可考虑，须同期注册学分，并在工作前取得 CPT 授权。"
    },
    "en": {
      "state": "November 17: pre-August standards restored; major electives can support CPT",
      "detail": "ISSS has restored its pre-August guidance. Training must be part of the major’s curriculum. Required courses and elective internship courses within the major can qualify, with concurrent credit enrollment and CPT authorization before work begins."
    },
    "screenshots": []
  },
  {
    id: 'george-mason-university',
    "checkedOn": "2026-12-23",
    school: 'George Mason University (GMU)',
    "href": "https://oips.gmu.edu/cpt/",
    "tone": "continue",
    "zh": {
      "state": "11·23 更新：计入毕业要求的选修实习可申请 CPT",
      "detail": "OIPS 允许学生用与主修直接相关的实践满足尚未完成的学位要求。可以修读实习、实训或论文研究学分，也可以完成学校课程目录列明的必修实践。秋季和春季通常只批兼职 CPT。课程目录要求全职实践的学生可申请例外。"
    },
    "en": {
      "state": "November 23 update: electives that fulfill a degree requirement can qualify",
      "detail": "OIPS considers training directly related to the major that meets an outstanding degree requirement. Students can enroll in internship, practicum, fieldwork or thesis credits, or complete required training listed in the catalog. Fall and spring CPT are usually part-time. Students may request an exception if the catalog requires full-time training."
    },
    screenshots: [],
  },
  {
    id: 'ucla',
    "checkedOn": "2026-12-23",
    school: 'UCLA',
    href: 'https://internationalcenter.ucla.edu/September8message',
    tone: 'pause',
    zh: {
      state: '非必修的课程学分／推荐信 CPT 暂停；学位必修的照常',
      detail:
        '9·08 校方通知：8·12 起递交、不是所有学生毕业都必须做的 CPT 申请暂停。论文、研究或 capstone 需要的实践，也必须是 UCLA General Catalog 里所有学生的项目要求。8·12 前已批并签发 CPT I-20 的不受影响。所有 CPT 申请都要附院系和雇主的合作协议。',
    },
    en: {
      state:
        'Non-required course-credit and support-letter CPT suspended; degree-required CPT continues',
      detail:
        'The September 8 notice suspends applications submitted since August 12 for training not every student must do to graduate. Thesis, research or capstone training must also be a requirement for every student in the program in the UCLA General Catalog. CPT approved with an I-20 issued before August 12 is unaffected. Every CPT application needs a department-employer cooperative agreement.',
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_ucla.jpeg', width: 1144, height: 667 },
    ],
  },
  {
    "id": "university-of-pennsylvania",
    "checkedOn": "2026-12-17",
    "school": "University of Pennsylvania (UPenn)",
    "href": "https://global.upenn.edu/isss/news-articles/federal-court-stays-august-2026-cpt-guidance/",
    "tone": "tighten",
    "zh": {
      "state": "11·17：可重新考虑合格学分型 CPT，申请流程将更新",
      "detail": "Penn 可重新考虑符合条件、计学分但并非全体学生必修的实践。ISSS 正调整申请流程；待审或曾被拒的申请先等重审说明，避免重复递交。新申请可先与院系准备课程材料，按 ISSS 后续通知提交；工作前须取得 CPT I-20。"
    },
    "en": {
      "state": "November 17: eligible credit-bearing CPT can be considered again; procedures to be updated",
      "detail": "Penn can again consider eligible credit-bearing training that is not required of every student. ISSS is adjusting procedures. Students with pending or denied requests should await reconsideration instructions and avoid duplicate submissions. New applicants can prepare course materials with their school and submit under forthcoming ISSS instructions; a CPT I-20 is required before work."
    },
    "screenshots": []
  },
  {
    id: 'northeastern-university-coe-masters',
    "checkedOn": "2026-12-23",
    school: 'Northeastern University (COE Master’s)',
    href: "https://coe.northeastern.edu/academics-experiential-learning/co-op-experiential-learning/co-op/graduate-co-op/masters-co-op/",
    tone: 'tighten',
    zh: {
      state: '工程学院硕士只能做一次 co-op／实习，最长 8 个月',
      detail:
        "COE 硕士项目现页写明：每个项目只可参加一次、同一雇主 4–8 个月的 co-op，internship、practicum 等也计入这一次。这是工程学院的项目规定；CPT 仍须单独获批。",
    },
    en: {
      state:
        'Engineering master’s students get one co-op or internship, up to eight months',
      detail:
        "The current COE master’s page allows one co-op at a single employer for 4–8 months per program, and internships, practicums and similar experiences count toward that limit. This is a College of Engineering program rule; CPT still needs separate approval.",
    },
    screenshots: [],
  },
  {
    "id": "georgetown-university",
    "checkedOn": "2026-12-23",
    "school": "Georgetown University",
    "href": "https://internationalservices.georgetown.edu/students/employment/cpt/",
    "tone": "continue",
    "zh": {
      "state": "2027 年春季 CPT 已开始受理",
      "detail": "国际学生办公室面向法学院以外的在读 F-1 学生发布了更新。学校已开始处理 2027 年春季申请。实践须符合所在项目的课程要求或相关选修课安排，并与主修直接相关。学生须提交录用信和与雇主、院系共同完成的 CPT 合作协议。拿到 CPT I-20 后才能开工。"
    },
    "en": {
      "state": "Spring 2027 CPT requests are being processed",
      "detail": "The Office of Global Services issued updated instructions to current F-1 students outside the Law Center. It is processing spring 2027 requests. Training must fit the program’s curriculum requirements or eligible electives and directly relate to the major. Submit an offer letter and a CPT cooperative agreement completed with the employer and academic program. Get a CPT I-20 before starting."
    },
    "screenshots": []
  },
  {
    "id": "james-madison-university",
    "checkedOn": "2026-12-23",
    "school": "James Madison University",
    "href": "https://www.jmu.edu/global/isss/announcements.shtml",
    "tone": "continue",
    "zh": {
      "state": "11 月：学校宣布恢复处理 CPT 申请",
      "detail": "JMU 在 11·17 法院暂停两份 8 月指引后宣布恢复处理 CPT。学校可能要求补充材料。"
    },
    "en": {
      "state": "November: JMU announces it will resume processing CPT",
      "detail": "After the November 17 court order paused both August broadcasts, JMU announced that it would resume processing CPT requests. The school may ask for more information."
    },
    "screenshots": []
  },
  {
    "id": "boston-college",
    "checkedOn": "2026-12-16",
    "school": "Boston College",
    "href": "https://www.bc.edu/content/bc-web/sites/global-engagement/sites/office-of-international-students-and-scholars/immigration/jcr%3Acontent/bottompar/bc_padded_section/par/bc_news_notes.newsItems.html",
    "tone": "continue",
    "zh": {
      "state": "12·11：恢复审批计入毕业学分的 CPT",
      "detail": "Boston College 暂时恢复审批与学位直接相关、属于课程并计入毕业学分的校外实践。学校继续批准必修实训、实地实习和临床实践。如果后续法院裁定或联邦政策有变，学校可能缩短或撤销这段期间发出的授权。"
    },
    "en": {
      "state": "December 11: CPT approvals resume for training that counts toward the degree",
      "detail": "Boston College temporarily resumes approving off-campus training that is part of the curriculum, directly relates to the degree and earns credit toward it. Required practicums, field placements and clinical placements continue. Later court orders or federal changes could lead the school to shorten or revoke authorizations granted during this period."
    },
    "screenshots": []
  },
  {
    id: 'johns-hopkins-university',
    "checkedOn": "2026-12-17",
    school: 'Johns Hopkins University',
    href: 'https://ois.jhu.edu/students/current-f-1-students/f-1-training-and-employment/curricular-practical-training/',
    tone: 'tighten',
    zh: {
      state: "新申请和待审申请只限毕业必修的实践",
      detail:
        "OIS 正与法律顾问等评估 11·17 法院暂缓 CPT 收紧通知后，学校应如何办理。期间，新申请和待审请求仍限于毕业必需、且符合校方现行要求的实习／实践，合格请求继续处理。学校将在该页面公布新的办理安排。",
    },
    en: {
      state: "New and pending requests limited to degree-required training",
      detail:
        "OIS is consulting legal counsel and other university offices on CPT procedures following the November 17 court pause. In the meantime, new and pending requests remain limited to degree-required training under current university requirements, and qualifying requests continue to be processed. OIS will post updated procedures on the page.",
    },
    screenshots: [],
  },
  {
    id: 'washington-state-university',
    "checkedOn": "2026-12-23",
    school: 'Washington State University',
    href: 'https://ip.wsu.edu/august-7th-2026-special-immigration-advisory/',
    tone: 'tighten',
    zh: {
      state: '2027 春季起学期内不批全职 CPT，必修实习除外',
      detail:
        "8·07 校方公告称，自 2027 春季起学年内不再批准全职 CPT，课程明确要求实习的项目除外（如 Hospitality Business Management、Clinical Psychology）。这份公告早于 8 月 SEVP 广播，针对的是学年内全职 CPT，暑期和兼职 CPT 不受影响。10·23、10·30 的后续通告涉及 OPT 费用、税务、项目延期和注册提醒，没有改动这项 CPT 安排。",
    },
    en: {
      state:
        'From Spring 2027, no full-time CPT during the school year except required internships',
      detail:
        "The August 7 notice says full-time academic-year CPT will not be approved from Spring 2027, except for curriculum-required internships (such as Hospitality Business Management or Clinical Psychology). It predates the August broadcasts and covers full-time academic-year CPT only; summer and part-time CPT are not affected. Later advisories on October 23 and 30 cover OPT fees, taxes, program extensions and registration without changing this CPT arrangement.",
    },
    screenshots: [],
  },
  {
    "id": "adelphi-university",
    "checkedOn": "2026-12-23",
    "school": "Adelphi University",
    "href": "https://www.adelphi.edu/policies/curricular-practical-training-cpt-policy/",
    "tone": "tighten",
    "zh": {
      "state": "12·18：必须是课程必修，并有校企合作协议",
      "detail": "校方政策要求实践是课程要求的必需部分、与主修直接相关，雇主须与学校签合作协议，并同期注册课程取得学分。只为积累职业经验、丰富简历、minor 或一般毕业要求的实践都不够格。学年内通常限兼职，项目要求全职的除外。"
    },
    "en": {
      "state": "December 18: must be required by the curriculum, with a cooperative agreement",
      "detail": "The university policy requires training that is integral to the established curriculum, required in the program and directly related to the major, with an employer-school cooperative agreement and concurrent credit. Career experience, résumé building, a minor or a general graduation requirement alone does not qualify. Academic-year CPT is generally part-time unless the program requires full-time training."
    },
    "screenshots": []
  },
  {
    "id": "north-carolina-state-university",
    "checkedOn": "2026-12-23",
    "school": "North Carolina State University (NC State)",
    "href": "https://internationalservices.ncsu.edu/curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "恢复 co-op 路径；学期内全职 CPT 仍有严格条件",
      "detail": "OIS 更新后的规定列出课程必需实践、必要论文研究和专业相关 co-op。须注册对应课程或研究学分，实习至少 6 周，并获学业顾问批准；研究生还须 DGP 推荐。研究生在秋、春等必修学期的 co-op 限每周不超过 20 小时；全职 CPT 须为学位要求或完成论文所必需。本科全职 co-op 按多学期项目办理。春季 2027 CPT 自 2026·11·02 开放申请，最早授权开始日为 2026·12·13。全职申请截至 2027·01·25、兼职截至 03·06、延期截至 03·12；当学期完成学业者最晚 05·08 结束，继续在读者最晚 05·18 结束。暑期申请 03·22 开放。须符合上述课程及全职限制，工作前取得 CPT I-20。"
    },
    "en": {
      "state": "Co-op route restored; full-time CPT in required semesters remains limited",
      "detail": "The updated OIS page lists curriculum-required training, essential thesis research and co-op in the major. Enroll in the corresponding course or research credits, plan at least six weeks of training and obtain academic-adviser approval; graduate students also need DGP recommendation. Graduate co-op in required terms such as fall and spring is limited to 20 hours weekly. Full-time CPT in those terms must be degree-required or essential to the thesis. Undergraduate full-time co-op follows the multi-semester program. Spring 2027 CPT applications open November 2, 2026, with authorization starting no earlier than December 13, 2026. Full-time requests close January 25, 2027; part-time March 6; extensions March 12. Authorization ends by May 8 for students completing that semester, or May 18 for continuing students. Summer applications open March 22. Meet the course and full-time limits above and receive the CPT I-20 before work."
    },
    "screenshots": []
  },
  {
    "id": "western-michigan-university",
    "checkedOn": "2026-12-23",
    "school": "Western Michigan University (WMU)",
    "href": "https://wmich.edu/international/immigration/news",
    "tone": "continue",
    "zh": {
      "state": "11·17：暂停原定 2027 春季收紧，恢复原有流程",
      "detail": "校方暂停原定从 2027 春季实施的 CPT 限制，恢复按既有联邦法规办理。春季申请沿用原有程序；后续法院命令改变安排时，学校将再通知。"
    },
    "en": {
      "state": "November 17: planned Spring 2027 restrictions paused; earlier procedures restored",
      "detail": "The university paused the CPT restrictions planned for Spring 2027 and resumed processing under the established federal regulation. Spring requests follow the earlier procedures; the university will announce changes if further court orders alter the arrangements."
    },
    "screenshots": []
  },
  {
    "id": "georgia-institute-of-technology",
    "checkedOn": "2026-12-23",
    "school": "Georgia Institute of Technology (Georgia Tech)",
    "href": "https://isss.oie.gatech.edu/curricular-practical-training-cpt",
    "tone": "continue",
    "zh": {
      "state": "CPT 表单和流程已更新，秋季授权仍不延期",
      "detail": "Georgia Tech OIE 已更新 CPT 表单和办理流程。实践须属于 I-20 所列学位项目，学生须签合作协议并修相应实习或合作教育课程。如果雇主无法签署校方的 CPT 合作协议表，须提交替代协议并按校方表格页面的申诉流程办理。先通过 CareerBuzz 提交实习，再用 iStart 提交 CPT 申请。OIE 仍不批准 2026 年秋季 CPT 的延期。"
    },
    "en": {
      "state": "CPT forms and procedures updated, with no Fall 2026 extensions",
      "detail": "Georgia Tech OIE has updated its CPT forms and procedures. The training must be integral to the degree on the I-20. Students need a signed cooperative agreement and the corresponding internship or co-op course. If an employer cannot sign Georgia Tech’s CPT Cooperative Agreement Form, an alternative form or agreement is required through the appeal process on the form page. Submit the placement in CareerBuzz, then request CPT through iStart. OIE continues to decline Fall 2026 CPT extensions."
    },
    "screenshots": []
  },
  {
    "id": "stanford-university",
    "checkedOn": "2026-12-23",
    "school": "Stanford University",
    "href": "https://bechtel.stanford.edu/students/current-students/employment/f-1-student-employment/curricular-practical-training-cpt",
    "tone": "continue",
    "zh": {
      "state": "校方申请页列出非学位必修实习的 CPT 条件",
      "detail": "Bechtel 的申请页列明，院系当季开设专门的 CPT 课程、且实习属于既定课程的一部分时，非毕业必需的实习可申请。已修完学位课程和学分的学生，可按完成论文所需的实践路径申请。冬季授权的校方日期范围为 2026 年 12 月 12 日至 2027 年 3 月 28 日。开始工作前须拿到注明授权的 I-20。 2027 年暑期，法学院和商学院的 CPT 最早从 6 月 6 日开始，其他项目最早从 6 月 10 日开始。暑期授权最晚到 9 月 19 日。"
    },
    "en": {
      "state": "Stanford posts CPT criteria for training that is not required for the degree",
      "detail": "Bechtel’s application page lists a CPT pathway when the department offers a specific CPT course that quarter and the internship is integral to the curriculum. Students who have completed their degree coursework and units can apply for work required to finish the thesis or dissertation. The published winter authorization window runs from December 12, 2026 to March 28, 2027. Get a CPT-endorsed I-20 before starting work. For summer 2027, Law School and Graduate School of Business students can start CPT as early as June 6. The earliest start for other programs is June 10. Summer authorization ends by September 19."
    },
    "screenshots": []
  },
  {
    "id": "suffolk-university",
    "checkedOn": "2026-12-23",
    "school": "Suffolk University",
    "href": "https://www.suffolk.edu/global/international-students/isso/immigration-news-announcements",
    "tone": "continue",
    "zh": {
      "state": "11·27：继续按现有流程申请 CPT",
      "detail": "F-1 学生继续按 Suffolk 现有流程申请实习、实训或其他符合课程要求的实践。8 月指引影响过申请的学生可联系国际学生办公室。开始实践前须取得 CPT 授权。"
    },
    "en": {
      "state": "November 27: Existing CPT application procedures continue",
      "detail": "F-1 students may follow Suffolk’s existing procedures for internships, practicums and other qualifying curricular training. Students whose applications were affected by the August guidance can contact International Student Services. Get CPT authorization before starting."
    },
    "screenshots": []
  },
  {
    "id": "bentley-university",
    "checkedOn": "2026-12-23",
    "school": "Bentley University",
    "href": "https://www.bentley.edu/offices/center-international-student-scholars/curricular-practical-training",
    "tone": "continue",
    "zh": {
      "state": "11·17：可用符合条件的选修课程申请 CPT",
      "detail": "Bentley 11·17 恢复按选修课程学分受理 CPT。学生可用计学分的选修课申请实习 CPT。先与实习主管填好并签署 CPT 表及合作协议，确认已在 Workday 注册实习课，再把签好的表和协议上传到 CISS Portal。拿到 CPT 授权后再开始实践。"
    },
    "en": {
      "state": "November 17: qualifying elective credit can support CPT",
      "detail": "Bentley resumed consideration of CPT based on elective course credit on November 17. Complete and sign the CPT form and cooperative agreement with your supervisor. Confirm your internship course registration in Workday, then upload the signed form and agreement in the CISS Portal. Obtain CPT authorization before starting training."
    },
    "screenshots": []
  },
  {
    "id": "washington-university-in-st-louis",
    "checkedOn": "2026-12-23",
    "school": "Washington University in St. Louis (WashU)",
    "href": "https://oiss.washu.edu/curricular-practical-training/",
    "tone": "continue",
    "zh": {
      "state": "符合条件的课程或毕业必需实践可申请 CPT",
      "detail": "WashU 恢复受理修读符合条件的课程、或完成毕业所需实践的 CPT 申请。院系确认课程或毕业要求。每次申请须有合作协议，由 OISS 批准后才能开始工作。医学院的 MD 和医学科学家培养项目（MSTP）学生须修读 M8 1535 Explore 或参加 Medical Scholars Program。修课期间的实践须为兼职。MSTP 学生还须事先取得院系的书面批准。 申请时须在 MyOISS 上传线上 CPT 课程的结业证明。课程于 11 月 24 日更新，校方建议此前已结业的学生在申请前重看课程。法学院 JD 学生可修读获准的校外实习课或导师指导的研究课。校外实习须为无薪，在圣路易斯以外须为全职。JSD 和 LLM 学生走导师指导的研究课，由学院逐项审核。心理与脑科学博士项目 Clinical Science 方向的学生参加校外临床实践，须修读 PSYCH 5640，每周最多 20 小时。"
    },
    "en": {
      "state": "Eligible courses and graduation-required training can support CPT",
      "detail": "WashU again considers CPT for students enrolled in an eligible course or completing practical training needed for graduation. The school or department determines which training satisfies its requirements. Each request needs a cooperative employment agreement and OISS authorization before work begins. Medical School students in the MD and Medical Scientist Training Program (MSTP) tracks must enroll in M8 1535 Explore or the Medical Scholars Program. Training is part-time while enrolled in coursework. MSTP students also need prior written approval from the department. Upload the online CPT course certificate in MyOISS. The course was updated November 24, and WashU recommends reviewing it again before applying if you completed it earlier. Law School JD students can enroll in an eligible externship course or Supervised Research. Externships must be unpaid and full-time outside St. Louis. JSD and LLM students use Supervised Research, with approval case by case. Clinical Science PhD students in Psychological & Brain Sciences doing an external clinical practicum must enroll in PSYCH 5640. Practicum work is capped at 20 hours a week."
    },
    "screenshots": []
  },
  {
    "id": "pace-university",
    "checkedOn": "2026-12-23",
    "school": "Pace University",
    "href": "https://www.pace.edu/iss/immigration-updates",
    "tone": "continue",
    "zh": {
      "state": "计入课程学分的选修实习可申请 CPT",
      "detail": "Pace 国际学生办公室 11 月 17 日说明，F-1 学生可以用计学分的选修实习申请 CPT。学生须符合两学期的入学要求，实习须与主修直接相关并属于课程的一部分。获得学校授权和更新后的 I-20 后才能开工。"
    },
    "en": {
      "state": "Elective internships for course credit can qualify for CPT",
      "detail": "Pace’s International Students and Scholars office said on November 17 that a credit-bearing elective internship can qualify for CPT. F-1 students must meet the two-semester enrollment requirement. The internship must directly relate to the major and be part of the curriculum. Obtain school approval and an updated I-20 before starting."
    },
    "screenshots": []
  },
  {
    id: 'caltech',
    checkedOn: "2026-12-23",
    school: 'Caltech',
    href: 'https://international.caltech.edu/documents/35614/Planning_for_Summer_Internships.pdf#page=3',
    tone: 'pause',
    zh: {
      state: '秋季校方说明：暂停新的 CPT 授权',
      detail:
        'Caltech 国际学生办公室在秋季说明会资料中确认，学校在 8 月联邦指引发布后暂停发出新的 CPT 授权，直至另行通知。办公室会另行公布申请安排。',
    },
    en: {
      state: 'Fall school briefing: new CPT authorizations paused',
      detail:
        'Caltech’s international student office confirmed in its fall briefing that the school paused new CPT authorizations after the August federal guidance, until further notice. The office will share updates on applications.',
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_caltech.jpeg', width: 1080, height: 1413 },
    ],
  },
  {
    "id": "duke-university",
    "checkedOn": "2026-12-23",
    "school": "Duke University",
    "href": "https://visaservices.duke.edu/news/update-cpt-processing/",
    "tone": "continue",
    "zh": {
      "state": "11·24：恢复按 8 月前的资格要求审核 CPT",
      "detail": "Duke Visa Services 11 月 24 日宣布已恢复按 8 月前的资格要求逐项审核 CPT。实习仍须符合学校的课程要求。此前计划或申请受到暂停影响的学生，可联系 Duke Visa Services 确认下一步。"
    },
    "en": {
      "state": "November 24: CPT review resumes under pre-August criteria",
      "detail": "On November 24, Duke Visa Services announced that it had resumed reviewing CPT requests individually under pre-August eligibility criteria. Training must meet Duke’s academic requirements. Students whose plans or applications were affected by the pause can ask Duke Visa Services about their next steps."
    },
    "screenshots": []
  },
  {
    "id": "loyola-university-chicago",
    "checkedOn": "2026-12-23",
    "school": "Loyola University Chicago",
    "href": "https://www.luc.edu/isss/immigrationandtravelresources/immigrationpolicyupdatesresources/",
    "tone": "continue",
    "zh": {
      "state": "恢复按修订后的校规审批 CPT",
      "detail": "Loyola Chicago 恢复审批符合毕业要求或课程要求的校外实践。学生须在实践当期选修对应课程。学生、雇主和院系联系人须签合作协议，说明实践如何满足课程或学位要求。拿到 CPT I-20 后再开工。"
    },
    "en": {
      "state": "CPT review resumes under updated university procedures",
      "detail": "Loyola Chicago again reviews off-campus training that meets a degree or course requirement. Register for the corresponding course in the same term as the training. The student, employer and academic program liaison sign a cooperative agreement documenting how the placement meets the course or degree requirement. Obtain a CPT I-20 before work."
    },
    "screenshots": []
  },
  {
    "id": "stevens-institute-of-technology",
    "checkedOn": "2026-12-23",
    "school": "Stevens Institute of Technology",
    "href": "https://www.stevens.edu/academics/office-of-the-provost/isss/cpt-work-authorization",
    "tone": "tighten",
    "zh": {
      "state": "冬假前开放 2027 年春季 CPT 申请，新年开始审理",
      "detail": "ISSS 会在冬假前在门户开放 2027 年春季 CPT 申请，新年开始审理。申请须提交雇主录用信和新的 CPT 确认表（CPT Attestation Form），并注册要求就业的实践课程或参加研究生、本科 co-op 项目。2027 年春季选课增退截止日为 2 月 2 日，CPT 课程注册和材料提交截止日为 2 月 16 日。秋春季一般限兼职，暑期可申请兼职或全职。"
    },
    "en": {
      "state": "Spring 2027 CPT opens before winter break; review begins in the new year",
      "detail": "ISSS will open the Spring 2027 CPT request in the portal before winter break and begin reviewing requests in the new year. Submit an offer letter and the updated CPT Attestation Form, and enroll in a practicum course requiring employment or a graduate or undergraduate co-op course. For Spring 2027, add/drop ends February 2 and the registration and application deadline is February 16. Fall and spring CPT is generally part-time; summer CPT can be part-time or full-time."
    },
    "screenshots": []
  },
];

export const communitySchools: CommunitySchoolRecord[] = [
  {
    id: 'unc-chapel-hill',
    checkedOn: "2026-11-02",
    school: 'UNC–Chapel Hill',
    zh: {
      state: 'ISSS 邮件截图：只有严格的毕业要求才批，其余暂停',
      detail: "ISSS 邮件截图（见附图）。校方公开 CPT 页目前只写流程修订中、请联系顾问，没有公布新的范围。 这是学校之前发出的通知，最新安排以学校公告为准。",
    },
    en: {
      state:
        'ISSS email screenshot: paused except strict graduation requirements',
      detail:
        "ISSS email screenshot (attached). The public CPT page currently says only that processes are being revised and directs students to advisers; no new scope has been published. This is an earlier school notice; check the school’s latest announcements for current arrangements.",
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_unc.jpeg', width: 1080, height: 1875 },
    ],
  },
  {
    id: 'purdue-ece',
    checkedOn: "2026-11-02",
    school: 'Purdue ECE',
    zh: {
      state:
        'ECE 邮件截图：本学期不批非必修实习／co-op；论文研究另问 ISS',
      detail: "ECE 院系邮件截图（见附图），代表 ECE 院系说法；普渡全校说法见 Purdue University (ISS) 条目。 这是学校之前发出的通知，最新安排以学校公告为准。",
    },
    en: {
      state:
        'ECE email screenshot: no non-required internship/co-op CPT this semester; ask ISS about thesis research',
      detail:
        "ECE department email screenshot (attached), reflecting the ECE department’s position; for Purdue’s university-wide policy, see the Purdue University (ISS) entry. This is an earlier school notice; check the school’s latest announcements for current arrangements.",
    },
    screenshots: [
      { src: '/cpt-evidence/cpt_purdue.jpeg', width: 1320, height: 1893 },
    ],
  },
  {
    id: 'goldey-beacom-college',
    checkedOn: "2026-11-02",
    school: 'Goldey-Beacom College',
    zh: {
      state:
        '学校邮件截图：新 CPT 暂停审批；还没进 SEVIS 的暂不批',
      detail: "学校邮件截图（见附图）。校方公开 Career Services 页只有一般 CPT 说明，没有发布恢复公告。 这是学校之前发出的通知，最新安排以学校公告为准。",
    },
    en: {
      state:
        'School email screenshot: new CPT approvals paused; requests not yet in SEVIS won’t be approved for now',
      detail:
        "School email screenshot (attached). The public Career Services page has only general CPT information; no reopening has been announced. This is an earlier school notice; check the school’s latest announcements for current arrangements.",
    },
    screenshots: [
      {
        src: '/cpt-evidence/cpt_goldey_beacom.jpeg',
        width: 1080,
        height: 2202,
      },
    ],
  },
];

export function getVerifiedSchools(language: Language): VerifiedSchool[] {
  return verifiedSchools.map(({ zh, en, ...school }) => ({
    ...school,
    ...(language === 'en' ? en : zh),
  }));
}

export function getCommunitySchools(language: Language): CommunitySchool[] {
  return communitySchools.map(({ zh, en, ...school }) => ({
    ...school,
    ...(language === 'en' ? en : zh),
  }));
}

export const schoolRecordCount =
  verifiedSchools.length + communitySchools.length;
