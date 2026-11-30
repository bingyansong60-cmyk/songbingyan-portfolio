const caseStudies = {
  "ai3": {
    "angle": "用一致的视觉和状态承接多模态创作",
    "problem": "基于人工智能技术的智能对话与内容生成平台，支持文本、图像、音频、视频等指令输入，可生成图片、表格、PPT、文本等内容，并支持个性化智能体创建。",
    "audience": "AI 工具用户及跨设备办公人群",
    "decisions": [
      {
        "title": "首页重构与任务入口",
        "body": "围绕新版首页和手表、柜主龙虾、写作、视频等智能体，按任务组织能力入口，让用户先理解可以完成什么，再开始输入。"
      },
      {
        "title": "多端布局的一致性",
        "body": "以主站视觉交互升级为基础，核对手机与 iPad 的信息层级、组件状态和内容承载方式，兼顾一致性与不同屏幕的阅读空间。"
      },
      {
        "title": "视觉升级与规范复用",
        "body": "将新版视觉落实到字体、色彩、图标和通用组件，利用 Figma 组件与变量维护重复样式，并在交付前核对关键状态。"
      }
    ],
    "scope": "跨端界面样式、颜色与字体层级、对话状态及适配规范",
    "flow": [
      "选择任务",
      "输入内容",
      "生成反馈",
      "调整与继续创作"
    ],
    "evidence": "现有 AI 产品改版及多端适配资料",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 生成状态检查清单和长短文案样本，结合 Figma 变量人工检查组件和跨端一致性。",
    "verify": "核对长内容阅读、键盘唤起及横竖屏布局的连续性。",
    "screenNote": {
      "title": "从正常态延伸到过程态",
      "body": "语音切换、生成中输入和上翻记录三张界面对应不同操作阶段。设计分析围绕这些状态如何被区分，以及用户下一步可以做什么展开。"
    }
  },
  "work": {
    "angle": "让一句自然语言任务连接完整办公过程",
    "problem": "随着生成式 AI 在职场场景中的应用不断深入，用户对 AI 工具的需求逐渐从简单的信息问答，扩展至文档生成、数据分析、视觉创作和日常办公任务。\n\n智易 Work 是面向多场景办公需求的 AI 智能工作台，通过整合智能对话、专业智能体和内容生成能力，为用户提供统一、高效的桌面端工作体验。\n\n产品以自然语言交互为核心，将任务发起、过程处理、结果预览与内容管理串联起来，降低复杂 AI 能力的使用门槛。",
    "audience": "桌面办公人群",
    "decisions": [
      {
        "title": "工作台的信息架构",
        "body": "将首页、对话、智能体、素材、录音和个人中心组织为可识别的模块，区分任务入口与已有内容，减少多功能工作台中的查找负担。"
      },
      {
        "title": "生成任务的完整反馈",
        "body": "围绕文件上传、内容生成、任务状态、预览与结果操作组织页面，重点交代当前阶段、可执行操作和下一步去向。"
      },
      {
        "title": "桌面窗口与多区域布局",
        "body": "结合 macOS、Windows 的窗口和侧边栏使用场景，调整多区域内容关系，复用统一的色彩、间距与组件规范。"
      }
    ],
    "scope": "桌面工作区、任务过程和结果预览的信息层级",
    "flow": [
      "发起任务",
      "查看过程",
      "预览结果",
      "调整与交付"
    ],
    "evidence": "项目表中的桌面端定位与既有封面",
    "aiStatus": "可继续应用的方法",
    "ai": "让 AI 辅助拆解任务过程和整理异常分支，设计师再判断哪些过程信息需要对用户可见。",
    "verify": "检查任务状态是否清晰、结果能否定位、修改后上下文是否保留。"
  },
  "life": {
    "angle": "在多业务平台里建立清晰的消费路径",
    "problem": "恒生活是一款集智能零售、本地生活与数字服务于一体的综合性平台，整合智能货柜、共享充电、生活商城、出行服务及 AI 智能助手等业务，为用户提供线上线下一体化的便捷生活体验。",
    "audience": "生活消费用户",
    "decisions": [
      {
        "title": "多业务入口的优先级",
        "body": "围绕首页、商城和三大业务专区组织信息层级，区分高频入口、业务展示与内容推荐，避免各类服务同时争夺注意力。"
      },
      {
        "title": "AI 助手与服务衔接",
        "body": "结合现有业务嵌入定制化 AI 助手，明确 AI 入口与常规服务入口的关系，让用户理解适用场景与后续去向。"
      },
      {
        "title": "会员与运营状态统一",
        "body": "将会员权益、签到和优惠领取的入口、规则与反馈放进同一套视觉语言，配合组件规范维护跨业务体验。"
      }
    ],
    "scope": "首页、商城、AI 入口、优惠券及签到活动界面",
    "flow": [
      "发现服务",
      "选择商品或权益",
      "完成消费",
      "查看订单"
    ],
    "evidence": "现有首页与运营活动资料",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 辅助整理多业务入口清单及活动文案变体，再由设计师决定首页优先级并核对规则。",
    "verify": "关注服务查找、优惠券使用和跨模块返回的连续性。",
    "screenNote": {
      "title": "多业务首页需要稳定的入口",
      "body": "首页与相关状态展示了平台聚合服务的方式。案例分析围绕内容曝光、服务定位和页面密度展开。"
    }
  },
  "ezvend": {
    "angle": "把复杂补货业务拆成可执行的现场操作",
    "problem": "EZvend 是面向海外智能售货机运营商、商户及运维人员打造的一体化移动运营管理平台，围绕无人零售场景，整合经营数据分析、智能设备管理、商品与库存管理、订单处理、补货运营及人员权限等核心业务。\n\n平台连接线下智能售货设备与线上运营管理系统，帮助运营人员实时掌握设备和经营状态，实现跨设备、跨场地的移动化管理，为海外无人零售业务提供更便捷、高效的数字化运营体验。",
    "audience": "海外商户、运营商与补货人员",
    "decisions": [
      {
        "title": "运营信息与异常优先级",
        "body": "在首页数据看板、设备、订单和商品模块中，区分经营概况、待处理事项与管理入口，让异常信息和高频任务更容易定位。"
      },
      {
        "title": "补货操作与状态反馈",
        "body": "结合海外售货业务梳理补货流程及运营配置，核对操作步骤、筛选条件和异常反馈，避免只展示正常流程。"
      },
      {
        "title": "多语言与规范维护",
        "body": "结合英文和印尼语使用场景检查文案长度及页面密度，通过组件库、色彩变量与视觉规范支持持续迭代。"
      }
    ],
    "scope": "补货模式、新品申请、货道图导入、新增原型及界面走查",
    "flow": [
      "选择设备",
      "核对库存",
      "选择模式",
      "提交补货",
      "查看结果"
    ],
    "evidence": "现有补货需求、新增原型与走查记录",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 辅助列出库存异常、空货道和提交失败等检查项，再逐项对照现有原型确认覆盖范围。",
    "verify": "检查库存单位、提交前后状态、操作失败后的恢复路径。",
    "screenNote": {
      "title": "让列表、补货与设备状态各有作用",
      "body": "商品列表用于查找和维护，补货界面承接现场执行，停售设备标识用于提前识别设备限制。三类界面承担不同的运营判断。"
    }
  },
  "merchant": {
    "angle": "让商家快速掌握设备、库存与订单",
    "problem": "恒掌柜是面向智能零售设备商家及运营人员的移动经营管理平台，提供设备管理、商品管理、订单处理、经营数据、财务管理等业务能力。\n\n随着平台业务拓展及功能持续增加，原有页面在功能入口组织、业务信息层级和复杂订单操作体验方面存在进一步优化空间。本次改版围绕商家高频经营场景，对首页、订单及一级运营页面进行系统性优化，提升功能查找效率、信息识别效率及业务操作的清晰度。",
    "audience": "货柜商家与运营人员",
    "decisions": [
      {
        "title": "首页工作台重组",
        "body": "按商家高频经营任务组织数据卡片、功能分区与常用入口，通过布局与层级突出日常需要处理的信息。"
      },
      {
        "title": "订单查询到售后处理",
        "body": "围绕查询、状态筛选、详情、异常订单与售后处理组织信息，区分状态说明和可执行操作，保持流程衔接。"
      },
      {
        "title": "一级运营页面的一致性",
        "body": "梳理功能分类和入口布局，统一图标、状态标签、卡片和弹窗，让多业务页面沿用稳定的识别规则。"
      }
    ],
    "scope": "扫码开门、库存查询与订单管理界面",
    "flow": [
      "定位设备",
      "扫码开门或查库存",
      "查看订单"
    ],
    "evidence": "既有商家端模块说明与封面",
    "aiStatus": "可继续应用的方法",
    "ai": "让 AI 协助整理设备和订单状态词表，人工核对业务含义及各页面用词。",
    "verify": "核对设备选择、库存异常提示与订单回溯是否清晰。",
    "screenNote": {
      "title": "先缩小范围，再处理具体记录",
      "body": "订单列表、筛选与公共商品库展示了两种高频管理对象。通过筛选缩小查找范围，再进入记录处理，是后台型移动产品的重要操作路径。"
    }
  },
  "studio": {
    "angle": "让影像创作从灵感进入可控制的生成过程",
    "problem": "恒智影 AI 是一款面向智能影像创作场景的 AI 应用，旨在通过人工智能技术降低内容创作门槛，为用户提供更加便捷、高效的创作体验。",
    "audience": "内容创作者",
    "decisions": [
      {
        "title": "围绕创作任务设计入口",
        "body": "将产品能力放进可理解的创作场景，降低抽象模型能力的理解成本。"
      },
      {
        "title": "组织素材与指令",
        "body": "区分用户提供的素材和文字要求，帮助用户在生成前核对输入。"
      },
      {
        "title": "强调结果反馈",
        "body": "生成中的等待与完成后的内容查看需要衔接，让用户有明确的下一步。"
      }
    ],
    "scope": "0–1 产品界面与 AI 影像创作体验",
    "flow": [
      "发起创作",
      "准备素材",
      "描述要求",
      "生成与查看"
    ],
    "evidence": "项目表确认的 0–1 负责范围及封面",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 生成创作场景和不同长度的提示词样本，用于检验输入区、状态和结果承载方式。",
    "verify": "检查素材准备、生成等待和再次编辑的操作衔接。",
    "screenNote": {
      "title": "生成内容还需要后续操作",
      "body": "全能 Agent、对话中与长按气泡操作覆盖了任务发起、内容生成和结果处理。案例重点展示生成前后如何承接同一任务。"
    }
  },
  "grabot": {
    "angle": "让海外企业客户快速理解设备与解决方案",
    "problem": "GRABOT面向智能零售业务提供AI售货设备及相关解决方案。官网是海外客户认识品牌、了解设备与平台能力、发起咨询的重要入口，本项目围绕产品理解、品牌信任与询价路径展开。",
    "audience": "海外采购方与渠道客户",
    "decisions": [
      {
        "title": "从场景进入产品",
        "body": "用使用场景解释设备能解决什么问题，帮助客户判断适用性。"
      },
      {
        "title": "组织产品比较",
        "body": "统一设备名称、图片和能力信息的层级，降低浏览负担。"
      },
      {
        "title": "让咨询有上下文",
        "body": "在产品和方案相关位置承接咨询，使客户带着明确需求联系。"
      }
    ],
    "scope": "海外品牌官网与设备解决方案展示",
    "flow": [
      "了解品牌",
      "浏览设备",
      "查看方案",
      "咨询"
    ],
    "evidence": "现有品牌官网封面与项目定位",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 辅助整理英文产品描述和页面内容层级，再核对设备参数与品牌术语。",
    "verify": "检查设备识别、方案查找及咨询入口的可发现性。"
  },
  "pos": {
    "angle": "把刷卡授权、开门购物和结算分成可理解的步骤",
    "problem": "面向海外智能货柜的消费者购物场景，POS连接刷卡授权、开门购物、关门识别与支付，并处理欠款补缴、押金退款及设备异常。项目重点是解释设备与交易状态，让用户明确下一步操作。",
    "audience": "海外智能售货消费者",
    "decisions": [
      {
        "title": "入口说明支付方式",
        "body": "在开始操作前展示可支持的卡种与启动动作，帮助用户判断是否可以购买。"
      },
      {
        "title": "用步骤解释设备动作",
        "body": "将授权、开门、购物与结算按阶段描述，避免只显示一个笼统等待状态。"
      },
      {
        "title": "让异常有处理方向",
        "body": "欠款补缴、设备故障和交易失败需要分别说明后续动作。"
      }
    ],
    "scope": "英文终端交互、支付流程与异常提示",
    "flow": [
      "刷卡授权",
      "开门",
      "取货",
      "结算",
      "查看交易"
    ],
    "evidence": "已上传的 POS 产品封面与现有流程说明",
    "aiStatus": "可继续应用的方法",
    "ai": "用 AI 辅助检查英文提示是否简短清晰，并整理交易状态的中英文对照；支付含义由人工核对。",
    "verify": "核对触控字号、交易阶段提示、异常恢复和卡种识别。",
    "screenNote": {
      "title": "用明确状态解释设备行为",
      "body": "请开门、解锁失败与历史订单支付失败分别覆盖正常步骤和失败反馈。案例通过这些实际状态分析用户如何理解设备当前情况。"
    }
  }
};
window.portfolioAccess.registerData({"iv":"f77TcbIoVRcgL3ru","data":"pElSFyaX+bcodxwkLsRtkwgTuGfu4up17Zd9Gs61r+GWp+A74n/JpKuzNOaDQ62ldjboc7dHg63yDZMe5Qj5U2P9wVlX8CK2iIw1hO7/UO4pujyRTkm5rwpcCG2oIGjY3FlxPfmj8mOYuZ+5Si/wK3oiWBOM5cPWdXSDfH4EGWd3kTrLObfNK+OJL3atQUPRuukZZoK8ZFc8HKlScPK1T0UKubqiX55ucYbdsfzW1m23NjZMb3HRdUz6cxYZ8gfuadkwRAytY61U16fBFakNUt6hPWmyAQeaaY4W3v168KXFz5Y/b95bcmYhhWpF7AD8kAzt4qywbR9DGxzIPQ15PptoO6McktqnCJqU8tnVQ8VJoAjdwvDpCEYFTmPL/tO7cKoj2oZVo5Fu5BfrL/KALEv+1P00q3BOJvCzs/hcZyqwMPeLu0aKLS3IAW3uJ7ccUKpmVB+m5BAwWmYM2sHn6e6oOW32p4Uy7WdboCzt9BQ5Xh7Qu2OzFWB042GbuAbqAnDJXAOVjEwlHzToZLxMVNohUY5sSQMz5/U108It3n8Hyw3iM/xztB0BOgpcO3dkUGhjLX8wEdn/2IR/3MMp+CKj7ICZaoG/mIjN/SALjyylJx/idFB/QXYFzGiMboIbb9+DjZKQmhIahW/hWSDjjAocODei+oUKTHcmYrBg1ub4Hhs6fJSnXzz1LjS8rQBVUU2LaU+ecBvUSJmcwF04pdBqp83cDEZZFnoV7Oy38nsaLRWkrZ+qcnLx9hf5qfEKAj4iEaR9Stsdxz4gw4dXfjweNbkask/x/rsdS3AANifJeB9nyHLKrvZdwKrydEB4/EPXWo5851CWD6r9mCxj2i/C9DJKN7Ja7t6rQWGbqSI9UkiH+HCs/FTopezAYuUGfzC1tApoLlwZ7XaeowioJIqBceb1enuh2UWBo6b+lBCRWZyXWkVvtc0sJQqhfcpblm44UZGyPf0pfNhYbGLn8SUpyxrhp+yh0iyBe1Ibbyqujq0xixhX4UGz1o19cMuA7PnJpJQT5E5/yPBQlew3NE2QSOsm477J+VDZusOfT5dUVMBbDJhka3oyBMiBxqhJ4xQQr23e4AWdDwOqnpjw/0vXzTBv/9rVnWOVWdJmmKvE+X1V9l3a6wq88t3sVNK1XTQQ9WgUJGThppISz6kukLZlj+oT76iuchjGbKGAqPJGsf3E9RXMNcTqoswdOFYN5tWCUDFQGTEQ5/QRaebG5ddqPjGdrXYEVrGSYMHDr0ajN+PCNWnPeWKzQqKSaZ9YHJQKVildBk7FeSFQdgkgEKA89znwb2ZzgVd6XYHWqN1/jxicTm1WW1b6LYZvfnV1Pz5tDKiKaJfQNrR0nIX8Qy6EG26sCZLFR6PxBPrVHpfWaf15N53bvQ4oX0napov1+sNgWuKCP1s6MsJRRvHU1aYFjoGq9Sl67j52fU4iAmVRzHDnYR9dXbvFPIS0cNHCwGZA3hHYssh++0Sh1a2SG64gEd3z2JM24oPbyrxOjZ1A37xHcUhTq6Ciu3KS2uqxAf7LCdXmPN3TJ1eRv3fhH2Sz/vKpsccxpxgD0hl+RK9JOEEPt86Pop10o6aM6gPVdBsBd88HX6QxXzrH5xhiapsuWrw4kYU4KwMUHJzflY7+XVkt3a5YgUyuFSQn2bmfsFKQqIy7eZnfS8+QpN6nMMSGB+TKrAdO1C1RDn/QXHObo4AJrGIL955B+9Y4ZOPCT8+znjKs0441ByYBWM0QcQltA9C1Ilg3WdG/QkhjuQVZyBtPDiPHhA8YJ18PBTSx6+Kx1s2rpQv0hwWFElou5mTMbl1hQyH1pEx+i2mgpTDnFIRdpRqHsEP9+HJQ8adTnjOFNZPS5OsNtkBwf5XG2F5qiShHWVrv+jQW3FisFqvUWONb8UcDjp/el48TzkqU8o53qsk4M7Jy5jIpgmAY36Trhs3iyEp/EL5RJPX6na5MnxhsaEITQQq+6MqAS34+r7cBeBs0vq8L8orZ12iehEKOrROBKQJ3CUVd4OrIJsUAG7hvuAVqA1xPmeqAi4b83cSFdQ/lciEhOAHmjkrXcVY9x0tOXYff9lsiGR+4Eyb2DX3hdWR6O/+/O3QxTUpkmDyYleoCXACacxDCEOp5BB5sA53+oOWujML7HkO/0860jINWVSoXT4SFWkac8mAGwol64E7agNOa3gmT2F/Ay2Obnme9wCBsyCkHIGwkvK9qmVC/co6p3C0IzhmhOmpwo2QGMia6lYXpsLhATO3ziSgpV+v8hP7sWGt9Oc+MHBaH5ZyMSQlY1M0rvxbwHW15PlhfZRB2PTv7IpuIbfqBPl73axUgqq96KI4KH5jY0loZPwGdnYOY6pAEEg8UEpx4Qc5/J0hdBWZ/3bl0XOkSBQASDhpPQxIU4EExRF8b1pzb+SjNhcJlS6XNCxknrws6Qz0cy9nj4iHzrtgOT0XFP3u4wypW2UNvQU0+dz/wARKIc+zzYEqbXeEMV9KNM8kO8F+502q2nvjaMY4y2j8jUB5AdUHgWF+PE5HyB3sJtUNyanhErjuvY8Nlt1G+kyWunrCjLUf3wWGxHzPnAHOur5hatyIiZ/1XHQVZw+ff804FgPeMavr0zHF2HhCW4eZ552JG6j5lm8jfvzgEZn8wKa/ZPflVhfuHTptIXBIYDm+NMbb3PWBsIrv+3KX/zmwENgb6baDGPybUB1RK524ra6yDdTQBaM3KuI2AnjshAZjiUvWBZ61ExD8SadZ7KaUnN1pT0ntwinJfmRfz7o7Gs2U5jvwLeOzoewL/lCWWPekgyh40exOCXtCOiIsnc85wm4kqnV0AOddA6csHXmMDYi7Ha1w8mPocEgV3z4SMKqq+mHaxrA/IQZlcjOBdaufW6dzBmpKfcfb/vGr9SK9YuuH8XQZENZu2Qi4br7xra5K/WQpdLx6+6WFpyPPtFnE3E/xz7N7Euj7JUDb3vpu3QosW7N6YzqRCUZ84BvUaGT6dNBpAdtYAg9/lIaD2y7lZ4+wtKUhYBQnohE7LB3MhrK+ALqNVs75oVWho/aPrhEtna90NXgTvWPrUnNFSd6Lj3AGMRpsDnJPM3SnIRpaOsxHuQs1yAS50qS158rfVEFGIq/qylL+NyBYmcpar5ZRbdZfxg4NaYL0YTmZMHmQjYX6NxXQXK3iQCAv/GLBlLWAtEjxaNplisFM1VqGluWMMHqhHpz4AmwhLlDrcKKx+NTDo3OY666cv5T7bRLrI4YFQD2muznDIeJWdvB18BaU1TMLsDXoaB99Kw9p7QmQLGbikaujcfEGgAzjReD3RWzLOXMEeEB5MVYE3/50n0cr6m78dbJisIcI4Rwjm7hZ/K7ddUDOm8/gfsVbewzCENGe2KCEe+gB8+nTiDabWjc5n7NoXW7GDTN0dIK3PvYdWgPKeGkgUg38HjmF6XViaFNHPHeJrBhOXg2BN9EEQJj9I342PF7Rqu5Zbvtn6EqW1a8q2sJdJtZ9iJLGoMOiLWpjvqc2O3CGrg7tEt5GsbqCmYMIVkp5J+3Zmgfs6CzpJ0n2HdCKT+zQhN/AePnkCnOaljKHZmeBVrSI2aJFimZEdsHCaiQTeRNTLeQWoWjt9gRlNngrub+hbMMtn6ViyFC7cn9R7AnNtNDh846ozuWtHjiZ78BZqqICRpPFtd3bblHhnlTwgyjvo4eQ15UNnFu+e53zAZ7I4ZXRohZVzY/cK+QmGls3iwQ4UPBXocaFVUBjYnXbxnvFM5U7LJhIC32gs/MjS+NoAd3+vLye7CRYjTrx8gwEx7IhzYNnoSpSENXFcesICEasek2XTMWSMssGeH7Uk4WVKuL3LQSKTvgxFnsyIr3KBHKW804xeGoyblPqpxVLxx7y4LvqhwENx990fNDLQVHKRLSTq2xIxtuyTlYAbNZlsKJF1GU67JnmzEEX5szoXz3lVQCL1kFkxWvgqhX0FdPb4wjtEE4ZJB76VQRwRHwAKZQtJ0qM7o2M8oGnXSy9+US1roOlTve49GhXkTec5pr17tqZ3+YnunyxQtrL+TwTvVPumDlNCXRIvEWwN7A7tfR6CYlLuHZkihm7MCtLQH438DbuVnJ2GlalwbGNqnfeHaF6QBu6CCpZr5gKbzAYDeSCYP3YrH5I89cRylUDeOc1B19OFt/TApxJNJ/txel5SUcToLVGJnht6l4aw+SQ8IvBo6uyKo95POqwVoVV7dXzbnJWAtprcwjaCDbhXjsC8b5v/38P09ui+DQuP9jGBof0vWPiix5LrYeaJAZOHGu26G/Y9Dv5TMK408r44Qf2c9apaI3U2sIgvAgiQCJZ6VZ9TBOQWzqH8R4NB+niq5twR7TsQDyeGtPqC0xsjNIyA+Y/PYXhNtHOEWjIHd1IOTfPhWMybyAYUDBS62v8O+J3HVxrEDjQvXG0SOdMAZjZ94IRbcPv4P8UsIoWq2mOPFXWdb5uwdrbNEwCwKnryNSyBA/nsLYuqtVWSjj4izrFIyPKfD7R2xcUSZm+nvfhjFGW9/QMJrQytKlJNvq5Fi2JZ8s8v6Mae7SmEaBXym1cY5xC7DqjsqN3/rpXKP/kNSedB0sPAUOMkjjOTdrjxPy44uzVFatHHlUfxabgwOa7kNQeCbDyOGVYj2ZGTc6A9heRVd1Tp+Ox5jZvhcqxnWTlN/Y5Gv2b30CPJE6UXN6d1Tbqd1wGcVJvlMOKJzAtLBRDsRbwfubR41oCL7ZIHCmsOcZwxtBKNJg/o0iC5I6W7gzcZfF4if2+Jb3+Ok9qur9NKhcVP83CrTv5CBsR815RUobE7XpGi72Do2DQwEISabUrINLchGc3kldp0KQldaAST6ntEQcrgyViu9Kbdd48WB1FsjZmstdHEk17iLRCsZwY03dvCDs+53Z9pQcm/NrfmYA0VoBX9uxS0LB8o6wJvQz+k0+f0DrXxrIOO6zQNsGrjBfGt27Rwn/2kWq6v8Avrn+eBsCQOtNgl0Y6CcCxQPGMxeoEhyqt6Sgz8tQiHe8cVsKkYEVbzLDe5yBDUVW0wcGJXub2pGSk4W22kogO2nB8geuVpovPv3HCViufYfoZYZbB247abeAVkuH4D+CEkz5ddlz/0cmDU3mbOhEZUOLEnOJuuulzNE/nJmnkgTJCRxrFXsgwdkMBFWUlm8+NdOMKubNnVurdrxK4/sRssHYZ3Z4vdjoL5YzZdT0af8CZ2pOzd1Ol8lzXsqjC6iZ/IPHDKA1USa4s6j6/1SR1sig/mBKDezJBcAadPVAv4xXL8d4H3CX36tt6zPCpT06LZ2hR31YF9ApldCjbjGDbb9F18hZO0ljVWmqllGvO4jLMFX2M0rXyCn2ujvYsJonBLg0gykcgv0GYJaewTt90WeH+G8HUqADfbsYOs+Vb4zBJg/Xuyw12orss415yH7l49mbN/9ECmp8H81eji67diAIj52Z5rNMIKi4qixHbBSXkZv6aDqp9UcmY40zGlB8xqgWF6zEaO3NGLBcnrpYp5D0N8DbIN21KhlaW1ZlWnyk++QXApJtoyMCWzpK8SvbJvrPloJ6eTnjU4jrjx4/WlixCQafUxEfFGRHMbDLItj3/MvgTewu2e/0FhmEXY+4OhCg+4/NAEpzXeeUCez9UrlnX2qARcgabplonGRscSwIXYgEZpgm7j9aYgyBHIQswMfv1BbDCI0GTZU7rh+F+k/ZOOjit4eA1FGa2/YRam+a0X2HAij7QjUMWZ4oo7G7MMJ/pzuINq6yXSeDqkGkZn+cZ4ZEHiKv+agC/0sIW9SloYajCtU07MCrOZyP6SqKYajJ5YPYwJxk0W60kgh8UVEMfNzrJ6JO6TJ+mcugM25Z9Dwzr9w+2facM9UbT2TrXNP02Ywv99DYdGCNxdQaR2IWpo/cBkbpbqXTqrxChnsqCWTcSTh7UbJjsEyW4Ui1twXEB2LHjk6d2lH35ue6jdcJv8HD0NKGaxpDOc4oZMdAqOo1NflVNEn6dKNlkZN1k24pj4uZnt7twlWkEKTp3QddWrdDWHjVOeOOm2yzRv3Gt6YWpHKtAr2FLakjaUoTI/yghtl6hIEsQ8pjBR0anffAlh6Abpb12aJWFi2Navlk4FtLqwxfKHT7XyIK/6rJg7Mle0nVbwUoCJkvLyYg7+jX5raxp/dd3QDAMiKtaAR4FEaQAhHQm97Dgls3j0jef7YrTfky8RnUJkdKPu94PbWCUA2cMdlpMuDWE0Ndnbawy2obfq3pXId9yaNS+Av7HprTn0MOuNTldbKOVI8Cs/E7l+JL7a6pwCn7WR0it0ktC2F6LyEpTK4SL8bI/5yNtKiQHM8PhQOGeNB+jQfizffXKCjhh0hx4qyaS7IvSEtN8b5tO4iGmh4v3BgHdA/NIygu9/v6uf5gLuH05o/xbSjGVLzvURlA7yme0kThyf3V1U45kGzy4ePOEOQ1ekzsyVM4bAlCbN30ElxgIVL5OmQILerZ+3nGsx9v7T1VQ1jAtaSPtrSsITQZoHW2UdbisGzcVq0SQk3/NucqqQ2DJLRHMUx9hkpVx5nOsVrWf00ffUAWTkiXbH9dcTn4Lt/7qpivxGu21wgk+WCKVs4w+7lhWRtjR5RQZ2Kznnf0Ti1AJvqq+oewZ+uNbIJ6Yji+EAgaknJbJw/kjE8SIeFk+SuIIYO9oWfUb7drkv/iFfTxFDI98v7K3ugtZO4yhnfAVQTMCAOnBL4ZDZeadhYQC8wbdxB895jxc5pLC4C2b778NvUH9eY11Aic4DATqWU1/WfZwZaFscML0fWuKFtyZ5QsVaFcyBd1nk3Rm/hQmvMkYvfk4jKJCCOA9PuNgjbA0QZ+MtEex60EI1DnsU29i8O+oxISFil1KreQGeJUbxdTbxYfOxHplo7PaX8Yg7h4xHHSIufaOCQXxz+fWYn+bmaHVHcVkjB614cbuBrAebCcCy9GeBBkvjqH2s1eHbNHjh3X/gDgMmtJW5J5G9aH7MOodkxYas9w3WhaBCQJ6NYb3JuptnHXXARNnTa/YMd2Cula1Q9ODt3SJ2gshSojdifHRm8E3SqDc8f74Gln7Z5HIluQHTs5MzZcR6NWUPLAgxvl6x4Krh/BKz+3GymXxN/Ymu5iyI+yrAR+grL3XMH6zfXGq821/osYHcouFuHOhASYZsIUS3w765HH3ChTCK2aVb01qYMiYUbQY4p61SDBLBGMi45BnLrEii6XSloUifChNCItpR6DQGnqXcvRRV2hBz7YCP88AyIfXibtG6TPRODCpSsUhk7fn/yY5aqdbVc8Qku9MTRmj1MmWHTP2GQtc7P9T+NVCd0vQIdNk/9iNY9vBh163I11WNfhuzdptDw/eD2An2M7+jZ6GjdRz7hwXT6d1+FfzF4ZW9vYx8DX68/e7tn4EXtjmuNYWN0E+AnOJ571jqOHppAHdTyUPMc2yjJ3BnRESdf5+fz4RcTjrb8IcdsyKn3Fjt7oLp+iQKfrxSBqSaaeuqM97H0KtPFeOPudabDW3ps7Z4AaaaoyKOTamy9o8O38Zr4UD0E9H8UwT4ea2dhxIb6BkwPIiaqLZgkJltLHJ999TjD+a2y2b1pp7Y+rJ8X91nri8C3PlqRu6ElQl29T/MybFdyk9IiR6hkRdNxQSeOBIkCz08pYzvl9gvjaX8APSgJqBYiza73aXG6yPZHldhHA8bjQuPl0pgikkLUOVcQtHQN+J1Yrtm52h5cdbDgekqxjWmcQx2mU47j4eDnh5+3KmFdmYgM3MDplxA1hSfPujn5hw3C9xi+Ijf1VeK85+ar/QbCgK8Ziv3U5V+Bm/zwflwrvP68iFWcTtmNDCFGhzGr4h89JqnFWwCxFme4/KgJ25opKZ92KIwtjKIzi7HVbwRhmN+ZIQ51pKcXWaWb9VG/C4zOTLs9Zc8ege7c6gzYFY/fRCaWObTYeISXDxgdWbV0x+bKRkFBkv8QrdE2AodnPikdf8SF0leRI9I3Gh5CSQBAI9Kn4cYMYje7wVsXofFYImdYiROX9nbo1Zw3274bapaDNYJQfhS6YYyKM3QC3Fqs2fk4FIBrd0onqdd9I0l5RsSLRqRgMotVBzTYf+Eirq+XpXkSUcKFVBpSjN90zlpSBe/JeIFeGYFRR52FbM2icNwnKDqOPvX8/X7YEhIR2C4+mP+6hthO0BlpTwoAxlTv42PqeNUa3UosNy5C85WnWnvM+Y0KGLIhHrcec3R7b25EBNdCG6NWbxR5UERvegSe/HcgaIztz1MW3FhjeNNptoGYUKotPJhlfVUUWbL1A8R7LouRh5JiL8oYTCu+PyauZYGSf3onegdszbQSckXBAuYmijci0kWS0dPGjgFmp5pLzm3b6DtWm40r0hiV8FHwrpOUSCa7uNI3WvTxBi0AR+16iUtmTfrIVHHxXg071QU76Lz2jtHiNzUTzBi+5MayzMLouHzejQ1HuVJE/MCEzDSmUrYL8JpEftL4dZvfh1y3Td7mhTmJNV44eVpRA2sBlGxVFHX4eyLUU35zwlJ0jc6WBJYn/J0VZKE35cFEkXqNr1BV9/cQI6tNjy40kseqG42rUXf+vKYRspJ3cNm6MffG1gMDKjYkKmwyKvLQg07pA+7rBrC+PV/Ok86u4Jo8qziayKzVWh0sbKPFi1K/jgIYViBZ9eIpBdnLsItI8P3z9Op12UPWG6nHZheEwZgDWiZJ9XBSa7+wcD/aRrdoJ5ytKs22CD++08D0WpNhkhSr+/+MOMwEqcgRP9RMpvsJEubKfg+b3nON3t0PtOrzkUIoH+OOSaIawaXMxAdCsU33ZKMyn0RAKkZx3Yz5656e9jHSQMlVl8k1rPuYphY/LJYoyANn2n8UK4DeHEfx+8svB27tiWhuVWvpteJbDlugeznOaWNv0vJtS1MvkJYK8JJzi/40zKela6ts20fTlj4UdWSYykvhRancyeBSYdslUWMDH6GGzsWo3ss3Q2+iB10M8KIxCo/p/44qNK0ypyujbPq49maGKKyb96TRDNCJ3o9C31zbSA6stdmQ46k1e60aeUvV6as9B4ndeZ5KuFy1AcKSICjJdXpK5Pw8Ob5eRbuwwrlc9g2zRHyjYcsKR0Wzb5AWg09bt+pOFHuK8u9QMuE2rtaxIMkwL7DqQKRtSSt3yPKzzLKxxZtcTSuLF0zeeHOMqhyLcNl0nJH52qFsZth8Ot2DdwfnMi354uBbIDu9k7e1R50DTsZ/tsoh9+yh3TCQ38qbHcmr7WDAqGsXnpCuWPQ3Ur81aYyPLfodoslUUfCuCuKlHtnvxsa0Mm8/T2pbnFJ2ZjGDC3jgZl3v3RqPcWYnBN1lN88QPHuP5TRzBgnsTEjarrXX1Ruq8AIXbllDg24LBmScU0KofWfTedge53zJGnRJRIT3VVuNsNkvyNAc4QemKSM7TaNKXSl0JSjfS3pSRrv/i2wLE77LqOOnHfhuAbd+CdUI+bX/e2jkRXgyMYNoViRQKfrCRdiFtUomvEcm1T0VfknH57PTCThUo68hdppIQwTwMu5rZk+SmHbICpF8gUWOzdemwlXhANkbXPJRIKVZ652vQfypfyOyLJ4BnjYDMUTX9IHaHK6G4BMvQVHlkfopqZcRrYWyng2a11R15X7Fyeho14muWi3AED2tX75YpUd2ZJpX9Z7MsUVL672HTBkPe+c+FqZpM6ZWOq1yu4zsu841/K8nK0+zDM97yt7dNb/0EfoxluTeyP3XR0rfDYZoOW+cWaF8UrcX+OtnzQSHH13uEainTkXAdk2Dm6mXRkYKpkph8TXLBIAbpzsqcTIJlAwmXSbA05eCBbxtSWg0wIWd9u9GxASqdg1yOKIpHkDYdeEVcBz4PcMftaXa9aE6m7LY8k40ytNwXDLRCKLbW+t3S2Ra3NooyDv+pmuQgfimqXJmwZs85ou+ZI5xhQhAcqt57FeqPI0tXApva1BeJq+UK0KdlIlThIbCJbPeNhiByP+9IJ3LLrud5tt6zHZHQUrR1mR34C49nvVG5X+zczeLwt0QcbHqngDmkCuXvI5j4XT6nC6Pj+QIB0GLYCIx+TgpglqouNfuPJS15AC76VOH0XLHK96r9bZNEi/MVc+cfaWpTbNzCWVgxTFYM6bwu3HfGxjKjo8mUpTSbFv34quCQ3txPDQo+8x0gI92GvyhFsJBjxmkm5sKtY8xMmqSCJ35HVZedZh3KPMjHv9TDB+1NSBeBWgbRGDGfcbsW/6U5BLdd8UYArAy29S8hVXEF3UZetIEO7uiarnR8ufu4Im/In/poCCMKMn3t9QmZG3pyQggO+Hu5xP9Xt0Vd4Vl95a2rSXY47PFHba3mVassMa5nUc6l85odTOGzmqwHTFGfJoBvMIp/HBcmq9b5GH84UmmsHyq9Zyj43M1U098BSiszk4gAVkNp2wRxWkidCXr0Mb9zCRJLeOTBqX8MP8T2/rkwjh7dKSUac30T/ICi87zo7s6ugav+lpeV+J+i4yedyqxtJ48owtPDEWAXE3T6WcQeOiQwl93BbbNx1bdCk/+Mt5FuNVqhinawKVvwg2V52zvG6MjNNSUfbMKTt6FnuHjMXBBoeuZlgq/FK4HwYOTztWXQZp9zkJEx1jJrQYol29xthqenBrD5Irpyc/2+rBZUJWjOAj81FBb3AhSe0/nrfxIn9xouAT7E+vTGC1t4uMPZ7gpX7DL6U4CJbXmJnrXRJIe3rIMYiWUWV2P2+Ub6ComjLxLu+Ot7D6WCNujHUXwLhxVDEVQk1b1bH+wmCNPjLgJf/42NYe9SO4aNFA9V9Di2OhOyKoG4PK5ACms4KzHAqu2niRvtd+sFfBR+tp3bKn7ZCBg9BFeHr4Q/jaQg1ZvqU+U2/KQKgkwpYIq6tTxc4A/Fosm3l494gjE/wI5GgCFoDvSd+tY7CcBkOEaNItUqHQO4IM6nh9VLo42hsjRj1gmvkwzCG2MCJZMAGdE5wFW+QtmYfHsYlMFRxPmmW4gOUtftMqN1pm7joh8mIvfuy3C9oEkrzzV8BumUZtLfq+UdS0DgE1KVTX8Z+WaU/UnKGutMM13V+dCaXgPoJjZcZhx1n0EKWzE09eoEMsUcV6w9EFFzbzzZikQHn+iN3KV6MfFPT/wic/PPPB6VgSisycAlpizc8i9xk+GcEU1Rl/MGKdI0wxquEqLr6zs9UhLwC1gMCTZSrNkNAlIXe7NhKFLvcIlOMk/l8wBBodjtQ8YEUZ/lqg9NiC3DwWfOzIo+AyMx6wcrb7wIrfy8IFz/chTklFng9ipGv7OKW2PCvU9bfIxgCLOLZoJP6vMvHfROhtSO8fUcZSDOWwiMtxYqlrx9Hdpmuz8O/qjDaPlKlylr47KAB8mIeg4h7qGLIzyAkDAj/heqwd2kvKOcG6NOpzielQa5oL9J5hqSz0f7jRrzWDJqLJvFyNc9Nwcr4yMvoOWfdW/MrVgbUAzeNzXZOhbAn9Idrc7lgp4h+LjjPJl2xV+B/gbu+vTIGDsyUzqKIKPHBEDICdrjorkh7t/v2DPikVTlxU4IcPPaTWPc+W32bewZD5uQjtokBBk+2xt+3neiqFdAbtufwl2ylkbZz72LFVKXgpbTTeJYZcc0tiHjDSOLCyRrTaggnoWXkelz7rrqX13AWZOtIwIdKu4F7t4JKufmC9qKvfmS54ykg5pFIEgirrhm2MHEIqWiNa3HkukSygP1AexYYsrbCbK3YlW9y4/2HY37XAE8VB9Y64AnQL3A99TjjNO24as62Q9pFiM9eD+P9EBHzZNLP3KlLNXRbSOUml/+EioiewAtjs5b0IaC8lypuSW8/NJpWaz/vR/ZHPNmaeEpo6viIYuimkPKtAcrfPXBnl/srsBcGq2qji6dYCvQceBeJc+uTID26uq/1v6eafqN6+EBgp0RbxZk+t03CMpgy0eNk39igryGO8rhlDmMVDgEp/qtQ5sRtgR2KqIUee/Uf/llS00ofOBxgyeYnpLpA6BfWAD0pdM5cRqpD88fdkVhyyWSpczeVfvmQu/F1SOMOYgVD5e6oIGzqJh9RPc2qGU7s4OKBQBMN3bS1QUpGAn7oAUsVUWabZgS6cKGQHu4Zb1v6hG41Tu9MzC+9CanZ/+9m0ygm+Ptpeg/8TkGxMQPxlTNOdhTCKELT178obPEYoQcjlKzTh/repfuZiwgzhXVtroQYDIrY8oX/ymEZtiVyzcz1sj1S9wL+wdDNQTPTRdXOAiPvdj+y9GVHpPDPfGpNHP6iQ4VRpi/yrRIWQMcCDTB15wMGQqlt+cz/Y1OZt6lh/ACFOQagE1VWC3QqWiStiX9wOaH8+95PvOwiptclPAnttklajH5GoYmGl3Q1Ri4qe/eXwq2cecVdGvgO0YXSXBwCIzZi4rroNTgEPTDX5f6YO2vxK20mHjIcpe4yLyq93PDdcSPKqTUNx00RQB1606tHbw7DgKqjkcHUBCH/nW9cXmrGFqXS+mjJdSHfFVo86eyWOYcoBOH8EJwShJncUenmPRQXK/22JDHYBDH7V0bRKIfz1PE08W7hEBxNNTyjC6pZEV45hiSJm6U0I26Vinu/E3UJ6XlxSWNdpki3+baT5J+AGR2dRMasLaKOtTcnQBP36C4YcBjsvtxR9jJXKFXXMPN2CckpppPacA5E/J2RNy45mCeXBWzdcKi97507ukj5oHlqE5Fo9CIbx/W3T5Dp8rPDCe9oTXt4gyb/mYRR1/nSAuj+yeC+LMfZVDCNZKeyphwC7PE0kgE2LbqxY5Fgi5CbLSLZRT2qf7Wphg49+NPyJ8WAjhcuLniS0KrWwfzbIk8Dzt3PGnI6RS6dCVZtcz9iiVAgvZLuhfWfQ4D1rEzeM9nwBdGTDN41cKr+yVO6BSAiSYALqTefFOJvbsv16B7UwefWDh/J8p9oAmocGmXR8yLwfd2Qy8aAFCIZq4PSzzcmNTlzziq5y154veyfMWjClYd2UbuOegDy+5V32cDlq6P5xZNN/PLMs6D7NX6FWIh5hr1K2Kwt88NxqqT0qvXJAt2+2VeATnzvWa62bXa4d8mXnt8Vq1dsonGC6QxfD29r0bAgMHkdk2afeBfFzoUP7LljtYBvBrez7CO1mntkEDQrhruraWU73NVreWuHz5PiH2UK/ricmVBAryHiQ7rCxFX58B42J0Ne32jNhyJmWcFOm53wUSsPR/qTlo/sdULA7E7RzWo/tauUyu9ChUo8E/+HG3OzqQ6LD0WmI4YsZ6nivmJWQvRyKCBBp6sDeUyu30IMwr8bcjKfcH564ub+Om+/J2PCmxezzwgMEUF6zeBcZYW3+SHR7ParnHnCFNzi+ef2R7qDBwj6C8jlfKaSqM+ExsCepI21wDFgbX4sgSt5PXiNwrhHtAhtIqXx48huKZ8PH2jqI/bE7KBm6xqU10CMEcvRQ/Y9NzBUHVtwaRSeDK1zMyeLLdsV/FmfLzOPgYjPdjh93UiyV9HZpGam5oLpco5ag1sWTqUTdK0VeGlQ5Zwd3uVqHA8J6wwz8ocCJGnnNcBRw7/HdhkZZq+fy5z7vZYbq+lMFKHsOrlpIS/S+iCGYquV0fVq0+esjvCN7vESnuLkJPeCZL58vCjTKu9YINHEESRl7nYeS9/nH0R0yulr53wufQPuvE6M2ZiYz4pshz10scyyROx6/UoBOLv3V5VE6X6lsECC65bSaAhUIXG4qSqLMlerqWp+ivtiwm+ycWkEmHuOV8k0Ve2sGpRO7J0zMX7t4tyF2ly4XhwS+JZAtMoyvk+d4frrjEJMjSC4cOOtuQObKVNNbWaIpJLO6y7ApF8S1ecJnnYn3aUALkNFPCKtDtxdgCUYpmi/WJZEwK7JR7ml85nENUIYpeaPebEMBKy7NGopREZPUVXOpWIo2Lwl7O8tDGiG3SoUh03EkT36wzwvZOrCEKjBkdl+29UgYbRHU3b+CG+8klsmUXKnDXlC/YaOM2ubagUfvqFongYakzILuRBXT+lSd7UHbGProR5AjUf/5K6PN4pkEeLcMBXddNnEra81nP2vC8iLo5ddqHQKQnxd6NHum6RfvKMdoRd1V/DRdA3s8BeZHmUF8YN64VmoL9fTsEGZFal5+Q346i0BZchEeytX3O5197ihrW6StDT5L2W9N8cskNpm8CaNyf0GwiOU9a8M9PH1xKlRCR+DQUTwDVHPlYwRTrsC6j2V1icl6AE/l7Z+Gfi0wSOu1L3bkDGxjNR/k8xv/sn/tJtIM3Kn56veKPzUT5mkl5qjfUaE7v7BXW/CVavxf8fX7e9kQFOr9H86Sga3Ro/IoFw7CkPwU5mQFp2rGBIeBotWEXt76wRcH9wu1t6NsRODTbD+EYGN2sXoLt/ps3m6nKKhrjxWKWg/MxaTyogErfDeioFqmPYR2el7jvKETRDXblwjTS8ED/STRo3keeF5dtCDKxLlQz5iW4AZkAw7dTnEVuJxtdePeENwnGU0a9Jl1iHaprcKYBG5I88vCC8y+JtFJPxm0qTUv0MZt6V04wMY3SLNMA48460FgSSsAV61CO/ggIAckBZY6kF5GXNZONy1ORYBl64uDalIMZrCVurVb+J+sACwoBy0vXFk1FUTQRTkNh5pr50QoGdxrYr4AgIbLdNX31nS33DUHl7UTMkl/AALAvzyoeRT3vXpw2K6f4QFFgtyml5Gxw11yMRJ7KM5lixFRCeF+9qyUpzp8LF7KGZ7Tydzo5hQom5N7YgkdNFbRyxIdtP2LgI9cZqw84S1m9Hs/anZJAsJmIpsegnUNXEE9ET/wSdN/+5PtorLRo1EC8agMX9N9rNyBNPBJjqvo3SyTGDdYb8G7RgMQMk5P2AxPhhaFj9tvEnWrPEyjvyHn/DB0lWUvNnvDiQWTyizaSDlxvLtDQuX4dbIvJP4xAUrv55XFqoCV7IM+xVWd7ClKm2P112BA7GvURexLB7dHgfj8sytts11vslrhSZb2Dn9IObQ/+sXAIhTDAKNUDv/UrJhl9AW07VKT6uPXbM0irQhFvM5QGIfXY+2Pp5j4UxpUIgq1N7KSEFp/tPHLe5s9WrmrGfEVMK+uwcCaIOvFarApfLwxH4LrvQ==","gzip":true},"portfolio:data:caseStudies", values => Object.assign(caseStudies, values));
