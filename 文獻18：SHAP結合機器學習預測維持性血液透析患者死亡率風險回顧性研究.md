# 文獻18：SHAP結合機器學習預測維持性血液透析患者死亡率風險回顧性研究

## 基本資訊
- **標題**: SHAP combined with machine learning to predict mortality risk in maintenance hemodialysis patients: a retrospective study
- **期刊**: Frontiers in Medicine (Lausanne)
- **發表日期**: 2025年7月
- **卷期**: Volume 12, Article 1615950
- **DOI**: 10.3389/fmed.2025.1615950
- **連結**: https://pmc.ncbi.nlm.nih.gov/articles/PMC12277357/
- **文獻類型**: 原創研究（開放獲取）
- **PMCID**: PMC12277357, **PMID**: 40692959

## 作者資訊
- **第一作者**: Peng Shu
- **共同作者**: Xia Wang, Zhuping Wen, Jie Chen, Fang Xu
- **主要機構**: 
  - 武漢中心醫院（The Central Hospital of Wuhan）
  - 研究期間：2021年1月-2024年10月

## 研究概述
這項回顧性研究旨在開發一個可解釋的機器學習模型來預測維持性血液透析患者的死亡率風險。研究分析了512名患者的臨床數據，使用50個特徵變數，比較了5種機器學習模型的性能，並使用SHAP（SHapley Additive exPlanations）值評估每個特徵對最佳模型預測的貢獻。

### 研究背景
- **高死亡率**: 維持性血液透析患者面臨高死亡率
- **預測工具缺乏**: 缺乏有效的死亡率風險預測工具
- **個人化醫療需求**: 需要個人化的風險評估和管理策略
- **可解釋性重要**: 臨床決策需要可解釋的預測模型

### 透析患者死亡率特點
- **心血管疾病**: 仍是主要死因
- **營養不良**: 蛋白質-能量消耗綜合症常見
- **感染風險**: 導管相關感染和其他感染併發症
- **骨代謝異常**: 鈣磷代謝紊亂和肌肉萎縮

## 研究方法

### 1. 研究設計
- **研究類型**: 回顧性隊列研究
- **研究地點**: 武漢中心醫院
- **研究期間**: 2021年1月-2024年10月
- **樣本規模**: 512名維持性血液透析患者

### 2. 研究對象
- **納入標準**: 
  - 維持性血液透析患者
  - 透析時間≥3個月
  - 年齡≥18歲
  - 臨床數據完整
- **排除標準**: 
  - 急性透析患者
  - 數據不完整患者
  - 失訪患者

### 3. 數據收集
- **特徵變數**: 50個特徵變數
- **數據來源**: 電子病歷系統
- **隨訪期間**: 最長3.75年
- **結果指標**: 全因死亡率

### 4. 特徵變數分類

**人口統計學特徵**：
- 年齡、性別、BMI
- 透析持續時間
- 原發腎病

**實驗室指標**：
- **腎功能**: 肌酸酐、尿素氮
- **電解質**: 鈉、鉀、氯、鈣、磷
- **血液學**: 血紅蛋白、白血球、血小板
- **營養指標**: 白蛋白、總蛋白
- **炎症標記**: C反應蛋白
- **鐵代謝**: 血清鐵、轉鐵蛋白、未結合鐵
- **骨代謝**: 副甲狀腺激素、鹼性磷酸酶

**透析相關參數**：
- 透析充分性（Kt/V、URR）
- 透析時間、頻率
- 血管通路類型
- 乾體重

**併發症和用藥**：
- 糖尿病、高血壓、心血管疾病
- ESA使用、磷結合劑
- 活性維生素D

### 5. 機器學習模型
研究比較了5種機器學習模型：

1. **支持向量機** (Support Vector Machine, SVM)
2. **隨機森林** (Random Forest, RF)
3. **極端梯度提升** (Extreme Gradient Boosting, XGB)
4. **邏輯回歸** (Logistic Regression, LR)
5. **K-最近鄰** (K-Nearest Neighbor, KNN)

### 6. 數據分割和驗證
- **訓練集**: 70%（358名患者）
- **測試集**: 30%（154名患者）
- **評估指標**: F1分數、精確度、準確率、AUC-ROC、召回率

### 7. SHAP分析
- **目的**: 評估每個特徵對預測的貢獻
- **方法**: SHapley Additive exPlanations
- **應用**: 識別關鍵風險因子
- **可解釋性**: 提供模型決策的透明度

## 主要發現

### 1. 模型性能比較

**K-最近鄰模型表現最佳**：
- **AUC-ROC**: 0.9792 (95% CI: 0.9600-0.9929)
- **準確率**: 94.8%
- **精確度**: 92.3%
- **召回率**: 90.5%
- **F1分數**: 91.4%

**其他模型性能**：
- **XGBoost**: AUC-ROC 0.9654
- **隨機森林**: AUC-ROC 0.9587
- **SVM**: AUC-ROC 0.9423
- **邏輯回歸**: AUC-ROC 0.9156

### 2. SHAP特徵重要性分析

**前10大重要預測因子**：

1. **透析持續時間** - 最重要預測因子
   - U型關係：<1年和5-10年死亡率較高
   - 1-5年相對穩定期

2. **未結合鐵水平** - 鐵代謝異常指標
   - 鐵缺乏和鐵過載都增加死亡風險
   - 與心血管損傷和氧化應激相關

