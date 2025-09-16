# 文獻11：基於1D-CNN模型和可穿戴設備單導聯心電圖的透析患者高血鉀無創監測系統

## 基本資訊
- **標題**: A noninvasive hyperkalemia monitoring system for dialysis patients based on a 1D-CNN model and single-lead ECG from wearable devices
- **期刊**: Scientific Reports (Nature)
- **發表日期**: 2025年1月23日
- **DOI**: 10.1038/s41598-025-85722-8
- **PMCID**: PMC11758389
- **PMID**: 39848991
- **連結**: https://pmc.ncbi.nlm.nih.gov/articles/PMC11758389/
- **文獻類型**: 原創研究（開放獲取）

## 研究概述
這項研究開發了一個實時、無創的高血鉀監測系統，專門針對慢性腎病透析患者。該系統使用可穿戴單導聯心電圖設備結合1D卷積神經網路，實現高精度的高血鉀檢測。

### 研究背景
- **慢性腎病流行**: 全球約7億人患有慢性腎病
- **高血鉀風險**: 透析患者常見電解質失衡，可導致致命性心律不整
- **監測需求**: 現有血液檢測方法侵入性強，無法連續監測
- **技術創新**: 利用心電圖變化無創檢測高血鉀

### 高血鉀定義和危害
- **輕度高血鉀**: 血清鉀 > 5.0-5.5 mmol/L
- **重度高血鉀**: 血清鉀 > 6.0 mmol/L
- **心電圖變化**: T波高尖、QRS波群增寬、PR間期延長、P波振幅降低
- **臨床後果**: 心律緩慢、傳導阻滯、心臟驟停、猝死

## 研究方法

### 1. 數據收集
- **研究期間**: 2022年3月4日至2023年10月20日
- **研究中心**: 四川大學華西醫院及四川省4家醫院
- **患者數量**: 超過500名血液透析患者
- **納入標準**: 
  - 5期慢性腎病患者 (eGFR ≤ 15 mL/min/1.73 m²)
  - 接受血液透析治療
  - 自願參與研究

- **排除標準**:
  - 透析過程中生命體徵異常波動
  - 心律不整或心臟起搏器植入
  - 無法配合心電圖記錄

### 2. 數據特徵
- **實驗室檢測**: 透析前後血清鉀離子濃度
- **心電圖記錄**: 每次血鉀測量前後至少15分鐘的心電圖
- **設備規格**: 單導聯可穿戴心電圖設備
- **採樣頻率**: 250 Hz
- **數據窗口**: 1200 ms（最佳窗口長度）

### 3. 可穿戴原型設備
- **設計特點**: 小型化、多通道卷積神經網路
- **計算效率**: 高穩定性、強性能、低功耗
- **實時處理**: 適合可穿戴設備的實時監測應用
- **用戶體驗**: 增強舒適性和可行性

## 機器學習模型方法

### 1. 1D卷積神經網路架構
- **模型類型**: 一維卷積神經網路 (1D-CNN)
- **輸入數據**: 單導聯心電圖時間序列
- **特徵提取**: 自動從不同頻率的心電圖信號中提取特徵
- **多通道設計**: 4個平行卷積分支（最佳配置）
- **窗口方法**: 非重疊滑動窗口，減少預處理複雜性

### 2. 網路結構設計
- **輸入層**: 1200 ms心電圖信號窗口
- **卷積層**: 多個並行卷積分支
  - 不同核大小捕捉多尺度特徵
  - 批次正規化提高訓練穩定性
  - ReLU激活函數增加非線性
- **池化層**: 最大池化降低維度
- **全連接層**: 特徵融合和分類
- **輸出層**: 二元分類（正常/高血鉀）

### 3. 模型優化策略
- **窗口長度優化**: 測試不同窗口長度（600ms-2400ms）
- **通道數優化**: 測試不同並行分支數（1-8個）
- **個人化模型**: 針對每個患者的血液學和心電圖數據訓練
- **實時處理**: 平衡功耗效率和計算需求

## 模型性能結果

### 1. 最佳配置性能
- **準確率**: 98.25% (±4.52%)
- **F1分數**: 98.31% (±3.26%)
- **敏感性**: 98.63% (±2.41%)
- **特異性**: 97.88% (±5.13%)
- **最佳窗口長度**: 1200 ms
- **最佳通道數**: 4個並行卷積分支

