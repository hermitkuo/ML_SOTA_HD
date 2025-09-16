| 臨床情境 / 企圖解決的問題                  | 典型輸入                       | 當前表現最佳/常勝模型家族                                                                              | 代表性成效（舉例）                                                  | 證據成熟度（外部驗證/試驗）                                                      |
| ------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------- |
| **透析中低血壓（IDH）預測**（提前 5–30 分鐘告警） | 連續生命徵象、超濾率、歷史事件、機台參數       | Gradient Boosting（XGBoost/LightGBM）、LSTM/Temporal Transformer；類別不平衡處理以 **CWGAN-GP** 等合成樣本法 | 多研究 AUC 常見 \~0.78–0.88；以類別不平衡強化的框架進一步提升召回率                 | 系統性回顧與多中心回顧性模型充足；開始見到針對不平衡的生成式強化框架（2025），但前瞻性臨床整合仍待擴充。([PubMed][1]) |
| **死亡率/住院風險分層**（3–12 個月）         | 月/季資料：化驗、處方、合併症、裝置資料       | XGBoost/Random Forest + SHAP（可解釋）與深度學習（多中心）                                                | 多數研究報告 AUC \~0.75–0.85，並提供 SHAP 重要特徵以利臨床解釋                 | 多中心前瞻性/外部驗證逐步增加，工具化與床邊整合中。([Nature][2])                             |
| **血管通路狹窄/血栓/通暢率預測**             | 實驗室與通路史、超音波/聲學訊號、操作紀錄      | XGBoost/Random Forest；非侵入式**聲學感測 + 輕量 CNN/ML**                                             | XGBoost 預測狹窄 AUC ≈0.83；聲學+ML 可作為門診監測                       | 回顧性與工程型研究活躍；長期通暢率預測工具逐步公開。([BioMed Central][3])                     |
| **貧血管理（Hb 預測、ESA/鐵劑劑量推薦）**      | 連續 Hb、ESA/鐵劑劑量、炎症/營養指標     | 序列模型（RNN/LSTM）、GBM；策略學習/政策優化逐步導入                                                           | 可在 4–8 週 Hb 預測誤差 <6% 的報告；**RCT/準實驗**顯示 AI 可減少 ESA 用量且維持 Hb | 少數隨機化或準實驗證據已出現，是臨床落地最積極領域之一。([科學直接][4])                             |
| **透析充分性（Kt/V）非侵入式/預測**          | 透析前後生命徵象、處方、機台參數           | GBM/隨機森林，少量序列 DL                                                                           | 多數研究顯示可準確分類/回歸 spKt/V 是否達標                                 | 外部驗證逐步累積，適合做作業流程輔助判讀。([PMC][5])                                     |
| **乾體重/容量狀態決策**（超濾目標與間置體液）       | 臨床症狀、體重變化、BIS/LUS 影像、BP 動態 | 隨機森林/GBM；**多模態**（LUS+臨床）結合注意力機制；聯邦式學習初探                                                    | 單中心 RF 對「是否調整乾體重」的分類達可用水準；多模態模型在 fluid overload 分類優於單一模態   | 回顧性證據為主；BIS/LUS 整合與聯邦學習正興起。([PubMed][6])                            |
| **血壓/心血管事件短期預測**                | 透析前後 BP、IDWG、處方與歷史         | GBM/Elastic-Net；兒少與成人族群皆有嘗試                                                                | 兒少族群的透析後 BP 預測顯示 ML 優於傳統規則                                 | 族群與中心差異大，需更多跨院資料。([Nature][7])                                      |
| **HDF 對流量/處方動態預測**              | 歷史對流量、治療參數                 | \*\*Online Super Learner（動態超學習）\*\*組合式學習                                                   | 個體化動態預測優於單一學習器，具良好校準與淨效益                                   | 方法學與評估框架先行，臨床導入尚早。([arXiv][8])                                      |
| **通用綜述與實務盤點**                   | —                          | —                                                                                          | —                                                          | 2024–2025 的腎臟 AI 綜述彙整了臨床可行場景、資料/治理挑戰與前景。([科學直接][9])                 |

