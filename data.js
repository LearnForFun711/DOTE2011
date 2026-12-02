const TOPICS = [
  { id: 'all', en: 'All Topics', zh: '全部主題' },
  { id: 'descriptive', en: 'Descriptive Stats', zh: '敘述統計' },
  { id: 'probability', en: 'Probability & Counting', zh: '機率與計數' },
  { id: 'rv', en: 'Random Variables & Distributions', zh: '隨機變數與分佈' },
  { id: 'sampling', en: 'Sampling & Estimation', zh: '抽樣與點估計' },
  { id: 'ci', en: 'Confidence Intervals', zh: '信賴區間' },
  { id: 'ht', en: 'Hypothesis Testing', zh: '假設檢定' },
  { id: 'regression', en: 'Simple Linear Regression', zh: '簡單線性迴歸' }
];

const SYMBOLS = [
  // Descriptive & Population vs Sample
  {
    id: 'mu',
    topic: 'descriptive',
    symbol: '\\mu',
    plain: 'μ',
    nameEn: 'Population Mean',
    nameZh: '母體平均數',
    meaningEn: 'The true average of the entire population. It is a fixed (usually unknown) parameter.',
    meaningZh: '整個母體的真實平均值。它是一個固定的常數（通常未知），而不是隨機變數。',
    confusionEn: 'Do not confuse with x̄ (sample mean). μ is fixed; x̄ varies from sample to sample.',
    confusionZh: '切勿與 x̄（樣本平均數）混淆：μ 是固定常數，x̄ 會隨每次抽樣改變。',
    example: 'H₀: μ = 30 vs H₁: μ ≠ 30'
  },
  {
    id: 'xbar',
    topic: 'descriptive',
    symbol: '\\bar{X},\\; \\bar{x}',
    plain: 'X̄, x̄',
    nameEn: 'Sample Mean',
    nameZh: '樣本平均數',
    meaningEn: 'Average of n observed data points: (1/n)∑Xᵢ. Uppercase X̄ is the random estimator; lowercase x̄ is the calculated number from your data.',
    meaningZh: 'n 筆樣本資料的平均值 (1/n)∑Xᵢ。大寫 X̄ 代表隨機估計量，小寫 x̄ 代表實際算出來的數值。',
    confusionEn: 'x̄ is an unbiased estimator of μ: E[X̄] = μ.',
    confusionZh: 'x̄ 是 μ 的不偏估計量：E[X̄] = μ。',
    example: 'x̄ = (5.6 + 7.3 + ... + 5.0) / 7 = 5.5143'
  },
  {
    id: 'sigma2',
    topic: 'descriptive',
    symbol: '\\sigma^2',
    plain: 'σ²',
    nameEn: 'Population Variance',
    nameZh: '母體變異數',
    meaningEn: 'True spread (squared deviation from μ) of the entire population.',
    meaningZh: '整個母體資料的真實離散程度（與母體平均數之平方差的期望值）。',
    confusionEn: 'If σ² is KNOWN, use Z-test/Z-interval. If UNKNOWN, replace with s² and use t-test/t-interval.',
    confusionZh: '若題目話「已知 σ² (known)」，用 Z；若「未知 (unknown)」，用 s² 取代並改用 t 分佈！',
    example: 'Var(X̄) = σ² / n'
  },
  {
    id: 'sigma',
    topic: 'descriptive',
    symbol: '\\sigma',
    plain: 'σ',
    nameEn: 'Population Standard Deviation',
    nameZh: '母體標準差',
    meaningEn: 'Square root of population variance (√σ²), measured in the same unit as X.',
    meaningZh: '母體變異數的平方根 (√σ²)，單位與原本資料 X 相同。',
    confusionEn: 'SD(X + Y) = √(σₓ² + σᵧ²) when independent — NEVER just add σₓ + σᵧ!',
    confusionZh: '獨立變數相加時標準差不可直接相加！SD(X+Y) = √(3²+4²) = 5 ≠ 7。',
    example: 'Known σ = 26 ⇒ SE = 26 / √169 = 2'
  },
  {
    id: 's2',
    topic: 'descriptive',
    symbol: 's^2',
    plain: 's²',
    nameEn: 'Sample Variance',
    nameZh: '樣本變異數',
    meaningEn: 'Unbiased estimator of σ²: s² = [1/(n−1)] ∑(Xᵢ − X̄)². Divides by n−1, NOT n.',
    meaningZh: '母體變異數 σ² 的不偏估計量：s² = [1/(n−1)] ∑(Xᵢ − X̄)²。注意分母係 n−1 而唔係 n！',
    confusionEn: 'For Bernoulli(p), s² = [n/(n−1)]p̂(1−p̂) is unbiased, whereas p̂(1−p̂) is biased.',
    confusionZh: '在 Bernoulli(p) 中，[n/(n−1)]p̂(1−p̂) 先係不偏；直接用 p̂(1−p̂) 會偏誤。',
    example: 's² = 16.1886 / (7 − 1) = 2.6981'
  },
  {
    id: 's_sd',
    topic: 'descriptive',
    symbol: 's',
    plain: 's',
    nameEn: 'Sample Standard Deviation (or Regression Standard Error)',
    nameZh: '樣本標準差（或迴歸估計標準誤）',
    meaningEn: 'In 1-sample stats: s = √s². In Simple Linear Regression: s = √(SSE/(n−2)) is the Standard Error of Estimate.',
    meaningZh: '在單樣本統計中為樣本標準差 √s²；在線性迴歸中代表「估計標準誤」√(SSE/(n−2))。',
    confusionEn: 'Check the context! 1-sample divides by n−1; Regression divides by n−2.',
    confusionZh: '小心分清場合：單樣本分母係 n−1；線性迴歸分母係 n−2！',
    example: 's = √2.6981 = 1.6426'
  },
  {
    id: 'n_size',
    topic: 'descriptive',
    symbol: 'n,\\; N',
    plain: 'n, N',
    nameEn: 'Sample Size (n) vs Population Size (N)',
    nameZh: '樣本數 (n) 與母體大小 (N)',
    meaningEn: 'n is the number of observations in your sample; N is the total size of the population.',
    meaningZh: 'n 是你抽樣得到的觀察值個數；N 是整個母體的總數。',
    confusionEn: 'For target Margin of Error, always round n UP (⌈·⌉) to the next integer.',
    confusionZh: '計所需樣本數 n 時，有小數必須無條件進位 (round up ⌈·⌉)！',
    example: 'n = ⌈(1.96² × 26²) / 2²⌉'
  },
  {
    id: 'sigma_sum',
    topic: 'descriptive',
    symbol: '\\sum_{i=1}^n',
    plain: '∑',
    nameEn: 'Summation',
    nameZh: '總和（連加符號）',
    meaningEn: 'Add up all values from i = 1 to n.',
    meaningZh: '將第 1 筆到第 n 筆資料全部相加。',
    confusionEn: 'Note ∑eᵢ = 0 always holds for OLS regression residuals with an intercept.',
    confusionZh: '在有截距的 OLS 迴歸中，殘差總和永遠為零：∑eᵢ = 0。',
    example: '∑(xᵢ − x̄)(yᵢ − ȳ) = 6.85'
  },

  // Probability & Counting
  {
    id: 'prob_cond',
    topic: 'probability',
    symbol: 'P(A \\mid B)',
    plain: 'P(A | B)',
    nameEn: 'Conditional Probability',
    nameZh: '條件機率',
    meaningEn: 'Probability of event A happening GIVEN that event B has already occurred: P(A ∩ B) / P(B).',
    meaningZh: '在「已知事件 B 發生」的前提下，事件 A 發生的機率：P(A ∩ B) / P(B)。',
    confusionEn: 'P(A | B) ≠ P(B | A)! Also, p-value is P(data | H₀ true), NOT P(H₀ true | data).',
    confusionZh: 'P(A | B) 不等於 P(B | A)！p-value 是 P(極端數據 | H₀為真)，唔係 P(H₀為真 | 數據)。',
    example: 'P(both | ≥ 1) = 0.64 / 0.96 = 2/3'
  },
  {
    id: 'union_inter',
    topic: 'probability',
    symbol: 'A \\cup B,\\; A \\cap B',
    plain: 'A ∪ B, A ∩ B',
    nameEn: 'Union (OR) & Intersection (AND)',
    nameZh: '聯集 (或) 與 交集 (且)',
    meaningEn: 'A ∪ B means A OR B (at least one). A ∩ B means A AND B (both happen).',
    meaningZh: 'A ∪ B 表示 A 或 B 發生（至少一個）；A ∩ B 表示 A 且 B 同時發生。',
    confusionEn: 'P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Only subtract 0 if mutually exclusive.',
    confusionZh: '計聯集機率要減去交集 P(A∩B)，除非兩者互斥。',
    example: 'Independent ⇔ P(A ∩ B) = P(A)P(B)'
  },
  {
    id: 'complement',
    topic: 'probability',
    symbol: 'E^c',
    plain: 'Eᶜ',
    nameEn: 'Complement of Event E',
    nameZh: '事件 E 的補集（對立事件）',
    meaningEn: 'Everything NOT in E. P(Eᶜ) = 1 − P(E).',
    meaningZh: '「E 不發生」的事件。P(Eᶜ) = 1 − P(E)。',
    confusionEn: 'Often used in "at least one": P(at least 1) = 1 − P(none).',
    confusionZh: '計「至少一個 (at least one)」時極常用：1 − P(一個都無)。',
    example: 'P(E) = 0.05 ⇒ P(Eᶜ) = 0.95'
  },
  {
    id: 'npr_ncr',
    topic: 'probability',
    symbol: '{}^nP_r,\\; \\binom{n}{r}',
    plain: 'ⁿPᵣ, C(n,r)',
    nameEn: 'Permutation & Combination',
    nameZh: '排列 (順序有關) 與 組合 (順序無關)',
    meaningEn: 'ⁿPᵣ = n!/(n−r)! counts ordered arrangements. (ⁿᵣ) = n!/[r!(n−r)!] counts unordered selections.',
    meaningZh: 'ⁿPᵣ 用於「順序重要」的排列；(ⁿᵣ) 用於「順序無關」的組合抽取。',
    confusionEn: 'Binomial probability uses combination (ⁿₓ), not permutation.',
    confusionZh: '二項分佈 Binomial 公式用的是組合 (ⁿₓ)。',
    example: 'C(10, 1) = 10'
  },

  // Random Variables & Distributions
  {
    id: 'expectation',
    topic: 'rv',
    symbol: 'E[X]',
    plain: 'E[X]',
    nameEn: 'Expected Value (Mean of RV)',
    nameZh: '期望值',
    meaningEn: 'Long-run average value of random variable X. Linear: E[aX + bY + c] = aE[X] + bE[Y] + c.',
    meaningZh: '隨機變數 X 在長期重複下的理論平均值。具線性性質：E[aX+bY+c] = aE[X]+bE[Y]+c。',
    confusionEn: 'Unbiasedness means E[θ̂] = θ (expected value of estimator equals true parameter).',
    confusionZh: '不偏性 (Unbiasedness) 就是指估計量的期望值等於真值：E[θ̂] = θ。',
    example: 'For Binomial(n,p), E[X] = np'
  },
  {
    id: 'variance_rv',
    topic: 'rv',
    symbol: 'Var(X),\\; Cov(X,Y)',
    plain: 'Var(X), Cov(X,Y)',
    nameEn: 'Variance & Covariance',
    nameZh: '變異數 與 共變異數',
    meaningEn: 'Var(aX + bY) = a²Var(X) + b²Var(Y) + 2ab·Cov(X,Y). Adding a constant c does NOT change variance.',
    meaningZh: 'Var(aX+bY) = a²Var(X) + b²Var(Y) + 2ab·Cov(X,Y)。加減常數 c 唔會改變變異數！',
    confusionEn: 'Notice Var(X − Y) = Var(X) + Var(Y) − 2Cov(X,Y) — the Var(Y) term is STILL PLUS (+)!',
    confusionZh: '極易錯：Var(X − Y) = Var(X) + Var(Y) − 2Cov(X,Y)，前面係加 (+Var(Y)) 而唔係減！',
    example: 's²_D = s₁² + s₂² − 2s₁₂'
  },
  {
    id: 'tilde_approx',
    topic: 'rv',
    symbol: '\\sim,\\; \\approx,\\; \\text{i.i.d.}',
    plain: '~, ≈, i.i.d.',
    nameEn: 'Distributed As, Approximately, i.i.d.',
    nameZh: '服從分佈 (~)、近似 (≈)、獨立同分佈 (i.i.d.)',
    meaningEn: 'X ~ N(μ, σ²) means X follows Normal distribution. ≈ means approximate (e.g. by CLT). i.i.d. = independent and identically distributed.',
    meaningZh: '「~」代表服從某分佈；「≈」代表近似服從（如 CLT）；i.i.d. 代表各觀察值「互相獨立且分佈相同」。',
    confusionEn: 'Exact normality uses ~; CLT approximation for non-normal parent uses ≈.',
    confusionZh: '母體本身常態用 ~（精確）；母體偏態靠 CLT 近似用 ≈。',
    example: 'εᵢ ~ N(0, σ²) i.i.d.'
  },
  {
    id: 'normal_dist',
    topic: 'rv',
    symbol: '\\mathcal{N}(\\mu, \\sigma^2)',
    plain: 'N(μ, σ²)',
    nameEn: 'Normal Distribution',
    nameZh: '常態分佈（注意第二個參數是變異數 σ²！）',
    meaningEn: 'Bell-shaped continuous distribution with mean μ and variance σ².',
    meaningZh: '鐘形連續分佈，括號內第一個數是平均數 μ，第二個數是「變異數 σ²」（有些書寫 σ，DOTE 2011 寫 σ²！）。',
    confusionEn: 'Check whether the problem gives σ² = 4 or σ = 2! In N(2, 2²), SD is 2.',
    confusionZh: '一定要睇清楚題目寫 N(2, 4) 定 N(2, 2²)：DOTE 2011 第二個數係變異數 σ²，所以 SD = √4 = 2！',
    example: 'X ~ N(2, 2²) ⇒ P(X ≤ 4) = P(Z ≤ (4−2)/2)'
  },
  {
    id: 'phi_z',
    topic: 'rv',
    symbol: '\\Phi(z)',
    plain: 'Φ(z)',
    nameEn: 'Standard Normal CDF',
    nameZh: '標準常態累積分佈函數',
    meaningEn: 'Φ(z) = P(Z ≤ z), the area to the LEFT of z under the standard normal curve Z ~ N(0,1).',
    meaningZh: '標準常態曲線下在 z「左邊」的面積，即 P(Z ≤ z)。查 Z 表直接讀到的數值就是 Φ(z)。',
    confusionEn: 'For right tail P(Z ≥ z), compute 1 − Φ(z).',
    confusionZh: '計右尾機率 P(Z ≥ z) 要用 1 − Φ(z)。',
    example: 'Φ(1.96) = 0.975 ⇒ P(Z ≥ 1.96) = 0.025'
  },
  {
    id: 'lambda_rate',
    topic: 'rv',
    symbol: '\\lambda',
    plain: 'λ',
    nameEn: 'Rate Parameter (Poisson / Exponential)',
    nameZh: '平均發生率（Poisson / 指數分佈參數）',
    meaningEn: 'Average number of events per unit time. Poisson: E[X] = Var(X) = λ. Exponential: E[T] = 1/λ.',
    meaningZh: '單位時間內的平均事件發生次數。Poisson 期望值與變異數皆為 λ；指數分佈平均等待時間為 1/λ。',
    confusionEn: 'TRAP: Always match time units! If λ = 15/hour, convert to 0.25/min before using minutes.',
    confusionZh: '高頻陷阱：時間單位必須一致！若 λ = 15/小時，計分鐘題目要先轉成 λ = 15/60 = 0.25/分鐘。',
    example: 'P(T > t) = e^(−λt)'
  },

  // Sampling & Point Estimation
  {
    id: 'se_xbar',
    topic: 'sampling',
    symbol: 'SE(\\bar{X}) = \\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}',
    plain: 'SE(X̄) = σ/√n',
    nameEn: 'Standard Error of Sample Mean',
    nameZh: '樣本平均數的標準誤',
    meaningEn: 'Standard deviation of the sampling distribution of X̄. Shrinks as sample size n grows.',
    meaningZh: '樣本平均數 X̄ 抽樣分佈的標準差。樣本數 n 越大，SE 越小，X̄ 越集中於母體平均 μ。',
    confusionEn: 'Do not confuse SD (σ, spread of individuals) with SE (σ/√n, spread of sample means).',
    confusionZh: '不要混淆標準差 SD (σ) 與標準誤 SE (σ/√n)：SE 永遠要除以 √n！',
    example: 'n=25 → SE=20/5=4; n=100 → SE=20/10=2'
  },
  {
    id: 'phat',
    topic: 'sampling',
    symbol: '\\hat{p}',
    plain: 'p̂',
    nameEn: 'Sample Proportion',
    nameZh: '樣本比例（p-hat）',
    meaningEn: 'Fraction of successes in a sample: p̂ = S/n = (1/n)∑Xᵢ. Unbiased estimator of population proportion p.',
    meaningZh: '樣本中成功的比例 p̂ = S/n。任何符號頭上戴帽「^」都代表「由樣本算出來的估計量」。',
    confusionEn: 'Normal approx to Binomial requires np ≥ 5 AND n(1−p) ≥ 5.',
    confusionZh: '用常態近似二項分佈前要檢查 np ≥ 5 且 n(1−p) ≥ 5。',
    example: 'p̂ ~ N(p, p(1−p)/n) approx'
  },
  {
    id: 'theta_hat',
    topic: 'sampling',
    symbol: '\\theta,\\; \\hat{\\theta}',
    plain: 'θ, θ̂',
    nameEn: 'True Parameter (θ) & Estimator (θ̂)',
    nameZh: '真實母體參數 (θ) 與 估計量 (θ̂)',
    meaningEn: 'θ is any generic unknown population parameter; θ̂ ("theta-hat") is a statistic used to estimate θ.',
    meaningZh: 'θ 代表任何未知的母體參數（如 μ, σ², p）；θ̂ 代表用來估計 θ 的樣本統計量。',
    confusionEn: 'Good estimator criteria: (1) Unbiased E[θ̂]=θ, (2) Efficient (smaller Var), (3) Consistent (n→∞).',
    confusionZh: '好估計量三大準則：不偏性、有效性（變異數較細）、一致性（n 越大越準）。',
    example: 'Var(T₁) = σ²/4 < σ²/2 = Var(T₂) ⇒ T₁ is more efficient'
  },
  {
    id: 'epsilon_lim',
    topic: 'sampling',
    symbol: '\\lim_{n\\to\\infty},\\; \\epsilon',
    plain: 'lim, ε',
    nameEn: 'Limit & Small Tolerance (Consistency)',
    nameZh: '極限與誤差容忍度（一致性定義）',
    meaningEn: 'lim_{n→∞} P(|θ̂ₙ − θ| > ε) = 0 means as sample size grows, probability of error > ε goes to 0.',
    meaningZh: '一致性 (Consistency) 定義：當樣本數 n 趨近無限大時，估計誤差大於 ε 的機率趨近 0。',
    confusionEn: 'Note ε is ALSO used for regression error term εᵢ ~ N(0, σ²).',
    confusionZh: '注意 ε 喺線性迴歸入面亦代表真實隨機誤差項 εᵢ。',
    example: 'Guaranteed for X̄ by Law of Large Numbers'
  },

  // Confidence Intervals
  {
    id: 'alpha_ci',
    topic: 'ci',
    symbol: '\\alpha,\\; 1-\\alpha',
    plain: 'α, 1−α',
    nameEn: 'Significance Level (α) & Confidence Level (1−α)',
    nameZh: '顯著水準 (α) 與 信心水準 (1−α)',
    meaningEn: 'In CI & HT: 1−α is Confidence Level (e.g. 95% ⇒ α = 0.05). α is the total tail probability of error.',
    meaningZh: '在信賴區間與假設檢定中：1−α 是信心水準（如 95% 即 α = 0.05）；α 是顯著水準（犯 Type I 錯誤的機率）。',
    confusionEn: 'WARNING: In Linear Regression, α means the population y-INTERCEPT! Totally different meaning!',
    confusionZh: '超級易混：喺線性迴歸入面 α 代表「母體截距」，同顯著水準完全無關！',
    example: '95% CI ⇒ α = 0.05 ⇒ α/2 = 0.025'
  },
  {
    id: 'z_alpha2',
    topic: 'ci',
    symbol: 'z_{\\alpha/2},\\; z_{\\alpha}',
    plain: 'z_{α/2}, z_α',
    nameEn: 'Standard Normal Critical Value',
    nameZh: '標準常態臨界值',
    meaningEn: 'z_q is the value on Z ~ N(0,1) with upper-tail area q: P(Z ≥ z_q) = q. Two-sided CI uses z_{α/2}; one-sided test uses z_α.',
    meaningZh: '使右尾面積等於下標的 Z 值。雙尾檢定/信賴區間用 z_{α/2}（如 1.96）；單尾檢定用 z_α（如 1.645）。',
    confusionEn: '95% CI uses z_{0.025} = 1.96; 5% one-sided test uses z_{0.05} = 1.645!',
    confusionZh: '95% 信賴區間用 z_{0.025} = 1.96；5% 單尾檢定用 z_{0.05} = 1.645！',
    example: 'z_{0.025} = 1.960, z_{0.05} = 1.645, z_{0.005} = 2.576'
  },
  {
    id: 't_crit',
    topic: 'ci',
    symbol: 't_{n-1,\\alpha/2},\\; \\text{df}',
    plain: 't_{df, α/2}, df',
    nameEn: 'Student-t Critical Value & Degrees of Freedom (df)',
    nameZh: 't 分佈臨界值 與 自由度 (df)',
    meaningEn: 'Used when σ is unknown. Student-t has heavier tails than Z (larger critical value). df = n−1 for 1-sample/paired; df = n−2 for regression.',
    meaningZh: '當母體標準差 σ 未知時使用。t 分佈尾巴較厚，臨界值比 Z 大。單樣本/成對 df = n−1；迴歸 df = n−2。',
    confusionEn: 'As n → ∞, t_{df, α/2} approaches z_{α/2}.',
    confusionZh: '當樣本數 n 趨近無限大時，t 臨界值會趨近 Z 臨界值。',
    example: 'df = 6, 95% CI ⇒ t_{6, 0.025} = 2.447'
  },
  {
    id: 'me_width',
    topic: 'ci',
    symbol: 'ME,\\; \\lceil \\cdot \\rceil',
    plain: 'ME, ⌈·⌉',
    nameEn: 'Margin of Error & Ceiling Function',
    nameZh: '誤差範圍 (ME) 與 無條件進位符號 ⌈·⌉',
    meaningEn: 'ME = Critical Value × SE (half the CI width; Width = 2 × ME). ⌈x⌉ means round UP to the next integer.',
    meaningZh: 'ME = 臨界值 × 標準誤，即信賴區間寬度的一半 (Width = 2×ME)。⌈·⌉ 代表計算樣本數時要無條件向上取整數。',
    confusionEn: 'Do not confuse ME with CI width! Width is 2 × ME.',
    confusionZh: '注意區間寬度 (Width) 是 2 × ME，不是 ME 本身。',
    example: 'ME = 1.96 × 2 = 3.92 ⇒ Width = 7.84'
  },

  // Hypothesis Testing
  {
    id: 'h0_h1',
    topic: 'ht',
    symbol: 'H_0,\\; H_1,\\; \\mu_0',
    plain: 'H₀, H₁, μ₀',
    nameEn: 'Null Hypothesis (H₀), Alternative (H₁), Null Value (μ₀)',
    nameZh: '虛無假設 (H₀)、對立假設 (H₁)、檢定基準值 (μ₀)',
    meaningEn: 'H₀ is the status quo and ALWAYS contains equality (=). H₁ is the research claim (>, <, or ≠). μ₀ is the claimed value under H₀.',
    meaningZh: 'H₀ 是現狀（永遠包含等號 =）；H₁ 是你想證明的研究主張（>, <, 或 ≠）；μ₀ 是 H₀ 假設的基準數值。',
    confusionEn: 'We NEVER "accept H₀" — we either "Reject H₀" or "Fail to reject H₀".',
    confusionZh: '結論永遠唔好寫「接受 H₀」，只能寫「拒絕 H₀ (Reject H₀)」或「無法拒絕 H₀ (Fail to reject H₀)」。',
    example: 'H₀: μ = 30 vs H₁: μ ≠ 30 (μ₀ = 30)'
  },
  {
    id: 'pvalue',
    topic: 'ht',
    symbol: 'p\\text{-value}',
    plain: 'p-value',
    nameEn: 'p-Value',
    nameZh: 'p 值',
    meaningEn: 'Probability of observing a test statistic at least as extreme as yours, ASSUMING H₀ is true. Reject H₀ iff p-value ≤ α.',
    meaningZh: '「假設 H₀ 為真」的情況下，抽樣出現比目前更極端結果的機率。當 p-value ≤ α 時拒絕 H₀（p 值越細越拒絕 H₀）。',
    confusionEn: 'TRAP: For two-sided H₁: μ ≠ μ₀, ALWAYS multiply one-tail probability by 2! p-value is NOT P(H₀ is true).',
    confusionZh: '陷阱：雙尾檢定必須將單尾面積乘 2！另外 p-value 絕對唔係「H₀ 為真的機率」。',
    example: 'z = −0.50 ⇒ p = 2·P(Z ≥ 0.50) = 0.6171'
  },
  {
    id: 'paired_d',
    topic: 'ht',
    symbol: 'D_i,\\; \\bar{D},\\; s_D^2,\\; s_{12}',
    plain: 'Dᵢ, D̄, s_D², s₁₂',
    nameEn: 'Paired Difference, Mean Diff, Variance of Diff, Sample Covariance',
    nameZh: '成對差異 (Dᵢ)、平均差異 (D̄)、差異變異數 (s_D²)、樣本共變異數 (s₁₂)',
    meaningEn: 'For matched pairs: Dᵢ = X₁ᵢ − X₂ᵢ. Test H₀: μ_D = 0 with df = n−1. Note s_D² = s₁² + s₂² − 2s₁₂.',
    meaningZh: '成對樣本先將每對相減 Dᵢ = X₁ᵢ − X₂ᵢ，再對 Dᵢ 做單樣本 t 檢定 (df = n−1)。s₁₂ 是兩組之間的樣本共變異數。',
    confusionEn: 'Re-matching pairs changes s₁₂ and therefore s_D², even if the two lists of numbers are identical!',
    confusionZh: '配對順序很重要：重新配對會改變共變異數 s₁₂，從而改變 s_D² 與檢定結果！',
    example: 't = D̄ / (s_D / √n) ~ t_{n−1}'
  },
  {
    id: 'type1_2',
    topic: 'ht',
    symbol: '\\text{Type I } (\\alpha),\\; \\text{Type II } (\\beta)',
    plain: 'Type I (α), Type II (β)',
    nameEn: 'Type I Error (False Positive) & Type II Error (False Negative)',
    nameZh: '型一錯誤 (α) 與 型二錯誤 (β)',
    meaningEn: 'Type I: Rejecting H₀ when H₀ is actually true; P(Type I) = α. Type II: Failing to reject H₀ when H₁ is true; P(Type II) = β.',
    meaningZh: '型一錯誤：H₀ 明明係真卻拒絕咗（偽陽性），機率為 α。型二錯誤：H₀ 係假卻無拒絕（偽陰性），機率為 β。',
    confusionEn: 'Remember: α = P(Reject H₀ | H₀ is true).',
    confusionZh: '記住口訣：「真卻拒」係 Type I (α)；「假卻留」係 Type II (β)。',
    example: 'α = 0.05 means 5% Type I error risk'
  },

  // Simple Linear Regression
  {
    id: 'reg_pop',
    topic: 'regression',
    symbol: '\\alpha,\\; \\beta,\\; \\epsilon_i',
    plain: 'α, β, εᵢ',
    nameEn: 'Population Intercept (α), Slope (β), Error Term (εᵢ)',
    nameZh: '母體截距 (α)、母體斜率 (β)、隨機誤差項 (εᵢ)',
    meaningEn: 'True model: yᵢ = α + βxᵢ + εᵢ, where εᵢ ~ N(0, σ²) i.i.d. α and β are fixed unknown population parameters.',
    meaningZh: '真實母體迴歸模型 yᵢ = α + βxᵢ + εᵢ 中的未知參數。α 為真實截距，β 為真實斜率，εᵢ 為隨機誤差。',
    confusionEn: 'DOTE 2011 uses α & β (NOT β₀ & β₁), and sample estimates are a & b!',
    confusionZh: 'DOTE 2011 用 α, β 代表母體參數（唔係 β₀, β₁），樣本估計值用 a, b！',
    example: 'Test slope significance: H₀: β = 0'
  },
  {
    id: 'reg_fit',
    topic: 'regression',
    symbol: 'a,\\; b,\\; \\hat{y}_i',
    plain: 'a, b, ŷᵢ',
    nameEn: 'OLS Intercept (a), Slope (b), Fitted Value (ŷᵢ)',
    nameZh: '樣本迴歸截距 (a)、斜率 (b)、預測值 (ŷᵢ)',
    meaningEn: 'Fitted OLS line: ŷᵢ = a + bxᵢ. Always passes through (x̄, ȳ). b = s_xy / s_x² = r_xy(s_y/s_x), a = ȳ − bx̄.',
    meaningZh: '由樣本算出的迴歸直線 ŷᵢ = a + bxᵢ，必定通過 (x̄, ȳ)。b 是 x 每增加 1 單位時，y 預測值的平均變化。',
    confusionEn: 'b > 0 means PREDICTED ŷ increases with x, NOT every individual observed yᵢ (due to εᵢ)!',
    confusionZh: '陷阱：b > 0 只代表「預測值 ŷ」隨 x 上升，唔代表每一個實際觀察值 yᵢ 都一定上升！',
    example: 'b = 6.85 / 7.0 = 0.9786, a = 1.6732'
  },
  {
    id: 'residual_e',
    topic: 'regression',
    symbol: 'e_i = y_i - \\hat{y}_i',
    plain: 'eᵢ = yᵢ − ŷᵢ',
    nameEn: 'Residual',
    nameZh: '殘差',
    meaningEn: 'Vertical distance between actual yᵢ and predicted ŷᵢ. Note ∑eᵢ = 0 always.',
    meaningZh: '實際值 yᵢ 與迴歸線預測值 ŷᵢ 之間的差距。所有殘差總和永遠為 0 (∑eᵢ = 0)。',
    confusionEn: 'εᵢ is the unobservable true error; eᵢ is the observable sample residual.',
    confusionZh: 'εᵢ 是母體真實誤差（觀察不到）；eᵢ 是樣本算出來的殘差。',
    example: 'SSE = ∑eᵢ²'
  },
  {
    id: 'ss_decomp',
    topic: 'regression',
    symbol: 'SST,\\; SSR,\\; SSE',
    plain: 'SST, SSR, SSE',
    nameEn: 'Total, Regression, and Error Sum of Squares',
    nameZh: '總平方和 (SST)、迴歸平方和 (SSR)、誤差平方和 (SSE)',
    meaningEn: 'SST = ∑(yᵢ−ȳ)² (total variation) = SSR + SSE. SSR = ∑(ŷᵢ−ȳ)² (explained). SSE = ∑(yᵢ−ŷᵢ)² (unexplained).',
    meaningZh: 'SST = SSR + SSE。SST 是 y 的總變異；SSR 是迴歸線能解釋的變異；SSE 是無法解釋的殘差變異。',
    confusionEn: 's² = SSE / (n − 2) uses df = n − 2 because 2 parameters (a, b) were estimated.',
    confusionZh: '計算迴歸誤差變異數 s² = SSE/(n−2) 時，自由度係 n − 2！',
    example: 'R² = SSR / SST = 1 − SSE / SST'
  },
  {
    id: 'r2_rxy',
    topic: 'regression',
    symbol: 'R^2,\\; r_{xy}',
    plain: 'R², r_xy',
    nameEn: 'Coefficient of Determination (R²) & Correlation (r_xy)',
    nameZh: '判定係數 (R²) 與 相關係數 (r_xy)',
    meaningEn: 'R² ∈ [0,1] is the proportion of variation in y explained by x. In simple regression, R² = r_xy².',
    meaningZh: 'R² 介於 0 到 1 之間，代表 y 的變異中有多少比例可由 x 解釋。在簡單線性迴歸中 R² = r_xy²。',
    confusionEn: 'TRAP: R² > 0 does NOT mean slope b is positive! Squaring removes the sign, so b < 0 also gives R² > 0.',
    confusionZh: '陷阱：R² > 0 唔代表斜率 b 係正數！負斜率 (b < 0) 平方後一樣會令 R² > 0。',
    example: 'r_xy = −0.8 ⇒ R² = 0.64'
  },
  {
    id: 'sb_sa',
    topic: 'regression',
    symbol: 's_b,\\; s_a',
    plain: 's_b, s_a',
    nameEn: 'Standard Error of Slope (s_b) & Intercept (s_a)',
    nameZh: '斜率標準誤 (s_b) 與 截距標準誤 (s_a)',
    meaningEn: 's_b = s / √∑(xᵢ−x̄)² measures uncertainty of b. Used for t = b/s_b ~ t_{n−2} and CI: b ± t_{n−2,α/2}s_b.',
    meaningZh: 's_b 量度估計斜率 b 的不確定性，用來做斜率檢定 t = b/s_b (df = n−2) 同信賴區間。',
    confusionEn: 'Remember df = n − 2 (NOT n − 1) for both s_b and s_a!',
    confusionZh: '斜率與截距檢定的臨界值都用 df = n − 2！',
    example: 's_b = √(0.0143 / 7) = 0.0451 ⇒ t = 0.9786/0.0451 = 21.68'
  },
  {
    id: 'ci_pi_y0',
    topic: 'regression',
    symbol: '\\hat{y}_0,\\; E[Y \\mid x_0],\\; y_0',
    plain: 'ŷ₀, E[Y|x₀], y₀',
    nameEn: 'Mean Response CI vs Individual Prediction Interval (PI)',
    nameZh: '平均反應信賴區間 (CI) vs 個別預測區間 (PI)',
    meaningEn: 'At x = x₀, point prediction is ŷ₀ = a + bx₀. Mean Response E[Y|x₀] ("average day") has smaller SE; Individual y₀ ("tomorrow/one specific day") adds +1 inside √.',
    meaningZh: '代入 x₀ 得點預測 ŷ₀ = a+bx₀。「平均水準」用 CI（根號內無 +1）；「單一特定日子/個案」用 PI（根號內多一個 +1，區間更闊）。',
    confusionEn: 'EXAM TRAP #3: Look for keywords "average" (CI, no +1) vs "one specific / tomorrow" (PI, +1)!',
    confusionZh: '必考陷阱：題目問「平均 (average)」用 CI（無 +1）；問「聽日/某一個 (tomorrow / specific)」用 PI（加 +1）！',
    example: 'At x₀ = x̄, (x₀−x̄)² = 0 ⇒ CI SE = s√(1/n); PI SE = s√(1 + 1/n)'
  }
];