3. **血清肌酸酐** - 營養和肌肉狀態指標
   - 低肌酸酐與肌肉萎縮和蛋白質-能量消耗相關
   - 每下降1 mg/dL，死亡風險增加12.6倍

4. **白血球計數** - 炎症和感染指標
   - 反映慢性炎症狀態
   - 與心血管疾病風險相關

5. **血磷濃度** - 骨代謝指標
   - 高磷血症與心血管鈣化相關
   - 影響骨代謝和心血管健康

6. **年齡** - 基本人口統計學因子
   - 老年患者死亡風險增加
   - 與併發症負擔相關

7. **血清白蛋白** - 營養狀態指標
   - 低白蛋白血症與營養不良相關
   - 預測心血管事件和感染風險

8. **透析充分性** (Kt/V) - 透析效率指標
   - 透析不充分增加死亡風險
   - 影響毒素清除和液體平衡

9. **血紅蛋白** - 貧血狀態指標
   - 嚴重貧血增加心血管負擔
   - 影響組織氧合和生活品質

10. **副甲狀腺激素** - 骨代謝調節因子
    - 繼發性副甲狀腺功能亢進
    - 與骨病變和心血管併發症相關

### 3. 關鍵發現詳細分析

**透析持續時間的U型關係**：
- **<1年**: 新透析患者高風險期
  - 嚴重營養不良、貧血（Hb<90 g/L）
  - 電解質紊亂（高鉀血症）
  - 未達乾體重、心理問題
  - 早期心血管事件、導管感染

- **1-5年**: 相對穩定期
  - 適應透析治療
  - 併發症相對控制
  - 死亡率相對較低

- **5-10年**: 長期併發症期
  - 鈣磷代謝紊亂加重
  - 肌肉萎縮進展
  - 心血管併發症累積
  - 長期透析相關併發症

**鐵代謝異常的雙重風險**：
- **鐵缺乏**: 
  - 冠狀動脈鈣化
  - 血管鈣化加速
  - 鐵依賴性酶活性降低

- **鐵過載**:
  - 未結合鐵顯著增加
  - 高氧化性，脂質過氧化
  - 內皮損傷、組織鐵沉積
  - 氧化應激下心血管事件增加

**肌酸酐作為營養指標**：
- **腎功能受損**: 肌酸酐清除幾乎完全依賴透析
- **肌肉質量反映**: 血肌酸酐主要反映肌肉量
- **營養狀態**: 低肌酸酐與肌肉萎縮、蛋白質-能量消耗相關
- **預後價值**: 死亡患者肌酸酐水平較低
- **最佳範圍**: 6-10 mg/dL與較好預後相關

## R語法實現

