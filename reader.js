if(window===parent||!parent.portal){location.replace('index.html')}else{
document.addEventListener('click',e=>{if(e.target.closest('a.home')){e.preventDefault();parent.portal.home()}},true)

const data=parent.portal.profiles;
const $=(s,q=document)=>q.querySelector(s), all=(s,q=document)=>[...q.querySelectorAll(s)], motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches, main=$('main'), head=$('header'), modal=$('dialog')
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'), pct=x=>(x>0?'+':'')+(100*x).toFixed(2)+'%', pad=i=>String(i).padStart(2,'0')
let focusedGroup=null,m,mode,num,part,split=false,until=0,timer=0,swipe=0,touched=0
;/* Display language and grouping rules only; never changes ledger values. */
(() => {
  const values = {
    performance_methodology:'业绩计算口径', strategy_map_candidate:'策略归类待核', legal_entity_identity:'法律主体身份',
    disclosure_example:'披露示例', general_education:'投资基础知识', industry_context:'行业背景', organization_team:'组织与团队',
    contract_definition:'合同术语定义', third_party_context:'第三方材料背景', third_party_comparison:'第三方比较',
    manager:'管理人', product:'产品', person:'人物', strategy:'策略', relationship:'产品关系', unresolved:'归属待确认', fact:'资料原文',
    manager_viewpoint:'管理人观点', manager_view:'管理人观点', manager_disclosure:'管理人披露', documented_fact:'材料记载',
    disclosed_fact:'披露事实', analyst_synthesis:'研究整理', analyst_inference:'研究推断', research_inference:'研究归纳',
    marketing_claim:'宣传表述', third_party_claim:'第三方说法', third_party_summary:'第三方整理', internal_interview:'内部访谈',
    contractual_or_channel_disclosure:'合同或渠道披露', channel_template:'渠道模板', risk_disclosure:'风险披露',
    reported_comparator_performance:'比较样本业绩', reported_actual_performance:'披露实盘业绩',
    scaled_historical_comparison:'缩放历史比较', reported_historical_window:'历史区间披露', reported_historical_windows:'历史区间披露',
    fitted_performance:'拟合业绩', historical_fit:'历史拟合', historical_fit_context:'历史拟合背景',
    illustrative_scenario_and_source_scope:'情景示意', product_matrix:'产品矩阵', reported_benchmark:'基准披露',
    reported_actual_performance_and_composition:'实盘业绩与构成', source_disclosure:'来源披露',
    source_disclosure_with_visual_boundary:'带图表限定的披露', marketing_claim_with_historical_chart:'宣传表述与历史图表',
    source_disclosure_and_marketing_claim:'来源披露与宣传表述',
    documented_as_printed:'按材料原样记载', period_specific:'特定期间', current_actual:'披露当期',
    callable:'可引用', record_only:'留档', internal_only:'内部资料', illustrative:'示意或目标', permitted:'合同许可',
    historical:'历史资料', conditional:'附带条件', confirmed:'台账确认', high:'较高', medium:'中等',
    confirmed_in_material:'材料确认', supported:'来源支持', source_assertion:'来源原句',
    supported_in_local_materials:'本地材料支持', active_or_currently_material:'材料涉及',
    supported_identity:'身份有依据', unresolved_identity:'身份待确认', supported_mapping:'映射有依据',
    supported_by_local_materials:'本地材料支持', not_applicable:'不适用', not_disclosed:'未披露', unknown:'未知',
    research_ready:'研究就绪', complete:'完成', partial:'部分完成', current:'当前记录', historical_only:'仅历史资料',
    direct:'直接', indirect:'间接', pending:'待处理', not_verified:'待核实', open:'待核', closed:'已关闭', resolved:'已处理',
    internal_draft:'内部版本', communication_checklist:'沟通核对项', keyword_located_not_business_verified:'原句定位',
    internal_fof:'内部多经理组合', fund:'基金', master:'母基金', feeder:'联接基金', share:'份额',
  };
  const fields = {
    id:'记录编号', kind:'资料类型', body:'正文', date:'资料日期', ownerId:'相关对象', ownerLevel:'对象类型',
    factIds:'依据', sourceIds:'来源', review:'审核记录', scope:'适用范围', nature:'内容性质', usage:'时期',
    manager:'管理人', product_id:'产品', strategy_id:'策略', strategy_line_id:'策略', manager_id:'管理人',
    manager_name:'管理人名称', person_id:'人物', owner_id:'相关对象', owner_level:'对象类型',
    fact_domain:'资料主题', statement_kind:'内容性质', usage_status:'时期', confidence:'证据状态',
    callability:'引用范围', as_of:'资料截至', disclosed_at:'披露日期', effective_from:'生效日期', effective_to:'失效日期',
    source_locations:'来源位置', locators:'原文位置', source_ids:'来源材料', fact_ids:'依据', source_fact_ids:'依据',
    object_id:'相关对象', attribute:'资料项目', value_text:'来源原句', value_state:'记录方式', source_fact_id:'完整依据',
    review_note:'处理说明', canonical_name:'名称', legal_names:'法律主体', aliases:'其他名称',
    identity_status:'身份确认', mapping_status:'策略归属', product_roles:'产品类型', primary_strategy_line_id:'主要策略',
    secondary_strategy_line_ids:'其他策略', strategy_module_ids:'策略模块', count_as_legal_product:'法律基金标记',
    identity_scope:'身份说明', status:'状态', status_note:'状态说明', node_type:'策略类型', classification_status:'分类状态',
    parent_strategy_line_id:'上级策略', child_strategy_line_ids:'下级策略', independence_basis:'分类依据',
    document_kind:'文件类型', document_name:'文件名称', version_label:'版本', signed_at:'签署日期',
    current_effectiveness:'现行状态', version_scope_note:'版本说明', review_boundary:'核读范围',
    source_id:'来源编号', fact_id:'事实编号', reading_scope:'核读范围', source_role:'材料类型',
    canonical_path:'文件位置', source_name:'材料名称', source_date:'材料日期', source_type:'材料类型',
    sha256:'文件指纹', read_receipt:'读取记录', reading_note_path:'笔记位置', source_record_path:'研究记录位置',
    page:'页码', pages:'页码', paragraph:'段落', line_start:'起始行', line_end:'结束行', location:'位置', locator:'原文位置',
    person_name:'姓名', current_roles:'现任职责', historical_roles:'历史职责', career:'履历', education:'教育经历',
    persons:'人物', people:'人物', legal_name:'法律名称', history:'发展历史', description:'说明', notes:'备注',
    products:'产品', strategies:'策略', sources:'来源', facts:'事实', issues:'问题', audit:'审计', index:'索引',
    start_date:'开始日期', end_date:'结束日期', effective_period:'适用期间', source_fact_id:'相关事实',
    relationship_type:'关系类型', source_product_id:'起点产品', target_product_id:'关联产品', relation_detail:'关系说明',
    transferable_fact_domains:'可以关联引用的内容', prohibited_fact_domains:'不能移用的内容',
    management_fee:'管理费', performance_fee:'业绩报酬', service_fee:'托管与服务费', lock_period:'锁定与封闭',
    open_window:'开放与预约', redemption_fee:'赎回费用', payment:'确认与到账', investment_limit:'投资限制',
    risk_grade:'风险等级', manager_role:'投资经理', foundation:'成立与登记',
    fact_groups:'资料分组', lineage:'来源沿革', changes:'变化', evidence_boundary:'依据说明',
    period_start:'期间起点', period_end:'期间终点', observation_type:'观察类型', change_type:'变化类型',
    affects_long_term_understanding:'对长期判断的影响', next_action:'后续处理', resolution:'处理情况',
  };
  const domains = {
    performance_material:'业绩资料', identity_mapping:'产品归属', strategy_delta:'策略调整',
    term:'运作条款', terms:'运作条款', product_terms:'产品条款', product_term:'产品条款', hard_limit:'投资限制',
    fee_terms:'费用安排', fees_terms:'费用安排', operation_terms:'申赎与运作', investment_scope:'投资范围',
    portfolio_exposure:'风险敞口', identity_history:'主体与沿革', people_roles:'人物职责',
    fee:'费用', fees:'费用', market_viewpoint:'市场观点', market_opinion:'市场观点', pm_relation:'经理与产品',
    research_production:'投研体系', role:'职责', scale:'管理规模', risk_capacity:'风险与容量',
    event_update:'事件进展', execution:'交易执行', asset_instrument:'资产与工具',
    return_source:'收益来源', portfolio_structure:'组合结构', strategy_role:'策略定位', strategy_mechanism:'投资方法',
    portfolio_mechanism:'组合方法', operations_service:'运营服务', underlying_relation:'底层投资关系',
    risk_holding:'持有风险', product_identity:'产品身份', periodic_observation:'阶段观察',
    decision_signal:'决策信号', performance:'业绩表现', shared_platform:'共享研究平台', strategy_evolution:'策略演变',
    people_and_roles:'人物职责', manager_evolution:'公司发展', product_performance_table:'产品业绩表',
    identity:'主体信息', common_execution:'交易执行', scale_capacity:'规模与容量',
    peer_annual_performance_table:'同类年度业绩', peer_performance_table:'同类业绩比较',
    peer_excess_table:'同类超额比较', method:'投资方法', common_risk_control:'风险管理',
    material_performance:'业绩资料', governance_compliance:'治理与合规', product_relationship:'产品关系',
    risk_control:'风险管理', representative_product:'代表产品', periodic_position:'期间持仓', distribution:'销售安排',
    scaled_comparator_performance_table:'缩放业绩比较', culture_incentives:'文化与激励',
    risk_management:'风险管理', market_context:'市场背景', underlying_identity:'底层基金身份', capacity:'策略容量',
    selection:'筛选方法', valuation:'估值', crisis_window:'压力区间', investment_philosophy:'投资理念',
    scenario_mechanism:'情景机制', liquidity_terms:'流动性安排', investment_mandate:'投资授权',
    manager_profile:'公司概况', research_execution:'研究与执行', backtest:'回测', cta_mechanism:'期货投资方法',
    performance_table:'业绩表', open_and_lock:'开放与锁定', performance_attribution:'收益归因',
    version_condition:'版本条件', research_platform:'研究平台', product_scale:'产品规模', team:'团队',
    monthly_performance:'月度表现', product_identity_and_mapping:'产品身份与归属', source_conflict:'来源差异',
    manager_scale:'管理规模', permitted_investment:'许可投资范围', external_comparison:'外部比较',
    product_mapping:'产品归属', factor_research:'因子研究', identity_and_history:'公司沿革',
    environment_attribution:'环境归因', investment_constraints:'投资约束', periodic_attribution:'阶段归因',
    correlation:'相关性', monthly_performance_table:'月度业绩表', people:'团队人物',
    investment_objective:'投资目标', contract_version:'合同版本', contract_strategy:'合同策略',
    investment_manager:'投资经理', contract_change:'合同变更', monthly_returns:'月度收益', people_history:'人物履历',
    market_reference:'市场参照', historical_people_roles:'历史人物职责', interpretation_boundary:'解读范围',
    periodic_market_context:'阶段市场背景', periodic_performance:'阶段表现',
    management_scale_disclosure:'规模披露', company_foundation:'公司成立', company_identity:'公司主体',
    manager_history:'公司沿革', manager_history_scale:'沿革与规模', manager_history_ownership:'沿革与股权',
    team_size_and_locations:'团队规模与地点', team_education_and_background:'团队教育与背景',
    manager_team:'管理团队', manager_people:'团队人物', manager_and_pm:'管理人与经理',
    person_identity_and_career:'人物与履历', person_education_and_career:'教育与履历',
    manager_common_quant_research:'量化研究体系', manager_ai_platform:'人工智能研究平台',
    stock_selection:'股票选择', stock_factor_mix_and_turnover:'选股因子与换手', factor_construction:'因子构建',
    portfolio_risk_budget:'组合风险预算', portfolio_architecture:'组合架构',
    factor_library:'因子库', strategy_parameters:'策略参数', strategy_performance_table:'策略业绩表',
    subscription_and_regular_fees:'认申购与日常费用', passive_breach:'被动超限', liquidity_restrictions:'流动性限制',
    related_party_transaction:'关联交易', nesting_conditions:'嵌套投资条件', risk_and_disclaimer:'风险说明',
    feeder_or_linked:'联接投资关系', external_relationship:'外部关联', external_performance_comparison:'外部业绩比较',
    manager_aggregate_limit_embedded:'内嵌管理人合计限制', historical_reference:'历史参照',
    periodic_strategy_performance_snapshot:'阶段策略表现', comparison_context:'比较背景', third_party_judgment:'第三方判断',
    team_awards:'团队奖项', risk_technology:'风险管理技术', benchmark_profile:'基准介绍', strategy_direction:'策略方向',
    stock_selection_comparison:'选股比较', product_map:'产品关系图', strategy_correlation:'策略相关性',
    trade_cases:'交易案例', crisis_allocation:'压力期配置', model_architecture:'模型架构', external_overlay_example:'外部叠加示例',
    monthly_excess_performance:'月度超额', monthly_performance_table_and_scope_correction:'月度业绩与口径更正',
    cta_scenario:'期货策略情景', product_identity_award:'产品身份与奖项', factor_portfolio_construction:'因子与组合构建',
    scenario_risk_claim:'情景风险表述', ipo_mechanism:'新股申购方法', cta_scenario_universe:'期货情景与交易范围',
    crisis_performance_boundary:'压力期业绩口径', illustrative_performance:'业绩示意', culture_and_incentives:'文化与激励',
    risk_evolution:'风控演变', underlying_product_mechanism_correlation:'底层产品方法与相关性',
    risk_allocation_execution:'风险配置与执行', convertible_mechanism:'可转债方法',
    product_class_and_suitability:'产品类别与适当性', convertible_bond_mechanism:'可转债方法',
    warning_stop_and_dividend:'预警止损与分红', sales_fee_and_open:'销售费用与开放', ongoing_fees:'持有费用',
    cooling_and_information:'冷静期与披露', complaint_channels:'投诉渠道', risk_and_version_gaps:'风险与版本缺口',
    investment_philosophy_and_correlation_claim:'投资理念与相关性表述', representative_product_date:'代表产品日期',
    performance_text_and_drawdown_scope:'业绩文字与回撤口径', historical_material_nav_and_returns:'历史净值与收益',
    historical_material_chart_comparators:'历史图表比较', dual_strategy_allocation:'双策略配置',
    stock_combination_and_risk_controls:'股票组合与风控', stock_constituent_distribution:'股票成分分布',
    index_industry_coverage:'指数行业覆盖', index_sector_and_growth_value_argument:'指数板块与成长价值解释',
    historical_index_roe_argument:'历史指数盈利解释', cta_asset_universe:'期货交易范围',
    cta_margin_and_leverage_unit_gap:'期货保证金与杠杆口径', cta_trend_following_mechanism:'期货趋势跟踪',
    cta_term_structure_mechanism:'期货期限结构', cta_multi_commodity_arbitrage_mechanism:'多品种套利',
    cta_mean_reversion_mechanism:'期货均值回归', allocation_limits:'配置限制',
    security_concentration_limits:'单券集中度限制', derivative_and_financing_limits:'衍生品与融资限制',
    manager_self_monitoring:'管理人自行监督', fee_changes_and_tax:'费率变化与税务',
    related_party_and_financing:'关联交易与融资', appointment:'预约安排', entry_exit_fee_formulas:'进出费用公式',
    performance_fee_triggers:'业绩报酬触发条件', termination_and_liquidation:'终止与清算',
    representative_product_relationship:'代表产品关系', representative_scale_chart:'代表产品规模',
    manager_scale_and_awards:'公司规模与奖项', strategy_modules:'策略模块', illustrative_weights:'权重示意',
    representative_product_performance:'代表产品业绩', cta_representative_performance:'期货代表业绩',
    manager_scale_awards_team:'规模、奖项与团队', product_service_parties:'产品服务机构', risk_rating:'风险评级',
    investment_objective_and_stated_strategy:'投资目标与策略', benchmark_distinction:'基准区别',
    dealing_and_exit_restrictions:'申赎与退出限制', performance_fee_hurdle_and_fee_base:'业绩报酬门槛与基数',
    historical_material_trading_metrics:'历史交易指标', team_historical_profile:'历史团队概况',
    dated_integrity_disclosure:'特定日期诚信披露', operations_and_reporting:'运营与报告',
    historical_marketing_view:'历史宣传观点', entry_exit_fees:'认申赎费用', entry_exit_fee:'认申赎费用',
    risk_and_ongoing_fee:'风险与持有费用', underlying_valuation:'底层估值', valuation_change:'估值变化',
    evidence_conflict:'来源差异', external_organization_comparison:'外部机构比较', liquidity_definition:'流动性定义',
    honors:'奖项', factor_evolution:'因子演变', periodic_style:'阶段风格', periodic_allocation:'阶段配置',
    historical_holdings:'历史持仓', instruments:'投资工具', distribution_contract:'销售合同',
    strategy_example:'策略示例', performance_identity:'业绩样本身份', dated_market_view:'特定日期市场观点',
    leverage_and_limits:'杠杆与限制', underlying_objective:'底层投资目标',
    performance_fee_trigger:'业绩报酬触发条件', conversion_fee_formula:'转换费用公式',
    amendment:'修订', amendment_terms:'修订条款', award:'奖项', business_relationship:'业务关系',
    channel_commercial_reference:'渠道商业参考', channel_positioning:'渠道定位', common_risk_controls:'共用风控',
    company_history:'公司沿革', company_scale:'公司规模', compliance_exception:'合规例外', concentration_risk:'集中度风险',
    contract_definitions:'合同定义', contract_embedded_derivative_limits:'合同嵌套衍生品限制', contract_risk_level:'合同风险等级',
    correlation_evidence:'相关性依据', counterparty_limits:'交易对手限制', credit_event_exposure:'信用事件敞口',
    credit_rating_event:'信用评级事件', credit_research:'信用研究', cross_border_channel:'跨境通道',
    custodian_successor_proposal:'更换托管人议案', custody_service_fee:'托管服务费', derivative_hard_limits:'衍生品硬性限制',
    distribution_event:'分配事件', distribution_terms:'分配条款', dividend_event:'分红事件', environment_sensitivity:'环境敏感性',
    external_manager_context:'外部管理人背景', external_reference:'外部参考', external_strategy_reference:'外部策略参考',
    former_staff_relationship:'历史人员关系', global_direction_scope:'境外方向范围', illustrative_backtest:'示意回测',
    investment_scope_controls:'投资范围限制', leverage_limit:'杠杆限制', liquidity_controls:'流动性管理',
    local_viewpoints:'本地材料观点', lockup_terms:'锁定条款', management_custody_fee:'管理费和托管费',
    manager_self_controls:'管理人自设风控', market_environment:'市场环境', market_outlook:'市场展望',
    material_conflict:'材料冲突', monitoring_valuation_basis:'监督与估值口径', operation_term:'运作条款',
    operational_notice:'运作公告', operational_risk:'运作风险', operational_status:'运作状态', operations_account:'运作账户',
    performance_definition:'业绩定义', performance_fee_proposal:'业绩报酬议案', period_operations_and_mechanism:'期间运作与机制',
    period_portfolio_parameters:'期间组合参数', periodic_drawdown:'期间回撤', periodic_reallocation:'阶段调仓',
    periodic_risk_response:'阶段风险应对', periodic_strategy_description:'当期策略描述', positioning:'定位',
    product_configuration:'产品配置', product_design:'产品设计', product_financial_snapshot:'产品财务快照',
    product_leverage:'产品杠杆', product_pm:'产品基金经理', product_share_flows:'产品份额变化',
    product_system:'产品体系', promotional_claim:'宣传表述', realized_income_and_expenses:'已实现收入与费用',
    reasoned_inference:'研究推论', redemption_threshold:'赎回门槛', related_party_proposed_allocation:'关联方拟投资安排',
    research_methodology:'研究方法', risk_controls:'风险管理', risk_threshold:'风险阈值', scenario_dependency:'情景依赖',
    scenario_logic:'情景逻辑', share_structure:'份额结构', strategy_architecture:'策略架构', strategy_case:'策略案例',
    strategy_landscape:'策略版图', strategy_landscape_claim:'策略版图表述', subscription_suspension:'暂停申购',
    subscription_threshold:'申购门槛', team_structure:'团队结构', temporary_redemption_proposal:'临时赎回议案',
    termination_terms:'终止条款', third_party_reputation:'第三方评价', third_party_statement:'第三方表述',
    third_party_strategy_claim:'第三方策略表述', third_party_viewpoint:'第三方观点', underlying_fee_constraint:'底层费用约束',
    valuation_policy:'估值政策', valuation_policy_proposal:'估值政策议案', valuation_risk_proposal:'估值风险议案',
    allocation_role:'配置用途', alpha_research_library:'超额收益研究库', architecture:'架构', awards:'材料所述奖项',
    backtest_example:'回测示例', capital_efficiency:'资金使用效率', culture:'机构文化', culture_incentive:'文化与激励',
    data_and_scenario:'数据与情景', disclosed_nav_and_monthly_return:'披露净值与月度收益', disclosed_weekly_performance:'披露周度业绩',
    educational:'知识说明', fees_compensation:'费用及报酬', historical_context:'历史背景', historical_people_reference:'历史人物提及',
    holding_period_and_capacity:'持有周期与容量', illustrative_reference:'示例参考', investment_universe:'投资标的范围',
    macro_model:'宏观模型', material_statistics:'材料统计', named_underlying:'具名底层', organization:'组织架构',
    periodic_asset_attribution:'期间资产归因', periodic_asset_view:'期间资产观点', periodic_commodity_view:'期间商品观点',
    periodic_macro_review:'期间宏观回顾', periodic_sector_attribution:'期间行业归因', portfolio_construction:'组合构建',
    portfolio_construction_and_execution:'组合构建与执行', rebalancing_and_tail_hedge:'再平衡和尾部对冲',
    research_resources:'研究资源', research_selection:'研究筛选', return_source_and_scenario:'收益来源与情景',
    scenario_allocation:'情景配置', selection_and_downside_action:'筛选与不利情景应对', strategy_map:'策略版图', strategy_rotation:'策略轮动',
  };
  const tokens = {manager:'管理人',product:'产品',person:'人物',people:'人物',team:'团队',identity:'身份',history:'沿革',historical:'历史',current:'当前',research:'研究',production:'生产',market:'市场',viewpoint:'观点',view:'观点',strategy:'策略',portfolio:'组合',performance:'业绩',actual:'实盘',reported:'披露',material:'材料',fee:'费用',fees:'费用',terms:'条款',term:'条款',risk:'风险',capacity:'容量',scale:'规模',exposure:'敞口',mechanism:'机制',method:'方法',control:'管理',management:'管理',execution:'执行',event:'事件',update:'进展',source:'来源',statement:'表述',kind:'类型',type:'类型',scope:'范围',date:'日期',period:'期间',periodic:'期间',observation:'观察',limit:'限制',limits:'限制',hard:'硬性',investment:'投资',underlying:'底层基金',relation:'关系',relationship:'关系',return:'收益',returns:'收益',fund:'基金',stock:'股票',equity:'股票',neutral:'中性',cta:'期货策略',contract:'合同',version:'版本',change:'变化',and:'与',or:'或',in:'在',with:'及',the:'',of:'的',at:'于',as:'按',a:'',id:'编号',ids:'编号',name:'名称',status:'状态',note:'说明',notes:'备注',role:'职责',roles:'职责',title:'标题',summary:'摘要',fact:'事实',facts:'事实',sources:'来源',evidence:'依据',line:'投资线',lines:'投资线',parent:'上级',child:'下级',children:'下级',primary:'主要',secondary:'次要',mapped:'已映射',mapping:'归属',supported:'有依据',unresolved:'待确认',local:'本地',share:'份额',class:'类别',channel:'渠道',document:'文件',disclosure:'披露',disclosed:'披露',reading:'核读',read:'读取',receipt:'回执',path:'路径',record:'记录',records:'记录',canonical:'规范',raw:'原始',original:'原始',value:'值',code:'代码',start:'开始',end:'结束',from:'起点',to:'终点',attribution:'归因',comparison:'比较',comparator:'比较样本',benchmark:'基准',monthly:'月度',annual:'年度',trading:'交易',signal:'信号',signals:'信号',factor:'因子',model:'模型',formula:'公式',formulas:'公式',amount:'金额',currency:'币种',unit:'单位',units:'单位',weight:'权重',weights:'权重',lock:'锁定',open:'开放',dealing:'申赎',payment:'到账',confirmation:'确认',subscription:'认申购',redemption:'赎回',liquidation:'清算',governance:'治理',conditions:'条件',condition:'条件',constraints:'约束',boundary:'边界',note:'说明',data:'数据',service:'服务',valuation:'估值',liquidity:'流动性',tax:'税务',fixed:'固定',minimum:'最低要求',grade:'等级',warning:'预警',stop:'止损',loss:'损失',related:'关联',party:'主体',transfer:'转让',permitted:'许可',mandate:'授权',effective:'生效',signed:'签署',foundation:'成立',registration:'登记',filing:'备案',education:'教育',career:'履历',background:'背景',philosophy:'理念',process:'流程',common:'共用',shared:'共享',platform:'平台',infrastructure:'基础设施',input:'输入',output:'输出',inputs:'输入',outputs:'输出',count:'数量',counts:'数量',group:'分组',groups:'分组',coverage:'覆盖',audit:'审计',index:'索引',decisions:'决定',decision:'决定',user:'用户',legal:'法律',names:'名称',aliases:'其他名称',review:'审核',action:'动作',next:'后续',target:'关联目标',sourceCoverage:'来源覆盖',strategyCoverage:'策略覆盖',issueDecisions:'问题处理',rawMeta:'原始资料',lookthrough:'穿透',supervision:'监督',embedded:'内嵌',risk:'风险'};
  function human(value) {
    if (value==null) return '未记录';
    const s=String(value);
    if(values[s]||fields[s]||domains[s])return values[s]||fields[s]||domains[s];
    if(!/^[a-z][a-z0-9_]*$/.test(s))return s;
    const parts=s.split('_');
    return parts.every(t=>t in tokens)?parts.map(t=>tokens[t]).filter(Boolean).join('·'):s;
  }
  window.ManagerLanguage = Object.freeze({values,fields,domains,human});
})();

/* 3.4 离线图谱。分类为视图锚点，记录和边均沿用本家读者投影。 */
(() => {
  'use strict';
  const groups=[
    {label:'机构与团队',hex:'#9cd6ff',children:[['管理人主体',['manager']],['团队人物资料',['person']]]},
    {label:'策略体系',hex:'#80aaff',children:[['研究方法',['editorial']],['材料专题',['tag']],['台账策略记录',['strategy']]]},
    {label:'产品与份额',hex:'#48e1df',children:[['基金及产品对象',['product']],['产品份额',['share']],['产品关系',['relationship']]]},
    {label:'合同与条款',hex:'#f3c886',children:[['合同版本',['contract']],['条款字段与原句',['assertion']]]},
    {label:'来源与证据',hex:'#bcb6ff',children:[['来源文件',['source']],['台账事实',['fact']],['材料问答',['qa']],
      ['待核事项',['issue']]]},
    {label:'净值与观察',hex:'#76e2aa',children:[['历史净值样本',['nav']],['期间观察',['observation']],['材料图表',['visual']]]},
  ];
  const STRUCT=new Set(['registers_product','registers_strategy','registers_person','manages','primary','secondary',
      'strategy_child','product_parent','contract','same_legal_product_share','feeder_or_linked','representative_for_strategy','nav','supersedes']);
  const TAU=Math.PI*2;
  const fmt=new Intl.NumberFormat('zh-CN');
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const color=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const rand=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h;};
  const seedFor=groups.map(group=>hash(group.label));
  const ownershipLinks={strategy_child:1,product_parent:-1,primary:-1,contract:1,nav:1};
  const keyOf=(s)=>String(s).normalize('NFKC').toLowerCase().replace(/\s/g,'');
  const cleanTitle=title=>/\p{Script=Han}|[a-z]{3}/iu.test(title)&&!/^\s*(文件名[：:]|[\d_-]{6,})/.test(title);

  function position(data,style,scope){
    const coords=new Float32Array(data.nodes.length*3);
    const clouds=new Map([[scope.center,[]]]);
    const hubs=[...scope.anchors], n=hubs.length;
    // 业务分类固定方位。缺类时均分现有空间，子分支沿用各自记录的稳定次序。
    for(const [index,i] of hubs.entries()){
      const a=scope.focus<0&&n===6?[2,1,0,-1,3,-2][data.category[i]]*TAU/6:
        n===1?.45:n===2?.29+index*Math.PI:n===4?TAU*(index/n+.125):TAU*index/n;
      coords.set([Math.cos(a),Math.sin(a)*.94,.085*Math.cos(a*2)],3*i);
      clouds.set(i,[]);
    }
    for(const i of scope.members){
      if(i!==scope.center&&!scope.anchors.has(i))clouds.get(scope.cluster.get(i)??scope.center).push(i);
    }
    // 稳定种子只用于位置。密集点群向外舒展，稀少记录也保持可读间距。
    for(const [anchor,members] of clouds){
      const size=members.length;
      if(!size)continue;
      const center=coords.slice(anchor*3,anchor*3+3);
      const free=anchor===scope.center&&n===0, group=data.category[anchor];
      const radius=free?.9:Math.min(n<4?.62:.46,.25+Math.log10(size+1)*.069);
      const mean=[0,0,0], tilt=[.43,-.40,.5,-.34,.34,-.47][group];
      for(const i of members){
        const random=rand(hash(data.nodes[i][0])+seedFor[data.category[i]]);
        const r=radius*(.13+.87*Math.pow(random(),.75));
        const theta=TAU*(Math.floor(random()*3)/3+.37*r/radius+(random()+random()-1)*.19);
        const x=r*Math.cos(theta), y=r*Math.sin(theta)*(free?.91:.65);
        const offset=[x*Math.cos(tilt)-y*Math.sin(tilt),x*Math.sin(tilt)+y*Math.cos(tilt),(random()+random()-1)*radius*.62];
        coords.set(offset,i*3);
        for(let j=0;j<3;j++)mean[j]+=offset[j];
      }
      for(const i of members)for(let j=0;j<3;j++)coords[3*i+j]+=center[j]-(size>1?mean[j]/size:0);
    }
    return coords;
  }

  function model(payload){
    const groupFor=new Map(groups.flatMap((group,index)=>group.children.flatMap(([,kinds])=>kinds.map(kind=>[kind,index]))));
    const adjacency=Array.from({length:payload.nodes.length},()=>[]);
    const category=payload.nodes.map(n=>groupFor.get(payload.kinds[n[1]][0])??4);
    const keys=payload.nodes.map(n=>keyOf(n[0]+' '+n[2]+' '+(n[4]||'')));
    for(let i=0;i<payload.edges.length;i+=3){
      adjacency[payload.edges[i]].push(i);adjacency[payload.edges[i+1]].push(i);
    }
    const nodes=payload.nodes.slice(), realIds=nodes.map((_,index)=>index), folders=new Map();
    const recordsByKind=new Map(payload.kinds.map(([kind])=>[kind,[]]));
    realIds.forEach(i=>recordsByKind.get(payload.kinds[nodes[i][1]][0]).push(i));
    function folder(name,group,records,children=[]){
      const index=nodes.length;
      folders.set(index,{records,children});
      nodes.push(['folder-'+index,-1,name,-1]);
      category.push(group);
      return index;
    }
    const roots=groups.flatMap((group,index)=>{
      const children=group.children.flatMap(([label,kinds])=>{
        const records=kinds.flatMap(kind=>recordsByKind.get(kind)||[]);
        return records.length?[folder(label,index,records)]:[];
      });
      return children.length?[folder(group.label,index,children.flatMap(i=>folders.get(i).records),children)]:[];
    });
    return {...payload,nodes,realIds,keys,category,adjacency,folders,roots};
  }

  function hierarchy(data){
    const kind=i=>data.kinds[data.nodes[i]?.[1]]?.[0];
    const root=data.nodes.findIndex((_,i)=>kind(i)==='manager');
    const parents=new Int32Array(data.realIds.length).fill(-1), priority=new Uint8Array(parents.length);
    const children=Array.from(parents,()=>[]);
    const assign=(child,parent,weight)=>{
      if(child!==root&&parent>=0&&child!==parent&&weight>priority[child]){
        parents[child]=parent;priority[child]=weight;
      }
    };
    data.realIds.forEach(i=>assign(i,data.nodes[i][3],data.nodes[i][3]===root?1:4));
    for(let k=0;k<data.edges.length;k+=3){
      const a=data.edges[k],b=data.edges[k+1],relation=data.relations[data.edges[k+2]];
      const direction=ownershipLinks[relation];
      if(direction)assign(direction>0?b:a,direction>0?a:b,relation==='product_parent'?6:5);
    }
    for(let i=0;i<parents.length;i++){
      let parent=parents[i];
      for(let depth=0;parent>=0;depth++,parent=parents[parent]){
        if(parent===i||depth>64){parents[i]=-1;break;}
      }
      if(parents[i]>=0)children[parents[i]].push(i);
    }
    const mass=new Int32Array(parents.length);
    function count(i){return mass[i]||(mass[i]=children[i].reduce((n,j)=>n+count(j),1));}
    data.realIds.forEach(i=>count(i));
    return {kind,root,parents,children,mass};
  }

  function scopeFor(data,tree,path){
    const {kind,root,parents,children,mass}=tree;
    const focus=path.at(-1)??-1;
    const folder=data.folders.get(focus);
    const center=focus<0?root:focus;
    let members=new Set(folder?.records||data.realIds);
    let entries=focus<0?data.roots:folder?.children||[];
    const cluster=new Map();
    const isNamed=i=>cleanTitle(data.nodes[i][2]);
    const byCoverage=(a,b)=>mass[b]-mass[a]||data.nodes[a][2].localeCompare(data.nodes[b][2],'zh-CN');
    if(folder&&path.length===1&&folder.records.every(i=>kind(i)==='strategy')){
      const strategies=folder.records.filter(i=>kind(parents[i])!=='strategy'&&isNamed(i)).sort(byCoverage);
      if(strategies.length)entries=strategies.slice(0,6);
    }else if(folder&&path.length>1){
      const productRecords=folder.records.filter(i=>['product','share'].includes(kind(i))&&isNamed(i));
      entries=productRecords.sort(byCoverage).slice(0,6);
    }else if(!folder&&focus>=0){
      members=new Set();
      const pending=[focus];
      while(pending.length){
        const i=pending.pop();
        members.add(i);
        pending.push(...children[i]);
      }
      for(const edge of data.adjacency[focus]){
        const peer=data.edges[edge]===focus?data.edges[edge+1]:data.edges[edge];
        if(peer!==root)members.add(peer);
      }
      entries=children[focus].filter(i=>['strategy','product','share'].includes(kind(i))&&isNamed(i)).sort(byCoverage).slice(0,6);
    }
    const anchors=new Set(entries.filter(i=>!path.includes(i)));
    for(const i of anchors){
      for(const record of data.folders.get(i)?.records||[])if(record!==center)cluster.set(record,i);
    }
    for(const i of members){
      if(i===center||anchors.has(i))continue;
      for(let parent=parents[i];parent>=0&&parent!==center;parent=parents[parent]){
        if(anchors.has(parent)){cluster.set(i,parent);break;}
      }
    }
    return {focus,center,members,anchors,cluster};
  }

  function visibleRelations(data,scope,filters,mode){
    const pairs=new Map();
    const endpoints=[];
    if(mode==='off')return {endpoints,pairs,total:0};
    const visible=i=>scope.members.has(i)&&filters.has(data.category[i]);
    const summarise=mode==='structure'&&scope.anchors.size>0&&scope.center>=0;
    const representative=i=>i===scope.center||scope.anchors.has(i)?i:scope.cluster.get(i);
    const withinBranch=scope.focus>=0;
    let total=0;
    for(let index=0;index<data.edges.length;index+=3){
      const a=data.edges[index],b=data.edges[index+1],type=data.relations[data.edges[index+2]];
      if(!visible(a)||!visible(b)||(mode==='structure'&&!summarise&&!STRUCT.has(type)))continue;
      if(!summarise){endpoints.push(a,b);total++;continue;}
      const first=representative(a),second=representative(b);
      if(first==null||second==null||first===second){
        // 分支内部优先呈现实际的父子记录。虚拟文件夹与记录间没有台账关系。
        if(withinBranch&&STRUCT.has(type)){endpoints.push(a,b);total++;}
        continue;
      }
      if(!filters.has(data.category[first])||!filters.has(data.category[second]))continue;
      const key=Math.min(first,second)+':'+Math.max(first,second);
      if(!pairs.has(key)){
        pairs.set(key,{first,second,total:0,types:new Map()});
        
      }
      const pair=pairs.get(key);
      pair.total++;
      pair.types.set(type,(pair.types.get(type)||0)+1);
      total++;
    }
    return {endpoints,pairs,total};
  }

  function canvasEngine(host){
    let canvas=host.querySelector('canvas');
    let gl;
    try{gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});}catch(_){}
    if(gl){
      try{return {canvas,draw:gpu(gl),label:'WebGL',dispose:()=>gl.getExtension('WEBGL_lose_context')?.loseContext()};}
      catch(_){
        const fresh=canvas.cloneNode();canvas.replaceWith(fresh);canvas=fresh;
      }
    }
    const ctx=canvas.getContext('2d');
    if(!ctx)throw new Error('此浏览器无法绘制空间图景');
    return {canvas,draw:(f)=>flat(ctx,f),label:'Canvas',dispose:()=>{}};
  }

  function gpu(gl){
    const vertex='attribute vec3 p;attribute vec4 tint;attribute float role;varying vec4 c;uniform float dpr,mode;void main(){c=tint;gl_Position=vec4(p.xy,0.,1.);gl_PointSize=dpr*(role>1.5?8.+role*7.:role>.5?7.2:4.25)*p.z;}';
    const fragment='precision mediump float;varying vec4 c;uniform float mode;void main(){if(mode<0.5){gl_FragColor=c;return;}float r=length(gl_PointCoord-vec2(.5))*2.;if(r>1.)discard;float halo=(1.-r)*(1.-r);float core=1.-smoothstep(.08,.56,r);gl_FragColor=vec4(mix(c.rgb,vec3(.83,.95,1.),core*.36),c.a*(.74*halo+.52*core));}';
    const program=gl.createProgram();
    for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(program,s);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error('空间渲染初始化失败');
    const vbo=gl.createBuffer(),ebo=gl.createBuffer(),hbo=gl.createBuffer();
    const p=gl.getAttribLocation(program,'p'), tint=gl.getAttribLocation(program,'tint'), role=gl.getAttribLocation(program,'role');
    const dpr=gl.getUniformLocation(program,'dpr'), mode=gl.getUniformLocation(program,'mode');
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.enableVertexAttribArray(p);
    let oldEdges=null, oldHigh=null;
    return ({w,h,ratio,verts,edges,high,theme,muted,summary})=>{
      gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.bufferData(gl.ARRAY_BUFFER,verts,gl.DYNAMIC_DRAW);
      gl.vertexAttribPointer(p,3,gl.FLOAT,false,32,0);
      gl.uniform1f(dpr,ratio);gl.uniform1f(mode,0);
      gl.disableVertexAttribArray(tint);gl.disableVertexAttribArray(role);
      gl.vertexAttrib1f(role,0);
      gl.vertexAttrib4f(tint,.4,.7,.97,(summary?.39:theme==='all'?.016:.14)*(muted?.43:1));
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ebo);
      if(oldEdges!==edges){gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,edges,gl.DYNAMIC_DRAW);oldEdges=edges;}
      if(edges.length)gl.drawElements(gl.LINES,edges.length,gl.UNSIGNED_SHORT,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,hbo);
      if(oldHigh!==high){gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,high,gl.DYNAMIC_DRAW);oldHigh=high;}
      gl.vertexAttrib4f(tint,.49,.79,1,high.length>70?.20:.58);
      if(high.length)gl.drawElements(gl.LINES,high.length,gl.UNSIGNED_SHORT,0);
      gl.uniform1f(mode,1);
      gl.enableVertexAttribArray(tint);gl.enableVertexAttribArray(role);
      gl.vertexAttribPointer(tint,4,gl.FLOAT,false,32,12);gl.vertexAttribPointer(role,1,gl.FLOAT,false,32,28);
      gl.drawArrays(gl.POINTS,0,verts.length/8);
    };
  }

  function flat(ctx,{w,h,ratio,verts,edges,high,theme,muted,summary}){
    ctx.clearRect(0,0,w,h);
    const dot=(i)=>[(.5+verts[i*8]/2)*w,(.5-verts[i*8+1]/2)*h];
    const lines=(list,alpha,width)=>{
      ctx.beginPath();ctx.strokeStyle='rgba(125,178,239,'+alpha+')';ctx.lineWidth=ratio*width;
      for(let i=0;i<list.length;i+=2){ctx.moveTo(...dot(list[i]));ctx.lineTo(...dot(list[i+1]));}ctx.stroke();
    };
    lines(edges,(summary?.48:theme==='all'?.04:.20)*(muted?.43:1),summary?1.05:.6);
    lines(high,.68,1);
    for(let i=0;i<verts.length/8;i++){
      const a=i*8,level=verts[a+7],alpha=verts[a+6];
      if(alpha<=0)continue;
      ctx.fillStyle='rgba('+[3,4,5].map(j=>Math.round(255*verts[a+j])).join(',')+','+Math.min(1,alpha*.8)+')';
      const [x,y]=dot(i);const r=ratio*(level>1.5?3+level*2:level>=1?1.4:.92)*verts[a+2];
      if(level>=2){ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
      else {ctx.beginPath();ctx.arc(x,y,r*.87,0,TAU);ctx.fill();}
    }
  }

  function mount(root,opts){
    const $=s=>root.querySelector(s);
    root.innerHTML=`<section class="kg-atlas" aria-label="管理人知识图谱">
      <header class="kg-atlas-head">
        <h1 id="kg-atlas-name"></h1>
        <div class="kg-totals"><span><b id="kg-node-total">—</b> 节点</span><span><b id="kg-edge-total">—</b> 关系</span></div>
        <div class="kg-actions"><button id="kg-directory-open" disabled><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/></svg>查找节点</button><button id="kg-tune" aria-expanded="false" aria-controls="kg-tools"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8" cy="7" r="2.5"/><circle cx="16" cy="17" r="2.5"/></svg>筛选</button></div>
      </header>
      <div class="kg-atlas-stage">
        <div class="kg-atlas-space" id="kg-space">
          <canvas tabindex="0" aria-label="三维图谱。方向键旋转，加减键缩放。通过分类名称浏览节点。"></canvas>
          <canvas id="kg-orbits" aria-hidden="true"></canvas>
          <div id="kg-hub-labels" class="kg-hub-labels"></div><span id="kg-center-count" hidden></span>
          <nav id="kg-atlas-path" class="kg-atlas-path" aria-label="图谱层级"></nav>
          <div id="kg-atlas-loading" class="kg-atlas-message" role="status">正在读取全部节点与关系…</div>
          <div id="kg-atlas-tooltip" hidden></div>
          <div class="kg-atlas-hints">拖动旋转 <i></i> 滚轮缩放 <i></i> 悬停预览</div>
          <div class="kg-atlas-camera"><button data-camera="out" aria-label="缩小">－</button><button data-camera="in" aria-label="放大">＋</button><button data-camera="reset">复位</button><button data-camera="rotate" aria-pressed="false">慢转</button><button id="kg-atlas-fullscreen">全屏</button></div>
        </div>
        <aside id="kg-tools" class="kg-atlas-controls" hidden>
          <div class="kg-tools-top"><strong>显示范围</strong><small id="kg-visible"></small><button id="kg-tools-close" aria-label="关闭筛选">×</button></div>
          <div id="kg-node-detail" aria-live="polite" hidden></div><div class="kg-control-heading"><span>图景范围</span><label>管理人<select id="kg-atlas-manager" aria-label="选择管理人">${opts.managers.map(m=>`<option value="${esc(m.slug)}"${m.slug===opts.owner.slug?' selected':''}>${esc(m.name)}</option>`).join('')}</select></label></div>
          <section class="kg-control-section kg-relation-controls"><div class="kg-control-title"><strong>关系连线</strong><span id="kg-lines-count"></span></div>
            <div id="kg-edge-options" class="kg-segments" role="group" aria-label="关系连线模式"><button data-lines="structure" aria-pressed="true">关系汇总</button><button data-lines="all" aria-pressed="false">全部明细</button><button data-lines="off" aria-pressed="false">隐藏</button></div>
            <p id="kg-lines-note"></p></section>
          <section class="kg-control-section"><div class="kg-control-title"><strong id="kg-hubs-title">浏览分类</strong></div><div id="kg-hub-list"></div></section>
          <div class="kg-control-section"><div class="kg-control-title"><strong>节点类别</strong><button id="kg-all-kinds" class="kg-text-btn">全部</button></div>
            <div id="kg-atlas-legend"></div></div>
        </aside>
      </div>
      <dialog class="kg-directory" aria-labelledby="kg-directory-title">
        <header><h2 id="kg-directory-title">节点目录</h2><button id="kg-directory-close" aria-label="关闭节点目录">关闭</button></header>
        <div class="kg-directory-filters">
          <label>范围<select id="kg-directory-scope"><option value="all">全部节点</option><option value="branch">当前分支</option></select></label>
          <label>记录类型<select id="kg-directory-kind"></select></label>
          <label>搜索<input id="kg-node-search" type="search" maxlength="100" placeholder="产品、策略、概要主题或原句" autocomplete="off"></label>
        </div>
        <div id="kg-directory-results" class="kg-directory-results"></div>
        <footer class="kg-directory-pages"><span id="kg-directory-count" aria-live="polite"></span><button data-directory-step="-1">上一页</button><button data-directory-step="1">下一页</button></footer>
      </dialog>
    </section>`;
    let data,tree,scope,path=[],hubLabels=[],engine,space=$('#kg-space'),canvas=space.querySelector('canvas');
    const abort=new AbortController();
    if(opts.embedded)$('.kg-control-heading').hidden=true;
    try{engine=canvasEngine(space);canvas=engine.canvas;}catch(e){$('#kg-atlas-loading').textContent=e.message;return ()=>{};}
    const layer=$('#kg-orbits'),ctx=layer.getContext('2d');
    const drawer=$('#kg-tools'),tune=$('#kg-tune'),empty=new Uint16Array(0);
    function tools(open){
      clearHover();
      drawer.hidden=!open;tune.setAttribute('aria-expanded',String(open));
      if(open)drawer.scrollTop=0;
    }
    function openRecord(i){
      const launch=()=>opts.onNode(data.manager.slug+':'+data.nodes[i][0]);
      if(root.getRootNode().fullscreenElement)document.exitFullscreen().then(launch);
      else launch();
    }
    $('#kg-atlas-fullscreen').hidden=!document.fullscreenEnabled;
    const resize=new ResizeObserver(()=>schedule());resize.observe(space);
    const pitch0=-.06, yaw0=.025;
    let pitch=pitch0, yaw=yaw0, zoom=1, auto=false, hover=-1, selected=-1, edgeMode='structure';
    let filters=new Set(groups.map((_,i)=>i)), edges=new Uint16Array(0), high=new Uint16Array(0), adjacent=new Set();
    let relationPairs=new Map();
    const dotWeight=new Float32Array(groups.length);
    // 只对已有的跨组关系绘弧，所有闭合刻度均为背景坐标。
    function drawOverview(progress,lift){
      const phone=w<600, mid=[w/2,h/2-lift], isRoot=scope.focus<0;
      const xy=i=>[(.5+vert[8*i]*.5)*w,(.5-vert[8*i+1]*.5)*h];
      const tone=i=>i===scope.center?'#7ddaff':groups[data.category[i]].hex;
      const alpha=(hex,a)=>hex+Math.round(clamp(a,0,1)*255).toString(16).padStart(2,'0');
      const focal=selected>=0?selected:hover;
      const spot=scope.anchors.has(focal)||focal===scope.center;
      const size=clamp(Math.min(w/1040,h/666),.61,1.32);
      const scale=size*clamp(zoom**.42,.82,1.58);
      const radial=(x,y,r,tint,opacity,sy=1,theta=0)=>{
        ctx.save();ctx.translate(x,y);ctx.rotate(theta);ctx.scale(1,sy);
        const paint=ctx.createRadialGradient(0,0,0,0,0,r);
        for(const [p,k] of [[0,1],[.16,.68],[.47,.25],[.79,.046],[1,0]])paint.addColorStop(p,alpha(tint,k*opacity));
        ctx.fillStyle=paint;ctx.fillRect(-r,-r,2*r,2*r);ctx.restore();
      };
      const ellipse=(x,y,a,b,tint,angle=0,width=1,from=0,to=TAU)=>{
        ctx.beginPath();ctx.ellipse(x,y,a,b,angle,from,to);ctx.lineWidth=width;ctx.strokeStyle=tint;ctx.stroke();
      };
      ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
      ctx.globalCompositeOperation='lighter';ctx.globalAlpha=progress;
      if(isRoot||scope.anchors.size){
        const rx=w*(phone?.407:.393),ry=Math.max(25,h*.412-lift*.8);
        ctx.setLineDash([1,6]);ellipse(...mid,rx,ry,'#84bcfd38');ctx.setLineDash([]);
        ellipse(...mid,rx-6,ry-6,'#7eafff12');
        ellipse(...mid,rx*.66,ry*.67,'#8abfff12',-.17);
        ellipse(...mid,rx*1.14,ry*.69,'#7299ee12',.23);
      }
      for(const i of scope.anchors){
        if(!vert[i*8+6])continue;
        const [x,y]=xy(i),t=tone(i),active=focal===i;
        const a=(active?1.13:1)*scale;
        const tilt=[-.43,.4,-.5,.34,-.34,.47][data.category[i]];
        radial(x,y,185*a,t,.21,.63,tilt);
        radial(x,y,105*a,t,.25,.32,tilt);
        ctx.setLineDash([1,5]);ellipse(x,y,92*a,49*a,alpha(t,.22),tilt);ctx.setLineDash([]);
        ellipse(x,y,76*a,41*a,alpha(t,.15),tilt,.8);
      }
      // 用同一对真实锚点确定端点，避开图心。线宽对数缩放，避免大组吞掉小组。
      for(const {first:i,second:j,total} of relationPairs.values()){
        const a=xy(i),b=xy(j),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
        if(len<2)continue;
        const hot=spot&&(focal===i||focal===j);
        const active=hot?1:spot?.17:high.length?.47:1;
        const c=[(a[0]+b[0])/2,(a[1]+b[1])/2];
        const cross=dx*(c[1]-mid[1])-dy*(c[0]-mid[0]);
        const dist=Math.abs(cross)/len;
        const r=i===scope.center||j===scope.center?.115:
          dist<Math.min(w,h)*.12?Math.max(.21, Math.min(.46,Math.min(w,h)*.39/len)):
          dist>Math.min(w,h)*.32?.16:.09;
        const bend=(cross<0?-1:1)*r;
        c[0]-=bend*dy;c[1]+=bend*dx*(phone?1:.86);
        const strength=Math.log10(1+total);
        const width=(hot?2.0:.75)+strength*.37;
        const opacity=(hot?.92:.3+strength*.065)*active;
        const curve=ctx.createLinearGradient(...a,...b);
        curve.addColorStop(0,alpha(tone(i),opacity*1.52));curve.addColorStop(.49,alpha('#79c6ff',opacity*.78));curve.addColorStop(1,alpha(tone(j),opacity*1.52));
        ctx.beginPath();ctx.moveTo(...a);ctx.quadraticCurveTo(...c,...b);
        ctx.strokeStyle=alpha('#4fafff',opacity*.084);ctx.lineWidth=width*4;ctx.stroke();
        ctx.strokeStyle=curve;ctx.lineWidth=width*(phone?.78:1);
        if(progress<1)ctx.setLineDash([len*progress*1.13,len*2]);
        ctx.stroke();ctx.setLineDash([]);
      }
      if(selected>=0&&vert[selected*8+6]){
        const [x,y]=xy(selected);
        radial(x,y,30,'#ffd982',.66);
        ellipse(x,y,10,10,'#ffda85',0,1.8);
        ellipse(x,y,16,16,'#ffda85ad',0,1);
      }
      for(const i of [scope.center,...scope.anchors]){
        if(i<0||!vert[8*i+6])continue;
        const [x,y]=xy(i),central=i===scope.center, t=tone(i),hot=focal===i;
        const r=central?clamp(scale*39,24,48):clamp(scale*(hot?20:16),11,24);
        radial(x,y,r*4.5,t,central?.29:.48);
        if(central){
          ctx.save();ctx.globalCompositeOperation='source-over';
          const sphere=ctx.createRadialGradient(x-r*.16,y-r*.43,0,x,y,r);
          sphere.addColorStop(0,'#135896');sphere.addColorStop(.75,'#103a69');sphere.addColorStop(1,'#236696');
          ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=sphere;ctx.fill();ctx.restore();
          ellipse(x,y,r*1.11,r*1.11,'#72caff72',0,.9);
          ctx.setLineDash([1,4]);ellipse(x,y,r*1.35,r*1.35,'#81ceff8c',0,2);ctx.setLineDash([]);
          ellipse(x,y,r*1.54,r*1.54,'#83ceff20',0,.8);
          for(let z=0;z<3;z++)ellipse(x,y,r*1.22,r*1.22,'#88d4ffaa',0,1.35,z*TAU/3+.4,z*TAU/3+1.28);
        }else{
          radial(x,y,r*.79,t,.93);
          ctx.setLineDash([1.1,3.2]);ellipse(x,y,r*1.44,r*1.44,alpha(t,.62),0,1.4);ctx.setLineDash([]);
          ellipse(x,y,r*1.83,r*1.83,alpha(t,.23),0,1);
          ellipse(x,y,r*.56,r*.56,alpha(t,.47));
        }
        ellipse(x,y,r,r,alpha(t,.87),0,1.15);
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    }
    let pos,from,vert,w=1,h=1,ratio=1,animation=0,frameId=0,alive=true,previous=0,request=null;
    const pointer=new Map();let dragged=false;
    const previewCache=new Map();
    let hoverPointer=null,previewTimer=0,previewRequest=null;
    const hoverBox=$('#kg-atlas-tooltip');
    const directory=$('.kg-directory');
    let directoryPage=0;
    const pageSize=24;
    function schedule(){if(alive&&!frameId)frameId=requestAnimationFrame(frame);}
    function frame(now){
      frameId=0;if(!alive||!data)return;
      const size=space.getBoundingClientRect();
      w=Math.max(1,size.width);h=Math.max(1,size.height);ratio=Math.min(devicePixelRatio||1,1.75);
      const cw=Math.round(w*ratio),ch=Math.round(h*ratio);
      if(canvas.width!==cw||canvas.height!==ch){layer.width=canvas.width=cw;layer.height=canvas.height=ch;}
      if(auto&&previous)yaw+=(Math.min(35,now-previous)*.00015);
      previous=now;
      let u=animation?clamp((now-animation)/580,0,1):1;
      if(u===1){from=null;animation=0;}else{u=1-Math.pow(1-u,3);}
      const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
      const mobile=w<600;
      // 小屏给底部工具栏、顶部路径及标签各留出可点击的区域。
      const foot=mobile?119:141,top=mobile?60:74;
      const yFraction=mobile?.363:.37,peak=scope.anchors.size===5?.91:.825;
      const lift=clamp(foot-h*(.5-yFraction*peak),0,(foot-top)/2);
      const sx=w*(mobile?.297:.327)*zoom;
      const syAxis=Math.max(42,Math.min(h*yFraction,(h*.5+lift-foot)/peak))*zoom;
      const viewScale=clamp(Math.min(w/930,h/610),.74,1.32);
      for(let i=0;i<data.nodes.length;i++){
        const p=3*i,k=8*i,g=data.category[i];
        const focal=i===scope.center, hub=scope.anchors.has(i);
        const count=data.folders.get(i)?.records.length??tree.mass[i]??0;
        const r=focal?0:hub?Math.min(3.8,1.65+Math.log10(count+1)*.7):0;
        const x=from?from[p]+(pos[p]-from[p])*u:pos[p],y=from?from[p+1]+(pos[p+1]-from[p+1])*u:pos[p+1],
              z=from?from[p+2]+(pos[p+2]-from[p+2])*u:pos[p+2];
        const zz=-x*sy+z*cy, rz=y*sp+zz*cp, persp=1/(1+rz*.16);
        vert[k]=(x*cy+z*sy)*persp*sx*2/w;
        vert[k+1]=((y*cp-zz*sp)*persp*syAxis+lift)*2/h;
        const variation=.81+((i*31)%53)*.009;
        vert[k+2]=focal?.0001:persp*viewScale*(hub?1.11:variation*dotWeight[g]);
        const rgb=palette[g];vert[k+3]=rgb[0];vert[k+4]=rgb[1];vert[k+5]=rgb[2];
        const hot=i===selected||i===hover;
        const inView=focal&&data.folders.has(i)||(focal||hub||scope.members.has(i))&&filters.has(g);
        vert[k+6]=inView?(hot||focal||hub?1:clamp((.44+variation*.28)*persp,.36,.95)*(selected<0||adjacent.has(i)?1:.31)*(scope.anchors.has(hover)&&scope.cluster.get(i)!==hover?.47:1)):0;
        vert[k+7]=i===selected?Math.max(2,r):i===hover?Math.max(1,r):r;
      }
      drawOverview(u,lift);
      const pairs=relationPairs.size>0,hubHover=scope.anchors.has(hover)||hover===scope.center;
      engine.draw({w:cw,h:ch,ratio,edges,high:pairs&&hubHover&&selected<0?empty:high,verts:vert,theme:edgeMode,muted:high.length>0,summary:scope.focus>=0&&edgeMode==='structure'});
      if(hubLabels.length&&sizeKey!==w+':'+h)measure();
      const used=[];
      for(const label of hubLabels){
        const i=+label.dataset.hub,k=i*8;
        const x=(.5+vert[k]/2)*w,y=(.5-vert[k+1]/2)*h;
        const center=i===scope.center;
        const dx=label.bounds[0]/2,dy=label.bounds[1]/2;
        const wide=label.bounds[0]>viewScale*62||scope.focus>=0;
        const lx=clamp(x,dx+5,w-dx-5);
        const ly=y+(center?(wide?-clamp(viewScale*64,48,84):0):(mobile?38:47));
        if(center){
          const badge=$('#kg-center-count');
          badge.hidden=!wide||!vert[k+6]||x<26||x>w-26;
          badge.style.left=x+'px';badge.style.top=y+'px';
        }
        const r=[lx-dx,ly-dy,lx+dx,ly+dy];
        const blocked=used.some(([l,t,b,v])=>r[0]<b+4&&r[2]>l-4&&r[1]<v+4&&r[3]>t-4);
        label.hidden=!vert[k+6]||x<5||x>w-5||r[1]<4||r[3]>h-5||blocked;
        if(!label.hidden)used.push(r);
        label.style.left=lx+'px';label.style.top=ly+'px';
        label.classList.toggle('is-active',hover===i);
      }

      if(hoverPointer&&!directory.open&&drawer.hidden&&u===1){
        const x=hoverPointer.clientX-size.left,y=hoverPointer.clientY-size.top;
        const label=hoverPointer.label;
        const hit=label==null?pick(x,y):vert[label*8+6]?label:-1;
        showHover(hit,x,y);
      }
      if(auto||from)schedule();
    }
    const palette=groups.map(g=>color(g.hex));
    function updateHighlight(){
      adjacent=new Set();
      const lines=[];
      const focus=selected>=0?selected:hover;
      if(focus>=0&&edgeMode!=='off'){
        if(selected<0)for(const pair of relationPairs.values()){
          if(pair.first===focus||pair.second===focus)lines.push(pair.first,pair.second);
        }
        if(!lines.length)for(const index of data.adjacency[focus]||[]){
          const a=data.edges[index],b=data.edges[index+1];
          const peer=a===focus?b:a;
          if(!scope.members.has(peer)||!filters.has(data.category[peer])||adjacent.has(peer))continue;
          adjacent.add(peer);
          if(lines.length<80)lines.push(a,b);
        }
      }
      high=Uint16Array.from(lines);
    }
    function recalcEdges(){
      if(!data)return;
      const relations=visibleRelations(data,scope,filters,edgeMode);
      edges=Uint16Array.from(relations.endpoints);
      relationPairs=relations.pairs;
      updateHighlight();
      const visible=[...scope.members].filter(i=>filters.has(data.category[i])).length;
      $('#kg-visible').textContent=fmt.format(visible)+' / '+fmt.format(scope.members.size)+' 节点';
      $('#kg-center-count').innerHTML=fmt.format(visible)+'<small>节点</small>';
      $('#kg-lines-count').textContent=fmt.format(edges.length/2+relationPairs.size)+' 条线';
      $('#kg-lines-note').textContent={
        structure:scope.anchors.size?'弧线汇总两组间的台账关系，线宽随关系条数增加。'+(edges.length?'分支内直线表示具体的上下级与归属关系。':''):'显示当前范围内的台账主干关系。',
        all:'逐条显示当前范围内的台账关系。',off:'当前隐藏关系连线。',
      }[edgeMode];
      schedule();
    }
    function legend(){
      const counts=new Int32Array(groups.length);for(const i of scope.members)counts[data.category[i]]++;
      $('#kg-atlas-legend').innerHTML=groups.map((g,i)=>`<button class="kg-legend-row" data-family="${i}" aria-pressed="${filters.has(i)}" ${counts[i]?'':'disabled'}><i class="kg-dot kg-dot-${i}"></i><span><b>${g.label}</b></span><strong>${fmt.format(counts[i])}</strong></button>`).join('');
    }
    let sizeKey='';
    function measure(){
      sizeKey=w+':'+h;
      for(const label of hubLabels)label.hidden=false;
      for(const label of hubLabels)label.bounds=[label.offsetWidth,label.offsetHeight];
    }
    function fitView(){
      from=reduced.matches?null:(pos||new Float32Array(data.nodes.length*3));
      animation=from?performance.now():0;
      pos=position(data,'galaxy',scope);
      pitch=pitch0;yaw=yaw0;zoom=1;
      auto=false;$('[data-camera="rotate"]').setAttribute('aria-pressed','false');
      schedule();
    }
    function showScope(next){
      tools(false);path=next;
      scope=scopeFor(data,tree,path);
      const {focus,center}=scope;
      filters=new Set(groups.map((_,i)=>i));
      clearHover();
      space.dataset.depth=String(path.length);
      const crumbs=$('#kg-atlas-path');
      crumbs.hidden=!path.length;
      crumbs.innerHTML='<button data-level="0">全部分类</button>'+
        path.map((i,n)=>`<span aria-hidden="true">›</span><button data-level="${n+1}" ${n===path.length-1?'aria-current="location"':''}>${esc(data.nodes[i][2])}</button>`).join('');
      if(path.length)crumbs.insertAdjacentHTML('beforeend',`<button id="kg-branch-find">分支目录</button>`+
        (data.folders.has(focus)?'':`<button data-open-node="${focus}">查看关系</button>`));
      $('#kg-hubs-title').textContent=focus<0?'浏览分类':scope.anchors.size?'下一级':'本分支资料';
      const hubs=[...scope.anchors];
      const shortTitle=i=>esc(data.nodes[i][2].length>18?data.nodes[i][2].slice(0,18)+'…':data.nodes[i][2]);
      $('#kg-hub-list').innerHTML=hubs.map(i=>{
        const folder=data.folders.get(i);
        const description=folder?`${fmt.format(folder.records.length)} 条记录`:data.kinds[data.nodes[i][1]][1];
        return `<button data-hub="${i}" data-tone="${data.category[i]}"><i class="kg-hub-dot" aria-hidden="true"></i><span><strong>${esc(data.nodes[i][2])}</strong><small>${esc(description)}</small></span><b aria-hidden="true">›</b></button>`;
      }).join('')+
        (focus>=0&&!data.folders.has(focus)?`<button data-open-node="${focus}" class="kg-text-btn">查看节点关系</button>`:'')+
        (focus>=0?`<button id="kg-directory-branch">浏览本分支 ${fmt.format(scope.members.size)} 条记录</button>`:'');
      $('#kg-hub-labels').innerHTML=(center>=0?`<span class="kg-center-label" data-hub="${center}">${shortTitle(center)}</span>`:'')+hubs.map(i=>`<button data-hub="${i}" data-tone="${data.category[i]}" title="${esc(data.nodes[i][2])}"><span>${shortTitle(i)}</span></button>`).join('');
      hubLabels=[...$('#kg-hub-labels').children];
      const counts=Array(groups.length).fill(0);
      for(const i of scope.members)counts[data.category[i]]++;
      counts.forEach((n,g)=>dotWeight[g]=clamp(2.75-Math.log10(n+1)*.52,1,2.5));
      measure();
      fitView();legend();select(-1);
    }
    function enter(i){
      if(!scope.anchors.has(i))return;
      showScope([...path,i]);
      $('#kg-atlas-path [aria-current]')?.focus({preventScroll:true});
    }
    function select(i){
      selected=i;
      const panel=$('#kg-node-detail');panel.hidden=i<0;
      if(i>=0){
        const [id,kind,title]=data.nodes[i];
        const owner=ownerTitle(i);
        const peers=new Set(data.adjacency[i].map(j=>data.edges[j]===i?data.edges[j+1]:data.edges[j]));
        if(!filters.has(data.category[i])){filters.add(data.category[i]);legend();}
        panel.innerHTML=`<span class="kg-selected-kind">${esc(data.kinds[kind][1])} <b>${fmt.format(peers.size)} 个相邻节点</b></span><h3>${esc(title)}</h3>${owner?'<p>'+esc(owner)+'</p>':''}<button id="kg-detail-open">查看关系</button><button id="kg-detail-clear" class="kg-text-btn">取消选中</button>`;
      }else panel.innerHTML='';
      recalcEdges();
    }
    function directoryRecords(){
      return $('#kg-directory-scope').value==='branch'?scope.members:data.realIds;
    }
    function ownerTitle(i){
      const owner=data.nodes[i][3];
      return data.nodes[owner>=0&&owner!==i?owner:tree.parents[i]]?.[2]||'';
    }
    function updateDirectoryKinds(){
      const types=new Set([...directoryRecords()].map(i=>data.nodes[i][1]));
      $('#kg-directory-kind').innerHTML='<option value="">全部类型</option>'+data.kinds.map(([,label],i)=>
        types.has(i)?`<option value="${i}">${esc(label)}</option>`:'').join('');
    }
    function updateDirectory(){
      const raw=$('#kg-node-search').value.trim().normalize('NFKC')
      const term=keyOf(raw);
      const terms=raw.replace(/([A-Za-z]类)(份额)?/g,' $1 ').split(/[\s，、]+/).map(keyOf).filter(Boolean)
      const type=$('#kg-directory-kind').value;
      const rank=i=>keyOf(data.nodes[i][2])===term?0:keyOf(data.nodes[i][2]).includes(term)?1:data.keys[i].includes(term)?2:3;
      const hits=[...directoryRecords()].filter(i=>{
        if(type!==''&&data.nodes[i][1]!==+type)return false;
        return !term||terms.every(t=>data.keys[i].includes(t)||keyOf(ownerTitle(i)).includes(t));
      });
      if(term)hits.sort((a,b)=>rank(a)-rank(b));
      const pages=Math.max(1,Math.ceil(hits.length/pageSize));
      directoryPage=clamp(directoryPage,0,pages-1);
      $('#kg-directory-count').textContent=`${fmt.format(hits.length)} 条记录 · ${directoryPage+1} / ${pages} 页`;
      directory.querySelector('[data-directory-step="-1"]').disabled=directoryPage===0;
      directory.querySelector('[data-directory-step="1"]').disabled=directoryPage===pages-1;
      const results=$('#kg-directory-results');
      results.innerHTML=hits.slice(directoryPage*pageSize,(directoryPage+1)*pageSize).map(i=>{
        const [id,kind,title]=data.nodes[i], owner=ownerTitle(i);
        const topic=data.nodes[i][5]
        return `<article><div><small>${esc(data.kinds[kind][1])}${owner?' · '+esc(owner):''}</small><strong>${esc(title)}</strong>${topic?'<small>'+esc(topic)+'</small>':''}</div>
          <div><button data-spot="${i}" aria-label="在图中定位 ${esc(title)}">定位</button><button data-open-node="${i}">查看关系</button></div></article>`;
      }).join('')||'<p>没有匹配的记录。</p>';
      results.scrollTop=0;
    }
    function openDirectory(branch){
      tools(false);clearHover();
      $('#kg-directory-scope').querySelector('[value="branch"]').disabled=!path.length;
      $('#kg-directory-scope').value=branch?'branch':'all';
      $('#kg-node-search').value='';
      directoryPage=0;
      updateDirectoryKinds();
      updateDirectory();
      directory.showModal();$('#kg-node-search').focus({preventScroll:true});
    }
    function pick(x,y){
      if(!data||!vert)return -1;
      let best=-1,distance=Infinity;
      for(const i of scope.anchors){
        if(vert[8*i+6]&&Math.hypot((.5+vert[i*8]/2)*w-x,(.5-vert[i*8+1]/2)*h-y)<13)return i;
      }
      for(let i=0;i<data.nodes.length;i++){
        const k=i*8;if(!vert[k+6])continue;
        const px=(.5+vert[k]/2)*w,py=(.5-vert[k+1]/2)*h;
        if(px<0||px>w||py<0||py>h)continue;
        const radius=scope.anchors.has(i)?18:i===scope.center?24:5;
        const candidate=(px-x)**2+(py-y)**2;
        if(candidate<=radius*radius&&(candidate<distance||candidate===distance&&vert[k+2]>vert[best*8+2])){
          distance=candidate;best=i;
        }
      }
      return best;
    }
    function stopPreview(){
      clearTimeout(previewTimer);
      previewRequest?.abort();previewRequest=null;
    }
    function clearHover(){
      hoverPointer=null;
      showHover(-1);
    }
    function previewText(packet){
      const node=packet.node;
      const pieces=Object.entries(node?.properties||{}).slice(0,3).map(([label,value])=>{
        const plain=[value].flat().filter(v=>typeof v==='string'||typeof v==='number').join('、');
        return plain?label+' '+plain:'';
      }).filter(Boolean);
      const source=packet.sources?.[0];
      const text=String(node?.body||pieces.join(' · ')||source?.availability||'').replace(/\s+/g,' ').trim();
      return text.length>150?text.slice(0,150)+'…':text;
    }
    function loadHoverPreview(i){
      if(!opts.loadNodePreview||data.folders.has(i))return;
      const id=data.manager.slug+':'+data.nodes[i][0];
      if(previewCache.has(id)){
        hoverBox.querySelector('p').textContent=previewCache.get(id);
        return;
      }
      previewTimer=setTimeout(async()=>{
        const req=new AbortController();previewRequest=req;
        try{
          const packet=await opts.loadNodePreview(id,req.signal);
          if(req.signal.aborted||hover!==i)return;
          const text=previewText(packet);
          if(previewCache.size>=96)previewCache.delete(previewCache.keys().next().value);
          previewCache.set(id,text);
          hoverBox.querySelector('p').textContent=text;
          schedule();
        }catch{/* The atlas metadata still supplies the current tooltip. */}
        finally{if(previewRequest===req)previewRequest=null;}
      },180);
    }
    function relationshipPreview(i){
      const summary=new Map();
      for(const pair of relationPairs.values()){
        if(pair.first!==i&&pair.second!==i)continue;
        for(const [type,count] of pair.types)summary.set(type,(summary.get(type)||0)+count);
      }
      if(!summary.size)for(const index of data.adjacency[i]||[]){
        const [a,b,relation]=[data.edges[index],data.edges[index+1],data.edges[index+2]];
        const peer=a===i?b:a;
        if(!scope.members.has(peer)||!filters.has(data.category[peer]))continue;
        const type=data.relations[relation];
        summary.set(type,(summary.get(type)||0)+1);
      }
      const labels=opts.relationLabels||{};
      return [...summary].sort((a,b)=>b[1]-a[1]).filter(([type])=>labels[type]).slice(0,3)
        .map(([type,count])=>`${labels[type]} ${fmt.format(count)} 条`).join(' · ');
    }
    function showHover(i,x=0,y=0){
      if(hover!==i){
        stopPreview();
        hover=i;hoverBox.hidden=i<0;
        canvas.toggleAttribute('data-can-enter',i>=0&&scope.anchors.has(i));
        updateHighlight();
        if(i>=0){
          const [id,k,title]=data.nodes[i];
          const folder=data.folders.get(i);
          const description=folder?fmt.format(folder.records.length)+' 条记录':
            [data.kinds[k][1],ownerTitle(i)].filter(Boolean).join(' · ');
          const relations=relationshipPreview(i);
          hoverBox.innerHTML=`<b>${esc(title)}</b><span>${esc(description)}</span>${relations?`<span class="kg-tooltip-relations">${esc(relations)}</span>`:''}<p></p>`;
          loadHoverPreview(i);
        }
        schedule();
      }
      if(i<0)return;
      const width=hoverBox.offsetWidth,height=hoverBox.offsetHeight;
      const left=x+width+20<=w?x+12:x-width-12;
      const top=y+height+20<=h?y+14:y-height-12;
      hoverBox.style.left=clamp(left,8,Math.max(8,w-width-8))+'px';
      hoverBox.style.top=clamp(top,8,Math.max(8,h-height-8))+'px';
    }
    function listen(el,type,fn,config={}){el.addEventListener(type,fn,{...config,signal:abort.signal});}
    listen(root,'click',ev=>{
      const b=ev.target.closest('button');if(!b||!root.contains(b))return;
      if(b===tune||b.id==='kg-tools-close'){tools(b===tune&&drawer.hidden);return;}
      if(b.id==='kg-branch-find'){openDirectory(true);return;}
      if(b.id==='kg-atlas-fullscreen'){
        const section=$('.kg-atlas');
        const task=root.getRootNode().fullscreenElement===section?document.exitFullscreen():section.requestFullscreen();
        task.catch(()=>{});
        return;
      }
      if(!data)return;
      if(b.id==='kg-directory-open'||b.id==='kg-directory-branch'){openDirectory(b.id==='kg-directory-branch');return;}
      if(b.id==='kg-directory-close'){directory.close();return;}
      if(b.dataset.directoryStep){directoryPage+=+b.dataset.directoryStep;updateDirectory();return;}
      if(b.dataset.hub!=null){enter(+b.dataset.hub);return;}
      if(b.dataset.level!=null){showScope(path.slice(0,+b.dataset.level));return;}
      if(b.dataset.openNode!=null){
        if(directory.open)directory.close();
        openRecord(+b.dataset.openNode);return;
      }
      if(b.dataset.camera){
        const k=b.dataset.camera;
        if(k==='reset') {pitch=pitch0;yaw=yaw0;zoom=1;auto=false;$('[data-camera="rotate"]').setAttribute('aria-pressed','false');}
        if(k==='in'||k==='out')zoom=clamp(zoom*(k==='in'?1.19:1/1.19),.65,4.5);
        if(k==='rotate'){auto=!auto;b.setAttribute('aria-pressed',String(auto));}
        schedule();
      }else if(b.dataset.family!=null){
        const g=+b.dataset.family;
        clearHover();
        if(filters.has(g))filters.delete(g);else filters.add(g);
        if(selected>=0&&!filters.has(data.category[selected]))select(-1);
        legend();recalcEdges();
      }else if(b.id==='kg-all-kinds'){
        clearHover();
        filters=new Set(groups.map((_,i)=>i));legend();recalcEdges();
      }else if(b.dataset.lines){
        clearHover();
        edgeMode=b.dataset.lines;
        root.querySelectorAll('[data-lines]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.lines===edgeMode)));
        recalcEdges();
      }else if(b.dataset.spot!=null){
        const i=+b.dataset.spot;
        directory.close();
        if(!scope.members.has(i))showScope([]);
        zoom=1;
        tools(true);select(i);
        $('#kg-detail-open')?.focus({preventScroll:true});
      }else if(b.id==='kg-detail-clear')select(-1);
      else if(b.id==='kg-detail-open'&&selected>=0)openRecord(selected);
    });
    listen($('#kg-node-search'),'input',()=>{directoryPage=0;updateDirectory();});
    listen($('#kg-directory-scope'),'change',()=>{directoryPage=0;updateDirectoryKinds();updateDirectory();});
    listen($('#kg-directory-kind'),'change',()=>{directoryPage=0;updateDirectory();});
    listen($('#kg-atlas-manager'),'change',e=>{const slug=e.target.value;opts.onManager(slug);load(slug);});
    listen(document,'fullscreenchange',()=>{$('#kg-atlas-fullscreen').textContent=root.getRootNode().fullscreenElement===$('.kg-atlas')?'退出全屏':'全屏';schedule();});
    listen(root,'keydown',e=>{
      if(e.key==='Escape'&&!drawer.hidden&&!directory.open){tools(false);tune.focus();}
    });
    listen(canvas,'pointerdown',e=>{
      if(!drawer.hidden)tools(false);
      if(!data||e.button>0)return;
      clearHover();
      if(!pointer.size)dragged=false;
      pointer.set(e.pointerId,[e.clientX,e.clientY,e.clientX,e.clientY]);
      if(pointer.size>1)dragged=true;
      canvas.setPointerCapture(e.pointerId);canvas.classList.add('is-dragging');
    });
    listen(canvas,'pointermove',e=>{
      const p=pointer.get(e.pointerId);
      if(p){
        const dx=e.clientX-p[0],dy=e.clientY-p[1];
        if(pointer.size>1){
          const q=[...pointer.entries()].find(([id])=>id!==e.pointerId)[1];
          const d0=Math.hypot(p[0]-q[0],p[1]-q[1]),d1=Math.hypot(e.clientX-q[0],e.clientY-q[1]);
          zoom=clamp(zoom*d1/Math.max(1,d0),.65,4.5);
        }else if(dragged||Math.hypot(e.clientX-p[2],e.clientY-p[3])>4){
          dragged=true;yaw+=dx*.007;pitch=clamp(pitch+dy*.007,-1.5,1.5);
        }
        p[0]=e.clientX;p[1]=e.clientY;schedule();
      }
    });
    listen(space,'pointermove',e=>{
      if(!data||pointer.size||(e.pointerType!=='mouse'&&e.pointerType!=='pen'))return;
      const label=e.target.closest('#kg-hub-labels [data-hub]');
      if(e.target!==canvas&&!label){clearHover();return;}
      hoverPointer={clientX:e.clientX,clientY:e.clientY,label:label?+label.dataset.hub:null};
      schedule();
    });
    function pointerEnd(e){
      if(!pointer.delete(e.pointerId))return;
      if(pointer.size)return;
      canvas.classList.remove('is-dragging');
      if(dragged||e.type!=='pointerup')return;
      const rect=space.getBoundingClientRect();
      const i=pick(e.clientX-rect.left,e.clientY-rect.top);
      if(scope.anchors.has(i))enter(i);
      else if(e.pointerType==='mouse'||e.pointerType==='pen'){
        hoverPointer={clientX:e.clientX,clientY:e.clientY,label:null};schedule();
      }
    }
    listen(canvas,'pointerup',pointerEnd);listen(canvas,'pointercancel',pointerEnd);
    listen(space,'pointerleave',clearHover);
    listen(canvas,'wheel',e=>{if(!data)return;e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.001),.65,4.5);schedule();},{passive:false});
    listen(canvas,'keydown',e=>{
      if(!data)return;
      const x={'ArrowLeft':()=>yaw-=.14,'ArrowRight':()=>yaw+=.14,'ArrowUp':()=>pitch=clamp(pitch-.14,-1.5,1.5),
        'ArrowDown':()=>pitch=clamp(pitch+.14,-1.5,1.5),'+':()=>zoom=clamp(zoom*1.19,.65,4.5),'=':()=>zoom=clamp(zoom*1.19,.65,4.5),
        '-':()=>zoom=clamp(zoom/1.19,.65,4.5),'Escape':()=>select(-1)}[e.key];
      if(x){e.preventDefault();x();schedule();}
    });
    listen(reduced,'change',()=>{if(reduced.matches){auto=false;from=null;animation=0;$('[data-camera="rotate"]').setAttribute('aria-pressed','false');schedule();}});
    async function load(slug){
      request?.abort();const req=new AbortController();request=req;
      clearHover();previewCache.clear();
      data=null;tree=null;scope=null;path=[];hubLabels=[];pos=null;from=null;selected=-1;hover=-1;
      for(const id of ['#kg-atlas-path','#kg-hub-list','#kg-hub-labels'])$(id).innerHTML='';
      space.setAttribute('aria-busy','true');$('#kg-atlas-tooltip').hidden=true;
      $('#kg-atlas-loading').hidden=false;$('#kg-atlas-loading').textContent='正在读取全部节点与关系…';
      $('#kg-node-total').textContent='—';$('#kg-edge-total').textContent='—';$('#kg-visible').textContent='';$('#kg-lines-count').textContent='';
      $('#kg-atlas-manager').value=slug;$('#kg-node-detail').hidden=true;$('#kg-directory-open').disabled=true;
      $('#kg-atlas-legend').innerHTML='';canvas.hidden=true;
      const title=opts.managers.find(m=>m.slug===slug)?.name||'全量图景';
      $('#kg-atlas-name').innerHTML=esc(title)+'<small>知识图谱</small>';
      try{
        const result=await opts.load(slug,req.signal);if(!alive||req.signal.aborted)return;
        if(result.nodes.length>65536)throw new Error('节点数量超出当前原型索引容量');
        data=model(result);tree=hierarchy(data);vert=new Float32Array(data.nodes.length*8);showScope([]);
        $('#kg-node-total').textContent=fmt.format(data.nodeCount);$('#kg-edge-total').textContent=fmt.format(data.edgeCount);
        $('#kg-atlas-loading').hidden=true;canvas.hidden=false;$('#kg-directory-open').disabled=false;
      }catch(e){if(alive&&!req.signal.aborted)$('#kg-atlas-loading').textContent=e.message;}
      finally{if(alive&&!req.signal.aborted)space.setAttribute('aria-busy','false');}
    }
    load(opts.owner.slug);
    return ()=>{alive=false;abort.abort();request?.abort();stopPreview();resize.disconnect();cancelAnimationFrame(frameId);engine.dispose();};
  }
  window.ManagerAtlasPrototype=Object.freeze({mount,model,hierarchy,scopeFor,position,visibleRelations});
})();

