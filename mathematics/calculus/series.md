---
layout: default
last_modified_at: 2026-12-06
date: 2026-10-10
original_date: 2025-08-31
title: "Sequences and Series of Functions: Complete Theory and Exercises"
permalink: /mathematics/calculus/series/
redirect_from:
  - /university/math/calculus-1/series/
  - /mathematics/calculus/fourier-series/
background_image: "/images/serie.png"
description: "Pointwise, uniform and total convergence, power-series radii and worked exercises."
featured: false
area: mathematics
topic: calculus
subtopic: series
level: university
content_type: solved-exercises
---


<div class="content-box">

# Sequences and Series of Functions: Complete Theory and Exercises

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini.*

</div>


<div class="content-box series-recall">

## Theoretical Recall: Sequences and Series of Functions


Let fₙ:A→ℝ and f:A→ℝ, where A⊆ℝ. Pointwise convergence means

<div class="recall-equation" markdown="0">\[\begin{aligned}&amp;\forall x\in A\ \forall\varepsilon&gt;0\ \exists N_{\varepsilon,x}\ \forall n&gt;N_{\varepsilon,x}:\\[.35em]&amp;|f_n(x)-f(x)|&lt;\varepsilon.\end{aligned}\]</div>

Equivalently fₙ(x)→f(x) for every x; the notation is fₙ→f. The threshold depends both on ε and on x, and may change with x even for fixed ε.

Uniform convergence means

<div class="recall-equation" markdown="0">\[\begin{aligned}&amp;\forall\varepsilon&gt;0\ \exists N_\varepsilon\ \forall n&gt;N_\varepsilon\ \forall x\in A:\\[.35em]&amp;|f_n(x)-f(x)|&lt;\varepsilon.\end{aligned}\]</div>

Here the threshold depends only on ε. Writing fₙ⇉f, this is equivalent to

<div class="recall-equation" markdown="0">\[\begin{gathered}\alpha_n=\sup_{x\in A}|f_n(x)-f(x)|\\[.35em]\lim_{n\to\infty}\alpha_n=0.\end{gathered}\]</div>

Uniform convergence implies pointwise convergence; the converse fails.

### Consequences on an interval

The following three transfer properties hold on an interval I:

#### 1. Continuity

If continuous fₙ converge uniformly to f, then f is continuous.
#### 2. Integration

For continuous fₙ converging uniformly on I, integration commutes with the limit on every [a,b]⊆I:

<div class="recall-equation" markdown="0">\[\begin{aligned}\lim_{n\to\infty}\int_a^b f_n(x)\,dx\\[.35em]&amp;=\int_a^b f(x)\,dx.\end{aligned}\]</div>

#### 3. Differentiation

If fₙ∈C¹(I), fₙ→f pointwise and fₙ′⇉g uniformly, then f∈C¹(I) and