const EXAM_TRAPS = [
  {
    num: 1,
    titleEn: 'One-Sided vs. Two-Sided Test vs. 95% CI',
    titleZh: '單尾檢定 vs 雙尾檢定 vs 95% 信賴區間',
    bodyEn: 'A 95% CI is ALWAYS two-sided (α/2 = 0.025 in each tail, z₀.₀₂₅ = 1.96). A one-sided test at α = 0.05 puts all 0.05 in ONE tail (z₀.₀₅ = 1.645). Thus z = 1.80 rejects H₀ in a one-sided test (1.80 > 1.645), even though μ₀ is still inside the two-sided 95% CI (1.80 < 1.96)!',
    bodyZh: '95% 信賴區間永遠係雙尾 (z₀.₀₂₅ = 1.96)，但 α = 0.05 嘅單尾檢定把全部 0.05 放喺單邊 (z₀.₀₅ = 1.645)。所以 z = 1.80 喺單尾檢定會拒絕 H₀，但同時 μ₀ 仍然喺 95% 雙尾 CI 入面！'
  },
  {
    num: 2,
    titleEn: 'Degrees of Freedom (df) Checklist',
    titleZh: '自由度 (df) 必背檢查表',
    bodyEn: '(i) Single-sample t-test / CI or Paired t-test ⇒ df = n − 1. (ii) Simple Linear Regression (s², slope b, intercept a, CI/PI) ⇒ df = n − 2 (lost 2 df estimating a and b).',
    bodyZh: '(i) 單樣本 t 檢定/信賴區間 或 成對 t 檢定 ⇒ df = n − 1。(ii) 簡單線性迴歸（s²、斜率 b、截距 a、預測區間）⇒ df = n − 2（因為估計咗 a 同 b 兩個參數）。'
  },
  {
    num: 3,
    titleEn: 'Mean Response CI vs. Individual Prediction PI',
    titleZh: '平均反應 CI vs 個別預測 PI（+1 陷阱）',
    bodyEn: 'Read the wording! "Average sales when x₀ = 6" uses √[1/n + (x₀−x̄)²/∑(xᵢ−x̄)²]. "Tomorrow\'s sales when x₀ = 6" (one specific day/unit) MUST include +1: √[1 + 1/n + (x₀−x̄)²/∑(xᵢ−x̄)²].',
    bodyZh: '睇清楚字眼！問「平均 (Average)」根號入面無 +1；問「聽日/某一個特定個案 (Tomorrow / specific unit)」根號入面一定要加「1 +」！'
  },
  {
    num: 4,
    titleEn: 'Two-Sided p-Value Multiplication',
    titleZh: '雙尾檢定 p-value 記得乘 2',
    bodyEn: 'For H₁: μ ≠ μ₀, ALWAYS double the tail area: p-value = 2 × P(Z ≥ |z|). Never subtract from 1 twice (p-value must be ≤ 1).',
    bodyZh: '雙尾檢定 H₁: μ ≠ μ₀ 一定要將單尾面積乘 2：p-value = 2 × P(Z ≥ |z|)。千祈唔好減兩次 1，記住 p-value 永遠 ≤ 1。'
  },
  {
    num: 5,
    titleEn: 'Time Units in Poisson / Exponential',
    titleZh: 'Poisson 與指數分佈的時間單位換算',
    bodyEn: 'If rate is λ = 15/hour, convert to λ = 15/60 = 0.25/minute before computing P(T > t) = e^(−λt) in minutes. Memoryless property: P(T > 10 | T > 4) = P(T > 6).',
    bodyZh: '若題目給 λ = 15/小時但問分鐘，要先換算成 λ = 15/60 = 0.25/分鐘再代公式。無記憶性：P(T > 10 | T > 4) = P(T > 6)。'
  }
];