const atlasCSS="/* Scoped to the Atlas prototype; none of the research views use these styles. */\n.atlas-open{background:#eaf0f7}\n.atlas-open .workspace{max-width:1580px}\n.atlas-open .intro,.atlas-open .finder,.atlas-open .workspace>footer{display:none}\n.atlas-open .tabs{margin:10px 0 9px}\n.atlas-open .body-grid{display:block}\n.embedded-graph .top,.embedded-graph .intro,.embedded-graph .workspace>footer{display:none}\n.embedded-graph .workspace{padding-top:0}\n.embedded-graph .kg-atlas-space,.embedded-graph .kg-atlas-controls{height:clamp(350px,calc(100dvh - 292px),840px);max-height:none}\n.kg-atlas-path{min-height:45px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:6px 18px;border-bottom:1px solid var(--a-edge);background:#0d1c2e;color:#9bb5ce}\n.kg-atlas-path button{min-height:29px;padding:2px 9px;font-size:12px;overflow-wrap:anywhere;text-align:left}\n.kg-atlas-path button[aria-current]{color:#f1f8ff;background:#204463;border-color:#5a98c7}\n.kg-hub-labels{position:absolute;z-index:2;inset:0;pointer-events:none}\n.kg-hub-labels button{position:absolute;transform:translate(-50%,13px);pointer-events:auto;min-height:26px;max-width:min(190px,46%);padding:2px 9px;font-size:11px;color:#e4f1ff;background:#0c2237f2;border-color:color-mix(in srgb,var(--hub-tone) 40%,#172d43);box-shadow:0 4px 16px #030c20a0}\n.kg-hub-labels button>span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kg-hub-labels button::before{content:\"\";position:absolute;top:-14px;left:50%;transform:translate(-50%,-50%);width:17px;height:17px;border:1px solid color-mix(in srgb,var(--hub-tone) 64%,transparent);border-radius:50%;box-shadow:0 0 12px color-mix(in srgb,var(--hub-tone) 27%,transparent);pointer-events:none}\n.kg-hub-labels button:hover::before{outline:1px solid color-mix(in srgb,var(--hub-tone) 34%,transparent);outline-offset:4px}\n.kg-center-label{position:absolute;transform:translate(-50%,-155%);white-space:nowrap;font-size:17px;font-weight:650;color:#f0f8ff;text-shadow:0 0 15px #050a12,0 2px 4px #050a12}\n[data-tone=\"0\"]{--hub-tone:#9cd6ff}[data-tone=\"1\"]{--hub-tone:#80aaff}[data-tone=\"2\"]{--hub-tone:#48e1df}\n[data-tone=\"3\"]{--hub-tone:#f3c886}[data-tone=\"4\"]{--hub-tone:#bcb6ff}[data-tone=\"5\"]{--hub-tone:#76e2aa}\n#kg-hub-list{display:grid;gap:5px}\n#kg-hub-list button{overflow-wrap:anywhere;text-align:left;min-height:32px;font-size:12px;padding:4px 6px}\n#kg-hub-list>button[data-hub]{display:flex;align-items:center;gap:9px;padding:5px 8px;background:linear-gradient(100deg,color-mix(in srgb,var(--hub-tone) 8%,#102338),#102338)}\n#kg-hub-list>button[data-hub]:hover,#kg-hub-list>button[data-hub]:focus-visible{border-color:var(--hub-tone);background:#1a3854}\n#kg-hub-list>button[data-hub] span{display:grid;gap:1px;flex:1;min-width:0}\n.kg-hub-dot{width:6px;height:6px;flex:0 0 6px;border-radius:50%;background:var(--hub-tone);box-shadow:0 0 9px var(--hub-tone)}\n#kg-hub-list strong{color:#e2f2ff;font-weight:550}\n#kg-hub-list small{color:#a5c3de;font-size:10px}\n#kg-hub-list>button[data-hub] b{color:#8bc7f4;font-size:18px}\n.kg-atlas-controls h3{color:#e4f1fe}\n.kg-atlas{--a-ink:#e8f3ff;--a-muted:#94adc7;--a-blue:#83c9ff;--a-edge:rgba(125,167,217,.2);--a-bg:#081523;color:var(--a-ink);background:#0b192a;border:1px solid #263e58;border-radius:16px;overflow:hidden;box-shadow:0 16px 46px #162d4c26}\n.kg-atlas button,.kg-atlas input,.kg-atlas select{color:var(--a-ink);background:#12263a;border:1px solid var(--a-edge);border-radius:6px;min-height:34px}\n.kg-atlas button:hover,.kg-atlas button:focus-visible,.kg-atlas select:focus-visible,.kg-atlas input:focus-visible{outline:0;border-color:#87bde6;background:#1a3854}\n.kg-atlas button[aria-pressed=\"true\"]:not(.kg-legend-row){color:#e5f3ff;background:#204463;border-color:#5a98c7}\n.kg-atlas [hidden]{display:none!important}\n.kg-atlas-head{display:flex;align-items:end;justify-content:space-between;gap:18px;padding:16px 26px 18px;background:radial-gradient(at 20% -70%,#1b3c5c,transparent 76%),#0d1c2e;border-bottom:1px solid var(--a-edge)}\n.kg-atlas-eyebrow{color:#a2bfdc;display:flex;align-items:center;gap:11px;font-size:11px;letter-spacing:.14em}\n.kg-atlas-eyebrow span{width:16px;height:1px;background:#6894ba}\n.kg-atlas-head h1{color:#f0f7ff;font-size:clamp(28px,3.55vw,46px);line-height:1.12;margin:6px 0;font-weight:650;letter-spacing:.045em}\n.kg-atlas-head h1 small{color:#a8c6e5;font-size:clamp(13px,1.55vw,22px);font-weight:400;white-space:nowrap;margin-inline-start:14px;letter-spacing:.09em}\n.kg-atlas-stats{display:flex;gap:22px;align-items:center;flex-shrink:0}\n.kg-atlas-stats>div{display:grid;gap:3px;min-width:104px;border-left:1px solid var(--a-edge);padding-inline-start:16px}\n.kg-atlas-stats b{font:600 clamp(23px,2.7vw,36px)/1.1 \"Segoe UI\",sans-serif;color:#f2f8ff;font-variant-numeric:tabular-nums;letter-spacing:-.025em}\n.kg-atlas-stats span{color:#a8bcd1;font-size:11px;letter-spacing:.12em}\n.kg-atlas #kg-directory-open,.kg-atlas #kg-directory-branch{min-height:38px;padding:6px 12px;border-color:#6999c8;background:#234967;font-size:12px;color:#f0f8ff}\n.kg-atlas #kg-directory-branch{margin-top:6px;text-align:center}\n.kg-atlas #kg-directory-open:disabled{opacity:.5}\n.kg-directory{\n  width:min(790px,calc(100% - 22px));max-height:calc(100dvh - 30px);padding:0;\n  color:var(--a-ink);background:#102238;border:1px solid #577ea4;border-radius:12px;\n  box-shadow:0 24px 80px #020b15b0;overflow:hidden;\n}\n.kg-directory[open]{display:grid;grid-template-rows:auto auto minmax(0,1fr) auto}\n.kg-directory::backdrop{background:#030e20ae;backdrop-filter:blur(3px)}\n.kg-directory header,.kg-directory-pages{display:flex;align-items:center;gap:8px;padding:12px 18px}\n.kg-directory h2{font-size:20px;color:#f0f8ff;margin-right:auto}\n.kg-directory-filters{display:grid;grid-template-columns:1fr 1.2fr 2fr;gap:10px;padding:6px 18px 14px;border-bottom:1px solid var(--a-edge)}\n.kg-directory-filters label{display:grid;gap:4px;font-size:12px;color:#b5cfe9;min-width:0}\n.kg-directory input,.kg-directory select{width:100%;min-width:0;padding:4px 8px}\n.kg-directory input::placeholder{color:#a4bcd5}\n.kg-directory-results{overflow:auto;max-height:min(490px,57dvh);scrollbar-color:#5d88b1 #102238}\n.kg-directory-results article{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:10px 18px;border-bottom:1px solid var(--a-edge)}\n.kg-directory-results article>div:first-child{min-width:0}\n.kg-directory-results article>div:last-child{display:flex;gap:5px;flex:none}\n.kg-directory-results strong,.kg-directory-results small{display:block;overflow-wrap:anywhere}\n.kg-directory-results small{color:#a9c6e2;font-size:11px}\n.kg-directory-results strong{font-size:13px;color:#edf7ff}\n.kg-directory-results p{padding:18px}\n.kg-directory button{padding:3px 8px;font-size:12px}\n.kg-directory button:disabled{opacity:.4}\n.kg-directory-pages{border-top:1px solid var(--a-edge)}\n.kg-directory-pages span{margin-right:auto;font-size:12px;color:#aecce6}\n.kg-atlas-stage{display:grid;grid-template-columns:minmax(0,1fr) 258px;min-width:0;isolation:isolate}\n.kg-atlas-space{position:relative;min-width:0;height:clamp(407px,calc(100dvh - 276px),840px);overflow:hidden;background:\n  radial-gradient(ellipse at 72% 34%,#214d6b42,transparent 50%),\n  radial-gradient(ellipse at 23% 62%,#332c693e,transparent 55%),\n  radial-gradient(ellipse at 48% 49%,#112d4d 0,#09192c 58%,#050e1d 100%)}\n.kg-atlas-space::before,.kg-atlas-space::after{content:\"\";position:absolute;inset:0;pointer-events:none}\n.kg-atlas-space::before{opacity:.47;background-image:linear-gradient(#6e9bce17 1px,transparent 1px),linear-gradient(90deg,#6e9bce17 1px,transparent 1px);background-size:48px 48px;background-position:center;mask-image:radial-gradient(ellipse at center,#000,transparent 81%)}\n.kg-atlas-space::after{inset:7%;border:1px solid #6997c425;border-radius:50%;transform:rotate(-10deg) scale(.88,.79);outline:1px solid #6997c417;outline-offset:15px}\n.kg-atlas-space[data-layout=\"orbit\"]::after{transform:rotate(-12deg) scale(.78,.65);outline-offset:27px}\n.kg-atlas-space[data-layout=\"layers\"]::after{border-radius:4px;transform:skewY(-8deg) scale(.77,.68);outline-offset:22px}\n.kg-atlas-space canvas{position:absolute;z-index:1;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none;outline:0}\n.kg-atlas-space canvas:focus-visible{outline:2px solid #91ccff;outline-offset:-3px}\n.kg-atlas-space canvas[data-can-enter]{cursor:pointer}\n.kg-atlas-space canvas.is-dragging{cursor:grabbing}\n.kg-space-label,.kg-atlas-hints,.kg-atlas-orbit-mark,.kg-atlas-camera{position:absolute;z-index:2}\n.kg-space-label{top:19px;left:22px;display:flex;align-items:center;gap:10px;color:#d6eaff;pointer-events:none}\n.kg-space-label>span,.kg-atlas-hints i{height:6px;width:6px;border-radius:50%;background:#8bccff;box-shadow:0 0 12px #8bccff;display:inline-block}\n.kg-space-label small{font-size:11px;padding:2px 7px;border:1px solid #7bb4ea3b;border-radius:20px;color:#b7d3e8}\n.kg-atlas-orbit-mark{inset:17px 20px auto auto;color:#9fbad2;font-size:10px;display:grid;place-items:center;gap:3px;pointer-events:none}\n.kg-atlas-orbit-mark b{font-family:\"Segoe UI\",sans-serif;font-weight:400;font-size:10px}\n.kg-atlas-orbit-mark i{width:28px;height:28px;border:1px solid #91b9df59;border-radius:50%;display:block;background:linear-gradient(35deg,transparent 48%,#b5d3ee76 49%,#b5d3ee76 51%,transparent 52%)}\n.kg-atlas-hints{bottom:23px;left:21px;color:#a6bcd2;font-size:11px;display:flex;align-items:center;gap:9px;pointer-events:none}\n.kg-atlas-hints i{height:3px;width:3px;box-shadow:none;background:#81a9ca}\n.kg-atlas-camera{bottom:15px;right:16px;display:flex;gap:4px;padding:4px;background:#0c2036df;border:1px solid #6997c445;border-radius:8px}\n.kg-atlas-camera button{min-width:36px;padding:1px 9px;font-size:12px}\n.kg-atlas-message{position:absolute;inset:0;z-index:2;display:grid;place-items:center;color:#bbd6ef;pointer-events:none}\n#kg-atlas-tooltip{position:absolute;z-index:4;pointer-events:none;max-width:min(272px,72%);padding:8px 10px;background:#132942f5;border:1px solid #77b8ed8c;border-radius:7px;display:grid;gap:3px;box-shadow:0 8px 21px #030a15b0;overflow-wrap:anywhere}\n#kg-atlas-tooltip b{font-size:12px;color:#e6f3ff}\n#kg-atlas-tooltip span{font-size:10px;color:#abcae8}\n#kg-atlas-tooltip p{font-size:11px;color:#daebff;line-height:1.5}\n#kg-atlas-tooltip p:empty{display:none}\n#kg-atlas-tooltip .kg-tooltip-relations{border-top:1px solid #597d9f69;margin-top:3px;padding-top:5px;color:#d2e9ff}\n.kg-atlas-controls{border-left:1px solid var(--a-edge);min-width:0;max-height:clamp(407px,calc(100dvh - 276px),840px);overflow:auto;padding:14px 16px 16px;background:linear-gradient(180deg,#101f32,#0d1b2b);scrollbar-color:#456781 #0d1b2b;scrollbar-width:thin}\n.kg-control-heading{display:grid;gap:7px;padding:0 0 12px;border-bottom:1px solid var(--a-edge)}\n.kg-control-heading>span{color:#a6bfd8;font-size:10px;letter-spacing:.14em}\n.kg-control-heading label{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:10px;font-size:12px}\n.kg-control-heading select,.kg-lookup input{width:100%;min-width:0;padding:5px 7px}\n.kg-control-section{padding:8px 0;border-bottom:1px solid var(--a-edge)}\n.kg-control-section:last-child{border:0}\n.kg-control-title{display:flex;justify-content:space-between;align-items:center;min-height:26px;gap:6px;font-size:12px}\n.kg-control-title>span{color:#aac7df;font-size:11px}\n.kg-relation-controls{padding-top:0;margin-bottom:5px}\n#kg-lines-note{font-size:11px;color:#a6c2df;line-height:1.5;min-height:2.9em;padding:5px 0 0}\n.kg-atlas .kg-text-btn{background:transparent;border:0;color:#95ccfa;font-size:11px;min-height:25px;padding:1px 4px}\n.kg-atlas .kg-text-btn:hover{background:#1a3854}\n.kg-atlas .kg-legend-row{border-color:transparent;background:none;width:100%;display:flex;align-items:center;gap:8px;padding:4px 4px;min-height:36px;text-align:left}\n.kg-atlas .kg-legend-row[aria-pressed=\"false\"]{opacity:.4}.kg-atlas .kg-legend-row:disabled{opacity:.32;cursor:default}\n.kg-legend-row>span{display:grid;min-width:0;flex:1;gap:0}\n.kg-legend-row b{font-size:12px;font-weight:550}\n.kg-legend-row small{font-size:9px;color:#abc2db;line-height:1.25}\n.kg-legend-row strong{color:#d8ecff;font:600 12px \"Segoe UI\",sans-serif;font-variant-numeric:tabular-nums}\n.kg-dot{width:7px;height:7px;flex:0 0 7px;background:currentColor;border-radius:50%;box-shadow:0 0 8px currentColor}\n.kg-dot-0{color:#9cd6ff}.kg-dot-1{color:#80aaff}.kg-dot-2{color:#48e1df}.kg-dot-3{color:#f3c886}.kg-dot-4{color:#bcb6ff}.kg-dot-5{color:#76e2aa}\n.kg-segments{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}\n.kg-segments button{min-height:29px;font-size:11px;padding:3px 5px}\n.kg-lookup{display:grid;gap:5px;font-size:12px}\n.kg-lookup input::placeholder{color:#8aa5be}\n#kg-search-results{display:grid;gap:3px;color:#a6bed8}\n#kg-search-results button{text-align:left;font-size:11px;min-height:28px;padding:3px 6px;overflow-wrap:anywhere}\n#kg-search-results button span{display:block;color:#b1cae1;font-size:10px}\n#kg-node-detail{margin-top:4px;padding:8px;border:1px solid #618db968;border-radius:7px;background:#132a41;overflow-wrap:anywhere}\n#kg-node-detail h3{font-size:13px}\n#kg-node-detail p,.kg-selected-kind{font-size:10px;color:#b0c9e1;margin:1px 0 4px}\n.kg-selected-kind b{font-weight:400;padding-left:6px}\n#kg-detail-open{font-size:11px;min-height:28px}\n.kg-atlas-foot{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:9px 18px;color:#a9c2d9;background:#0e1e31;border-top:1px solid var(--a-edge);font-size:11px}\n#kg-atlas-engine{text-align:right;color:#93b4d0}\n.kg-atlas-switch{position:absolute;z-index:2;left:50%;bottom:15px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;border:1px solid #6997c454;border-radius:9px;padding:4px;background:#14293e;box-shadow:0 5px 24px #080e1958}\n.kg-atlas-switch>div{display:grid;text-align:center;min-width:138px;gap:0;padding:0 4px;line-height:1.38}\n.kg-atlas-switch small{color:#aed0f0;font-size:9px;letter-spacing:.08em}\n.kg-atlas-switch strong{font-size:12px;color:#edf7ff}\n.kg-atlas-switch button{width:34px;padding:3px}\n.kg-atlas:fullscreen{display:grid;grid-template-rows:auto minmax(0,1fr) auto;border:0;border-radius:0}\n.kg-atlas:fullscreen :is(.kg-atlas-space,.kg-atlas-controls){height:100%;max-height:none}\n@media(max-width:800px){\n  .kg-atlas-head{padding:17px 17px 20px}\n  .kg-atlas-stats{gap:9px}\n  .kg-atlas-stats>div{min-width:70px;padding-inline-start:9px}\n  .kg-atlas-stage{grid-template-columns:minmax(0,1fr) 204px}\n  .kg-atlas-controls{padding-inline:10px}\n  .kg-atlas-hints{gap:4px;left:12px}\n  .kg-atlas-switch{bottom:61px}\n}\n@media(max-width:630px){\n  .kg-directory-filters{grid-template-columns:1fr 1fr}\n  .kg-directory-filters label:last-child{grid-column:1/-1}\n  .kg-directory-results article{display:grid;gap:5px;padding-block:8px}\n  .kg-directory-results article>div:last-child{justify-content:end}\n  .embedded-graph .kg-atlas-space{height:clamp(320px,52dvh,540px)}\n  .embedded-graph .kg-atlas-controls{height:auto}\n  .kg-hub-labels button{max-width:105px;font-size:10px}\n  .kg-atlas{border-radius:10px}\n  .kg-atlas-stage{display:block}\n  .kg-atlas-space{height:clamp(330px,52vh,560px)}\n  .kg-atlas-controls{max-height:none;border-left:0;border-top:1px solid var(--a-edge);overflow:visible;padding-inline:14px}\n  #kg-atlas-legend{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px}\n  .kg-atlas-foot{display:flex;flex-wrap:wrap;justify-content:center;text-align:center;padding:10px}\n  .kg-atlas-foot>p:first-child{width:100%}\n  .kg-atlas-head{align-items:start;padding:14px 12px;flex-wrap:wrap;gap:12px}\n  .kg-atlas-head h1 small{margin-inline-start:8px}\n  #kg-atlas-intro{font-size:11px}\n  .kg-space-label{left:12px}\n  .kg-atlas-camera{bottom:11px;right:9px}\n  .kg-atlas-camera button{min-width:28px;padding:1px 5px}\n  .kg-atlas-hints{font-size:9px;bottom:21px}\n  .kg-atlas:fullscreen{display:block;overflow:auto}\n  .kg-atlas:fullscreen .kg-atlas-space{height:clamp(330px,62vh,720px)}\n}\n.kg-atlas{margin:0;border:1px solid #193653;border-radius:16px;box-shadow:0 10px 32px #072a4d24;overflow:hidden;background:#06142b;line-height:1.5}\n.kg-atlas-head{background:linear-gradient(108deg,#0c2747,#091b33);padding:16px 24px;display:flex;align-items:center;justify-content:flex-start;gap:28px;flex-wrap:nowrap}\n.kg-atlas-head h1{margin:0;font-size:23px;letter-spacing:.035em;white-space:nowrap}\n.kg-atlas-head h1 small{font-size:15px;color:#bddbf8;letter-spacing:.05em;margin-left:15px;border-left:1px solid #84bdff66;padding-left:15px}\n.kg-atlas-head .kg-totals{font-size:13px;color:#a3c3e3;display:flex;align-items:baseline;gap:20px;letter-spacing:.035em;white-space:nowrap}\n.kg-totals b{font-size:16px;color:#e1f1ff;font-weight:550;font-variant-numeric:tabular-nums}\n.kg-actions{display:flex;gap:8px;margin-left:auto;align-items:center;white-space:nowrap}\n.kg-atlas .kg-actions button{display:flex;align-items:center;gap:7px;border-color:#44749b;background:#103251;color:#e6f3ff;border-radius:8px;font-size:14px;min-height:35px;padding:6px 12px}\n.kg-atlas .kg-actions button:hover,.kg-atlas .kg-actions button[aria-expanded=true]{background:#164775;border-color:#63b7e8}\n.kg-actions svg{height:17px;width:17px;stroke:#a7d8fc;stroke-width:1.8;stroke-linecap:round;fill:none}\n.kg-atlas-stage{position:relative;display:block;min-width:0;min-height:0}\n.kg-atlas-space{height:clamp(430px,calc(100dvh - 184px),1070px);isolation:isolate;background:radial-gradient(ellipse at 50% 51%,#10375b 0%,#0a2341 28%,#061933 52%,#041126 86%);overflow:hidden}\n.kg-atlas-space::after{display:none}.kg-atlas-space::before{opacity:.48;mask-image:radial-gradient(ellipse at center,#0007,#0008 64%,transparent 96%);background-size:54px 54px}\n.kg-atlas-space #kg-orbits{pointer-events:none;z-index:0}\n.kg-atlas-path{position:absolute;top:12px;left:14px;right:14px;min-height:0;gap:6px;z-index:3;background:none;border:0;display:flex;flex-wrap:nowrap;overflow:auto;padding:2px 1px 5px;scrollbar-width:thin;scrollbar-color:#46658b transparent}\n.kg-atlas-path button{background:#091e35dc;flex:0 0 auto;min-height:33px;max-width:32%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px}\n.kg-atlas-path button:last-child{margin-left:auto}\n.kg-atlas-controls{position:absolute;z-index:6;inset:0 0 0 auto;max-height:100%;width:min(315px,100%);padding:12px 18px 18px;border-left:1px solid #43638a;box-shadow:-10px 5px 35px #06132288;background:#0a2039f7;backdrop-filter:blur(16px);color:#ebf6ff;overflow:auto;overscroll-behavior:contain}\n.kg-control-heading{display:none!important}\n.kg-tools-top{display:flex;gap:10px;align-items:center}.kg-tools-top small{color:#a0c5e9;font-size:12px}.kg-tools-top strong{font-size:15px}\n#kg-tools-close{margin-left:auto;font-size:22px;padding:0 8px}\n.kg-atlas-controls button{transition:background-color .18s,border-color .18s}\n.kg-atlas-controls .kg-control-title,.kg-atlas-controls #kg-hub-list button strong{font-size:14px}\n.kg-atlas-controls .kg-segments button{font-size:13px}\n.kg-hub-labels button,.kg-center-label{transform:translate(-50%,-50%)}\n.kg-hub-labels button{display:flex;align-items:center;gap:6px;background:linear-gradient(100deg,color-mix(in srgb,var(--hub-tone) 13%,#081b32),#081e35ef);border:1px solid color-mix(in srgb,var(--hub-tone) 49%,#142b45);box-shadow:0 7px 17px #020f2170,inset 0 1px #ffffff0d;border-radius:7px;backdrop-filter:blur(10px);color:#f5fbff;font-size:15px;letter-spacing:.035em;font-weight:550;padding:6px 11px 6px 13px;max-width:min(205px,26%);min-height:34px}\n.kg-hub-labels button::before{display:none}\n.kg-hub-labels button::after{content:'';width:6px;height:6px;border-top:1.45px solid var(--hub-tone);border-right:1.45px solid var(--hub-tone);transform:rotate(45deg);margin-right:2px;flex:0 0 auto}\n.kg-hub-labels button:hover,.kg-hub-labels button:focus-visible,.kg-hub-labels button.is-active{border-color:var(--hub-tone);background:#174869;z-index:3;box-shadow:0 0 20px color-mix(in srgb,var(--hub-tone) 22%,transparent)}\n.kg-center-label{display:block;max-width:32%;overflow:hidden;text-overflow:ellipsis;text-align:center;font-size:clamp(16px,1.45vw,24px);letter-spacing:.06em;font-weight:650;color:white;text-shadow:0 1px 6px #00132a,0 2px 15px #02142f,0 1px 22px #031227}\n.kg-atlas-camera{border-color:#5381aa66;background:#081b32db;backdrop-filter:blur(12px);border-radius:10px}\n.kg-atlas-camera button{color:#dbedff;background:none;border-color:transparent;font-size:13px}\n.kg-atlas-hints{font-size:12px;color:#a4c4df}\n#kg-atlas-tooltip{background:#081c34f7;max-width:min(345px,77%);padding:12px 14px;border-color:#5f94c5;gap:5px;backdrop-filter:blur(8px)}\n#kg-atlas-tooltip b{font-size:15px}#kg-atlas-tooltip span{font-size:12px}#kg-atlas-tooltip p{font-size:13px;line-height:1.65}\n.kg-atlas:fullscreen{display:grid;grid-template-rows:auto minmax(0,1fr);width:100vw;height:100dvh;overflow:hidden}\n.kg-atlas:fullscreen .kg-atlas-space{height:100%;max-height:none}\n@media(max-width:1100px){\n .kg-atlas-head{padding:13px 16px;gap:16px}.kg-atlas-head h1{font-size:20px}.kg-atlas-head h1 small{font-size:14px;margin-left:9px;padding-left:9px}\n .kg-atlas-head .kg-totals{gap:12px}.kg-actions button{gap:4px}\n .kg-hub-labels button{font-size:14px}\n}\n@media(max-width:920px){\n .kg-atlas-space{height:clamp(430px,calc(100dvh - 236px),920px)}\n .kg-atlas-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;padding:13px 16px}\n .kg-atlas-head .kg-totals{grid-row:2;gap:16px}.kg-actions{grid-row:1/3;grid-column:2}\n}\n@media(max-width:640px){\n .kg-atlas{border-radius:11px}.kg-atlas-head{padding:11px 12px;gap:4px}\n .kg-atlas-head h1{font-size:18px;white-space:normal;line-height:1.4}.kg-atlas-head h1 small{font-size:12px}\n .kg-atlas-head .kg-totals,.kg-atlas-head .kg-totals b{font-size:12px;letter-spacing:0}.kg-atlas-head .kg-totals{gap:10px}\n .kg-atlas .kg-actions button{font-size:12px;padding:4px 8px;min-height:33px}\n .kg-actions svg,.kg-atlas-hints{display:none}\n .kg-atlas-space{height:clamp(365px,calc(100dvh - 202px),720px)}\n .kg-hub-labels button{font-size:12px;padding:4px 7px;min-height:30px;letter-spacing:0;max-width:31%}\n .kg-hub-labels button::after{display:none}.kg-center-label{font-size:15px;letter-spacing:.01em}\n .kg-atlas-camera{bottom:9px;right:50%;transform:translateX(50%);white-space:nowrap;gap:3px}\n .kg-atlas-camera button{font-size:12px;padding:3px 8px;min-width:33px}\n .kg-atlas-path{left:8px;right:8px;top:5px;gap:3px}.kg-atlas-path button{font-size:12px;padding:2px 5px;min-height:29px}\n}\n@media(max-width:370px){\n .kg-atlas-head{padding:9px}.kg-atlas-head h1 small{display:none}\n .kg-atlas .kg-actions button{padding:3px 6px}.kg-atlas-head .kg-totals,.kg-atlas-head .kg-totals b{font-size:11px}\n .kg-hub-labels button{font-size:11px;padding:3px 5px}.kg-atlas-head .kg-totals{gap:6px}\n}\n#kg-center-count{position:absolute;z-index:2;pointer-events:none;transform:translate(-50%,-50%);font-weight:600;font-size:18px;text-align:center;line-height:1.3;color:white;font-variant-numeric:tabular-nums}\n#kg-center-count small{display:block;letter-spacing:.07em;font-size:11px;font-weight:450;color:#b8e3ff}\n.kg-atlas #kg-directory-open{font-size:14px;min-height:35px;background:#15456e;border-color:#4d86b8}\n.kg-directory-results strong{font-size:15px}.kg-directory-results small{font-size:12px;margin-bottom:4px}\n.kg-directory .kg-directory-results button{font-size:13px}.kg-directory-results article:hover{background:#102c4a}\n.kg-atlas .kg-hub-labels button:focus-visible{outline:2px solid #abdcff;outline-offset:3px}\n.kg-atlas-space[data-depth=\"0\"] .kg-center-label{max-width:30%}\n@media(max-height:695px),(max-width:760px){\n #kg-center-count{font-size:14px}#kg-center-count small{font-size:10px}\n .kg-atlas #kg-directory-open{font-size:12px;min-height:33px;padding:4px 8px}\n}\n@media(prefers-reduced-motion:no-preference){\n .kg-atlas-controls:not([hidden]){animation:kg-tools-show .2s ease-out both}\n @keyframes kg-tools-show{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}\n}\n";
// 本页只按当前管理人加载授权读者投影。同一组件用于目录、证据与图谱。
const localPackets=new Map()
async function expandBlob(s){
 const bytes=Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
}
function packet(name){
 if(!localPackets.has(name))localPackets.set(name,parent.portal.packet(name).then(raw=>name.endsWith('-snap')?raw:expandBlob(raw)).then(d=>name.endsWith('-snap')?d:prepare(d)).catch(e=>{localPackets.delete(name);throw e}))
 return localPackets.get(name)
}
const chapterMap=[
 ['profile','主体与公司','公司主体',[['facts','主体事实']]],
 ['team','团队与投研','团队投研',[['people','团队成员'],['facts','投研事实']]],
 ['strategies','策略体系','策略机制',[['methods','研究方法'],['drivers','风险来源'],['checks','风险观察'],['measures','观察指标'],['bridges','共同风险'],['interpretations','产品与方法解析'],['strategies','策略与分支'],['facets','材料专题'],['facts','方法与风险'],['qas','材料问答'],['visuals','图表资料']]],
 ['products','产品与份额','产品身份',[['products','产品与份额'],['clues','产品补证'],['facts','身份事实'],['relationships','产品关系']]],
 ['terms','条款与运作','条款运作',[['assertions','台账条款'],['contracts','合同版本'],['facts','运作事实']]],
 ['performance','业绩与观察','业绩观察',[['series','历史净值'],['factors','市场联动'],['observed','年报分项'],['observations','期间观察'],['facts','业绩事实']]],
 ['events','事件与观点','事件观点',[['facts','事件与观点']]],
 ['issues','问题与版本','',[['issues','待核与处理']]],
 ['sources','材料与依据','',[['facts','全部事实'],['sources','研究材料']]],
 ['coverage','资料更新','',[]]
]
const commonFields={portfolio_structure:'组合结构',research_production:'研究流程',market_viewpoint:'市场观点',manager_viewpoint:'管理人观点',investment_method:'投资方法',strategy_mechanism:'策略机制',risk_control:'风险控制',share_class:'份额',primary_strategy_line_id:'所属策略',fund_code:'基金代码',product_code:'产品代码',filing_code:'备案代码',identity_scope:'身份范围',phase:'期次',parent_product_id:'所属产品',parent_strategy_line_id:'上级策略',child_strategy_line_ids:'下级策略',effective_period:'适用期间',independence_basis:'独立性依据',product_id:'适用产品',version_label:'版本',share_class_scope:'适用份额',signed_at:'签署日期',disclosed_at:'披露日期',effective_from:'材料所载起日',effective_to:'材料所载止日',version_scope_note:'版本适用范围',source_product_id:'关系起点',target_product_id:'关系终点',relationship_type:'关系类型',target_name_as_stated:'材料所述对象',relation_detail:'关系说明',observation_type:'观察类型',period_start:'期间起日',period_end:'期间止日',question:'问题',answer:'回答',summary:'摘要',conclusion:'观察结论',description:'图表说明',interpretation:'解读',scope_text:'范围',detail:'说明',resolution:'处理结果',role:'职责',roles:'职责'}
function human(s,f='资料'){
 if(!s)return f
 const value=String(s),title=commonFields[value]||ManagerLanguage.human(value)
 return /^[a-z][a-z0-9_-]*$/.test(title)||/^(FACT|PROD|SRC|MGR|ATTR|STRAT|REL)-/.test(title)?f:title
}
const compact=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[\s·，。:：\/、,（）()“”]/g,'')
const tokenize=s=>String(s||'').normalize('NFKC').replace(/([a-zA-Z]类)(份额)?/g,' $1 ').split(/[\s，、]+/g).map(compact).filter(Boolean)
const aliases=s=>compact(s).replace(/(?:量化)?(?:集合)?(?:私募)?(?:证券)?投资基金|集合资产管理计划|私募基金/g,'')
function matchesTerms(arr,words){
 const str=arr.filter(Boolean).map(compact).join('|')
 return words.every(word=>str.includes(word))
}
const pageOnly={}
function prepare(d){
 const g=d.atlas,manager=g.manager
 for(const ref of d.sources)if(pageOnly[manager.slug]?.includes(ref.id))ref.readable=false
 d.names=d.names.map(x=>x?.name||x)
 const profile=data.find(t=>t.slug===manager.slug)
 d.topics=new Map()
 for(const item of profile?.a||[]){
  for(const k of item.keys){
   const ref=profile.refs[k]
   if(!ref?.fact||ref.edge||!ref.fact.startsWith('FACT-'))continue
   if(!d.topics.has(ref.fact))d.topics.set(ref.fact,[])
   d.topics.get(ref.fact).push(item)
  }
 }
 for(const n of profile?.samples||[])if(!d.series.some(a=>a.id===n.id))d.series.push({...n,title:n.name,category:'历史净值',kind:'nav'})
 d.interpretations ||= [];d.drivers ||= [];d.checks ||= []
 d.index=new Map();d.edges=new Map();d.sections=[]
 for(const key of new Set(chapterMap.flatMap(x=>x[3].map(z=>z[0])))){
  for(const row of d[key])d.index.set(row.id,row)
 }
 for(const n of g.nodes){
  const [kind,display]=g.kinds[n[1]]
  const obj=d.index.get(n[0])||{id:n[0]}
  if(typeof obj.body==='string'&&/^\s*[\[{]/.test(obj.body)){
   try{const p=JSON.parse(obj.body);obj.body=[p.test_result,p.description,p.summary,p.conclusion,p.text].find(s=>typeof s==='string'&&/[\u4e00-\u9fff]/.test(s))||''}catch{}
  }
  if(!obj.kind)obj.kind=kind
  obj.category=({factor:'市场联动',measure:'观察指标',annual:'年报分项',cue:'产品补证',common:'共同风险'})[obj.kind]||(obj.kind==='driver'?'风险来源':obj.kind==='risk'?'风险观察':obj.kind==='explanation'?'产品与方法解析':obj.kind==='method'?'研究方法':obj.kind==='facet'?'材料专题':display)
  if(obj.date&&typeof obj.date==='object')obj.date=[obj.date.from,obj.date.to].filter(x=>typeof x==='string'&&x).join(' 至 ')
  if(obj.date&&/^(unknown|unclear|undated|unspecified|n\/a|null|none|missing|待核)$/i.test(String(obj.date)))obj.date=''
  const pretty=human(obj.title||obj.name||n[2],'')
  const excerpt=String(obj.body||'').split(/[。！？\n]/)[0].trim()
  obj.title=pretty||human(n[2],'')||(excerpt?excerpt.slice(0,30)+(excerpt.length>30?'…':''):display)
  n[2]=obj.title
  d.index.set(n[0],obj)
  d.edges.set(n[0],[])
 }
 d.ownedBy=new Map();d.holdings=new Map();d.classRows=new Map()
 const addTo=(by,key,row)=>{if(key&&row){if(!by.has(key))by.set(key,new Set());by.get(key).add(row)}}
 for(let i=0;i<g.edges.length;i+=3){
  const a=g.nodes[g.edges[i]][0],b=g.nodes[g.edges[i+1]][0],rel=d.links[g.relations[g.edges[i+2]]]||'相关资料'
  d.edges.get(a).push([b,rel,'→'])
  d.edges.get(b).push([a,rel,'←'])
  if(g.relations[g.edges[i+2]]==='primary'&&!a.startsWith('PROD-EXT-')){
   const product=d.index.get(a),line=d.index.get(b)
   if(product&&line?.kind==='strategy'&&['product','share'].includes(product.kind)&&(!product.props?.primary_strategy_line_id||product.props.primary_strategy_line_id===b)){
    addTo(d.ownedBy,a,line);addTo(d.holdings,b,product)
   }
  }
 }
 for(const product of d.products)addTo(d.classRows,product.props?.parent_product_id,product)
 for(const n of g.nodes){
  const row=d.index.get(n[0]),owner=d.index.get(row.ownerId)
  n[5]=(d.topics.get(row.id)||[]).map(v=>v.title).join(' · ')
  n[4]=[aliases(row.title),owner&&owner!==row?aliases(owner.title):'',...[...(d.ownedBy.get(row.id)||[])].map(t=>t.title),...(row.locators||[]).map(x=>x.quote),n[5],...(d.topics.get(row.id)||[]).map(x=>x.body)].filter(Boolean).join(' ')
 }
 for(const [id,title,tag,tabs] of chapterMap){
  const choices=tabs.map(([key,name])=>({key,name,rows:key==='facts'&&tag?d.facts.filter(r=>(r.sections||[]).includes(tag)||(id==='strategies'&&r.sections?.includes('风险容量'))):d[key]})).filter(x=>x.rows.length)
  if(choices.length||['profile','coverage'].includes(id))d.sections.push({id,title,choices})
 }
 return d
}
let readTab='overview',stopAtlas=null,readingTicket=0,detailTicket=0,stack=[],selectedNav=0,plotKind='value'
function resetPage(){
 stopAtlas?.();stopAtlas=null;readingTicket++;detailTicket++
 stack=[];readTab='overview';modal.className=''
}
function readingNav(){
 return '<button class="read-top" data-pane="catalog" aria-expanded="false">完整资料</button><button class="read-top" data-pane="graph">知识图谱</button>'
}
const catalogs=new Map()
let fixedPane=null
const readIcon=(d)=>'<svg class="wheel-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
function setupWorkspace(){
 const overview=$('.layout article');overview.id='brief'
 overview.insertAdjacentHTML('afterend','<article id="library" hidden></article>')
 const rail=$('.layout>aside')
 rail.setAttribute('aria-label','阅读目录')
 const summary=$('.group',rail)
 summary.removeAttribute('onclick');summary.dataset.pane='overview';summary.classList.add('read-top')
 const icons=['M5 3h14v18H5zM8 8h8M8 12h8M8 16h5','M3 5h7l2 3h9v12H3z M3 11h18','M15 5a3 3 0 1 1 6 0 3 3 0 1 1-6 0M3 12a3 3 0 1 1 6 0 3 3 0 1 1-6 0m12 7a3 3 0 1 1 6 0 3 3 0 1 1-6 0M9 11l6-5M9 13l6 5']
 const parent=document.createElement('div');parent.className='wheel-panes'
 all('.read-top',rail).forEach((b,i)=>{b.insertAdjacentHTML('afterbegin',readIcon(icons[i]));parent.append(b)})
 rail.prepend(parent)
 const deck=document.createElement('div');deck.className='wheel-deck'
 deck.innerHTML='<button type="button" class="wheel-up" aria-label="上一节">'+readIcon('M6 15l6-6 6 6')+'</button><div class="wheel-track"><div id="groups"><button data-cover="true">管理人概况</button></div><div id="sections" hidden></div></div><button class="wheel-down" aria-label="下一节">'+readIcon('M6 9l6 6 6-6')+'</button>'
 rail.append(deck)
 all('[data-g]',rail).forEach(b=>{b.querySelector('.cnt')?.remove();$('#groups',rail).append(b)})
 $('[data-cover]',rail).onclick=()=>{focusedGroup=null;window.scrollTo({top:0,behavior:'instant'});rangeState(0)}
 $('.layout').insertAdjacentHTML('beforebegin','<div class="reader-switch"><button data-pane="overview">概要速读</button><button data-pane="catalog">完整资料</button><button data-pane="graph">知识图谱</button></div>')
 const track=$('.wheel-track',deck)
 const buttons=()=>all('#groups:not([hidden]) button,#sections:not([hidden]) button',deck)
 const step=(delta,focus=false)=>{
   const group=buttons(),i=group.findIndex(x=>x.getAttribute('aria-current')==='true')
   if(!group[i+delta])return false
   group[i+delta].click()
   if(focus)group[i+delta].focus({preventScroll:true})
   return true
 }
 $('.wheel-up',deck).onclick=()=>step(-1)
 $('.wheel-down',deck).onclick=()=>step(1)
 deck.onkeydown=e=>{
   const active=buttons()
   if(['ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Home','End'].includes(e.key)){
    e.preventDefault()
    if(e.key==='Home'||e.key==='End'){const target=active[e.key==='Home'?0:active.length-1];target?.click();target?.focus({preventScroll:true})}
    else step(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1,true)
   }
 }
 let total=0,until=0,last=0
 deck.addEventListener('wheel',e=>{
   if(e.ctrlKey||innerWidth<=760||!e.deltaY)return
   const now=performance.now()
   if(now-last>170)total=0
   last=now
   if(now<until){e.preventDefault();return}
   total+=e.deltaY*(e.deltaMode===1?24:1)
   if(Math.abs(total)<28){e.preventDefault();return}
   if(step(Math.sign(total))){e.preventDefault();until=now+290}
   total=0
 },{passive:false})
 let sx=0,sy=0
 track.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true})
 track.addEventListener('touchend',e=>{
   if(innerWidth<=760||!e.changedTouches.length)return
   const dy=sy-e.changedTouches[0].clientY
   if(Math.abs(dy)>22&&Math.abs(dy)>Math.abs(sx-e.changedTouches[0].clientX))step(Math.sign(dy))
 },{passive:true})
 fixedPane=null
 rangeState(0)
}
function rangeState(i){
 const rail=$('.layout>aside')
 if(!rail)return
 const summary=readTab==='overview',graph=readTab==='graph',catalog=!summary&&!graph
 for(const x of all('.wheel-panes button,.reader-switch button')){
  const k=x.dataset.pane,active=k==='overview'?summary:k==='graph'?graph:catalog
  x.setAttribute('aria-current',String(active))
  if(k!=='graph')x.setAttribute('aria-expanded',String(active))
 }
 const deck=$('.wheel-deck',rail),track=$('.wheel-track',rail)
 deck.hidden=graph;$('#groups',rail).hidden=!summary;$('#sections',rail).hidden=!catalog
 for(const button of all('.wheel-track>[hidden] button[aria-current=true]',rail))button.setAttribute('aria-current','false')
 if(graph){rail._selected=null;rail._stamp='';return}
 const outer=$(summary?'#groups':'#sections',rail)
 const list=all('button',outer)
 if(!list.length)return
 const selected=summary?Math.min(Math.max(0,i),list.length-1):Math.max(0,list.findIndex(x=>x.dataset.pane===readTab))
 const mobile=innerWidth<=760,active=list[selected]
 const stamp=[summary,selected,innerWidth,innerHeight,list.length].join('|')
 if(rail._stamp===stamp&&rail._selected===active)return
 const first=rail._selected?.parentNode!==outer||!rail._selected?.isConnected
 rail._stamp=stamp;rail._selected=active
 for(const [j,x]of list.entries()){
  const gap=Math.abs(j-selected)
  x.dataset.near=String(Math.min(3,gap));x.dataset.no=summary&&j===0?'·':String(j+(summary?0:1)).padStart(2,'0')
  x.setAttribute('aria-current',String(j===selected))
  x.tabIndex=gap?-1:0
 }
 $('.wheel-up',deck).disabled=selected===0
 $('.wheel-down',deck).disabled=selected===list.length-1
 if(!mobile){
   const y=(track.clientHeight-active.offsetHeight)/2-active.offsetTop
   if(first)outer.style.transition='none'
   outer.style.transform='translate3d(0,'+y+'px,0)'
   if(first){void outer.offsetWidth;outer.style.transition=''}
   track.scrollLeft=0;track.scrollTop=0
 }else{
   outer.style.transform='none'
   track.scrollTo({left:active.offsetLeft-(track.clientWidth-active.offsetWidth)/2,behavior:!first&&motion()?'smooth':'instant'})
 }
}
function focusSection(id){
 const el=$('[data-section="'+id+'"]')||$('[data-section]')
 if(!el)return
 readTab=el.dataset.section
 el.scrollIntoView({block:'start',behavior:'instant'})
 fixedPane=[readTab,scrollY];rangeState(0)
}
function scrollSpy(){
 if(mode!=='a'||readTab==='graph'||!$('.wheel-track'))return
 const summary=readTab==='overview',areas=all(summary?'.rg':'[data-section]')
 if(!areas.length)return
 if(summary&&focusedGroup&&Math.abs(scrollY-focusedGroup[1])<1){rangeState(focusedGroup[0]+1);return}
 if(!summary&&fixedPane&&Math.abs(scrollY-fixedPane[1])<1){readTab=fixedPane[0];rangeState(0);return}
 focusedGroup=null;fixedPane=null
 const edge=Math.max($('header').offsetHeight+42,innerWidth<=760?$('.layout>aside').getBoundingClientRect().bottom+25:0)
 const end=scrollY>0&&scrollY+innerHeight>=document.documentElement.scrollHeight-2
 const i=end?areas.length-1:areas.filter(x=>x.getBoundingClientRect().top<=edge).length-1
 if(!summary)readTab=areas[Math.max(i,0)].dataset.section
 rangeState(i+1)
}