[1]: https://pubmed.ncbi.nlm.nih.gov/40317447/?utm_source=chatgpt.com "Prediction of intradialytic hypotension by machine learning"
[2]: https://www.nature.com/articles/s41598-024-80900-6?utm_source=chatgpt.com "Predicting early mortality in hemodialysis patients: a deep ..."
[3]: https://eurjmedres.biomedcentral.com/articles/10.1186/s40001-025-02490-x?utm_source=chatgpt.com "Machine learning-based risk prediction model for ..."
[4]: https://www.sciencedirect.com/science/article/abs/pii/S0933365719307304?utm_source=chatgpt.com "A recurrent neural network approach to predicting ..."
[5]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11556278/?utm_source=chatgpt.com "Prediction of dialysis adequacy using data-driven machine ..."
[6]: https://pubmed.ncbi.nlm.nih.gov/37386392/?utm_source=chatgpt.com "Predicting dry weight change in Hemodialysis patients ..."
[7]: https://www.nature.com/articles/s41598-023-46171-3?utm_source=chatgpt.com "Machine learning models to predict post-dialysis blood ..."
[8]: https://arxiv.org/abs/2310.08479?utm_source=chatgpt.com "Personalised dynamic super learning: an application in predicting hemodiafiltration convection volumes"
[9]: https://www.sciencedirect.com/science/article/pii/S2590059524000797?utm_source=chatgpt.com "Precision Dialysis: Leveraging Big Data and Artificial ..."



| 子題                                   | 臨床痛點                       | 當前 SOTA / 實務做法（模型與方法）                                                                                         | 近期代表性證據或趨勢                                                                  |
| ------------------------------------ | -------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| **1. 透析中低血壓（IDH）與血壓波動**              | 提前 15–60 分鐘預警，控制告警量與可採納性   | 表格＋時間序列融合：GBM（XGBoost/LightGBM）在中小型資料最穩；長序列採 **Transformer/LSTM**；臨床可解釋性以 **SHAP** 標配；**儀錶板落地**可達 60 分鐘前高風險辨識 | 2024–2025 多篇系統性回顧與實作研究支持；可視化儀錶板提前 60 分鐘預警已驗證。([Cureus][1])                  |
| **2. 高血鉀（Hyperkalemia）早期偵測**         | 抽血頻率不足與延遲，需非侵入或近即時監測       | 多變量 ML（二分類）或持續監測裝置訊號 + ML；臨床路徑上與**救急風險**與**治療反應**聯動                                                           | 2024–2025 有非侵入即時監測與不良事件/療效預測報告。([PMC][2])                                   |
| **3. ESA/鐵劑劑量建議（貧血管理）**              | 降低 ESA DDD、維持 Hb 區間，避免過度治療 | 由「Hb 預測」進化為**策略學習/政策建議**；常用 GBM 或序列 DL，並做**決策曲線分析（DCA）**與**準實驗/小型 RCT**評估                                     | 近年顯示能在維持 Hb 的同時**降低用量**（實務價值最高之一）。([PMC][3])                                |
| **4. 透析充分性（Kt/V）與非侵入預測**             | 降低抽血成本、提升月檢校準              | GBM/隨機森林＋機台參數/生命徵象連續資料，回歸或達標分類                                                                                | 單多中心皆有成果，近年續有以常規與透析中變數預測的證據。([PMC][4])                                      |
| **5. 乾體重/容量狀態與 UF 目標**               | 體液負荷評估不一致；需要可行的跨訊號整合       | **多模態**（LUS 影像 + 臨床表格/BIS）＋注意力機制或 GBM；跨院資料以**聯邦學習**初探                                                         | 多模態在 fluid overload 分類優於單一訊號；跨院 FL 仍在探索階段。([科學直接][5])                       |
| **6. 血管通路（狹窄/血栓/功能不良）**              | 事件偵測延遲、侵入性監測負擔             | 非侵入**聲學訊號 + 輕量 CNN/ML**；時頻/小波轉換 + ML；結合臨床變項之 GBM                                                              | 2024–2025 有以**麥克風/電子聽診**＋小波＋ML 預測顯著狹窄的研究；亦有 DL 預測通路失效。([MDPI][6])           |
| **7. 血流感染（BSI）/導管相關感染風險**            | 早期偵測與抗生素起始時機               | 以實驗室趨勢＋生理資料的 ML 二分類；成本敏感學習提升陰性預測                                                                              | 2024–2025 有大型隊列（血培＋ 36 項生化）早期 BSI 偵測模型報告；亦有 CRBSI 風險因子綜述可作特徵庫。([Nature][7]) |
| **8. 住院/30 日再入院風險**                  | 轉銜管理與床資調度                  | 多模態表格 ML（RF/GBM），結合社會/照護因素；**讀取後路徑建議**                                                                        | 2024–2025 多篇老年與腎臟照護族群的 30 日再入院模型（多模態）。([amjmed.com][8])                     |
| **9. 透析相關電解質/礦物代謝（iPTH、Ca/P）**       | iPTH 波動大、決策滯後              | 月/季資料之 GBM/Elastic-Net；時間序列多步預測                                                                               | 2025 報告以長期資料預測 **iPTH** 月度變化，作為處方調整輔助。([科學直接][9])                           |
| **10. PD 領域：腹膜炎與病原推定、處方軌跡**          | 早期選藥與處方調整                  | **可解釋 ML / Tsetlin Machine** 進行病原推定；**DL** 預測 APD 個人化超濾軌跡                                                     | 2025 可解釋病原推定模型與 APD UF 序列預測（12 週前）已見。([Oxford Academic][10])                |
| **11. ICU/KRT（AKI 透析）之 IDH/劑量/開始時機** | 不同定義與族群異質，需動態風險            | 特徵工程 + GBM/Elastic-Net；校準與臨床淨效益評估                                                                             | 2024 系統性回顧整理 ICU-KRT IDH 預測因子，提示需明確定義與外部驗證。([SpringerOpen][11])             |
| **12. 全因死亡/早期死亡風險分層**                | 跨中心可遷移、可解釋                 | GBM + SHAP（臨床可採納度高）；DL 在大樣本具優勢                                                                                | 2024–2025 多中心研究持續；SHAP 應用成趨勢。([PMC][12])                                    |