const FORMULAS = [
  {
    sectionEn: '1.1 Sampling Distributions & Point Estimation (Lectures 13, 14, 16)',
    sectionZh: '1.1 抽樣分佈與點估計',
    items: [
      {
        titleEn: 'Sample Mean Properties',
        titleZh: '樣本平均數性質',
        math: '$$E[\\bar{X}] = \\mu \\text{ (unbiased)}, \\quad \\text{Var}(\\bar{X}) = \\frac{\\sigma^2}{n}, \\quad SE(\\bar{X}) = \\sigma_{\\bar{X}} = \\frac{\\sigma}{\\sqrt{n}}$$'
      },
      {
        titleEn: 'Exact Normality vs. Central Limit Theorem (CLT)',
        titleZh: '精確常態 vs 中央極限定理 (CLT)',
        math: '$$X \\sim \\mathcal{N}(\\mu,\\sigma^2) \\implies \\bar{X} \\sim \\mathcal{N}(\\mu,\\sigma^2/n) \\text{ (any } n\\ge 1\\text{)}; \\quad \\text{Non-normal, } n\\ge 30 \\implies \\bar{X} \\approx \\mathcal{N}(\\mu,\\sigma^2/n)$$'
      },
      {
        titleEn: 'Normal Approximation to Binomial (np ≥ 5 & n(1−p) ≥ 5)',
        titleZh: '二項分佈的常態近似',
        math: '$$S \\approx \\mathcal{N}(np, np(1-p)), \\qquad \\hat{p} = \\frac{S}{n} \\approx \\mathcal{N}\\left(p, \\frac{p(1-p)}{n}\\right)$$'
      },
      {
        titleEn: 'Unknown Population Variance (replace σ² with s²)',
        titleZh: '母體變異數未知時',
        math: '$$s^2 = \\frac{1}{n-1}\\sum_{i=1}^n (X_i - \\bar{X})^2 \\text{ (unbiased)}, \\qquad T = \\frac{\\bar{X}-\\mu}{s/\\sqrt{n}} \\sim t_{n-1} \\text{ (df}=n-1\\text{)}$$'
      }
    ]
  },
  {
    sectionEn: '1.2 Confidence Intervals (CI) & Sample Size (Lectures 14, 16)',
    sectionZh: '1.2 信賴區間與所需樣本數',
    items: [
      {
        titleEn: 'General CI Structure (Width = 2 × ME)',
        titleZh: '信賴區間通式（區間寬度 = 2 × ME）',
        math: '$$\\text{Point Estimate} \\pm \\text{Critical Value} \\times SE, \\qquad ME = \\text{Critical Value} \\times SE$$'
      },
      {
        titleEn: 'Known σ (Z-interval) vs. Unknown σ (t-interval)',
        titleZh: '已知 σ (Z 區間) vs 未知 σ (t 區間)',
        math: '$$\\sigma \\text{ known: } \\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}} \\qquad | \\qquad \\sigma \\text{ unknown: } \\bar{x} \\pm t_{n-1,\\alpha/2}\\frac{s}{\\sqrt{n}}$$'
      },
      {
        titleEn: 'Required Sample Size for Target Margin of Error (round UP ⌈·⌉)',
        titleZh: '目標誤差範圍所需樣本數（無條件進位）',
        math: '$$n = \\left\\lceil \\frac{z_{\\alpha/2}^2 \\sigma^2}{ME^2} \\right\\rceil$$'
      }
    ]
  },
  {
    sectionEn: '1.3 Hypothesis Testing Framework (Lectures 17, 18)',
    sectionZh: '1.3 假設檢定四步驟與成對檢定',
    items: [
      {
        titleEn: 'Four-Step Recipe',
        titleZh: '解題四步驟',
        math: '$$\\text{(1) State } H_0 (=)\\text{ and } H_1 \\;\\rightarrow\\; \\text{(2) Compute } z \\text{ or } t \\;\\rightarrow\\; \\text{(3) Critical value or } p\\text{-value} \\;\\rightarrow\\; \\text{(4) Reject } H_0 \\text{ iff } p \\le \\alpha$$'
      },
      {
        titleEn: 'Rejection Regions & p-Values',
        titleZh: '拒絕域與 p-value 公式',
        math: '$$\\text{Right }(> ): z \\ge z_\\alpha,\\; p=P(Z\\ge z) \\quad|\\quad \\text{Left }(<): z \\le -z_\\alpha,\\; p=P(Z\\le z) \\quad|\\quad \\text{Two-tailed }(\\neq): |z|\\ge z_{\\alpha/2},\\; p=2P(Z\\ge |z|)$$'
      },
      {
        titleEn: 'Paired Observations (df = n − 1)',
        titleZh: '成對樣本 t 檢定 (df = n − 1)',
        math: '$$D_i = X_{1i} - X_{2i}, \\quad t = \\frac{\\bar{D} - 0}{s_D / \\sqrt{n}} \\sim t_{n-1}, \\quad s_D^2 = s_1^2 + s_2^2 - 2s_{12}$$'
      }
    ]
  },
  {
    sectionEn: '1.4 Simple Linear Regression (Lectures 19, 20)',
    sectionZh: '1.4 簡單線性迴歸 (df = n − 2)',
    items: [
      {
        titleEn: 'OLS Estimators (Line passes through (x̄, ȳ))',
        titleZh: '最小平方法 (OLS) 估計式',
        math: '$$b = \\frac{\\sum_{i=1}^n (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^n (x_i - \\bar{x})^2} = \\frac{s_{xy}}{s_x^2} = r_{xy}\\frac{s_y}{s_x}, \\qquad a = \\bar{y} - b\\bar{x}$$'
      },
      {
        titleEn: 'Residuals, Error Variance & R² (df = n − 2)',
        titleZh: '殘差、誤差變異數與判定係數 R²',
        math: '$$s^2 = \\frac{SSE}{n-2} = \\frac{\\sum (y_i - \\hat{y}_i)^2}{n-2}, \\qquad SST = SSR + SSE, \\qquad R^2 = \\frac{SSR}{SST} = 1 - \\frac{SSE}{SST} = r_{xy}^2$$'
      },
      {
        titleEn: 'Inference on Slope (β) and Intercept (α)',
        titleZh: '斜率與截距的假設檢定與信賴區間',
        math: '$$s_b = \\frac{s}{\\sqrt{\\sum (x_i - \\bar{x})^2}}, \\quad t = \\frac{b}{s_b} \\sim t_{n-2} \\qquad | \\qquad s_a = s\\sqrt{\\frac{\\sum x_i^2}{n\\sum (x_i - \\bar{x})^2}}, \\quad t = \\frac{a}{s_a} \\sim t_{n-2}$$'
      },
      {
        titleEn: 'Prediction at x₀: Mean Response CI vs. Individual PI',
        titleZh: '預測區間：平均反應 CI vs 個別反應 PI（多一個 +1）',
        math: '$$\\text{Mean CI: } \\hat{y}_0 \\pm t_{n-2,\\alpha/2}\\cdot s\\sqrt{\\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{\\sum(x_i-\\bar{x})^2}} \\qquad | \\qquad \\text{Individual PI: } \\hat{y}_0 \\pm t_{n-2,\\alpha/2}\\cdot s\\sqrt{1 + \\frac{1}{n} + \\frac{(x_0-\\bar{x})^2}{\\sum(x_i-\\bar{x})^2}}$$'
      }
    ]
  },
  {
    sectionEn: '1.5 Essential Midterm Quick Reference',
    sectionZh: '1.5 期中基礎公式速查（機率與常用分佈）',
    items: [
      {
        titleEn: 'Bayes\' Theorem',
        titleZh: '貝氏定理',
        math: '$$P(A_i \\mid B) = \\frac{P(B \\mid A_i)P(A_i)}{\\sum_j P(B \\mid A_j)P(A_j)}$$'
      },
      {
        titleEn: 'Key Distributions',
        titleZh: '四大核心機率分佈',
        math: '$$\\text{Binomial}(n,p): E=np,\\; V=np(1-p) \\quad|\\quad \\text{Poisson}(\\lambda): P(X=x)=\\frac{e^{-\\lambda}\\lambda^x}{x!},\\; E=V=\\lambda$$$$\\text{Uniform}(a,b): E=\\frac{a+b}{2},\\; V=\\frac{(b-a)^2}{12} \\quad|\\quad \\text{Exp}(\\lambda): P(T>t)=e^{-\\lambda t},\\; E=\\frac{1}{\\lambda},\\; V=\\frac{1}{\\lambda^2}$$'
      }
    ]
  }
];

