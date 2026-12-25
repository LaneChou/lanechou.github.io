(()=>{'use strict';
const D={"xy":[[-0.82489,0.44849],[0.80104,0.45554],[-0.85982,0.14872],[0.83261,0.15258],[-0.86757,-0.14951],[0.83622,-0.15086],[-0.37425,-0.10824],[0.36472,-0.10904],[-0.30654,-0.44927],[-0.01709,-0.45213],[0.29886,-0.45033],[-0.38625,-0.67362],[-0.019,-0.68054],[0.34668,-0.67662],[-0.31574,-0.80568],[-0.0206,-0.82783],[0.27683,-0.80489]],"mask":[44,22,41,54,15,39,40,59,4,42,43,46,32,3,53,25,56,6,63,52,62,51,34,58,17],"results":[{"title":["空间表征","Spatial"],"big":["94.75%","94.75%"],"target":["跨视图检索准确率","Cross-view retrieval"],"protocol":["ViT-S/8 · 1,792 次查询","ViT-S/8 · 1,792 queries"],"head":[["数据源","ViT-S/8","ViT-M/8"],["Source","ViT-S/8","ViT-M/8"]],"rows":[[["DREAMER","85.94%","84.77%"],["MAHNOB-HCI","99.22%","99.61%"],["SADT","99.22%","99.61%"],["DEAP","86.72%","85.94%"],["SEED","92.58%","94.53%"],["SEED-IV","100.00%","100.00%"],["SEED-VIG","99.61%","99.61%"],["平均","94.75%","94.87%"]],[["DREAMER","85.94%","84.77%"],["MAHNOB-HCI","99.22%","99.61%"],["SADT","99.22%","99.61%"],["DEAP","86.72%","85.94%"],["SEED","92.58%","94.53%"],["SEED-IV","100.00%","100.00%"],["SEED-VIG","99.61%","99.61%"],["Average","94.75%","94.87%"]]],"find":["对每段脑电独立做两次增强。给定其中一幅图，从 64 个候选片段里找出对应的另一幅图。","Each EEG segment is augmented twice. Given one view, the model retrieves its counterpart from a set of 64 candidates."],"which":["七个公开数据源的预训练验证集，每个数据源 256 次查询。按全局特征的余弦相似度取第一名。","256 validation queries per public source. Top-1 matches are ranked by cosine similarity of global features."]},{"title":["状态预测","Temporal"],"big":["0.5395","0.5395"],"target":["下一段脑电状态 MSE","Next-state MSE"],"protocol":["ViT-S/8 · 2 秒 · 20,608 次预测","ViT-S/8 · 2 s · 20,608 predictions"],"head":[["数据源","沿用当前","历史均值","状态流"],["Source","Last","Mean","Flow"]],"rows":[[["DREAMER","0.8207","0.4908","0.4683"],["MAHNOB-HCI","1.0598","0.6504","0.6044"],["SADT","1.0828","0.7125","0.6511"],["DEAP","0.3419","0.2093","0.2048"],["SEED","0.9813","0.5940","0.5633"],["SEED-IV","1.1758","0.7165","0.6707"],["SEED-VIG","1.0236","0.6754","0.6141"],["平均","0.9266","0.5784","0.5395"]],[["DREAMER","0.8207","0.4908","0.4683"],["MAHNOB-HCI","1.0598","0.6504","0.6044"],["SADT","1.0828","0.7125","0.6511"],["DEAP","0.3419","0.2093","0.2048"],["SEED","0.9813","0.5940","0.5633"],["SEED-IV","1.1758","0.7165","0.6707"],["SEED-VIG","1.0236","0.6754","0.6141"],["Average","0.9266","0.5784","0.5395"]]],"find":["给定一段历史，预测随后 2 秒脑电的 128 维表征。用相同的目标比较沿用当前状态、取历史均值和条件流预测。","Compare the last observed state, the historical mean and the conditional flow on the same next two-second EEG state."],"which":["各数据源的验证误差等权平均。两种编码器各自定义脑电状态的坐标。请在同一编码器下比较三种预测方法。","Validation MSE averages seven sources equally. Each encoder has its own latent space. Compare the three prediction methods within each encoder."]},{"title":["SEED","SEED"],"big":["93.33%","93.33%"],"target":["三分类准确率","Three-class accuracy"],"protocol":["ViT-S/8 · LOSO · 15 折 · 纯 EEG","ViT-S/8 · 15-fold LOSO · EEG"],"head":[["输入","试次数","准确率"],["Input","Trials","Accuracy"]],"rows":[[["纯 EEG","675","93.33%"]],[["EEG","675","93.33%"]]],"find":["用一个试次的前 160 秒脑电，判断消极、中性或积极情绪。","The first 160 seconds of each trial are used to classify negative, neutral or positive emotion."],"which":["模型按脑电信号相似度从训练集中检索带标签的试次，辅助任务流解码。每折留出一名受试者，汇集 675 个测试试次计算准确率。","The task flow attends to labeled training trials selected by EEG similarity. Accuracy is pooled over 675 trials, with one participant held out per fold."]},{"title":["DEAP","DEAP"],"big":["64.73%","64.73%"],"target":["两项平均平衡准确率","Mean balanced accuracy"],"protocol":["ViT-S/8 · LOSO · 32 折 · EEG + 眼电、肌电","ViT-S/8 · 32-fold LOSO · EEG + EOG/EMG"],"head":[["输入","效价","唤醒度"],["Input","Valence","Arousal"]],"rows":[[["纯 EEG","63.88%","48.79%"],["EEG + 眼电、肌电","75.37%","54.10%"]],[["EEG","63.88%","48.79%"],["EEG + EOG/EMG","75.37%","54.10%"]]],"find":["效价反映感受的愉快程度，唤醒度反映激活水平。每个维度的评分大于 5 归为高类。","Valence measures pleasantness and arousal reflects activation. A rating above 5 defines the high class for each axis."],"which":["模型用前 58 秒电生理信号检索训练试次，结合预测脑电状态进行分类。每折留出一名受试者，在全部 1,280 个测试试次上计算高、低类的平均召回率。","The first 58 s of electrical signals select labeled training examples to condition the task flow. Balanced accuracy averages class recalls over 1,280 trials, holding out one participant per fold."]},{"title":["SEED-VIG","SEED-VIG"],"big":["0.1354","0.1354"],"target":["PERCLOS 均方根误差","PERCLOS RMSE"],"protocol":["ViT-S/8 · LOSO · 23 折 · EEG + 原始眼电、额部信号及发布眼电","ViT-S/8 · 23-fold LOSO · EEG + EOG/frontal signals and EOG features"],"head":[["输入","RMSE","相关系数"],["Input","RMSE","Correlation"]],"rows":[[["纯 EEG","0.1952","0.6892"],["EEG + 原始眼电及额部信号","0.1531","0.7883"],["EEG + 原始眼电、额部信号及发布眼电","0.1354","0.8689"]],[["EEG","0.1952","0.6892"],["EEG + EOG/frontal signals","0.1531","0.7883"],["EEG + EOG/frontal signals and EOG features","0.1354","0.8689"]]],"find":["模型结合当前 8 秒的电生理信号和此前不同时间尺度的观测，预测随后 4 段脑电状态，估计当前闭眼时间占比。","The model uses the current eight seconds and summaries of earlier signals to forecast four EEG states and estimate the current fraction of time with eyes closed."],"which":["每折留出一条记录。先在各记录上计算误差和相关系数，再对 23 条记录等权平均。","One recording per fold. Errors and correlations are calculated per recording, then averaged over 23 recordings."]}],"medium":[{"title":["空间表征","Spatial"],"big":["94.87%","94.87%"],"target":["跨视图检索准确率","Cross-view retrieval"],"protocol":["ViT-M/8 · 1,792 次查询","ViT-M/8 · 1,792 queries"],"head":[["数据源","ViT-S/8","ViT-M/8"],["Source","ViT-S/8","ViT-M/8"]],"rows":[[["DREAMER","85.94%","84.77%"],["MAHNOB-HCI","99.22%","99.61%"],["SADT","99.22%","99.61%"],["DEAP","86.72%","85.94%"],["SEED","92.58%","94.53%"],["SEED-IV","100.00%","100.00%"],["SEED-VIG","99.61%","99.61%"],["平均","94.75%","94.87%"]],[["DREAMER","85.94%","84.77%"],["MAHNOB-HCI","99.22%","99.61%"],["SADT","99.22%","99.61%"],["DEAP","86.72%","85.94%"],["SEED","92.58%","94.53%"],["SEED-IV","100.00%","100.00%"],["SEED-VIG","99.61%","99.61%"],["Average","94.75%","94.87%"]]],"find":["对每段脑电独立做两次增强。给定其中一幅图，从 64 个候选片段里找出对应的另一幅图。","Each EEG segment is augmented twice. Given one view, the model retrieves its counterpart from a set of 64 candidates."],"which":["七个公开数据源的预训练验证集，每个数据源 256 次查询。按全局特征的余弦相似度取第一名。","256 validation queries per public source. Top-1 matches are ranked by cosine similarity of global features."]},{"title":["状态预测","Temporal"],"big":["0.5446","0.5446"],"target":["下一段脑电状态 MSE","Next-state MSE"],"protocol":["ViT-M/8 · 2 秒 · 20,608 次预测","ViT-M/8 · 2 s · 20,608 predictions"],"head":[["数据源","沿用当前","历史均值","状态流"],["Source","Last","Mean","Flow"]],"rows":[[["DREAMER","0.8182","0.4877","0.4630"],["MAHNOB-HCI","1.0893","0.6725","0.6287"],["SADT","1.0902","0.7194","0.6448"],["DEAP","0.4284","0.2610","0.2535"],["SEED","0.9893","0.6018","0.5647"],["SEED-IV","1.1430","0.6951","0.6430"],["SEED-VIG","1.0208","0.6739","0.6143"],["平均","0.9399","0.5874","0.5446"]],[["DREAMER","0.8182","0.4877","0.4630"],["MAHNOB-HCI","1.0893","0.6725","0.6287"],["SADT","1.0902","0.7194","0.6448"],["DEAP","0.4284","0.2610","0.2535"],["SEED","0.9893","0.6018","0.5647"],["SEED-IV","1.1430","0.6951","0.6430"],["SEED-VIG","1.0208","0.6739","0.6143"],["Average","0.9399","0.5874","0.5446"]]],"find":["给定一段历史，预测随后 2 秒脑电的 128 维表征。用相同的目标比较沿用当前状态、取历史均值和条件流预测。","Compare the last observed state, the historical mean and the conditional flow on the same next two-second EEG state."],"which":["各数据源的验证误差等权平均。两种编码器各自定义脑电状态的坐标。请在同一编码器下比较三种预测方法。","Validation MSE averages seven sources equally. Each encoder has its own latent space. Compare the three prediction methods within each encoder."]},{"title":["SEED","SEED"],"big":["94.22%","94.22%"],"target":["三分类准确率","Three-class accuracy"],"protocol":["ViT-M/8 · LOSO · 15 折 · 纯 EEG","ViT-M/8 · 15-fold LOSO · EEG"],"head":[["输入","试次数","准确率"],["Input","Trials","Accuracy"]],"rows":[[["纯 EEG","675","94.22%"]],[["EEG","675","94.22%"]]],"find":["用一个试次的前 160 秒脑电，判断消极、中性或积极情绪。","The first 160 seconds of each trial are used to classify negative, neutral or positive emotion."],"which":["模型按脑电信号相似度从训练集中检索带标签的试次，辅助任务流解码。每折留出一名受试者，汇集 675 个测试试次计算准确率。","The task flow attends to labeled training trials selected by EEG similarity. Accuracy is pooled over 675 trials, with one participant held out per fold."]},{"title":["DEAP","DEAP"],"big":["66.04%","66.04%"],"target":["两项平均平衡准确率","Mean balanced accuracy"],"protocol":["ViT-M/8 · LOSO · 32 折 · EEG + 眼电、肌电","ViT-M/8 · 32-fold LOSO · EEG + EOG/EMG"],"head":[["输入","效价","唤醒度"],["Input","Valence","Arousal"]],"rows":[[["纯 EEG","62.90%","51.30%"],["EEG + 眼电、肌电","75.52%","56.55%"]],[["EEG","62.90%","51.30%"],["EEG + EOG/EMG","75.52%","56.55%"]]],"find":["效价反映感受的愉快程度，唤醒度反映激活水平。每个维度的评分大于 5 归为高类。","Valence measures pleasantness and arousal reflects activation. A rating above 5 defines the high class for each axis."],"which":["模型用前 58 秒电生理信号检索训练试次，结合预测脑电状态进行分类。每折留出一名受试者，在全部 1,280 个测试试次上计算高、低类的平均召回率。","The first 58 s of electrical signals select labeled training examples to condition the task flow. Balanced accuracy averages class recalls over 1,280 trials, holding out one participant per fold."]},{"title":["SEED-VIG","SEED-VIG"],"big":["0.1323","0.1323"],"target":["PERCLOS 均方根误差","PERCLOS RMSE"],"protocol":["ViT-M/8 · LOSO · 23 折 · EEG + 原始眼电、额部信号及发布眼电","ViT-M/8 · 23-fold LOSO · EEG + EOG/frontal signals and EOG features"],"head":[["输入","RMSE","相关系数"],["Input","RMSE","Correlation"]],"rows":[[["纯 EEG","0.1930","0.6734"],["EEG + 原始眼电及额部信号","0.1593","0.7839"],["EEG + 原始眼电、额部信号及发布眼电","0.1323","0.8708"]],[["EEG","0.1930","0.6734"],["EEG + EOG/frontal signals","0.1593","0.7839"],["EEG + EOG/frontal signals and EOG features","0.1323","0.8708"]]],"find":["模型结合当前 8 秒的电生理信号和此前不同时间尺度的观测，预测随后 4 段脑电状态，估计当前闭眼时间占比。","The model uses the current eight seconds and summaries of earlier signals to forecast four EEG states and estimate the current fraction of time with eyes closed."],"which":["每折留出一条记录。先在各记录上计算误差和相关系数，再对 23 条记录等权平均。","One recording per fold. Errors and correlations are calculated per recording, then averaged over 23 recordings."]}],"latest":[{"title":["SEED","SEED"],"big":["96.00%","96.00%"],"target":["三分类准确率","Three-class accuracy"],"protocol":["ViT-S/8 · 15 折 LOSO · 纯 EEG","ViT-S/8 · 15-fold LOSO · EEG only"],"head":[["输入","试次数","准确率"],["Input","Trials","Accuracy"]],"rows":[[["纯 EEG","675","96.00%"]],[["EEG only","675","96.00%"]]],"find":["用一个试次的前 160 秒脑电，判断消极、中性或积极情绪。","The first 160 seconds of each trial are used to classify negative, neutral or positive emotion."],"which":["每折留出一名受试者。共 675 个测试试次，正确分类 648 个。","Each fold holds out one participant. The model classified 648 of 675 trials correctly."]},{"title":["DEAP","DEAP"],"big":["68.70%","68.70%"],"target":["两项平均平衡准确率","Mean balanced accuracy"],"protocol":["ViT-S/8 · 32 折 LOSO · EEG + 眼电与肌电","ViT-S/8 · 32-fold LOSO · EEG + EOG and EMG"],"head":[["输入","效价","唤醒度","平均"],["Input","Valence","Arousal","Mean"]],"rows":[[["纯 EEG","65.43%","55.55%","60.49%"],["EEG + 眼电与肌电","76.53%","60.86%","68.70%"]],[["EEG only","65.43%","55.55%","60.49%"],["EEG + EOG and EMG","76.53%","60.86%","68.70%"]]],"find":["效价反映感受的愉快程度，唤醒度反映激活水平。每个维度的评分大于 5 归为高类。","Valence measures pleasantness and arousal reflects activation. A rating above 5 defines the high class for each axis."],"which":["每折留出一名受试者。在全部 1,280 个测试试次上，分别计算效价和唤醒度的高、低两类平均召回率，再对这两个维度取平均。","Each fold holds out one participant. Balanced accuracy averages high and low class recall over 1,280 trials, first for each dimension and then across both dimensions."]},{"title":["SEED-VIG","SEED-VIG"],"big":["0.11746","0.11746"],"target":["PERCLOS 均方根误差","PERCLOS RMSE"],"protocol":["ViT-S/8 · 23 折 LOSO · EEG + 原始眼电、额部信号及发布脑电和眼电特征","ViT-S/8 · 23-fold LOSO · EEG + raw EOG, frontal signals and released EEG/EOG features"],"head":[["输入","RMSE","相关系数"],["Input","RMSE","Correlation"]],"rows":[[["纯 EEG","0.16891","0.7615"],["EEG + 发布脑电特征","0.15738","0.7792"],["EEG + 原始眼电及额部信号","0.14134","0.8165"],["EEG + 原始眼电、额部信号及发布眼电","0.11799","0.8858"],["EEG + 原始眼电、额部信号及发布脑电和眼电特征","0.11746","0.8951"]],[["EEG only","0.16891","0.7615"],["EEG + released EEG features","0.15738","0.7792"],["EEG + raw EOG and frontal signals","0.14134","0.8165"],["EEG + raw EOG, frontal signals and released EOG","0.11799","0.8858"],["EEG + raw EOG, frontal signals and released EEG/EOG features","0.11746","0.8951"]]],"find":["模型结合当前 8 秒的电生理信号和此前不同时间尺度的观测，预测随后 4 段脑电状态，估计当前闭眼时间占比。","The model uses the current eight seconds and summaries of earlier signals to forecast four EEG states and estimate the current fraction of time with eyes closed."],"which":["每折留出一条记录。先在每条记录的 885 个窗口上计算 RMSE 和相关系数，再对 23 条记录等权平均。","Each fold holds out one recording. RMSE and correlation are computed over its 885 windows and then averaged equally across the 23 recordings."]}],"example":{"shades":[["#84b1e8","#5390dc","#3a7fd6","#3f82d7","#71a4e3","#6a9fe2","#75a7e4","#b7d3f4","#83b1e8","#b1cff3","#70a3e3","#6ea2e3","#659ce1","#3b7fd6","#4c8bdb","#a0c4ef"],["#70a4e3","#377dd5","#2d76d3","#5a95de","#a1c5ef","#78a9e5","#81afe7","#c9dff8","#c3dcf7","#ddedfd","#97beec","#a2c5ef","#8bb6ea","#5e98df","#6fa3e3","#c7dff8"],["#6da1e2","#337ad4","#2470d1","#5591dd","#a2c5ef","#6fa3e3","#78a9e5","#c3dcf7","#d2e6fb","#deeefd","#94bcec","#a7c9f0","#94bcec","#5893de","#6ca1e2","#cfe4fa"],["#76a7e5","#3c80d7","#2b74d3","#5893dd","#a6c8f0","#72a5e4","#78a9e5","#c6def8","#ddedfd","#e4f2ff","#98beed","#abcbf1","#9ac0ed","#5c96de","#70a3e3","#d5e8fb"]],"path":"M4.0,71.1L5.0,71.1L6.0,71.1L7.0,71.2L8.0,71.3L9.1,71.3L10.1,71.4L11.1,71.4L12.1,71.4L13.1,71.3L14.1,71.0L15.1,70.7L16.1,70.1L17.1,69.4L18.2,68.5L19.2,67.3L20.2,66.0L21.2,64.5L22.2,62.8L23.2,61.0L24.2,59.0L25.2,57.0L26.2,54.8L27.3,52.6L28.3,50.3L29.3,47.9L30.3,45.5L31.3,42.9L32.3,40.2L33.3,37.4L34.3,34.5L35.3,31.5L36.4,28.6L37.4,25.7L38.4,22.9L39.4,20.3L40.4,18.0L41.4,16.0L42.4,14.4L43.4,13.1L44.4,12.1L45.5,11.4L46.5,11.1L47.5,11.0L48.5,11.2L49.5,11.7L50.5,12.5L51.5,13.5L52.5,14.8L53.5,16.4L54.6,18.3L55.6,20.4L56.6,22.9L57.6,25.5L58.6,28.5L59.6,31.6L60.6,35.0L61.6,38.4L62.6,42.0L63.7,45.5L64.7,48.9L65.7,52.3L66.7,55.4L67.7,58.4L68.7,61.1L69.7,63.6L70.7,65.9L71.7,67.9L72.8,69.7L73.8,71.2L74.8,72.6L75.8,73.7L76.8,74.7L77.8,75.5L78.8,76.1L79.8,76.6L80.8,77.0L81.9,77.3L82.9,77.5L83.9,77.7L84.9,77.8L85.9,77.9L86.9,77.9L87.9,77.9L88.9,78.0L89.9,78.0L91.0,78.0L92.0,78.0L93.0,78.0L94.0,78.0L95.0,78.0L96.0,78.0L97.0,78.0L98.0,78.0L99.0,78.0L100.1,78.0L101.1,78.0L102.1,78.0L103.1,78.0L104.1,78.0L105.1,78.0L106.1,78.0L107.1,78.0L108.1,78.0L109.2,78.0L110.2,78.0L111.2,78.0L112.2,78.0L113.2,78.0L114.2,78.0L115.2,78.0L116.2,78.0L117.2,78.0L118.3,78.0L119.3,78.0L120.3,78.0L121.3,78.0L122.3,78.0L123.3,78.0L124.3,78.0L125.3,78.0L126.3,78.0L127.4,78.0L128.4,78.0L129.4,78.0L130.4,78.0L131.4,78.0L132.4,78.0L133.4,78.0L134.4,78.0L135.4,78.0L136.5,78.0L137.5,78.0L138.5,78.0L139.5,78.0L140.5,78.0L141.5,78.0L142.5,78.0L143.5,78.0L144.5,78.0L145.6,78.0L146.6,78.0L147.6,78.0L148.6,78.0L149.6,78.0L150.6,78.0L151.6,78.0L152.6,78.0L153.6,78.0L154.7,78.0L155.7,78.0L156.7,78.0L157.7,78.0L158.7,78.0L159.7,78.0L160.7,78.0L161.7,78.0L162.7,78.0L163.8,78.0L164.8,78.0L165.8,78.0L166.8,78.0L167.8,78.0L168.8,78.0L169.8,78.0L170.8,78.0L171.8,78.0L172.9,78.0L173.9,78.0L174.9,78.0L175.9,78.0L176.9,78.0L177.9,78.0L178.9,78.0L179.9,78.0L180.9,78.0L182.0,78.0L183.0,78.0L184.0,78.0L185.0,78.0L186.0,78.0","point":0.2254}};
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const fmt=(v,d=2)=>Number(v).toFixed(d), bound=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
const html=document.documentElement, story=$('.story'),stage=$('#stage'),media=matchMedia('(max-width:860px)'),quiet=matchMedia('(prefers-reduced-motion:reduce)');
const scenes=$$('.scene'),slots=$$('.slot'),panes=$$('.pane'),words=$$('[data-en]');
let en=false;
const say=(a,b)=>en?b:a;
const data={obj:0,task:2,backbone:0,profile:0};
const labels=words.map(el=>el.innerHTML);
const localeKey='diffeeg-language';
function readLocale(){
 const locale=new URLSearchParams(location.search).get('lang');
 if(locale==='en'||locale==='zh'||locale==='zh-Hans')return locale==='en';
 try{return localStorage.getItem(localeKey)==='en'}catch{return false}
}
function tabs(id,idx,callback){
 const items=$$('#'+id+' button');
 const activate=n=>{items.forEach((b,j)=>b.setAttribute('aria-pressed',j===n));callback(n)};
 items.forEach((button,i)=>{
   button.type='button';button.addEventListener('click',()=>activate(i));
   button.addEventListener('keydown',e=>{
    const inc=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0;
    if(!inc)return;
    e.preventDefault();const n=(i+inc+items.length)%items.length;activate(n);items[n].focus({preventScroll:true});
   });
 });activate(idx);
}
const marks=(strong=false)=>'<svg viewBox="0 0 100 100" aria-hidden="true">'+
 D.xy.map(([x,y])=>'<circle cx="'+fmt(50+x*50/1.1)+'" cy="'+fmt(50-y*50/1.1)+'" r="'+(strong?'1.05':'.92')+
 '" fill="#142541" fill-opacity=".72" stroke="#faffff" stroke-width=".38"/>').join('')+'</svg>';
const tile=(el,k)=>{el.style.backgroundPosition=(k%14)*100/13+'% '+Math.floor(k/14)*100/5+'%'};
const surface=(el,t,hz)=>tile(el,t?78+t:Math.round((hz-1)*2));
const animation=window.DiffStory({D,$,$$,say,marks,surface,smooth:x=>x*x*(3-2*x),bound});
function illustrate(){
 const patch=data.obj===1;
 const a=$('#teacherMap'),b=$('#studentMap');
 a.innerHTML='';b.innerHTML='';
 tile(a,patch?82:83);tile(b,82);
 for(const i of D.mask){
  const overlay=document.createElement('i');
  overlay.className='hideToken';
  overlay.style.left=(i%8)*12.5+'%';overlay.style.top=(7-Math.floor(i/8))*12.5+'%';
  b.append(overlay);
  if(patch){
   let mark=overlay.cloneNode();mark.className='targetToken';a.append(mark);
  }
 }
 $('#learnTitle').textContent=patch?'iBOT':'DINO';
 $('#trainingText').textContent=patch?
  say('学生网络看不到 64 个图块中的 25 个。它根据周围区域和位置编码，预测教师在这些位置提取的特征分布。','The student sees 39 of 64 patches. It uses their spatial context to predict the teacher’s feature distributions at the other 25 locations.'):
  say('对同一段脑电独立遮蔽部分电极和频率，再按原坐标插值。学生根据一幅图预测教师在另一幅图上的特征分布。','Two independent sets of electrodes and frequencies are masked before interpolation. The student predicts the teacher’s whole-map distribution across these versions of the same EEG.');
 $('#exampleText').textContent=patch?
  say('同一幅图中的相同位置。白块标出被遮住的区域，蓝框标出教师提供目标的位置。','Both branches use the same map. White patches are hidden from the student. Outlines mark the matching teacher targets.'):
  say('展示一次跨图预测。两幅图取自同一段 2 秒脑电，显示 16 Hz 这一层。','One direction of cross-view learning. Both images show the 16 Hz channel of the same two-second recording.');
}
tabs('objectives',0,i=>{data.obj=i;illustrate()});
function resultTabs(){
 $('#tasks').innerHTML=D.results.map((r,i)=>'<button type="button" aria-pressed="'+(i===data.task)+'">'+r.title[+en]+'</button>').join('');
 tabs('tasks',data.task,i=>{
  data.task=i;
  const down=i>=2,values=down?[say('改进 ViT-S','Tuned ViT-S'),say('原版 ViT-S','Base ViT-S'),say('原版 ViT-M','Base ViT-M')]:['ViT-S/8','ViT-M/8'];
  const menu=$('#backbone'),key=down?'profile':'backbone';
  menu.hidden=false;
  menu.innerHTML=values.map(label=>'<button type="button">'+label+'</button>').join('');
  menu.setAttribute('aria-label',down?say('结果版本','Results view'):say('空间编码器','Spatial encoder'));
  tabs('backbone',data[key],j=>{data[key]=j;results()});
 });
}
function results(){
 const downstream=data.task>=2,best=downstream&&data.profile===0;
 const medium=downstream?data.profile===2:data.backbone===1;
 const ds=best?D.latest[data.task-2]:(medium?D.medium:D.results)[data.task],l=+en;
 $('#xpFromResult').hidden=!downstream||best;
 $('#evaluationKind').textContent=data.task<2?say('预训练验证集','Pretraining validation'):'LOSO';
 for(let k of ['big','target','protocol','find','which'])$('#'+k).textContent=ds[k][l];
 let table='<table><thead><tr>'+ds.head[l].map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>';
 ds.rows[l].forEach(row=>{table+='<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>'});
 $('#resultChart').innerHTML=table+'</tbody></table>';
}
const mix=(a,b,q)=>a+(b-a)*q,smooth=t=>t*t*(3-2*t);
let raf=0,rc=[],staticView,storyY=0,last=0,mouseX=0,mouseY=0,tx=0,ty=0,active=-1;
let nav=[];
const go=()=>{if(!raf)raf=requestAnimationFrame(update)};
function reflow(){
 let want=media.matches||quiet.matches;
 if(staticView!==want){
   staticView=want;
   panes.forEach((el,i)=>{
     let parent=want?slots[i]:$('.motion');
     parent.append(el);
     slots[i].setAttribute('aria-hidden',String(!want));
     slots[i].classList.toggle('fixedPane',want);
     el.inert=false;el.hidden=false;el.classList.add('active');
     el.style.cssText='';
   });
   if(want){stage.style.display='none';tx=ty=0}
   else stage.style.display='';
   animation.static(want);active=-1;
 }
 const bounds=story.getBoundingClientRect();storyY=bounds.top+scrollY;
 rc=slots.map(el=>{
    const b=el.getBoundingClientRect();return{x:b.x-bounds.x,y:b.y-bounds.y,w:b.width,h:b.height,c:b.y-bounds.y+b.height/2};
 });
 nav=$$('#links a').map(a=>[a,$(a.hash).getBoundingClientRect().top+scrollY]);
 animation.remeasure();
 go();
}
function update(t){
 raf=0;
 const y=scrollY+(innerHeight+parseFloat(getComputedStyle(html).getPropertyValue('--nav')))*.5;
 html.classList.toggle('scrolled',scrollY>85);
 let current=-1;
 nav.forEach(([,b],i)=>{if(y>=b)current=i});
 nav.forEach(([a],i)=>{
   if(i===current&&!a.hasAttribute('aria-current'))a.setAttribute('aria-current','location');
   else if(i!==current)a.removeAttribute('aria-current');
 });
 if(staticView){animation.smallMotion(y);return}
 if(!rc.length)return;
 let pos=y-storyY;
 let i=0;
 while(i<rc.length-2 && pos>rc[i+1].c)i++;
 const a=rc[i],b=rc[i+1];
 let t0=bound((pos-a.c)/(b.c-a.c));
 let q=smooth(bound((t0-.12)/.76));
 let m=i+(q>=.5?1:0);
 const x=mix(a.x,b.x,q),top=mix(a.y,b.y,q),w=mix(a.w,b.w,q),h=mix(a.h,b.h,q);
 stage.style.width=w+'px';stage.style.height=h+'px';
 stage.style.left=x+'px';stage.style.top=top+'px';
 const dt=bound(t-last,1,80),k=1-Math.exp(-dt/96);last=t;
 mouseX+=k*(tx-mouseX);mouseY+=k*(ty-mouseY);
 const fly=Math.sin(Math.PI*q);
 // Let the image plane tilt. Keep the frequency controls and interactive panels fixed under a pointer.
 const tilt=i===0?1-q:0;
 $('.motion').style.transform='rotateX('+(-8*mouseY*tilt+(i===0?0:6)*fly)+'deg) rotateY('+(11*mouseX*tilt-(i===0?0:4)*fly)+'deg)';
 stage.style.setProperty('--gx',50+42*mouseX+'%');stage.style.setProperty('--gy',50+40*mouseY+'%');
 if(m!==active){
   active=m;
   panes.forEach((el,j)=>{el.inert=j!==m;el.classList.toggle('active',j===m)});
   $$('.dots a').forEach((link,j)=>{if(m===j)link.setAttribute('aria-current','step');else link.removeAttribute('aria-current')});
 }
 animation.progress(i,q);
 panes.forEach((el,j)=>{
   if(j===0&&i===0){
    el.hidden=false;el.style.opacity=1;el.style.transform='none';return;
   }
   if(j===1&&i===0){
    const show=smooth(bound((q-.615)/.37));
    el.hidden=show<.002;el.style.opacity=show;el.style.transform='none';return;
   }
   let rel=j-i-q;
   if(j===0&&i===1)rel=-q;
   let alpha=1-smooth(bound((Math.abs(rel)-.22)/.56));
   el.hidden=alpha<.002;
   if(!el.hidden){
     el.style.opacity=alpha;
     const z=(j===1&&rel<0?1.1:-1)*Math.abs(rel)*w*.195;
     el.style.transform='translate3d('+(2.2*rel)+'%,'+(4*rel)+'%,'+z+'px) scale('+(1+(rel<0?.12:-.08)*Math.abs(rel))+')';
   }
 });
 if(Math.abs(mouseX-tx)+Math.abs(mouseY-ty)>.001)go();
}
window.addEventListener('scroll',go,{passive:true});
window.addEventListener('resize',reflow,{passive:true});
window.addEventListener('pageshow',reflow);
[media,quiet].forEach(m=>m.addEventListener('change',reflow));
const observer=new ResizeObserver(reflow);[story,...slots,$('main')].forEach(el=>observer.observe(el));
const stop=()=>{tx=0;ty=0;go()};
window.addEventListener('pointermove',e=>{
 if(staticView||e.pointerType!=='mouse'||scrollY>storyY+story.offsetHeight)return;
 if($('#bands').contains(e.target)||$('#views').contains(e.target)||$('#future').contains(e.target)){stop();return}
 tx=bound(e.clientX/innerWidth*2-1,-1,1);ty=bound(e.clientY/innerHeight*2-1,-1,1);go();
},{passive:true});
window.addEventListener('blur',stop);html.addEventListener('pointerleave',stop);
function menu(open){$('body').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))}
$('#menu').onclick=()=>menu(!$('body').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape'){
 if($('body').classList.contains('open')){$('#menu').focus();menu(false)}
}});
function language(flag){
 en=flag;html.lang=en?'en':'zh-Hans';
 document.title=say('DiffEEG · 脑电情绪识别与警觉性估计','DiffEEG · EEG-based emotion recognition and vigilance estimation');
 $('meta[name=description]').content=say('DiffEEG 从脑电频谱头皮图预测脑状态，识别情绪并估计警觉性。','DiffEEG predicts brain states from spectral scalp maps to recognize emotion and estimate vigilance.');
 words.forEach((el,i)=>{if(en)el.textContent=el.dataset.en;else el.innerHTML=labels[i]});
 $('#language').textContent=say('EN','中文');
 $('#language').setAttribute('aria-label',say('View in English','切换为中文'));
 $('#language').lang=en?'zh-Hans':'en';
 $('#menu').setAttribute('aria-label',say('菜单','Menu'));
 for(const [sel,zh,us] of [['#links','导航','Navigation'],['.dots','章节','Chapters'],['.more','模型架构','Architecture'],
  ['.dots a[href="#architecture"]','模型架构','Architecture'],['.dots a[href="#flow"]','联合生成','Joint Flow'],
  ['#objectives','预训练目标','Pretraining objective'],['#tasks','实验结果','Results']]){
  $(sel).setAttribute('aria-label',say(zh,us));
 }
 animation.language();illustrate();resultTabs();
 window.dispatchEvent(new Event('eeg-language'));
 reflow();
}
$('#language').onclick=()=>{
 const bar=$('header').getBoundingClientRect().bottom;
 const blocks=$$('.scene,.section,.xpSetup,.xpStudy,.xpTimeline,.xpResult,#readout');
 const node=blocks.findLast(el=>el.getBoundingClientRect().top<=bar+6&&el.getBoundingClientRect().bottom>bar)||
    blocks.find(el=>el.getBoundingClientRect().bottom>bar);
 const before=node?.getBoundingClientRect().top,atStart=scrollY<2;
 language(!en);
 const url=new URL(location.href),locale=en?'en':'zh';
 url.searchParams.set('lang',locale);
 try{history.replaceState(history.state,'',url)}catch{}
 try{localStorage.setItem(localeKey,locale)}catch{}
 if(node&&!atStart){
  const dy=node.getBoundingClientRect().top-before;
  window.scrollTo({top:scrollY+dy,behavior:'instant'});
 }
};
window.addEventListener('popstate',()=>{const choice=readLocale();if(choice!==en)language(choice)});
language(readLocale());
document.fonts.ready.then(reflow);
})();