[1]: https://www.cureus.com/articles/263825-artificial-intelligence-and-machine-learning-in-predicting-intradialytic-hypotension-in-hemodialysis-patients-a-systematic-review.pdf?utm_source=chatgpt.com "Artificial Intelligence and Machine Learning in Predicting ..."
[2]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11758389/?utm_source=chatgpt.com "A noninvasive hyperkalemia monitoring system for dialysis ..."
[3]: https://pmc.ncbi.nlm.nih.gov/articles/PMC12013099/?utm_source=chatgpt.com "Development of explainable artificial intelligence based ..."
[4]: https://pmc.ncbi.nlm.nih.gov/articles/PMC11556278/?utm_source=chatgpt.com "Prediction of dialysis adequacy using data-driven machine ..."
[5]: https://www.sciencedirect.com/science/article/pii/S2590059524000797?utm_source=chatgpt.com "Precision Dialysis: Leveraging Big Data and Artificial ..."
[6]: https://www.mdpi.com/1424-8220/24/18/5922?utm_source=chatgpt.com "Prediction of Vascular Access Stenosis by Lightweight ..."
[7]: https://www.nature.com/articles/s41598-025-01821-6?utm_source=chatgpt.com "Prediction of bloodstream infection using machine learning ..."
[8]: https://www.amjmed.com/article/S0002-9343%2824%2900214-6/fulltext?utm_source=chatgpt.com "Multimodal Machine Learning for Prediction of 30-Day ..."
[9]: https://www.sciencedirect.com/science/article/abs/pii/S0169260724005340?utm_source=chatgpt.com "Using machine learning models for predicting monthly ..."
[10]: https://academic.oup.com/bioinformaticsadvances/article/5/1/vbaf140/8169170?utm_source=chatgpt.com "Prediction of the infecting organism in peritoneal dialysis ..."
[11]: https://icm-experimental.springeropen.com/articles/10.1186/s40635-024-00695-8?utm_source=chatgpt.com "Predictors of intradialytic hypotension in critically ill patients ..."
[12]: https://pmc.ncbi.nlm.nih.gov/articles/PMC12277357/?utm_source=chatgpt.com "SHAP combined with machine learning to predict mortality ..."
