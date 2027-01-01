(function(root){
  'use strict';
  // Every time a cautious answer is selected, its caveat really gets printed.
  const armor={
    logic:'在充分反思本人未曾作出的两步推论之后',
    retreat:'仅就包子窗口已经出摊的情形而言',
    scope:'暂不涉及尚待国际合作经费支持的海外情形',
    shell:'在不能完全排除其他可能性的情况下',
    chapter:'在读者能够正确使用流程图阅读指南的前提下',
    cow:'在师兄的奶牛确实未进入一食堂的前提下',
    meeting:'暂不考虑组会上因表格过宽而未能显示的部分',
    weekly:'不将上周的计划直接视为本周的既定事实',
    variable:'在本课题组尚不具备独立调节本市天气能力的条件下',
    appendix:'无论第三章实际位于何处',
    turtle:'在对上述局限的局限性仍缺乏充分认识的情况下',
    owner:'在创新点数量允许动态调整的前提下',
    boss:'扣除横向结题、整理发票及其他不可抗力后',
    cowback:'除牛、羊、羊驼及尚在核实身份的校猫外',
    pdf:'在附件确已上传且接收方确已打开的情形下'
  };
  const chapter=[
    '第三章迁出原因详见聊天记录第 4 天。',
    '第三章已从回收站恢复。为方便复现，文件名保留了原有的三个“终稿”。',
    '正文保留流程图，推导见附录。流程图的阅读方法见下一张流程图。'
  ];
  function get(s){
    const g=root.ResearchGame, a=s.log, pick=Object.fromEntries(a.map(r=>[r.id,r.index]));
    const count=a.length, pct=s.stats[1];
    const guards=a.filter(r=>g.tales[r.id].choices[r.index].route==='shell').map(r=>armor[r.id]);
    const title=pick.scope===2?'一食堂午餐排队时间预测及其全球展望':pick.owner===1?'一项（展开后为三项）食堂排队时间预测研究':'一食堂午高峰排队时间预测研究';
    const name='学位论文'+(count>0?'_修改版':'_初稿')+(count>3?'_终稿':'')+(count>8?'_终稿2':'')+(count>11?'_打死不改':'')+(count>13?'_按老师意见再改':'')+'.docx';
    const intro='为回答“现在去一食堂还来得及午睡吗”这一问题，本文以本校一食堂 11:30 至 12:30 的排队记录为研究对象。';
    const methods=[];
    if(pick.retreat===0)methods.push('另于清晨观察包子窗口，发现观察者到场时间显著早于包子。');
    if(pick.scope===0)methods.push('选取未参与训练的面食窗口进行验证。');
    if('cow' in pick)methods.push(['研究对象限定为人。','与智慧牧场课题组联合确认，牛不在样本中。','根据摘要重新界定研究对象，所有学生均不按胎次分组。'][pick.cow]);
    if('field' in pick)methods.push(['经现场排查，计时器断电与新增电饭锅有关。','邀请另一位观察者独立记录，以一份锅包肉完成劳务结算。','手工记录受限于窗口工作人员对长期站立但不买饭者的容忍度。'][pick.field]);
    if('variable' in pick)methods.push('单列雨天记录，不将相关性解释为因果关系。');
    if('cowback' in pick)methods.push(['食堂与牧场的资料分开存放。','已清除过期的牧场记录。','另对进入样本的物种进行筛查。'][pick.cowback]);
    if('negative' in pick)methods.push('对照方法与新方法使用同一计时口径。');
    if('aiTaste' in pick)methods.push(['现场记录可追溯至组会本上的一滴番茄汁。','此段已由人工智能核验人味。','现场记录显示，11:55 第四窗口开放后，队尾开始移动。'][pick.aiTaste]);
    let ending='结果尚待整理。目前最稳定的发现是，排在研究者前面的人总能买到最后一份糖醋里脊。';
    if(count)ending=guards.length?['本次测试的平均预测误差可能下降了两分钟。','观察到平均误差或有下降约两分钟的趋势。','暂不能排除平均误差可能在一定程度上有所下降的可能性。','本研究的结论，仅在本研究的结论成立时成立。'][Math.min(3,guards.length-1)]:'在本次测试集上，平均预测误差比原方法降低了两分钟。';
    if(pick.turtle===0||pick.turtle===2)ending='本次测试集上的平均预测误差比原方法降低了两分钟。';
    const aside=pick.appendix===2?'第三章又迁走了，去向请以最新群通知为准。':pick.appendix===1?'第三章推导已附页码，打印后无需点击。':chapter[pick.chapter]||'第三章目前在正文，暂时安全。';
    const description=guards.length>=4?'铁王八已成形':guards.length>=2?'壳有点厚了':guards.length===1?'刚焊上一层':'当前可以说人话';
    const para=title+'\n\n摘要\n'+intro+methods.join('')+'\n'+(guards.length?guards.join('，')+'，':'')+ending+'\n\n'+aside;
    return {title,name,pct,guards,intro,methods:methods.join(''),ending,description,aside,para};
  }
  root.Thesis={get,armor};
})(window);