// Student-t table rows from DOTE 2011 Exam Cheat Sheet (Part 4.3)
const T_COLS = ['0.50', '0.25', '0.20', '0.15', '0.10', '0.05', '0.025', '0.01', '0.005', '0.001', '0.0005'];
const T_TWO_TAILS = ['1.00', '0.50', '0.40', '0.30', '0.20', '0.10', '0.05', '0.02', '0.01', '0.002', '0.001'];
const T_CONF_LEVEL = ['0%', '50%', '60%', '70%', '80%', '90%', '95%', '98%', '99%', '99.8%', '99.9%'];

const T_TABLE = [
  { df: '1', vals: [0.000, 1.000, 1.376, 1.963, 3.078, 6.314, 12.706, 31.821, 63.657, 318.31, 636.62] },
  { df: '2', vals: [0.000, 0.816, 1.061, 1.386, 1.886, 2.920, 4.303, 6.965, 9.925, 22.327, 31.599] },
  { df: '3', vals: [0.000, 0.765, 0.978, 1.250, 1.638, 2.353, 3.182, 4.541, 5.841, 10.215, 12.924] },
  { df: '4', vals: [0.000, 0.741, 0.941, 1.190, 1.533, 2.132, 2.776, 3.747, 4.604, 7.173, 8.610] },
  { df: '5', vals: [0.000, 0.727, 0.920, 1.156, 1.476, 2.015, 2.571, 3.365, 4.032, 5.893, 6.869] },
  { df: '6', vals: [0.000, 0.718, 0.906, 1.134, 1.440, 1.943, 2.447, 3.143, 3.707, 5.208, 5.959] },
  { df: '7', vals: [0.000, 0.711, 0.896, 1.119, 1.415, 1.895, 2.365, 2.998, 3.499, 4.785, 5.408] },
  { df: '8', vals: [0.000, 0.706, 0.889, 1.108, 1.397, 1.860, 2.306, 2.896, 3.355, 4.501, 5.041] },
  { df: '9', vals: [0.000, 0.703, 0.883, 1.100, 1.383, 1.833, 2.262, 2.821, 3.250, 4.297, 4.781] },
  { df: '10', vals: [0.000, 0.700, 0.879, 1.093, 1.372, 1.812, 2.228, 2.764, 3.169, 4.144, 4.587] },
  { df: '11', vals: [0.000, 0.697, 0.876, 1.088, 1.363, 1.796, 2.201, 2.718, 3.106, 4.025, 4.437] },
  { df: '12', vals: [0.000, 0.695, 0.873, 1.083, 1.356, 1.782, 2.179, 2.681, 3.055, 3.930, 4.318] },
  { df: '15', vals: [0.000, 0.691, 0.866, 1.074, 1.341, 1.753, 2.131, 2.602, 2.947, 3.733, 4.073] },
  { df: '20', vals: [0.000, 0.687, 0.860, 1.064, 1.325, 1.725, 2.086, 2.528, 2.845, 3.552, 3.850] },
  { df: '25', vals: [0.000, 0.684, 0.856, 1.058, 1.316, 1.708, 2.060, 2.485, 2.787, 3.450, 3.725] },
  { df: '30', vals: [0.000, 0.683, 0.854, 1.055, 1.310, 1.697, 2.042, 2.457, 2.750, 3.385, 3.646] },
  { df: '40', vals: [0.000, 0.681, 0.851, 1.050, 1.303, 1.684, 2.021, 2.423, 2.704, 3.307, 3.551] },
  { df: '60', vals: [0.000, 0.679, 0.848, 1.045, 1.296, 1.671, 2.000, 2.390, 2.660, 3.232, 3.460] },
  { df: '100', vals: [0.000, 0.677, 0.845, 1.042, 1.290, 1.660, 1.984, 2.364, 2.626, 3.174, 3.390] },
  { df: 'Z (∞)', vals: [0.000, 0.674, 0.842, 1.036, 1.282, 1.645, 1.960, 2.326, 2.576, 3.090, 3.291] }
];