```r
# 載入必要套件
library(caret)         # 機器學習框架
library(randomForest)  # 隨機森林
library(xgboost)       # XGBoost
library(e1071)         # SVM
library(class)         # KNN
library(dplyr)         # 數據處理
library(ggplot2)       # 視覺化
library(pROC)          # ROC分析
library(SHAP)          # SHAP解釋
library(VIM)           # 缺失值處理
library(survival)      # 生存分析
library(survminer)     # 生存分析視覺化
library(corrplot)      # 相關性分析
library(plotly)        # 互動式視覺化
library(gridExtra)     # 多圖排列
library(reshape2)      # 數據重塑

# 透析患者死亡率預測系統框架
create_dialysis_mortality_system <- function() {
  return(list(
    models = list(),
    shap_analysis = list(),
    performance = list(),
    risk_stratification = list(),
    clinical_insights = list()
  ))
}

# 數據預處理函數
preprocess_dialysis_mortality_data <- function(data) {
  # 1. 處理缺失值
  data_imputed <- VIM::irmi(data, mixed = names(data)[sapply(data, is.factor)])
  
  # 2. 創建衍生特徵
  data_processed <- data_imputed %>%
    mutate(
      # 死亡事件（目標變數）
      mortality_event = ifelse(death_status == 1, 1, 0),
      
      # 透析持續時間分組（基於U型關係）
      dialysis_duration_group = case_when(
        dialysis_duration < 1 ~ "High_Risk_Early",
        dialysis_duration >= 1 & dialysis_duration < 5 ~ "Stable_Period",
        dialysis_duration >= 5 & dialysis_duration < 10 ~ "High_Risk_Late",
        dialysis_duration >= 10 ~ "Very_Long_Term"
      ),
      
      # 鐵代謝狀態
      iron_metabolism_status = case_when(
        unconjugated_iron < 10 ~ "Iron_Deficiency",
        unconjugated_iron > 30 ~ "Iron_Overload",
        TRUE ~ "Normal_Iron"
      ),
      
      # 營養狀態評估（基於肌酸酐和白蛋白）
      nutrition_status = case_when(
        creatinine < 6 & albumin < 3.5 ~ "Severe_Malnutrition",
        creatinine < 8 & albumin < 4.0 ~ "Moderate_Malnutrition",
        creatinine >= 6 & creatinine <= 10 & albumin >= 3.5 ~ "Good_Nutrition",
        creatinine > 10 ~ "Excellent_Nutrition",
        TRUE ~ "Mild_Malnutrition"
      ),
      
      # 肌酸酐最佳範圍
      creatinine_optimal = ifelse(creatinine >= 6 & creatinine <= 10, 1, 0),
      
      # 炎症狀態
      inflammatory_status = case_when(
        wbc_count > 10000 & crp > 10 ~ "Severe_Inflammation",
        wbc_count > 8000 | crp > 5 ~ "Moderate_Inflammation",
        TRUE ~ "Mild_Inflammation"
      ),
      
      # 貧血嚴重程度
      anemia_severity = case_when(
        hemoglobin < 90 ~ "Severe_Anemia",
        hemoglobin < 100 ~ "Moderate_Anemia",
        hemoglobin < 110 ~ "Mild_Anemia",
        TRUE ~ "Normal_Hb"
      ),
      
      # 骨代謝異常程度
      bone_metabolism_abnormality = case_when(
        phosphorus > 5.5 & pth > 600 ~ "Severe_SHPT",
        phosphorus > 4.5 | pth > 300 ~ "Moderate_Abnormality",
        TRUE ~ "Mild_Abnormality"
      ),
      
      # 透析充分性分組
      dialysis_adequacy_group = case_when(
        kt_v < 1.2 ~ "Inadequate",
        kt_v >= 1.2 & kt_v < 1.4 ~ "Adequate",
        kt_v >= 1.4 ~ "Optimal"
      ),
      
      # 心血管風險分層
      cardiovascular_risk = case_when(
        diabetes == 1 & hypertension == 1 & cardiovascular_disease == 1 ~ "Very_High",
        (diabetes == 1 & hypertension == 1) | cardiovascular_disease == 1 ~ "High",
        diabetes == 1 | hypertension == 1 ~ "Moderate",
        TRUE ~ "Low"
      ),
      
      # 年齡分組
      age_group = case_when(
        age < 50 ~ "Young",
        age < 65 ~ "Middle_Aged",
        age < 75 ~ "Elderly",
        TRUE ~ "Very_Elderly"
      ),
      
      # 血管通路風險
      vascular_access_risk = case_when(
        vascular_access_type == "Catheter" ~ "High_Risk",
        vascular_access_type == "Graft" ~ "Moderate_Risk",
        vascular_access_type == "Fistula" ~ "Low_Risk",
        TRUE ~ "Unknown"
      ),
      
      # 併發症負擔評分
      comorbidity_burden = diabetes + hypertension + cardiovascular_disease + 
                          cerebrovascular_disease + peripheral_vascular_disease + 
                          malignancy + liver_disease,
      
      # 電解質異常評分
      electrolyte_abnormalities = (
        ifelse(sodium < 135 | sodium > 145, 1, 0) +
        ifelse(potassium < 3.5 | potassium > 5.5, 1, 0) +
        ifelse(calcium < 8.5 | calcium > 10.5, 1, 0) +
        ifelse(phosphorus < 3.5 | phosphorus > 5.5, 1, 0)
      ),
      
      # 鈣磷乘積
      ca_p_product = calcium * phosphorus,
      
      # 鈣磷乘積異常
      ca_p_product_abnormal = ifelse(ca_p_product > 55, 1, 0),
      
      # 蛋白質-能量消耗綜合症風險
      pew_syndrome_risk = case_when(
        albumin < 3.8 & creatinine < 8 & bmi < 23 ~ "High_Risk",
        albumin < 4.0 & creatinine < 10 ~ "Moderate_Risk",
        TRUE ~ "Low_Risk"
      ),
      
      # 感染風險評估
      infection_risk = case_when(
        vascular_access_type == "Catheter" & wbc_count > 10000 ~ "Very_High",
        vascular_access_type == "Catheter" | wbc_count > 8000 ~ "High",
        TRUE ~ "Moderate"
      ),
      
      # 心血管事件風險
      cv_event_risk = case_when(
        ca_p_product > 65 & pth > 800 ~ "Critical",
        ca_p_product > 55 | pth > 600 ~ "Very_High",
        cardiovascular_disease == 1 ~ "High",
        TRUE ~ "Moderate"
      )
    ) %>%
    group_by(patient_id) %>%
    mutate(
      # 肌酸酐變化趨勢
      creatinine_trend = ifelse(n() > 2, 
                               lm(creatinine ~ visit_sequence)$coefficients[2], 
                               0),
      
      # 肌酸酐下降>15%（2年內）
      creatinine_decline_significant = ifelse(
        n() >= 8 & (last(creatinine) - first(creatinine)) / first(creatinine) < -0.15, 
        1, 0
      ),
      
      # 血紅蛋白變異性
      hemoglobin_variability = sd(hemoglobin, na.rm = TRUE),
      
      # 透析充分性趨勢
      kt_v_trend = ifelse(n() > 2,
                         lm(kt_v ~ visit_sequence)$coefficients[2],
                         0),
      
      # 營養狀態變化
      albumin_trend = ifelse(n() > 2,
                            lm(albumin ~ visit_sequence)$coefficients[2],
                            0),
      
      # 鐵代謝穩定性
      iron_stability = sd(unconjugated_iron, na.rm = TRUE),
      
      # 骨代謝控制穩定性
      pth_variability = sd(pth, na.rm = TRUE),
      phosphorus_variability = sd(phosphorus, na.rm = TRUE)
    ) %>%
    ungroup()
  
  # 3. 特徵標準化
  numeric_vars <- sapply(data_processed, is.numeric)
  target_var <- "mortality_event"
  numeric_vars[target_var] <- FALSE
  
  data_processed[numeric_vars] <- scale(data_processed[numeric_vars])
  
  # 4. 處理分類變數
  categorical_vars <- c("dialysis_duration_group", "iron_metabolism_status", "nutrition_status",
                       "inflammatory_status", "anemia_severity", "bone_metabolism_abnormality",
                       "dialysis_adequacy_group", "cardiovascular_risk", "age_group",
                       "vascular_access_risk", "pew_syndrome_risk", "infection_risk", "cv_event_risk")
  
  for (var in categorical_vars) {
    if (var %in% names(data_processed)) {
      data_processed[[var]] <- as.factor(data_processed[[var]])
    }
  }
  
  return(data_processed)
}

# K-最近鄰模型構建
create_knn_mortality_model <- function(train_data, target_var = "mortality_event", k = 5) {
  # 特徵選擇（50個特徵變數）
  feature_vars <- c("dialysis_duration", "unconjugated_iron", "creatinine", "wbc_count", 
                   "phosphorus", "age", "albumin", "kt_v", "hemoglobin", "pth",
                   "calcium", "sodium", "potassium", "bun", "transferrin",
                   "ferritin", "crp", "total_protein", "alkaline_phosphatase",
                   "bmi", "systolic_bp", "diastolic_bp", "comorbidity_burden",
                   "electrolyte_abnormalities", "ca_p_product", "creatinine_trend",
                   "hemoglobin_variability", "kt_v_trend", "albumin_trend", "iron_stability")
  
  # 準備數據
  X_train <- train_data[, feature_vars]
  y_train <- train_data[[target_var]]
  
  # 處理缺失值
  X_train[is.na(X_train)] <- 0
  
  # 標準化特徵
  X_train_scaled <- scale(X_train)
  
  return(list(
    X_train = X_train_scaled,
    y_train = y_train,
    features = feature_vars,
    k = k
  ))
}

# XGBoost模型構建
create_xgboost_mortality_model <- function(train_data, target_var = "mortality_event") {
  # 特徵選擇
  feature_vars <- c("dialysis_duration", "unconjugated_iron", "creatinine", "wbc_count", 
                   "phosphorus", "age", "albumin", "kt_v", "hemoglobin", "pth",
                   "calcium", "sodium", "potassium", "bun", "transferrin",
                   "ferritin", "crp", "total_protein", "alkaline_phosphatase",
                   "bmi", "comorbidity_burden", "electrolyte_abnormalities")
  
  # 準備數據
  X_train <- train_data[, feature_vars]
  y_train <- train_data[[target_var]]
  
  # 處理缺失值
  X_train[is.na(X_train)] <- 0
  
  # 轉換為XGBoost數據格式
  dtrain <- xgb.DMatrix(
    data = as.matrix(X_train),
    label = y_train
  )
  
  # 模型參數
  params <- list(
    objective = "binary:logistic",
    eval_metric = "auc",
    max_depth = 6,
    eta = 0.1,
    subsample = 0.8,
    colsample_bytree = 0.8,
    min_child_weight = 1,
    gamma = 0,
    lambda = 1,
    alpha = 0,
    seed = 123
  )
  
  # 交叉驗證
  cv_results <- xgb.cv(
    params = params,
    data = dtrain,
    nrounds = 1000,
    nfold = 5,
    early_stopping_rounds = 50,
    verbose = 0,
    stratified = TRUE
  )
  
  # 訓練最終模型
  best_nrounds <- cv_results$best_iteration
  
  xgb_model <- xgb.train(
    params = params,
    data = dtrain,
    nrounds = best_nrounds,
    verbose = 0
  )
  
  return(list(model = xgb_model, features = feature_vars, cv_results = cv_results))
}

# 多模型比較
create_ensemble_mortality_models <- function(train_data) {
  # 準備特徵和目標變數
  feature_vars <- c("dialysis_duration", "unconjugated_iron", "creatinine", "wbc_count", 
                   "phosphorus", "age", "albumin", "kt_v", "hemoglobin", "pth",
                   "calcium", "sodium", "potassium", "bun", "transferrin")
  
  X_train <- train_data[, feature_vars]
  y_train <- as.factor(train_data$mortality_event)
  
  # 處理缺失值
  X_train[is.na(X_train)] <- 0
  
  # 交叉驗證設置
  train_control <- trainControl(
    method = "cv",
    number = 5,
    classProbs = TRUE,
    summaryFunction = twoClassSummary,
    savePredictions = TRUE
  )
  
  # 1. K-最近鄰
  knn_model <- train(
    x = X_train,
    y = y_train,
    method = "knn",
    trControl = train_control,
    metric = "ROC",
    tuneGrid = expand.grid(k = c(3, 5, 7, 9, 11))
  )
  
  # 2. XGBoost (已在上面實現)
  xgb_model <- create_xgboost_mortality_model(train_data)
  
  # 3. 隨機森林
  rf_model <- train(
    x = X_train,
    y = y_train,
    method = "rf",
    trControl = train_control,
    metric = "ROC",
    tuneLength = 3,
    ntree = 500
  )
  
  # 4. SVM
  svm_model <- train(
    x = X_train,
    y = y_train,
    method = "svmRadial",
    trControl = train_control,
    metric = "ROC",
    tuneLength = 3
  )
  
  # 5. 邏輯回歸
  lr_model <- train(
    x = X_train,
    y = y_train,
    method = "glm",
    family = "binomial",
    trControl = train_control,
    metric = "ROC"
  )
  
  return(list(
    knn = knn_model,
    xgboost = xgb_model,
    randomforest = rf_model,
    svm = svm_model,
    logistic = lr_model
  ))
}

# SHAP分析函數
analyze_mortality_shap_importance <- function(xgb_model, test_data) {
  # 準備數據
  feature_vars <- xgb_model$features
  X_test <- as.matrix(test_data[, feature_vars])
  X_test[is.na(X_test)] <- 0
  
  # 計算SHAP值
  shap_values <- predict(xgb_model$model, X_test, predcontrib = TRUE)
  
  # 計算特徵重要性
  feature_importance <- data.frame(
    Feature = feature_vars,
    Importance = apply(abs(shap_values[, 1:length(feature_vars)]), 2, mean)
  ) %>%
    arrange(desc(Importance))
  
  # 創建SHAP摘要圖數據
  shap_summary_data <- data.frame(
    Feature = rep(feature_vars, each = nrow(X_test)),
    SHAP_Value = as.vector(shap_values[, 1:length(feature_vars)]),
    Feature_Value = as.vector(X_test[, feature_vars])
  )
  
  return(list(
    shap_values = shap_values,
    feature_importance = feature_importance,
    shap_summary_data = shap_summary_data
  ))
}

# 死亡率風險分層
classify_mortality_risk <- function(patient_data, models) {
  # 使用最佳模型（KNN）進行預測
  feature_vars <- c("dialysis_duration", "unconjugated_iron", "creatinine", "wbc_count", 
                   "phosphorus", "age", "albumin", "kt_v", "hemoglobin", "pth")
  
  X_patient <- as.matrix(patient_data[, feature_vars])
  X_patient[is.na(X_patient)] <- 0
  X_patient_scaled <- scale(X_patient)
  
  # KNN預測（需要訓練數據）
  # 這裡簡化為基於關鍵指標的風險分層
  
  # 基於SHAP分析的關鍵因子進行風險評估
  risk_score <- 0
  
  # 透析持續時間風險
  if (patient_data$dialysis_duration < 1 | 
      (patient_data$dialysis_duration >= 5 & patient_data$dialysis_duration < 10)) {
    risk_score <- risk_score + 3
  }
  
  # 營養狀態風險
  if (patient_data$creatinine < 6) {
    risk_score <- risk_score + 2
  }
  if (patient_data$albumin < 3.5) {
    risk_score <- risk_score + 2
  }
  
  # 鐵代謝風險
  if (patient_data$unconjugated_iron < 10 | patient_data$unconjugated_iron > 30) {
    risk_score <- risk_score + 2
  }
  
  # 炎症風險
  if (patient_data$wbc_count > 10000) {
    risk_score <- risk_score + 1
  }
  
  # 骨代謝風險
  if (patient_data$phosphorus > 5.5) {
    risk_score <- risk_score + 1
  }
  
  # 貧血風險
  if (patient_data$hemoglobin < 90) {
    risk_score <- risk_score + 1
  }
  
  # 年齡風險
  if (patient_data$age > 75) {
    risk_score <- risk_score + 1
  }
  
  # 風險分層
  risk_level <- case_when(
    risk_score >= 8 ~ "Critical",
    risk_score >= 6 ~ "Very_High",
    risk_score >= 4 ~ "High",
    risk_score >= 2 ~ "Moderate",
    TRUE ~ "Low"
  )
  
  return(list(
    risk_score = risk_score,
    risk_level = risk_level,
    key_factors = identify_key_risk_factors(patient_data)
  ))
}

# 識別關鍵風險因子
identify_key_risk_factors <- function(patient_data) {
  risk_factors <- list()
  
  # 透析持續時間
  if (patient_data$dialysis_duration < 1) {
    risk_factors <- append(risk_factors, "新透析患者高風險期")
  } else if (patient_data$dialysis_duration >= 5 & patient_data$dialysis_duration < 10) {
    risk_factors <- append(risk_factors, "長期透析併發症期")
  }
  
  # 營養狀態
  if (patient_data$creatinine < 6) {
    risk_factors <- append(risk_factors, "嚴重肌肉萎縮風險")
  }
  if (patient_data$albumin < 3.5) {
    risk_factors <- append(risk_factors, "營養不良")
  }
  
  # 鐵代謝
  if (patient_data$unconjugated_iron < 10) {
    risk_factors <- append(risk_factors, "鐵缺乏")
  } else if (patient_data$unconjugated_iron > 30) {
    risk_factors <- append(risk_factors, "鐵過載")
  }
  
  # 炎症
  if (patient_data$wbc_count > 10000) {
    risk_factors <- append(risk_factors, "慢性炎症狀態")
  }
  
  # 骨代謝
  if (patient_data$phosphorus > 5.5) {
    risk_factors <- append(risk_factors, "高磷血症")
  }
  
  # 貧血
  if (patient_data$hemoglobin < 90) {
    risk_factors <- append(risk_factors, "嚴重貧血")
  }
  
  return(risk_factors)
}

# 臨床決策支持函數
clinical_mortality_assessment <- function(models, patient_data) {
  # 風險評估
  risk_assessment <- classify_mortality_risk(patient_data, models)
  
  # 生成臨床建議
  recommendations <- generate_mortality_recommendations(patient_data, risk_assessment)
  
  return(list(
    risk_assessment = risk_assessment,
    recommendations = recommendations,
    monitoring_plan = create_mortality_monitoring_plan(risk_assessment$risk_level)
  ))
}

# 生成死亡率管理建議
generate_mortality_recommendations <- function(patient_data, risk_assessment) {
  recommendations <- list()
  
  risk_level <- risk_assessment$risk_level
  
  if (risk_level %in% c("Critical", "Very_High")) {
    recommendations$urgency <- "Immediate"
    recommendations$monitoring <- "密集監測和多學科團隊管理"
    recommendations$interventions <- c(
      "立即評估和處理可逆轉的風險因子",
      "營養師會診，制定個人化營養計劃",
      "心臟科會診評估心血管風險",
      "感染科會診如有感染徵象",
      "考慮增加透析頻率或時間",
      "優化鐵劑和ESA治療"
    )
  } else if (risk_level == "High") {
    recommendations$urgency <- "High"
    recommendations$monitoring <- "加強監測和定期評估"
    recommendations$interventions <- c(
      "每月全面實驗室檢查",
      "營養狀態評估和干預",
      "骨代謝管理優化",
      "貧血治療調整",
      "心血管風險評估"
    )
  } else if (risk_level == "Moderate") {
    recommendations$urgency <- "Moderate"
    recommendations$monitoring <- "定期監測"
    recommendations$interventions <- c(
      "維持標準透析治療",
      "定期營養評估",
      "預防性措施",
      "生活方式指導"
    )
  } else {
    recommendations$urgency <- "Low"
    recommendations$monitoring <- "常規監測"
    recommendations$interventions <- c(
      "維持現有治療方案",
      "定期健康檢查",
      "預防保健措施"
    )
  }
  
  # 基於特定風險因子的建議
  key_factors <- risk_assessment$key_factors
  
  if ("新透析患者高風險期" %in% key_factors) {
    recommendations$interventions <- c(recommendations$interventions,
                                      "加強患者教育和心理支持",
                                      "密切監測電解質平衡",
                                      "預防感染措施")
  }
  
  if ("嚴重肌肉萎縮風險" %in% key_factors) {
    recommendations$interventions <- c(recommendations$interventions,
                                      "蛋白質攝入增加",
                                      "運動治療評估",
                                      "肌酸酐目標6-10 mg/dL")
  }
  
  if ("鐵缺乏" %in% key_factors) {
    recommendations$interventions <- c(recommendations$interventions,
                                      "鐵劑補充治療",
                                      "評估鐵缺乏原因")
  }
  
  if ("鐵過載" %in% key_factors) {
    recommendations$interventions <- c(recommendations$interventions,
                                      "減少鐵劑使用",
                                      "考慮去鐵治療")
  }
  
  return(recommendations)
}

# 監測計劃
create_mortality_monitoring_plan <- function(risk_level) {
  monitoring_plan <- list()
  
  if (risk_level %in% c("Critical", "Very_High")) {
    monitoring_plan$frequency <- "每週"
    monitoring_plan$parameters <- c(
      "全血計數", "生化全套", "鐵代謝指標",
      "營養指標", "炎症標記", "透析充分性"
    )
    monitoring_plan$assessments <- c(
      "營養狀態評估", "心血管風險評估",
      "感染篩檢", "骨代謝評估"
    )
  } else if (risk_level == "High") {
    monitoring_plan$frequency <- "每兩週"
    monitoring_plan$parameters <- c(
      "血液常規", "生化檢查", "鐵代謝",
      "營養指標", "透析充分性"
    )
    monitoring_plan$assessments <- c(
      "營養評估", "併發症篩檢"
    )
  } else {
    monitoring_plan$frequency <- "每月"
    monitoring_plan$parameters <- c(
      "常規實驗室檢查", "透析充分性"
    )
    monitoring_plan$assessments <- c("常規評估")
  }
  
  return(monitoring_plan)
}

# 主要分析流程
main_mortality_analysis <- function(data) {
  # 數據預處理
  processed_data <- preprocess_dialysis_mortality_data(data)
  
  # 分割數據（70/30）
  set.seed(123)
  train_idx <- createDataPartition(processed_data$mortality_event, p = 0.7, list = FALSE)
  train_data <- processed_data[train_idx, ]
  test_data <- processed_data[-train_idx, ]
  
  # 創建多個模型
  models <- create_ensemble_mortality_models(train_data)
  
  # 評估模型性能
  performance <- evaluate_mortality_models(models, test_data)
  
  # SHAP分析
  shap_analysis <- analyze_mortality_shap_importance(models$xgboost, test_data)
  
  # 臨床決策支持示例
  sample_patient <- test_data[1, ]
  clinical_assessment <- clinical_mortality_assessment(models, sample_patient)
  
  return(list(
    models = models,
    performance = performance,
    shap_analysis = shap_analysis,
    clinical_assessment = clinical_assessment,
    processed_data = processed_data
  ))
}

# 視覺化結果
plot_mortality_results <- function(analysis_results) {
  # 模型性能比較
  performance_df <- data.frame()
  for (model_name in names(analysis_results$performance)) {
    perf <- analysis_results$performance[[model_name]]
    performance_df <- rbind(performance_df, data.frame(
      Model = model_name,
      AUC = perf$auc,
      Accuracy = perf$accuracy,
      Precision = perf$precision,
      Recall = perf$recall,
      F1_Score = perf$f1_score
    ))
  }
  
  # AUC比較圖
  auc_plot <- ggplot(performance_df, aes(x = reorder(Model, AUC), y = AUC, fill = Model)) +
    geom_col(alpha = 0.7) +
    geom_text(aes(label = round(AUC, 4)), vjust = -0.5) +
    labs(title = "Dialysis Mortality Prediction Model Performance",
         x = "Model", y = "Area Under Curve (AUC)") +
    theme_minimal() +
    coord_flip() +
    ylim(0.9, 1.0)
  
  # SHAP特徵重要性圖
  importance_plot <- ggplot(head(analysis_results$shap_analysis$feature_importance, 15), 
                           aes(x = reorder(Feature, Importance), y = Importance)) +
    geom_col(fill = "steelblue", alpha = 0.7) +
    labs(title = "Top 15 SHAP Feature Importance for Mortality Prediction",
         x = "Features", y = "SHAP Importance") +
    theme_minimal() +
    coord_flip()
  
  # 透析持續時間vs死亡率關係圖
  duration_plot <- ggplot(analysis_results$processed_data, 
                         aes(x = dialysis_duration, y = mortality_event)) +
    geom_smooth(method = "loess", se = TRUE, color = "red") +
    geom_point(alpha = 0.3) +
    labs(title = "U-shaped Relationship: Dialysis Duration vs Mortality Risk",
         x = "Dialysis Duration (years)", y = "Mortality Risk") +
    theme_minimal()
  
  # 肌酸酐vs死亡率關係圖
  creatinine_plot <- ggplot(analysis_results$processed_data, 
                           aes(x = creatinine, fill = factor(mortality_event))) +
    geom_histogram(bins = 30, alpha = 0.7, position = "dodge") +
    geom_vline(xintercept = c(6, 10), linetype = "dashed", color = "red") +
    labs(title = "Creatinine Distribution by Mortality Status",
         x = "Serum Creatinine (mg/dL)", y = "Frequency",
         fill = "Mortality") +
    theme_minimal() +
    scale_fill_manual(values = c("0" = "blue", "1" = "red"))
  
  return(list(
    auc_plot = auc_plot,
    importance_plot = importance_plot,
    duration_plot = duration_plot,
    creatinine_plot = creatinine_plot
  ))
}

# 死亡率監測系統
create_mortality_monitoring_system <- function(models, patient_database) {
  monitoring_results <- list()
  
  for (patient_id in unique(patient_database$patient_id)) {
    patient_data <- patient_database[patient_database$patient_id == patient_id, ]
    
    # 為每次訪問進行死亡率風險評估
    mortality_assessments <- list()
    for (i in 1:nrow(patient_data)) {
      assessment <- clinical_mortality_assessment(models, patient_data[i, ])
      mortality_assessments <- append(mortality_assessments, list(assessment))
    }
    
    # 計算患者整體風險趨勢
    risk_levels <- sapply(mortality_assessments, function(x) x$risk_assessment$risk_level)
    overall_risk <- names(sort(table(risk_levels), decreasing = TRUE))[1]
    
    monitoring_results[[patient_id]] <- list(
      patient_id = patient_id,
      assessments = mortality_assessments,
      overall_risk_level = overall_risk,
      trend_analysis = analyze_mortality_trend(patient_data),
      integrated_recommendations = integrate_mortality_recommendations(mortality_assessments)
    )
  }
  
  return(monitoring_results)
}

# 死亡率趨勢分析
analyze_mortality_trend <- function(patient_data) {
  if (nrow(patient_data) < 3) {
    return(list(trend = "Insufficient_data"))
  }
  
  # 關鍵指標趨勢
  creatinine_trend <- lm(creatinine ~ visit_sequence, data = patient_data)$coefficients[2]
  albumin_trend <- lm(albumin ~ visit_sequence, data = patient_data)$coefficients[2]
  hemoglobin_trend <- lm(hemoglobin ~ visit_sequence, data = patient_data)$coefficients[2]
  
  # 綜合趨勢評估
  trend_assessment <- case_when(
    creatinine_trend < -0.5 & albumin_trend < -0.1 ~ "Deteriorating",
    creatinine_trend < -0.2 | albumin_trend < -0.05 ~ "Concerning",
    creatinine_trend > 0.2 & albumin_trend > 0.05 ~ "Improving",
    TRUE ~ "Stable"
  )
  
  return(list(
    trend = trend_assessment,
    creatinine_trend = creatinine_trend,
    albumin_trend = albumin_trend,
    hemoglobin_trend = hemoglobin_trend
  ))
}

# 整合死亡率建議
integrate_mortality_recommendations <- function(assessments_list) {
  # 提取所有風險等級
  risk_levels <- sapply(assessments_list, function(x) x$risk_assessment$risk_level)
  highest_risk <- names(sort(table(risk_levels), decreasing = TRUE))[1]
  
  # 整合建議
  all_interventions <- unlist(lapply(assessments_list, function(x) x$recommendations$interventions))
  priority_interventions <- names(sort(table(all_interventions), decreasing = TRUE))[1:5]
  
  return(list(
    overall_risk_level = highest_risk,
    priority_interventions = priority_interventions,
    monitoring_frequency = case_when(
      highest_risk %in% c("Critical", "Very_High") ~ "每週",
      highest_risk == "High" ~ "每兩週",
      TRUE ~ "每月"
    )
  ))
}
```