async function pane(id){
 if(mode!=='a')return
 const library=$('#library'),brief=$('#brief')
 if(!brief)return
 const isBrief=id==='overview',isGraph=id==='graph',catalog=!isBrief&&!isGraph
 if(readTab==='overview'&&isBrief){focusedGroup=null;window.scrollTo(0,0);rangeState(0);return}
 if(catalog&&library.querySelector('[data-section]')&&!library.hidden){focusSection(id==='catalog'?'profile':id);return}
 const ticket=++readingTicket
 if(readTab==='overview')brief.dataset.scroll=scrollY
 else if(readTab!=='graph')library.dataset.scroll=scrollY
 stopAtlas?.();stopAtlas=null
 fixedPane=null;focusedGroup=null;readTab=id
 brief.hidden=!isBrief;library.hidden=isBrief
 $('#sections').hidden=!catalog
 rangeState(0);$('.layout').classList.toggle('with-atlas',isGraph)
 if(isBrief){library.innerHTML='';window.scrollTo(0,+brief.dataset.scroll||0);syncAside();return}
 window.scrollTo(0,0)
 library.innerHTML='<p class="pending">正在读取'+esc(m.name)+'的资料…</p>'
 try{
  const d=await packet(m.slug);if(ticket!==readingTicket)return
  if(isGraph)return renderAtlas(library,d)
  $('#sections').innerHTML=d.sections.map(t=>'<button data-pane="'+t.id+'">'+t.title+'</button>').join('')
  library.innerHTML=''
  for(const [j,sec] of d.sections.entries()){
   const k=m.slug+'/'+sec.id
   if(!catalogs.has(k))catalogs.set(k,{sec,group:0,query:'',page:0})
   const q=catalogs.get(k),section=document.createElement('section')
   section.dataset.section=sec.id
   section.innerHTML='<div class="lib-title"><h1><em>'+pad(j+1)+'</em>'+sec.title+'</h1><span>'+esc(m.name)+'</span></div>'+
   (sec.id==='profile'?'<div class="identity"><b>'+esc(d.names.join(' · ')||m.name)+'</b><span>资料更新　'+esc(d.updatedAt?.split('T')[0])+'</span></div>':'')+
   (sec.id==='coverage'?'<div class="identity"><b>资料更新　'+esc(d.updatedAt?.split('T')[0])+'</b></div><div class="sizes">'+[['事实',d.facts.length],['策略',d.strategies.length],['产品与份额',d.products.length],['材料',d.sources.length],['图谱节点',d.atlas.nodeCount],['关系',d.atlas.edgeCount]].map(([k,v])=>'<div>'+k+'<strong>'+v.toLocaleString('zh-CN')+'</strong></div>').join('')+'</div>':'')+
   (sec.id==='strategies'&&m.lineage?modelLibrary()+msGraphic(true):'')+
   (sec.choices.length?'<div class="catalog-tools"><div>'+sec.choices.map((tab,i)=>'<button data-kind="'+i+'">'+tab.name+' <span>'+tab.rows.length+'</span></button>').join('')+'</div><input type="search" aria-label="查找'+sec.title+'" placeholder="查找名称、正文或出处"></div><div class="matches"></div>':'')
   library.append(section)
   if(sec.id==='profile')topicSearch(section,d)
   if(sec.choices.length){
    const input=$('.catalog-tools input',section)
    input.value=q.query
    input.oninput=()=>{q.query=input.value;q.page=0;renderList(d,q,section);scrollSpy()}
    all('[data-kind]',section).forEach(el=>el.onclick=()=>{q.group=+el.dataset.kind;q.page=0;q.query=input.value='';renderList(d,q,section);scrollSpy()})
    renderList(d,q,section)
   }
  }
  if(id==='catalog'){window.scrollTo(0,+library.dataset.scroll||0);scrollSpy()}else focusSection(id)
 }catch(err){if(ticket===readingTicket)library.innerHTML='<p class="pending">请将页面与本地阅读文件夹放在一起。</p>';console.error(err)}
}