const WORKED_EXAMPLES = [
  {
    titleEn: 'Assignment 3 · Problem 1: Known σ CI & Two-Sided Z-Test',
    titleZh: '作業 3 第 1 題：已知母體標準差 σ 的信賴區間與雙尾 Z 檢定',
    given: 'Given: μ₀ = 30, n = 169, x̄ = 29, known σ = 26, α = 0.05.',
    stepsEn: [
      'SE = σ / √n = 26 / √169 = 26 / 13 = 2.',
      '95% CI: ME = z₀.₀₂₅ × SE = 1.96 × 2 = 3.92 ⇒ [29 − 3.92, 29 + 3.92] = [25.08, 32.92].',
      'Two-Sided Test (H₀: μ = 30 vs H₁: μ ≠ 30): z = (29 − 30) / 2 = −0.50.',
      'p-value = 2 × P(Z ≥ 0.50) = 2 × (1 − 0.69146) = 0.6171 > 0.05 ⇒ Fail to reject H₀.'
    ],
    stepsZh: [
      '標準誤 SE = 26 / √169 = 2。',
      '95% 信賴區間：誤差範圍 ME = 1.96 × 2 = 3.92 ⇒ [25.08, 32.92]（包含 30）。',
      '雙尾檢定：z = (29 − 30) / 2 = −0.50。',
      'p-value 記得乘 2：2 × (1 − 0.69146) = 0.6171 > 0.05 ⇒ 無法拒絕 H₀，無足夠證據顯示平均每日收入異於 $30。'
    ]
  },
  {
    titleEn: 'Practice Final · Problem 2: Binomial + Bayes\' Theorem',
    titleZh: '模擬期末考第 2 題：二項分佈結合貝氏定理',
    given: 'E = needs servicing (P(E)=0.05, defect rate 0.1); Eᶜ = calibrated (P(Eᶜ)=0.95, defect rate 0.01). Sample n = 10, observe X = 1 defect.',
    stepsEn: [
      'P(X=1 | E) = C(10,1)(0.1)¹(0.9)⁹ = 0.38742.',
      'P(X=1 | Eᶜ) = C(10,1)(0.01)¹(0.99)⁹ = 0.09135.',
      'By Bayes\' Theorem: P(E | X=1) = (0.38742 × 0.05) / (0.38742×0.05 + 0.09135×0.95) = 0.01937 / 0.10615 ≈ 0.1825.'
    ],
    stepsZh: [
      '先用 Binomial 計條件機率：機器壞咗 (E) 出 1 個次品機率 = 0.38742；正常 (Eᶜ) 出 1 個次品機率 = 0.09135。',
      '再用貝氏定理反推「見到 1 個次品時，機器其實壞咗」的後驗機率：0.01937 / 0.10615 ≈ 18.25%。'
    ]
  },
  {
    titleEn: 'Practice Final · Problem 5: Simple Linear Regression (HK Property Prices)',
    titleZh: '模擬期末考第 5 題：簡單線性迴歸（香港樓價）',
    given: 'n = 8 apartments (df = 6), x = size (100 sq ft), y = price ($1M HKD). x̄ = 6, ȳ = 7, ∑(xᵢ−x̄)(yᵢ−ȳ) = 19.8, ∑(xᵢ−x̄)² = 28, s² = SSE/6 = 0.4798.',
    stepsEn: [
      'b = 19.8 / 28 = 0.7071, a = 7 − 0.7071(6) = 2.7571.',
      'Slope Test (H₀: β = 0 vs H₁: β > 0, α = 0.05): s_b = √(0.4798 / 28) = 0.1309, t = 0.7071 / 0.1309 = 5.4022 > t₆,₀.₀₅ = 1.943 ⇒ Reject H₀.',
      '95% CI for Mean Price at x₀ = 6 (= x̄): ŷ₀ = 7.0000, SE(ŷ₀) = √(0.4798)·√(1/8 + 0) = 0.2449 ⇒ 7.0000 ± 2.447(0.2449) = [6.4008, 7.5992].'
    ],
    stepsZh: [
      '求斜率與截距：b = 19.8 / 28 = 0.7071，a = 7 − 0.7071×6 = 2.7571。',
      '斜率單尾檢定（注意 df = n−2 = 6）：s_b = √(0.4798/28) = 0.1309，t = 5.4022 > t₆,₀.₀₅ = 1.943 ⇒ 拒絕 H₀（面積顯著正向影響樓價）。',
      'x₀ = 6 時平均樓價的 95% 信賴區間（注意係平均反應 CI，無 +1）：7.0000 ± 2.447×0.2449 = [6.4008, 7.5992] 百萬港元。'
    ]
  }
];