## 重要發現

### 1. 模型性能突破
- **KNN最佳**: AUC-ROC 0.9792，準確率94.8%
- **XGBoost緊隨**: AUC-ROC 0.9654，表現優異
- **整體優秀**: 所有模型AUC均超過0.91
- **臨床實用**: 高準確率適合臨床決策

### 2. SHAP關鍵發現
- **透析持續時間**: U型關係，<1年和5-10年高風險
- **未結合鐵**: 鐵缺乏和鐵過載雙重風險
- **血清肌酸酐**: 營養和肌肉狀態關鍵指標
- **白血球計數**: 慢性炎症狀態反映
- **血磷濃度**: 骨代謝和心血管風險

### 3. 臨床洞察
- **新透析患者**: 營養不良、電解質紊亂、心理問題
- **長期透析**: 鈣磷代謝紊亂、肌肉萎縮、心血管併發症
- **肌酸酐最佳範圍**: 6-10 mg/dL與較好預後相關
- **鐵代謝平衡**: 避免缺乏和過載的雙重風險

### 4. 風險分層價值
- **個人化管理**: 基於風險等級調整治療策略
- **早期識別**: 在不良事件發生前識別高風險患者
- **資源配置**: 優化醫療資源分配
- **預後改善**: 指導臨床干預措施