function rowText(r,d){const owner=d.index.get(r.ownerId)
 const lines=[...(d.ownedBy.get(r.id)||[])].map(x=>x.title)
 return [owner&&owner!==r?owner.title:'',r.props?.share_class?String(r.props.share_class).replace(/^([A-Z])$/,'$1 类份额'):'',r.props?.phase,r.props?.version_label,r.date||r.disclosedAt,!r.props?.primary_strategy_line_id&&lines.length?lines.join('、'):''].filter(Boolean).map(x=>human(x,'')).filter(Boolean).join(' · ')}
function topicSearch(section,d){
 const box=document.createElement('div')
 box.className='cross-search'
 box.innerHTML='<label><span>搜索'+esc(m.name)+'资料</span><input type="search" aria-label="本家全部资料检索" placeholder="策略、产品、份额或原句" maxlength="100"></label><div aria-live="polite"></div>'
 $('.identity',section).after(box)
 const input=$('input',box),list=$('div',box)
 let timer
 function show(){
  const txt=input.value.trim()
  if(!txt){list.innerHTML='';return}
  const words=tokenize(txt)
  const key=compact(txt)
  const target=key.replace(/请问|怎样|如何|哪个|哪些|什么|多少|是否|有没有|怎么|分别|的|能否|可以|？|\?/g,'')
  const features=[...new Set(Array.from(target).slice(1).map((c,i)=>target[i]+c))]
  const found=[]
  for(const row of d.index.values()){
   if(!row.title||row.kind==='manager'||row.kind==='source')continue
   const topics=d.topics.get(row.id)||[],label=topics.map(t=>t.title).join(' · ')
   const title=compact(row.title)
   const terms=searchParts(row,d)
   const plain=terms.map(compact).join('|')
   const tag=compact(label)
   const hit=words.length&&words.every(v=>plain.includes(v))
   const count=features.filter(v=>plain.includes(v)).length
   const hasShares=words.some(v=>/^[a-z]类$/.test(v))
   if(hasShares&&!words.filter(v=>/^[a-z]类$/.test(v)).every(v=>plain.includes(v)))continue
   if(!hit&&(!topics.length||count<2||count<features.length*.24))continue
   const score=(title===key?10000:hit?5000:0)+(['strategy','product','share','nav'].includes(row.kind)&&hit?1500:0)+
     count*5+features.filter(w=>title.includes(w)||tag.includes(w)).length*12+(topics.length?5:0)
   found.push({row,score,label})
  }
  found.sort((a,b)=>b.score-a.score)
  list.innerHTML=found.slice(0,8).map(({row,label})=>{
   const owner=d.index.get(row.ownerId)
   const sub=[row.category,owner&&owner!==row?owner.title:'',label?row.title:'',row.date||row.disclosedAt].filter(Boolean).join(' · ')
   return '<div class="topic-result"><div>'+itemButton(row.id,label||row.title,'text-action')+'<small>'+esc(sub)+'</small></div>'+(d.edges.has(row.id)?inlineLink('graph?node='+row.id,'图谱关系'):'')+'</div>'
  }).join('')||'<small>未找到匹配资料</small>'
 }
 input.value=d.lastQuery||''
 if(input.value)show()
 input.oninput=()=>{clearTimeout(timer);d.lastQuery=input.value;timer=setTimeout(show,95)}
}
function searchParts(r,d){
 const owner=d.index.get(r.ownerId),s=owner&&owner!==r?owner.title:''
 return [r.title,aliases(r.title),rowText(r,d),s,aliases(s),r.body,...(r.locators||[]).map(x=>x.quote),...[...(d.ownedBy.get(r.id)||[])].map(t=>t.title),...(d.topics.get(r.id)||[]).flatMap(t=>[t.title,t.body,t.lab])]
}
function itemButton(id,t,cls='record'){return '<button class="'+cls+'" data-record="'+esc(id)+'">'+esc(t)+'</button>'}
function renderList(d,q,section){
 const group=q.sec.choices[q.group], search=q.query.trim().toLowerCase()
 const words=tokenize(search)
 const score=r=>!words.length?0:compact(r.title)===compact(search)?0:matchesTerms([r.title,aliases(r.title)],words)?1:matchesTerms(searchParts(r,d),words)?2:matchesTerms([...searchParts(r,d),...(r.sourceIds||[]).map(x=>d.index.get(x)?.title)],words)?3:4
 const rank=new Map()
 const rows=search?group.rows.filter(r=>{const s=score(r);rank.set(r.id,s);return s<4&&!(s===3&&['products','assertions','series'].includes(group.key)&&words.some(x=>/^[a-z]类$/.test(x)))}):group.rows
 if(search)rows.sort((a,b)=>rank.get(a.id)-rank.get(b.id))
 const pages=Math.ceil(rows.length/14)
 all('[data-kind]',section).forEach(z=>z.setAttribute('aria-pressed',String(+z.dataset.kind===q.group)))
 const nav=pages<=1?'':'<nav class="pages"><button data-skip="-1" '+(!q.page?'disabled':'')+'>上一页</button><span>'+(q.page+1)+' / '+pages+'</span><button data-skip="1" '+(q.page+1===pages?'disabled':'')+'>下一页</button></nav>'
 $('.matches',section).innerHTML='<div class="numb">'+rows.length+' 条资料'+nav+'</div><div class="paper">'+rows.slice(14*q.page,14*q.page+14).map(r=>{
  const parents=[...(d.ownedBy.get(r.id)||[])].map(t=>t.title)
  const s=[rowText(r,d),r.props?.primary_strategy_line_id?parents.join('、'):'',rank.get(r.id)===3?'出处匹配':''].filter(Boolean).join(' · '),p=r.kind==='nav'?sampleLine(r):r.kind==='source'?(r.readable?'研究快照':'台账摘录'):humanBody(r,d).match(/^.*?[。！？]/s)?.[0]||humanBody(r,d)
  return '<section class="read-entry">'+itemButton(r.id,r.title)+(s?'<small>'+esc(s)+'</small>':'')+(p?'<p>'+esc(p)+'</p>':'')+'</section>'
 }).join('')+'</div>'+nav
 all('[data-skip]',section).forEach(b=>b.onclick=()=>{q.page+=+b.dataset.skip;renderList(d,q,section);focusSection(q.sec.id)})
}
function sampleLine(n){return n.points[0][0]+' 至 '+n.points.at(-1)[0]+'　·　区间收益 '+pct(n.return)+'　·　最大回撤 '+pct(n.drawdown)}
function renderAtlas(host,d){
 host.innerHTML='<div class="gx45">'+crossButton45('跨管理人 · 共同风险')+'</div><div id="star"></div>'
 const target=$('#star').attachShadow({mode:'open'})
 target.innerHTML='<style>:host{--a-ink:#132e49;--a-edge:#c9dbe8}*{box-sizing:border-box}button,input,select{font:inherit}button{cursor:pointer}h1,h2,h3,p{margin:0}[hidden]{display:none!important}' +atlasCSS+'</style><div></div>'
 const key=id=>id.slice(id.indexOf(':')+1)
 stopAtlas=window.ManagerAtlasPrototype.mount(target.querySelector('div'),{owner:d.atlas.manager,managers:[d.atlas.manager],relationLabels:d.links,embedded:true,
 load:async()=>d.atlas,loadNodePreview:async id=>({node:d.index.get(key(id))}),
 onNode:id=>explore(key(id),'edges'),onManager:()=>{}})
}
function inlineLink(path,label){
 const id=path.split('=').at(-1)
 return '<button class="inline-action" '+(path.startsWith('graph')?'data-edges':'data-record')+'="'+esc(id)+'">'+esc(label)+'</button>'
}
function pageBounds(raw){
 const s=String(raw||'').replace(/\bp(\d+)-L(\d+)(?=[^\d]|$)/ig,'p$1–$2')
 const z=s.match(/L\s*(\d+)(?:\s*[-–—~至]\s*L?\s*(\d+))?/i)
 return z?[+z[1],+z[2]||+z[1]]:[0,0]
}
function showPosition(raw){
 return String(raw||'').replace(/固定缓存|已实际渲染view_image|view_image|OCR_SUPPLEMENT|TEXT_LAYER/gi,'').replace(/[；;、\s]+$/g,'').split(/\s+\/\s+/).filter((v,i,arr)=>v&&!v.includes('word/')&&!v.includes('cache_path')&&arr.indexOf(v)===i).join(' · ')
}
function refLine(sid,d,line,where){
 const src=d.index.get(sid);if(!src)return ''
 const position=showPosition(where)
 const label=esc(src.title)+(position?' · '+esc(position):'')
 const span=pageBounds(position)
 const end=span[0]===+line?span[1]:+line
 return '<div class="cite-row"><small>'+label+'</small>'+(src.readable&&((!line||+line===1)&&!/[pP]\.?\s*\d/.test(position)||src.citedLines?.some(n=>n>=+line&&n<=end)||src.citedPages?.includes(+(position.match(/[pP]\.?\s*(\d+)/)?.[1]||0)))?'<button class="inline-action" data-snap="'+esc(sid)+'" data-line="'+(+line||1)+'" data-end="'+(end||1)+'" data-pos="'+esc(position)+'">研究快照</button>':'')+'</div>'
}
function openDialog(title,html,kind=''){
 modal.className=kind
 $('dialog h3 span').innerHTML=(stack.length>1?'<button class="dlg-back" data-go-back>返回</button>':'')+esc(title)
 $('dialog div').innerHTML=html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function humanBody(r,d){
 const body=String(r.body||'').replace(/#{2,5}\s*([^#\n-]+)-\s*/g,'$1　').replace(/\*\*|`/g,'').replace(/(?:[ 　]){3,}/g,'　')
 return body.replace(/\b(?:MGR|PROD|STRAT|FACT|ATTR|REL|CONTRACT|SRC|PERSON)-[\w-]+/g,x=>d.index.get(x)?.title||'相关记录')
}
function presentFields(r,d){
 const names=Object.entries(r.props||{}).filter(([k,v])=>commonFields[k]&&v&&v!==r.body)
 const cell=v=>{if(Array.isArray(v))return v.map(cell).filter(Boolean).join('、')
  if(typeof v==='object')return ''
  if(d.index.has(v))return itemButton(v,d.index.get(v).title,'text-action')
  return esc(human(v,''))}
 const t=names.map(([k,v])=>{const w=cell(v);return w?'<dt>'+commonFields[k]+'</dt><dd>'+w+'</dd>':''}).join('')
 return t?'<dl class="prop">'+t+'</dl>':''
}
function renderDetail(r,d){
 const related=arr=>arr.map(x=>itemButton(x.id,x.title+(x.date?' · '+x.date:''),'text-action')+(x.kind==='fact'?'<p>'+esc(humanBody(x,d).slice(0,130))+'</p>':'')).join('')
 const fold=(t,a)=>a.length?'<details class="rel-fold"><summary>'+t+' · '+a.length+'</summary>'+related(a)+'</details>':''
 const isProduct=['product','share'].includes(r.kind)
 const facts=[...new Set([...(r.factIds||[]).map(x=>d.index.get(x)),...d.facts.filter(x=>x.ownerId===r.id)])].filter(x=>x?.kind==='fact'&&x!==r)
 const terms=d.assertions.filter(a=>a.ownerId===r.id&&a.sourceOwnerId===r.id)
 const groups=[...new Set(terms.map(t=>t.title))]
 const context=rowText(r,d)
 const body=humanBody(r,d)
 const base='<div class="rel-bar"><span>'+esc([r.category,context].filter(Boolean).join(' · '))+'</span>'+(d.edges.has(r.id)?inlineLink('graph?node='+r.id,'图谱关系'):'')+'</div>'
 if(r.kind==='measure')return base+frame46(r,d)
 if(r.kind==='factor')return base+detail46(fx46(r.id))
 if(['cue','annual','common'].includes(r.kind))return detail45(r,d,base)
 if(['driver','risk'].includes(r.kind))return detail44(r,d,base)+cross45(r,d)+from46(r,d)
 if(r.kind==='explanation')return describe43(r,d,base)
 if(r.kind==='method')return research42(r,d,base)
 if(r.kind==='facet')return facet42(r,d,base)
 if(r.kind==='nav'){
  const pp=r.points
  return base+'<p>'+esc(sampleLine(r))+'</p><p>'+esc(r.source.name)+' · '+esc(r.source.coverage)+' · 复权净值 · '+pp.length+' 个观测点</p><div class="anchor-values">'+[['起点',0],['回撤峰值',r.peak],['回撤谷值',r.trough],['期末',pp.length-1]].map(([t,i])=>'<div><b>'+t+'</b> '+pp[i][0]+'　'+pp[i][1].toFixed(4)+'</div>').join('')+'</div>'+itemButton(r.productId,d.index.get(r.productId)?.title||'产品与份额','text-action')+summary44(r.id)+nav46(r.id)
 }
 let html=base+(body?'<p class="fulltext">'+esc(body)+'</p>':'')+presentFields(r,d)
 const ties=(label,arr)=>!arr.length?'':'<div class="cross-link"><b>'+label+'</b>'+arr.slice(0,4).map(x=>itemButton(x.id,x.title,'text-action')).join('')+(arr.length>4?fold('其他'+label,arr.slice(4)):'')+'</div>'
 if(r.unresolved)html+='<p>所属产品或份额待核对。</p>'
 if(r.kind==='strategy'||isProduct)html+=cross42(r,d)+note43(r,d)+ties43(r,d)+related44(r,d)+clue45(r,d)+from46(r,d)
 if(r.kind==='strategy')html+=ties('对应产品与份额',[...(d.holdings.get(r.id)||[])])
 const owner=d.index.get(r.ownerId)
 if(owner&&owner!==r&&['fact','assertion'].includes(r.kind)&&['strategy','product','share'].includes(owner.kind))html+=ties(owner.kind==='strategy'?'所属策略':'适用对象',[owner])
 if(r.kind==='assertion'&&r.scope)html+='<small>'+esc(r.scope)+'</small>'
 if(isProduct){
  if(!r.props?.primary_strategy_line_id)html+=ties('所属策略',[...(d.ownedBy.get(r.id)||[])])
  html+=ties('下属份额与期次',[...(d.classRows.get(r.id)||[])])
  if(groups.length)html+='<h4>产品条款</h4>'+groups.map(k=>'<details class="rel-fold"><summary>'+esc(k)+'</summary>'+terms.filter(t=>t.title===k).map(t=>'<p>'+esc(humanBody(t,d))+'</p>'+(t.scope?'<small>'+esc(t.scope)+'</small>':'')+itemButton(t.id,'查看适用范围与依据','text-action')).join('')+'</details>').join('')
  html+=fold('合同版本',d.contracts.filter(t=>t.props?.product_id===r.id))+fold('产品关系',d.relationships.filter(t=>[t.props?.source_product_id,t.props?.target_product_id].includes(r.id)))+fold('历史净值',d.series.filter(t=>t.productId===r.id))
 }
 html+=fold('关联事实',facts)
 const own=r.kind==='source'?[r.id]:(r.sourceIds||[])
 if(r.kind==='fact'||r.kind==='source'||!facts.length||r.kind==='assertion'){
  const evidence=own.map(id=>{
   const supporting= r.kind==='assertion'?facts.filter(x=>x.ownerId===r.ownerId).flatMap(x=>x.locators||[]).filter(x=>x.source_id===id):[]
   const loc=r.locators?.find(x=>x.source_id===id)||(supporting.length===1?supporting[0]:null), start=loc?.lines?.[0]||pageBounds(loc?.locator)[0]
   return (loc?.quote?'<blockquote>'+esc(loc.quote)+'</blockquote>':'')+refLine(id,d,start,loc?.locator)
  }).join('')
  if(evidence)html+='<div class="source-lines">'+evidence+'</div>'
 }
 return html
}
// 路径沿用户实际走过的相邻记录生成，分组只合并同一对象的多重关系。
const displayKind=n=>({fact:'事实',product:'产品',assertion:'条款',source:'材料',contract:'合同',nav:'净值'}[n.kind]||n.category)
function relationTrail(d){
 const trail=[]
 for(let i=stack.length-1;i>=0&&stack[i].kind==='edges';i--){
  const v=stack[i]
  if(trail.length&&!d.edges.get(v.id)?.some(([id])=>id===trail[0].id))break
  trail.unshift({...v,pos:i})
  if(trail.length===4)break
 }
 if(trail.length<2)return ''
 return '<nav class="edge-path" aria-label="关系路径">'+trail.map(({id,pos},i)=>{
   const n=d.index.get(id),title=esc(n.title)
   return (i?'<span aria-hidden="true">›</span>':'')+'<button data-trace="'+pos+'" title="'+title+'" '+(i===trail.length-1?'aria-current="step" disabled':'')+'><small>'+esc(displayKind(n))+'</small><strong>'+title+'</strong></button>'
 }).join('')+'</nav>'
}
function linkedRows(d,r){
 const nodes=new Map()
 const rank={driver:-3,risk:-2,explanation:-1,strategy:0,product:1,share:2,contract:3,nav:4,person:5,fact:6,assertion:7,source:8}
 for(const [id,rel,arrow] of d.edges.get(r.id)||[]){
  const t=d.index.get(id)
  if(!t)continue
  if(!nodes.has(id))nodes.set(id,{id,t,labels:new Set(),rank:rank[t.kind]??12})
  const item=nodes.get(id)
  item.labels.add(arrow+' '+rel)
  if(rel===d.links.primary)item.rank=-2
  if(m.lineage?.relations.some(x=>x.relation===rel))item.rank=-3
  if(t.kind==='fact'&&t.locators?.some(v=>v.quote))item.rank=Math.min(4.5,item.rank)
 }
 return [...nodes.values()].sort((a,b)=>a.rank-b.rank)
}
function relationPage(r,d,focus=null){
 const hits=linkedRows(d,r),cats=[...new Set(hits.map(({t})=>t.category))]
 const text=focus?.quote||humanBody(r,d)
 const quotes=(r.locators||[]).filter(loc=>loc.quote&&loc.lines?.[0]&&d.index.get(loc.source_id)?.readable&&(r.sourceIds||[]).includes(loc.source_id))
 const quote=quotes.length===1?'<div class="source-lines"><blockquote>'+esc(quotes[0].quote)+'</blockquote>'+refLine(quotes[0].source_id,d,quotes[0].lines[0],'L'+quotes[0].lines[0])+'</div>':''
 return relationTrail(d)+'<div class="rel-bar"><b>'+esc(r.category)+' · '+hits.length+' 个关联对象</b>'+(focus?'<button class="inline-action" data-record="'+esc(r.id)+'" data-context="'+esc(Object.keys(m.refs).find(k=>m.refs[k]===focus))+'">完整资料</button>':itemButton(r.id,'完整资料','inline-action'))+'</div>'+(text?'<p>'+esc(text)+'</p>':'')+cross45(r,d)+quote+
 '<div class="filter-rel"><select aria-label="关系对象" id="rel-kind"><option value="">全部对象</option>'+cats.map(z=>'<option>'+esc(z)+'</option>').join('')+'</select><input id="rel-query" placeholder="筛选相邻对象" type="search" aria-label="筛选相邻对象"></div><div id="edge-list"></div>'
}
function drawRelations(d,r){
 const rows=linkedRows(d,r),remember=stack.at(-1)
 const kind=$('#rel-kind'),query=$('#rel-query')
 let p=remember?.p||0
 if(remember){kind.value=remember.filter||'';query.value=remember.query||''}
 const draw=()=>{
 const k=kind.value,q=query.value.trim().toLowerCase()
 if(remember)Object.assign(remember,{p,filter:k,query:query.value})
 const words=tokenize(q)
 const subset=rows.filter(({t,labels})=>(!k||k===t.category)&&(!q||matchesTerms([...searchParts(t,d),...labels],words)))
 $('#edge-list').innerHTML=subset.slice(p*12,(p+1)*12).map(({id,t,labels})=>{
  const sample=t.kind==='fact'&&t.locators?.find(v=>v.quote)?.quote
  return '<button class="edge" data-edges="'+esc(id)+'"><span>'+esc([...labels].join('　'))+' · '+esc(t.category)+(t.date?' · '+esc(t.date):'')+'</span><strong>'+esc(t.title)+'</strong>'+(sample?'<small>'+esc(sample)+'</small>':'')+'</button>'
 }).join('')+(subset.length?'':'<p>没有匹配的对象</p>')+(subset.length>12?'<nav class="pages"><button data-move="-1" '+(!p?'disabled':'')+'>上一页</button>'+(p+1)+' / '+Math.ceil(subset.length/12)+'<button data-move="1" '+((p+1)*12>=subset.length?'disabled':'')+'>下一页</button></nav>':'')
 all('[data-move]').forEach(b=>b.onclick=()=>{p+=+b.dataset.move;draw();modal.scrollTop=0})
 }
 all('[data-trace]').forEach(b=>b.onclick=()=>{stack.length=Number(b.dataset.trace)+1;const last=stack.at(-1);explore(last.id,last.kind,last.line,true,last.end,last.where)})
 query.oninput=kind.onchange=()=>{p=0;draw()};draw()
}
function snapshotText(raw){
 const t=raw.trim()
 const marker=t.match(/^=+\s*PAGE\s+(\d+)\s+(TEXT_LAYER|OCR_SUPPLEMENT)\s*=+/i)
 if(marker)return '第 '+marker[1]+' 页'+(marker[2]==='OCR_SUPPLEMENT'?' · 扫描识别':'')
 if(!t||/^(?:embedded_image(?:_count|_instance_count|\s)|cache_path\s*[=:]|original_member\s*[=:]|={3,})/.test(t))return ''
 return raw
}
function readingRange(lines,copy,line,end,where){
 // A page heading locates a document, never a quotation.
 const lo=Number(line),hi=Number(end)||lo
 const first=Math.max(0,lo-1),limit=Math.min(hi,copy.length)
 const marker=str=>/^=+\s*PAGE\s+\d+\s+(?:TEXT_LAYER|OCR_SUPPLEMENT)/i.test(str.trim())
 const requested=lo>1||pageBounds(where)[0]===1
 let start=0,heading=0
 if(requested&&lo>=1&&lo<=limit){
  for(let i=first;i<limit;i++){
   if(!copy[i])continue
   if(marker(lines[i])){if(!heading)heading=i+1;continue}
   start=i+1;break
  }
 }
 if(start)return {start,stop:limit,anchor:start,highlight:hi<=copy.length&&hi-lo<=40,label:hi>copy.length?'所引片段':''}
 const page=String(where||'').match(/(?:\bp\.?\s*|第\s*)(\d+)(?:\s*页)?/i)?.[1]
 if(!heading&&page)heading=lines.findIndex(v=>marker(v)&&v.includes('PAGE '+page+' '))+1
 return {start:0,stop:0,anchor:heading,highlight:false,label:heading?'相关摘录':'所引片段'}
}
function mountSnapshot(lines,row,line,end,where){
 const copy=lines.map(snapshotText)
 const {start,stop,anchor,highlight,label}=readingRange(lines,copy,line,end,where)
 const tool='<div class="snapshot-tools"><input type="search" placeholder="在快照中查找" aria-label="在研究快照中查找"><small aria-live="polite"></small><button aria-label="上一处" disabled>↑</button><button aria-label="下一处" disabled>↓</button></div>'
 openDialog('研究快照 · 引用片段','<p class="snap-name">'+esc(row.title)+(where?' · '+esc(where):'')+(label?' · '+label:'')+'</p>'+tool+'<div class="lines">'+copy.map((v,i)=>!v?'':'<div id="line'+(i+1)+'" class="'+(highlight&&i+1===start?'marked':highlight&&i+1>=start&&i+1<=stop&&!/^=+\s*PAGE/.test(lines[i].trim())?'in-range':'')+'"><small>L'+(i+1)+'</small><span>'+esc(v)+'</span></div>').join('')+'</div>','wide')
 const input=$('.snapshot-tools input'),status=$('.snapshot-tools small'),[prev,next]=all('.snapshot-tools button')
 const scroll=n=>{if(n)$('#line'+n)?.scrollIntoView({block:'center'})}
 if(anchor&&anchor>1)scroll(anchor)
 let hits=[],i=0,timer
 const move=offset=>{
  $('.lines .marked-search')?.classList.remove('marked-search')
  if(hits.length){
   i=(i+hits.length+offset)%hits.length
   $('#line'+hits[i])?.classList.add('marked-search');scroll(hits[i])
  }
  status.textContent=!input.value?'':hits.length?(i+1)+' / '+hits.length:'未找到'
  prev.disabled=next.disabled=hits.length<2
 }
 function update(){
  const word=compact(input.value)
  hits=[];i=0
  if(word)copy.forEach((v,j)=>{if(v&&compact(v).includes(word))hits.push(j+1)})
  move(0)
 }
 input.oninput=()=>{clearTimeout(timer);timer=setTimeout(update,110)}
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(timer);if(hits.length)move(e.shiftKey?-1:1);else update()}}
 prev.onclick=()=>move(-1);next.onclick=()=>move(1)
}
async function explore(id,kind='record',line=1,back=false,end=1,where=''){
 const ticket=++detailTicket,slug=m.slug
 if(!modal.open)stack=[]
 if(!back)stack.push({id,kind,line,end,where})
 if(kind==='proof'){openDialog(id,proof(line));return}
 if(!modal.open)openDialog('资料','<p>读取中…</p>','wide')
 try{
  const d=await packet(slug);if(ticket!==detailTicket||!modal.open)return
  const row=d.index.get(id)
  if(!row)throw Error('没有对应资料')
  if(kind==='snap'){
   if(!row.readable)throw Error('没有快照')
   const store=await packet(slug+'-snap'),lines=await expandBlob(store[id])
   if(ticket!==detailTicket||!modal.open)return
   const pageNum=String(where||'').match(/\bp\.?\s*(\d+)/i)?.[1]
   if((!line||+line<=1)&&pageNum&&+pageNum>1){
    const page=lines.findIndex(v=>v.includes('PAGE '+pageNum+' TEXT_LAYER'))
    if(page>=0){line=page+1;end=line}
   }
   mountSnapshot(lines,row,line,Math.max(+line,+end||0),where)
  }else{
   const focus=m.refs[where]?.fact===row.id?m.refs[where]:null
   openDialog(focus?.context||row.title,kind==='edges'?relationPage(row,d,focus):focus?msContext(row,d,focus):renderDetail(row,d),'wide')
   if(kind==='edges')drawRelations(d,row)
   else if(['common','annual'].includes(row.kind))resume45(row,where)
  }
 }catch(err){console.error(err);if(ticket===detailTicket)openDialog('阅读资料','<p>资料暂时无法载入，请检查网络后重试。</p>')}
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-pane],[data-record],[data-edges],[data-snap],[data-go-back],[data-keys]')
 if(!btn)return
 const x=btn.dataset
 if(x.pane)pane(x.pane)
 else if(x.record)explore(x.record,'record',1,false,1,x.context||'')
 else if(x.edges)explore(x.edges,'edges',1,false,1,x.context||'')
 else if(x.snap)explore(x.snap,'snap',+x.line,false,+x.end,x.pos)
 else if(x.keys){stack=[];explore(btn.getAttribute('aria-label'),'proof',x.keys.split(' '))}
 else if(btn.hasAttribute('data-go-back')){stack.pop();const p=stack.at(-1);if(p)explore(p.id,p.kind,p.line,true,p.end,p.where);else modal.close()}
})
modal.addEventListener('close',()=>{if(!modal.open){stack=[];detailTicket++;modal.className='';$('dialog div').replaceChildren()}})