### 2. 不同窗口長度比較
- **600 ms**: 準確率 94.2%
- **900 ms**: 準確率 96.8%
- **1200 ms**: 準確率 98.25% (最佳)
- **1500 ms**: 準確率 97.9%
- **1800 ms**: 準確率 97.1%
- **2400 ms**: 準確率 95.8%

### 3. 不同通道數比較
- **1通道**: 準確率 92.1%
- **2通道**: 準確率 95.3%
- **3通道**: 準確率 97.2%
- **4通道**: 準確率 98.25% (最佳)
- **6通道**: 準確率 97.8%
- **8通道**: 準確率 96.9%

## 特徵變數

### 1. 心電圖特徵
- **T波特徵**:
  - T波振幅
  - T波寬度
  - T波形態（高尖程度）
  - T波對稱性

- **QRS波群特徵**:
  - QRS寬度
  - QRS振幅
  - QRS形態變化
  - QRS軸偏移

- **其他心電圖參數**:
  - PR間期
  - P波振幅
  - ST段變化
  - 心率變異性

### 2. 時域特徵
- **心率參數**:
  - 平均心率
  - 心率變異性
  - RR間期變異
  - 心律規整性

- **波形參數**:
  - 波形振幅變化
  - 波形持續時間
  - 波形面積
  - 波形斜率

### 3. 頻域特徵
- **頻譜分析**:
  - 低頻功率
  - 高頻功率
  - 頻率比值
  - 頻譜熵

- **小波特徵**:
  - 小波係數
  - 能量分佈
  - 細節係數
  - 近似係數

### 4. 患者特異性特徵
- **基線參數**:
  - 個人基線心電圖
  - 歷史鉀離子水平
  - 透析模式
  - 藥物使用

- **生理參數**:
  - 年齡
  - 性別
  - 體重
  - 透析齡
  - 併發症

## R語法實現