const CASIO_TRICK = {
  titleEn: 'Casio fx-50FH II Shortcut: Simple Linear Regression (Practice Final Problem 5)',
  titleZh: 'Casio fx-50FH II 計數機神技：線性迴歸免逐個計（以 Practice Final 第 5 題為例）',
  subtitleEn: 'Enter the 8 pairs (x, y) ONCE in STAT → A+BX mode to get a, b, r, SST, SSE, s², s_b, and ŷ₀ in seconds!',
  subtitleZh: '只需喺 STAT → A+BX 模式輸入 8 組 (x, y) 一次，唔洗逐個計殘差同平方和，幾秒鐘直接讀出所有中間數同答案！',
  dataPairs: 'x (Size): 3, 4.5, 4.5, 5, 7, 7.5, 8, 8.5  |  y (Price): 5.2, 5.5, 6.2, 6.5, 6.9, 7.7, 8.0, 10',
  steps: [
    {
      stepEn: 'Step 1: Enter Data Once',
      stepZh: '步驟 1：進入統計線性迴歸模式並輸入資料',
      keys: 'MODE → 3 (STAT) → 2 (A+BX)',
      detailEn: 'Type all 8 X values and 8 Y values into the table (press = after each), then press AC.',
      detailZh: '依序輸入 8 個 X 同 8 個 Y（每個按 = 確認），全部入完後按 AC 回到計算畫面。'
    },
    {
      stepEn: 'Step 2: Read a, b, r Directly (Part a)',
      stepZh: '步驟 2：直接讀出截距 a、斜率 b、相關係數 r（做完 Part a！）',
      keys: 'SHIFT → 1 (STAT) → 5 (Reg)',
      detailEn: '1: A = 2.7571 (intercept a) · 2: B = 0.7071 (slope b) · 3: r = 0.9108 (so R² = r² = 0.8295).',
      detailZh: '按 1: A = 2.7571（截距 a）；按 2: B = 0.7071（斜率 b）；按 3: r = 0.9108（判定係數 R² = r² = 0.8295）。'
    },
    {
      stepEn: 'Step 3: Get ∑(xᵢ−x̄)² & SST without Subtracting Means',
      stepZh: '步驟 3：一秒拎 ∑(xᵢ−x̄)² 同 SST（唔洗逐個減平均數！）',
      keys: 'SHIFT → 1 (STAT) → 4 (Var)',
      detailEn: '2: x̄ = 6, 5: ȳ = 7. Use sample SD (4: xσn-1, 7: yσn-1): ∑(xᵢ−x̄)² = (n−1)·(xσn-1)² = 7 × (xσn-1)² = 28.0. SST = ∑(yᵢ−ȳ)² = 7 × (yσn-1)² = 16.8800. Also ∑(xᵢ−x̄)(yᵢ−ȳ) = B × 28 = 19.8.',
      detailZh: '讀 2: x̄ = 6, 5: ȳ = 7。用樣本標準差：∑(xᵢ−x̄)² = (n−1)×(xσn-1)² = 7×(xσn-1)² = 28.0；SST = 7×(yσn-1)² = 16.8800。而 ∑(xᵢ−x̄)(yᵢ−ȳ) = B × 28 = 19.8（記住寫落答題紙拎步驟分！）。'
    },
    {
      stepEn: 'Step 4: Get SSE, s², s_b WITHOUT Computing 8 Residuals eᵢ (Part b)',
      stepZh: '步驟 4：免計 8 個殘差 eᵢ 直接出 SSE、s²、s_b（做完 Part b！）',
      keys: 'SSE = SST × (1 − r²)',
      detailEn: 'SSE = 16.88 × (1 − 0.9108²) = 2.8786 ⇒ s² = SSE/(n−2) = 2.8786/6 = 0.4798 ⇒ s_b = √(0.4798/28) = 0.1309 ⇒ t = 0.7071/0.1309 = 5.4022.',
      detailZh: '直接用公式 SSE = SST×(1 − r²) = 16.88×(1 − 0.9108²) = 2.8786 ⇒ s² = 2.8786/6 = 0.4798 ⇒ s_b = √(0.4798/28) = 0.1309 ⇒ t = 5.4022！慳返大把時間！'
    },
    {
      stepEn: 'Step 5: Predict ŷ₀ Directly at x₀ = 6 (Part c)',
      stepZh: '步驟 5：直接出預測值 ŷ₀（Part c）',
      keys: '6 → SHIFT → 1 → 5 (Reg) → 5 (ŷ) → =',
      detailEn: 'Returns ŷ₀ = 7.0000 immediately. Then SE(ŷ₀) = √(0.4798) × √(1/8 + (6−6)²/28) = 0.2449 ⇒ 95% CI: 7.0000 ± 2.447(0.2449) = [6.4008, 7.5992].',
      detailZh: '輸入 6 再撳 Reg 入面嘅 5: ŷ 即出 7.0000。再代入 SE(ŷ₀) = √0.4798 × √(1/8 + 0) = 0.2449 ⇒ 95% CI = [6.4008, 7.5992]。'
    }
  ]
};

