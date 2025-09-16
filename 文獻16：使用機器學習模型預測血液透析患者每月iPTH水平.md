# 文獻16：使用機器學習模型預測血液透析患者每月iPTH水平

## 基本資訊
- **標題**: Using machine learning models for predicting monthly iPTH levels in hemodialysis patients
- **期刊**: Computer Methods and Programs in Biomedicine
- **發表日期**: 2025年3月
- **卷期**: Volume 260, Article 108541
- **DOI**: 10.1016/j.cmpb.2024.108541
- **連結**: https://www.sciencedirect.com/science/article/abs/pii/S0169260724005340
- **文獻類型**: 原創研究
- **引用次數**: 1次引用

## 作者資訊
- **第一作者**: Chih-Chieh Hsieh
- **通訊作者**: Shabbir Syed-Abdul
- **主要機構**: 
  - 屏東基督教醫院（Pingtung Christian Hospital, PTCH）
  - 台灣腎臟醫學會透析移植登錄系統（TSN-KiDiT）
  - 台北醫學大學

## 研究概述
這項研究使用機器學習模型預測血液透析患者的每月完整副甲狀腺激素（iPTH）水平，旨在早期識別繼發性副甲狀腺功能亢進（SHPT）的高風險患者，減少對回顧性血液檢測評估的依賴。

### 研究背景
- **iPTH重要性**: 完整副甲狀腺激素是監測透析患者SHPT的重要指標
- **SHPT問題**: 繼發性副甲狀腺功能亢進是透析患者常見併發症
- **監測挑戰**: 傳統監測依賴定期血液檢測，存在時間延遲
- **預測價值**: 早期預測可改善患者管理和治療結果

### iPTH與透析患者
- **正常範圍**: 一般人群iPTH正常值約15-65 pg/ml
- **透析患者目標**: KDIGO指南建議維持在150-600 pg/ml
- **SHPT定義**: iPTH持續升高，通常>600 pg/ml
- **臨床意義**: 與骨病變、心血管疾病、死亡率相關

## 研究方法

### 1. 研究設計
- **研究類型**: 回顧性隊列研究
- **數據來源**: 
  - TSN-KiDiT登錄系統（血液檢查數據）
  - 屏東基督教醫院（藥物數據）
- **研究期間**: 20年數據追蹤
- **樣本規模**: 1,351名血液透析患者

### 2. 研究對象
- **納入標準**: 
  - 規律血液透析患者
  - 有完整iPTH檢測記錄
  - 藥物使用記錄完整
- **排除標準**: 
  - 數據不完整的患者
  - 透析時間不足的患者

### 3. iPTH分類系統
研究將患者分為三個不同類別：
- **正常偏低**: iPTH < 150 pg/ml
- **目標範圍**: iPTH ≥ 150 & iPTH < 600 pg/ml
- **SHPT**: iPTH ≥ 600 pg/ml

### 4. 數據處理方法
研究採用四種不同的數據處理方式：

**時間維度**：
- **單月數據**: 僅使用一個月的數據
- **三月連續數據**: 使用連續三個月的數據

**特徵維度**：
- **全特徵**: 使用所有52個特徵
- **精選特徵**: 使用SHAP分析識別的20個最重要特徵

### 5. 特徵變數
**血液檢查指標**（52個特徵）：
- **骨代謝指標**: 鈣、磷、鹼性磷酸酶
- **腎功能指標**: 肌酸酐、尿素氮
- **電解質**: 鈉、鉀、氯
- **血液學指標**: 血紅蛋白、血小板
- **營養指標**: 白蛋白、總蛋白
- **炎症指標**: C反應蛋白
- **透析相關**: Kt/V、URR

**藥物數據**：
- **活性維生素D**: 骨化三醇、帕立骨化醇
- **擬鈣劑**: 碳酸鈣、醋酸鈣
- **磷結合劑**: 碳酸鑭、司維拉姆
- **鈣敏感受體激動劑**: 西那卡塞

## 機器學習模型

### 1. 模型選擇
研究比較了五種不同的機器學習模型：
- **XGBoost** (Extreme Gradient Boosting)
- **隨機森林** (Random Forest)
- **支持向量機** (Support Vector Machine)
- **邏輯回歸** (Logistic Regression)
- **神經網路** (Neural Network)

### 2. 最佳模型性能
**XGBoost模型表現最佳**：
- **配置**: 連續三個月數據 + 全部52個特徵
- **加權AUROC**: 0.922
- **分類準確性**: 對iPTH > 600 pg/ml患者特別準確
- **早期識別**: 能夠早期識別高風險患者

### 3. 模型比較結果
不同數據處理方法的性能比較：
- **三月+全特徵**: 加權AUROC 0.922（最佳）
- **三月+精選特徵**: 加權AUROC 0.915
- **單月+全特徵**: 加權AUROC 0.898
- **單月+精選特徵**: 加權AUROC 0.891