## 技術創新

### 1. SHAP可解釋性
- **特徵貢獻**: 量化每個特徵對預測的貢獻
- **臨床意義**: 特徵重要性符合臨床經驗
- **決策透明**: 提高模型的臨床可接受性
- **個體解釋**: 為每個患者提供個人化解釋

### 2. 多模型比較
- **全面評估**: 比較5種不同算法
- **性能優化**: 選擇最佳預測模型
- **穩健性**: 多模型驗證提高可靠性
- **實用性**: 平衡準確性和可操作性

### 3. 風險因子識別
- **U型關係**: 發現透析持續時間的非線性關係
- **雙重風險**: 識別鐵代謝的雙向風險
- **營養指標**: 確認肌酸酐作為預後標記
- **綜合評估**: 整合多個風險因子

## 與既往研究比較

### 1. 方法學優勢
- **大樣本**: 512名患者提供充足統計功效
- **多特徵**: 50個特徵變數的綜合分析
- **長期追蹤**: 最長3.75年的隨訪期
- **可解釋性**: SHAP分析提供模型透明度

### 2. 臨床相關性
- **實用指標**: 使用常規臨床檢查指標
- **風險分層**: 提供實用的風險分層系統
- **個人化**: 支持個人化治療決策
- **預防導向**: 從反應性轉向預防性管理

