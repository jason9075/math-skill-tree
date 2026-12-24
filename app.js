const raw = [["functions", "函數與三角", "微積分先修", "sin²θ + cos²θ = 1", []], ["vector", "向量與內積", "線性代數", "u·v = ‖u‖‖v‖ cos θ", ["functions"]], ["derivative", "極限與導數", "微積分", "f′(x) = lim[h→0] (f(x+h) − f(x))/h", ["functions"]], ["matrix", "矩陣與線性方程組", "線性代數", "Ax = b", ["vector"]], ["integral", "積分與基本定理", "微積分", "∫ₐᵇ f(x) dx = F(b) − F(a),  F′ = f", ["derivative"]], ["partial", "偏導數與梯度", "多變量微積分", "∇f = (∂f/∂x₁, …, ∂f/∂xₙ)", ["derivative", "vector"]], ["taylor", "泰勒展開", "微積分", "f(x+h) = f(x) + hf′(x) + h²f″(x)/2 + O(h³)", ["derivative"]], ["rank", "秩與零空間", "線性代數", "rank(A) + dim N(A) = n；rank(A) = rank(Aᵀ)", ["matrix"]], ["svd", "特徵值與 SVD", "線性代數", "Av = λv；A = UΣVᵀ", ["rank"]], ["rotation", "旋轉與剛體變換", "解析幾何", "p′ = Rp + t；RᵀR = I，det R = 1", ["matrix", "functions"]], ["chain", "多變量鏈式法則", "多變量微積分", "D(g ∘ f)(x) = Dg(f(x)) Df(x)", ["partial", "matrix"]], ["fields", "散度、旋度與拉普拉斯", "多變量微積分", "∇·u；∇×u；Δf = ∇·∇f", ["partial"]], ["ode", "常微分方程 ODE", "微分方程", "ẏ = f(t,y)，y(t₀) = y₀", ["derivative", "vector"]], ["jacobian", "Jacobian 與 Hessian", "多變量微積分", "Jᵢⱼ = ∂fᵢ/∂xⱼ；Hᵢⱼ = ∂²f/∂xᵢ∂xⱼ", ["partial", "matrix", "chain"]], ["lsq", "最小平方與偽逆", "線性代數", "minₓ ‖Ax−b‖²；xₘᵢₙ₋ₙₒᵣₘ = A⁺b", ["svd", "vector"]], ["euler", "歐拉法與半隱式歐拉法", "數值分析", "yₙ₊₁ = yₙ + hf(tₙ,yₙ)；vₙ₊₁ = vₙ + haₙ，qₙ₊₁ = qₙ + hvₙ₊₁", ["ode", "taylor"]], ["stability", "截斷誤差與穩定性", "數值分析", "|1 + hλ| ≤ 1（顯式歐拉法線性測試：ẏ = λy）", ["euler", "taylor"]], ["lagrange", "拉格朗日乘數與 KKT", "最佳化", "∇f + Σᵢ λᵢ∇gᵢ = 0；gᵢ≤0，λᵢ≥0，λᵢgᵢ=0", ["partial"]], ["variational", "歐拉–拉格朗日方程", "變分法", "d/dt (∂L/∂q̇) − ∂L/∂q = 0", ["integral", "chain", "parts"]], ["parts", "分部積分", "微積分", "∫ u dv = uv − ∫ v du", ["integral"]], ["ik", "逆運動學的局部線性化", "最佳化", "Δx ≈ J(q)Δq", ["rotation", "jacobian"]], ["pde", "偏微分方程 PDE", "微分方程", "∂u/∂t = αΔu", ["fields"]], ["fd", "有限差分", "數值分析", "u″ᵢ ≈ (uᵢ₊₁ − 2uᵢ + uᵢ₋₁)/h²", ["pde", "taylor"]], ["fem", "弱形式與有限元素 FEM", "數值分析", "∫Ω ∇u·∇v = ∫Ω fv；Ku = f", ["pde", "parts", "matrix"]], ["prob", "條件機率與貝氏定理", "機率與統計", "p(x|z) = p(z|x)p(x) / p(z)", ["conditional"]], ["gauss", "高斯分布與共變異數", "機率與統計", "Σ = E[(x−μ)(x−μ)ᵀ]；x ∼ 𝒩(μ,Σ)", ["moment", "matrix"]], ["covprop", "誤差與共變異數傳播", "機率與統計", "Σᵧ ≈ J Σₓ Jᵀ，y = f(x)，J = Df(μₓ)", ["gauss", "jacobian"]], ["map", "最大似然與 MAP", "機率與統計", "x̂MAP = arg maxₓ [log p(z|x) + log p(x)]", ["prob", "derivative"]], ["nls", "加權非線性最小平方", "最佳化", "x̂ = arg minₓ Σᵢ rᵢ(x)ᵀ Σᵢ⁻¹ rᵢ(x)", ["lsq", "jacobian", "gauss"]], ["gn", "Gauss–Newton 與 LM", "最佳化", "(JᵀWJ + λI)δ = −JᵀWr；λ=0 為 Gauss–Newton", ["nls"]], ["robust", "穩健損失（Huber）", "最佳化", "ρδ(r) = ½r²（|r|≤δ）；δ(|r|−½δ)（|r|>δ）", ["nls"]], ["lie", "李群", "微分幾何", "G × G → G，(g,h) ↦ g⁻¹h 為光滑映射；Lᵍ(h) = gh", ["group", "manifold", "rotation"]], ["so", "SO(2) 與 SO(3)", "微分幾何", "SO(n) = {R ∈ ℝⁿˣⁿ : RᵀR=I，det R=1}", ["lie"]], ["se", "SE(2) 與 SE(3)", "微分幾何", "(R₁,t₁)(R₂,t₂) = (R₁R₂, R₁t₂+t₁)", ["so"]], ["liealg", "李代數", "微分幾何", "𝔤 = TₑG；[X,Y] = XY − YX（矩陣李群）；ω̂ ∈ 𝔰𝔬(3)，ω̂v = ω × v", ["so"]], ["exp", "李群的指數與對數映射", "微分幾何", "Exp(X) = Σₖ Xᵏ/k!（矩陣李群）；R = Exp(ω̂)；ω = Log(R)∨（局部）", ["liealg", "taylor"]], ["pose", "位姿擾動與相對位姿", "微分幾何", "T′ = T Exp(δξ̂)；Tᵢⱼ = Tᵢ⁻¹Tⱼ（右擾動）", ["se", "exp"]], ["project", "針孔投影與齊次座標", "投影幾何", "s[u,v,1]ᵀ = K[R|t][X,Y,Z,1]ᵀ", ["rotation"]], ["pnp", "PnP 與重投影誤差", "最佳化", "T̂ = arg min_T Σᵢ ‖uᵢ − π(K T Pᵢ)‖²", ["project", "gn"]], ["epipolar", "極線幾何與三角化", "投影幾何", "u₂ᵀFu₁ = 0；P₁X ∼ u₁，P₂X ∼ u₂", ["project", "svd"]], ["icp", "點雲配準（ICP）", "最佳化", "min_(R,t) Σᵢ ‖Rpᵢ+t−qⱼ₍ᵢ₎‖²（固定對應時）", ["rotation", "lsq"]], ["factor", "因子圖與稀疏結構", "機率與統計", "p(X|Z) ∝ ∏ₖ φₖ(Xₖ)；H ≈ JᵀWJ", ["map", "nls"]], ["posegraph", "位姿圖與回環約束", "最佳化", "rᵢⱼ = Log(Zᵢⱼ⁻¹ Tᵢ⁻¹ Tⱼ)∨；min Σᵢⱼ rᵢⱼᵀ Wᵢⱼ rᵢⱼ", ["pose", "factor", "gn"]], ["ba", "Bundle Adjustment", "最佳化", "min_{Tᵢ,Pⱼ} Σ₍ᵢ,ⱼ₎ ρ(‖uᵢⱼ − π(KᵢTᵢPⱼ)‖²)", ["pnp", "factor", "robust"]], ["ekf", "擴展卡爾曼濾波 EKF", "隨機過程", "P⁻ = FPFᵀ+Q；K = P⁻Hᵀ(HP⁻Hᵀ+R)⁻¹", ["covprop", "bayesfilter"]], ["sample", "樣本空間與事件", "機率與統計", "P(Ω)=1；P(Aᶜ)=1−P(A)", []], ["conditional", "條件機率與獨立性", "機率與統計", "P(A|B)=P(A∩B)/P(B)；A、B 獨立時 P(A∩B)=P(A)P(B)", ["sample"]], ["rv", "隨機變數、PMF／PDF 與 CDF", "機率與統計", "Fₓ(x)=P(X≤x)；連續型 Fₓ(x)=∫₋∞ˣ fₓ(t)dt", ["sample", "integral"]], ["moment", "期望值與變異數", "機率與統計", "E[X]=∫ x fₓ(x)dx；Var(X)=E[X²]−E[X]²（離散型改用加總）", ["rv"]], ["joint", "聯合分布與邊際化", "機率與統計", "p(x)=∫p(x,y)dy（離散型改用加總）", ["rv", "conditional"]], ["markov", "Markov 性質", "隨機過程", "p(xₖ|x₀:ₖ₋₁)=p(xₖ|xₖ₋₁)", ["conditional", "joint"]], ["bayesfilter", "貝氏濾波：預測與更新", "隨機過程", "p⁻(xₖ)=∫p(xₖ|xₖ₋₁)p(xₖ₋₁|z₁:ₖ₋₁)dxₖ₋₁；p(xₖ|z₁:ₖ) ∝ p(zₖ|xₖ)p⁻(xₖ)", ["prob", "markov"]], ["clt", "大數法則與中央極限定理", "機率與統計", "X̄ₙ → μ（依機率）；√n(X̄ₙ−μ) ⇒ 𝒩(0,σ²)（i.i.d.、有限變異數）", ["moment", "gauss"]], ["group", "群、單位元與逆元", "抽象代數", "(ab)c=a(bc)；eg=ge=g；gg⁻¹=g⁻¹g=e", []], ["manifold", "光滑流形與切空間", "微分幾何", "局部座標 φ: U → ℝⁿ；TₚM ≅ ℝⁿ", ["chain"]], ["complex", "複數與極座標", "微積分先修", "z=a+ib；|z|=√(a²+b²)；z=r(cos θ+i sin θ)", ["functions"]], ["ortho", "正交函數與內積", "線性代數", "⟨f,g⟩=∫ₐᵇ f(t)ḡ(t)dt；⟨f,g⟩=0", ["vector", "integral"]], ["eulerformula", "歐拉公式", "工程數學", "exp(iθ)=cos θ+i sin θ", ["complex", "taylor"]], ["fourierseries", "傅立葉級數", "工程數學", "f(t)=Σₙ cₙ exp(inω₀t)；cₙ=(1/T)∫₀ᵀ f(t) exp(−inω₀t)dt；ω₀=2π/T", ["ortho", "eulerformula"]], ["fouriertransform", "傅立葉轉換", "工程數學", "F(ω)=∫₋∞^∞ f(t) exp(−iωt)dt；f(t)=(1/2π)∫₋∞^∞ F(ω) exp(iωt)dω", ["fourierseries"]], ["convolution", "卷積與卷積定理", "工程數學", "(f*g)(t)=∫₋∞^∞ f(τ)g(t−τ)dτ；ℱ{f*g}=FG", ["fouriertransform"]], ["dft", "離散傅立葉轉換 DFT", "工程數學", "X[k]=Σₙ₌₀ᴺ⁻¹ x[n] exp(−i2πkn/N)", ["fouriertransform", "complex"]], ["fft", "快速傅立葉轉換 FFT", "工程數學", "W=exp(−i2π/N)；X[k]=E[k]+WᵏO[k]；X[k+N/2]=E[k]−WᵏO[k]", ["dft"]], ["sampling", "取樣定理與混疊", "工程數學", "fₛ>2B（頻寬 B）；x[n]=x(n/fₛ)", ["fouriertransform"]]];