const ASSIGNMENT_QUIZ = [
  {
    id: 'q_hw1_p1',
    topic: 'descriptive',
    source: 'Assignment 1 · Problem 1',
    questionEn: 'A population has n = 8 data points: 7, 5, 1, 0, 4, 0, 8, 0. Which process and result correctly gives the population mean μ and population variance σ²?',
    questionZh: '某母體共有 n = 8 筆數據：7, 5, 1, 0, 4, 0, 8, 0。以下哪一個計算過程與結果正確求得母體平均數 μ 與母體變異數 σ²？',
    options: [
      {
        correct: true,
        processEn: 'μ = 25/8 = 3.125; divide squared deviations by N = 8: σ² = (1/8)∑(xᵢ − 3.125)² = 9.6094',
        processZh: 'μ = 25/8 = 3.125；母體變異數分母用 N = 8：σ² = (1/8)∑(xᵢ − 3.125)² = 9.6094'
      },
      {
        correct: false,
        processEn: 'μ = 25/8 = 3.125; divide squared deviations by N − 1 = 7: σ² = (1/7)∑(xᵢ − 3.125)² = 10.9821',
        processZh: 'μ = 25/8 = 3.125；分母用 N − 1 = 7：σ² = (1/7)∑(xᵢ − 3.125)² = 10.9821'
      },
      {
        correct: false,
        processEn: 'μ = 25/5 = 5.000 (ignoring zeros); σ² = (1/5)∑(xᵢ − 5)² = 6.0000',
        processZh: 'μ = 25/5 = 5.000（略去三個 0）；σ² = (1/5)∑(xᵢ − 5)² = 6.0000'
      },
      {
        correct: false,
        processEn: 'μ = 25/8 = 3.125; take absolute deviations instead of squaring: σ² = (1/8)∑|xᵢ − 3.125| = 2.6875',
        processZh: 'μ = 25/8 = 3.125；取絕對值而非平方：σ² = (1/8)∑|xᵢ − 3.125| = 2.6875'
      }
    ]
  },
  {
    id: 'q_hw1_p3d',
    topic: 'probability',
    source: 'Assignment 1 · Problem 3(d)',
    questionEn: 'Bag A has 3 white and 2 black balls; Bag B has 1 white and 2 black balls. A bag is chosen at random (50/50) and one white ball is drawn. What is P(Bag A | White)?',
    questionZh: 'A 袋有 3 白 2 黑，B 袋有 1 白 2 黑。隨機選一袋（各 1/2）抽出一球結果為白球。求該白球來自 A 袋的條件機率 P(A | W)？',
    options: [
      {
        correct: true,
        processEn: 'Bayes: [P(W|A)P(A)] / [P(W|A)P(A) + P(W|B)P(B)] = (0.6×0.5) / (0.6×0.5 + (1/3)×0.5) = 9/14 ≈ 0.6429',
        processZh: '貝氏定理：(0.6×0.5) / (0.6×0.5 + (1/3)×0.5) = 0.3 / 0.4667 = 9/14 ≈ 0.6429'
      },
      {
        correct: false,
        processEn: 'Pool all balls together (4 white out of 8 total): P(A | W) = 3/4 = 0.7500',
        processZh: '將兩袋所有白球直接合併（共 4 白球，A 袋佔 3 粒）：P(A | W) = 3/4 = 0.7500'
      },
      {
        correct: false,
        processEn: 'Use P(W | A) directly: 3 / (3 + 2) = 0.6000',
        processZh: '直接用 A 袋抽白球機率 P(W | A)：3 / (3 + 2) = 0.6000'
      },
      {
        correct: false,
        processEn: 'Multiply P(W | A) × P(A) without normalizing: (3/5) × (1/2) = 0.3000',
        processZh: '只計分子 P(W | A) × P(A) 而無除以總白球機率：(3/5) × (1/2) = 0.3000'
      }
    ]
  },
  {
    id: 'q_hw1_p3e',
    topic: 'probability',
    source: 'Assignment 1 · Problem 3(e)',
    questionEn: '10% of a population has a disease (D). Test sensitivity P(+ | D) = 0.90, false positive P(+ | Dᶜ) = 0.20. Find P(D | +).',
    questionZh: '某疾病盛行率 P(D) = 0.10。檢測真陽性率 P(+ | D) = 0.90，偽陽性率 P(+ | Dᶜ) = 0.20。求檢測呈陽性時確實患病的機率 P(D | +)？',
    options: [
      {
        correct: true,
        processEn: 'P(D|+) = (0.90×0.10) / (0.90×0.10 + 0.20×0.90) = 0.09 / (0.09 + 0.18) = 1/3 ≈ 0.3333',
        processZh: 'P(D|+) = (0.90×0.10) / (0.90×0.10 + 0.20×0.90) = 0.09 / 0.27 = 1/3 ≈ 0.3333'
      },
      {
        correct: false,
        processEn: 'Assume P(D | +) = P(+ | D) = 0.9000',
        processZh: '將條件機率對調，直接當 P(D | +) = P(+ | D) = 0.9000'
      },
      {
        correct: false,
        processEn: 'Forget P(Dᶜ) = 0.90 in denominator: 0.09 / (0.09 + 0.20) = 0.3103',
        processZh: '分母漏乘健康比例 P(Dᶜ) = 0.90：0.09 / (0.09 + 0.20) = 0.3103'
      },
      {
        correct: false,
        processEn: 'Subtract false positive from sensitivity: 0.90 − 0.20 = 0.7000',
        processZh: '直接將真陽性減偽陽性：0.90 − 0.20 = 0.7000'
      }
    ]
  },
  {
    id: 'q_hw2_p1b',
    topic: 'rv',
    source: 'Assignment 2 · Problem 1(b)',
    questionEn: 'Stock A has E[A] = 1.9 and Var(A) = 1.89. Portfolio 1 holds 2 shares of Stock A (2A). What is Var(2A)?',
    questionZh: '股票 A 的期望值 E[A] = 1.9，變異數 Var(A) = 1.89。投資組合 1 持有 2 股股票 A（即 2A），其變異數 Var(2A) 為何？',
    options: [
      {
        correct: true,
        processEn: 'Var(aX) = a²Var(X) ⇒ Var(2A) = 2² × 1.89 = 4 × 1.89 = 7.56',
        processZh: '變異數係數要平方 Var(aX) = a²Var(X) ⇒ Var(2A) = 2² × 1.89 = 7.56'
      },
      {
        correct: false,
        processEn: 'Linear scaling: Var(2A) = 2 × Var(A) = 2 × 1.89 = 3.78',
        processZh: '直接線性乘 2：Var(2A) = 2 × 1.89 = 3.78'
      },
      {
        correct: false,
        processEn: 'Square the variance itself: Var(2A) = 1.89² = 3.5721',
        processZh: '將變異數自己平方：1.89² = 3.5721'
      },
      {
        correct: false,
        processEn: 'Treat 2 shares as independent draws A₁ + A₂: Var(A₁) + Var(A₂) = 1.89 + 1.89 = 3.78',
        processZh: '誤當成兩隻獨立股票相加：1.89 + 1.89 = 3.78'
      }
    ]
  },
  {
    id: 'q_hw2_p4',
    topic: 'rv',
    source: 'Assignment 2 · Problem 4(b) & (e)',
    questionEn: 'Customers arrive via Poisson(λ = 2/min). What is P(at least 3 customers in 1 min), and what is P(no arrival in min 2 | no arrival in min 1)?',
    questionZh: '顧客按 Poisson(λ = 2/分鐘) 抵達。求 (i) 1 分鐘內至少 3 人抵達的機率，及 (ii) 已知第 1 分鐘無人，第 2 分鐘亦無人抵達的機率？',
    options: [
      {
        correct: true,
        processEn: '(i) 1 − e⁻²(1 + 2 + 2²/2) = 1 − 5e⁻² ≈ 0.3233; (ii) Memoryless: P(T > 2 | T > 1) = P(T > 1) = e⁻² ≈ 0.1353',
        processZh: '(i) 1 − [P(0)+P(1)+P(2)] = 1 − 5e⁻² ≈ 0.3233；(ii) 指數無記憶性：P(T > 2 | T > 1) = P(T > 1) = e⁻² ≈ 0.1353'
      },
      {
        correct: false,
        processEn: '(i) 1 − [P(0)+P(1)+P(2)+P(3)] = 1 − (19/3)e⁻² ≈ 0.1429; (ii) P(T > 2) = e⁻⁴ ≈ 0.0183',
        processZh: '(i) 多減了 P(3)：1 − (19/3)e⁻² ≈ 0.1429；(ii) 直接計 P(T > 2) = e⁻⁴ ≈ 0.0183'
      },
      {
        correct: false,
        processEn: '(i) P(X = 3) = (e⁻²·2³)/3! ≈ 0.1804; (ii) 1 − e⁻² ≈ 0.8647',
        processZh: '(i) 只計剛好 3 人 P(X = 3) ≈ 0.1804；(ii) 用錯 1 − e⁻² ≈ 0.8647'
      },
      {
        correct: false,
        processEn: '(i) 1 − e⁻²(1 + 2) = 1 − 3e⁻² ≈ 0.5940; (ii) e⁻² ≈ 0.1353',
        processZh: '(i) 漏減 P(2)：1 − 3e⁻² ≈ 0.5940；(ii) e⁻² ≈ 0.1353'
      }
    ]
  },
  {
    id: 'q_hw2_p5b',
    topic: 'sampling',
    source: 'Assignment 2 · Problem 5(b)',
    questionEn: 'Salary ~ N(1, 1²) ($M). A sample of n = 16 employees is taken. Find P(X̄ > 0.8).',
    questionZh: '公司員工年薪服從 N(1, 1²)（百萬）。隨機抽取 n = 16 人，求樣本平均年薪 X̄ > 0.8 百萬的機率？',
    options: [
      {
        correct: true,
        processEn: 'SE = σ/√n = 1/√16 = 0.25 ⇒ z = (0.8 − 1)/0.25 = −0.80 ⇒ P(Z > −0.80) = Φ(0.80) = 0.7881',
        processZh: '標準誤 SE = 1/√16 = 0.25 ⇒ z = (0.8 − 1)/0.25 = −0.80 ⇒ P(Z > −0.80) = Φ(0.80) = 0.7881'
      },
      {
        correct: false,
        processEn: 'Forgot √n (used σ = 1): z = (0.8 − 1)/1 = −0.20 ⇒ Φ(0.20) = 0.5793',
        processZh: '忘記除以 √n（直接用 σ = 1）：z = (0.8 − 1)/1 = −0.20 ⇒ Φ(0.20) = 0.5793'
      },
      {
        correct: false,
        processEn: 'Computed left tail P(Z < −0.80) instead of right tail: Φ(−0.80) = 0.2119',
        processZh: '方向搞錯，計咗左尾 P(Z < −0.80) = 0.2119'
      },
      {
        correct: false,
        processEn: 'Divided by n = 16 instead of √n = 4: SE = 1/16 = 0.0625 ⇒ z = −3.20 ⇒ 0.9993',
        processZh: '誤將標準差除以 n = 16 而非 √n = 4：z = −3.20 ⇒ 0.9993'
      }
    ]
  },
  {
    id: 'q_hw3_p1',
    topic: 'ht',
    source: 'Assignment 3 · Problem 1',
    questionEn: 'H₀: μ = 30 vs H₁: μ ≠ 30 at α = 0.05. Given n = 169, x̄ = 29, known σ = 26. Find the test statistic, p-value, and decision.',
    questionZh: '檢定 H₀: μ = 30 vs H₁: μ ≠ 30（α = 0.05）。已知 n = 169, x̄ = 29, σ = 26。求檢定統計量、p-value 及結論？',
    options: [
      {
        correct: true,
        processEn: 'z = (29−30)/(26/√169) = −0.50; two-sided p = 2·P(Z ≥ 0.50) = 2(1 − 0.6915) = 0.6171 > 0.05 ⇒ Fail to reject H₀',
        processZh: 'z = (29−30)/(26/13) = −0.50；雙尾 p = 2×(1 − 0.6915) = 0.6171 > 0.05 ⇒ 無法拒絕 H₀'
      },
      {
        correct: false,
        processEn: 'z = −0.50; forgot to double for two-sided test: p = P(Z ≤ −0.50) = 0.3085 > 0.05 ⇒ Fail to reject H₀',
        processZh: 'z = −0.50；雙尾檢定漏乘 2：p = 0.3085 > 0.05 ⇒ 無法拒絕 H₀'
      },
      {
        correct: false,
        processEn: 'z = −0.50; used 1 − p incorrectly: p = 0.6915 > 0.05 ⇒ Fail to reject H₀',
        processZh: 'z = −0.50；直接取 Φ(0.50) = 0.6915 當作 p-value'
      },
      {
        correct: false,
        processEn: 'Used t-test with df = 168 and forgot √169: t = −1/26 = −0.0385 ⇒ Fail to reject H₀',
        processZh: '已知 σ 卻用 t 檢定且漏除 √169：t = −1/26 = −0.0385'
      }
    ]
  },
  {
    id: 'q_hw3_p2a',
    topic: 'ht',
    source: 'Assignment 3 · Problem 2(a)',
    questionEn: 'Paired GPA differences (n = 10, D = Year3 − Year4) have D̄ = 0.2440, s_D² = 0.09112. Test H₀: μ_D = 0 vs H₁: μ_D > 0 at α = 0.05 (t₉,₀.₀₅ = 1.833).',
    questionZh: '成對 GPA 差異（n = 10）算得 D̄ = 0.2440, s_D² = 0.09112。檢定 H₀: μ_D = 0 vs H₁: μ_D > 0（α = 0.05, t₉,₀.₀₅ = 1.833）：',
    options: [
      {
        correct: true,
        processEn: 'df = 9, SE = √(0.09112/10) = 0.0955 ⇒ t = 0.2440 / 0.0955 = 2.556 > 1.833 ⇒ Reject H₀',
        processZh: 'df = 9, SE = √(0.09112/10) = 0.0955 ⇒ t = 0.2440 / 0.0955 = 2.556 > 1.833 ⇒ 拒絕 H₀'
      },
      {
        correct: false,
        processEn: 'Forgot to take square root of s_D²: t = 0.2440 / (0.09112/10) = 26.78 > 1.833 ⇒ Reject H₀',
        processZh: '忘記將變異數 s_D² 開方：t = 0.2440 / (0.09112/10) = 26.78'
      },
      {
        correct: false,
        processEn: 'Used two-sided critical value t₉,₀.₀₂₅ = 2.262 for a one-sided test: 2.556 > 2.262 ⇒ Reject H₀',
        processZh: '單尾檢定錯用雙尾臨界值 t₉,₀.₀₂₅ = 2.262'
      },
      {
        correct: false,
        processEn: 'Forgot /√10 in SE: t = 0.2440 / √0.09112 = 0.808 < 1.833 ⇒ Fail to reject H₀',
        processZh: '標準誤忘記除以 √10：t = 0.2440 / √0.09112 = 0.808 < 1.833 ⇒ 無法拒絕 H₀'
      }
    ]
  },
  {
    id: 'q_hw3_p4',
    topic: 'regression',
    source: 'Assignment 3 · Problem 4',
    questionEn: 'Central Café regression (n = 8): ∑(xᵢ−x̄)(yᵢ−ȳ) = 6.85, ∑(xᵢ−x̄)² = 7.0, SSE = 0.085536. Test H₀: β = 0 vs H₁: β > 0 at α = 0.05 (t₆,₀.₀₅ = 1.943).',
    questionZh: '中環咖啡店迴歸（n = 8）：∑(xᵢ−x̄)(yᵢ−ȳ) = 6.85, ∑(xᵢ−x̄)² = 7.0, SSE = 0.085536。檢定 H₀: β = 0 vs H₁: β > 0（α = 0.05, t₆,₀.₀₅ = 1.943）：',
    options: [
      {
        correct: true,
        processEn: 'b = 6.85/7.0 = 0.9786; s² = 0.085536/(8−2) = 0.0143; s_b = √(0.0143/7) = 0.0451 ⇒ t = 0.9786/0.0451 = 21.68 > 1.943 ⇒ Reject H₀',
        processZh: 'b = 6.85/7.0 = 0.9786；s² = 0.085536/(8−2) = 0.0143；s_b = √(0.0143/7) = 0.0451 ⇒ t = 21.68 > 1.943 ⇒ 拒絕 H₀'
      },
      {
        correct: false,
        processEn: 'Used df = n−1 = 7 for s²: s² = 0.085536/7 = 0.0122; s_b = √(0.0122/7) = 0.0418 ⇒ t = 23.42',
        processZh: '錯用 df = n−1 = 7 計 s²：s² = 0.085536/7 = 0.0122 ⇒ t = 23.42'
      },
      {
        correct: false,
        processEn: 'Divided s² by n = 8 instead of ∑(xᵢ−x̄)² = 7: s_b = √(0.0143/8) = 0.0422 ⇒ t = 23.18',
        processZh: '計 s_b 時分母誤用 n = 8 而非 ∑(xᵢ−x̄)² = 7：s_b = √(0.0143/8) = 0.0422'
      },
      {
        correct: false,
        processEn: 'Used s directly without dividing by ∑(xᵢ−x̄)²: s_b = √0.0143 = 0.1194 ⇒ t = 8.20',
        processZh: '計 s_b 時忘記除以 ∑(xᵢ−x̄)² = 7：s_b = √0.0143 = 0.1194 ⇒ t = 8.20'
      }
    ]
  },
  {
    id: 'q_pf_p5c',
    topic: 'ci',
    source: 'Practice Final · Problem 5(c)',
    questionEn: 'HK Property regression (n = 8, df = 6): ŷ₀ = 7.0000 at x₀ = x̄ = 6, s² = 0.4798, ∑(xᵢ−x̄)² = 28. Construct the 95% CI for the EXPECTED (mean) price.',
    questionZh: '香港樓價迴歸（n = 8, df = 6）：x₀ = x̄ = 6 時 ŷ₀ = 7.0000, s² = 0.4798。求「平均預期樓價」的 95% 信賴區間（t₆,₀.₀₂₅ = 2.447）：',
    options: [
      {
        correct: true,
        processEn: 'Mean CI (no +1): SE = √0.4798 × √(1/8 + 0) = 0.2449 ⇒ 7.0000 ± 2.447(0.2449) = [6.4008, 7.5992]',
        processZh: '平均反應 CI（無 +1）：SE = √0.4798 × √(1/8 + 0) = 0.2449 ⇒ 7.0000 ± 2.447(0.2449) = [6.4008, 7.5992]'
      },
      {
        correct: false,
        processEn: 'Added +1 inside √ (used Individual PI instead of Mean CI): SE = √0.4798 × √(1 + 1/8) = 0.7347 ⇒ [5.2022, 8.7978]',
        processZh: '誤用個別預測 PI（根號內多加了 1）：SE = √0.4798 × √(1 + 1/8) = 0.7347 ⇒ [5.2022, 8.7978]'
      },
      {
        correct: false,
        processEn: 'Used Z critical value 1.96 instead of t₆,₀.₀₂₅ = 2.447: 7.0000 ± 1.96(0.2449) = [6.5200, 7.4800]',
        processZh: '錯用 Z 臨界值 1.96 而非 t₆,₀.₀₂₅ = 2.447：7.0000 ± 1.96(0.2449) = [6.5200, 7.4800]'
      },
      {
        correct: false,
        processEn: 'Used df = n−1 = 7 (t₇,₀.₀₂₅ = 2.365): 7.0000 ± 2.365(0.2449) = [6.4208, 7.5792]',
        processZh: '錯用 df = n−1 = 7（t₇,₀.₀₂₅ = 2.365）：[6.4208, 7.5792]'
      }
    ]
  }
];