function choices(q=m){return (q===m&&mode==='a'&&q.readSamples)||q.samples||[q.nav,q.alt].filter(Boolean)}
function currentSeries(){return choices()[selectedNav]||m.nav}
function narrative(c){
 if(c.tab==='产品安排'&&innerWidth>=900&&innerHeight>=680)return {...c,holding:true}
 if(c.v!=='V7')return c
 if(m.original&&!selectedNav)return {...c,keys:[...new Set(['净值',...c.keys])]}
 const s=currentSeries(),a=s.points,peak=a[s.peak],low=a[s.trough],tail=a.at(-1)
 const recovery=a.findIndex((x,i)=>i>s.trough&&x[1]>=peak[1])
 const gap=Math.round((Date.parse(low[0])-Date.parse(peak[0]))/86400000)
 const report=low===tail?'期末也是这段回撤的低点。':recovery>-1?'随后在 '+a[recovery][0]+' 首次回到前高。':'截至 '+tail[0]+'，复权净值为 '+tail[1].toFixed(4)+'，低于该峰值 '+pct(tail[1]/peak[1]-1).replace('-','')+'。'
 return {...c,keys:[s.refKey||'净值'],title:s.headline||'从峰值到低点，'+gap+' 天',body:(s.brief||'从 '+a[0][0]+' 的 '+a[0][1].toFixed(4)+' 到 '+tail[0]+' 的 '+tail[1].toFixed(4)+'，区间收益 '+pct(s.return)+'。'),note:'最大回撤出现在 '+peak[0]+' 至 '+low[0]+'，从 '+peak[1].toFixed(4)+' 回落到 '+low[1].toFixed(4)+'。'+report}
}
function chartControls(){
 const list=choices()
 if(list.length<2)return ''
 if(list.length>3||list.reduce((n,s)=>n+s.short.length,0)>28||innerWidth<=520&&(list.length>2||list.some(s=>s.short.length>8)))
 return '<label class="sample-choice">切换产品<select aria-label="切换净值产品" data-control="sample" data-do="sample">'+list.map((s,i)=>'<option value="'+i+'" '+(i===selectedNav?'selected':'')+'>'+esc(s.short)+'</option>').join('')+'</select></label>'
 return '<div class="sample-sw" role="group" aria-label="切换净值产品">'+list.map((s,i)=>'<button data-control="sample'+i+'" class="sample-btn" title="'+esc(s.name)+'" aria-pressed="'+(i===selectedNav)+'" data-do="sample/'+i+'">'+esc(s.short)+'</button>').join('')+'</div>'
}
function enterBoard(c){
 if(!motion()||c.transition==='M0')return
 const opts={fill:'backwards',easing:'cubic-bezier(.22,.68,.21,1)'}
 const sweep=(els,ms,wait,step)=>els.forEach((el,i)=>el.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{...opts,duration:ms,delay:wait+i*step}))
 if(c.v==='V1')all('.scene .diagram b').forEach((x,i)=>x.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{...opts,duration:440,delay:150+i*110}))
 if(c.v==='V3')all('.scene .fork path').forEach(el=>el.animate([{strokeDashoffset:'1',opacity:0},{strokeDashoffset:'0',opacity:1}],{...opts,delay:135,duration:620}))
 if(c.v==='V2'){
  sweep(all('.scene .signal-line,.scene .metric-bridge svg'),530,160,0)
  all('.scene .pairline h2').forEach(el=>el.animate([{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],{...opts,duration:400,delay:340}))
 }
 if(c.v==='V5')sweep(all('.scene .rail i'),620,100,0)
 if(c.v==='V7')sweep(all('.scene .underwater'),360,480,0)
}

function graphPoints(n){
 if(plotKind==='value')return n
 let max=0
 return {...n,points:n.points.map(([d,v])=>{max=Math.max(max,v);return [d,v/max-1]})}
}
function switchChart(i,kind){
 if(mode!=='b'||m.b[num].v!=='V7'||!choices()[i])return
 const changed=selectedNav!==i
 const focused=document.activeElement?.dataset.control
 selectedNav=i;plotKind=kind==='period'&&windows42(choices()[i]).length<3?'value':kind
 show(0,null,true)
 if(focused)all('[data-control]').find(t=>t.dataset.control===focused)?.focus({preventScroll:true})
 if(motion()){
  const line=$('.chart .reveal')
  if(line)line.style.animationDuration=changed?'610ms':'460ms'
  $('.chart h2')?.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:260})
  $('.stats')?.animate([{opacity:.2},{opacity:1}],{duration:340})
 }
 history.replaceState(null,'','#'+m.slug+'/b/'+num+'/'+part+(selectedNav||plotKind!=='value'?'/'+selectedNav+'/'+plotKind:''))
}
function plotTabs(){
 return '<div class="plot-line"><div class="metric-sw" role="group" aria-label="曲线口径">'+(windows42(currentSeries()).length>=3?['value','dip','period']:['value','dip']).map((key,i)=>'<button aria-pressed="'+(key===plotKind)+'" data-control="'+key+'" data-do="plot/'+key+'">'+(['复权净值','回撤','分段变化'][i])+'</button>').join('')+'</div><output></output></div>'
}