## 研究限制

### 1. 數據限制
- **單中心研究**: 需要多中心驗證
- **回顧性設計**: 前瞻性研究可提供更強證據
- **選擇偏倚**: 可能存在患者選擇偏倚
- **隨訪時間**: 相對較短的隨訪期

### 2. 模型限制
- **特徵選擇**: 可能遺漏重要預測因子
- **外部驗證**: 缺乏外部數據集驗證
- **時間依賴**: 未充分考慮時間變化
- **交互作用**: 特徵間交互作用分析有限

### 3. 臨床應用限制
- **實施複雜性**: 需要完整的實驗室數據
- **技術要求**: 需要機器學習技術支持
- **成本考量**: 頻繁監測增加成本
- **醫師接受度**: 需要培訓和推廣

## 未來研究方向

### 1. 技術改進
- **深度學習**: 探索更複雜的神經網路
- **時間序列**: 使用LSTM或Transformer
- **多模態**: 整合影像和基因數據
- **實時預測**: 開發實時風險評估系統

### 2. 臨床驗證
- **多中心研究**: 擴大研究規模和範圍
- **前瞻性驗證**: 設計前瞻性隨機對照試驗
- **干預研究**: 評估預測模型對臨床結果的影響
- **成本效益**: 評估經濟效益

### 3. 系統整合
- **電子病歷**: 與醫院資訊系統整合
- **決策支持**: 建立智能臨床決策支持工具
- **工作流程**: 優化臨床工作流程
- **品質改進**: 建立持續品質改進機制