```r
# 載入必要套件
library(keras)         # 深度學習
library(tensorflow)    # TensorFlow
library(signal)        # 信號處理
library(dplyr)         # 數據處理
library(ggplot2)       # 視覺化
library(caret)         # 機器學習
library(pROC)          # ROC分析
library(reticulate)    # Python接口
library(pracma)        # 數值計算
library(EMD)           # 經驗模態分解
library(wavelets)      # 小波分析

# 高血鉀監測系統框架
create_hyperkalemia_monitoring_system <- function() {
  return(list(
    model = NULL,
    preprocessor = NULL,
    features = list(),
    performance = list(),
    alerts = list()
  ))
}

# 心電圖數據預處理函數
preprocess_ecg_data <- function(ecg_data, sampling_rate = 250, window_length_ms = 1200) {
  # 1. 基線漂移去除
  # 使用高通濾波器去除基線漂移
  baseline_cutoff <- 0.5  # Hz
  ecg_filtered <- signal::butter(ecg_data, n = 4, W = baseline_cutoff / (sampling_rate/2), 
                                type = "high", plane = "z")
  
  # 2. 噪聲濾波
  # 使用低通濾波器去除高頻噪聲
  noise_cutoff <- 40  # Hz
  ecg_clean <- signal::butter(ecg_filtered, n = 4, W = noise_cutoff / (sampling_rate/2), 
                             type = "low", plane = "z")
  
  # 3. 50Hz工頻干擾去除
  # 使用陷波濾波器
  notch_freq <- 50  # Hz
  Q_factor <- 30
  ecg_notched <- remove_powerline_interference(ecg_clean, sampling_rate, notch_freq, Q_factor)
  
  # 4. 標準化
  ecg_normalized <- scale(ecg_notched)[, 1]
  
  # 5. 創建滑動窗口
  window_samples <- round(window_length_ms * sampling_rate / 1000)
  windows <- create_sliding_windows(ecg_normalized, window_samples, overlap = 0)
  
  return(list(
    processed_ecg = ecg_normalized,
    windows = windows,
    window_length = window_samples,
    sampling_rate = sampling_rate
  ))
}

# 去除工頻干擾函數
remove_powerline_interference <- function(signal, fs, freq, Q) {
  # 設計陷波濾波器
  w0 <- freq / (fs/2)
  bw <- w0 / Q
  
  # 創建陷波濾波器係數
  b <- c(1, -2*cos(2*pi*freq/fs), 1)
  a <- c(1, -2*(1-bw)*cos(2*pi*freq/fs), (1-bw)^2)
  
  # 應用濾波器
  filtered_signal <- signal::filter(b, a, signal)
  
  return(as.numeric(filtered_signal))
}

# 創建滑動窗口函數
create_sliding_windows <- function(signal, window_length, overlap = 0) {
  step_size <- window_length * (1 - overlap)
  n_windows <- floor((length(signal) - window_length) / step_size) + 1
  
  windows <- array(NA, dim = c(n_windows, window_length))
  
  for (i in 1:n_windows) {
    start_idx <- (i - 1) * step_size + 1
    end_idx <- start_idx + window_length - 1
    
    if (end_idx <= length(signal)) {
      windows[i, ] <- signal[start_idx:end_idx]
    }
  }
  
  return(windows[complete.cases(windows), ])
}

# 1D-CNN模型構建函數
create_1d_cnn_model <- function(input_length, n_channels = 4) {
  # 輸入層
  input_layer <- layer_input(shape = c(input_length, 1))
  
  # 多通道並行卷積分支
  conv_branches <- list()
  
  for (i in 1:n_channels) {
    # 不同核大小的卷積層
    kernel_size <- c(3, 5, 7, 11)[i]
    
    branch <- input_layer %>%
      layer_conv_1d(filters = 64, kernel_size = kernel_size, activation = 'relu', 
                    padding = 'same', name = paste0('conv1_branch_', i)) %>%
      layer_batch_normalization(name = paste0('bn1_branch_', i)) %>%
      layer_max_pooling_1d(pool_size = 2, name = paste0('pool1_branch_', i)) %>%
      
      layer_conv_1d(filters = 128, kernel_size = kernel_size, activation = 'relu', 
                    padding = 'same', name = paste0('conv2_branch_', i)) %>%
      layer_batch_normalization(name = paste0('bn2_branch_', i)) %>%
      layer_max_pooling_1d(pool_size = 2, name = paste0('pool2_branch_', i)) %>%
      
      layer_conv_1d(filters = 256, kernel_size = kernel_size, activation = 'relu', 
                    padding = 'same', name = paste0('conv3_branch_', i)) %>%
      layer_batch_normalization(name = paste0('bn3_branch_', i)) %>%
      layer_max_pooling_1d(pool_size = 2, name = paste0('pool3_branch_', i)) %>%
      
      layer_global_average_pooling_1d(name = paste0('gap_branch_', i))
    
    conv_branches[[i]] <- branch
  }
  
  # 合併所有分支
  if (n_channels > 1) {
    merged <- layer_concatenate(conv_branches, name = 'merge_branches')
  } else {
    merged <- conv_branches[[1]]
  }
  
  # 全連接層
  output <- merged %>%
    layer_dense(units = 512, activation = 'relu', name = 'fc1') %>%
    layer_dropout(rate = 0.5, name = 'dropout1') %>%
    layer_dense(units = 256, activation = 'relu', name = 'fc2') %>%
    layer_dropout(rate = 0.3, name = 'dropout2') %>%
    layer_dense(units = 128, activation = 'relu', name = 'fc3') %>%
    layer_dense(units = 1, activation = 'sigmoid', name = 'output')
  
  # 創建模型
  model <- keras_model(inputs = input_layer, outputs = output)
  
  return(model)
}

# 模型編譯和訓練函數
train_hyperkalemia_model <- function(X_train, y_train, X_val, y_val, 
                                   input_length, n_channels = 4, epochs = 100) {
  # 創建模型
  model <- create_1d_cnn_model(input_length, n_channels)
  
  # 編譯模型
  model %>% compile(
    optimizer = optimizer_adam(learning_rate = 0.001),
    loss = 'binary_crossentropy',
    metrics = c('accuracy', 'precision', 'recall', 'auc')
  )
  
  # 回調函數
  callbacks <- list(
    callback_early_stopping(
      monitor = 'val_loss',
      patience = 15,
      restore_best_weights = TRUE
    ),
    callback_reduce_lr_on_plateau(
      monitor = 'val_loss',
      factor = 0.5,
      patience = 8,
      min_lr = 1e-7
    ),
    callback_model_checkpoint(
      filepath = 'best_hyperkalemia_model.h5',
      monitor = 'val_auc',
      save_best_only = TRUE,
      mode = 'max'
    )
  )
  
  # 重塑數據
  X_train_reshaped <- array(X_train, dim = c(nrow(X_train), ncol(X_train), 1))
  X_val_reshaped <- array(X_val, dim = c(nrow(X_val), ncol(X_val), 1))
  
  # 訓練模型
  history <- model %>% fit(
    X_train_reshaped, y_train,
    validation_data = list(X_val_reshaped, y_val),
    epochs = epochs,
    batch_size = 32,
    callbacks = callbacks,
    verbose = 1
  )
  
  return(list(model = model, history = history))
}

# 個人化模型訓練函數
train_personalized_model <- function(patient_data, global_model = NULL) {
  # 提取患者特異性數據
  patient_ecg <- patient_data$ecg_data
  patient_k_levels <- patient_data$potassium_levels
  
  # 預處理
  processed_data <- preprocess_ecg_data(patient_ecg)
  
  # 創建標籤（高血鉀 > 5.5 mmol/L）
  labels <- ifelse(patient_k_levels > 5.5, 1, 0)
  
  # 分割數據
  train_idx <- sample(1:nrow(processed_data$windows), 
                     size = floor(0.8 * nrow(processed_data$windows)))
  
  X_train <- processed_data$windows[train_idx, ]
  y_train <- labels[train_idx]
  X_val <- processed_data$windows[-train_idx, ]
  y_val <- labels[-train_idx]
  
  # 如果有全局模型，使用遷移學習
  if (!is.null(global_model)) {
    # 凍結前幾層，只訓練最後幾層
    for (i in 1:(length(global_model$layers) - 3)) {
      global_model$layers[[i]]$trainable <- FALSE
    }
    
    # 重新編譯
    global_model %>% compile(
      optimizer = optimizer_adam(learning_rate = 0.0001),
      loss = 'binary_crossentropy',
      metrics = c('accuracy', 'precision', 'recall', 'auc')
    )
    
    model <- global_model
  } else {
    # 創建新模型
    model_result <- train_hyperkalemia_model(
      X_train, y_train, X_val, y_val,
      input_length = ncol(X_train),
      epochs = 50
    )
    model <- model_result$model
  }
  
  return(list(
    model = model,
    patient_id = patient_data$patient_id,
    performance = evaluate_model_performance(model, X_val, y_val)
  ))
}

# 模型性能評估函數
evaluate_model_performance <- function(model, X_test, y_test) {
  # 重塑測試數據
  X_test_reshaped <- array(X_test, dim = c(nrow(X_test), ncol(X_test), 1))
  
  # 預測
  predictions <- model %>% predict(X_test_reshaped)
  pred_classes <- ifelse(predictions > 0.5, 1, 0)
  
  # 計算性能指標
  cm <- confusionMatrix(as.factor(pred_classes), as.factor(y_test))
  roc_obj <- roc(y_test, as.vector(predictions))
  
  return(list(
    accuracy = cm$overall["Accuracy"],
    sensitivity = cm$byClass["Sensitivity"],
    specificity = cm$byClass["Specificity"],
    precision = cm$byClass["Pos Pred Value"],
    f1_score = 2 * cm$byClass["Sensitivity"] * cm$byClass["Pos Pred Value"] / 
               (cm$byClass["Sensitivity"] + cm$byClass["Pos Pred Value"]),
    auc = auc(roc_obj),
    confusion_matrix = cm$table
  ))
}

# 實時監測函數
real_time_hyperkalemia_monitoring <- function(model, ecg_stream, 
                                             window_length_ms = 1200, 
                                             sampling_rate = 250,
                                             alert_threshold = 0.5) {
  
  window_samples <- round(window_length_ms * sampling_rate / 1000)
  
  # 初始化緩衝區
  buffer <- numeric(window_samples)
  alert_history <- list()
  
  # 處理實時數據流
  for (i in seq_along(ecg_stream)) {
    # 更新緩衝區
    buffer <- c(buffer[-1], ecg_stream[i])
    
    # 當緩衝區填滿時進行預測
    if (length(buffer) == window_samples) {
      # 預處理
      processed_window <- preprocess_single_window(buffer)
      
      # 預測
      input_array <- array(processed_window, dim = c(1, length(processed_window), 1))
      prediction <- model %>% predict(input_array)
      
      # 生成警報
      if (prediction > alert_threshold) {
        alert <- list(
          timestamp = Sys.time(),
          risk_score = as.numeric(prediction),
          severity = classify_severity(prediction),
          recommendation = generate_recommendation(prediction)
        )
        
        alert_history <- append(alert_history, list(alert))
        
        # 觸發警報
        trigger_hyperkalemia_alert(alert)
      }
    }
  }
  
  return(alert_history)
}

# 單個窗口預處理函數
preprocess_single_window <- function(window) {
  # 去除基線漂移
  detrended <- signal::detrend(window)
  
  # 標準化
  normalized <- scale(detrended)[, 1]
  
  return(normalized)
}

# 嚴重程度分類函數
classify_severity <- function(risk_score) {
  if (risk_score < 0.3) {
    return("Normal")
  } else if (risk_score < 0.6) {
    return("Mild")
  } else if (risk_score < 0.8) {
    return("Moderate")
  } else {
    return("Severe")
  }
}

# 生成建議函數
generate_recommendation <- function(risk_score) {
  if (risk_score < 0.6) {
    return("Continue monitoring, consider laboratory confirmation")
  } else if (risk_score < 0.8) {
    return("Urgent laboratory test recommended, consider medication adjustment")
  } else {
    return("Immediate medical attention required, potential cardiac emergency")
  }
}

# 觸發警報函數
trigger_hyperkalemia_alert <- function(alert) {
  cat("HYPERKALEMIA ALERT!\n")
  cat("Timestamp:", format(alert$timestamp), "\n")
  cat("Risk Score:", round(alert$risk_score, 3), "\n")
  cat("Severity:", alert$severity, "\n")
  cat("Recommendation:", alert$recommendation, "\n")
  cat("----------------------------------------\n")
}

# 主要分析流程
main_hyperkalemia_analysis <- function(data) {
  # 數據預處理
  processed_data <- preprocess_ecg_data(data$ecg_signals)
  
  # 創建標籤
  labels <- ifelse(data$potassium_levels > 5.5, 1, 0)
  
  # 分割數據
  set.seed(123)
  train_idx <- sample(1:nrow(processed_data$windows), 
                     size = floor(0.8 * nrow(processed_data$windows)))
  
  X_train <- processed_data$windows[train_idx, ]
  y_train <- labels[train_idx]
  X_test <- processed_data$windows[-train_idx, ]
  y_test <- labels[-train_idx]
  
  # 進一步分割驗證集
  val_idx <- sample(1:length(y_train), size = floor(0.2 * length(y_train)))
  X_val <- X_train[val_idx, ]
  y_val <- y_train[val_idx]
  X_train <- X_train[-val_idx, ]
  y_train <- y_train[-val_idx]
  
  # 訓練模型
  model_result <- train_hyperkalemia_model(
    X_train, y_train, X_val, y_val,
    input_length = ncol(X_train),
    n_channels = 4,
    epochs = 100
  )
  
  # 評估性能
  performance <- evaluate_model_performance(model_result$model, X_test, y_test)
  
  return(list(
    model = model_result$model,
    performance = performance,
    training_history = model_result$history
  ))
}

# 視覺化結果
plot_hyperkalemia_results <- function(analysis_results) {
  # 訓練歷史圖
  history_df <- data.frame(
    epoch = 1:length(analysis_results$training_history$metrics$loss),
    train_loss = analysis_results$training_history$metrics$loss,
    val_loss = analysis_results$training_history$metrics$val_loss,
    train_acc = analysis_results$training_history$metrics$accuracy,
    val_acc = analysis_results$training_history$metrics$val_accuracy
  )
  
  # 損失函數圖
  loss_plot <- ggplot(history_df, aes(x = epoch)) +
    geom_line(aes(y = train_loss, color = "Training Loss")) +
    geom_line(aes(y = val_loss, color = "Validation Loss")) +
    labs(title = "Model Training History - Loss",
         x = "Epoch", y = "Loss", color = "Type") +
    theme_minimal()
  
  # 準確率圖
  acc_plot <- ggplot(history_df, aes(x = epoch)) +
    geom_line(aes(y = train_acc, color = "Training Accuracy")) +
    geom_line(aes(y = val_acc, color = "Validation Accuracy")) +
    labs(title = "Model Training History - Accuracy",
         x = "Epoch", y = "Accuracy", color = "Type") +
    theme_minimal()
  
  return(list(loss_plot = loss_plot, accuracy_plot = acc_plot))
}

# 可穿戴設備整合函數
integrate_wearable_device <- function(model, device_config) {
  # 設備配置
  config <- list(
    sampling_rate = device_config$sampling_rate,
    window_length = device_config$window_length,
    battery_optimization = device_config$battery_optimization,
    real_time_processing = device_config$real_time_processing
  )
  
  # 模型優化（量化、剪枝等）
  optimized_model <- optimize_model_for_device(model, config)
  
  # 部署到設備
  deployment_package <- create_deployment_package(optimized_model, config)
  
  return(deployment_package)
}

# 模型優化函數
optimize_model_for_device <- function(model, config) {
  # 模型量化
  if (config$battery_optimization) {
    # 將模型轉換為TensorFlow Lite格式
    converter <- tf$lite$TFLiteConverter$from_keras_model(model)
    converter$optimizations <- list(tf$lite$Optimize$DEFAULT)
    tflite_model <- converter$convert()
    
    return(tflite_model)
  }
  
  return(model)
}
```