"use strict";
const nodes = raw.map(([id,name,branch,formula,deps])=>({id,name,branch,formula,deps}));
const byId=new Map(nodes.map(n=>[n.id,n]));
const levels=new Map();
function getLevel(id,seen=new Set()){
 if(levels.has(id))return levels.get(id);
 if(seen.has(id) || !byId.has(id))throw Error("Invalid dependency: "+id);
 const next=new Set(seen).add(id), lev=Math.max(0,...byId.get(id).deps.map(v=>getLevel(v,next)+1));
 levels.set(id,lev);return lev;
}
nodes.forEach(n=>getLevel(n.id));
const ordered=[...nodes].sort((a,b)=>levels.get(a.id)-levels.get(b.id));
const branches=[...new Set(nodes.map(n=>n.branch))];
const el=id=>document.getElementById(id);
const enNames={"functions": "Functions & trigonometry", "vector": "Vectors & dot product", "derivative": "Limits & derivatives", "matrix": "Matrices & linear systems", "integral": "Integration & FTC", "partial": "Partial derivatives & gradient", "taylor": "Taylor series", "rank": "Rank & null space", "svd": "Eigenvalues & SVD", "rotation": "Rotations & rigid transforms", "chain": "Multivariable chain rule", "fields": "Divergence, curl & Laplacian", "ode": "ODE · Ordinary differential equations", "jacobian": "Jacobian & Hessian", "lsq": "Least squares & pseudoinverse", "euler": "Euler & semi-implicit Euler", "stability": "Truncation error & stability", "lagrange": "Lagrange multipliers & KKT", "variational": "Euler–Lagrange equation", "parts": "Integration by parts", "ik": "Local inverse kinematics", "pde": "PDE · Partial differential equations", "fd": "Finite differences", "fem": "FEM · Weak form & finite elements", "prob": "Conditional probability & Bayes", "gauss": "Gaussian & covariance", "covprop": "Covariance propagation", "map": "MLE & MAP", "nls": "Weighted nonlinear least squares", "gn": "Gauss–Newton & LM", "robust": "Robust loss (Huber)", "lie": "Lie groups", "so": "SO(2) & SO(3)", "se": "SE(2) & SE(3)", "liealg": "Lie algebra", "exp": "Lie group Exp & Log maps", "pose": "Pose perturbation & relative pose", "project": "Pinhole projection & homogeneous coordinates", "pnp": "PnP & reprojection error", "epipolar": "Epipolar geometry & triangulation", "icp": "Point-cloud registration (ICP)", "factor": "Factor graphs & sparsity", "posegraph": "Pose graph & loop closure", "ba": "Bundle adjustment", "ekf": "Extended Kalman filter (EKF)", "sample": "Sample space & events", "conditional": "Conditional probability & independence", "rv": "Random variables, PMF/PDF & CDF", "moment": "Expectation & variance", "joint": "Joint distributions & marginalization", "markov": "Markov property", "bayesfilter": "Bayesian filtering", "clt": "LLN & central limit theorem", "group": "Groups, identity & inverse", "manifold": "Smooth manifolds & tangent spaces", "complex": "Complex numbers & polar form", "ortho": "Orthogonal functions", "eulerformula": "Euler’s formula", "fourierseries": "Fourier series", "fouriertransform": "Fourier transform", "convolution": "Convolution theorem", "dft": "Discrete Fourier transform (DFT)", "fft": "Fast Fourier transform (FFT)", "sampling": "Sampling & aliasing"};
const enBranches={"微積分": "Calculus", "多變量微積分": "Multivariable Calculus", "線性代數": "Linear Algebra", "微積分先修": "Precalculus", "解析幾何": "Analytic Geometry", "微分方程": "Differential Equations", "數值分析": "Numerical Analysis", "最佳化": "Optimization", "變分法": "Calculus of Variations", "機率與統計": "Probability & Statistics", "隨機過程": "Stochastic Processes", "抽象代數": "Abstract Algebra", "微分幾何": "Differential Geometry", "投影幾何": "Projective Geometry", "工程數學": "Engineering Mathematics"};
const topicAliases={"functions": "", "vector": "", "derivative": "", "matrix": "", "integral": "", "partial": "", "taylor": "", "rank": "零空間 線性獨立 維度 kernel nullity linear independence dimension", "svd": "", "rotation": "", "chain": "", "fields": "", "ode": "", "jacobian": "", "lsq": "", "euler": "", "stability": "", "lagrange": "", "variational": "", "parts": "", "ik": "", "pde": "", "fd": "", "fem": "", "prob": "", "gauss": "", "covprop": "", "map": "", "nls": "", "gn": "", "robust": "", "lie": "李群 Lie", "so": "李群 Lie", "se": "李群 Lie", "liealg": "李群 Lie 李括號 切空間 bracket tangent space hat vee so(3)", "exp": "李群 李代數 Lie algebra 指數映射 對數映射 exponential logarithm", "pose": "李群 Lie", "project": "SLAM", "pnp": "SLAM", "epipolar": "SLAM", "icp": "SLAM", "factor": "SLAM", "posegraph": "SLAM", "ba": "SLAM", "ekf": "SLAM", "sample": "", "conditional": "", "rv": "", "moment": "", "joint": "", "markov": "", "bayesfilter": "SLAM", "clt": "", "group": "李群 Lie", "manifold": "李群 Lie", "complex": "傅立葉 Fourier", "ortho": "傅立葉 Fourier", "eulerformula": "傅立葉 Fourier", "fourierseries": "傅立葉 Fourier", "fouriertransform": "傅立葉 Fourier", "convolution": "傅立葉 Fourier", "dft": "傅立葉 Fourier", "fft": "傅立葉 Fourier", "sampling": "傅立葉 Fourier"};
let language="en";try{if(localStorage.getItem("math-skill-language")==="zh")language="zh";}catch{}
const wikipediaLinks=Object.freeze({
 "functions": "https://en.wikipedia.org/wiki/Trigonometric_functions",
 "vector": "https://en.wikipedia.org/wiki/Dot_product",
 "derivative": "https://en.wikipedia.org/wiki/Derivative",
 "matrix": "https://en.wikipedia.org/wiki/System_of_linear_equations",
 "integral": "https://en.wikipedia.org/wiki/Fundamental_theorem_of_calculus",
 "partial": "https://en.wikipedia.org/wiki/Gradient",
 "taylor": "https://en.wikipedia.org/wiki/Taylor_series",
 "rank": "https://en.wikipedia.org/wiki/Rank_(linear_algebra)",
 "svd": "https://en.wikipedia.org/wiki/Singular_value_decomposition",
 "rotation": "https://en.wikipedia.org/wiki/Rigid_transformation",
 "chain": "https://en.wikipedia.org/wiki/Chain_rule",
 "fields": "https://en.wikipedia.org/wiki/Vector_calculus",
 "ode": "https://en.wikipedia.org/wiki/Ordinary_differential_equation",
 "jacobian": "https://en.wikipedia.org/wiki/Jacobian_matrix_and_determinant",
 "lsq": "https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse",
 "euler": "https://en.wikipedia.org/wiki/Semi-implicit_Euler_method",
 "stability": "https://en.wikipedia.org/wiki/Numerical_stability",
 "lagrange": "https://en.wikipedia.org/wiki/Karush%E2%80%93Kuhn%E2%80%93Tucker_conditions",
 "variational": "https://en.wikipedia.org/wiki/Euler%E2%80%93Lagrange_equation",
 "parts": "https://en.wikipedia.org/wiki/Integration_by_parts",
 "ik": "https://en.wikipedia.org/wiki/Inverse_kinematics",
 "pde": "https://en.wikipedia.org/wiki/Partial_differential_equation",
 "fd": "https://en.wikipedia.org/wiki/Finite_difference_method",
 "fem": "https://en.wikipedia.org/wiki/Finite_element_method",
 "prob": "https://en.wikipedia.org/wiki/Bayes'_theorem",
 "gauss": "https://en.wikipedia.org/wiki/Multivariate_normal_distribution",
 "covprop": "https://en.wikipedia.org/wiki/Propagation_of_uncertainty",
 "map": "https://en.wikipedia.org/wiki/Maximum_a_posteriori_estimation",
 "nls": "https://en.wikipedia.org/wiki/Non-linear_least_squares",
 "gn": "https://en.wikipedia.org/wiki/Gauss%E2%80%93Newton_algorithm",
 "robust": "https://en.wikipedia.org/wiki/Huber_loss",
 "lie": "https://en.wikipedia.org/wiki/Lie_group",
 "so": "https://en.wikipedia.org/wiki/Rotation_group_SO(3)",
 "se": "https://en.wikipedia.org/wiki/Euclidean_group",
 "liealg": "https://en.wikipedia.org/wiki/Lie_algebra",
 "exp": "https://en.wikipedia.org/wiki/Exponential_map_(Lie_theory)",
 "pose": "https://en.wikipedia.org/wiki/Rigid_transformation",
 "project": "https://en.wikipedia.org/wiki/Pinhole_camera_model",
 "pnp": "https://en.wikipedia.org/wiki/Perspective-n-Point",
 "epipolar": "https://en.wikipedia.org/wiki/Epipolar_geometry",
 "icp": "https://en.wikipedia.org/wiki/Iterative_closest_point",
 "factor": "https://en.wikipedia.org/wiki/Factor_graph",
 "posegraph": "https://en.wikipedia.org/wiki/Simultaneous_localization_and_mapping",
 "ba": "https://en.wikipedia.org/wiki/Bundle_adjustment",
 "ekf": "https://en.wikipedia.org/wiki/Extended_Kalman_filter",
 "sample": "https://en.wikipedia.org/wiki/Sample_space",
 "conditional": "https://en.wikipedia.org/wiki/Conditional_probability",
 "rv": "https://en.wikipedia.org/wiki/Random_variable",
 "moment": "https://en.wikipedia.org/wiki/Expected_value",
 "joint": "https://en.wikipedia.org/wiki/Joint_probability_distribution",
 "markov": "https://en.wikipedia.org/wiki/Markov_property",
 "bayesfilter": "https://en.wikipedia.org/wiki/Recursive_Bayesian_estimation",
 "clt": "https://en.wikipedia.org/wiki/Central_limit_theorem",
 "group": "https://en.wikipedia.org/wiki/Group_(mathematics)",
 "manifold": "https://en.wikipedia.org/wiki/Differentiable_manifold",
 "complex": "https://en.wikipedia.org/wiki/Complex_number",
 "ortho": "https://en.wikipedia.org/wiki/Orthogonal_functions",
 "eulerformula": "https://en.wikipedia.org/wiki/Euler's_formula",
 "fourierseries": "https://en.wikipedia.org/wiki/Fourier_series",
 "fouriertransform": "https://en.wikipedia.org/wiki/Fourier_transform",
 "convolution": "https://en.wikipedia.org/wiki/Convolution_theorem",
 "dft": "https://en.wikipedia.org/wiki/Discrete_Fourier_transform",
 "fft": "https://en.wikipedia.org/wiki/Fast_Fourier_transform",
 "sampling": "https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem"
});
// Symbol legend shown under the formula: [symbol, Chinese, English]. Skills with self-explanatory notation are omitted.
const symbolNotes=Object.freeze({
 "partial": [["∇f","梯度，指向 f 上升最快的方向","gradient, the direction of steepest ascent of f"],["∂f/∂xᵢ","只變動 xᵢ 時的變化率","rate of change when only xᵢ varies"]],
 "taylor": [["h","偏離 x 的小位移","small offset from x"],["O(h³)","三階以上的餘項","remainder of third order and higher"]],
 "rank": [["n","A 的行數（未知數個數）","number of columns of A (unknowns)"],["N(A)","零空間：所有滿足 Ax = 0 的 x","null space: all x with Ax = 0"],["Aᵀ","A 的轉置","transpose of A"]],
 "svd": [["λ","特徵值","eigenvalue"],["v","特徵向量","eigenvector"],["U, V","左、右奇異向量組成的正交矩陣","orthogonal matrices of left / right singular vectors"],["Σ","奇異值組成的對角矩陣","diagonal matrix of singular values"]],
 "rotation": [["p, p′","變換前、後的點","point before / after the transform"],["R","旋轉矩陣","rotation matrix"],["t","平移向量","translation vector"],["I","單位矩陣","identity matrix"]],
 "chain": [["f","內層函數（先作用）","inner function (applied first)"],["g","外層函數（後作用）","outer function (applied second)"],["D","導數，即 Jacobian 矩陣","derivative, i.e. the Jacobian matrix"]],
 "fields": [["u","向量場","vector field"],["f","純量場","scalar field"],["∇·","散度：向外流出的程度","divergence: net outflow"],["∇×","旋度：局部旋轉的程度","curl: local rotation"],["Δ","拉普拉斯算子","Laplacian"]],
 "ode": [["y","待求的狀態","unknown state"],["ẏ","y 對時間 t 的導數","time derivative of y"],["f","給定狀態如何變化的函數","function that gives the rate of change"],["t₀, y₀","初始時間與初始狀態","initial time and initial state"]],
 "jacobian": [["J","Jacobian：向量函數的一階導數矩陣","Jacobian: first derivatives of a vector function"],["H","Hessian：純量函數的二階導數矩陣","Hessian: second derivatives of a scalar function"],["fᵢ","第 i 個輸出分量","i-th output component"],["xⱼ","第 j 個輸入變數","j-th input variable"]],
 "lsq": [["A⁺","A 的 Moore–Penrose 偽逆","Moore–Penrose pseudoinverse of A"],["Ax−b","殘差","residual"],["xₘᵢₙ₋ₙₒᵣₘ","最小平方解中長度最短者","shortest of all least-squares solutions"]],
 "euler": [["q","位置","position"],["v","速度","velocity"],["a","加速度","acceleration"],["y","一般 ODE 的狀態，例如 y = (q,v)","state of a general ODE, e.g. y = (q,v)"],["f","狀態的變化率，ẏ = f(t,y)","rate of change of the state, ẏ = f(t,y)"],["h","時間步長","time step"],["n, n+1","目前與下一個時間步；半隱式用新速度 vₙ₊₁ 更新位置","current / next step; semi-implicit updates position with the new velocity vₙ₊₁"]],
 "stability": [["h","時間步長","time step"],["λ","測試方程 ẏ = λy 的係數（可為複數）","coefficient of the test equation ẏ = λy (may be complex)"],["1 + hλ","每一步的放大倍率","growth factor per step"]],
 "lagrange": [["f","要最小化的目標函數","objective to minimize"],["gᵢ","不等式約束，需滿足 gᵢ ≤ 0","inequality constraint, gᵢ ≤ 0"],["λᵢ","約束 gᵢ 的乘數","multiplier for constraint gᵢ"]],
 "variational": [["L","拉格朗日量，力學中為動能減位能","Lagrangian; in mechanics, kinetic minus potential energy"],["q","廣義座標（位置）","generalized coordinate (position)"],["q̇","廣義速度","generalized velocity"]],
 "ik": [["q","關節變數，例如關節角","joint variables, e.g. joint angles"],["Δq","關節的微小變化","small joint change"],["Δx","末端執行器的微小位移","small end-effector displacement"],["J(q)","目前關節組態下的 Jacobian","Jacobian at the current configuration"]],
 "pde": [["u","待求的場，例如溫度","unknown field, e.g. temperature"],["α","擴散係數","diffusivity"],["Δ","空間的拉普拉斯算子","spatial Laplacian"]],
 "fd": [["uᵢ","第 i 個格點上的函數值","value at grid point i"],["h","格點間距","grid spacing"],["u″ᵢ","格點 i 上的二階導數","second derivative at grid point i"]],
 "fem": [["Ω","求解區域","problem domain"],["u","待求解；在 Ku = f 中為節點係數","unknown solution; nodal coefficients in Ku = f"],["v","測試函數（不是速度）","test function (not velocity)"],["f","源項；在 Ku = f 中為負載向量","source term; load vector in Ku = f"],["K","剛度矩陣","stiffness matrix"]],
 "prob": [["x","想推估的未知量","unknown quantity to infer"],["z","觀測資料","observation"],["p(x)","先驗：觀測前的信念","prior: belief before observing"],["p(z|x)","似然","likelihood"],["p(x|z)","後驗：觀測後的信念","posterior: belief after observing"],["p(z)","證據（正規化常數）","evidence (normalizing constant)"]],
 "gauss": [["μ","平均值向量","mean vector"],["Σ","共變異數矩陣（不是加總）","covariance matrix (not a sum)"],["E[·]","期望值","expected value"],["𝒩","高斯（常態）分布","Gaussian (normal) distribution"]],
 "covprop": [["Σₓ, Σᵧ","輸入、輸出的共變異數","input / output covariance"],["μₓ","輸入的平均值","input mean"],["J","f 在 μₓ 處的 Jacobian","Jacobian of f at μₓ"]],
 "map": [["x̂","估計值","estimate"],["z","觀測資料","observation"],["p(z|x)","似然；只最大化此項即為 MLE","likelihood; maximizing it alone gives MLE"],["p(x)","先驗","prior"]],
 "nls": [["x̂","最佳估計值","optimal estimate"],["rᵢ(x)","第 i 筆觀測的殘差","residual of measurement i"],["Σᵢ⁻¹","第 i 筆觀測共變異數的逆，作為權重；開頭的 Σᵢ 則是加總","inverse covariance of measurement i, used as the weight; the leading Σᵢ is a sum"]],
 "gn": [["r","殘差向量","residual vector"],["J","殘差對參數的 Jacobian","Jacobian of the residuals"],["W","權重矩陣","weight matrix"],["δ","本次迭代的參數更新量","parameter update for this iteration"],["λ","LM 阻尼係數","LM damping factor"]],
 "robust": [["r","殘差","residual"],["δ","門檻：超過後由平方改為線性","threshold where quadratic becomes linear"],["ρδ","Huber 損失函數","Huber loss function"]],
 "lie": [["G","李群","Lie group"],["g, h","群中的元素","elements of the group"],["g⁻¹","g 的逆元","inverse of g"],["Lᵍ","以 g 左乘的左平移映射","left translation: multiply by g on the left"]],
 "so": [["n","空間維度（2 或 3）","space dimension (2 or 3)"],["R","旋轉矩陣","rotation matrix"],["det R = 1","排除鏡射，只留旋轉","excludes reflections, keeps rotations"]],
 "se": [["Rᵢ","第 i 個變換的旋轉","rotation of transform i"],["tᵢ","第 i 個變換的平移","translation of transform i"]],
 "liealg": [["𝔤","李群 G 的李代數","Lie algebra of the group G"],["TₑG","G 在單位元 e 的切空間","tangent space of G at the identity e"],["[X,Y]","李括號","Lie bracket"],["𝔰𝔬(3)","SO(3) 的李代數：3×3 反對稱矩陣","Lie algebra of SO(3): 3×3 skew-symmetric matrices"],["ω","ℝ³ 向量，例如角速度","vector in ℝ³, e.g. angular velocity"],["ω̂","ω 對應的反對稱矩陣","skew-symmetric matrix of ω"]],
 "exp": [["X","李代數元素","Lie algebra element"],["ω","旋轉向量：方向為轉軸，長度為角度","rotation vector: direction is the axis, length is the angle"],["ω̂","ω 對應的反對稱矩陣","skew-symmetric matrix of ω"],["∨","把反對稱矩陣還原成向量","maps a skew-symmetric matrix back to a vector"],["R","旋轉矩陣","rotation matrix"]],
 "pose": [["T","位姿（旋轉與平移）","pose (rotation and translation)"],["T′","擾動後的位姿","perturbed pose"],["δξ","微小擾動向量（平移與旋轉）","small perturbation vector (translation and rotation)"],["ˆ","把向量轉成李代數矩陣","maps a vector to a Lie algebra matrix"],["Tᵢⱼ","從 i 看 j 的相對位姿","pose of j relative to i"]],
 "project": [["s","尺度因子（深度）","scale factor (depth)"],["u, v","像素座標","pixel coordinates"],["K","相機內參矩陣","camera intrinsic matrix"],["[R|t]","相機外參：世界到相機的旋轉與平移","extrinsics: world-to-camera rotation and translation"],["X, Y, Z","世界座標中的 3D 點","3D point in world coordinates"]],
 "pnp": [["T̂","估計的相機位姿","estimated camera pose"],["uᵢ","觀測到的像素座標","observed pixel coordinates"],["Pᵢ","已知的 3D 點","known 3D point"],["K","相機內參矩陣","camera intrinsic matrix"],["π","透視投影（除以深度）","perspective projection (divide by depth)"]],
 "epipolar": [["u₁, u₂","同一點在兩張影像中的齊次像素座標","homogeneous pixels of the same point in two images"],["F","基礎矩陣","fundamental matrix"],["P₁, P₂","兩台相機的投影矩陣","projection matrices of the two cameras"],["X","待求的 3D 點","3D point to recover"],["∼","相差一個尺度下相等","equal up to scale"]],
 "icp": [["pᵢ","來源點雲的點","source point"],["qⱼ₍ᵢ₎","與 pᵢ 配對的目標點","target point matched to pᵢ"],["R, t","待求的旋轉與平移","rotation and translation to solve for"]],
 "factor": [["X","所有待估變數","all unknown variables"],["Z","所有觀測","all measurements"],["φₖ","第 k 個因子","k-th factor"],["Xₖ","因子 k 連到的變數","variables connected to factor k"],["H","近似 Hessian，通常稀疏","approximate Hessian, usually sparse"],["J, W","殘差的 Jacobian 與權重矩陣","residual Jacobian and weight matrix"]],
 "posegraph": [["Tᵢ, Tⱼ","節點 i、j 的位姿","poses of nodes i and j"],["Zᵢⱼ","量測到的相對位姿","measured relative pose"],["rᵢⱼ","量測與估計的位姿誤差","error between measured and estimated pose"],["Wᵢⱼ","資訊矩陣（權重）","information matrix (weight)"],["∨","把李代數矩陣還原成向量","maps a Lie algebra matrix back to a vector"]],
 "ba": [["Tᵢ","第 i 台相機的位姿","pose of camera i"],["Pⱼ","第 j 個 3D 點","3D point j"],["uᵢⱼ","相機 i 觀測到點 j 的像素座標","pixel where camera i observes point j"],["Kᵢ","相機 i 的內參矩陣","intrinsic matrix of camera i"],["π","透視投影","perspective projection"],["ρ","穩健損失函數","robust loss function"]],
 "ekf": [["P","狀態估計的共變異數","state estimate covariance"],["P⁻","預測後、更新前的共變異數","covariance after prediction, before update"],["F","狀態轉移的 Jacobian","state transition Jacobian"],["Q","過程雜訊共變異數","process noise covariance"],["H","觀測模型的 Jacobian","measurement model Jacobian"],["R","觀測雜訊共變異數（不是旋轉）","measurement noise covariance (not a rotation)"],["K","卡爾曼增益（不是相機內參）","Kalman gain (not camera intrinsics)"]],
 "rv": [["X","隨機變數","random variable"],["x","X 的某個取值","a specific value of X"],["Fₓ","累積分布函數 CDF","cumulative distribution function (CDF)"],["fₓ","機率密度函數 PDF","probability density function (PDF)"]],
 "moment": [["E[X]","期望值（平均）","expected value (mean)"],["Var(X)","變異數（離散程度）","variance (spread)"],["fₓ","X 的機率密度函數","probability density function of X"]],
 "markov": [["xₖ","時刻 k 的狀態","state at time k"],["x₀:ₖ₋₁","從時刻 0 到 k−1 的所有狀態","all states from time 0 to k−1"]],
 "bayesfilter": [["xₖ","時刻 k 的狀態","state at time k"],["zₖ","時刻 k 的觀測","measurement at time k"],["z₁:ₖ","到時刻 k 為止的所有觀測","all measurements up to time k"],["p⁻(xₖ)","預測分布（尚未用 zₖ）","predicted belief (before using zₖ)"],["p(xₖ|xₖ₋₁)","運動模型","motion model"],["p(zₖ|xₖ)","觀測模型","measurement model"]],
 "clt": [["X̄ₙ","n 個樣本的平均","mean of n samples"],["μ, σ²","母體的平均值與變異數","population mean and variance"],["⇒","依分布收斂","converges in distribution"],["𝒩","常態分布","normal distribution"]],
 "group": [["a, b, c, g","群中的元素","elements of the group"],["e","單位元（不是自然常數）","identity element (not Euler’s number)"],["g⁻¹","g 的逆元","inverse of g"]],
 "manifold": [["M","流形","manifold"],["U","M 上的一塊開集","open subset of M"],["φ","座標圖：把 U 對應到 ℝⁿ","chart: maps U to ℝⁿ"],["TₚM","M 在點 p 的切空間","tangent space of M at p"],["≅","同構","isomorphic to"]],
 "ortho": [["⟨f,g⟩","函數的內積；等於 0 表示正交","inner product of functions; 0 means orthogonal"],["ḡ","g 的複數共軛","complex conjugate of g"]],
 "fourierseries": [["cₙ","第 n 個諧波的複數係數","complex coefficient of harmonic n"],["T","週期","period"],["ω₀","基本角頻率","fundamental angular frequency"],["i","虛數單位","imaginary unit"]],
 "fouriertransform": [["f(t)","時域訊號","time-domain signal"],["F(ω)","頻域表示（頻譜）","frequency-domain representation (spectrum)"],["ω","角頻率","angular frequency"],["i","虛數單位","imaginary unit"]],
 "convolution": [["*","卷積（不是乘法）","convolution (not multiplication)"],["τ","積分用的時間位移","time shift being integrated over"],["ℱ","傅立葉轉換","Fourier transform"],["F, G","f、g 的傅立葉轉換","Fourier transforms of f and g"]],
 "dft": [["x[n]","第 n 個時域樣本","n-th time-domain sample"],["X[k]","第 k 個頻率成分","k-th frequency component"],["N","樣本總數","number of samples"],["i","虛數單位","imaginary unit"]],
 "fft": [["W","旋轉因子","twiddle factor"],["E[k]","偶數索引樣本的 DFT","DFT of the even-indexed samples"],["O[k]","奇數索引樣本的 DFT","DFT of the odd-indexed samples"],["N","樣本總數（偶數）","number of samples (even)"]],
 "sampling": [["fₛ","取樣頻率","sampling frequency"],["B","訊號的最高頻率","highest frequency in the signal"],["x[n]","第 n 個樣本","n-th sample"]]
});
const t=(zh,en)=>language==="zh"?zh:en;
const nodeName=n=>t(n.name,enNames[n.id]||n.name);
const branchName=b=>t(b,enBranches[b]||b);
const formulaText=n=>{
 if(language==="zh")return n.formula;
 const phrases={"（頻寬 B）":" (bandwidth B)","顯式歐拉法線性測試：":"explicit Euler linear test: ","為 Gauss–Newton":"for Gauss–Newton","局部座標":"local coordinates","（局部）":" (locally)","（矩陣李群）":" (matrix Lie groups)","為光滑映射":"is smooth","（右擾動）":" (right perturbation)","（固定對應時）":" (fixed correspondences)","（離散型改用加總）":" (sum for discrete variables)","（i.i.d.、有限變異數）":" (i.i.d., finite variance)","依機率":"in probability","A、B 獨立時":"if A and B are independent, ","連續型":"continuous: ","離散型":"discrete: "};
 let f=n.formula;
 for(const [zh,en] of Object.entries(phrases))f=f.split(zh).join(en);
 return f.replaceAll("；","; ").replaceAll("，",", ").replaceAll("（"," (").replaceAll("）",")").replaceAll("：",": ");
};
function setLanguage(newLang){language=newLang;try{localStorage.setItem("math-skill-language",newLang);}catch{}render();}
function staticText(){
 document.documentElement.lang=t("zh-Hant","en");
 document.title=t("數學公式技能樹","Math Skill Tree");
 document.querySelector(".hero h1").textContent=document.title;
 el("langEN").setAttribute("aria-pressed",String(language==="en"));el("langZH").setAttribute("aria-pressed",String(language==="zh"));
 document.querySelector('label[for="search"]').textContent=t("搜尋節點","Search skills");
 document.querySelector('label[for="branch"]').textContent=t("課程","Course");
 el("search").placeholder=t("搜尋公式或主題","Search formulas or topics");
 for(const o of el("branch").options)o.textContent=o.value?branchName(o.value):t("全部課程","All courses");
 el("graphTitle").textContent=t("先備關係","Skill map");
 const legend=[t("直接先備","Prerequisites"),t("往上延伸","Next skills")];
 for(const [i,span] of [...document.querySelectorAll(".legend span")].entries()){
  while(span.childNodes.length>1)span.lastChild.remove();span.append(" "+legend[i]);}
 el("lineButton").textContent=t("全部連線","All connections");
 el("detailButton").textContent=t("公式詳情","Formula");
 el("zoomFit").textContent=t("全圖","Fit");
 el("zoomIn").setAttribute("aria-label",t("放大","Zoom in"));el("zoomOut").setAttribute("aria-label",t("縮小","Zoom out"));
 el("scroll").setAttribute("aria-label",t("由下往上的技能樹","Bottom-to-top skill tree"));
 el("detail").setAttribute("aria-label",t("節點詳情","Skill details"));
 document.querySelector("footer").textContent=t("進度只保存在目前的瀏覽器。此圖列出直接先備，不限定修課順序。","Progress is saved in this browser. Connections show prerequisites, not a fixed course order.");
}