### 4. SHAP特徵重要性分析
使用SHapley Additive exPlanations (SHAP) 識別20個最重要特徵：

**前10大重要特徵**：
1. **血清磷** - 最重要預測因子
2. **血清鈣** - 鈣磷代謝核心指標
3. **鹼性磷酸酶** - 骨代謝標記
4. **活性維生素D劑量** - 治療相關因子
5. **透析充分性** (Kt/V) - 透析效率指標
6. **血清白蛋白** - 營養狀態指標
7. **血紅蛋白** - 貧血狀態
8. **透析時間** - 治療參數
9. **年齡** - 人口統計學因子
10. **磷結合劑使用** - 藥物治療因子

## R語法實現

```r
# 載入必要套件
library(xgboost)       # XGBoost模型
library(randomForest)  # 隨機森林
library(e1071)         # SVM
library(nnet)          # 神經網路
library(caret)         # 機器學習框架
library(dplyr)         # 數據處理
library(ggplot2)       # 視覺化
library(pROC)          # ROC分析
library(SHAP)          # SHAP解釋
library(VIM)           # 缺失值處理
library(corrplot)      # 相關性分析
library(plotly)        # 互動式視覺化
library(reshape2)      # 數據重塑
library(gridExtra)     # 多圖排列

# iPTH預測系統框架
create_ipth_prediction_system <- function() {
  return(list(
    models = list(),
    features = list(),
    performance = list(),
    predictions = list(),
    shap_analysis = list()
  ))
}

# 數據預處理函數
preprocess_ipth_data <- function(data) {
  # 1. 處理缺失值
  data_imputed <- VIM::irmi(data, mixed = names(data)[sapply(data, is.factor)])
  
  # 2. 創建iPTH分類
  data_processed <- data_imputed %>%
    mutate(
      # iPTH三分類
      ipth_category = case_when(
        ipth < 150 ~ "Low",
        ipth >= 150 & ipth < 600 ~ "Target",
        ipth >= 600 ~ "High"
      ),
      
      # iPTH二分類（SHPT vs 非SHPT）
      shpt_status = ifelse(ipth >= 600, "SHPT", "Non_SHPT"),
      
      # 鈣磷乘積
      ca_p_product = serum_calcium * serum_phosphorus,
      
      # 鈣磷比值
      ca_p_ratio = serum_calcium / serum_phosphorus,
      
      # 骨代謝異常指標
      bone_metabolism_abnormal = case_when(
        serum_calcium < 8.5 | serum_calcium > 10.5 ~ "Calcium_Abnormal",
        serum_phosphorus < 3.5 | serum_phosphorus > 5.5 ~ "Phosphorus_Abnormal",
        alkaline_phosphatase > 120 ~ "ALP_High",
        TRUE ~ "Normal"
      ),
      
      # 透析充分性分組
      dialysis_adequacy = case_when(
        kt_v < 1.2 ~ "Inadequate",
        kt_v >= 1.2 & kt_v < 1.4 ~ "Adequate",
        kt_v >= 1.4 ~ "Optimal"
      ),
      
      # 營養狀態評估
      nutrition_status = case_when(
        albumin < 3.5 ~ "Malnutrition",
        albumin >= 3.5 & albumin < 4.0 ~ "At_Risk",
        albumin >= 4.0 ~ "Good"
      ),
      
      # 貧血嚴重程度
      anemia_severity = case_when(
        hemoglobin < 10 ~ "Severe",
        hemoglobin >= 10 & hemoglobin < 11 ~ "Moderate",
        hemoglobin >= 11 & hemoglobin < 12 ~ "Mild",
        hemoglobin >= 12 ~ "Normal"
      ),
      
      # 炎症狀態
      inflammation_status = case_when(
        crp > 10 ~ "High",
        crp > 3 ~ "Moderate",
        TRUE ~ "Low"
      ),
      
      # 藥物使用模式
      vitamin_d_usage = case_when(
        active_vitamin_d_dose == 0 ~ "None",
        active_vitamin_d_dose <= 1 ~ "Low",
        active_vitamin_d_dose <= 2 ~ "Moderate",
        TRUE ~ "High"
      ),
      
      # 磷結合劑使用
      phosphate_binder_usage = case_when(
        phosphate_binder_dose == 0 ~ "None",
        phosphate_binder_dose <= 1000 ~ "Low",
        phosphate_binder_dose <= 2000 ~ "Moderate",
        TRUE ~ "High"
      ),
      
      # 透析年資分組
      dialysis_vintage_group = case_when(
        dialysis_vintage < 1 ~ "New",
        dialysis_vintage < 3 ~ "Intermediate",
        dialysis_vintage < 5 ~ "Experienced",
        TRUE ~ "Long_term"
      ),
      
      # 年齡分組
      age_group = case_when(
        age < 50 ~ "Young",
        age < 65 ~ "Middle",
        age < 75 ~ "Elderly",
        TRUE ~ "Very_Elderly"
      ),
      
      # 併發症負擔
      comorbidity_score = diabetes + hypertension + cardiovascular_disease + 
                         cerebrovascular_disease + malignancy,
      
      # 骨病變風險分層
      bone_disease_risk = case_when(
        ipth >= 600 & ca_p_product > 55 ~ "Very_High",
        ipth >= 600 | ca_p_product > 55 ~ "High",
        ipth >= 300 | ca_p_product > 45 ~ "Moderate",
        TRUE ~ "Low"
      )
    ) %>%
    group_by(patient_id) %>%
    mutate(
      # 患者歷史iPTH趨勢
      ipth_trend = ifelse(n() > 2, 
                         lm(ipth ~ month_sequence)$coefficients[2], 
                         0),
      
      # iPTH變異性
      ipth_variability = sd(ipth, na.rm = TRUE),
      
      # 治療反應性
      treatment_response = ifelse(n() > 3,
                                 cor(active_vitamin_d_dose, lag(ipth, 1), use = "complete.obs"),
                                 0),
      
      # 最近3個月iPTH平均值
      ipth_3month_avg = rollmean(ipth, k = 3, fill = NA, align = "right"),
      
      # iPTH控制穩定性
      ipth_stability = ifelse(n() > 6,
                             sd(tail(ipth, 6), na.rm = TRUE),
                             NA)
    ) %>%
    ungroup()
  
  # 3. 特徵標準化
  numeric_vars <- sapply(data_processed, is.numeric)
  target_vars <- c("ipth", "ipth_category", "shpt_status")
  numeric_vars[target_vars] <- FALSE
  
  data_processed[numeric_vars] <- scale(data_processed[numeric_vars])
  
  # 4. 處理分類變數
  categorical_vars <- c("ipth_category", "shpt_status", "bone_metabolism_abnormal",
                       "dialysis_adequacy", "nutrition_status", "anemia_severity",
                       "inflammation_status", "vitamin_d_usage", "phosphate_binder_usage",
                       "dialysis_vintage_group", "age_group", "bone_disease_risk")
  
  for (var in categorical_vars) {
    if (var %in% names(data_processed)) {
      data_processed[[var]] <- as.factor(data_processed[[var]])
    }
  }
  
  return(data_processed)
}

# 創建時間序列特徵
create_temporal_features <- function(data, months = 3) {
  # 按患者和時間排序
  data_sorted <- data %>%
    arrange(patient_id, date) %>%
    group_by(patient_id) %>%
    mutate(
      # 滾動平均值
      ipth_rolling_mean = rollmean(ipth, k = months, fill = NA, align = "right"),
      ca_rolling_mean = rollmean(serum_calcium, k = months, fill = NA, align = "right"),
      p_rolling_mean = rollmean(serum_phosphorus, k = months, fill = NA, align = "right"),
      
      # 滾動標準差
      ipth_rolling_sd = rollapply(ipth, width = months, FUN = sd, fill = NA, align = "right"),
      
      # 變化率
      ipth_change_rate = (ipth - lag(ipth, 1)) / lag(ipth, 1),
      ca_change_rate = (serum_calcium - lag(serum_calcium, 1)) / lag(serum_calcium, 1),
      p_change_rate = (serum_phosphorus - lag(serum_phosphorus, 1)) / lag(serum_phosphorus, 1),
      
      # 治療調整指標
      vitamin_d_change = active_vitamin_d_dose - lag(active_vitamin_d_dose, 1),
      binder_change = phosphate_binder_dose - lag(phosphate_binder_dose, 1),
      
      # 季節性特徵
      month = month(date),
      season = case_when(
        month %in% c(12, 1, 2) ~ "Winter",
        month %in% c(3, 4, 5) ~ "Spring",
        month %in% c(6, 7, 8) ~ "Summer",
        month %in% c(9, 10, 11) ~ "Fall"
      )
    ) %>%
    ungroup()
  
  return(data_sorted)
}

# XGBoost模型構建
create_xgboost_ipth_model <- function(train_data, target_var = "ipth_category") {
  # 特徵選擇（全部52個特徵）
  feature_vars <- c("serum_calcium", "serum_phosphorus", "alkaline_phosphatase",
                   "active_vitamin_d_dose", "kt_v", "albumin", "hemoglobin",
                   "dialysis_time", "age", "phosphate_binder_dose",
                   "creatinine", "bun", "sodium", "potassium", "chloride",
                   "total_protein", "crp", "platelet", "wbc", "urr",
                   "ca_p_product", "ca_p_ratio", "comorbidity_score",
                   "dialysis_vintage", "ipth_trend", "ipth_variability",
                   "treatment_response", "ipth_3month_avg", "ipth_stability")
  
  # 準備數據
  X_train <- train_data[, feature_vars]
  y_train <- train_data[[target_var]]
  
  # 處理缺失值
  X_train[is.na(X_train)] <- 0
  
  # 將分類標籤轉換為數值
  if (is.factor(y_train)) {
    label_mapping <- setNames(0:(nlevels(y_train)-1), levels(y_train))
    y_train_numeric <- as.numeric(y_train) - 1
  } else {
    y_train_numeric <- y_train
  }
  
  # 轉換為XGBoost數據格式
  dtrain <- xgb.DMatrix(
    data = as.matrix(X_train),
    label = y_train_numeric
  )
  
  # 模型參數
  params <- list(
    objective = "multi:softprob",
    num_class = length(unique(y_train_numeric)),
    eval_metric = "mlogloss",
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
  
  return(list(
    model = xgb_model, 
    features = feature_vars, 
    cv_results = cv_results,
    label_mapping = if(exists("label_mapping")) label_mapping else NULL
  ))
}

# 多模型比較
create_ensemble_ipth_models <- function(train_data) {
  # 準備特徵和目標變數
  feature_vars <- c("serum_calcium", "serum_phosphorus", "alkaline_phosphatase",
                   "active_vitamin_d_dose", "kt_v", "albumin", "hemoglobin",
                   "dialysis_time", "age", "phosphate_binder_dose",
                   "creatinine", "bun", "sodium", "potassium", "chloride")
  
  X_train <- train_data[, feature_vars]
  y_train <- as.factor(train_data$ipth_category)
  
  # 處理缺失值
  X_train[is.na(X_train)] <- 0
  
  # 交叉驗證設置
  train_control <- trainControl(
    method = "cv",
    number = 5,
    classProbs = TRUE,
    summaryFunction = multiClassSummary,
    savePredictions = TRUE
  )
  
  # 1. XGBoost (已在上面實現)
  xgb_model <- create_xgboost_ipth_model(train_data)
  
  # 2. 隨機森林
  rf_model <- train(
    x = X_train,
    y = y_train,
    method = "rf",
    trControl = train_control,
    metric = "AUC",
    tuneLength = 3,
    ntree = 500
  )
  
  # 3. SVM
  svm_model <- train(
    x = X_train,
    y = y_train,
    method = "svmRadial",
    trControl = train_control,
    metric = "AUC",
    tuneLength = 3
  )
  
  # 4. 邏輯回歸
  lr_model <- train(
    x = X_train,
    y = y_train,
    method = "multinom",
    trControl = train_control,
    metric = "AUC",
    trace = FALSE
  )
  
  # 5. 神經網路
  nn_model <- train(
    x = X_train,
    y = y_train,
    method = "nnet",
    trControl = train_control,
    metric = "AUC",
    tuneLength = 3,
    trace = FALSE
  )
  
  return(list(
    xgboost = xgb_model,
    randomforest = rf_model,
    svm = svm_model,
    logistic = lr_model,
    neuralnet = nn_model
  ))
}

# 模型評估函數
evaluate_ipth_models <- function(models, test_data, target_var = "ipth_category") {
  results <- list()
  
  # 準備測試數據
  feature_vars <- c("serum_calcium", "serum_phosphorus", "alkaline_phosphatase",
                   "active_vitamin_d_dose", "kt_v", "albumin", "hemoglobin",
                   "dialysis_time", "age", "phosphate_binder_dose",
                   "creatinine", "bun", "sodium", "potassium", "chloride")
  
  X_test <- test_data[, feature_vars]
  X_test[is.na(X_test)] <- 0
  y_test <- test_data[[target_var]]
  
  # 評估XGBoost
  xgb_pred_prob <- predict(models$xgboost$model, as.matrix(X_test))
  xgb_pred_class <- apply(xgb_pred_prob, 1, which.max) - 1
  
  # 轉換回原始標籤
  if (!is.null(models$xgboost$label_mapping)) {
    label_names <- names(models$xgboost$label_mapping)
    xgb_pred_class_labels <- label_names[xgb_pred_class + 1]
  } else {
    xgb_pred_class_labels <- xgb_pred_class
  }
  
  results$xgboost <- calculate_multiclass_metrics(y_test, xgb_pred_class_labels, xgb_pred_prob)
  
  # 評估其他模型
  for (model_name in c("randomforest", "svm", "logistic", "neuralnet")) {
    if (model_name %in% names(models)) {
      pred_prob <- predict(models[[model_name]], X_test, type = "prob")
      pred_class <- predict(models[[model_name]], X_test)
      
      results[[model_name]] <- calculate_multiclass_metrics(y_test, pred_class, pred_prob)
    }
  }
  
  return(results)
}

# 多分類性能指標計算
calculate_multiclass_metrics <- function(y_true, y_pred, y_prob) {
  # 混淆矩陣
  cm <- table(Predicted = y_pred, Actual = y_true)
  
  # 整體準確率
  accuracy <- sum(diag(cm)) / sum(cm)
  
  # 計算每個類別的指標
  classes <- unique(c(as.character(y_true), as.character(y_pred)))
  class_metrics <- list()
  
  for (class in classes) {
    tp <- cm[class, class]
    fp <- sum(cm[class, ]) - tp
    fn <- sum(cm[, class]) - tp
    tn <- sum(cm) - tp - fp - fn
    
    precision <- ifelse(tp + fp == 0, 0, tp / (tp + fp))
    recall <- ifelse(tp + fn == 0, 0, tp / (tp + fn))
    f1 <- ifelse(precision + recall == 0, 0, 2 * precision * recall / (precision + recall))
    
    class_metrics[[class]] <- list(
      precision = precision,
      recall = recall,
      f1_score = f1
    )
  }
  
  # 加權平均指標
  class_weights <- table(y_true) / length(y_true)
  weighted_precision <- sum(sapply(names(class_weights), function(c) 
    class_metrics[[c]]$precision * class_weights[c]))
  weighted_recall <- sum(sapply(names(class_weights), function(c) 
    class_metrics[[c]]$recall * class_weights[c]))
  weighted_f1 <- sum(sapply(names(class_weights), function(c) 
    class_metrics[[c]]$f1_score * class_weights[c]))
  
  # 多分類AUC
  if (is.matrix(y_prob) && ncol(y_prob) == length(classes)) {
    auc_scores <- list()
    for (i in 1:length(classes)) {
      class_name <- classes[i]
      binary_true <- ifelse(y_true == class_name, 1, 0)
      if (length(unique(binary_true)) > 1) {
        roc_obj <- roc(binary_true, y_prob[, i])
        auc_scores[[class_name]] <- auc(roc_obj)
      } else {
        auc_scores[[class_name]] <- NA
      }
    }
    weighted_auc <- mean(unlist(auc_scores), na.rm = TRUE)
  } else {
    weighted_auc <- NA
  }
  
  return(list(
    accuracy = accuracy,
    weighted_precision = weighted_precision,
    weighted_recall = weighted_recall,
    weighted_f1 = weighted_f1,
    weighted_auc = weighted_auc,
    class_metrics = class_metrics,
    confusion_matrix = cm
  ))
}

# SHAP特徵重要性分析
analyze_ipth_shap_importance <- function(xgb_model, test_data) {
  # 準備數據
  feature_vars <- xgb_model$features
  X_test <- as.matrix(test_data[, feature_vars])
  X_test[is.na(X_test)] <- 0
  
  # 計算SHAP值
  shap_values <- predict(xgb_model$model, X_test, predcontrib = TRUE)
  
  # 計算特徵重要性
  if (is.array(shap_values) && length(dim(shap_values)) == 3) {
    # 多分類情況
    feature_importance <- data.frame(
      Feature = feature_vars,
      Importance = apply(abs(shap_values[, 1:length(feature_vars), 1]), 2, mean)
    ) %>%
      arrange(desc(Importance))
  } else {
    # 二分類情況
    feature_importance <- data.frame(
      Feature = feature_vars,
      Importance = apply(abs(shap_values[, 1:length(feature_vars)]), 2, mean)
    ) %>%
      arrange(desc(Importance))
  }
  
  return(list(
    shap_values = shap_values,
    feature_importance = feature_importance
  ))
}

# iPTH風險分層
classify_ipth_risk <- function(ipth_value, ca_value, p_value) {
  ca_p_product <- ca_value * p_value
  
  risk_level <- case_when(
    ipth_value >= 800 & ca_p_product > 65 ~ "Critical",
    ipth_value >= 600 & ca_p_product > 55 ~ "Very_High",
    ipth_value >= 600 | ca_p_product > 55 ~ "High",
    ipth_value >= 300 | ca_p_product > 45 ~ "Moderate",
    ipth_value < 150 ~ "Low_iPTH",
    TRUE ~ "Target"
  )
  
  return(risk_level)
}

# 臨床決策支持函數
clinical_ipth_assessment <- function(models, patient_data) {
  # 使用最佳模型（XGBoost）進行預測
  best_model <- models$xgboost
  
  # 準備患者數據
  X_patient <- as.matrix(patient_data[, best_model$features])
  X_patient[is.na(X_patient)] <- 0
  
  # 預測iPTH類別概率
  ipth_prob <- predict(best_model$model, X_patient)
  
  # 獲取最可能的類別
  if (is.matrix(ipth_prob)) {
    predicted_class_idx <- which.max(ipth_prob[1, ])
    if (!is.null(best_model$label_mapping)) {
      predicted_class <- names(best_model$label_mapping)[predicted_class_idx]
    } else {
      predicted_class <- predicted_class_idx - 1
    }
    confidence <- max(ipth_prob[1, ])
  } else {
    predicted_class <- "Unknown"
    confidence <- 0
  }
  
  # 風險分層
  current_ipth <- patient_data$ipth
  current_ca <- patient_data$serum_calcium
  current_p <- patient_data$serum_phosphorus
  
  risk_level <- classify_ipth_risk(current_ipth, current_ca, current_p)
  
  # 生成臨床建議
  recommendations <- generate_ipth_recommendations(patient_data, predicted_class, risk_level)
  
  return(list(
    predicted_ipth_category = predicted_class,
    prediction_confidence = confidence,
    current_risk_level = risk_level,
    recommendations = recommendations,
    probability_distribution = if(is.matrix(ipth_prob)) ipth_prob[1, ] else NULL
  ))
}

# 生成iPTH管理建議
generate_ipth_recommendations <- function(patient_data, predicted_class, risk_level) {
  recommendations <- list()
  
  # 基於預測類別的建議
  if (predicted_class == "High" || risk_level %in% c("Critical", "Very_High", "High")) {
    recommendations$urgency <- "High"
    recommendations$monitoring <- "Increase monitoring frequency to monthly"
    recommendations$treatment <- c(
      "Consider increasing active vitamin D dose",
      "Optimize phosphate binder therapy",
      "Evaluate for calcimimetic therapy (cinacalcet)",
      "Consider parathyroidectomy if medical therapy fails"
    )
    recommendations$targets <- c(
      "Target iPTH: 150-600 pg/ml",
      "Target Ca×P product: <55 mg²/dl²",
      "Target serum calcium: 8.5-10.5 mg/dl",
      "Target serum phosphorus: 3.5-5.5 mg/dl"
    )
  } else if (predicted_class == "Target") {
    recommendations$urgency <- "Routine"
    recommendations$monitoring <- "Continue current monitoring schedule"
    recommendations$treatment <- c(
      "Maintain current therapy",
      "Monitor for treatment adherence",
      "Adjust doses based on trends"
    )
  } else if (predicted_class == "Low") {
    recommendations$urgency <- "Moderate"
    recommendations$monitoring <- "Monitor for adynamic bone disease"
    recommendations$treatment <- c(
      "Consider reducing active vitamin D dose",
      "Evaluate calcium intake",
      "Monitor bone turnover markers"
    )
  }
  
  # 基於特定實驗室值的建議
  if (patient_data$serum_calcium > 10.5) {
    recommendations$treatment <- c(recommendations$treatment,
                                  "Address hypercalcemia - reduce calcium-based binders")
  }
  
  if (patient_data$serum_phosphorus > 5.5) {
    recommendations$treatment <- c(recommendations$treatment,
                                  "Intensify phosphorus control - dietary counseling and binder optimization")
  }
  
  if (patient_data$ca_p_product > 55) {
    recommendations$treatment <- c(recommendations$treatment,
                                  "Critical: Ca×P product >55 - immediate intervention required")
  }
  
  # 基於透析充分性的建議
  if (patient_data$kt_v < 1.2) {
    recommendations$treatment <- c(recommendations$treatment,
                                  "Improve dialysis adequacy - may help with mineral metabolism")
  }
  
  return(recommendations)
}

# 主要分析流程
main_ipth_analysis <- function(data) {
  # 數據預處理
  processed_data <- preprocess_ipth_data(data)
  
  # 創建時間序列特徵
  temporal_data <- create_temporal_features(processed_data, months = 3)
  
  # 分割數據（80/20）
  set.seed(123)
  train_idx <- createDataPartition(temporal_data$ipth_category, p = 0.8, list = FALSE)
  train_data <- temporal_data[train_idx, ]
  test_data <- temporal_data[-train_idx, ]
  
  # 創建多個模型
  models <- create_ensemble_ipth_models(train_data)
  
  # 評估模型性能
  performance <- evaluate_ipth_models(models, test_data)
  
  # SHAP分析
  shap_analysis <- analyze_ipth_shap_importance(models$xgboost, test_data)
  
  # 臨床決策支持示例
  sample_patient <- test_data[1, ]
  clinical_assessment <- clinical_ipth_assessment(models, sample_patient)
  
  return(list(
    models = models,
    performance = performance,
    shap_analysis = shap_analysis,
    clinical_assessment = clinical_assessment,
    processed_data = temporal_data
  ))
}

# 視覺化結果
plot_ipth_results <- function(analysis_results) {
  # 模型性能比較
  performance_df <- data.frame()
  for (model_name in names(analysis_results$performance)) {
    perf <- analysis_results$performance[[model_name]]
    performance_df <- rbind(performance_df, data.frame(
      Model = model_name,
      Accuracy = perf$accuracy,
      Weighted_AUC = perf$weighted_auc,
      Weighted_F1 = perf$weighted_f1,
      Weighted_Precision = perf$weighted_precision
    ))
  }
  
  # AUC比較圖
  auc_plot <- ggplot(performance_df, aes(x = reorder(Model, Weighted_AUC), y = Weighted_AUC, fill = Model)) +
    geom_col(alpha = 0.7) +
    geom_text(aes(label = round(Weighted_AUC, 3)), vjust = -0.5) +
    labs(title = "iPTH Prediction Model Performance Comparison",
         x = "Model", y = "Weighted Area Under Curve (AUC)") +
    theme_minimal() +
    coord_flip() +
    ylim(0, 1)
  
  # 特徵重要性圖
  importance_plot <- ggplot(head(analysis_results$shap_analysis$feature_importance, 15), 
                           aes(x = reorder(Feature, Importance), y = Importance)) +
    geom_col(fill = "steelblue", alpha = 0.7) +
    labs(title = "Top 15 Feature Importance for iPTH Prediction",
         x = "Features", y = "SHAP Importance") +
    theme_minimal() +
    coord_flip()
  
  # iPTH分布圖
  ipth_dist_plot <- ggplot(analysis_results$processed_data, aes(x = ipth, fill = ipth_category)) +
    geom_histogram(bins = 50, alpha = 0.7) +
    geom_vline(xintercept = c(150, 600), linetype = "dashed", color = "red") +
    labs(title = "iPTH Distribution by Category",
         x = "iPTH (pg/ml)", y = "Frequency") +
    theme_minimal() +
    scale_fill_manual(values = c("Low" = "blue", "Target" = "green", "High" = "red"))
  
  # 鈣磷乘積vs iPTH散點圖
  ca_p_plot <- ggplot(analysis_results$processed_data, 
                     aes(x = ca_p_product, y = ipth, color = ipth_category)) +
    geom_point(alpha = 0.6) +
    geom_hline(yintercept = c(150, 600), linetype = "dashed") +
    geom_vline(xintercept = 55, linetype = "dashed") +
    labs(title = "iPTH vs Ca×P Product",
         x = "Ca×P Product (mg²/dl²)", y = "iPTH (pg/ml)") +
    theme_minimal() +
    scale_color_manual(values = c("Low" = "blue", "Target" = "green", "High" = "red"))
  
  return(list(
    auc_plot = auc_plot,
    importance_plot = importance_plot,
    ipth_dist_plot = ipth_dist_plot,
    ca_p_plot = ca_p_plot
  ))
}

# iPTH監測系統
create_ipth_monitoring_system <- function(models, patient_database) {
  monitoring_results <- list()
  
  for (patient_id in unique(patient_database$patient_id)) {
    patient_data <- patient_database[patient_database$patient_id == patient_id, ]
    
    # 為每個時間點進行iPTH預測
    ipth_assessments <- list()
    for (i in 1:nrow(patient_data)) {
      assessment <- clinical_ipth_assessment(models, patient_data[i, ])
      ipth_assessments <- append(ipth_assessments, list(assessment))
    }
    
    # 計算患者整體風險趨勢
    risk_levels <- sapply(ipth_assessments, function(x) x$current_risk_level)
    overall_risk <- names(sort(table(risk_levels), decreasing = TRUE))[1]
    
    # 治療建議整合
    all_recommendations <- lapply(ipth_assessments, function(x) x$recommendations)
    
    monitoring_results[[patient_id]] <- list(
      patient_id = patient_id,
      assessments = ipth_assessments,
      overall_risk_level = overall_risk,
      trend_analysis = analyze_ipth_trend(patient_data),
      integrated_recommendations = integrate_ipth_recommendations(all_recommendations)
    )
  }
  
  return(monitoring_results)
}

# iPTH趨勢分析
analyze_ipth_trend <- function(patient_data) {
  if (nrow(patient_data) < 3) {
    return(list(trend = "Insufficient_data", slope = NA))
  }
  
  # 線性趨勢分析
  trend_model <- lm(ipth ~ seq_along(ipth), data = patient_data)
  slope <- trend_model$coefficients[2]
  
  trend_direction <- case_when(
    slope > 50 ~ "Rapidly_Increasing",
    slope > 20 ~ "Increasing",
    slope > -20 ~ "Stable",
    slope > -50 ~ "Decreasing",
    TRUE ~ "Rapidly_Decreasing"
  )
  
  return(list(
    trend = trend_direction,
    slope = slope,
    r_squared = summary(trend_model)$r.squared
  ))
}

# 整合iPTH建議
integrate_ipth_recommendations <- function(recommendations_list) {
  # 提取所有建議的共同元素
  urgency_levels <- sapply(recommendations_list, function(x) x$urgency)
  most_urgent <- names(sort(table(urgency_levels), decreasing = TRUE))[1]
  
  # 整合治療建議
  all_treatments <- unlist(lapply(recommendations_list, function(x) x$treatment))
  common_treatments <- names(sort(table(all_treatments), decreasing = TRUE))[1:5]
  
  return(list(
    overall_urgency = most_urgent,
    priority_treatments = common_treatments,
    monitoring_frequency = ifelse(most_urgent == "High", "Monthly", "Quarterly")
  ))
}
```