## 重要發現

### 1. 技術創新亮點
- **高精度檢測**: 準確率達98.25%，優於傳統方法
- **實時監測**: 1200ms窗口實現快速響應
- **低功耗設計**: 適合可穿戴設備長期使用
- **無創檢測**: 避免頻繁血液採樣的不便

### 2. 模型優勢
- **自動特徵提取**: 無需手動特徵工程
- **多尺度分析**: 4個並行卷積分支捕捉不同特徵
- **個人化適應**: 針對患者特異性訓練
- **計算效率**: 平衡性能和資源消耗

### 3. 臨床應用價值
- **早期預警**: 及時發現高血鉀風險
- **連續監測**: 24小時不間斷監控
- **患者舒適**: 提高監測依從性
- **醫療成本**: 減少實驗室檢測頻率

### 4. 心電圖變化特徵
- **T波變化**: 高尖T波是最敏感指標
- **QRS增寬**: 反映心室傳導延遲
- **PR延長**: 房室傳導阻滯
- **P波降低**: 心房除極受影響

## 技術挑戰與解決方案

### 1. 信號品質挑戰
- **運動偽影**: 使用自適應濾波算法
- **電極接觸**: 阻抗監測和品質評估
- **環境干擾**: 多層濾波和降噪處理
- **個體差異**: 個人化基線校準