function reboundSummary(s){
 if(!m.recovery||s.drawdown>=0)return ''
 const a=s.points,high=a[s.peak],low=a[s.trough],end=a.at(-1)
 const days=(v,w)=>Math.round((Date.parse(w[0])-Date.parse(v[0]))/86400000)
 const back=a.find((q,j)=>j>s.trough&&q[1]>=high[1])
 const parts=[['峰值',high[0],high[1].toFixed(4)],['低点',low[0],low[1].toFixed(4)]]
 if(back)parts.push(['首次回到前高',back[0],back[1].toFixed(4)])
 else parts.push(['区间末点',end[0],end[1].toFixed(4)])
 const recovery=back?'从低点到首次观测到收复前高，间隔 '+days(low,back)+' 天。':low===end?'低点为区间最后一个观测日。':'到末点，较低点回升 '+(100*(end[1]/low[1]-1)).toFixed(2)+'%，距前高仍差 '+(100*(1-end[1]/high[1])).toFixed(2)+'%。'
 return '<div class="recovery">'+parts.map(([t,d,v])=>'<div>'+t+'<strong>'+v+'</strong><time>'+d+'</time></div>').join('')+'</div><div class="span-dates">峰值至低点相隔 '+days(high,low)+' 天。'+recovery+'</div>'
}
function historyPanel(i=0){
 const s=choices()[i],a=s.points,p=coords(s,245,74,3,3,6,6),f=s.peak,t=s.trough
 return '<div class="history-top"><b>'+esc(m.original&&!i?s.name+' · '+s.strategy:s.strategy)+'</b>'+(choices().length>1?'<label>切换产品 <select aria-label="概要净值产品" data-do="history">'+choices().map((o,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>'+esc(o.short)+'</option>').join('')+'</select></label>':'')+'</div><div class="span-dates">'+a[0][0]+' 至 '+a.at(-1)[0]+'　·　'+esc(s.source.name)+'　·　'+a.length+' 个观测点</div><div class="history-plot"><div class="spark"><svg viewBox="0 0 245 74" tabindex="0" role="slider" aria-valuemin="1" aria-valuemax="'+a.length+'" aria-label="复权净值" data-mini="'+i+'"><g class="reveal"><rect x="'+p[f][0]+'" width="'+(p[t][0]-p[f][0])+'" height="74" fill="#ffdd62" opacity=".3"/><polyline fill="none" stroke="#0566b9" stroke-width="1.8" points="'+p.join(' ')+'"/><polyline fill="none" stroke="#aa7108" stroke-width="2.3" points="'+p.slice(f,t+1).join(' ')+'"/></g><circle cx="'+p.at(-1)[0]+'" cy="'+p.at(-1)[1]+'" r="3" fill="#004e9d"/></svg><output>'+a.at(-1)[0]+'　'+a.at(-1)[1].toFixed(4)+'</output></div><span>区间收益<b>'+pct(s.return)+'</b></span><span>最大回撤<b>'+pct(s.drawdown)+'</b></span></div><div class="span-dates">回撤峰谷　'+a[f][0]+' 至 '+a[t][0]+'</div>'+reboundSummary(s)+summary44(s.id)+'<div class="history-foot">'+itemButton(s.id,'净值口径','inline-action')+nav46(s.id)+(m.b.some(c=>c.v==='V7')?'<button class="inline-action" data-do="nav/'+i+'">查看净值与回撤 ↗</button>':'')+'</div>'
}
function changeHistory(el){
 const row=el.closest('.row'),value=+el.value,box=el.closest('.history')
 box.innerHTML=historyPanel(value)
 const o=m.a.find(x=>x.keys.includes('净值')),s=choices()[value],a=s.points
 $('h3',row).textContent=value?s.name:o.title
 $('p',row).textContent=value?'复权净值从 '+a[0][1].toFixed(4)+' 变为 '+a.at(-1)[1].toFixed(4)+'。最大回撤对应的高点为 '+a[s.peak][1].toFixed(4)+'，低点为 '+a[s.trough][1].toFixed(4)+'。':o.body
 $('details',row).outerHTML=more({keys:[s.refKey]})
 $('select',box)?.focus({preventScroll:true})
}
function probeMini(e){
 const chart=e.target.closest?.('svg[data-mini]')
 if(!chart)return
 const s=choices()[+chart.dataset.mini],a=s.points,p=coords(s,245,74,3,3,6,6)
 let i=+(chart.getAttribute('aria-valuenow')||a.length)-1
 if(e.type==='keydown'){
  if(!['Home','End','ArrowRight','ArrowLeft'].includes(e.key))return
  e.preventDefault();i=Math.max(0,Math.min(p.length-1,e.key==='Home'?0:e.key==='End'?p.length-1:e.key==='ArrowLeft'?i-1:i+1))
 }else{
  const r=chart.getBoundingClientRect(),x=(e.clientX-r.left)*245/r.width
  i=p.reduce((best,v,j)=>Math.abs(v[0]-x)<Math.abs(p[best][0]-x)?j:best,0)
 }
 const dot=$('circle',chart),value=a[i][0]+'　'+a[i][1].toFixed(4)
 dot.setAttribute('cx',p[i][0]);dot.setAttribute('cy',p[i][1]);chart.setAttribute('aria-valuenow',i+1);chart.setAttribute('aria-valuetext',value);$('output',chart.parentNode).textContent=value
}
for(const type of ['pointermove','pointerdown','keydown'])document.addEventListener(type,probeMini)

const ext=inlineLink
function proof(keys,idx=0){
 const klist=keys.length>2?'<div class="pick">'+keys.map((k,i)=>'<button aria-pressed="'+(i===idx)+'" data-do="proof/'+i+'" data-list="'+keys.join(' ')+'">'+esc((m.refs[k].label?(i+1)+' · '+m.refs[k].label:k))+'</button>').join('')+'</div>':''
 return klist+(keys.length>2?[keys[idx]]:keys).map(k=>{
 const f=m.refs[k]
 return '<div class="proof"><small>'+[f.kind,esc(f.name),esc(showPosition(f.pos))].join(' · ')+'</small><blockquote>'+esc(f.quote)+'</blockquote>'+(f.fact?msProofRef(k,f):ext('a1/performance?series='+(f.series||m.nav.id),'净值口径'))+'</div>'
}).join('')
}
function pick(t,i){const c=t.parentElement.parentElement;c.innerHTML=proof(t.dataset.list.split(' '),i);all('button',c)[i].focus({preventScroll:true})}
const more=o=>!o.keys.length?'':'<details><summary>依据</summary>'+'<div>'+proof(o.keys)+'</div></details>'
function cite(o,t='依据'){return '<button class="cite" data-keys="'+o.keys.join(' ')+'" aria-label="'+esc(o.title)+'的依据">'+t+'</button>'}
document.addEventListener('click',e=>{if(e.target===modal)modal.close()})
function mast(){
 head.innerHTML='<a class="home" href="index.html" aria-label="返回管理人目录">财兔</a><select aria-label="切换管理人" data-do="manager">'+data.map(q=>'<option value="'+q.slug+'" '+(q===m?'selected':'')+'>'+q.name+(q.t&&innerWidth>760?' · '+q.t:'')+'</option>').join('')+'</select><nav><button aria-current="'+(mode==='a')+'" data-do="read">阅读资料</button>'+(m.b.length?'<button aria-current="'+(mode==='b')+'" data-do="show">展示讲解</button>':'')+'</nav>'
}
function reading(){
 const groups=[...new Set(m.a.map(x=>x.g))],lead=m.lead
 main.innerHTML='<div class="layout"><aside><button class="group">概要速读</button>'+groups.map((g,i)=>'<button data-g="'+i+'" data-do="section/'+i+'">'+g+'<span class="cnt">'+pad(m.a.filter(x=>x.g===g).length)+'</span></button>').join('')+readingNav()+'</aside><article><div class="cover"><div class="over">'+(m.company||m.name)+'　·　'+lead.typ+'</div><h1 class="txt">'+lead.title+'</h1><p class="txt">'+lead.body+'</p>'+modelHero()+more(lead)+'</div>'+
 groups.map((g,i)=>'<section class="rg" id="g'+i+'"><h2><span>'+pad(i+1)+'</span>'+g+'</h2>'+(g==='策略脉络'&&m.lineage?msGraphic(false):'')+'<div class="paper">'+m.a.filter(q=>q.g===g).map(o=>'<div class="row"><div class="over txt">'+(o.keys.includes('净值')?'历史净值':o.lab)+'</div><div><h3 class="txt">'+o.title+'</h3>'+(o.body?'<p class="txt">'+o.body+'</p>':'')+(o.keys.includes('净值')?mini(m.nav):'')+msMini(o)+more(o)+'</div></div>').join('')+'</div></section>').join('')+'</article></div>'
 setupWorkspace();window.scrollTo(0,0);syncAside()
}
function focusGroup(i){
 const area=$('#g'+i)
 area.scrollIntoView({block:'start'})
 focusedGroup=[i,scrollY];rangeState(i+1)
}
function syncAside(){if(mode==='a'&&!modal.open)scrollSpy()}
window.addEventListener('resize',syncAside)
window.addEventListener('scroll',syncAside,{passive:true})
function coords(n,W,H,l,r,t,b){
 const pts=n.points,ts=pts.map(p=>Date.parse(p[0])),vs=pts.map(p=>p[1]),hi=Math.max(...vs),lo=Math.min(...vs)
 return pts.map((p,i)=>[+(l+(ts[i]-ts[0])/(ts.at(-1)-ts[0])*(W-l-r)).toFixed(2),+(t+(hi-p[1])/(hi-lo||1)*(H-t-b)).toFixed(2)])
}
function mini(n){return '<div class="history">'+historyPanel()+'</div>'}
const glyphs={
 '选股信号':['量价与基本面','预测周期','选股判断'],'研究流程':['挖掘','整合','组合','风控','执行'], '风控层次':['系数 1','系数 0.5','系数 0'], '因子筛选':['可解释','经检验有效','低同业相关'], '方向信号':['逐笔','分钟','小时','日级'],
 '对冲差异':['市场中性','股指趋势','跨期套利'], '现金占用':['预留现金','名义金额','保证金'], '研究验证':['市场逻辑','多品种检验','持续跟踪'], '价差变化':['贴水品种做多','升水品种做空'], '两个价格':['场内价','参考净值'], '执行条件':['成交一端','时间敞口','另一端完成']}
function diagram(c){
 let tags=c.tags||(m.original&&glyphs[c.tab]);if(!tags)return ''
 let sep=c.sep||({'选股信号':'→','研究流程':'→','研究验证':'→','执行条件':'→','两个价格':'↔'})[c.tab]||'·'
 return '<div class="diagram">'+tags.map(s=>'<b>'+s+'</b>').join('<i>'+sep+'</i>')+'</div>'
}
/* 展示中的敞口示例专用刻度。条件来自已核模拟，不用于历史净值。 */
function scenario(c){
 const segments=c.items.map((o,i)=>'<button type="button" class="bar" aria-pressed="'+(i===1)+'" data-do="exposure/'+i+'"><span class="txt">'+esc(o.lab)+'</span><strong>'+[40,80,120][i]+'%</strong></button>').join('')
 return '<div class="scale" data-case="1"><div class="exposure-left"><div class="cap"><span class="txt">'+esc(c.caption)+'</span></div>'+
 '<div class="modes" role="group" aria-label="切换模拟市场状态">'+segments+'</div>'+
 '<div class="formula" aria-live="polite"></div><div class="srow"></div></div>'+
 '<div class="exposure-visual"><div class="result-label">模拟市场敞口</div><output class="total">80%</output>'+
 '<div class="extent" aria-hidden="true"><div class="rail"><i></i><b></b><s></s></div>'+
 '<div class="ticks"><span>0%</span><span>40%</span><span>80%</span><span>120%</span></div></div>'+
 '<div class="base-key"><span>股票底仓 80%</span><span class="trade-key"></span></div></div></div>'
}
function choose(i,playing=false){
 const line=$('.scene:not(.ghost) .scale')
 if(!line||![0,1,2].includes(i))return
 const o=m.b[num].items[i],r=$('.srow',line)
 const prev=+line.dataset.case
 line.dataset.case=i
 all('.bar',line).forEach((x,j)=>x.setAttribute('aria-pressed',i===j))
 $('.formula',line).textContent=['80% − 40 个百分点 ＝ 40%','80% ＋ 0 个百分点 ＝ 80%','80% ＋ 40 个百分点 ＝ 120%'][i]
 $('.total',line).textContent=[40,80,120][i]+'%'
 $('.trade-key',line).textContent=['空头抵消 40 个百分点','期指敞口为零','多头增加 40 个百分点'][i]
 r.innerHTML='<strong class="txt">'+esc(o.title)+'</strong><span class="txt">'+esc(o.body)+'</span>'
 if(motion()&&prev!==i){
  for(const el of [r,$('.total',line),$('.formula',line)]){
   el.getAnimations().forEach(x=>x.cancel())
   el.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.68,.2,1)'})
  }
 }
}
function chart(n,c){
 const a=n.points,f=a[n.peak],t=a[n.trough]
 return '<div class="chart"><div class="series-heading"><div class="chart-controls"><h2 class="txt">'+esc(n.name).replace(/(\d+号(?:[A-Z]类份额)?)/g,'<span style="white-space:nowrap">$1</span>')+'</h2><div class="sub">'+a[0][0]+' 至 '+a.at(-1)[0]+' · '+esc(n.source.name)+' · '+esc(n.source.coverage)+' · '+a.length+' 个观测点　'+run46(fx46(n.id))+'</div></div>'+chartControls()+'</div>'+
 '<div class="performance"><div class="stats"><div>区间收益<strong>'+pct(n.return)+'</strong></div><div>最大回撤<strong>'+pct(n.drawdown)+'</strong></div></div>'+
 (plotKind==='period'?quarter42(n):'<div class="drawing">'+plotTabs()+'<svg class="plot" tabindex="0" role="slider" aria-label="'+(plotKind==='value'?'历史净值观测点':'历史回撤观测点')+'" aria-valuemin="1" aria-valuemax="'+a.length+'"></svg>'+
 '<div class="peak"><span>峰值净值　'+f[0]+'　'+f[1].toFixed(4)+'</span><span>谷值净值　'+t[0]+'　'+t[1].toFixed(4)+'</span></div></div>')+'</div></div>'
}
function draw(original){
 if(plotKind==='period')return
 const n=graphPoints(original),dd=plotKind==='dip'
 const g=$('.scene:not(.ghost) .plot'),a=n.points
 if(!g||g.clientWidth<2)return
 const w=g.clientWidth,h=g.clientHeight,L=dd?49:42,R=10,T=10,B=23
 const C=coords(n,w,h,L,R,T,B),vs=a.map(p=>p[1]),hi=Math.max(...vs),lo=Math.min(...vs)
 const xPeak=C[n.peak][0],xLow=C[n.trough][0]
 let s='<defs><linearGradient id="water" x1="0" x2="0" y1="'+(dd?1:0)+'" y2="'+(dd?0:1)+'"><stop stop-color="#2289ff" stop-opacity=".23"/><stop offset="1" stop-color="#419dff" stop-opacity=".012"/></linearGradient></defs>'
 const intervals=h>=192?4:3
 for(let j=0;j<=intervals;j++){
  const i=j/intervals,y=T+i*(h-T-B)
  s+='<path d="M'+L+' '+y+'H'+(w-R)+'" stroke="#c9d9ec" '+(i===1?'':'stroke-dasharray="3 4"')+'/><text fill="#425973" font-size="12" x="0" y="'+(y+4)+'">'+(dd?((hi-(hi-lo)*i)*100).toFixed(1)+'%':(hi-(hi-lo)*i).toFixed(hi-lo<.05?3:2))+'</text>'
 }
 const ticks=w<465?2:w<740?3:4
 const d0=Date.parse(a[0][0]),dt=Date.parse(a.at(-1)[0])-d0
 const dateFormat=dt<1000*60*60*24*95?10:7
 for(let j=0;j<=ticks;j++){
  const stamp=new Date(d0+dt*j/ticks).toISOString().slice(0,dateFormat)
  const x=L+(w-L-R)*j/ticks
  if(j>0&&j<ticks&&(x-L<83||w-R-x<83))continue
  s+='<text font-size="12" fill="#425973" y="'+(h-3)+'" x="'+x+'" text-anchor="'+(j===0?'start':j===ticks?'end':'middle')+'">'+stamp+'</text>'
 }
 const floor=dd?T:h-B
 const band=C.slice(n.peak,n.trough+1).join(' ')
 s+='<g class="reveal"><path fill="url(#water)" d="M'+L+','+floor+' L'+C.join(' ')+' L'+(w-R)+','+floor+'Z"/><polyline fill="none" stroke="#0963d9" stroke-width="2.5" stroke-linejoin="round" points="'+C.join(' ')+'"/>'
 s+='<g class="underwater"><rect x="'+xPeak+'" width="'+(xLow-xPeak)+'" y="'+T+'" height="'+(h-B-T)+'" fill="#ffcf32" fill-opacity=".16"/><polyline fill="none" stroke="#f3b500" stroke-width="3.5" stroke-linejoin="round" points="'+band+'"/></g>'
 for(const i of [n.peak,n.trough])s+='<circle fill="#ffda44" stroke="#885300" stroke-width="1.5" cx="'+C[i][0]+'" cy="'+C[i][1]+'" r="4.6"/>'
 g.innerHTML=s+'</g><g id="probe"><path stroke="#5a7293" stroke-dasharray="3,3" d="M0 '+T+'V'+(h-B)+'"/><circle r="5.1" fill="#075fc9" stroke="white" stroke-width="2"/></g>'
 let index=a.length-1
 function point(i){
  index=Math.min(a.length-1,Math.max(0,i))
  const [x,y]=C[index],probe=$('#probe',g),v=a[index][1]
  probe.setAttribute('transform','translate('+x+' 0)')
  $('circle',probe).setAttribute('cy',y)
  const msg=a[index][0]+(dd?'　回撤 '+(v*100).toFixed(2)+'%':'　净值 '+v.toFixed(4))
  $('.chart output').textContent=msg
  g.setAttribute('aria-valuenow',index+1);g.setAttribute('aria-valuetext',msg)
 }
 g.readPoint=point
 g.onpointermove=g.onpointerdown=e=>{
  const x=e.clientX-g.getBoundingClientRect().left
  let low=0,high=C.length-1
  while(low<high){const mid=(low+high)>>1;if(C[mid][0]<x)low=mid+1;else high=mid}
  point(low>0&&x-C[low-1][0]<=C[low][0]-x?low-1:low)
 }
 g.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End','ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();e.stopPropagation();point(({Home:0,End:a.length-1})[e.key]??index+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1))}}
 point(index)
}
function headline(s){
 const terms={'两条策略各自的净值路径':['两条策略','各自的净值路径'],'一条交易指令如何形成':['一条交易指令','如何形成'],'选股范围如何变化':['选股范围','如何变化'],'期货信号怎样进入实盘':['期货信号','怎样进入实盘'],'方向和相对价格分开看':['方向和相对价格','分开看'],'短周期为主的期货组合':['短周期为主的','期货组合'],'价差不会自动变成收益':['价差不会','自动变成收益']}
 const comma=s.indexOf('，')
 if(comma>=1&&comma<s.length-2)terms[s]=[s.slice(0,comma+1),s.slice(comma+1)]
 if(!terms[s]&&s.length>9&&typeof Intl.Segmenter==='function'){
  const points=[...new Intl.Segmenter('zh',{granularity:'word'}).segment(s)].map(o=>o.index)
  const score=i=>Math.abs(i-s.length/2)*2+(/^[的、，和与及]/.test(s.slice(i))?10:0)+(/[与及和的、]$/.test(s.slice(0,i))?6:0)-(/^(怎样|为何|如何|为什么|各|怎么|有哪些|有何|能否|从何|为什么|是否|需要)/.test(s.slice(i))?3:0)
  const k=points.filter(i=>i>=2&&i<=9&&s.length-i<=9).sort((a,b)=>score(a)-score(b))[0]
  if(k)terms[s]=[s.slice(0,k),s.slice(k)]
 }
 return (terms[s]||s.split(/(?<=，)/)).map(q=>'<span class="phrase">'+esc(q)+'</span>').join('')
}
function face(s){if(!m.original)return s.replace(/(?:[0-9,.]+(?: 至 [0-9,.]+)?)(?:%| 倍| 个标准差| 只| 天| 亿元| 个百分点| 年以上)/g,word=>'<em class="'+(word.length<10?'major':'')+'">'+word+'</em>');return s.replace(/(超过 [\d,]+ 万个|[\d,]+ 至 [\d,]+ 天|约 0 至 40%|100%|20%|30%|1,000 只)/g,'<span class="big">$1</span>')}
function compareAxes(c,j){
 if(m.slug!==parent.portal.paired||c.tab!=='行情判断')return ''
 const top=j?'同一时点':'同一品种',labels=j?['贴水品种','升水品种']:['过去价格','当前价格']
 return '<div class="dimensions"><b>'+top+'</b><div class="relation '+(j?'across':'')+'"><span>'+labels[0]+'</span><i>'+(j?'↕':'→')+'</i><span>'+labels[1]+'</span></div></div>'
}
function pairFigure(c){
 const axis=(p,i)=>'<div class="cell"><div class="pairline"><div class="txt pair-name">'+esc(p[0])+'</div><div class="metric-bridge"><span class="txt">'+esc(p[1])+'</span><svg aria-hidden="true" viewBox="0 0 124 11" preserveAspectRatio="none"><path d="M2 5.5 H121" stroke="#5594bb" stroke-width="1.3"/><circle cx="3" cy="5.5" r="2.5" fill="#8bdaff"/><path d="M115 1 L122 5.5 L115 10" fill="none" stroke="#9ce4ff" stroke-width="1.7"/></svg></div><h2 class="txt '+(p[2].length>8?'long':/\d/.test(p[2])?'number':'')+'">'+esc(p[2])+'</h2></div><p class="txt">'+esc(c.items[i].body)+'</p>'+cite(c.items[i])+'</div>'
 return '<figure class="board paired"><div class="cap"><span class="txt">'+esc(c.caption)+'</span></div><div class="pairs">'+c.paired.map(axis).join('')+'</div></figure>'
}
function board(c){
 if(c.art)return msBoard(c)
 if(c.tab==='产品路线'&&c.items.every(it=>m.refs[it.keys[0]]?.edge==='primary')){
  const bar='<div class="metric-bridge" aria-hidden="true"><svg viewBox="0 0 114 16" preserveAspectRatio="none"><path d="M5 8H108" stroke="#4c9ccc" stroke-width="1.8"/><circle cx="5" cy="8" r="4" fill="#a1dcff"/><path d="m100 2 9 6-9 6" stroke="#9ce7ff" stroke-width="2" fill="none"/></svg></div>'
  const row=(o,i)=>'<div class="cell"><div class="pairline"><p class="txt">'+esc(o.body)+'</p>'+bar+'<h2 class="txt">'+esc(o.title)+'</h2></div>'+cite(o)+'</div>'
  return '<figure class="board mapboard"><div class="cap"><span class="txt">产品与系列</span><span class="txt">所属策略</span></div><div class="pairs">'+c.items.map(row).join('')+'</div></figure>'
 }
 if(c.paired)return pairFigure(c)
 const fork='<svg class="fork" viewBox="0 0 400 42" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="stream" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a4ebff"/><stop offset="1" stop-color="#429ae3"/></linearGradient></defs><g stroke="url(#stream)" fill="none" stroke-width="1.6"><path pathLength="1" d="M200 3 C200 29 95 9 95 40"/><path pathLength="1" d="M200 3 C200 29 305 9 305 40"/></g><g fill="#a4ebff"><circle cx="200" cy="3" r="3"/><circle cx="95" cy="40" r="2.5"/><circle cx="305" cy="40" r="2.5"/></g></svg>' 
 return '<figure class="board'+(c.holding?' conditions':c.distinct?' separate':'')+'">'+(c.v==='V7'?chart(currentSeries(),c):'<div class="cap"><span class="txt">'+c.caption+'</span>'+'</div>'+diagram(c)+(c.v==='V5'?scenario(c):(c.v==='V3'?fork:'')+'<div class="pairs">'+c.items.map((o,i)=>'<div class="cell" data-step="'+pad(i+1)+'"><div class="lab txt">'+o.lab+'</div>'+(c.v==='V2'?'<i class="signal-line"></i>':'')+compareAxes(c,i)+'<h2 class="txt">'+face(o.title)+'</h2><p class="txt">'+o.body+'</p>'+cite(o)+'</div>').join('')+'</div>'))+'</figure>'
}

function show(dir,old,chartOnly=false){
 const c=narrative(m.b[num])
 main.innerHTML='<nav aria-label="讲解主题" class="tabs"><div class="track"><select aria-label="选择章节" data-do="chapter">'+m.b.map((q,i)=>'<option value="'+i+'" '+(i===num?'selected':'')+'>'+q.tab+'</option>').join('')+'</select>'+m.b.map((x,i)=>'<button data-tab="'+i+'" aria-current="'+(num===i)+'" data-do="chapter/'+i+'">'+x.tab+'</button>').join('')+'</div><span class="step"></span><button class="arrow prev" aria-label="上一节" data-do="prev">↑</button><button class="arrow next" aria-label="下一节" data-do="next">↓</button></nav><div class="stage"><div class="scene '+c.v+(['风控层次','方向信号','现金占用'].includes(c.tab)?' stack':c.tab==='因子筛选'?' counted':'')+'"><div class="copy"><div class="kicker">'+m.name+'　/　'+c.tab+(c.v==='V7'?'　·　'+esc(currentSeries().strategy):'')+'</div><h1 class="txt">'+headline(c.title)+'</h1><p class="txt">'+c.body+'</p><p class="note txt'+(c.interpretation?' scenario-note':'')+'">'+(c.interpretation?'<b>情景分析</b>':'')+c.note+'</p>'+cite(c,'本章依据')+'</div><div class="partmark"><span>'+(c.v==='V7'?esc(currentSeries().strategy):c.tab+' · '+m.name)+'</span>'+cite(c,'本章依据')+'</div>'+board(c)+'</div></div>'
 const stage=$('.stage'),scene=$('.scene'),tab=$('.track [aria-current=true]')
 prepareScene(c,stage,scene)
 if(c.art)msStage(c,stage,scene)
 $('.track').scrollLeft=tab.offsetLeft-$('.track').offsetLeft-($('.track').clientWidth-tab.offsetWidth)/2
 if(c.v==='V5')choose(1)
 if(c.v==='V7')draw(currentSeries())
 split=!c.art&&scene.offsetHeight>stage.clientHeight+1
 if(split){part=part?1:0;scene.classList.add('split',part?'second':'first');if(part&&c.v==='V7')draw(currentSeries())}else part=0

 if(split)document.querySelector('.tabs').classList.add('two-parts')
 stage.classList.toggle('long',scene.offsetHeight>stage.clientHeight+1)
 $('.prev').disabled=num===0&&!part;$('.next').disabled=num===m.b.length-1&&(!split||part===1)
 $('.step').textContent=split?(part?'下篇':'上篇'):''
 if(!motion()||chartOnly)return
 animateDetails(scene,c)
 if(c.art)msMotion(scene,c)
 enterBoard(c)
 const opts={duration:400,easing:'cubic-bezier(.2,.65,.2,1)',delay:old?110:0,fill:'backwards'}
 if(old){
  const ghost=old.node
  ghost.setAttribute('inert','');ghost.setAttribute('aria-hidden','true');ghost.classList.add('ghost')
  ghost.querySelectorAll('[id]').forEach(q=>q.removeAttribute('id'))
  ghost.querySelectorAll('.reveal').forEach(q=>q.classList.remove('reveal'))
  ghost.style.cssText='position:fixed;pointer-events:none;left:'+old.x+'px;top:'+old.y+'px;width:'+old.w+'px'
  stage.appendChild(ghost)
  ghost.animate([{opacity:1},{opacity:0,transform:'translateY('+(-dir*16)+'px)'}],{duration:210,fill:'forwards'}).finished.then(()=>ghost.remove(),()=>ghost.remove())
 }
 scene.animate([{opacity:0,transform:'translateY('+dir*16+'px)'},{opacity:1,transform:'none'}],opts)
 if(['V1','V3'].includes(c.v)||(c.v==='V2'&&['日内反转','价差变化','资金与敞口'].includes(c.tab)))all('.cell',scene).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{...opts,duration:c.v==='V2'?340:320,delay:opts.delay+(c.v==='V1'?i*160:c.v==='V3'?330:0)}))
}
function go(slug,next='a',idx=0,sub=0,animate=true,sample=null,view=null){
 resetPage();focusedGroup=null
 const q=data.find(x=>x.slug===slug)||data[0],b=next==='b'&&q.b.length
 const cur=Math.max(0,Math.min(q.b.length-1,Number(idx)||0))
 let old=null,dir=cur===num?sub?1:-1:cur<num?-1:1
 if(animate&&b&&motion()&&m===q&&mode==='b'&&$('.scene')){const el=$('.scene'),r=el.getBoundingClientRect();old={node:el.cloneNode(true),x:r.left,y:r.top,w:r.width}}
 if(modal.open)modal.close()
 if(q!==m||!b||cur!==num){selectedNav=0;plotKind='value'}
 if(b&&q.b[cur].v==='V7'&&sample!=null){selectedNav=Number.isInteger(+sample)&&choices(q)[+sample]?+sample:0;plotKind=view==='period'&&windows42(currentSeries()).length>=3?'period':view==='dip'?'dip':'value'}
 const same=mode===(b?'b':'a')&&m===q
 m=q;mode=b?'b':'a';num=cur;part=+sub||0
 document.body.classList.toggle('show',!!b)
 if(!same||head.dataset.narrow!==String(innerWidth<=760)){mast();head.dataset.narrow=String(innerWidth<=760)}
 if(b)show(dir,old);else reading()
 document.title=m.name+' · '+(b?m.b[num].tab:'概要速读')+' · 财兔'
 history.replaceState(null,'','#'+m.slug+'/'+mode+(b?'/'+num+'/'+part+(selectedNav||plotKind!=='value'?'/'+selectedNav+'/'+plotKind:''):''))
}
function turn(d){
 if(mode!=='b'||modal.open)return
 if(split&&((d>0&&!part)||(d<0&&part)))return go(m.slug,'b',num,1-part)
 if(num+d>=0&&num+d<m.b.length)go(m.slug,'b',num+d,d<0?1:0)
}
function route(){const [slug,x,i,s,sample,view]=location.hash.slice(1).split('/');go(slug,x,Number.isInteger(+i)?+i:0,s==='1'?1:0,false,sample,view);if(x==='a'&&i){if(i==='lineage'){focusGroup(0);return}if(i==='record'||i==='edges')explore(s,i,1,false,1,i==='record'&&s?.startsWith('COMMON45-')&&sample?'pair:'+sample+':'+(view||''):'');else if(i==='graph'||i==='catalog'||chapterMap.some(z=>z[0]===i))pane(i)}}
function ignore(e){return mode!=='b'||modal.open||e.ctrlKey||e.metaKey||e.target.closest?.('select,dialog,.plot,.track,.scale,.sample-sw,.metric-sw,input,textarea')}
window.addEventListener('keydown',e=>{if(ignore(e)||e.repeat)return
 const d=['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:['ArrowUp','ArrowLeft','PageUp'].includes(e.key)?-1:0
 if(d){if(scrollable(d))return;e.preventDefault();turn(d)}
})
function scrollable(d){let s=$('.stage');return s.classList.contains('long')&&(d<0?s.scrollTop>1:s.scrollTop+s.clientHeight<s.scrollHeight-2)}
window.addEventListener('wheel',e=>{if(ignore(e)||Math.abs(e.deltaY)<Math.abs(e.deltaX)||!e.deltaY)return
 const d=Math.sign(e.deltaY);if(scrollable(d))return;e.preventDefault()
 const now=performance.now(),busy=now<until
 if(busy){until=Math.max(until,now+110);return}
 if(Math.abs(e.deltaY)<3&&e.deltaMode===0)return
 until=now+(motion()?520:220);turn(d)
},{passive:false})
window.addEventListener('touchstart',e=>{swipe=!ignore(e)&&e.touches.length===1?e.touches[0].clientY:0;touched=performance.now()},{passive:true})
window.addEventListener('touchend',e=>{const y=swipe-e.changedTouches[0].clientY;if(swipe&&Math.abs(y)>55&&performance.now()-touched<1000&&!scrollable(Math.sign(y)))turn(Math.sign(y));swipe=0},{passive:true})
window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(mode==='b'&&!modal.open)go(m.slug,'b',num,part,false);else if(head.dataset.narrow!==String(innerWidth<=760)){mast();head.dataset.narrow=String(innerWidth<=760)}},100)})
window.addEventListener('hashchange',route)
document.addEventListener('visibilitychange',()=>{until=0})
function prepareScene(c,stage,scene){
 const interactive=['V7','V5'].includes(c.v)
 stage.classList.toggle('data-view',interactive)
 scene.classList.add('daylight')
 const board=scene.querySelector('.board')
 const type=interactive?(c.v==='V5'?'exposure':'history'):board.matches('.paired')?'duet':board.matches('.mapboard')?'lineage':c.v==='V1'?'process':c.v==='V3'?'branches':board.matches('.separate')?'compare':board.matches('.conditions')?'policy':c.tab==='行情判断'?'axisview':'feature'
 scene.dataset.art=type
 if(interactive||['duet','branches','policy','feature','axisview'].includes(type))scene.classList.add('hero')
 if(scene.classList.contains('hero')||interactive)stage.insertAdjacentHTML('afterbegin','<svg class="silk" aria-hidden="true" viewBox="0 0 1200 400" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".86"><path d="M-20 30.00 C160 400.00 345 112.00 620 75.00 S1010 510.00 1240 87.00"/><path d="M-20 40.29 C160 389.90 345 104.86 620 86.67 S1010 500.95 1240 89.38"/><path d="M-20 50.57 C160 379.81 345 97.71 620 98.33 S1010 491.90 1240 91.76"/><path d="M-20 60.86 C160 369.71 345 90.57 620 110.00 S1010 482.86 1240 94.14"/><path d="M-20 71.14 C160 359.62 345 83.43 620 121.67 S1010 473.81 1240 96.52"/><path d="M-20 81.43 C160 349.52 345 76.29 620 133.33 S1010 464.76 1240 98.90"/><path d="M-20 91.71 C160 339.43 345 69.14 620 145.00 S1010 455.71 1240 101.29"/><path d="M-20 102.00 C160 329.33 345 62.00 620 156.67 S1010 446.67 1240 103.67"/><path d="M-20 112.29 C160 319.24 345 54.86 620 168.33 S1010 437.62 1240 106.05"/><path d="M-20 122.57 C160 309.14 345 47.71 620 180.00 S1010 428.57 1240 108.43"/><path d="M-20 132.86 C160 299.05 345 40.57 620 191.67 S1010 419.52 1240 110.81"/><path d="M-20 143.14 C160 288.95 345 33.43 620 203.33 S1010 410.48 1240 113.19"/><path d="M-20 153.43 C160 278.86 345 26.29 620 215.00 S1010 401.43 1240 115.57"/><path d="M-20 163.71 C160 268.76 345 19.14 620 226.67 S1010 392.38 1240 117.95"/><path d="M-20 174.00 C160 258.67 345 12.00 620 238.33 S1010 383.33 1240 120.33"/><path d="M-20 184.29 C160 248.57 345 4.86 620 250.00 S1010 374.29 1240 122.71"/><path d="M-20 194.57 C160 238.48 345 -2.29 620 261.67 S1010 365.24 1240 125.10"/><path d="M-20 204.86 C160 228.38 345 -9.43 620 273.33 S1010 356.19 1240 127.48"/><path d="M-20 215.14 C160 218.29 345 -16.57 620 285.00 S1010 347.14 1240 129.86"/><path d="M-20 225.43 C160 208.19 345 -23.71 620 296.67 S1010 338.10 1240 132.24"/><path d="M-20 235.71 C160 198.10 345 -30.86 620 308.33 S1010 329.05 1240 134.62"/><path d="M-20 246.00 C160 188.00 345 -38.00 620 320.00 S1010 320.00 1240 137.00"/></svg>')
 if(type==='duet'){
   for(const row of board.querySelectorAll('.pairline')){
    const result=row.querySelector('h2')
    result.classList.toggle('medium',result.textContent.length>5)
    row.querySelector('svg').remove()
   }
 }
 const title=scene.querySelector('.copy h1')
 if(title.querySelectorAll('.phrase').length>1&&title.textContent.includes('，'))title.classList.add('accent')
 for(const n of scene.querySelectorAll('.cap span,.copy p,.cell p,.plot-line'))n.setAttribute('lang','zh-CN')
 if((!scene.classList.contains('hero')||innerHeight<650)&&innerWidth>=761){
   for(const part of title.children)if(part.offsetHeight>parseFloat(getComputedStyle(title).lineHeight)+1)title.classList.add('tight')
 }
 if(m.slug===parent.portal.paired&&innerWidth>=900){
   const statement=scene.querySelector('.copy p')
   statement.innerHTML=statement.innerHTML.replace(/中长周期模型|短周期模型|折返次数/g,'<span class="unit">$&</span>')
 }
 const t=$('.tabs')
 const track=t.querySelector('.track')
 if(innerWidth>760){
   const widths=[...track.querySelectorAll('button')].map(x=>x.getBoundingClientRect().width)
   const available=track.clientWidth-widths.reduce((a,b)=>a+b,0)-24
   const gap=Math.floor(available/Math.max(1,widths.length-1))
   if(gap<parseFloat(getComputedStyle(track).gap)){
      if(gap>=7)track.style.gap=gap+'px'
      else {
        for(const el of track.querySelectorAll('button'))el.style.fontSize='13px'
        const remaining=track.clientWidth-[...track.querySelectorAll('button')].reduce((w,el)=>w+el.getBoundingClientRect().width,0)-16
        if(remaining>=6*(widths.length-1))track.style.gap=Math.floor(remaining/Math.max(1,widths.length-1))+'px'
        else track.classList.add('compact-select')
      }
   }
 }
 t.style.setProperty('--fraction', (num+1)*100/m.b.length+'%')
 t.querySelectorAll('button.arrow').forEach((b,i)=>b.innerHTML='<svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="'+(i?'M4 7l6 6 6-6':'M4 13l6-6 6 6')+'"/></svg>')
 t.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('title',m.b[+b.dataset.tab].title))
}
function animateDetails(scene,c){
 if(c.transition==='M0')return
 const anim={duration:540,easing:'cubic-bezier(.16,.76,.28,1)',fill:'backwards'}
 const title=scene.querySelector('.copy h1')
 title.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{...anim,delay:75})
 if(c.v==='V2'&&!c.paired)scene.querySelectorAll('.cell').forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{...anim,delay:155+i*58}))
 if(c.paired)scene.querySelectorAll('.pair-name,.metric-bridge').forEach(el=>el.animate([{opacity:0},{opacity:1}],{...anim,duration:340,delay:170}))
}
function doAction(e){
 const el=e.target.closest?.('[data-do]')
 if(!el||el.disabled||(e.type==='change')!==(el.tagName==='SELECT'))return
 const [action,param]=el.dataset.do.split('/')
 switch(action){
 case 'close':return modal.close()
 case 'prev':return turn(-1)
 case 'next':return turn(1)
 case 'origin':return go(m.slug,'b',+param)
 case 'read':return go(m.slug,'a')
 case 'show':return go(m.slug,'b',0)
 case 'manager':return go(el.value,'a')
 case 'history':return changeHistory(el)
 case 'proof':return pick(el,+param)
 case 'sample':return switchChart(+(param??el.value),plotKind)
 case 'plot':return switchChart(selectedNav,param)
 case 'chapter':return go(m.slug,'b',+(param??el.value))
 case 'section':return focusGroup(+param)
 case 'exposure':return choose(+param)
 case 'nav':return go(m.slug,'b',m.b.findIndex(c=>c.v==='V7'),0,true,param)
 }
}
document.addEventListener('click',doAction,true)
document.addEventListener('change',doAction,true)