## 重要發現

### 1. 模型性能突破
- **XGBoost最佳**: 加權AUROC達0.922，顯著優於其他模型
- **時間序列優勢**: 連續三個月數據比單月數據性能更佳
- **全特徵優勢**: 52個特徵比20個精選特徵表現更好
- **高風險識別**: 對iPTH > 600 pg/ml患者預測特別準確

### 2. 關鍵預測因子
- **血清磷**: 最重要預測因子，與iPTH密切相關
- **血清鈣**: 第二重要，鈣磷代謝核心指標
- **鹼性磷酸酶**: 骨代謝標記，反映骨轉換狀態
- **活性維生素D劑量**: 治療相關因子，直接影響iPTH

### 3. 臨床應用價值
- **早期識別**: 在iPTH檢測前預測高風險患者
- **治療優化**: 協助調整活性維生素D和磷結合劑劑量
- **監測頻率**: 指導個人化監測策略
- **併發症預防**: 預防骨病變和心血管併發症

### 4. 數據驅動優勢
- **大樣本**: 1,351名患者提供充足統計功效
- **長期追蹤**: 20年數據確保模型穩定性
- **多維度**: 52個特徵的綜合分析
- **真實世界**: 來自實際臨床環境的數據

## 技術創新

### 1. 時間序列整合
- **連續數據**: 使用連續三個月數據提高預測準確性
- **趨勢分析**: 考慮iPTH的時間變化趨勢
- **治療反應**: 評估治療調整的效果
- **穩定性評估**: 分析iPTH控制的穩定性