function E(type,txt,cls){
 const n=document.createElement(type);if(txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;
}
function button(txt,onClick,cls){
 const b=E("button",txt,cls);b.type="button";b.addEventListener("click",onClick);return b;
}
let mastered=new Set();
try{mastered=new Set(JSON.parse(localStorage.getItem("math-skill-tree-v1")||"[]").filter(id=>byId.has(id)));}catch{}
let selected=byId.has(decodeURIComponent(location.hash.slice(1)))?decodeURIComponent(location.hash.slice(1)):"taylor";
const mobileWidth=matchMedia("(max-width: 680px)");
let mobileView="browse";
let mobileDetailTrigger=null;
function browsing(){return mobileWidth.matches&&mobileView==="browse";}
function closeDetail(){
 el("detail").hidden=true;
 if(mobileWidth.matches&&mobileDetailTrigger){
  const {id,source}=mobileDetailTrigger;
  const root=el(source);
  const target=root?.querySelector('[data-id="'+id+'"]')||el("detailButton");
  if(!target.closest("[hidden]"))target.focus({preventScroll:true});
 }
 mobileDetailTrigger=null;
}
function switchMobileView(view,align=false){
 mobileView=view;
 render();
 if(view==="tree"&&align){
  const node=el("graph").querySelector('[data-id="'+selected+'"]');
  if(node){
   changeZoom(Math.max(1,.71/base));centerNode(selected);
   el("graphPanel").scrollIntoView({block:"start"});
  }
 }
}
function mobileCatalog(){
 const isMobile=mobileWidth.matches, browse=browsing(), catalog=el("mobileCatalog");
 el("mobileViews").hidden=!isMobile;
 el("mobileViews").setAttribute("aria-label",t("瀏覽方式","Skill view"));
 el("mobileBrowse").textContent=t("按課程","Browse");
 el("mobileTree").textContent=t("技能樹","Skill tree");
 el("mobileBrowse").setAttribute("aria-pressed",String(browse));
 el("mobileTree").setAttribute("aria-pressed",String(!browse));
 el("graphPanel").hidden=browse;
 catalog.hidden=!browse;
 if(!browse){catalog.replaceChildren();return;}
 catalog.setAttribute("aria-label",t("瀏覽技能","Browse skills"));
 const ofInterest=ordered.filter(matches);
 const count=E("p",ofInterest.length+t(" 個技能"," skills"),"catalog-count");
 count.setAttribute("role","status");
 catalog.replaceChildren(count);
 if(!ofInterest.length){catalog.append(E("p",t("沒有符合的技能。試試其他關鍵字或課程。","No matching skills. Try another search or course."),"catalog-empty"));return;}
 for(const branch of branches){
  const skills=ofInterest.filter(n=>n.branch===branch);
  if(!skills.length)continue;
  const group=E("section",undefined,"catalog-course");
  group.append(E("h2",branchName(branch)));
  for(const n of skills){
   const done=mastered.has(n.id);
   const b=button("",()=>{mobileDetailTrigger={id:n.id,source:"mobileCatalog"};pick(n.id,true);},"catalog-skill"+(done?" is-mastered":"")+(n.id===selected?" is-selected":""));
   b.dataset.id=n.id;
   b.style.setProperty("--branch-color",palette[n.branch]||"#88c0d0");
   b.setAttribute("aria-label",nodeName(n)+(done?t("，已掌握",", mastered"):""));
   const icon=E("span",emoji[n.id]||"✦","catalog-emblem");
   const indicator=E("span",done?"✓":"›","catalog-indicator");
   icon.setAttribute("aria-hidden","true");indicator.setAttribute("aria-hidden","true");
   b.append(icon,E("span",nodeName(n),"catalog-label"),indicator);
   group.append(b);
  }
  catalog.append(group);
 }
}
for(const label of branches){const o=E("option",label);o.value=label;el("branch").append(o);}
function ancestors(id,set=new Set()){
 for(const d of byId.get(id).deps)if(!set.has(d)){set.add(d);ancestors(d,set);}
 return set;
}
function matches(n){
 const q=el("search").value.trim().toLocaleLowerCase(),branch=el("branch").value;
 return (!branch||n.branch===branch)&&(!q||[n.name,enNames[n.id],n.id,n.branch,enBranches[n.branch],topicAliases[n.id],n.formula,formulaText(n)].join(" ").toLocaleLowerCase().includes(q));
}
function pick(id,focus=false,reveal=false){
 selected=id;el("detail").hidden=false;history.replaceState(null,"","#"+id);render();
 if(reveal){centerNode(id);const target=el("graph").querySelector('[data-id="'+id+'"]');if(zoom<=1)target?.scrollIntoView({block:"center",inline:"nearest"});}
 if(focus){const d=el("detail").querySelector("h2");d.focus({preventScroll:true});}
}
function status(n){return mastered.has(n.id)?t("已掌握","Mastered"):branchName(n.branch);}
let routeOnly=false, showAll=false, zoom=1, panX=0, panY=0, worldW=1600, worldH=1100, base=1;
const palette={"微積分": "#81a1c1", "多變量微積分": "#5e81ac", "線性代數": "#88c0d0", "微積分先修": "#ebcb8b", "解析幾何": "#b48ead", "微分方程": "#a3be8c", "數值分析": "#d08770", "最佳化": "#ebcb8b", "變分法": "#bf616a", "機率與統計": "#8fbcbb", "隨機過程": "#a3be8c", "抽象代數": "#b48ead", "微分幾何": "#b48ead", "投影幾何": "#88c0d0", "工程數學": "#d08770"};
const emoji={complex:"🔮",ortho:"📐",eulerformula:"🌀",fourierseries:"🎼",fouriertransform:"🌊",convolution:"🧵",dft:"📊",fft:"⚡",sampling:"🎛️",functions:"📈",vector:"🧭",derivative:"📉",matrix:"🔢",integral:"📏",partial:"🔍",taylor:"🌀",rank:"🪆",svd:"🔷",rotation:"🔄",chain:"🔗",fields:"🌊",ode:"⏱️",jacobian:"🧮",lsq:"🎯",euler:"🪜",stability:"⚖️",lagrange:"⚓",variational:"📐",parts:"✂️",ik:"🦾",pde:"🌐",fd:"🧱",fem:"🧩",sample:"🎲",conditional:"🔀",prob:"🎲",rv:"🎰",moment:"📊",joint:"🔀",gauss:"🔔",covprop:"📡",map:"🎯",nls:"⚙️",gn:"⛰️",robust:"🛡️",group:"🧬",manifold:"🌐",lie:"🌀",so:"🔄",se:"🧊",liealg:"🪢",exp:"📈",pose:"🧭",project:"📷",pnp:"📍",epipolar:"👁️",icp:"🧲",factor:"🕸️",posegraph:"🗺️",ba:"🔭",ekf:"📡",markov:"🔁",bayesfilter:"🛰️",clt:"📊"};
const viewport=el("scroll");
function constrain(){
 const w=viewport.clientWidth,h=viewport.clientHeight;
 const extraX=Math.max(0,(worldW*base*zoom-w)/2),extraY=Math.max(0,(worldH*base*zoom-h)/2);
 panX=Math.max(-extraX,Math.min(extraX,panX));panY=Math.max(-extraY,Math.min(extraY,panY));
}
function place(){
 const w=viewport.clientWidth;if(!w)return;
 base=Math.min(w/worldW,1.25)*0.85;
 const wanted=Math.max(260,Math.ceil(worldH*base*Math.min(1,zoom)));
 if(viewport.style.height!==wanted+"px")viewport.style.height=wanted+"px";
 const h=viewport.clientHeight;viewport.classList.toggle("zoomed",zoom>1);
 constrain();
 const s=base*zoom,x=(w-worldW*s)/2+panX,y=(h-worldH*s)/2+panY;
 el("graph").style.transform="translate("+x+"px,"+y+"px) scale("+s+")";
 el("zoomLabel").textContent=Math.round(zoom*100)+"%";el("zoomOut").disabled=zoom<=0.35;el("zoomIn").disabled=zoom>=5;
}
function fit(){zoom=1;panX=panY=0;place();}
function changeZoom(value){const prev=zoom;zoom=Math.min(5,value<=0.351?0.35:value);panX*=zoom/prev;panY*=zoom/prev;place();}
function centerNode(id){
 const n=el("graph").querySelector('[data-id="'+id+'"]');if(!n)return;
 if(zoom>1){panX=(worldW/2-Number(n.dataset.cx))*base*zoom;panY=(worldH/2-Number(n.dataset.cy))*base*zoom;place();}
}
function successors(id){return nodes.filter(n=>n.deps.includes(id)).map(n=>n.id);}
// Deterministic layered layout. Optimize an inexpensive straight-edge crossing proxy
// and horizontal edge lengths, then spread each row towards its connected neighbors.
const layoutCache=new Map();
function layoutCost(points,edges){
 let crosses=0,distance=0;
 const es=edges.map(([a,b])=>({a,b,p:points.get(a),q:points.get(b)}));
 const xAt=(e,y)=>e.p[0]+(e.q[0]-e.p[0])*(y-e.p[1])/(e.q[1]-e.p[1]);
 for(const e of es)distance+=Math.abs(e.p[0]-e.q[0]);
 for(let i=0;i<es.length;i++)for(let j=i+1;j<es.length;j++){
  const a=es[i],b=es[j];if(a.a===b.a||a.a===b.b||a.b===b.a||a.b===b.b)continue;
  const lo=Math.max(Math.min(a.p[1],a.q[1]),Math.min(b.p[1],b.q[1])),
        hi=Math.min(Math.max(a.p[1],a.q[1]),Math.max(b.p[1],b.q[1]));
  if(hi<=lo)continue;
  const d0=xAt(a,lo)-xAt(b,lo),d1=xAt(a,hi)-xAt(b,hi);
  if(d0*d1 < -1)crosses++;
 }
 return {crosses,distance,score:crosses*950+distance};
}
function optimizedPositions(inputRows,worldW,dx,dy){
 const rows=inputRows.map(([lv,g])=>[lv,[...g].sort((a,b)=>branches.indexOf(a.branch)-branches.indexOf(b.branch)||nodes.indexOf(a)-nodes.indexOf(b))]);
 const key=rows.flatMap(([,g])=>g.map(n=>n.id)).join("|")+";"+worldW;
 if(layoutCache.has(key))return layoutCache.get(key);
 const ids=new Set(rows.flatMap(([,g])=>g.map(n=>n.id)));
 const edges=nodes.filter(n=>ids.has(n.id)).flatMap(n=>n.deps.filter(d=>ids.has(d)).map(d=>[d,n.id]));
 const neighbors=new Map([...ids].map(id=>[id,[]]));
 for(const [a,b] of edges){neighbors.get(a).push(b);neighbors.get(b).push(a);}
 function centered(){
  const p=new Map();
  rows.forEach(([,g],i)=>{const left=(worldW-(g.length-1)*dx)/2;g.forEach((n,j)=>p.set(n.id,[left+j*dx,30+i*dy]));});return p;
 }
 let points=centered(), before=layoutCost(points,edges), best=before;
 const aim=(id,p)=>{
  const own=p.get(id), ns=neighbors.get(id);if(!ns.length)return own[0];
  let w=0,x=0;for(const d of ns){let k=1/Math.sqrt(Math.max(1,Math.abs(p.get(d)[1]-own[1])/dy));w+=k;x+=p.get(d)[0]*k;}
  return x/w;
 };
 // Barycentric proposals followed by adjacent-swap local search.
 for(let pass=0;pass<6;pass++){
  const seq=[...rows.keys()];if(pass%2)seq.reverse();
  let moved=false;
  for(const i of seq){
   const g=rows[i][1];if(g.length<2)continue;
   const old=[...g],rank=new Map(old.map((n,j)=>[n.id,j]));
   g.sort((a,b)=>aim(a.id,points)-aim(b.id,points)||rank.get(a.id)-rank.get(b.id));
   let next=centered(),cost=layoutCost(next,edges);
   if(cost.score+0.1<best.score){points=next;best=cost;moved=true;}else rows[i][1]=old;
   const rg=rows[i][1];
   for(let j=0;j<rg.length-1;j++){
    [rg[j],rg[j+1]]=[rg[j+1],rg[j]];
    next=centered();cost=layoutCost(next,edges);
    if(cost.score+0.1<best.score){points=next;best=cost;moved=true;}
    else [rg[j],rg[j+1]]=[rg[j+1],rg[j]];
   }
  }
  if(!moved)break;
 }
 // Shift ordered rows toward their neighbors, with a minimum horizontal gap.
 const min=100,max=worldW-100;
 for(let pass=0;pass<8;pass++){
  const seq=[...rows.keys()];if(pass%2)seq.reverse();
  for(const i of seq){
   const g=rows[i][1],xs=g.map(n=>Math.max(min,Math.min(max,0.6*aim(n.id,points)+0.4*points.get(n.id)[0])));
   for(let j=1;j<xs.length;j++)xs[j]=Math.max(xs[j],xs[j-1]+dx);
   if(xs.at(-1)>max){xs[xs.length-1]=max;for(let j=xs.length-2;j>=0;j--)xs[j]=Math.min(xs[j],xs[j+1]-dx);}
   if(xs[0]<min)continue;
   const next=new Map(points);g.forEach((n,j)=>next.set(n.id,[xs[j],points.get(n.id)[1]]));
   const cost=layoutCost(next,edges);
   if(cost.score+0.1<best.score){points=next;best=cost;}
  }
 }
 const result={points,before,best};
 if(layoutCache.size>=24)layoutCache.delete(layoutCache.keys().next().value);
 layoutCache.set(key,result);return result;
}

function graph(){
 const root=el("graph"),last=document.activeElement?.dataset?.id;root.replaceChildren();
 const route=ancestors(selected).add(selected), next=new Set(successors(selected)), tiers=new Map();
 for(const n of ordered){if(routeOnly&&!route.has(n.id)&&!next.has(n.id))continue;const lv=levels.get(n.id);if(!tiers.has(lv))tiers.set(lv,[]);tiers.get(lv).push(n);}
 const rows=[...tiers.entries()].reverse(), maxCount=Math.max(...rows.map(r=>r[1].length));
 const dx=190,dy=200,W=166;
 worldW=Math.max(700,maxCount*dx+116);worldH=Math.max(380,rows.length*dy+56);
 root.style.width=worldW+"px";root.style.height=worldH+"px";
 const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.classList.add("wires");svg.setAttribute("viewBox","0 0 "+worldW+" "+worldH);svg.setAttribute("aria-hidden","true");root.append(svg);
 const {points,before,best}=optimizedPositions(rows,worldW,dx,dy);
 root.dataset.crossingsBefore=String(before.crosses);root.dataset.crossingsAfter=String(best.crosses);
 root.dataset.layoutCostBefore=String(before.score);root.dataset.layoutCostAfter=String(best.score);
 for(const [row,[lv]] of rows.entries()){
  const y=30+row*dy,tier=E("span",lv===0?"ROOT":"L"+lv,"tier-rune");tier.style.top=y+17+"px";root.append(tier);
 }
 const edges=[];
 for(const n of nodes){if(!points.has(n.id))continue;for(const d of n.deps){if(!points.has(d))continue;const direct=n.id===selected, forward=d===selected, involved=route.has(n.id)&&route.has(d);
   if(direct || forward || showAll || (routeOnly&&involved))edges.push({n,d,direct,forward,involved});
 }}
 edges.sort((a,b)=>Number(a.direct||a.forward)-Number(b.direct||b.forward)||Number(a.involved)-Number(b.involved));
 for(const {n,d,direct,forward,involved} of edges){
   const [x,y]=points.get(d),[tx,ty]=points.get(n.id);const from=y-3,to=ty+130,mid=(from+to)/2;
   const p=document.createElementNS(svg.namespaceURI,"path");p.setAttribute("d","M "+x+" "+from+" C "+x+" "+mid+" "+tx+" "+mid+" "+tx+" "+to);
   p.setAttribute("class","wire "+(direct?"direct":forward?"forward":involved?"related":"ambient"));p.dataset.from=d;p.dataset.to=n.id;svg.append(p);
 }
 for(const n of nodes){if(!points.has(n.id))continue;const [x,y]=points.get(n.id),done=mastered.has(n.id);
  const b=button("",()=>pick(n.id),["node",n.id===selected?"sel":next.has(n.id)?"next":route.has(n.id)?"prereq":"",matches(n)?"":"dim",done?"mastered":""].join(" "));
  b.dataset.id=n.id;b.dataset.cx=x;b.dataset.cy=y+54;b.style.left=x-W/2+"px";b.style.top=y+"px";b.style.setProperty("--branch-color",palette[n.branch]||"#88c0d0");b.setAttribute("aria-pressed",String(n.id===selected));
  b.setAttribute("aria-label",(emoji[n.id]||"✦")+" "+nodeName(n)+" · "+branchName(n.branch)+(done?t(" · 已掌握"," · Mastered"):"")+(next.has(n.id)?t(" · 可延伸"," · Next skill"):""));
  const icon=E("span",emoji[n.id]||"✦","emblem");icon.setAttribute("aria-hidden","true");
  const label=E("span",nodeName(n),"node-title");b.title=nodeName(n);
  b.append(icon,label);root.append(b);
 }
 el("routeButton").setAttribute("aria-pressed",String(routeOnly));
 el("routeButton").textContent=routeOnly?t("全部節點","All skills"):t("聚焦上下游","Focus paths");
 el("lineButton").setAttribute("aria-pressed",String(showAll));
 place();
 if(last)root.querySelector('[data-id="'+last+'"]')?.focus({preventScroll:true});
}
new ResizeObserver(place).observe(viewport);
el("routeButton").onclick=()=>{routeOnly=!routeOnly;fit();graph();};
el("lineButton").onclick=()=>{showAll=!showAll;graph();};
el("detailButton").onclick=()=>{el("detail").hidden=!el("detail").hidden;detail();};
el("zoomIn").onclick=()=>changeZoom(zoom*1.3);
el("zoomOut").onclick=()=>changeZoom(zoom/1.3);
el("zoomFit").onclick=fit;
let drag=null, blockGraphClick=false;
viewport.addEventListener("pointerdown",e=>{
 blockGraphClick=false;
 const onNode=Boolean(e.target.closest("button"));
 if(zoom<=1||(onNode&&!mobileWidth.matches))return;
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,panX,panY,pending:onNode};
 if(!onNode){viewport.setPointerCapture(e.pointerId);viewport.classList.add("dragging");}
});
viewport.addEventListener("pointermove",e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(drag.pending){
  if(Math.hypot(dx,dy)<8)return;
  drag.pending=false;blockGraphClick=true;
  viewport.setPointerCapture(e.pointerId);viewport.classList.add("dragging");
 }
 panX=drag.panX+dx;panY=drag.panY+dy;place();
});
viewport.addEventListener("click",e=>{
 if(!blockGraphClick||e.detail===0)return;
 blockGraphClick=false;e.preventDefault();e.stopPropagation();
},true);
function endDrag(){drag=null;viewport.classList.remove("dragging");}
viewport.addEventListener("pointerup",endDrag);
viewport.addEventListener("pointercancel",endDrag);
function detail(){
 const n=byId.get(selected),aside=el("detail");
 const title=E("h2",(emoji[n.id]||"🔹")+" "+nodeName(n));title.tabIndex=-1;
 const f=E("div",undefined,"formula-box");f.append(E("div",formulaText(n).replace(/[;；]\s*/g,"\n"),"formula"));
 const close=button("✕",closeDetail,"detail-close");close.setAttribute("aria-label",t("關閉公式詳情","Close formula"));
 aside.replaceChildren(close,E("p",branchName(n.branch),"eyebrow"),title,f);
 const notes=symbolNotes[n.id];
 if(notes){
  const list=E("dl",undefined,"symbols");list.setAttribute("aria-label",t("符號說明","Symbols"));
  for(const [symbol,zh,en] of notes)list.append(E("dt",symbol),E("dd",t(zh,en)));
  aside.append(list);
 }
 const wiki=E("a",t("Wikipedia 維基百科","Wikipedia"),"wiki-link");
 wiki.href=wikipediaLinks[n.id];wiki.target="_blank";wiki.rel="noopener noreferrer";
 wiki.setAttribute("aria-label",t("在維基百科閱讀 "+nodeName(n)+"（新分頁）","Read about "+nodeName(n)+" on Wikipedia (new tab)"));aside.append(wiki);
 const done=mastered.has(n.id);
 const control=button(done?t("已掌握 · 取消標記","Mastered · Undo"):t("標為已掌握","Mark mastered"),()=>{
  if(done)mastered.delete(n.id);else mastered.add(n.id);
  try{localStorage.setItem("math-skill-tree-v1",JSON.stringify([...mastered]));}catch{}
  render();el("detail").querySelector(".master-toggle").focus({preventScroll:true});
 },"master-toggle");control.setAttribute("aria-pressed",String(done));aside.append(control);
 if(browsing()){
  aside.append(button(t("在技能樹查看","Show in skill tree"),()=>{
   closeDetail();switchMobileView("tree",true);el("mobileTree").focus({preventScroll:true});
  },"show-in-tree"));
 }
}
function render(){
 staticText();
 el("progress").textContent=mastered.size+" / "+nodes.length+t(" 已掌握"," mastered");
 mobileCatalog();
 if(!browsing())graph();
 const filter=el("search").value.trim()||el("branch").value, results=el("searchResults");
 results.hidden=!filter||browsing();results.replaceChildren();
 if(!results.hidden){const set=ordered.filter(matches);results.append(E("span",set.length+t(" 個相符節點："," matching skills:"),"muted"));for(const n of set)results.append(button(nodeName(n),()=>pick(n.id,true,true)));}
 detail();
}

el("langEN").onclick=()=>setLanguage("en");el("langZH").onclick=()=>setLanguage("zh");
el("search").addEventListener("input",render);
el("branch").addEventListener("change",render);
el("mobileBrowse").onclick=()=>switchMobileView("browse");
el("mobileTree").onclick=()=>switchMobileView("tree",true);
mobileWidth.addEventListener("change",render);
el("graph").addEventListener("click",event=>{
 const node=event.target.closest(".node");
 if(mobileWidth.matches&&node)mobileDetailTrigger={id:node.dataset.id,source:"graph"};
});
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&mobileWidth.matches&&!el("detail").hidden)closeDetail();
});
render();


const topbar=document.querySelector(".hero");
const measureTopbar=()=>document.documentElement.style.setProperty("--topbar-height",Math.ceil(topbar.getBoundingClientRect().height)+"px");
new ResizeObserver(measureTopbar).observe(topbar);
measureTopbar();
