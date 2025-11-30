import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  personalInfo: {
    name: "曹乐远",
    email: "caoleyuan@foxmail.com",
    phone: "159 0120 7712",
    avatar: "https://xland.eu.org/autoupload/fr/UniTf9v-0dh7Y_2n8qm7RYRDL2MdoaCZmDovFomx91Oyl5f0KlZfm6UsKj-HyTuv/20251130/2com/2068X3137/1_%E5%AF%B8%E7%99%BD%E5%BA%95-%E5%8E%8B%E7%BC%A9.jpg", 
  },
  education: [
    {
      id: "edu1",
      school: "中央财经大学",
      degree: "硕士",
      major: "MPAcc (会计硕士)",
      period: "2024.09 - 2026.06",
      achievements: []
    },
    {
      id: "edu2",
      school: "中央财经大学",
      degree: "本科",
      major: "财务管理",
      period: "2020.09 - 2024.06",
      achievements: [
        "学习成绩：91.11（专业排名：2/64）",
        "荣誉奖励：中央财经大学优秀毕业生，全面发展一等奖学金（Top 10%）"
      ]
    }
  ],
  internships: [
    {
      id: "work1",
      company: "北京快手科技有限公司",
      department: "海外事业部",
      role: "经营分析实习生",
      period: "2025.06 - 2025.08", // Note: Future date from resume, keeping as is
      details: [
        "主导直播业务公会毛利下降问题专项分析，针对直播业务毛利率环比下滑的核心问题，全流程参与数据提取到归因分析。通过 SQL 构建主播及公会两级利润核算体系，定位毛利缺口源于活动激励等可变成本超支。",
        "输出专项分析报告并提出成本结构优化建议，为业务方进行后续成本管控与资源优化策略提供数据决策依据，支撑毛利率恢复至健康水平（15%+）。",
        "参与土耳其市场短视频消费异常归因分析，通过日常数据监测发现流量分布异常，利用 SQL 提取清洗千万级行为数据，从内容垂类等维度进行深度下钻，在供给、消费、分发侧定位问题根因。",
        "明确 Drama 长视频供需错配（xtr 超大盘 7pp 但供给占比＜1%）为核心问题，导致流量向低效垂类倾斜，提出并推动供给侧引入与分发侧优化策略落地，实现 Drama 类长视频供给量提升 20%，并带来用户平均观看时长增长 8%。"
      ]
    },
    {
      id: "work2",
      company: "北京快手科技有限公司",
      department: "研发线",
      role: "商业分析实习生",
      period: "2023.12 - 2024.06",
      details: [
        "主导完成 PCDN 量价趋势调研，通过专家访谈、数据分析等方式，对 PCDN 市场供需变化进行全面评估与变化归因，探讨大小节点增长机制与增量预测，尤其关注运营商政策调整对大节点资源的影响和小节点供给增加的趋势。",
        "基于短期和长期的市场供需特点构建详细的收益测算模型，对不同情景下的收益进行对比，强调收购方案在短期解决问题的有效性以及长期开展自建的优势，完成收益测算报告并与带宽业务负责人对接汇报。",
        "参与 AI 产品商业化模式深度研究，深入了解 RAG 产品、开发者社区与企业内部知识库产品的行业发展趋势与商业化变现模式，通过挖掘头部厂商产品与行业相关数据，聚焦于各产品收入增长、价格策略、商业模式等关键主题，量化分析其供需规模与商业化变现空间，判断各类细分市场潜力与发展前景。"
      ]
    },
    {
      id: "work3",
      company: "中信建投证券股份有限公司",
      department: "交运组",
      role: "研究助理",
      period: "2023.01 - 2023.04",
      details: [
        "深入了解京沪高铁经营情况及同行业对比情况，通过挖掘京沪高铁及相关行业数据，对市场关注的核心问题、业务发展情况进行深入剖析，结合疫情后铁路客流恢复情况，对京沪本线以及中长期增长空间进行基本面分析，参与撰写京沪高铁点评及深度报告。",
        "使用 WIND 数据库更新交运行业周报、季报底稿模型，对航空、铁路运输行业发展情况进行量化评估；根据业绩底稿总结周报、季报信息，制作点评、深度报告等公众号推送并提交合规审查。"
      ]
    },
  ],
  research: [
    {
      id: "res1",
      name: "中央财经大学绿色金融国际研究院",
      role: "科研助理",
      period: "2021.10 - 2022.10",
      details: [
        "参与撰写企业供应链 ESG 管理深度研究报告，梳理国内外相关政策，分析供应链 ESG 对企业创新能力的激发以及风险传导性，通过量化数据评估企业供应链 ESG 表现，并给出发展挑战与建议。",
        "利用 WIND 数据库、公司年报等，进行企业 ESG 评级，对上市公司的环境、社会和公司治理层面进行详尽评价。"
      ]
    }
  ],
  leadership: [
    {
      id: "lead1",
      name: "中央财经大学学生安全教育协会",
      role: "活动部部长",
      period: "2021.09 - 2023.06",
      details: [
        "活动组织经验丰富，与校团委文体部、组织部共同组织“校园消防运动会”等大型线下校级活动，参与人数超过 200 人。",
        "组织参与了“校园安全知识竞赛”等网络校园线上活动，主要负责前期策划方案、宣传推广工作。"
      ]
    }
  ],
  skills: [
    {
      category: "数据分析",
      items: "Python (Pandas/NumPy) / SQL / Excel（数据处理和分析）/ SPSS / Tableau"
    },
    {
      category: "商业分析",
      items: "Wind 数据处理、竞品分析、市场容量测算、ROI 模型搭建、漏斗模型"
    },
    {
      category: "报告输出",
      items: "独立撰写商业计划书、深度行业研报"
    },
    {
      category: "英语能力",
      items: "CET-6（熟练阅读 Bloomberg/Statista 英文行业报告）"
    }
  ],
  portfolio: [
    {
      name: "AI 换装应用",
      link: "https://ai.studio/apps/drive/1TBtY-WdigRtApAtLmPtDLF8prdZmIdu7?fullscreenApplet=true"
    },
    {
      name: "AI 文案生成器",
      link: "https://ai.studio/apps/drive/1D3RYQ2vuGqqdnUmLJkcdvKj6Q78QGd9q?fullscreenApplet=true"
    }
  ]
};