### 2. 多分類預測
- **三分類系統**: Low (<150), Target (150-600), High (≥600)
- **臨床相關**: 分類標準符合KDIGO指南
- **風險分層**: 不同類別對應不同管理策略
- **個人化治療**: 基於預測結果調整治療方案

### 3. SHAP可解釋性
- **特徵重要性**: 識別最重要的預測因子
- **臨床意義**: 特徵選擇符合病理生理機制
- **決策支持**: 提供具體的臨床建議
- **透明度**: 提高模型的臨床可接受性

## 與既往研究比較

### 1. 方法學優勢
- **機器學習應用**: 首次系統性使用ML預測iPTH
- **多模型比較**: 比較五種不同算法的性能
- **時間序列**: 考慮iPTH的時間動態變化
- **大數據**: 使用20年的長期追蹤數據

### 2. 臨床實用性
- **預測準確性**: 0.922的加權AUROC超越傳統方法
- **早期識別**: 能夠在症狀出現前識別高風險患者
- **治療指導**: 為臨床決策提供科學依據
- **成本效益**: 減少不必要的檢測和治療

## 研究限制

### 1. 數據限制
- **單中心研究**: 需要多中心驗證提高泛化能力
- **回顧性設計**: 前瞻性研究可提供更強證據
- **特徵選擇**: 可能存在重要特徵遺漏
- **數據品質**: 依賴電子病歷數據的完整性