<div class="recall-equation" markdown="0">\[\begin{gathered}f'=g\\[.35em]\lim_{n\to\infty}f_n'(x)=\left(\lim_{n\to\infty}f_n(x)\right)'.\end{gathered}\]</div>

### Series of functions

For a function series, take partial sums exactly as for a numerical series, treating x as a parameter:

<div class="recall-equation" markdown="0">\[\sum_{n=0}^\infty f_n(x),\]</div>

<div class="recall-equation" markdown="0">\[s_n(x)=\sum_{k=0}^n f_k(x).\]</div>

Pointwise convergence to s on B⊆A means sₙ(x)→s(x) at every x∈B; uniform convergence means the supremum of the tail tends to zero. Pointwise convergence at x gives

<div class="recall-equation" markdown="0">\[|s_n(x)-s(x)|=\left|\sum_{k=n+1}^\infty f_k(x)\right|\to0.\]</div>

#### Uniform convergence of a series

Uniform convergence on B gives

<div class="recall-equation" markdown="0">\[\begin{aligned}\sup_{x\in B}|s_n(x)-s(x)|\\[.35em]&amp;=\sup_{x\in B}\left|\sum_{k=n+1}^\infty f_k(x)\right|\to0.\end{aligned}\]</div>

#### Total convergence

Total convergence means that the series of suprema converges:

<div class="recall-equation" markdown="0">\[\begin{gathered}\beta_n=\sup_{x\in A}|f_n(x)|\\[.35em]\sum_{n=0}^\infty\beta_n&lt;\infty.\end{gathered}\]</div>

Total convergence implies uniform convergence. Omitting or adding finitely many bounded terms does not affect total convergence.

### Power series

Power series have a center x₀ and coefficient sequence aₙ:

<div class="recall-equation" markdown="0">\[\begin{gathered}f_n(x)=a_n(x-x_0)^n\\[.35em]\sum_{n=0}^\infty a_n(x-x_0)^n.\end{gathered}\]</div>

If X is the convergence set, its radius is

<div class="recall-equation" markdown="0">\[r=\sup\{|x-x_0|:x\in X\}.\]</div>

Inside &#124;x−x₀&#124;<r the series converges absolutely; outside &#124;x−x₀&#124;>r it does not converge. For every 0<ρ<r it converges totally on the closed interval [x₀−ρ,x₀+ρ]. Boundary points require separate checks.

Either of the following coefficient limits, when it exists (the ratio requires eventually nonzero coefficients), determines the radius:

<div class="recall-equation" markdown="0">\[\begin{gathered}\lim_{n\to\infty}\sqrt[n]{|a_n|}=L\\[.35em]\lim_{n\to\infty}\frac{|a_{n+1}|}{|a_n|}=L.\end{gathered}\]</div>

<div class="recall-equation" markdown="0">\[r=\begin{cases}1/L&amp;0&lt;L&lt;\infty,\\0&amp;L=+\infty,\\+\infty&amp;L=0.\end{cases}\]</div>

</div>

<div class="content-box">

## Fourier Series

For a periodic function, the Fourier expansion has the form

$$
\frac{a_0}{2}+\sum_{n=1}^\infty\bigl(a_n\cos(nx)+b_n\sin(nx)\bigr).
$$

For a function integrable on [−π,π], the coefficients are determined by the following three formulas:

$$
a_0=\frac1\pi\int_{-\pi}^{\pi}f(x)\,dx,
$$

$$
a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos(nx)\,dx\quad(n\ge1),
$$

$$
b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin(nx)\,dx\quad(n\ge1).
$$

These formulas define the coefficients; they alone do not guarantee pointwise or uniform convergence to f.

</div>
<div class="content-box">

### Exercise 1

For x ∈ [0,1] and p ∈ ℝ, consider:

$$
f_n(x)=n^p x e^{-nx^2}.
$$

Study pointwise and uniform convergence as p varies.

**Solution.**

For x = 0:

$$
f_n(0)=0.
$$

For every fixed x > 0, the exponential factor dominates every power of n:

$$
n^p x e^{-nx^2}\to0.
$$

Therefore:

$$
\lim_{n\to\infty}f_n(x)=0
$$

for every x ∈ [0,1].

Thus fₙ converges pointwise to zero.

For uniform convergence, compute the derivative:

$$
f_n'(x)
=
n^p e^{-nx^2}(1-2nx^2).
$$

The interior critical point is determined by:

$$
1-2nx^2=0.
$$

Hence:

$$
x=\frac{1}{\sqrt{2n}}.
$$

At this point:

$$
\alpha_n
=
\sup_{x\in[0,1]}|f_n(x)|.
$$

Therefore:

$$
\alpha_n
=
n^p
\frac{1}{\sqrt{2n}}
e^{-1/2}.
$$

Thus:

$$
\alpha_n
=
\frac{e^{-1/2}}{\sqrt2}
n^{p-\frac12}.
$$

Consequently:

$$
\lim_{n\to\infty}\alpha_n
=
\begin{cases}
0, & p<\frac12,\\
\dfrac{e^{-1/2}}{\sqrt2}, & p=\frac12,\\
+\infty, & p>\frac12.
\end{cases}
$$

**Observation:** For every fixed x > 0, exponential decay dominates every power of n. The restriction p < 1/2 concerns uniform convergence: the maximum occurs at x = 1/√(2n), which approaches zero as n increases.

**Final Result**

$$
f_n\to0
\text{ pointwise on }[0,1],
\qquad
f_n\to0
\text{ uniformly iff }p<\frac12.
$$


</div>

<div class="content-box">

### Exercise 2

For x ≥ 0:

$$
f_n(x)=\sqrt[n]{n+x^n}.
$$

Study pointwise and uniform convergence.

**Solution.**

For 0 ≤ x ≤ 1:

$$
n
\le
n+x^n
\le
n+1.
$$

Taking n-th roots:

$$
n^{1/n}
\le
f_n(x)
\le
(n+1)^{1/n}.
$$

Both bounds tend to 1, so:

$$
f_n(x)\to1.
$$

For x > 1:

$$
f_n(x)
=
x\left(1+\frac{n}{x^n}\right)^{1/n}.
$$

Since:

$$
\frac{n}{x^n}\to0,
$$

we obtain:

$$
f_n(x)\to x.
$$

Thus the pointwise limit is:

$$
f(x)
=
\begin{cases}
1, & 0\le x\le1,\\
x, & x>1.
\end{cases}
$$

For uniform convergence on [0,1]:

$$
\alpha_{n,1}
=
\sup_{x\in[0,1]}|f_n(x)-1|.
$$

Since fₙ is increasing in x:

$$
\alpha_{n,1}
=
(n+1)^{1/n}-1.
$$

Hence:

$$
\alpha_{n,1}\to0.
$$

On [1,+∞), define:

$$
g_n(x)
=
(n+x^n)^{1/n}-x.
$$

Its derivative is:

$$
g_n'(x)
=
x^{n-1}(n+x^n)^{\frac1n-1}-1.
$$

Equivalently:

$$
g_n'(x)
=
\left(1+\frac{n}{x^n}\right)^{\frac{1-n}{n}}-1.
$$

For x ≥ 1 and n ≥ 2:

$$
g_n'(x)<0.
$$

For n = 1, g₁(x) = 1 is constant. Thus, for every n ≥ 1, the supremum is attained at x = 1:

$$
\alpha_{n,2}
=
\sup_{x\in[1,\infty)}|f_n(x)-x|.
$$

Hence:

$$
\alpha_{n,2}
=
(n+1)^{1/n}-1.
$$

Therefore:

$$
\alpha_{n,2}\to0.
$$

Combining the two regions:

$$
\alpha_n
=
\sup_{x\in[0,\infty)}|f_n(x)-f(x)|
\to0.
$$

**Observation:** Uniform convergence holds globally, even though the pointwise limit function changes definition at x = 1.

**Final Result**

$$
f_n\to f
\text{ uniformly on }[0,\infty),
\qquad
f(x)=
\begin{cases}
1, & 0\le x\le1,\\
x, & x>1.
\end{cases}
$$


</div>

<div class="content-box">

### Exercise 3

For x ∈ [0,1]:

$$
f_n(x)
=
n^2x^n(1-x^4).
$$

**Solution.**

For every fixed x ∈ [0,1):

$$
x^n\to0.
$$

At x = 1:

$$
f_n(1)=0.
$$

Therefore:

$$
f_n(x)\to0
$$

pointwise on [0,1].

Differentiate:

$$
f_n'(x)
=
n^2x^{n-1}
\left(n-(n+4)x^4\right).
$$

The maximum occurs when:

$$
x^4
=
\frac{n}{n+4}.
$$

Thus:

$$
x
=
\left(\frac{n}{n+4}\right)^{1/4}.
$$

At this point:

$$
\alpha_n
=
n^2
\left(\frac{n}{n+4}\right)^{n/4}
\frac{4}{n+4}.
$$

Now:

$$
\left(\frac{n}{n+4}\right)^{n/4}
=
\left(1+\frac4n\right)^{-n/4}
\to e^{-1}.
$$

Moreover:

$$
\frac{4n^2}{n+4}\sim4n.
$$

Therefore:

$$
\alpha_n\to+\infty.
$$

**Observation:** The growth of n² prevents uniform convergence despite pointwise vanishing.

**Final Result**

$$
f_n\to0
\text{ pointwise on }[0,1],
\qquad
\text{the convergence is not uniform}.
$$


</div>

<div class="content-box">

### Exercise 4

For x ∈ [0,1] and p ∈ ℝ:

$$
f_n(x)
=
n^p x^n(1-x^2).
$$

**Solution.**

For every x ∈ [0,1):

$$
x^n\to0.
$$

At x = 1:

$$
f_n(1)=0.
$$

Hence:

$$
f_n(x)\to0
$$

pointwise.

Differentiate:

$$
f_n'(x)
=
n^p x^{n-1}
\left(n-(n+2)x^2\right).
$$

The maximum occurs at:

$$
x
=
\sqrt{\frac{n}{n+2}}.
$$

Therefore:

$$
\alpha_n
=
n^p
\left(\frac{n}{n+2}\right)^{n/2}
\frac{2}{n+2}.
$$

Since:

$$
\left(\frac{n}{n+2}\right)^{n/2}
=
\left(1+\frac2n\right)^{-n/2}
\to e^{-1},
$$

we have:

$$
\alpha_n
\sim
\frac{2}{e}n^{p-1}.
$$

Hence:

$$
\alpha_n\to
\begin{cases}
0, & p<1,\\
\dfrac2e, & p=1,\\
+\infty, & p>1.
\end{cases}
$$

**Observation:** For each fixed x < 1, the exponential factor tends to zero faster than any power of n grows. The threshold p = 1 concerns uniform convergence, because points approaching x = 1 determine the supremum.

**Final Result**

$$
f_n\to0
\text{ pointwise on }[0,1],
\qquad
f_n\to0
\text{ uniformly iff }p<1.
$$


</div>

<div class="content-box">

### Exercise 5

For x ∈ [0,1]:

$$
f_n(x)
=
\frac{\sin(nx)}{n}.
$$

**Solution.**

For every x:

$$
|\sin(nx)|\le1.
$$

Therefore:

$$
|f_n(x)|
\le
\frac1n.
$$

Since:

$$
\frac1n\to0,
$$

we obtain pointwise convergence:

$$
f_n(x)\to0.
$$

Moreover:

$$
\alpha_n
=
\sup_{x\in[0,1]}|f_n(x)|
\le
\frac1n.
$$

Therefore:

$$
\alpha_n\to0.
$$

**Observation:** The sine oscillation, bounded by 1, ensures uniform convergence at the same rate as 1/n.

**Final Result**

$$
f_n\to0
\text{ uniformly on }[0,1].
$$


</div>

<div class="content-box">

### Exercise 6

For x ∈ ℝ:

$$
f_n(x)=\arctan(nx).
$$

**Solution.**

For x > 0:

$$
nx\to+\infty,
$$

so:

$$
\arctan(nx)\to\frac{\pi}{2}.
$$

For x = 0:

$$
f_n(0)=0.
$$

For x < 0:

$$
nx\to-\infty,
$$

so:

$$
\arctan(nx)\to-\frac{\pi}{2}.
$$

Therefore:

$$
f(x)
=
\begin{cases}
\dfrac{\pi}{2}, & x>0,\\
0, & x=0,\\
-\dfrac{\pi}{2}, & x<0.
\end{cases}
$$

Every fₙ is continuous on ℝ, while the pointwise limit f is discontinuous at x = 0.

Therefore the convergence cannot be uniform on ℝ.

For any a > 0:

$$
\sup_{x\ge a}
\left|
f_n(x)-\frac{\pi}{2}
\right|
=
\frac{\pi}{2}-\arctan(na).
$$

Hence:

$$
\frac{\pi}{2}-\arctan(na)\to0.
$$

Similarly:

$$
\sup_{x\le-a}
\left|
f_n(x)+\frac{\pi}{2}
\right|
=
\frac{\pi}{2}-\arctan(na)
\to0.
$$

**Observation:** Uniform convergence holds only away from the discontinuity at x = 0.

**Final Result**

$$
\text{The convergence is not uniform on }\mathbb{R},
\text{ but it is uniform on }
[a,\infty)
\text{ and }
(-\infty,-a]
\text{ for every }a>0.
$$


</div>

<div class="content-box">

### Exercise 7

Study convergence and compute the sum:

$$
\sum_{n=1}^{\infty}
\frac{n+1}{n!}x^n.
$$

**Solution.**

The factorial in the denominator implies an infinite radius of convergence:

$$
r=+\infty.
$$

Therefore the series converges absolutely for every real x.

Split the series:

$$
\sum_{n=1}^{\infty}
\frac{n+1}{n!}x^n
=
\sum_{n=1}^{\infty}
\frac{n}{n!}x^n
+
\sum_{n=1}^{\infty}
\frac{x^n}{n!}.
$$

For the first term:

$$
\frac{n}{n!}
=
\frac{1}{(n-1)!}.
$$

Thus:

$$
\sum_{n=1}^{\infty}
\frac{n}{n!}x^n
=
x
\sum_{n=1}^{\infty}
\frac{x^{n-1}}{(n-1)!}.
$$

Hence:

$$
\sum_{n=1}^{\infty}
\frac{n}{n!}x^n
=
xe^x.
$$

For the second term:

$$
\sum_{n=1}^{\infty}
\frac{x^n}{n!}
=
e^x-1.
$$

Therefore:

$$
s(x)
=
xe^x+e^x-1.
$$

**Observation:** The manipulation uses the standard exponential power series and the algebraic identity n/n! = 1/(n−1)!.

**Final Result**

$$
\sum_{n=1}^{\infty}
\frac{n+1}{n!}x^n
=
e^x(1+x)-1
$$


</div>

<div class="content-box">

### Exercise 8

Study the series:

$$
\sum_{n=1}^{\infty}
(2^n+3^n)x^n.
$$

**Solution.**

Let:

$$
a_n=2^n+3^n.
$$

Then:

$$
\lim_{n\to\infty}
\frac{a_{n+1}}{a_n}
=
3.
$$

Therefore the radius of convergence is:

$$
r=\frac13.
$$

For:

$$
|x|<\frac13,
$$

the series converges absolutely.

At:

$$
x=\frac13,
$$

we obtain:

$$
\sum_{n=1}^{\infty}
\left[
\left(\frac23\right)^n+1
\right].
$$

The general term does not tend to zero, so the series diverges.

At:

$$
x=-\frac13,
$$

we obtain:

$$
\sum_{n=1}^{\infty}
(-1)^n
\left[
\left(\frac23\right)^n+1
\right].
$$

Again, the general term does not tend to zero.

Therefore the series diverges.

**Observation:** Even if the radius is finite, both endpoints fail here.

**Final Result**

$$
X=
\left(
-\frac13,
\frac13
\right)
$$


</div>

<div class="content-box">

### Exercise 9

Study and sum:

$$
\sum_{n=1}^{\infty}
(-1)^n n x^{2n-1}.
$$

**Solution.**

The convergence condition is:

$$
|x|<1.
$$

At x = 1 and x = −1, the general term does not tend to zero, so both endpoints are excluded.

Hence:

$$
X=(-1,1).
$$

For &#124;x&#124; < 1, start from the geometric series:

$$
\sum_{n=0}^{\infty}
(-1)^n x^{2n}
=
\frac{1}{1+x^2}.
$$

Differentiate term by term:

$$
\sum_{n=1}^{\infty}
2n(-1)^n x^{2n-1}
=
-\frac{2x}{(1+x^2)^2}.
$$

Dividing by 2:

$$
\sum_{n=1}^{\infty}
n(-1)^n x^{2n-1}
=
-\frac{x}{(1+x^2)^2}.
$$

**Observation:** Differentiating a simple geometric series is the key step.

**Final Result**

$$
\sum_{n=1}^{\infty}
(-1)^n n x^{2n-1}
=
-\frac{x}{(1+x^2)^2},
\qquad
|x|<1
$$


</div>

<div class="content-box">

### Exercise 10

Study and sum:

$$
\sum_{n=0}^{\infty}
\frac{x^n}{(n+1)(n+2)}.
$$

**Solution.**

The radius of convergence is:

$$
r=1.
$$

At x = 1:

$$
\sum_{n=0}^{\infty}
\frac{1}{(n+1)(n+2)}
$$

converges.

Indeed:

$$
\frac{1}{(n+1)(n+2)}
=
\frac{1}{n+1}
-
\frac{1}{n+2}.
$$

Thus the series is telescopic.

At x = −1:

$$
\sum_{n=0}^{\infty}
\frac{(-1)^n}{(n+1)(n+2)}
$$

converges absolutely because:

$$
\sum_{n=0}^{\infty}
\frac{1}{(n+1)(n+2)}
$$

converges.

Therefore:

$$
X=[-1,1].
$$

For &#124;x&#124; < 1, begin with:

$$
\sum_{n=0}^{\infty}t^n
=
\frac{1}{1-t}.
$$

Integrating from 0 to y:

$$
\sum_{n=0}^{\infty}
\frac{y^{n+1}}{n+1}
=
-\log(1-y).
$$

Integrating again from 0 to x:

$$
\sum_{n=0}^{\infty}
\frac{x^{n+2}}{(n+1)(n+2)}
=
\int_0^x-\log(1-y)\,dy.
$$

The integral is:

$$
\int_0^x-\log(1-y)\,dy
=
x+(1-x)\log(1-x).
$$

Therefore, for x ≠ 0:

$$
\sum_{n=0}^{\infty}
\frac{x^n}{(n+1)(n+2)}
=
\frac{x+(1-x)\log(1-x)}{x^2}.
$$

Equivalently:

$$
\sum_{n=0}^{\infty}
\frac{x^n}{(n+1)(n+2)}
=
\frac{1}{x}
+
\frac{(1-x)\log(1-x)}{x^2}.
$$

At x = 0, the original series gives:

$$
\frac{1}{(0+1)(0+2)}
=
\frac12.
$$

The expression above has a removable singularity at x = 0, and its continuous extension has value 1/2.

At x = 1:

$$
\sum_{n=0}^{\infty}
\frac{1}{(n+1)(n+2)}
=
1.
$$

At x = −1, using the continuous endpoint value of the sum:

$$
\sum_{n=0}^{\infty}
\frac{(-1)^n}{(n+1)(n+2)}
=
2\log2-1.
$$

**Observation:** Double integration allows us to produce the denominator (n+1)(n+2) from the geometric series.

**Final Result**

$$
\sum_{n=0}^{\infty}
\frac{x^n}{(n+1)(n+2)}
=
\begin{cases}
\dfrac{x+(1-x)\log(1-x)}{x^2},
& -1\le x<1,\ x\ne0,\\[8pt]
\dfrac12,
& x=0,\\[8pt]
1,
& x=1.
\end{cases}
$$


</div>

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-11">Exercise 11</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 8919. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{nx^{3}}{x^{4}+n^{2}}\]</div>
<p> Study the convergence of the sequence when \(x \geq 0.\)</p>
<p><strong>Solution.</strong></p>
<p>The sequence converges pointwise to zero. To study uniform convergence, find where the maximum is attained. </p>
<div class="exercise-equation">\[f_{n}'(x)=\frac{3x^{2}n(x^{4}+n^{2})-4x^{3}n x^{3}}{(x^{4}+n^{2})^{2}}= \frac{nx^{2}(3n^{2}-x^{4}) }{(x^{4}+n^{2})^{2}}.\]</div>
<p> The maximum is attained at \(x= \sqrt[4]{3} \sqrt{n}.\) Thus </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{n (3 n^{2})^{\frac{3}{4}}}{4 n^2}= \frac{3^{\frac{3}{4}}}{4} \sqrt{n}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=+\infty.\]</div>
<p> Hence convergence is not uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-12">Exercise 12</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 8933. -->

<div class="exercise-equation">\[f_{n}(x)= x^{2} \sqrt{n} \sin^{n} x.\]</div>
<p> Study the convergence of the sequence when \(x \in [0,\frac{\pi}{6}]\).</p>
<p><strong>Solution.</strong></p>
<p>By the choice of \(x\) gives </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=0.\]</div>
<p> the pointwise limit is zero. Examine uniform convergence. </p>
<div class="exercise-equation">\[f_{n}'(x)= \sqrt{n}(2x \sin^{n} x+x^{2} n \sin^{n-1} x \cdot \cos x)= \sqrt{n} x \sin^{n-1} x( 2 \sin x +x n \cos x).\]</div>
<p> Note that \(2 \sin x +x n \cos x \geq 0\). Thus the maximum is attained at \(x=\frac{\pi}{6}.\) Thus </p>
<div class="exercise-equation">\[\alpha_{n}=\frac{\pi^{2}}{36} \sqrt{n} \biggl( \frac{1}{2} \biggl)^{n}.\]</div>
<p> Hence </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> The sequence therefore also converges uniformly.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-13">Exercise 13</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 8951. -->

<div class="exercise-equation">\[f_{n}(x)= \arctan \frac{x}{n+1}\]</div>
<p> Study the convergence of the sequence when \(x \in [0,1]\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} \arctan \frac{x}{n+1}=0.\]</div>
<p> Thus the pointwise limit is zero. To study uniform convergence, </p>
<div class="exercise-equation">\[f_{n}'(x)=\frac{1}{n+1} \frac{(n+1)^{2}}{(n+1)^{2}+x^{2}}= \frac{n+1}{(n+1)^{2}+x^{2}}.\]</div>
<p> The function is increasing, so its maximum is attained at \(x=1\). </p>
<div class="exercise-equation">\[\alpha_{n}= \arctan \frac{1}{n+1}.\]</div>
<p> Thus </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Hence the convergence to zero is uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-14">Exercise 14</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 8990. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{nx}{1+n^{2}+x^{2}}.\]</div>
<p> Study the convergence of the sequence when \(x \in \mathbb{R}\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{nx}{1+n^{2}+x^{2}}=0.\]</div>
<p> the sequence converges pointwise to zero. For uniform convergence, use odd symmetry to restrict attention to \(x \geq 0.\) </p>
<div class="exercise-equation">\[f_{n}'(x)= \frac{n(1+n^{2}+x^{2})-2nx^{2}}{(1+n^{2}+x^{2})^{2}} = \frac{n(1+n^{2}+x^{2}-2x^{2})}{(1+n^{2}+x^{2})^{2}}= \frac{n(1+n^{2}-x^{2})}{(1+n^{2}+x^{2})^{2}}.\]</div>
<p> The maximum is attained at \(x= \sqrt{1+n^{2}}.\) Thus </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{n \sqrt{1+n^{2}}}{2(1+n^{2})}\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= \lim_{n \to +\infty} \frac{n^{2} \sqrt{1+\frac{1}{n^{2}}}}{2(n^{2}+1)}=\frac{1}{2} \neq 0.\]</div>
<p> The convergence is therefore not uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-15">Exercise 15</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9005. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{\log(1+x^{n})}{n}\]</div>
<p> Study the convergence of the sequence when \(x \geq 0\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= \begin{cases}
		\log x \qquad x &gt; 1\\
		0  \qquad x \leq 1
	\end{cases}\]</div>
<p> This follows from </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\log(1+x^{n})}{n}= \lim_{n \to +\infty} \frac{\log[x^{n}(1+x^{-n})]}{n}= \lim_{n \to +\infty} \log x +\frac{\log(1+x^{-n})}{n}.\]</div>
<p> Examine uniform convergence for \(x &gt;1.\). Let </p>
<div class="exercise-equation">\[g_{n}(x)= \frac{\log(1+x^{n})}{n}- \log x.\]</div>
<p> Find the maximum of this function. </p>
<div class="exercise-equation">\[g_{n}'(x)=\frac{n x^{n-1}}{n(1+x^{n})}-\frac{1}{x}=\frac{x^{n}-1-x^{n}}{(1+x^{n})}= - \frac{1}{(1+x^{n})}.\]</div>
<p> The function is decreasing, so the maximum is attained at \(x=1.\) Then </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{\log(1+(1)^{n})}{n}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Thus the sequence converges uniformly \(\forall x &gt;1.\) Continue the analysis of uniform convergence for \(x \in [0,1].\) Find the maximum of \(h_{n}(x)=\frac{\log(1+x^{n})}{n}.\) </p>
<div class="exercise-equation">\[h_{n}'(x)= \frac{x^{n-1}}{1+x^{n}}.\]</div>
<p> Since the function is increasing, the maximum is attained at \(x=1.\) The same calculation gives uniform convergence for every \(x \geq 0.\)</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-16">Exercise 16</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9028. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{nx^{3}}{nx^{2}+1}\]</div>
<p> Study the convergence of the sequence when \(x \in \mathbb{R}\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= x.\]</div>
<p> The pointwise limit is therefore \(x\). Examine uniform convergence. </p>
<div class="exercise-equation">\[g_{n}(x)= \bigl |\frac{nx^{3}}{nx^{2}+1} -x \bigl| = \frac{|-x|}{nx^{2}+1}=\frac{x}{nx^{2}+1}.\]</div>
<p> Find the maximum of this function. </p>
<div class="exercise-equation">\[g_{n}'(x)=\frac{n x^{2}+1-2nx^{2}}{(nx^{2}+1)^{2}}= \frac{1-nx^{2}}{(nx^{2}+1)^{2}}.\]</div>
<p> The maximum is attained at \(x= \frac{1}{\sqrt{n}}.\) </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{1}{2 \sqrt{n}}.\]</div>
<p> Thus </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Thus convergence is uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-17">Exercise 17</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9046. -->

<div class="exercise-equation">\[f_{n}(x)= \biggl( 1+ \frac{x}{n} \biggl)^{n}\]</div>
<p> Study the convergence of the sequence when \(x \geq 0\) and \(x \in [0,a]\), where \(a \in \mathbb{R}^+\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= e^{x}.\]</div>
<p> The sequence converges pointwise to \(e^{x}\). Examine uniform convergence for \(x \geq 0.\) Find the supremum of the function. </p>
<div class="exercise-equation">\[\biggl | \biggl( 1+ \frac{x}{n} \biggl)^{n} - e^{x} \biggl|= e^{x}-\biggl( 1+ \frac{x}{n} \biggl)^{n}.\]</div>
<p> By the choice of \(x\) the function has no finite upper bound, so convergence is not uniform. Examine uniform convergence for \(x\in [0,a].\) Let \(g_{n}(x)=e^{x}-\biggl( 1+ \frac{x}{n} \biggl)^{n}.\) </p>
<div class="exercise-equation">\[g_{n}'(x)= e^{x}-n \biggl( 1+ \frac{x}{n} \biggl)^{n-1} \frac{1}{n}=e^{x}- \biggl( 1+ \frac{x}{n} \biggl)^{n-1}&gt;0.\]</div>
<p> since </p>
<div class="exercise-equation">\[e^{x}&gt; \biggl( 1+ \frac{x}{n} \biggl)^{n} &gt; \biggl( 1+ \frac{x}{n} \biggl)^{n-1}.\]</div>
<p> Thus the maximum is attained at \(x=a\). </p>
<div class="exercise-equation">\[\alpha_{n} =\biggl( 1+ \frac{a}{n} \biggl)^{n}\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= e^{a} \neq 0.\]</div>
<p> Hence convergence is not uniform even for these values of \(x\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-18">Exercise 18</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9064. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{4x^{2}+(1+2n)x+n(1+6n)}{2x^{2}+nx+3n^{2}}\]</div>
<p> Study convergence for \(x \in\mathbb{R}\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= 2.\]</div>
<p> The pointwise limit is 2. To study uniform convergence, compute </p>
<div class="exercise-equation">\[\sup \biggl \{ \biggl| \frac{4x^{2}+(1+2n)x+n(1+6n)}{2x^{2}+nx+3n^{2}}-2 \biggl|, \forall x \in \mathbb{R} \biggl \}= \sup \biggl \{ \biggl| \frac{x+n}{2x^{2}+nx+3n^{2}}\biggl|, \forall x \in \mathbb{R} \biggl \}.\]</div>
<p> Let </p>
<div class="exercise-equation">\[g_{n}(x)= \frac{x+n}{2x^{2}+nx+3n^{2}}.\]</div>

<div class="exercise-equation">\[g_{n}'(x)= \frac{2x^{2}+nx+3n^{2}-(x+n)(4x+n)}{(2x^{2}+nx+3n^{2})^{2}}=\frac{2n^{2}-4nx-2x^{2}}{(2x^{2}+nx+3n^{2})^{2}}.\]</div>
<p> We know that </p>
<div class="exercise-equation">\[\frac{d}{dx} |g_{n}(x)|= g_{n}'(x) \frac{|g_{n}(x)|}{g_{n}(x)}.\]</div>
<p> Hence </p>
<div class="exercise-equation">\[\frac{d}{dx} |g_{n}(x)|= \frac{2n^{2}-4nx-2x^{2}}{(2x^{2}+nx+3n^{2})^{2}} \biggl| \frac{x+n}{2x^{2}+nx+3n^{2}}\biggl| \frac{2x^{2}+nx+3n^{2}}{x+n}.\]</div>
<p> This gives two candidates for the extremum. \(x_{1}=(-1-\sqrt{2})n\) and \(x_{2}=(-1+\sqrt{2})n\). </p>
<div class="exercise-equation">\[|g_{n}(x_{1})|= \biggl| \frac{-\sqrt{2} n}{(8+3 \sqrt{2}) n^{2}} \biggl|=\frac{\sqrt{2}}{(8+3 \sqrt{2}) n}.\]</div>

<div class="exercise-equation">\[|g_{n}(x_{2})|=\frac{\sqrt{2}}{(8-3 \sqrt{2}) n}.\]</div>
<p> Then </p>
<div class="exercise-equation">\[\alpha_{n}= \sup \{ |g_{n}(x_{1})|,|g_{n}(x_{2})| \}=|g_{n}(x_{2})|.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Hence the sequence converges uniformly.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-19">Exercise 19</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9085. -->

<div class="exercise-equation">\[f_{n}(x)= \sqrt{n^{2}+nx+x^{2}}-n\]</div>
<p> Study the convergence of the sequence when \(x \in [-5, 5]\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= \lim_{n \to +\infty} \frac{nx+x^{2}}{ \sqrt{n^{2}+nx+x^{2}}+n}= \lim_{n \to +\infty} \frac{n \biggl( x+ \frac{x^{2}}{n} \biggl)}{n \biggl( \sqrt{1+\frac{x}{n}+\frac{x^{2}}{n^2}}+1 \biggl)}= \frac{x}{2}.\]</div>
<p> To study uniform convergence, compute </p>
<div class="exercise-equation">\[\sup \biggl \{ \biggl| \sqrt{n^{2}+nx+x^{2}}-n- \frac{x}{2} \biggl| , \forall x \in [-5,5]  \biggl \}= \biggl \{  \sqrt{n^{2}+nx+x^{2}}-n- \frac{x}{2} , \forall x \in [-5,5]  \biggl \}.\]</div>
<p> Let \(g_{n}(x)=  \sqrt{n^{2}+nx+x^{2}}-n- \frac{x}{2}.\) </p>
<div class="exercise-equation">\[g_{n}'(x)= \frac{n+2x}{2 \sqrt{n^{2}+nx+x^{2}}}- \frac{1}{2}= \frac{n+2x-\sqrt{n^{2}+nx+x^{2}}}{2 \sqrt{n^{2}+nx+x^{2}}}&gt;0\]</div>
<p> If </p>
<div class="exercise-equation">\[n+2x &gt;\sqrt{n^{2}+nx+x^{2}}.\]</div>
<p> To continue the calculation, suppose that \(x \geq 0.\) Squaring gives </p>
<div class="exercise-equation">\[x^{2}+nx &gt;0.\]</div>
<p> Therefore \(x=5\) is a point where the maximum is attained. Thus </p>
<div class="exercise-equation">\[\alpha_{n}= \sqrt{n^{2}+5n+25}-n- \frac{5}{2}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= \frac{n \biggl(5+\frac{25}{n} \biggl)}{n \biggl(1+ \sqrt{1+\frac{5}{n}+\frac{25}{n^{2}}} \biggl)}= \frac{5}{2} = 0.\]</div>
<p> Hence convergence is uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-20">Exercise 20</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9103. -->

<div class="exercise-equation">\[f_{n}(x)= n^{p} x^{n}( 1- \sqrt[n]{x}).\]</div>
<p> Study the convergence of the sequence when \(x \in [0,1]\) and \(p \in \mathbb{R}.\)</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=0.\]</div>
<p> The sequence converges pointwise to zero. Examine uniform convergence. </p>
<div class="exercise-equation">\[f_{n}'(x)=n^{p}  \biggl( nx^{n-1} ( 1- \sqrt[n]{x})- \frac{1}{n} x^{\frac{1}{n}-1} x^{n} \biggl)= n^{p} x^{n-1} \biggl( n- \bigl(n+ \frac{1}{n} \bigl)x^{\frac{1}{n}} \biggl).\]</div>
<p> The maximum is attained at \(x= \biggl( \frac{1}{\bigl(1+\frac{1}{n^{2}}\bigl)} \biggl)^{n}.\) </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{1}{\biggl(1+ \frac{1}{n^{2}} \biggl)^{n^{2}}} \frac{n^{p}}{1+n^{2}}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= \begin{cases}
		0 \qquad p&lt;2\\
		\frac{1}{e} \qquad p=2\\
		+ \infty \qquad p&gt;2.
	\end{cases}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-21">Exercise 21</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9122. -->

<div class="exercise-equation">\[f_{n}(x)=n \biggl( \sqrt{x+\frac{1}{n}}- \sqrt{x} \biggl)\]</div>
<p> Study convergence for \(x \geq 0\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=  \frac{n\biggl( \sqrt{x+\frac{1}{n}}- \sqrt{x} \biggl)\biggl( \sqrt{x+\frac{1}{n}}+ \sqrt{x} \biggl)}{\biggl( \sqrt{x+\frac{1}{n}}+ \sqrt{x} \biggl)}= \lim_{n \to +\infty} \frac{1}{\left( \sqrt{x+\frac{1}{n}} + \sqrt{x} \right)}= \frac{1}{2 \sqrt{x}}.\]</div>
<p> Thus the pointwise limit is \(\frac{1}{2 \sqrt{x}}\). To study uniform convergence, find where the following function attains its maximum. </p>
<div class="exercise-equation">\[g_{n}(x)=n \biggl( \sqrt{x+\frac{1}{n}}- \sqrt{x} \biggl)- \frac{1}{2 \sqrt{x}}.\]</div>

<div class="exercise-equation">\[g_{n}'(x)= n \left( \frac{1}{2 \sqrt{x+ \frac{1}{n}}}-\frac{1}{2 \sqrt{x}} \right) +\frac{1}{4x \sqrt{x}}= \frac{2\sqrt{x}nx-2xn \sqrt{x+\frac{1}{n}}+\sqrt{x+\frac{1}{n}}}{4x \sqrt{x}\sqrt{x+\frac{1}{n}}}.\]</div>
<p> For \(g_{n}'(x)\) to be positive, </p>
<div class="exercise-equation">\[2\sqrt{x}nx-2xn \sqrt{x+\frac{1}{n}}+\sqrt{x+\frac{1}{n}} &gt;0,\]</div>

<div class="exercise-equation">\[2nx \sqrt{x} \geq (2nx-1) \sqrt{x+\frac{1}{n}},\]</div>

<div class="exercise-equation">\[4 n^{2} x^{3} \geq (4n^{2}x^{2}+1-4nx) \bigl(x+\frac{1}{n} \bigl),\]</div>

<div class="exercise-equation">\[4 n^{2} x^{3} \geq 4 n^{2} x^{3}+x-4nx^{2}+4nx^{2}+ \frac{1}{n}-4x,\]</div>

<div class="exercise-equation">\[x \geq \frac{1}{3n}.\]</div>
<p> The function has no maximum. Instead consider the function \(- g_{n}(x)\), whose maximum occurs at \(x= \frac{1}{3n}\). </p>
<div class="exercise-equation">\[\alpha_{n}=\frac{n}{\sqrt{3n}}= \frac{\sqrt{n}}{\sqrt{3}}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= +\infty.\]</div>
<p> Hence convergence is not uniform.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-22">Exercise 22</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9144. -->

<div class="exercise-equation">\[f_{n}(x)=n \sin \frac{x}{n}\]</div>
<p> Study convergence for \(x \in \mathbb{R}\) and \(x \in [-a,a].\)</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=x.\]</div>
<p> Examine uniform convergence. </p>
<div class="exercise-equation">\[\sup \biggl \{ \biggl |n \sin \frac{x}{n}-x \biggl|, \forall x \in \mathbb{R} \biggl \}= \sup\biggl \{ x- n \sin \frac{x}{n}, \forall x \in \mathbb{R} \biggl\}.\]</div>
<p> Let </p>
<div class="exercise-equation">\[g_{n}(x)= x-n \sin \frac{x}{n}.\]</div>

<div class="exercise-equation">\[g_{n}'(x)=1- \cos \frac{x}{n}.\]</div>
<p> The functions are increasing. Hence for every \(x \in \mathbb{R}\) the sequence does not converge. If \(x \in [-a,a]\) the maximum is attained at \(x=a\) </p>
<div class="exercise-equation">\[\alpha_{n}= a- n \sin \frac{a}{n}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Because </p>
<div class="exercise-equation">\[\lim_{x \to +\infty}a- n\sin \frac{a}{n} \overset{T}{=}a-a-n \cdot o\left( \frac{a}{n} \right)=0.\]</div>
<p> Hence convergence is uniform for each \(x \in [-a,a]\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-23">Exercise 23</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9163. -->

<div class="exercise-equation">\[f_{n}(x)=x \sqrt[n]{1+x}.\]</div>
<p> Study convergence for \(x \geq 0\) and \(x \in [0,a]\) where \(a &gt;0\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=x.\]</div>
<p> The sequence converges pointwise to \(x\). Examine uniform convergence. Let </p>
<div class="exercise-equation">\[g_{n}(x)= x \sqrt[n]{1+x} -x.\]</div>

<div class="exercise-equation">\[g_{n}(x)=x(\sqrt[n]{1+x}-1).\]</div>
<p> The function \(x\) is increasing. Check the monotonicity of the function \(h_{n}(x)=\sqrt[n]{1+x}-1\). </p>
<div class="exercise-equation">\[h_{n}'(x)= \frac{\sqrt[n]{1+x}}{n(1+x)} &gt;0.\]</div>
<p> The functions are increasing. Hence when \(x \geq 0\) convergence is not uniform. If \(x \in [0,a]\) the maximum is attained at \(x=a\). </p>
<div class="exercise-equation">\[\alpha_{n}=a \sqrt[n]{1+a}-a.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}=0.\]</div>
<p> Convergence is uniform when \(x \in [0,a]\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-24">Exercise 24</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9181. -->

<div class="exercise-equation">\[f_{n}(x)=\frac{x^{n}}{1+x^{n+1}}.\]</div>
<p> Study convergence for \(x \in [0, +\infty)\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= \lim_{n \to +\infty} \frac{x^{n}}{x^{n}\biggl(x+\bigl(\frac{1}{x}\bigl)^{n}\biggl)}= \frac{1}{x+ \bigl( \frac{1}{x}\bigl)^{n}}= \begin{cases}
		0 \qquad x&lt;1\\
		\frac{1}{2} \qquad x=1\\
		\frac{1}{x} \qquad x&gt;1.
	\end{cases}\]</div>
<p> The limit function is discontinuous. Therefore for \(x \geq 0\) convergence cannot be uniform. Examine the problem when \(x \in [a, +\infty)\), where \(a&gt;1\). The pointwise limit is \(\frac{1}{x}\). Compute </p>
<div class="exercise-equation">\[\sup_{x \geq a} \biggl\{ \biggl| \frac{x^{n}}{1+x^{n+1}}-\frac{1}{x} \biggl| \biggl \}=\sup_{x \geq a} \biggl\{ \frac{1}{x}- \frac{x^{n}}{1+x^{n+1}} \biggl| \biggl \}.\]</div>
<p> Let \(g_{n}(x)=\frac{1}{x}- \frac{x^{n}}{1+x^{n+1}}= \frac{1}{x(1+x^{n+1})}.\) </p>
<div class="exercise-equation">\[g_{n}'(x)=- \frac{(1+x^{n+1})+(n+1)x^{n+1}}{[x(1+x^{n+1})]^{2}}=- \frac{1+(2+n)x^{n+1}}{[x(1+x^{n+1})]^{2}}.\]</div>
<p> Thus the function is decreasing and attains its maximum at \(x=a\). </p>
<div class="exercise-equation">\[\alpha_{n}= \frac{1}{a}-\frac{a^{n}}{1+a^{n+1}}.\]</div>

<div class="exercise-equation">\[\lim_{n \to +\infty} \alpha_{n}= \frac{1}{a}- \frac{1}{a+\bigl( \frac{1}{a} \bigl)^{n}}=0\]</div>
<p> Hence when \(x \in [a, \infty)\) the sequence converges uniformly.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-25">Exercise 25</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9202. -->

<div class="exercise-equation">\[f_{n}(x)=\sqrt{\sin^{2} x +\frac{1}{n^{2}}}.\]</div>
<p> Study convergence for \(x \in \mathbb{R}\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= | \sin x|.\]</div>
<p> Examine uniform convergence for \(x \in \mathbb{R}\). </p>
<div class="exercise-equation">\[\sup_{x \in \mathbb{R}} |f_{n}(x)-f(x) |= \sup_{x \in \mathbb{R}} \frac{\frac{1}{n^{2}}}{\sqrt{\sin^{2} x +\frac{1}{n^{2}}}+| \sin x|} \leq \sup_{x \in \mathbb{R}} \frac{\frac{1}{n^{2}}}{\frac{1}{n}}= \frac{1}{n} \longrightarrow 0,\]</div>
<p> The first equality follows by rationalizing \(|f_{n}(x)-f(x)|\). Hence the sequence converges uniformly on \(\mathbb{R}\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-26">Exercise 26</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9213. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{1+x}{x^{n}+n^{2}}.\]</div>
<p> Study convergence for \(x \in [0,\infty]\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=0.\]</div>
<p> The sequence converges pointwise to zero. Examine uniform convergence. Let \(a\) any real number greater than one. Compute the supremum over the intervals \([0,a]\) and \([a, \infty)\). </p>
<div class="exercise-equation">\[\sup_{x \in [0,a]} f_{n}(x) \leq \frac{1+a}{n^{2}}.\]</div>

<div class="exercise-equation">\[\begin{aligned}
		\sup_{x \in [a, \infty)} f_{n}(x)&amp;=&amp; \sup_{x \in [a, \infty)} \frac{1}{x^{n}+n^{2}}+\frac{x}{x^{n}+n^{2}} \leq \frac{1}{a^{n}}+ \sup_{x \in[a, + \infty)} \frac{x}{x^{n}\biggl( 1+\frac{n^{2}}{x^{n}} \biggl)}\\
		&amp; \leq &amp; \frac{1}{a^{n}}+ \sup_{x \in[a, + \infty)} \frac{1}{x^{n-1}} \leq \frac{1}{a^{n}}+ \frac{1}{a^{n-1}}= \frac{1+a}{a^{n}}.
	\end{aligned}\]</div>
<p> Hence </p>
<div class="exercise-equation">\[\sup_{x \in [0,\infty)} \leq \max \bigl(\frac{1+a}{n^{2}}, \frac{1+a}{a^{n}} \bigl) \longrightarrow 0.\]</div>
<p> Hence convergence holds throughout \(\mathbb{R}\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-27">Exercise 27</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9230. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{x^{n}+x^{2n}}{1+x^{3n}}.\]</div>
<p> Study convergence for \(x \in [0,1]\) and \(x \in \bigl[0, \frac{1}{2} \bigl].\)</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)= \begin{cases}
		0 \qquad x \in [0,1),\\
		1 \qquad x=1.
	\end{cases}\]</div>
<p> The limit function is discontinuous, so convergence cannot be uniform when \(x \in [0,1]\). Examine uniform convergence for \(x \in \bigl[0, \frac{1}{2} \bigl].\) </p>
<div class="exercise-equation">\[\sup_{x \in \bigl[0, \frac{1}{2} \bigl]}f_{n}(x) \leq \sup_{x \in \bigl[0, \frac{1}{2} \bigl]} x^{n}(1+x^{n}) \leq \bigl( \frac{1}{2} \bigl)^{n} \bigl( 1+\bigl( \frac{1}{2} \bigl)^{n} \bigl) \longrightarrow 0.\]</div>
<p> Therefore \(f_{n}\) converges uniformly when \(x \in \bigl[0, \frac{1}{2} \bigl]\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-28">Exercise 28</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9244. -->

<div class="exercise-equation">\[f_{n}(x)= \frac{nx}{1+nx}.\]</div>
<p> Study pointwise and uniform convergence on \([0, \infty)\) and on \([r,\infty)\) for \(r&gt;0\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty}f_{n}(x)= \begin{cases}
		1 \qquad x \neq 0,\\
		0 \qquad x=0.
	\end{cases}\]</div>
<p> Since the functions \(f_{n}(x)\) are continuous and \(f\) is discontinuous, convergence cannot be uniform. However, </p>
<div class="exercise-equation">\[\sup_{x \in[r, +\infty)} |f_{n}(x)-f(x)|= \sup_{x \in[r, +\infty)} \frac{1}{1+nx} \leq \frac{1}{1+nr} \longrightarrow 0 \qquad \hbox{per} \qquad n \to +\infty,\]</div>
<p> so convergence is uniform on \([r;\infty)\) for every \(r &gt; 0\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-29">Exercise 29</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9260. -->

<div class="exercise-equation">\[f_{n}(x)= \log\bigl(1+\frac{x}{n^{2}}\bigl).\]</div>
<p> Study convergence for \(x \geq 0\), \(x \in [0,a]\) where \(a &gt;0\).</p>
<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{n \to +\infty} f_{n}(x)=0.\]</div>
<p> The sequence converges pointwise to zero. Examine uniform convergence for \(x \in [0,\infty)\). We have </p>
<div class="exercise-equation">\[\sup_{x \geq 0} \biggl \{ \biggl| \log\bigl(1+\frac{x}{n^{2}}\bigl) \biggl| \biggl \}=+\infty.\]</div>
<p> Indeed, let \(g_{n}(x)=\log\bigl(1+\frac{x}{n^{2}}\bigl)\): </p>
<div class="exercise-equation">\[g_{n}'(x)= \frac{1}{x+n^{2}}&gt;0.\]</div>
<p> Therefore for these values of \(x\) convergence is not uniform. Examine uniform convergence for \(x \in [0,a].\) The first chapter established that \(\log(1+y) \leq y\) when \(y \geq 0.\) Hence </p>
<div class="exercise-equation">\[\biggl| \log\bigl(1+\frac{x}{n^{2}}\bigl) \biggl| \leq \frac{x}{n^{2}} \leq \frac{a}{n^{2}}.\]</div>
<p> Thus convergence is uniform only when \(x \in [0,a]\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-30">Exercise 30</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9277. -->
<p>Evaluate </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \int_{0}^1 \frac{x^{2}}{x+n} \sin (nx) \, dx.\]</div>

<p><strong>Solution.</strong></p>
<p>Two methods are available: integrate first and take the limit, or study uniform convergence of the sequence </p>
<div class="exercise-equation">\[\frac{x^{2}}{x+n} \sin (nx), \hbox{per} \quad x \in [0,1].\]</div>
<p> We use the second method. Let </p>
<div class="exercise-equation">\[h_{n}(x):=\frac{x^{2}}{x+n}.\]</div>
<p> This converges uniformly because, for \(x\in [0,1]\): </p>
<div class="exercise-equation">\[0 \leq \frac{x^{2}}{x+n} \leq \frac{x^{2}}{n} \leq \frac{1}{n} \longrightarrow 0.\]</div>
<p> Thus the sequence \(h_{n}\) converges uniformly to zero. Now let </p>
<div class="exercise-equation">\[g_{n}(x):= \sin (nx).\]</div>
<p> This sequence is bounded. Hence </p>
<div class="exercise-equation">\[|f_{n}(x)|=|h_{n}(x) g_{n}|\leq h_{n}(x) \leq \frac{1}{n}.\]</div>
<p> Thus the sequence \(f_{n}(x)\) converges uniformly. The limit and integral can therefore be interchanged, giving </p>
<div class="exercise-equation">\[\int_{0}^1  \lim_{n \to +\infty} \frac{x^{2}}{x+n} \sin nx \, dx=0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-31">Exercise 31</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 9377. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \frac{(x+1)^{n}}{\log n}.\]</div>

<p><strong>Solution.</strong></p>
<p>This is a power series centred at \(x_{0}=-1.\) Determine its radius of convergence. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\log(n)}{\log (n+1)} \biggl | \frac{(x+1)^{n+1}}{(x+1)^{n}} \biggl|= |x+1|.\]</div>
<p> The ratio test shows that, about \(x_{0}\) the series converges absolutely for every \(x \in (-2,0)\). For \(x=0.\) </p>
<div class="exercise-equation">\[\sum_{n=2} \frac{1}{\log n}.\]</div>
<p> The series diverges by comparison, since \(\log(n) \leq n\) for every \(n \geq 2.\) For \(x=-2\) </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \frac{(-1)^{n}}{ \log n}.\]</div>
<p> The alternating series test gives convergence. For details, see the worked examples on numerical series. Therefore \(X=[-2,0).\)</p>
</div>
{% endraw %}


<div class="content-box">

## Continue Exploring Calculus

Sequences and series of functions extend the idea of convergence from numbers to entire functions. The distinction between **pointwise and uniform convergence** becomes essential when studying continuity, integration, differentiation, and power series.

Power series also connect infinite processes with familiar elementary functions, allowing complicated sums to be studied through algebra, differentiation, and integration.

[**Explore Limits →**]({{ "/mathematics/calculus/limits/" | relative_url }})

[**Explore Sequences →**]({{ "/mathematics/calculus/sequences/" | relative_url }})

[**← Back to Calculus**]({{ "/mathematics/calculus/" | relative_url }})

</div>

<div class="content-box">

[**Back to Calculus →**]({{ "/mathematics/calculus/" | relative_url }})

</div>