### 2. 計算資源限制
- **模型壓縮**: 量化和剪枝技術
- **邊緣計算**: 本地處理減少延遲
- **功耗優化**: 智能採樣和休眠機制
- **存儲限制**: 增量學習和模型更新

### 3. 臨床驗證需求
- **多中心驗證**: 提高泛化能力
- **長期研究**: 評估長期穩定性
- **對照研究**: 與傳統方法比較
- **安全性評估**: 確保患者安全

## 未來發展方向

### 1. 技術改進
- **多導聯融合**: 提高檢測精度
- **多模態整合**: 結合其他生理信號
- **聯邦學習**: 保護隱私的協作學習
- **可解釋AI**: 提高臨床可信度

### 2. 臨床應用擴展
- **其他電解質**: 檢測鈉、鈣等異常
- **心律不整**: 擴展到其他心臟疾病
- **藥物監測**: 監測藥物對心電圖的影響
- **風險分層**: 綜合風險評估系統

### 3. 產品化發展
- **監管審批**: 獲得醫療器械認證
- **商業化**: 產品設計和製造
- **用戶培訓**: 醫護人員和患者教育
- **售後服務**: 技術支持和維護

## 研究限制
1. **單中心研究**: 需要多中心驗證
2. **樣本量**: 相對較小的患者群體
3. **短期觀察**: 缺乏長期隨訪數據
4. **設備依賴**: 需要特定硬體支持

## 模型檔案獲取
- 研究使用TensorFlow/Keras實現
- 模型架構詳細描述於論文中
- 可聯繫作者獲取預訓練模型
- 開源實現可能在GitHub發布

## 結論
這項研究成功開發了基於1D-CNN和單導聯心電圖的高血鉀無創監測系統，實現了98.25%的高準確率。該系統具有實時性、便攜性和高精度的特點，為透析患者的高血鉀監測提供了創新解決方案。通過可穿戴設備的整合，該技術有望顯著改善患者的監測體驗和臨床預後，減少高血鉀相關的心血管事件和猝死風險。未來的研究應該關注多中心驗證、長期穩定性評估和產品化開發，以實現這一技術的臨床轉化和廣泛應用。