// 数据和页面分开。图示中横向范围只比较相同口径，时间表按事件先后排列。
function msProofRef(k,f) {
 const extra=f.context?' data-context="'+esc(k)+'"':''
 return '<button class="inline-action" data-record="'+esc(f.fact)+'"'+extra+'>查看完整资料</button><button class="inline-action" data-edges="'+esc(f.fact)+'"'+extra+'>图谱关系</button>'
}
function msContext(row,d,ref){
 const tied=m.lineage.relations.filter(e=>e.from===row.id&&e.ref===Object.keys(m.refs).find(k=>m.refs[k]===ref))
 const ids=[...new Set(tied.map(e=>e.to))]
 const parts=(ref.kind==='快照原句')?refLine(ref.source,d,pageBounds(ref.pos)[0],ref.pos):
    '<div class="cite-row"><small>'+esc(ref.name)+' · '+esc(ref.pos)+'</small></div>'
 const tags=ids.map(id=>itemButton(id,d.index.get(id).title,'ms-tag')).join('')
 const passages=m.a.filter(t=>t.keys.some(k=>m.refs[k]===ref))
 const text=passages.length?passages[0].body:''
 return '<div class="rel-bar"><span>'+esc(ref.kind)+'</span><button class="inline-action" data-edges="'+esc(row.id)+'" data-context="'+esc(Object.keys(m.refs).find(k=>m.refs[k]===ref))+'">图谱关系</button></div>'+
 (text?'<p class="fulltext">'+esc(text)+'</p>':'')+
 '<div class="source-lines"><blockquote>'+esc(ref.quote)+'</blockquote>'+parts+'</div>'+
 (tags?'<div class="ms-evidence-links"><b>关联策略与产品</b><div>'+tags+'</div></div>':'')
}
function msGraphic(depth){
 const a=m.lineage
 const tabs=[depth?'全部':'设计全貌',...a.groups.map(x=>x.name)]
 return '<div class="ms-route" data-deep="'+Number(depth)+'"><div class="ms-tabs" role="group" aria-label="按产品设计查看">'+tabs.map((t,i)=>'<button type="button" data-route="'+(i-1)+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div>'+
 '<div class="ms-route-result">'+msRouteRows(-1,depth)+'</div></div>'
}
function msRouteRows(k,depth){
 const a=m.lineage
 if(k===-1&&!depth)return '<div class="ms-between"><span>策略构成与投资目标</span><button class="ms-go" data-do="origin/0">看图解 ↗</button></div>'+msMap(a,false)
 return a.groups.map((group,gi)=>{
  if(k!==-1&&k!==gi)return ''
  const items=a.paths.filter(t=>t.group===gi)
  const index=m.b.findIndex(c=>c.tab===group.chapter)
  const start='<div class="ms-between"><span>'+(k<0?'<b>'+esc(group.name)+'</b>':'')+esc(group.intro)+'</span><button class="ms-go" data-do="origin/'+index+'">看图解 <span aria-hidden="true">↗</span></button></div>'
  return (a.generic&&mode==='b'?'<div class="ms-between">'+esc(group.intro)+'</div>':start)+'<div class="ms-matrix">'+items.map(t=>{
    const products=t.products.map(p=>'<button class="ms-product" title="'+esc(p.name)+'" data-record="'+esc(p.id)+'">'+esc(p.label)+' <span aria-hidden="true">↗</span></button>').join('')
    return '<div class="ms-path"><div class="ms-subject"><button data-record="'+esc(t.sid)+'">'+esc(t.label)+'</button><span>'+esc(t.base)+'</span></div><div class="ms-delta"><p>'+esc(t.delta)+'</p><p>'+esc(t.goal)+'</p></div><div class="ms-samples">'+products+
      (depth||!products?'<button class="ms-to-edges" data-edges="'+esc(t.sid)+'">图谱关系 ↗</button>':'')+'</div>'+more({keys:t.keys})+'</div>'
   }).join('')+'</div>'+msExtra(a.supplement.filter(t=>t.group===gi))
 }).join('')
}
document.addEventListener('click',e=>{
 const branchButton=e.target.closest?.('[data-branch]')
 if(branchButton){
   const num=Number(branchButton.dataset.branch)
   openDialog(m.lineage.groups[num].name,'<div class="ms-route ms-drill">'+msRouteRows(num,true)+'</div>','wide')
   return
 }
 const deep=e.target.closest?.('[data-expand]')
 if(deep){
    const panel=deep.closest('.ms-route'),sid=deep.dataset.expand
    const branch=m.lineage.paths.find(q=>q.sid===sid)
    if(!branch)return
    panel.querySelector('[data-route="'+branch.group+'"]').click()
    const el=panel.querySelector('.ms-subject [data-record="'+sid+'"]')
    const item=el.closest('.ms-path')
    if(sid!==m.lineage.words[0])item.classList.add('ms-target')
    if(innerWidth<=760)item.scrollIntoView({block:'center'})
    else panel.scrollIntoView({block:'start'})
    el.focus({preventScroll:true})
    return
 }
 const b=e.target.closest?.('[data-route]')
 if(!b)return
 const host=b.closest('.ms-route')
 for(const el of all('.ms-tabs [data-route]',host))el.setAttribute('aria-pressed',String(el.dataset.route===b.dataset.route))
 const panel=$('.ms-route-result',host)
 panel.innerHTML=msRouteRows(+b.dataset.route,host.dataset.deep==='1')
 if(motion())panel.animate([{transform:'translateY(5px)',opacity:.48},{opacity:1}],{duration:255,easing:'ease-out'})
})
function msTitle(t,ks,label='依据'){
 return cite({keys:ks.split(' '),title:t},label)
}
function msRange(lo,hi,h,base=null){
 const x=n=>n*100/h
 return '<div class="ms-meter" aria-hidden="true"><div class="ms-base"></div><div class="ms-bar" style="left:'+x(lo)+'%;width:'+(x(hi)-x(lo))+'%"></div>'+
    (base==null?'':'<b class="ms-dot" style="left:'+x(base)+'%"></b>')+'</div>'
}
function msScale(ticks){
 return '<div class="ms-axis" aria-hidden="true">'+ticks.map(v=>'<span>'+v+'</span>').join('')+'</div>'
}
function msMini(o){
 if(o.feature==='fx46')return small46()
 if(o.feature==='risk44')return sub44(o)+buttons45()
 if(['mix45','flow45'].includes(o.feature))return glance45(o.feature)
 if(['matrix42','lens42'].includes(o.feature))return sampleGrid42(o)
 if(!o.feature)return ''
 const a=m.lineage
 if(o.feature==='range')return '<div class="ms-mini">'+a.ranges.map(([t,,s,l,h])=>
    '<div><b>'+t+'</b>'+msRange(l,h,800)+'<strong>约 '+l+' – '+h+' 只</strong></div>').join('')+'</div>'
 if(o.feature==='years')return '<ol class="ms-mini-years">'+a.timeline[0].events.map(([t,tag,s])=>'<li><b>'+t+'</b><span>'+tag+s+'</span></li>').join('')+'</ol>'
 return ''
}
function msBranch(n,flip=false){
 let paths=n===2?['M300 1 C300 30 150 6 150 48','M300 1 C300 30 450 6 450 48']:['M300 1 C300 32 100 8 100 48','M300 1 V48','M300 1 C300 32 500 8 500 48']
 return '<svg class="ms-link'+(flip?' ms-up':'')+'" viewBox="0 0 600 52" preserveAspectRatio="none" aria-hidden="true">'+paths.map((p,j)=>'<path d="'+p+'" pathLength="1" /><circle cx="'+((j+.5)*600/n)+'" cy="48" r="2.7"/>').join('')+'</svg>'
}
function msFork(a){
 const root='<div class="ms-hub"><i aria-hidden="true"></i>共用底层选股模型</div>'
 return root+msBranch(2)+'<div class="ms-cols ms-two">'+a.ranges.map(([t,k,goal,l,h,ks],i)=>
    '<section class="ms-piece"><div class="ms-code">'+esc(k)+'</div><h2>'+t+'</h2><p>'+goal+'</p>'+
    '<div class="ms-amount"><small>约</small> '+l+'<s>–</s>'+h+' <small>只</small></div>'+
    '<div class="ms-track">'+msRange(l,h,800)+msScale(['0','200','400','600','800'])+'</div>'+
    '<div class="ms-foot"><span>'+(i?m.lineage.words[1]:m.lineage.words[2])+'</span>'+msTitle(t,ks+(i?m.lineage.words[3]:' 产品分类'))+'</div></section>').join('')+'</div>'
}
function msRisk(a){
 const rows=a.risk
 return '<div class="ms-exposure">'+rows.slice(1,3).map(([t,p,how,l,base,h,num,ks])=>
   '<section class="ms-piece"><div class="ms-namepair"><h2>'+t+'</h2><span>'+p+'</span></div><div class="ms-ruler"><b>基础 '+base+'%</b>'+msRange(l,h,120,base)+msScale(['0','20','40','60','80','100','120%'])+'</div>'+
   '<div class="ms-value"><strong>'+num+'</strong><p>'+how+'</p></div>'+msTitle(t,ks)+'</section>').join('')+
   '<div class="ms-flanks">'+[rows[0],rows[3]].map(([t,p,how,l,b,h,num,ks])=>'<div class="ms-piece"><b>'+t+' · '+p+'</b><span>'+(l===0?'等量期指对冲，目标敞口接近零':'纪要样本持有 100% 股票，无期指对冲')+'</span>'+msTitle(t,ks)+'</div>').join('')+'</div></div>'
}
function msReuse(a){
 return m.lineage.words[4]+msBranch(3)+'<div class="ms-cols">'+a.reuse.map(([tag,t,s,p,ks])=>
   '<section class="ms-piece"><div class="ms-code">'+tag+'</div><h2>'+t+'</h2><p>'+s+'</p><div class="ms-foot"><span>'+p+'</span>'+msTitle(t,ks)+'</div></section>').join('')+'</div>'
}
function msJoin(a){
 return '<div class="ms-cols">'+a.join.map(([tag,t,s,ks])=>'<section class="ms-piece"><div class="ms-line"><b class="ms-code">'+tag+'</b>'+msTitle(tag,ks)+'</div><h2>'+t+'</h2><p>'+s+'</p></section>').join('')+'</div>'+
   msBranch(3,true)+m.lineage.words[5]+msTitle('配置原则',m.lineage.words[6])+'</div>'
}
function msDates(a){
 return '<div class="ms-dates">'+a.timeline.map(({name,events})=>
   '<section><div class="ms-time-name">'+esc(name)+'</div><div class="ms-events">'+events.map(([t,k,s,ks])=>
    '<button class="ms-piece" data-keys="'+esc(ks)+'" aria-label="'+esc(t+' '+s)+'的依据"><time>'+t+'</time><span aria-hidden="true"></span><small>'+k+'</small><b>'+s+' <i aria-hidden="true">↗</i></b></button>').join('')+'</div></section>').join('')+'</div>'
}
function msBoard(c){
 if(c.art==='factor46')return main46()
 if(['mix45','flow45'].includes(c.art))return screen45(c)
 if(c.art==='driver44')return make44(c)
 if(['matrix42','lens42'].includes(c.art))return lensBoard42(c)
 if(c.art==='examples')return '<figure class="board ms-board ms-examples" style="--n:'+m.lineage.examples.length+'">'+m.lineage.examples.map(t=>'<div class="ms-piece"><small>'+esc(t.lab)+'</small><button data-record="'+esc(t.id)+'">'+esc(t.title)+' ↗</button><span>'+esc(t.goal)+'</span></div>').join('')+'</figure>' 
 const fn={ranking:msRanking,map:msMap,fork:msFork,risk:msRisk,reuse:msReuse,join:msJoin,dates:msDates}[c.art]
 return '<figure class="board ms-board ms-'+c.art+'" aria-label="'+esc(c.tab)+'">'+fn(m.lineage)+'</figure>'
}
function msStage(c,stage,scene){
 stage.classList.add('ms-stage')
 if(m.lineage.generic)scene.dataset.general=''
 scene.dataset.art=c.art
 const copy=$('.copy',scene)
 const words=$('p.txt',copy)
 const phrases=c.body.match(/[^。]+。?/g)||[c.body];words.innerHTML=phrases.map(t=>'<span>'+esc(t)+'</span>').join('')
 const meta=$('.kicker',scene)
 meta.innerHTML='<span>'+esc(m.name)+'</span><i></i>'+esc(c.tab)
 const footer=document.createElement('div')
 footer.className='ms-caption'
 footer.append($('.note',copy),$('.cite',copy))
 scene.append(footer)
 if(c.art==='map')modelStage(footer,scene)
 if(c.art==='driver44')footer.insertAdjacentHTML('beforeend',opt44(m.risk44)+crossButton45('共同风险')+(m.fx46.case!=null&&m.fx46.chapter==null?'<button class="fx-action" data-window45="'+m.fx46.case+'">共同波动 ↗</button>':''))
 if(c.art==='factor46'){footer.innerHTML='';footer.hidden=true;$('.copy h1',scene).textContent=c.title;start46(scene)}
 if(['mix45','flow45'].includes(c.art)){footer.innerHTML='';footer.hidden=true;hook45(scene)}
 if(m.lineage.generic&&scene.offsetHeight>stage.clientHeight+1)scene.classList.add('snug')

}
function msMotion(scene,c){
 if(c.art==='factor46')return
 if(['mix45','flow45'].includes(c.art))return
 if(c.art==='driver44'){draw44(scene);return}
 const ease='cubic-bezier(.18,.78,.22,1)'
 const enter=(nodes,delay,step=64)=>nodes.forEach((el,i)=>el.animate([{transform:'translateY(11px)',opacity:0},{transform:'none',opacity:1}],{duration:450,delay:delay+i*step,easing:ease,fill:'backwards'}))
 if(['matrix42','lens42'].includes(c.art)){
  enter(all('.plate42',scene),65,88)
  all('.intro42 i',scene).forEach((el,i)=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:480,delay:130+i*80,easing:ease,fill:'backwards'}))
  enter(all('.desc42',scene),210,120)
 }
 const blend=c.art==='join'
 if(c.art==='ranking'){
  enter(all('.ms-quant',scene),110)
  enter(all('.ms-limits div',scene),280,85)
 }
 if(c.art==='map'){
  enter(all('.ms-basis',scene),55,120)
  enter(all('.ms-lane',scene),155,45)
  all('.ms-wires path',scene).forEach((q,i)=>q.animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:360,delay:75+i*54,fill:'backwards',easing:ease}))
 }
 enter(all('.ms-hub',scene),115)
 enter(all('.ms-piece',scene),blend?150:c.art==='dates'?105:265)
 enter(all('.ms-union',scene),530)
 all('.ms-link path',scene).forEach(el=>el.animate([{strokeDashoffset:blend?-1:1},{strokeDashoffset:0}],{duration:430,delay:blend?315:160,easing:ease,fill:'backwards'}))
 all('.ms-link circle',scene).forEach(el=>el.animate([{opacity:0},{opacity:1}],{duration:190,delay:blend?275:435,fill:'backwards'}))
 all('.ms-bar',scene).forEach((el,i)=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:630,delay:320+105*i,easing:ease,fill:'backwards'}))
}


function msMap(a,stage=true){
 const jump=(name,j)=>{
   if(a.generic){
    const index=a.groups.findIndex(g=>g.name===name)
    const attr=stage?'data-branch="'+index+'"':'data-route="'+index+'"'
    return '<button class="ms-jump" '+attr+' title="查看对应策略">'+esc(name)+'<i aria-hidden="true">›</i></button>'
   }
   const [key,tab]=a.targets[name],route=a.paths.find(p=>p.sid===m.lineage.words[7]+key)
   const attr=stage?'data-do="origin/'+m.b.findIndex(c=>c.tab===tab)+'"':'data-expand="'+esc(route.sid)+'"'
   return '<button class="ms-jump" '+attr+' title="'+esc(stage?'查看'+tab:'查看'+name+'的产品与设计')+'">'+esc(name)+'<i aria-hidden="true">›</i></button>'
 }
 const head='<div class="ms-columns"><span>策略起点</span><span>组合怎么变</span><span>策略分支</span><span>投资目标</span><span></span></div>'
 return '<div class="ms-tree">'+head+a.tree.map(({root,meaning,rows},j)=>{
   const lines=rows.map((t,i)=>{
     const y=100*(i+.5)/rows.length
     return '<path pathLength="1" d="M0 50 C52 50 42 '+y+' 96 '+y+'"/><circle cx="96" cy="'+y+'" r="2.4"/>'
   }).join('')
   const wires='<svg class="ms-wires" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">'+lines+'</svg>'
   return '<div class="ms-cluster"><div class="ms-basis"><b>'+esc(root)+'</b><span>'+esc(meaning)+'</span></div>'+wires+'<div class="ms-lanes">'+rows.map(([change,name,goal,ks])=>
      '<div class="ms-lane"><span>'+esc(change)+'</span>'+jump(name,j)+'<span>'+esc(goal)+'</span>'+msTitle(name,ks)+'</div>'
     ).join('')+'</div></div>'
 }).join('')+'</div>'
}


function msExtra(arr){
 if(!arr.length)return ''
 return '<div class="ms-extra"><b>材料中的其他分支与版本</b>'+arr.map(t=>
   '<div><strong>'+esc(t.label)+'</strong><span>'+esc(t.delta)+'，'+esc(t.goal)+'。</span>'+cite({title:t.label,keys:t.keys})+'</div>').join('')+'</div>'
}
function msRanking(a){
 const {count,title,base,strict,other}=a.ranking
 const params=strict.limits.map(([n,v,s])=>'<div><span>'+n+'</span><strong>'+v+(s?'<small> '+s+'</small>':'')+'</strong></div>').join('')
 const first='<div class="ms-quant"><div class="ms-code">'+title+'</div><h2>'+count+' <small>只</small></h2><p>'+base+'</p>'+msTitle('共同排序',m.lineage.words[8])+'</div>'
 const right='<div class="ms-limit-set"><section class="ms-piece"><div class="ms-line"><h2>'+strict.name+'</h2>'+msTitle(m.lineage.words[9],m.lineage.words[10])+'</div><div class="ms-limits">'+params+'</div></section>'+
    '<section class="ms-piece"><div class="ms-line"><h2>'+other.name+'</h2>'+msTitle(m.lineage.words[11],m.lineage.words[12])+'</div><p>'+other.body+'</p></section></div>'
 return first+'<svg class="ms-out" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 50H12C56 50 41 27 97 27"/><path d="M0 50H12C56 50 41 79 97 79"/></svg>'+right
}


// 所有线条表示推演步骤。数字只在有原始观察点的区间图中按比例绘制。

// 只遍历本次加载的管理人。每家拥有独立的证据、产品和图谱。

// 4.6 统计样本独立于定性情境与合同登记
function val46(r,n=2){return r==null?'—':(+r.toFixed(n)===0?0:r).toFixed(n).replace(/^-/, '−')}
function per46(z){return (z>0?'+':'')+val46(z*100)+'%'}
function fx46(id){return m.fx46.items.find(q=>q.series===id||q.id===id)}
function icon46(k,t){return itemButton(k,t+' ↗','fx-action')}
function observe46(id){
 const row=m.fx46.observations.find(v=>v.drivers.includes(id))
 return row?icon46(row.id,'核对'+row.title):''
}
function nav46(id){
 const z=fx46(id)
 return z?icon46(z.id,z.fit?'市场联动':'同日区间'):''
}
function from46(r,d){
 const list=m.fx46.items.filter(q=>q.pid===r.id||q.sid===r.id||q.drivers.includes(r.id))
 const cue=d.measures.find(q=>q.watch===r.id||q.drivers.includes(r.id))
 if(!list.length&&!cue)return ''
 return '<div class="links46">'+(cue?icon46(cue.id,'观察指标 · '+cue.title):'')+list.map(q=>icon46(q.id,q.short+(q.fit?' · 市场联动':' · 同日区间'))).join('')+'</div>'
}
function frame46(r,d){
 const drivers=r.drivers.map(k=>d.index.get(k))
 return '<div class="fxtext"><small>'+esc(r.label)+'</small><p>'+esc(r.body)+'</p><strong>核对材料</strong><p>'+esc(r.requires)+'</p><div class="links46">'+drivers.map(q=>icon46(q.id,q.short)).join('')+'</div></div>'
}
function note46(x){
 const f=x.fit,n=x.count
 if(!f)return n+' 个可用区间，逐月核对同期涨跌。'
 if(x.how==='登记参照')return n+' 期中有 '+f.beat+' 期产品收益高于'+x.kname+'价格指数。'
 if(x.role==='可转债')return '以'+x.kname+'观察转债市场。'+(x.dual?'股债联动另按两类市场分别估计。':'个券转股条款另查产品材料。')
 if(x.role==='债券与固收增强')return '综合债券指数反映债市整体变化，信用和利率敏感度需逐券评估。'
 if(x.role==='股票对冲')return '观察股票与对冲组合留下的市场联动，实际敞口需看持仓。'
 if(x.role==='期货及商品'||x.role==='套利及其他')return '这里衡量与A股的联动，品种方向和交易信号另查策略材料。'
 if(x.style)return '控制中证800后，与小盘相对大盘收益差的相关系数为 '+val46(x.style.r)+'。'
 if(x.dual)return '控制A股后，与中证综合债的相关系数为 '+val46(x.dual[1].r)+'。'
 return x.kname+'下跌的 '+f.neg+' 期中，样本同步下跌 '+f.neg2+' 期。'
}
function small46(){
 const xs=m.fx46.items.filter(o=>o.fit),c=m.fx46.chapter,ref=m.fx46.case
 const each=x=>'<section><div><strong>'+esc(x.short)+'</strong><small>'+esc(x.line)+'　·　'+x.begin+' 至 '+x.end+'</small></div><div><span>'+x.kname+' · '+x.count+' 期相关</span><b>'+val46(x.fit.r)+'</b></div><p>'+esc(note46(x))+'</p>'+icon46(x.id,'查看测算')+'</section>'
 return '<div class="tiles46">'+xs.map(each).join('')+'</div><div class="links46">'+(c!=null?'<button class="inline-action v44" data-do="origin/'+c+'">市场联动图解 ↗</button>':'')+(ref!=null?'<button class="fx-action" data-window45="'+ref+'">比较共同波动 ↗</button>':'')+'</div>'
}
function bars46(rows,label=''){
 return '<div class="meters46">'+(label?'<small>'+esc(label)+'</small>':'')+rows.map(([text,v])=>{
  const l=50+Math.min(0,v*50),w=Math.abs(v)*50
  return '<div><span>'+esc(text)+'</span><div class="meter46"><i style="left:'+l+'%;width:'+w+'%;background:'+(v>=0?'#1667d7':'#0b8d87')+';transform-origin:'+(v>=0?'left':'right')+'"></i></div><b>'+val46(v)+'</b></div>'
 }).join('')+'<div class="ticks46"><span></span><div><span>−1</span><span>0</span><span>+1</span></div><span></span></div></div>'
}
function compare46(p){
 const z=p.fx
 if(!z)return ''
 if(z.skip)return '<p class="caption45">'+esc(z.skip)+' 保留原始对照。</p>'
 const [x,y]=sample45(p)
 const steps=[['原始相关',z.before],['控制'+z.base,z.after]]
 if(z.size!=null)steps.push(['再控制规模风格',z.size])
 const after=z.size??z.after,diff=Math.abs(after)-Math.abs(z.before)
 const desc=Math.abs(diff)<.05?'调整前后，同步程度接近。':(diff<0?'控制后，剩余波动的相关程度减弱。':'控制后，剩余波动的相关程度增强。')
 return '<div class="adjust46"><strong>共同波动来自哪里</strong><p>'+p.dates[0]+' 至 '+p.dates.at(-1)+'　·　同一批 '+p.n+' 个区间</p>'+bars46(steps)+'<p>'+desc+'用同一组市场变量分别拟合两只产品，再对剩余收益计算相关系数。'+(z.size!=null?'规模风格取中证1000与沪深300的收益差。':'')+'</p>'+(z.split.length?'<p>最后一步分段复算　前 '+Math.floor(z.n/2)+' 期 '+val46(z.split[0])+'　后 '+Math.ceil(z.n/2)+' 期 '+val46(z.split[1])+'</p>':'')+'<div class="links46">'+icon46(fx46(x.id).id,'本家样本 · '+x.short)+'<button class="fx-action" data-other45="'+esc(p.peer)+'" data-point="'+esc('FX46-'+y.id)+'">对照样本 · '+esc(y.short)+' ↗</button></div></div>'
}
function primary46(x){
 const f=x.fit,idx=x.kname
 const sign=x.how==='登记参照'?'策略参照 · 价格指数':x.how==='同类市场'?'同类市场参照':'A股市场参照'
 return '<div class="summary46"><div class="pret46">'+x.begin+' 至 '+x.end+'　·　'+x.count+' 期</div><h4>'+esc(x.name)+'</h4><div class="hero46"><strong>'+val46(f.r)+'</strong><span>与'+idx+'的收益相关<br><small>'+sign+'</small></span></div><p>'+esc(note46(x))+'</p></div>'
}
function diagnostic46(x){
 const f=x.fit
 if(!f)return '<p>'+esc(x.body)+'</p>'
 const split=f.split.length
 const sensitivity=split?'<p>'+x.kname+'区间收益每增加 1 个百分点，样本拟合收益平均变化 '+val46(f.b)+' 个百分点。斜率描述历史敏感度。</p>':'<p>本次少于 24 期，仅观察同期涨跌。</p>'
 return '<section class="diag46"><strong>关系有多稳定</strong>'+sensitivity+
 (x.style?'<p>同时纳入中证800和规模风格后，市场斜率为 '+val46(x.style.marketB)+'，规模斜率为 '+val46(x.style.b)+'。每项斜率表示另一项不变时，该项收益变化 1 个百分点对应的拟合变化。</p>':'')+
 (split?bars46([['全段',f.r],['前 '+Math.floor(x.count/2)+' 期',f.split[0]],['后 '+Math.ceil(x.count/2)+' 期',f.split[1]]],'各段分别与'+x.kname+'计算收益相关'):'')+
 (f.loo.length?'<p>每次去掉一个月重算，相关系数在 '+val46(f.loo[0])+' 至 '+val46(f.loo[1])+' 之间。</p>':'')+'</section>'
}
function style46(x){
 const z=x.style,positive=z.r>0,split=z.split[0]*z.split[1]<0
 return '<div class="size46">'+bars46([['全段',z.r],['前 '+Math.floor(x.count/2)+' 期',z.split[0]],['后 '+Math.ceil(x.count/2)+' 期',z.split[1]]],'控制中证800后的规模风格相关')+'<p>'+ (split?'前后两段方向不同，风格关系随时间变化。':Math.abs(z.r)<.2?'全段线性相关程度较弱。':positive?'小盘相对走强时，样本扣除市场影响后的收益也倾向走强。':'大盘相对走强时，样本扣除市场影响后的收益倾向走强。')+'</p></div>'
}
function sector46(x,small=false){
 const table=x.sectors.map(v=>'<div class="srow46"><strong>'+v.label+'</strong>'+[v.r,...v.split].map(n=>'<span style="--fog:'+Math.min(1,Math.abs(n)+.045)+'" class="'+(n>0?'pos46':'neg46')+'">'+val46(n)+'</span>').join('')+'</div>').join('')
 return '<div class="sector46"><div class="srow46"><span>行业</span><span>全段</span><span>前段</span><span>后段</span></div>'+table+'</div>'
}
function dual46(x){
 return bars46(x.dual.map(t=>[t.label,t.r]),'控制另一类市场后的收益相关')+'<p>股市取中证800，债市取中证综合债。分别看两边独立的线性关系。</p>'
}
function matrix46(x){
 return '<section class="diag46"><strong>行业联动</strong><p>控制市场和规模后，对比样本与各行业相对中证800的涨跌。蓝色表示同向，绿色表示反向。前 '+Math.floor(x.count/2)+' 期与后 '+Math.ceil(x.count/2)+' 期分别估计。</p>'+sector46(x)+'<p>行业按固定顺序列出。持仓权重需从同日持仓表核对。</p></section>'
}
function detail46(x){
 const q=x.rows,style=x.style
 const table=q?'<details class="table45"><summary>逐月核对 · '+x.count+' 个有效区间</summary><div class="scroll46"><table><thead><tr><th>区间</th><th>产品</th><th>'+x.kname+'</th>'+(x.key!=='000906'?'<th>中证800</th>':'')+(style?'<th>小盘减大盘</th>':'')+'</tr></thead><tbody>'+q.map(v=>'<tr><td>'+v[0]+' 至 '+v[1]+'</td><td>'+per46(v[2])+'</td><td>'+per46(v[3])+'</td>'+(x.key!=='000906'?'<td>'+per46(v[4])+'</td>':'')+(style?'<td>'+per46(v[5])+'</td>':'')+'</tr>').join('')+'</tbody></table></div></details>':''
 const sample=m.samples.find(o=>o.id===x.series)
 return '<div class="full46">'+(x.fit?primary46(x):'')+diagnostic46(x)+
 (style?'<section class="diag46"><strong>大小盘风格</strong><p>小盘相对大盘的变化取中证1000减沪深300的区间收益。让两边先扣除中证800的线性影响，再比较剩余波动。</p>'+style46(x)+'</section>':'')+
 (x.dual?'<section class="diag46"><strong>股债联动</strong>'+dual46(x)+'</section>':'')+
 (x.sectors.length?matrix46(x):'')+table+
 '<details class="table45"><summary>数据与计算方法</summary><p>'+esc(sample.source.name)+' · 复权净值。中证指数有限公司 · '+x.kname+'（'+x.key+'）'+(style?'、中证800、沪深300和中证1000':'')+(x.sectors.length?'、中证行业系列（金融与地产合并）':'')+(x.dual?'、中证800与中证综合债':'')+'。</p><p>在样本最后一个有月末观测的月份向前取最多 60 个月。每月最后七个自然日内取末次净值，只用相邻两个月且两端都有同日行情的简单收益。'+(x.breaks?'本段存在 '+x.breaks+' 处间断，未跨缺月计算。':'')+'各样本起止日期可以不同。</p><p>12 期起给出皮尔逊相关系数。24 期起按样本顺序分段，并按策略计算偏相关。行业观察至少 36 期。控制变量使用带截距的最小二乘拟合，保留残差。收益相关描述样本同期关系，实际风险来源需结合持仓、交易和成本。</p></details>'+
 '<div class="links46">'+icon46(x.series,'历史净值')+icon46(x.pid,'对应产品')+icon46(x.sid,'登记策略')+(x.benchFact?icon46(x.benchFact,'策略参照依据'):'')+x.drivers.map((k,i)=>icon46(k,'风险路径'+(x.drivers.length>1?' '+(i+1):''))).join('')+'</div></div>'
}
function monthly46(x){
 const w=x.rows
 if(!w)return bars46([['全段',x.fit.r],...(x.fit.split.length?[['前段',x.fit.split[0]],['后段',x.fit.split[1]]]:[]),['去一个月 · 低',x.fit.loo[0]],['去一个月 · 高',x.fit.loo[1]]],'收益相关与单月影响范围')
 const peak=Math.max(.002,Math.max(...w.flatMap(v=>[Math.abs(v[2]),Math.abs(v[3])]))),unit=peak<.05?.005:peak<.14?.02:.05
 const l=Math.ceil(peak/unit)*unit,step=528/w.length,width=Math.min(13,step*.4)
 let svg='<rect id="month-mark" x="64" y="10" height="230" width="'+step+'" fill="#126aec" opacity=".07" rx="3"/>'
 for(const j of [-1,-.5,0,.5,1]){
   const y=125-j*108
   svg+='<line x1="64" x2="592" y1="'+y+'" y2="'+y+'" stroke="'+(j?'#cfdfeF':'#8faac8')+'" stroke-width="'+(j?1:1.3)+'" '+(j?'stroke-dasharray="3 4"':'')+'/><text x="58" y="'+(y+5)+'" text-anchor="end">'+ +(l*100*j).toFixed(2)+'%</text>'
 }
 w.forEach((r,i)=>{
   const x=64+step*(i+.5)
   ;[r[2],r[3]].forEach((n,k)=>{
     const h=Math.abs(n)*108/l
     svg+='<rect class="column46" x="'+(x+(k?.4:-width-.4))+'" y="'+(125-(n>0?h:0))+'" height="'+h+'" width="'+width+'" rx="'+Math.min(1.7,h/2)+'" fill="'+(k?'#0c938c':'#1166d3')+'" style="transform-origin:'+x+'px 125px;--lag:'+Math.round(340*i/w.length)+'ms"/>'
   })
   if(i===0||i===w.length-1||(i%Math.ceil(w.length/5)===0&&w.length-1-i>=w.length/8))svg+='<text x="'+x+'" y="261" text-anchor="middle">'+r[1].slice(2,7)+'</text>'
 })
 return '<div class="monthly46" data-series46="'+esc(x.series)+'" tabindex="0" aria-label="逐月收益，左右方向键切换"><div class="leg46"><span>产品</span><span>'+x.kname+'</span></div><svg viewBox="0 0 620 273" role="img" aria-label="同一月份内产品与指数的收益">'+svg+'</svg><div class="pick46" aria-live="polite"></div></div>'
}
function start46(box){
 const el=$('.monthly46',box)
 if(!el)return
 const x=fx46(el.dataset.series46),w=x.rows,svg=$('svg',el),rect=$('#month-mark',el),label=$('.pick46',el)
 let i=0
 const draw=j=>{
  i=Math.max(0,Math.min(w.length-1,j));const t=w[i]
  rect.setAttribute('x',64+528*i/w.length)
  label.innerHTML='<span>'+t[0]+' 至 '+t[1]+'</span><b>产品 '+per46(t[2])+'</b><b>'+x.kname+' '+per46(t[3])+'</b>'
 }
 const point=e=>{const t=svg.getScreenCTM();if(t)draw(Math.floor((new DOMPoint(e.clientX,e.clientY).matrixTransform(t.inverse()).x-64)*w.length/528))}
 svg.onpointerdown=svg.onpointermove=point
 el.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();e.stopPropagation();draw(i+(e.key==='ArrowRight'?1:-1))}}
 draw(w.length-1)
}
function fxBoard(x,tab='r'){
 const opts=[['r',x.rows?'同期收益':'期间稳定性']]
 if(x.style)opts.push(['sz','大小盘'])
 if(x.sectors.length)opts.push(['ind','行业'])
 if(x.dual)opts.push(['dual','股债'])
 const labels={
   r:[x.topic,x.explain],
   sz:['小盘相对走强时，组合怎样变化','用中证1000减沪深300的收益差表示大小盘风格，再控制中证800的影响。'],
   ind:['行业涨跌，哪些与组合更同步','扣除市场和规模影响后，比较各行业相对中证800的涨跌。'],
   dual:['控制另一类资产后，股债各有多大联系','分别观察组合和中证800、中证综合债的收益相关。']
 }
 const info=labels[tab]
 const nav='<div class="fx-nav">'+(m.fx46.items.filter(z=>z.fit).length>1?'<select data-switch46 aria-label="市场联动样本">'+m.fx46.items.filter(z=>z.fit).map(z=>'<option value="'+esc(z.id)+'" '+(x===z?'selected':'')+'>'+esc(z.short)+'</option>').join('')+'</select>':'')+(opts.length>1?'<div>'+opts.map(([k,t])=>'<button data-fxview="'+k+'" aria-pressed="'+(tab===k)+'">'+t+'</button>').join('')+'</div>':'')+'</div>'
 let left=primary46(x)
 if(tab==='ind')left='<div class="summary46"><div class="pret46">'+x.begin+' 至 '+x.end+'　·　'+x.count+' 期</div><h4>'+esc(x.name)+'</h4><p>前 '+Math.floor(x.count/2)+' 期与后 '+Math.ceil(x.count/2)+' 期分别计算。颜色越深，相关程度越强。</p><div class="leg46"><span>同向</span><span>反向</span></div><p>行业联动提供查证方向，实际持仓权重需看持仓表。</p></div>'
 if(tab==='sz'||tab==='dual')left='<div class="summary46"><div class="pret46">'+x.begin+' 至 '+x.end+'　·　'+x.count+' 期</div><h4>'+esc(x.name)+'</h4><div class="hero46"><strong>'+val46(x.market.r)+'</strong><span>与中证800<br>原始相关</span></div><p>两组收益分别扣除与控制变量共同变动的部分。</p></div>'
 const right=tab==='ind'?sector46(x):tab==='sz'?style46(x):tab==='dual'?dual46(x):monthly46(x)
 const other=m.bridge45.pairs.findIndex(p=>p.x===x.series&&p.fx?.after!=null)
 return '<div class="fx-inside" data-which46="'+esc(x.id)+'" data-view46="'+tab+'" data-title="'+esc(info[0])+'" data-subtitle="'+esc(info[1])+'"><div class="fx-help">'+esc(info[1])+'</div>'+nav+'<div class="grid46">'+left+'<div class="graphic46">'+right+'</div></div><div class="links46">'+icon46(x.id,'区间与方法')+(other>=0?'<button class="fx-action" data-window45="'+other+'">比较共同波动 ↗</button>':'')+'</div></div>'
}
function refresh46(box,x,tab){
 const f=$('.fx-inside',box)
 f.outerHTML=fxBoard(x,tab);const el=$('.fx-inside',box)
 const scene=box.closest('.scene')
 if(scene){$('.copy h1',scene).textContent=el.dataset.title;$('.copy p.txt',scene).textContent=el.dataset.subtitle}
 start46(box)
}
function open46(x){
 if(!x.fit)return explore(x.id)
 stack=[]
 openDialog(m.name+' · 市场联动','<div class="fx-board">'+fxBoard(x)+'</div>','wide')
 start46(modal)
}
document.addEventListener('click',e=>{
 const el=e.target.closest?.('[data-fxview],[data-op46]')
 if(!el)return
 const fx=el.dataset
 if(fx.op46){open46(fx46(fx.op46));return}
 const box=el.closest('.fx-board')
 refresh46(box,fx46($('.fx-inside',box).dataset.which46),fx.fxview)
})
document.addEventListener('change',e=>{
 if(e.target.matches('[data-switch46]'))refresh46(e.target.closest('.fx-board'),fx46(e.target.value),'r')
})
function run46(x){
 return x?'<button type="button" class="fx-action" data-op46="'+esc(x.id)+'">市场联动 ↗</button>':''
}
function main46(){return '<figure class="board ms-board fx-board">'+fxBoard(m.fx46.items[0])+'</figure>'}