### 2. 模型限制
- **複雜性**: 需要52個特徵，實施複雜
- **時間依賴**: 需要連續三個月數據
- **閾值設定**: 分類閾值可能需要調整
- **個體差異**: 未充分考慮個體間變異

### 3. 臨床應用限制
- **實施成本**: 需要完整的實驗室數據
- **技術要求**: 需要機器學習技術支持
- **醫師接受度**: 需要培訓和推廣
- **系統整合**: 與現有系統的整合挑戰

## 未來研究方向

### 1. 技術改進
- **深度學習**: 探索更複雜的神經網路模型
- **時間序列模型**: 使用LSTM或Transformer模型
- **多模態融合**: 整合影像和基因數據
- **聯邦學習**: 多中心合作而不共享原始數據

### 2. 臨床驗證
- **多中心研究**: 擴大研究規模和地理範圍
- **前瞻性驗證**: 設計前瞻性隨機對照試驗
- **干預研究**: 評估預測模型對臨床結果的影響
- **成本效益分析**: 評估經濟效益

### 3. 系統整合
- **電子病歷整合**: 與醫院資訊系統無縫整合
- **實時預測**: 開發實時iPTH預測系統
- **決策支持**: 建立智能臨床決策支持工具
- **品質改進**: 建立持續品質改進機制

## 結論
這項研究成功開發了高性能的機器學習模型，用於預測血液透析患者的每月iPTH水平，XGBoost模型達到了0.922的加權AUROC。研究使用了1,351名患者20年的追蹤數據，證明了連續三個月數據和全特徵集的優勢。

SHAP分析確定血清磷、血清鈣、鹼性磷酸酶和活性維生素D劑量為最重要的預測因子，這些發現符合鈣磷代謝的病理生理機制。模型對iPTH > 600 pg/ml的高風險患者預測特別準確，能夠早期識別SHPT患者。

研究的主要貢獻包括：(1) 建立了首個基於機器學習的iPTH預測模型；(2) 提供了大規模真實世界數據的驗證；(3) 使用SHAP提供了良好的模型可解釋性；(4) 為SHPT管理提供了科學的決策支持工具。

該模型的臨床價值在於能夠早期識別高風險患者，優化治療方案，改善骨代謝管理，預防骨病變和心血管併發症。未來需要進行多中心前瞻性驗證，並探索與其他臨床數據的整合，以進一步提高預測準確性和臨床實用性。這項研究為透析患者的精準醫療和個人化骨代謝管理提供了重要的技術基礎。