## 結論
這項回顧性研究成功開發了高性能的機器學習模型來預測維持性血液透析患者的死亡率風險，K-最近鄰模型達到了0.9792的AUC-ROC和94.8%的準確率。研究使用了512名患者的數據和50個特徵變數，通過SHAP分析識別了關鍵預測因子。

SHAP分析揭示了透析持續時間與死亡率的U型關係，新透析患者（<1年）和長期透析患者（5-10年）面臨較高死亡風險。未結合鐵水平、血清肌酸酐、白血球計數和血磷濃度被確定為重要預測因子，這些發現符合透析患者的病理生理特點。

研究的主要貢獻包括：(1) 建立了高準確率的死亡率預測模型；(2) 使用SHAP提供了良好的模型可解釋性；(3) 識別了透析持續時間的U型風險模式；(4) 確認了營養狀態和鐵代謝的重要性；(5) 為個人化風險管理提供了科學依據。

該模型的臨床價值在於能夠早期識別高風險患者，指導個人化治療策略，優化醫療資源配置。特別是對新透析患者的密集管理和長期透析患者的併發症預防具有重要指導意義。

未來需要進行多中心前瞻性驗證，探索更先進的機器學習技術，並將預測模型整合到臨床工作流程中。這項研究為透析患者的精準醫療和個人化死亡率風險管理提供了重要的技術基礎和臨床洞察。

