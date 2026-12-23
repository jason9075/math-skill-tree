const raw = [["functions", "函數與三角", "微積分先修", "sin²θ + cos²θ = 1", []], ["vector", "向量與內積", "線性代數", "u·v = ‖u‖‖v‖ cos θ", ["functions"]], ["derivative", "極限與導數", "微積分", "f′(x) = lim[h→0] (f(x+h) − f(x))/h", ["functions"]], ["matrix", "矩陣與線性方程組", "線性代數", "Ax = b", ["vector"]], ["integral", "積分與基本定理", "微積分", "∫ₐᵇ f(x) dx = F(b) − F(a),  F′ = f", ["derivative"]], ["partial", "偏導數與梯度", "多變量微積分", "∇f = (∂f/∂x₁, …, ∂f/∂xₙ)", ["derivative", "vector"]], ["taylor", "泰勒展開", "微積分", "f(x+h) = f(x) + hf′(x) + h²f″(x)/2 + O(h³)", ["derivative"]], ["rank", "秩與零空間", "線性代數", "rank(A) + dim N(A) = n；rank(A) = rank(Aᵀ)", ["matrix"]], ["svd", "特徵值與 SVD", "線性代數", "Av = λv；A = UΣVᵀ", ["rank"]], ["rotation", "旋轉與剛體變換", "解析幾何", "p′ = Rp + t；RᵀR = I，det R = 1", ["matrix", "functions"]], ["chain", "多變量鏈式法則", "多變量微積分", "D(g ∘ f)(x) = Dg(f(x)) Df(x)", ["partial", "matrix"]], ["fields", "散度、旋度與拉普拉斯", "多變量微積分", "∇·u；∇×u；Δf = ∇·∇f", ["partial"]], ["ode", "常微分方程 ODE", "微分方程", "ẏ = f(t,y)，y(t₀) = y₀", ["derivative", "vector"]], ["jacobian", "Jacobian 與 Hessian", "多變量微積分", "Jᵢⱼ = ∂fᵢ/∂xⱼ；Hᵢⱼ = ∂²f/∂xᵢ∂xⱼ", ["partial", "matrix", "chain"]], ["lsq", "最小平方與偽逆", "線性代數", "minₓ ‖Ax−b‖²；xₘᵢₙ₋ₙₒᵣₘ = A⁺b", ["svd", "vector"]], ["euler", "Euler 與半隱式 Euler", "數值分析", "yₙ₊₁ = yₙ + hf(tₙ,yₙ)；vₙ₊₁ = vₙ + haₙ，qₙ₊₁ = qₙ + hvₙ₊₁", ["ode", "taylor"]], ["stability", "截斷誤差與穩定性", "數值分析", "|1 + hλ| ≤ 1（顯式 Euler 線性測試：ẏ = λy）", ["euler", "taylor"]], ["lagrange", "拉格朗日乘數與 KKT", "最佳化", "∇f + Σᵢ λᵢ∇gᵢ = 0；gᵢ≤0，λᵢ≥0，λᵢgᵢ=0", ["partial"]], ["variational", "Euler–Lagrange 方程", "變分法", "d/dt (∂L/∂q̇) − ∂L/∂q = 0", ["integral", "chain", "parts"]], ["parts", "分部積分", "微積分", "∫ u dv = uv − ∫ v du", ["integral"]], ["ik", "逆運動學的局部線性化", "最佳化", "Δx ≈ J(q)Δq", ["rotation", "jacobian"]], ["pde", "偏微分方程 PDE", "微分方程", "∂u/∂t = αΔu", ["fields"]], ["fd", "有限差分", "數值分析", "u″ᵢ ≈ (uᵢ₊₁ − 2uᵢ + uᵢ₋₁)/h²", ["pde", "taylor"]], ["fem", "弱形式與有限元素 FEM", "數值分析", "∫Ω ∇u·∇v = ∫Ω fv；Ku = f", ["pde", "parts", "matrix"]], ["prob", "條件機率與貝氏定理", "機率與統計", "p(x|z) = p(z|x)p(x) / p(z)", ["conditional"]], ["gauss", "高斯分布與共變異數", "機率與統計", "Σ = E[(x−μ)(x−μ)ᵀ]；x ∼ 𝒩(μ,Σ)", ["moment", "matrix"]], ["covprop", "誤差與共變異數傳播", "機率與統計", "Σᵧ ≈ J Σₓ Jᵀ，y = f(x)，J = Df(μₓ)", ["gauss", "jacobian"]], ["map", "最大似然與 MAP", "機率與統計", "x̂MAP = arg maxₓ [log p(z|x) + log p(x)]", ["prob", "derivative"]], ["nls", "加權非線性最小平方", "最佳化", "x̂ = arg minₓ Σᵢ rᵢ(x)ᵀ Σᵢ⁻¹ rᵢ(x)", ["lsq", "jacobian", "gauss"]], ["gn", "Gauss–Newton 與 LM", "最佳化", "(JᵀWJ + λI)δ = −JᵀWr；λ=0 為 Gauss–Newton", ["nls"]], ["robust", "穩健損失（Huber）", "最佳化", "ρδ(r) = ½r²（|r|≤δ）；δ(|r|−½δ)（|r|>δ）", ["nls"]], ["lie", "李群", "微分幾何", "G × G → G，(g,h) ↦ g⁻¹h 為光滑映射；Lᵍ(h) = gh", ["group", "manifold", "rotation"]], ["so", "SO(2) 與 SO(3)", "微分幾何", "SO(n) = {R ∈ ℝⁿˣⁿ : RᵀR=I，det R=1}", ["lie"]], ["se", "SE(2) 與 SE(3)", "微分幾何", "(R₁,t₁)(R₂,t₂) = (R₁R₂, R₁t₂+t₁)", ["so"]], ["liealg", "李代數", "微分幾何", "𝔤 = TₑG；[X,Y] = XY − YX（矩陣李群）；ω̂ ∈ 𝔰𝔬(3)，ω̂v = ω × v", ["so"]], ["exp", "李群的指數與對數映射", "微分幾何", "Exp(X) = Σₖ Xᵏ/k!（矩陣李群）；R = Exp(ω̂)；ω = Log(R)∨（局部）", ["liealg", "taylor"]], ["pose", "位姿擾動與相對位姿", "微分幾何", "T′ = T Exp(δξ̂)；Tᵢⱼ = Tᵢ⁻¹Tⱼ（右擾動）", ["se", "exp"]], ["project", "針孔投影與齊次座標", "投影幾何", "s[u,v,1]ᵀ = K[R|t][X,Y,Z,1]ᵀ", ["rotation"]], ["pnp", "PnP 與重投影誤差", "最佳化", "T̂ = arg min_T Σᵢ ‖uᵢ − π(K T Pᵢ)‖²", ["project", "gn"]], ["epipolar", "極線幾何與三角化", "投影幾何", "u₂ᵀFu₁ = 0；P₁X ∼ u₁，P₂X ∼ u₂", ["project", "svd"]], ["icp", "點雲配準（ICP）", "最佳化", "min_(R,t) Σᵢ ‖Rpᵢ+t−qⱼ₍ᵢ₎‖²（固定對應時）", ["rotation", "lsq"]], ["factor", "因子圖與稀疏結構", "機率與統計", "p(X|Z) ∝ ∏ₖ φₖ(Xₖ)；H ≈ JᵀWJ", ["map", "nls"]], ["posegraph", "位姿圖與回環約束", "最佳化", "rᵢⱼ = Log(Zᵢⱼ⁻¹ Tᵢ⁻¹ Tⱼ)∨；min Σᵢⱼ rᵢⱼᵀ Wᵢⱼ rᵢⱼ", ["pose", "factor", "gn"]], ["ba", "Bundle Adjustment", "最佳化", "min_{Tᵢ,Pⱼ} Σ₍ᵢ,ⱼ₎ ρ(‖uᵢⱼ − π(KᵢTᵢPⱼ)‖²)", ["pnp", "factor", "robust"]], ["ekf", "擴展卡爾曼濾波 EKF", "隨機過程", "P⁻ = FPFᵀ+Q；K = P⁻Hᵀ(HP⁻Hᵀ+R)⁻¹", ["covprop", "bayesfilter"]], ["sample", "樣本空間與事件", "機率與統計", "P(Ω)=1；P(Aᶜ)=1−P(A)", []], ["conditional", "條件機率與獨立性", "機率與統計", "P(A|B)=P(A∩B)/P(B)；A、B 獨立時 P(A∩B)=P(A)P(B)", ["sample"]], ["rv", "隨機變數、PMF／PDF 與 CDF", "機率與統計", "Fₓ(x)=P(X≤x)；連續型 Fₓ(x)=∫₋∞ˣ fₓ(t)dt", ["sample", "integral"]], ["moment", "期望值與變異數", "機率與統計", "E[X]=∫ x fₓ(x)dx；Var(X)=E[X²]−E[X]²（離散型改用加總）", ["rv"]], ["joint", "聯合分布與邊際化", "機率與統計", "p(x)=∫p(x,y)dy（離散型改用加總）", ["rv", "conditional"]], ["markov", "Markov 性質", "隨機過程", "p(xₖ|x₀:ₖ₋₁)=p(xₖ|xₖ₋₁)", ["conditional", "joint"]], ["bayesfilter", "貝氏濾波：預測與更新", "隨機過程", "p⁻(xₖ)=∫p(xₖ|xₖ₋₁)p(xₖ₋₁|z₁:ₖ₋₁)dxₖ₋₁；p(xₖ|z₁:ₖ) ∝ p(zₖ|xₖ)p⁻(xₖ)", ["prob", "markov"]], ["clt", "大數法則與中央極限定理", "機率與統計", "X̄ₙ → μ（依機率）；√n(X̄ₙ−μ) ⇒ 𝒩(0,σ²)（i.i.d.、有限變異數）", ["moment", "gauss"]], ["group", "群、單位元與逆元", "抽象代數", "(ab)c=a(bc)；eg=ge=g；gg⁻¹=g⁻¹g=e", []], ["manifold", "光滑流形與切空間", "微分幾何", "局部座標 φ: U → ℝⁿ；TₚM ≅ ℝⁿ", ["chain"]], ["complex", "複數與極座標", "微積分先修", "z=a+ib；|z|=√(a²+b²)；z=r(cos θ+i sin θ)", ["functions"]], ["ortho", "正交函數與內積", "線性代數", "⟨f,g⟩=∫ₐᵇ f(t)ḡ(t)dt；⟨f,g⟩=0", ["vector", "integral"]], ["eulerformula", "歐拉公式", "工程數學", "exp(iθ)=cos θ+i sin θ", ["complex", "taylor"]], ["fourierseries", "傅立葉級數", "工程數學", "f(t)=Σₙ cₙ exp(inω₀t)；cₙ=(1/T)∫₀ᵀ f(t) exp(−inω₀t)dt；ω₀=2π/T", ["ortho", "eulerformula"]], ["fouriertransform", "傅立葉轉換", "工程數學", "F(ω)=∫₋∞^∞ f(t) exp(−iωt)dt；f(t)=(1/2π)∫₋∞^∞ F(ω) exp(iωt)dω", ["fourierseries"]], ["convolution", "卷積與卷積定理", "工程數學", "(f*g)(t)=∫₋∞^∞ f(τ)g(t−τ)dτ；ℱ{f*g}=FG", ["fouriertransform"]], ["dft", "離散傅立葉轉換 DFT", "工程數學", "X[k]=Σₙ₌₀ᴺ⁻¹ x[n] exp(−i2πkn/N)", ["fouriertransform", "complex"]], ["fft", "快速傅立葉轉換 FFT", "工程數學", "W=exp(−i2π/N)；X[k]=E[k]+WᵏO[k]；X[k+N/2]=E[k]−WᵏO[k]", ["dft"]], ["sampling", "取樣定理與混疊", "工程數學", "fₛ>2B（頻寬 B）；x[n]=x(n/fₛ)", ["fouriertransform"]]];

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
const t=(zh,en)=>language==="zh"?zh:en;
const nodeName=n=>t(n.name,enNames[n.id]||n.name);
const branchName=b=>t(b,enBranches[b]||b);
const formulaText=n=>{
 if(language==="zh")return n.formula;
 const phrases={"（頻寬 B）":" (bandwidth B)","顯式 Euler 線性測試：":"explicit Euler linear test: ","為 Gauss–Newton":"for Gauss–Newton","局部座標":"local coordinates","（局部）":" (locally)","（矩陣李群）":" (matrix Lie groups)","為光滑映射":"is smooth","（右擾動）":" (right perturbation)","（固定對應時）":" (fixed correspondences)","（離散型改用加總）":" (sum for discrete variables)","（i.i.d.、有限變異數）":" (i.i.d., finite variance)","依機率":"in probability","A、B 獨立時":"if A and B are independent, ","連續型":"continuous: ","離散型":"discrete: "};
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
let view="graph";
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
let drag=null;
viewport.addEventListener("pointerdown",e=>{if(e.target.closest("button")||zoom<=1)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,panX,panY};viewport.setPointerCapture(e.pointerId);viewport.classList.add("dragging");});
viewport.addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;panX=drag.panX+e.clientX-drag.x;panY=drag.panY+e.clientY-drag.y;place();});
function endDrag(){drag=null;viewport.classList.remove("dragging");}
viewport.addEventListener("pointerup",endDrag);viewport.addEventListener("pointercancel",endDrag);
function detail(){
 const n=byId.get(selected),aside=el("detail");
 const title=E("h2",(emoji[n.id]||"🔹")+" "+nodeName(n));title.tabIndex=-1;
 const f=E("div",undefined,"formula-box");f.append(E("div",formulaText(n).replace(/[;；]\s*/g,"\n"),"formula"));
 const close=button("✕",()=>{aside.hidden=true;},"detail-close");close.setAttribute("aria-label",t("關閉公式詳情","Close formula"));
 aside.replaceChildren(close,E("p",branchName(n.branch),"eyebrow"),title,f);
 const wiki=E("a",t("Wikipedia 維基百科","Wikipedia"),"wiki-link");
 wiki.href=wikipediaLinks[n.id];wiki.target="_blank";wiki.rel="noopener noreferrer";
 wiki.setAttribute("aria-label",t("在維基百科閱讀 "+nodeName(n)+"（新分頁）","Read about "+nodeName(n)+" on Wikipedia (new tab)"));aside.append(wiki);
 const done=mastered.has(n.id);
 const control=button(done?t("已掌握 · 取消標記","Mastered · Undo"):t("標為已掌握","Mark mastered"),()=>{
  if(done)mastered.delete(n.id);else mastered.add(n.id);
  try{localStorage.setItem("math-skill-tree-v1",JSON.stringify([...mastered]));}catch{}
  render();el("detail").querySelector(".master-toggle").focus({preventScroll:true});
 },"master-toggle");control.setAttribute("aria-pressed",String(done));aside.append(control);
}
function render(){
 staticText();
 el("progress").textContent=mastered.size+" / "+nodes.length+t(" 已掌握"," mastered");
 graph();
 const filter=el("search").value.trim()||el("branch").value, results=el("searchResults");
 results.hidden=!filter||view!=="graph";results.replaceChildren();
 if(!results.hidden){const set=ordered.filter(matches);results.append(E("span",set.length+t(" 個相符節點："," matching skills:"),"muted"));for(const n of set)results.append(button(nodeName(n),()=>pick(n.id,true,true)));}
 detail();
}

el("langEN").onclick=()=>setLanguage("en");el("langZH").onclick=()=>setLanguage("zh");
el("search").addEventListener("input",render);
el("branch").addEventListener("change",render);
render();


const topbar=document.querySelector(".hero");
const measureTopbar=()=>document.documentElement.style.setProperty("--topbar-height",Math.ceil(topbar.getBoundingClientRect().height)+"px");
new ResizeObserver(measureTopbar).observe(topbar);
measureTopbar();