function by45(slug){return data.find(y=>y.slug===slug)}
function group45(d){return m.bridge45.groups[d]}
function opposite45(id,t){
 const a=group45(id),b=t?.bridge45.groups[id]
 return b&&(id!=='COMMON45-42'||a.ways.some(v=>b.ways.some(u=>u.source!==v.source)))
}
function common45(){return m.bridge45.pairs[0]?.groups[0]||Object.keys(m.bridge45.groups).find(id=>data.some(y=>y!==m&&opposite45(id,y)))||Object.keys(m.bridge45.groups)[0]}
function crossButton45(t,id=common45()){return '<button type="button" class="cite action45" data-record="'+esc(id)+'">'+esc(t)+' ↗</button>'}
function buttons45(){
 return '<div class="links45">'+crossButton45('跨管理人看共同风险')+(m.bridge45.clues.length?'<button class="action45" data-cues45>产品补证 ↗</button>':'')+'</div>'
}
function cross45(r,d){
 if(r.kind==='common')return crossButton45('跨管理人观察',r.id)
 const id=d.bridges.find(y=>y.local===(r.watchId||r.id))?.id
 if(!id)return ''
 const count=data.filter(y=>y!==m&&opposite45(id,y)).length
 return count?'<div class="frame43 neighbor45"><small>同类风险 · '+esc(group45(id).label)+'</small>'+crossButton45('查看其他 '+count+' 家的对应策略',id)+'</div>':''
}
function clue45(r,d){
 const items=[...d.clues,...d.observed].filter(z=>z.pid===r.id)
 return items.map(z=>'<div class="frame43"><small>'+esc(z.scope||'主产品年报')+'</small><p>'+esc(z.body)+'</p>'+itemButton(z.id,z.kind==='annual'?'查看分项 ↗':'材料与核对项 ↗','link42')+'</div>').join('')
}
function menu45(label,id,opts,sel){
 return '<label class="menu45"><small>'+esc(label)+'</small><select data-pick45="'+id+'" aria-label="'+esc(label)+'">'+opts.map(([k,v])=>'<option '+(String(sel)===String(k)?'selected ':'')+'value="'+esc(k)+'">'+esc(v)+'</option>').join('')+'</select></label>'
}
function sample45(p){
 const y=by45(p.peer)
 return [m.samples.find(o=>o.id===p.x),y.samples.find(o=>o.id===p.y),y]
}
function money45(z){
 if(z&&Math.abs(z)<10000)return z<0?'−<0.01':'+<0.01'
 return (z>0?'+':'')+(z/1000000).toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2})
}
function rate45(r){return (r>0?'+':'')+(100*r).toFixed(2)+'%'}
function glance45(kind){
 const b=m.bridge45,idx=b[kind],jump=(id,label)=>idx===undefined?crossButton45(label,id):'<button class="inline-action v44" data-do="origin/'+idx+'">'+label+' ↗</button>'
 if(kind==='flow45'){
    const r=b.annual[0],top=Object.entries(r.values).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0]
    return '<div class="peek45"><b>'+esc(r.name)+'</b><p>'+r.begin+' 至 '+r.end+'，投资收益合计 '+money45(r.total)+' 万元。其中金额绝对值最大的一项是'+top[0]+'收益，金额 '+money45(top[1])+' 万元。</p>'+jump(r.id,'图解年报分项')+'</div>'
 }
 const p=b.pairs[0],[x,y,peer]=sample45(p)
 return '<div class="peek45"><b>'+esc(x.short)+'　/　'+esc(y.short)+'</b><p>'+p.dates[0]+' 至 '+p.dates.at(-1)+'，'+p.n+' 个同期区间里有 '+p.down+' 次同时下跌，'+p.other+' 次涨跌相反。区间收益相关系数为 '+p.corr.toFixed(2)+'。</p>'+jump(p.groups[0],'查看同期净值')+'</div>'
}
function movements45(p){
 const [x,y]=sample45(p),a=new Map(x.points),b=new Map(y.points)
 return p.dates.slice(1).map((d,i)=>({l:p.dates[i],r:d,x:a.get(d)/a.get(p.dates[i])-1,y:b.get(d)/b.get(p.dates[i])-1}))
}
function scatter45(p){
 const v=movements45(p),max=Math.max(.01,Math.ceil(100*Math.max(...v.flatMap(t=>[Math.abs(t.x),Math.abs(t.y)])))/100)
 const coord=(n)=>n*115/max
 const dots=v.map((u,i)=>'<circle fill="'+(u.x<0&&u.y<0?'#c77313':u.x*u.y<0?'#107e89':'#1b63e3')+'" stroke="#fff" stroke-width="1.25" fill-opacity=".88" data-idx="'+i+'" cx="'+(211+coord(u.x))+'" cy="'+(134-coord(u.y))+'" r="5.2"/>').join('')
 const maxLabel=(max*100).toFixed(0)+'%'
 return '<div class="scatter45"><svg viewBox="0 0 422 280" role="img" aria-label="横轴是第一只产品区间收益，纵轴是第二只。左下角两者同时下跌。"><rect x="96" y="134" width="115" height="115" fill="#fff1d6"/><rect x="211" y="19" width="115" height="115" fill="#e4efff"/><g stroke="#b5cce6" fill="none"><rect x="96" y="19" width="230" height="230"/><path d="M96 134H326 M211 19V249" stroke="#8daaca"/><path d="M96 76.5H326 M96 191.5H326 M153.5 19V249 M268.5 19V249" stroke-dasharray="2 4" opacity=".7"/></g><g font-size="12" fill="#426287"><text x="15" y="34">一跌一涨</text><text x="15" y="245" fill="#955609">同时下跌</text><text x="342" y="34" fill="#155ec3">同时上涨</text><text x="342" y="245">一涨一跌</text><text x="211" y="13" text-anchor="middle">+'+maxLabel+'</text><text x="211" y="266" text-anchor="middle">−'+maxLabel+'</text><text x="90" y="138" text-anchor="end">−'+maxLabel+'</text><text x="332" y="138">+'+maxLabel+'</text></g>'+dots+'<circle class="ring45" r="8" fill="none" stroke="#0a355d" stroke-width="1.6"/></svg><div class="hover45" tabindex="0" aria-label="用左右方向键逐个核对日期"></div></div>'
}
function sampleOption45(p){const [x,y,peer]=sample45(p);return (p.groups.includes('COMMON45-42')?'跨策略　':'')+x.short+' × '+peer.name+' '+y.short+' · '+p.n+' 期'}
function article45(num,modalView=false,focus=''){
 const p=m.bridge45.pairs[num],[x,y,peer]=sample45(p),g=group45(focus||p.groups[0])
 const trim=t=>t.replace(/私募证券投资基金/g,'').replace(/量化私募投资基金/g,'')
 const dual=p.early!=null&&p.late!=null
 const legend='<div class="legend45"><div><i>横</i>'+esc(trim(x.name))+'</div><div><i>纵</i>'+esc(trim(y.name))+'</div></div>'
 return '<div class="grid45 paired45" data-series="'+num+'"><div class="left45"><div class="eyebrow45">'+esc(g.label)+'　·　'+p.dates[0]+' 至 '+p.dates.at(-1)+'</div>'+legend+'<div class="metrics45"><span><b>'+p.corr.toFixed(2)+'</b>收益相关系数</span><span><b>'+p.down+'<em> / '+p.n+'</em></b>同时下跌</span><span><b>'+p.other+'</b>涨跌相反</span></div>'+(dual?'<p class="half45">分段相关系数　前 '+Math.floor(p.n/2)+' 期 <b>'+p.early.toFixed(2)+'</b>　后 '+Math.ceil(p.n/2)+' 期 <b>'+p.late.toFixed(2)+'</b></p>':'')+'<p class="caption45">'+(g.tag==='股'?'两只产品通过不同交易安排承担股票方向风险，净敞口取决于当期仓位与对冲。':(g.tag==='指'&&/商品|黄金/.test(x.name+y.name))?'基准涉及不同资产。比较的是各自跟随基准的风险，标的与方向可能不同。':'两边月末观测日相同。收益走势的相似程度会随区间变化，持仓重合需另查明细。')+'</p></div>'+scatter45(p)+'</div>'
}
function details45(num){
 const p=m.bridge45.pairs[num],[x,y,t]=sample45(p)
 const rows=movements45(p).map(v=>'<tr><td>'+v.l+' 至 '+v.r+'</td><td>'+rate45(v.x)+'</td><td>'+rate45(v.y)+'</td></tr>').join('')
 return '<details class="table45"><summary>核对 '+p.n+' 个区间与计算方法</summary><p>各自取每月最后七天内末次复权净值，日期须完全相同。选择最长的连续重叠区间，等长时选较近期的一段。至少 12 个区间，按相邻端点涨跌计算皮尔逊相关系数。涨跌相反只统计一正一负。</p><table><thead><tr><th>起止日</th><th>横轴</th><th>纵轴</th></tr></thead><tbody>'+rows+'</tbody></table></details>'
}
function crossPanel45(id,slug='',chosen=-1){
 const kit=m.bridge45,g=group45(id)
 if(!g)return ''
 const options=Object.entries(kit.groups).map(([i,v])=>[i,v.label])
 const allPairs=kit.pairs.map((p,i)=>[p,i]).filter(([p])=>p.groups.includes(id))
 const peers=data.filter(x=>x!==m&&opposite45(id,x))
 const lead=allPairs[0]?.[0].peer
 const y=peers.find(t=>t.slug===slug)||peers.find(t=>t.slug===lead)||peers[0]
 const select=menu45('风险情境','factor',options,id)
 if(!y)return '<div class="common45">'+select+'<p>当前范围只有'+esc(m.name)+'收录了这类情境。</p>'+itemButton(g.local,'查看本家策略 ↗','link42')+'</div>'
 const lines=allPairs.filter(([p])=>p.peer===y.slug)
 const num=lines.find(([p,i])=>chosen===i)?.[1]??lines[0]?.[1]
 const groups=peers.map(x=>[x.slug,x.name+(allPairs.some(([p])=>p.peer===x.slug)?' · 可比净值':'')])
 const path=t=>{
   const sub=t.bridge45.groups[id]
   const link=(k,label)=>t===m?itemButton(k,label,'action45'):'<button class="action45" data-other45="'+esc(t.slug)+'" data-point="'+esc(k)+'">'+esc(label)+'</button>'
   const here=num===undefined?null:kit.pairs[num][t===m?'x':'y']
   const other=(t===m?y:m).bridge45.groups[id]
   const ways=here?sub.ways.filter(x=>x.samples.includes(here)):sub.ways.filter(x=>id!=='COMMON45-42'||other.ways.some(z=>z.source!==x.source))
   const research=[...new Set(ways.flatMap(x=>x.research))].join('、')
   return '<section><small>'+esc(t.name)+(research?'　·　'+esc(research):'')+'</small>'+ways.map(a=>'<div>'+link(a.id,a.short+' ↗')+'<p>'+esc(a.action)+'</p></div>').join('')+'</section>'
 }
 return '<div class="common45" data-hub="'+id+'" data-peer="'+esc(y.slug)+'"><div class="menus45">'+select+menu45('对照管理人','peer',groups,y.slug)+'</div><div class="paths45">'+path(m)+path(y)+'</div><div class="readout45"><b>'+esc(g.label)+'</b>　'+esc(g.body)+' <span>核对　'+esc(g.watch)+'</span></div>'+
 (num!==undefined?((lines.length>1?menu45('净值组合','combo',lines.map(([p,i])=>[i,sampleOption45(p)]),num):'')+article45(num,true,id)+compare46(kit.pairs[num])+details45(num)):'<p class="caption45">这两条策略缺少连续 12 个可比区间或对应净值，当前按材料比较交易机制。</p>')+'</div>'
}
function annual45(r,compact=false){
 const vals=Object.entries(r.values).filter(([k,x])=>x).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
 const max=Math.max(...vals.map(q=>Math.abs(q[1])))
 const rows=vals.map(([k,y])=>'<div class="barrow45"><span>'+esc(k)+'</span><div><i class="'+(y>0?'plus45':'minus45')+'" style="width:'+Math.abs(y)*50/max+'%"></i></div><strong>'+money45(y)+'</strong></div>').join('')
 return '<div class="grid45 annual45"><div class="left45"><small>'+r.begin+' 至 '+r.end+'　·　万元</small><b class="account45">'+esc(r.name)+'</b><div class="metrics45"><span><b>'+money45(r.total)+'</b>投资收益合计</span></div><p class="half45">另列公允价值变动收益 <b>'+money45(r.fair)+'</b></p><p class="caption45">利润表按主产品列示。金额受资金规模影响，单项盈亏还需结合其他科目解读。</p></div><div class="ledger45"><small>投资收益分项　·　非零金额</small>'+rows+'<small>负值在左，正值在右　·　按元核算后取整至百元</small></div></div>'
}
function clueDetail45(r,d){
 return '<div class="cue45"><small>'+esc(r.scope)+'</small><h4>'+esc(r.sub)+'</h4><p>'+esc(r.body)+'</p><div class="frame43"><b>'+esc(r.ex)+'</b><p>待核材料　'+esc(r.check)+'</p></div>'+
 r.direct.map(([src,i,j,k])=>'<p>'+esc(k)+'</p>'+refLine(src,d,i,'L'+i+'–'+j)).join('')+
 r.proof.map(k=>itemButton(k,'查看对应资料 ↗','link42')).join(' ')+itemButton(r.pid,'查看产品 ↗','link42')+'</div>'
}
function resume45(row,where){
 if(row.kind==='common'&&where.startsWith('pair:')){
   const [,peer,combo]=where.split(':')
   if(opposite45(row.id,by45(peer))){
     const i=combo?m.bridge45.pairs.findIndex(p=>p.peer===peer&&p.groups.includes(row.id)&&p.x+'~'+p.y===combo):-1
     swap45(row.id,peer,i)
     return
   }
 }
 hook45(modal)
}
function detail45(r,d,base){
 if(r.kind==='common')return base+crossPanel45(r.id)
 if(r.kind==='annual')return base+annual45(r)+refLine(r.s,d,r.l1,'L'+r.l1+'–'+r.l2)+(r.pid?itemButton(r.pid,'产品资料 ↗','link42'):'')
 return base+clueDetail45(r,d)
}
function screen45(c){
 const kit=m.bridge45
 const pair=c.art==='mix45',rs=pair?kit.pairs:kit.annual
 let menu=rs.length>1?menu45(pair?'对照样本':'年报样本','stage',rs.map((p,i)=>[i,pair?sampleOption45(p):p.name]),0):''
 if(pair&&rs.some(p=>p.groups.includes('COMMON45-42'))&&rs.some(p=>!p.groups.includes('COMMON45-42'))){
   menu='<div class="switch45"><select data-pick45="subset" aria-label="对照范围"><option value="all">全部样本</option><option value="within">同类情境</option><option value="different">跨策略 · 股市回落</option></select>'+menu.replace('<small>对照样本</small>','')+'</div>'
 }
 return '<figure class="board ms-board extra45" data-kind="'+c.art+'">'+menu+'<div class="content45">'+page45(c.art,0)+'</div></figure>'
}
function page45(kind,i){
 const kit=m.bridge45
 if(kind==='flow45')return annual45(kit.annual[i],true)+itemButton(kit.annual[i].id,'核对年报 ↗','action45')
 const p=kit.pairs[i]
 return article45(i)+'<button type="button" class="action45" data-window45="'+i+'">策略路径与共同波动 ↗</button>'
}
function hook45(box){
 const root=$('.paired45',box)
 if(root){
    const p=m.bridge45.pairs[+root.dataset.series],v=movements45(p)
    const canvas=$('.scatter45 svg',root),points=all('[data-idx]',canvas),ring=$('.ring45',canvas),label=$('.hover45',root)
    let current=0
    const mark=i=>{
       current=Math.max(0,Math.min(v.length-1,i))
       const c=points[current],r=v[current]
       for(const a of ['cx','cy'])ring.setAttribute(a,c.getAttribute(a))
       label.innerHTML=r.l+' — '+r.r+'　<b>横 '+rate45(r.x)+'</b>　<b>纵 '+rate45(r.y)+'</b>'
    }
    const hover=e=>{
       const loc=new DOMPoint(e.clientX,e.clientY).matrixTransform(canvas.getScreenCTM().inverse())
       const dist=points.map(c=>Math.hypot(c.cx.baseVal.value-loc.x,c.cy.baseVal.value-loc.y))
       mark(dist.indexOf(Math.min(...dist)))
    }
    canvas.addEventListener('pointermove',hover);canvas.addEventListener('pointerdown',hover)
    label.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.stopPropagation();e.preventDefault();mark(current+(e.key==='ArrowRight'?1:-1))}})
    mark(v.length-1)
    if(motion())points.forEach((pt,i)=>pt.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:370,delay:360*i/v.length,fill:'backwards'}))
 }
 if(motion())all('.barrow45 i',box).forEach((node,i)=>node.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:620,delay:i*66,fill:'backwards',easing:'cubic-bezier(.16,.8,.2,1)'}))
}
function swap45(id,slug,ix){
 const host=$('.common45',modal)
 if(!host)return
 host.outerHTML=crossPanel45(id,slug,ix)
 $('dialog h3>span').lastChild.textContent=group45(id).label+' · 跨管理人观察'
 const rel=$('.rel-bar',modal);if(rel){const a=$('[data-edges]',rel);if(a)a.dataset.edges=id}
 if(stack.length){
   const w=$('.common45',modal),p=m.bridge45.pairs[+$('.paired45',w)?.dataset.series]
   stack.at(-1).id=id
   stack.at(-1).where='pair:'+w.dataset.peer+ (p?':'+p.x+'~'+p.y:'')
 }
 hook45(modal)
}
document.addEventListener('change',e=>{
 const x=e.target,pick=x.dataset.pick45;if(!pick)return
 if(pick==='subset'){
    const card=x.closest('.extra45'),sel=$('select[data-pick45="stage"]',card)
    const opts=m.bridge45.pairs.map((p,i)=>[i,p]).filter(([i,p])=>x.value==='all'||p.groups.includes('COMMON45-42')===(x.value==='different'))
    sel.replaceChildren(...opts.map(([i,p])=>new Option(sampleOption45(p),String(i))))
    sel.dispatchEvent(new Event('change',{bubbles:true}));return
 }
 if(pick==='stage'){
    const card=x.closest('.extra45'),host=$('.content45',card)
    host.innerHTML=page45(card.dataset.kind,+x.value)
    const kit=m.bridge45,fields=kit.annual[+x.value]?.values,kind=card.dataset.kind
    const t=kind==='mix45'?(kit.pairs[+x.value].groups.includes('COMMON45-42')?'策略不同，股市风险在哪相遇':'同类风险，涨跌有多同步'):fields['股票']*fields['衍生工具']<0?'股票与衍生工具，一正一负':'投资收益由哪些项目构成'
    $('.copy h1',card.closest('.scene')).innerHTML=headline(t)
    hook45(host);return
 }
 const ds=x.closest('.common45').dataset
 swap45(pick==='factor'?x.value:ds.hub,pick==='factor'?'':pick==='peer'?x.value:ds.peer,pick==='combo'?+x.value:-1)
})
document.addEventListener('click',async e=>{
 const btn=e.target.closest?.('[data-other45],[data-window45],[data-cues45]');if(!btn)return
 if(btn.hasAttribute('data-cues45')){
    const slug=m.slug,d=await packet(slug);if(slug!==m.slug)return
    openDialog(m.name+' · 产品补证',d.clues.map(r=>'<p>'+itemButton(r.id,r.title,'action45')+'</p>').join(''),'wide');return
 }
 if(btn.dataset.other45){
    go(btn.dataset.other45,'a',0,0,false);await explore(btn.dataset.point);return
 }
 const i=+btn.dataset.window45,p=m.bridge45.pairs[i],key=p.groups[0]
 await explore(key)
 if(modal.open)swap45(key,p.peer,i)
})

function route44(x){
 return '<button class="link42" data-record="'+esc(x.target)+'">风险分析 ↗</button>'
}
function sub44(q){
 const c=m.risk44
 return '<div class="brief44">'+c.pair.map((x,i)=>'<div><span>'+esc(x.lab)+'</span><section><b>'+esc(x.move)+'</b><p>'+esc(x.when+'，'+x.then+'。')+'</p></section>'+ '<aside class="read46">'+route44(x)+observe46(x.target)+'</aside></div>').join('')+'</div><button class="inline-action v44" data-do="origin/'+c.chapter+'">看风险图解 ↗</button>'
}
function detail44(r,d,base){
 const to=(id,l)=>itemButton(id,l||d.index.get(id)?.title||'完整资料','link42')
 const graph=(id)=>'<button class="link42" data-edges="'+esc(id)+'">图谱关系 ↗</button>'
 if(r.kind==='risk')return base+'<div class="frame43"><b>'+esc(r.body)+'</b><p>核对指标　'+esc(r.watch)+'</p></div><h4>关联机制</h4>'+r.paths.map(z=>'<p>'+to(z)+'</p>').join('')
 const source=r.proof.filter(k=>!r.sids.includes(k)).map(k=>{
  const z=d.index.get(k)
  return '<div class="facet42"><small>'+esc(z.kind==='fact'?'台账摘录':'策略登记')+'</small><p>'+esc(humanBody(z,d).split(' 原始摘录：')[0].slice(0,235))+'</p>'+to(k,'查看完整资料 ↗')+'</div>'
 }).join('')
 return base+'<div class="scope44">'+(r.methods.length?'<div><small>研究方向</small>'+r.methods.map(id=>to(id)).join('')+'</div>':'')+
 '<div><small>'+esc(r.scope)+'</small><b>'+esc(r.action)+'</b>'+(r.only?to(r.only):r.sids.map(k=>to(k)).join(''))+'</div></div>'+
 '<div class="frame43"><small>风险情境推演</small><b>'+esc(r.when)+'</b><p>'+esc(r.then)+'。</p><small>归因需核对</small><p>'+esc(r.watch)+'</p>'+to(r.watchId,'查看同类风险 ↗')+graph(r.watchId)+'</div>'+
 (source?'<details class="rel-fold"><summary>设计依据</summary>'+source+'</details>':'')
}
function related44(r,d){
 const ids=[...(m.risk44.only[r.id]||[]),...(m.risk44.byline[r.props?.primary_strategy_line_id||r.id]||[])]
 const rows=ids.map(k=>d.index.get(k)).filter(Boolean)
 if(!rows.length)return ''
 const ns=m.risk44.windows.filter(p=>p.pid===r.id)
 return '<section class="frame43 trace44"><small>'+(r.kind==='strategy'?'风险来源':'对应策略 · 风险情境')+'</small>'+rows.map((x,i)=>'<div><b>'+esc(x.label)+'</b><p>'+esc(x.when+'，'+x.then+'。')+'</p>'+itemButton(x.id,'查看机制与依据 ↗','link42')+'<button class="link42" data-edges="'+esc(x.id)+'">图谱关系 ↗</button></div>').join('')+
 ns.map(w=>'<button type="button" class="link42" data-window44="'+w.i+'">回撤区间 · '+esc(w.short)+' ↗</button>').join('')+'</section>'
}
function make44(c){
 const r=m.risk44
 const waves='<svg class="strand44" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">'+Array.from({length:7},(_,i)=>'<path pathLength="1" d="M0 '+(22+i*3.3)+' C36 '+(22+i*3.3)+' 53 32 95 32"/>').join('')+'<circle cx="95" cy="32" r="2.8"/></svg>'
 return '<figure class="board ms-board circuit44"><div class="head44"><span>组合设计</span><span>情境变化</span><span>可能影响</span></div>'+
 r.pair.map((x,i)=>'<div class="way44"><div class="start44"><strong>'+esc(x.lab)+'</strong><p>'+esc(x.move)+'</p>'+cite({title:x.lab,keys:x.keys})+'</div>'+waves+
 '<section class="cause44"><span>'+esc(x.label)+'</span><b>'+esc(x.when)+'</b></section><svg class="end44" viewBox="0 0 88 24" aria-hidden="true"><path pathLength="1" d="M2 12 H84 M76 6 L84 12 L76 18"/></svg><div class="effect44"><b>'+esc(x.then)+'</b><small>观察　'+esc(x.watch)+'</small></div></div>').join('')+'</figure>'
}
function draw44(scene){
 const easing='cubic-bezier(.22,.78,.22,1)'
 all('.way44',scene).forEach((w,i)=>{
    for(const [key,t] of [['.start44',0],['.cause44',320],['.effect44',660]]){
        $(key,w).animate([{opacity:0,transform:'translate(0,8px)'},{opacity:1,transform:'none'}],{easing,duration:460,delay:100+t+i*108,fill:'backwards'})
    }
    all('path',w).forEach((line,j)=>line.animate([{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1}],{easing,duration:600,delay:140+i*108+j*45,fill:'backwards'}))
 })
}
function opt44(c){
 const ok=c.windows.filter(v=>v.common.length)
 return ok.length?'<button type="button" class="cite" data-window44="'+ok[0].i+'">同区间净值 ↗</button>':''
}
function summary44(k){
 const w=m.risk44.windows.find(x=>x.id===k)
 if(!w)return ''
 return '<div class="seen44">'+(w.common.length?'同一回撤区间内，'+w.common.map(x=>esc(x.short)+' '+pct(x.ret)).join('，')+'。':'从峰值到谷值间隔 '+w.days+' 个自然日。')+
 '<button class="link42" type="button" data-window44="'+w.i+'">'+(w.common.length?'比较同日样本':'核对峰谷净值')+' ↗</button></div>'
}
function window44(index){
 const rows=m.risk44.windows,x=rows.find(q=>q.i===Number(index))
 if(!x)return
 const {high:a,low:b}=x
 const items=[{name:x.name,ret:x.dd,lo:a[1],hi:b[1],id:x.id,pid:x.pid},...x.common]
 const max=Math.max(.0001,...items.map(v=>Math.abs(v.ret)))
 const bar=(v,i)=>'<section class="scale44"><div><strong>'+esc(v.name)+'</strong><b>'+pct(v.ret)+'</b></div><div class="bar44"><i class="'+(v.ret<0?'negative':'positive')+'" style="width:'+Math.abs(v.ret)*50/max+'%"></i></div>'+
 '<div><span>'+esc(i?'同期涨跌 · 共同观测 '+v.n+' 日':'区间最大回撤 · 峰谷相隔 '+x.days+' 天')+'</span><span>'+v.lo.toFixed(4)+' → '+v.hi.toFixed(4)+'</span></div><div>'+itemButton(v.pid,'产品与策略 ↗','link42')+itemButton(v.id,'净值记录 ↗','link42')+'</div></section>'
 const select=rows.length>1?'<label>回撤样本<select id="switch44">'+rows.map(z=>'<option value="'+z.i+'" '+(z.i===x.i?'selected':'')+'>'+esc(z.short)+'</option>').join('')+'</select></label>':''
 const explain=x.common.length?'以首只样本的回撤峰谷定日期，其他样本计算同日起止的复权净值涨跌。':'只列出起止日均有真实净值且有至少三个共同观测日的对照样本。'
 openDialog(m.name+' · 历史净值对照','<div class="observed44">'+select+'<h3>'+a[0]+' — '+b[0]+'</h3><p>'+explain+'</p>'+items.map(bar).join('')+'<p>横线中心为零。回撤归因需结合当期持仓、交易与成本。</p></div>','wide')
 if(motion())all('.bar44 i',modal).forEach((z,i)=>z.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:480,delay:75*i,easing:'ease-out',fill:'backwards'}))
}
document.addEventListener('click',e=>{const a=e.target.closest?.('[data-window44]');if(a){e.preventDefault();window44(a.dataset.window44)}})
document.addEventListener('change',e=>{if(e.target.id==='switch44'){window44(e.target.value);$('#switch44',modal)?.focus()}})

function modelHero(){
 const z=m.model
 return '<div class="origin-brief"><div class="origin-kinds">'+z.roots.map(r=>'<button type="button" class="origin-open" data-method="'+r.c+'"><small>'+esc(r.role)+'</small>'+esc(r.name)+' <i>↗</i></button>').join('')+'</div><div class="origin-how">'+esc(z.how)+'</div></div>'
}
function originLine(z,r){
 return '<article class="origin-row"><header><b>'+esc(r.name)+'</b>'+cite({title:r.name,keys:[r.key]})+'</header><div class="origin-mechanism">'+esc(r.comment||r.risk44||r.risk)+' '+itemButton(r.driver,'风险来源 ↗','link42')+'</div>'+
 r.lines.map(t=>'<div class="origin-entry">'+itemButton(t.id,t.title,'origin-record')+(t.sample?itemButton(t.sample[0],t.sample[1]+' ↗','origin-sample'):'<span></span>')+'<button class="origin-edge" data-edges="'+esc(t.id)+'">图谱关系 ↗</button></div>').join('')+'</article>'
}
function modelDrawer(code){
 const z=m.model,root=z.roots.find(r=>r.c===code)
 const rows=z.routes.filter(r=>r.code===code||r.extra===code)
 const nav=z.roots.map(r=>'<button type="button" class="origin-open" aria-pressed="'+(r.c===code)+'" data-method="'+r.c+'">'+esc(r.name)+'</button>').join('')
 openDialog(m.name+' · 模型与产品','<div class="origin-wrap"><div class="origin-kinds">'+nav+'</div>'+
 '<div class="origin-body"><small>'+esc(root.role)+'</small><h3>'+esc(root.name)+'</h3>'+itemButton(root.sid,root.line+' ↗','origin-record')+cite({title:root.name,keys:[root.key]})+'</div>'+
 (root.tier===0&&m.legacyLead?.body?'<p class="origin-how">'+esc(m.legacyLead.body)+cite(m.legacyLead)+'</p>':'')+rows.map(r=>originLine(z,r)).join('')+'</div>','wide')
}
function modelLibrary(){
 return '<section class="origin-library"><h3>'+esc(m.model.title)+'</h3><div class="origin-how">'+esc(m.model.what)+'</div>'+modelHero()+'</section>'
}
function modelStage(footer,scene){
 const b=document.createElement('button')
 b.type='button';b.className='origin-foot';b.dataset.method=m.model.roots[0].c
 b.textContent=m.model.title+'　↗';b.setAttribute('aria-label','查看模型与产品')
 footer.firstElementChild.replaceWith(b)
 const kicker=scene.querySelector('.kicker')
 kicker.innerHTML='<span>'+esc(m.name)+'</span><i></i>'+esc(m.model.title)
 b.textContent='模型与产品　↗'
}
document.addEventListener('click',e=>{
 const hit=e.target.closest?.('[data-method]')
 if(!hit||!m.model?.roots.some(r=>r.c===hit.dataset.method))return
 modelDrawer(hit.dataset.method)
})
function sampleGrid42(o){
 if(o.feature==='lens42')return '<div class="read-lens42">'+o.items.map(q=>'<div><small>'+esc(q.lab)+'</small><b>'+esc(q.title)+'</b><p>'+esc(q.body)+'</p></div>').join('')+'</div>'
 return '<div class="read-map42">'+o.records.map(t=>'<div>'+itemButton(t.sid,t.line+' ↗','link42')+itemButton(t.pid,t.name+' ↗','link42')+'</div>').join('')+'</div>'
}
function lensBoard42(c){
 const matrix=c.art==='matrix42', list=matrix?c.records:c.items
 const lines=list.map((q,i)=>{
  const label=matrix?(q.tags.join(' · ')||'产品策略'):q.lab
  return '<div class="plate42"><div class="intro42"><span>'+esc(label)+'</span><i></i></div>'+
  (matrix?itemButton(q.sid,q.line+' ↗','title42'):'<strong class="title42">'+esc(q.title)+'</strong>')+
  (matrix?itemButton(q.pid,q.name+' ↗','desc42'):'<span class="desc42">'+esc(q.body)+'</span>')+flow43(q)+
  '</div>'
 }).join('')
 return '<figure class="board ms-board lens42" style="--cells:'+list.length+'"><figcaption>'+esc(c.caption)+'</figcaption><div class="plates42">'+lines+'</div></figure>'
}
function research42(r,d,base){
 const row=(id,label)=>d.index.has(id)?itemButton(id,label||d.index.get(id).title,'text-action'):''
 return base+'<div class="study42"><small>研究归类</small><div>'+row(r.sid,r.body)+'</div><small>对应策略</small><div>'+r.lines.map(id=>row(id)).join('')+'</div><small>归类依据</small><div>'+row(r.proof,'查看完整资料 ↗')+'</div></div>'
}
function describe43(r,d,base){
 const row=(id,title)=>d.index.has(id)?itemButton(id,title||d.index.get(id).title,'link42'):''
 const proofs=r.refs.map((id,i)=>{const f=d.index.get(id)
  return '<div class="facet42"><small>台账摘录 '+(i+1)+'</small><p>'+esc(humanBody(f,d).split(' 原始摘录：')[0].slice(0,220))+'</p>'+row(id,'查看完整资料 ↗')+'</div>'
 }).join('')
 return base+'<section class="frame43"><small>'+esc(r.label)+'</small><p>'+esc(r.body)+'</p>'+row(r.target)+(r.link?row(r.link,'对照分支 · '+d.index.get(r.link).title):'')+'</section>'+proofs
}
function note43(r,d){
 const sid=r.props?.primary_strategy_line_id,k=r.id
 const l=d.interpretations.find(t=>t.target===k||t.target===sid)
 const ctx=r.review43
 if(!l&&(!ctx||r.ties43?.length))return ''
 if(l)return '<section class="frame43"><small>'+esc(l.label)+'</small><b>'+esc(l.short)+'</b><p>'+esc(l.body)+'</p>'+itemButton(l.id,'查看依据与对象 ↗','link42')+'</section>'
 return '<section class="frame43"><small>'+esc(ctx.kind)+'</small><p>'+esc(ctx.text)+'</p>'+(ctx.parent&&d.index.has(ctx.parent)?itemButton(ctx.parent,'查看所属产品 ↗','link42'):'')+'</section>'
}
function ties43(r,d){
 if(!r.ties43)return ''
 return '<div class="frame43">'+r.ties43.map(z=>'<small>'+esc(z.kind)+'</small><p>'+esc(z.msg)+'</p>'+itemButton(z.key,d.index.get(z.key).title,'link42')+itemButton(z.proof,'查看依据 ↗','link42')).join('')+'</div>'
}
function flow43(q){
 if(q.weights){
   const total=q.weights.reduce((a,p)=>a+p[1],0),fmt=x=>total===3?'⅓':x+'%'
   const legend=q.weights.map(([label,x])=>'<span><i></i>'+esc(label)+' <b>'+fmt(x)+'</b></span>').join('')
   const bar=q.weights.map(([label,x])=>'<i style="flex:'+x+'" class="'+(label==='未列'?'empty':'')+'"></i>').join('')
   return '<div class="weights43" aria-label="'+esc(q.prefix||'材料比例')+'"><div>'+bar+'</div><section>'+legend+'</section></div>'
 }
 if(!q.flow)return ''
 return '<div class="flow43"><strong>'+esc(q.flow[0])+'</strong><div><small>'+esc(q.flow[1])+'</small><i></i></div><strong>'+esc(q.flow[2])+'</strong></div>'
}

function cross42(r,d){
 const sid=r.kind==='strategy'?r.id:r.props?.primary_strategy_line_id
 const methods=d.methods.filter(t=>t.lines.includes(sid))
 if(!sid||!d.index.has(sid))return ''
 const related=methods.map(t=>itemButton(t.id,t.title+' ↗','link42')).join('')
 return '<div class="cross42">'+(related?'<div><small>研究归类</small><div>'+related+'</div></div>':'')+(sid===r.id?'':'<div><small>登记策略</small>'+itemButton(sid,d.index.get(sid).title+' ↗','link42')+'</div>')+'</div>'
}
// 季末前十个自然日内最后一次观测。要求相邻两季均有观测，缺季处中断。
function windows42(s){
 if(!s)return []
 let rows=[],a=new Map()
 for(const point of s.points){
  const [y,j,day]=point[0].split('-').map(Number)
  if(j%3||new Date(Date.UTC(y,j,0)).getUTCDate()-day>9)continue
  a.set(4*y+j/3-1,point)
 }
 for(const [k,q]of a){
  const p=a.get(k-1)
  if(!p||p[1]<=0||q[1]<=0){rows=[];continue}
  rows.push({p,q,x:q[1]/p[1]-1,lab:String(Math.floor(k/4)).slice(-2)+'Q'+(k%4+1)})
 }
 return rows.slice(-6)
}
function quarter42(s){
 const rows=windows42(s),scale=Math.max(0.00001,...rows.map(q=>Math.abs(q.x)))
 return '<div class="drawing">'+plotTabs()+'<div class="period42" role="group" aria-label="季末附近相邻观测值的区间变化">'+rows.map((r,i)=>{
  const v=r.x,label=r.p[0]+' 至 '+r.q[0]+'　'+pct(v)
  return '<button class="piece42" data-obs42="'+i+'" aria-label="'+label+'" aria-pressed="'+(i===rows.length-1)+'"><span>'+pct(v)+'</span><i><b class="'+(v>=0?'up':'down')+'" style="--height:'+Math.max(.18,Math.abs(v)/scale*48)+'%;--delay:'+i*42+'ms"></b></i><em>'+r.lab+'</em></button>'
 }).join('')+'</div><div class="dates42"><span>季末附近观测</span><b>'+obsText42(rows.at(-1))+'</b></div></div>'
}
function obsText42(r){return r.p[0]+'　'+r.p[1].toFixed(4)+'  →  '+r.q[0]+'　'+r.q[1].toFixed(4)}
function point42(e){
 const el=e.target.closest?.('[data-obs42]')
 if(!el||!el.closest('.scene:not(.ghost)'))return
 const row=windows42(currentSeries())[+el.dataset.obs42]
 if(!row)return
 all('.piece42',el.parentElement).forEach(b=>b.setAttribute('aria-pressed',b===el))
 $('.dates42 b',el.closest('.drawing')).textContent=obsText42(row)
}
for(const evt of ['focusin','pointerover','click'])document.addEventListener(evt,point42)
function facet42(r,d,base){
 const part=t=>'<div class="facet42"><b>'+esc(t.title)+'</b><p>'+esc(t.text)+'</p>'+itemButton(t.fact,'查看完整资料 ↗','link42')+'</div>'
 const a=r.records
 return base+a.slice(0,4).map(part).join('')+(a.length>4?'<details class="rel-fold"><summary>更多摘录 · '+(a.length-4)+'</summary>'+a.slice(4).map(part).join('')+'</details>':'')
}

route()

}
