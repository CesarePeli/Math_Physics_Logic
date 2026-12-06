---
layout: default
last_modified_at: 2026-12-06
date: 2026-10-10
title: "Numerical Series: Convergence Tests and 10 Solved Exercises"
description: "Learn comparison, ratio, root, condensation and alternating-series tests with complete theory and 39 worked numerical-series exercises, including parameters."
permalink: /mathematics/calculus/numerical-series/
background_image: "/images/serie.png"
area: mathematics
topic: calculus
subtopic: numerical-series
level: university
content_type: solved-exercises
author: "Antonino De Martino and Luana Manfredini"
---


<div class="content-box">

# Numerical Series: Convergence Tests and Solved Exercises

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini, Eserciziario 2.1. The original exercises and source theory are presented here in English for Logic & Motion.*

The theoretical introduction covers convergence, necessary conditions, and the principal tests for numerical series. Ten worked exercises apply these tests, including conditional and absolute convergence.

Numerical series concern sums of real numbers. For pointwise and uniform convergence of functions, see [Sequences and Series of Functions]({{ "/mathematics/calculus/series/" | relative_url }}).

</div>

<div class="content-box">

## Complete Theoretical Recall

The concept of a series extends addition to infinitely many terms of a given sequence. The following definitions and properties are fundamental.

### Definition and Necessary Condition

For a real sequence aₙ, the series converges if its sequence of partial sums converges:

$$
s_k=\sum_{n=0}^{k}a_n,
\qquad \lim_{k\to\infty}s_k=S\in\mathbb R.
$$

The value S is the sum of the series. A necessary condition is:

$$
\sum_{n=0}^{\infty}a_n\text{ converges}
\quad\Longrightarrow\quad
\lim_{n\to\infty}a_n=0.
$$

**Necessary condition:** This condition is only necessary. When it holds, the series may converge or diverge; a convergence test is still required. When the terms do not tend to zero, the series cannot converge.

### Geometric Series

$$
\sum_{n=0}^{\infty}q^n=\frac1{1-q},\qquad -1<q<1.
$$

For q ≥ 1 the partial sums tend to +∞. For q ≤ −1 the partial sums have no limit, even in the extended real sense.

### Generalized Harmonic Series

$$
\sum_{n=1}^{\infty}\frac1{n^\alpha}
\begin{cases}
\text{converges},&\alpha>1,\\
\text{diverges to }+\infty,&\alpha\le1.
\end{cases}
$$

### Logarithmic Series

$$
\sum_{n=2}^{\infty}\frac1{n(\log n)^\beta}
\begin{cases}
\text{diverges to }+\infty,&\beta\le1,\\
\text{converges},&\beta>1.
\end{cases}
$$


### Linearity

If both series below converge and c is real, their sum and scalar multiple also converge:

$$
\sum_{n=0}^{\infty}(a_n+b_n)
=\sum_{n=0}^{\infty}a_n+\sum_{n=0}^{\infty}b_n.
$$

$$
\sum_{n=0}^{\infty}ca_n=c\sum_{n=0}^{\infty}a_n.
$$

### Comparison Test

For nonnegative sequences with aₙ ≤ bₙ, convergence of the series of bₙ implies convergence of the series of aₙ. Divergence of the series of aₙ implies divergence of the series of bₙ. Eventual inequalities suffice because changing finitely many terms does not change convergence.

### Limit Comparison: All Three Cases

For positive terms:

$$
\lim_{n\to\infty}\frac{a_n}{b_n}=\ell\in(0,\infty)
\quad\Longrightarrow\quad
\sum a_n\text{ and }\sum b_n\text{ have the same behavior}.
$$

If the ratio tends to zero and the series of bₙ converges, the series of aₙ converges. If the ratio tends to +∞ and the series of bₙ diverges, the series of aₙ diverges.

### Condensation Test

For a nonnegative, eventually nonincreasing sequence:

$$
\sum_{n=1}^{\infty}a_n\text{ converges}
\quad\Longleftrightarrow\quad
\sum_{n=1}^{\infty}2^n a_{2^n}\text{ converges}.
$$

### Ratio Test

For eventually positive aₙ, suppose the limit exists:

$$
\ell=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}.
$$

The series converges for ℓ < 1, diverges for ℓ > 1, and the test is inconclusive for ℓ = 1.

### Root Test

For positive terms, suppose the limit exists:

$$
\ell=\lim_{n\to\infty}\sqrt[n]{a_n}.
$$

The series converges for ℓ < 1, diverges for ℓ > 1, and the test is inconclusive for ℓ = 1.

### Absolute Convergence

A series is absolutely convergent when:

$$
\sum_{n=1}^{\infty}|a_n|<\infty.
$$

Absolute convergence implies convergence of the original series. The converse is false.

### Leibniz's Alternating-Series Test

For the alternating series:

$$
\sum_{n=0}^{\infty}(-1)^n a_n,
$$

assume that aₙ tends to zero, is nonnegative, and is eventually nonincreasing:

$$
\lim_{n\to\infty}a_n=0,
\qquad a_n\ge0,
\qquad a_{n+1}\le a_n\quad(n\ge n_0).
$$

Then the alternating series converges. This test alone does not establish absolute convergence.

</div>

<div class="content-box">

## Choosing a Test

| Structure | Useful first test |
| --- | --- |
| Rational expressions or small-angle terms | Limit comparison with a p-series |
| Factorials or exponentials | Ratio test |
| Terms raised to the n-th power | Root test |
| Alternating signs | Leibniz, then a separate absolute-convergence check |
| A fixed quantity raised to n | Geometric series |

**Convention:** Unless indicated otherwise, the following series have nonnegative terms. Before applying a convergence test, check that their terms tend to zero.

</div>

<div class="content-box">

### Exercise 1 — Limit comparison with a p-series

Study the convergence of:

$$
\sum_{n=1}^{\infty}\frac{n-1}{3n^3+n-1}.
$$

**Solution.**

The terms are nonnegative. Compare with bₙ = 1/n², whose series converges.

$$
\lim_{n\to\infty}\frac{(n-1)/(3n^3+n-1)}{1/n^2}
=\lim_{n\to\infty}\frac{n^3-n^2}{3n^3+n-1}=\frac13>0.
$$

Both series have the same behavior.

**Final Result**

$$
\text{Converges}.
$$

</div>

<div class="content-box">

### Exercise 2 — A difference that does not telescope

Study the convergence of:

$$
\sum_{n=1}^{\infty}\left(\frac1{\sqrt n}-\frac1{\sqrt n+1}\right).
$$

**Solution.**

Combine the fractions:

$$
a_n=\frac1{\sqrt n(\sqrt n+1)}=\frac1{n+\sqrt n}>0.
$$

Compare with the divergent harmonic series:

$$
\lim_{n\to\infty}\frac{1/(n+\sqrt n)}{1/n}
=\lim_{n\to\infty}\frac n{n+\sqrt n}=1.
$$

**Final Result**

$$
\text{Diverges to }+\infty.
$$

</div>

<div class="content-box">

### Exercise 3 — Using a notable limit

Study the convergence of:

$$
\sum_{n=1}^{\infty}\frac1n\sin\frac1n.
$$

**Solution.**

Since 0 < 1/n ≤ 1 < π/2, all terms are positive. Compare with 1/n²:

$$
\lim_{n\to\infty}\frac{(1/n)\sin(1/n)}{1/n^2}
=\lim_{n\to\infty}\frac{\sin(1/n)}{1/n}=1.
$$

The comparison series converges.

**Final Result**

$$
\text{Converges}.
$$

</div>

<div class="content-box">

### Exercise 4 — Ratio test with a radical

Study the convergence of:

$$
\sum_{n=0}^{\infty}\sqrt{ne^{-n}}.
$$

**Solution.**

The term at n = 0 is zero; the remaining terms are positive. For n ≥ 1:

$$
\lim_{n\to\infty}\frac{a_{n+1}}{a_n}
=\lim_{n\to\infty}\sqrt{\frac{n+1}{n}e^{-1}}
=\frac1{\sqrt e}<1.
$$

The ratio test proves convergence.

**Final Result**

$$
\text{Converges}.
$$

</div>

<div class="content-box">

### Exercise 5 — Absolute convergence

Study the convergence of:

$$
\sum_{n=0}^{\infty}\frac{\cos n}{n^2+1}.
$$

**Solution.**

Study absolute values:

$$
\left|\frac{\cos n}{n^2+1}\right|\le\frac1{n^2+1}\le\frac1{n^2},\qquad n\ge1.
$$

The p-series with exponent 2 converges. The finite term at n = 0 does not affect convergence. Comparison proves absolute convergence and hence convergence.

**Final Result**

$$
\text{Converges absolutely}.
$$

</div>

<div class="content-box">

### Exercise 6 — A parameter in the denominator

Study the convergence of:

$$
\sum_{n=0}^{\infty}\frac n{x^{2n}},\qquad x\in\mathbb R\setminus\{0\}.
$$

**Solution.**

The terms are nonnegative. For n ≥ 1 the root test gives:

$$
\lim_{n\to\infty}\sqrt[n]{\frac n{x^{2n}}}
=\lim_{n\to\infty}\frac{\sqrt[n]n}{x^2}=\frac1{x^2}.
$$

If ∣x∣ > 1, the limit is less than 1 and the series converges. If 0 < ∣x∣ < 1, it is greater than 1 and the series diverges. For x = ±1, substitution gives the divergent series with terms n.

**Final Result**

$$
\text{Converges exactly when }|x|>1.
$$

</div>

<div class="content-box">

### Exercise 7 — A logarithmic geometric series

Study the convergence of:

$$
\sum_{n=0}^{\infty}[\log(1+x)]^n,\qquad x>-1.
$$

**Solution.**

The common ratio is log(1+x). Convergence requires:

$$
|\log(1+x)|<1
\quad\Longleftrightarrow\quad
-1<\log(1+x)<1
$$

$$
\quad\Longleftrightarrow\quad
\log(1/e)<\log(1+x)<\log e
\quad\Longleftrightarrow\quad
e^{-1}-1<x<e-1.
$$

For x ≥ e−1, the ratio is at least 1 and the partial sums tend to +∞. For −1 < x ≤ e⁻¹−1, the ratio is at most −1 and the partial sums have no limit.

**Final Result**

$$
\text{Converges exactly when }e^{-1}-1<x<e-1.
$$

</div>

<div class="content-box">

### Exercise 8 — An arctangent tail

Study the convergence of:

$$
\sum_{n=0}^{\infty}\left(\frac\pi2-\arctan n\right).
$$

**Solution.**

For n ≥ 1, 0 < arctan n < π/2, so the terms are positive; the initial term is π/2. Compare with 1/n. L'Hôpital's rule on the corresponding real-variable quotient gives:

$$
\lim_{x\to\infty}\frac{\pi/2-\arctan x}{1/x}
=\lim_{x\to\infty}\frac{-1/(1+x^2)}{-1/x^2}
=\lim_{x\to\infty}\frac{x^2}{1+x^2}=1.
$$

Limit comparison with the harmonic series proves divergence.

**Final Result**

$$
\text{Diverges to }+\infty.
$$

</div>

<div class="content-box">

### Exercise 9 — A root test and the exponential limit

Study the convergence of:

$$
\sum_{n=1}^{\infty}\left(1-\frac1{\sqrt n}\right)^{n\sqrt n}.
$$

**Solution.**

The first term is zero and subsequent terms are positive. Apply the root test:

$$
\lim_{n\to\infty}\sqrt[n]{a_n}
=\lim_{n\to\infty}\left(1-\frac1{\sqrt n}\right)^{\sqrt n}
=e^{-1}<1.
$$

The standard exponential limit proves convergence.

**Final Result**

$$
\text{Converges}.
$$

</div>

<div class="content-box">

### Exercise 10 — Leibniz and conditional convergence

Study the convergence of:

$$
\sum_{n=1}^{\infty}\frac{(-1)^n}{n-\log n}.
$$

**Solution.**

Set aₙ = 1/(n−log n). Since log n < n for n ≥ 1, aₙ is positive. Moreover:

$$
\lim_{n\to\infty}\frac1{n-\log n}
=\lim_{n\to\infty}\frac1{n(1-(\log n)/n)}=0.
$$

To verify monotonicity, consider f(x) = x−log x:

$$
f'(x)=1-\frac1x\ge0,\qquad x\ge1.
$$

Thus the denominators increase and aₙ is nonincreasing. Leibniz proves convergence.

**Additional check:** The absolute-value series diverges by comparison with the harmonic series:

$$
\lim_{n\to\infty}\frac{1/(n-\log n)}{1/n}
=\lim_{n\to\infty}\frac1{1-(\log n)/n}=1.
$$

**Final Result**

$$
\text{Converges conditionally, not absolutely}.
$$

</div>

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-11">Exercise 11</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 6996. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{\sqrt{n}+1}{n^{3}+n}.\]</div>

<p><strong>Solution.</strong></p>
<p>\(a_{n}&gt;0\). Compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\frac{\sqrt{n}+1}{n^{3}+n}}{\frac{1}{n^{\frac{5}{2}}}}=\lim_{n \to +\infty} \frac{n^{3}+n^{\frac{5}{2}}}{n^{3}+n}=1&gt;0.\]</div>
<p> By limit comparison, convergence follows from that of \(\sum_{n=1}^\infty \frac{1}{n^{\frac{5}{2}}}\), a convergent p-series.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-12">Exercise 12</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7006. -->
<p>Determine convergence and find the sum. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \frac{2^{n}+3^{n}}{5^{n}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. Apply the ratio test. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty}\frac{2^{n+1}+3^{n+1}}{5^{n+1}}\cdot \frac{5^{n}}{2^{n}+3^{n}}=\lim_{n \to +\infty}\frac{1}{5} \cdot \frac{2^{n+1}+3^{n+1}}{2^{n}+3^{n}}= \lim_{n \to +\infty} \frac{1}{5} \cdot \frac{3^{n+1}\biggl(1+\bigl(\frac{2}{3}\bigl)^{n+1}\biggl)}{3^{n}\biggl(1+\bigl(\frac{2}{3}\bigl)^{n}\biggl)}=\frac{3}{5}&lt;1.\]</div>
<p> Recall that </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} a^{n}=
	\begin{cases}
		+\infty \qquad se \quad a&gt;1\\
		1 \qquad se \quad a=1\\
		0 \qquad se \quad -1&lt;a&lt;1\\
		\nexists \qquad se \quad a \leq -1.
	\end{cases}\]</div>
<p> The ratio test gives convergence. Having established convergence, compute the sum. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \frac{2^{n}+3^{n}}{5^{n}}= \sum_{n=0}^\infty  \biggl(\frac{2}{5}\biggl)^{n}+\sum_{n=0}^\infty  \biggl(\frac{3}{5}\biggl)^{n}= \frac{1}{1-\frac{2}{5}}+\frac{1}{1-\frac{3}{5}}=\frac{5}{3}+\frac{5}{2}=\frac{25}{6}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-13">Exercise 13</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7027. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \frac{2n}{\sqrt{n^{3}+1}}.\]</div>

<p><strong>Solution.</strong></p>
<p>We have \(a_{n}&gt;0\) \(\forall n \geq 1\). Apply the comparison test using \(\forall n \geq 1\): </p>
<div class="exercise-equation">\[\frac{2n}{\sqrt{n^{3}+1}} \geq \frac{2n}{\sqrt{n^{3}+n^{3}}}=\frac{2n}{\sqrt{2n^{3}}}=\frac{\sqrt{2}}{\sqrt{n}}&gt; \frac{1}{\sqrt{n}}.\]</div>
<p> We know that \(\sum_{n=1}^\infty\frac{1}{\sqrt{n}}\) diverges, so the given series also diverges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-14">Exercise 14</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7037. -->
<p>Determine the values of \(x \in \mathbb{R}\) for which the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{e^{nx}}{n}.\]</div>

<p><strong>Solution.</strong></p>
<p>For the root test, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \sqrt[n]{\frac{e^{nx}}{n}}= \lim_{n \to +\infty}\frac{e^{x}}{\sqrt[n]{n}}=e^{x}.\]</div>
<p> If \(e^{x}&lt;1\), equivalently \(x&lt;0\), the series converges. If \(e^{x}&gt;1\), equivalently \(x&gt;0\), the series diverges. If \(e^{x}=1\), equivalently \(x=0\), the root test is inconclusive. Substitute \(x=0\) into the series. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{1}{n}.\]</div>
<p> The resulting series diverges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-15">Exercise 15</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7051. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n!}{n^{n}}.\]</div>

<p><strong>Solution.</strong></p>
<p>For the ratio test, compute </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{\frac{(n+1)!}{(n+1)^{n+1}}}{\frac{n!}{n^{n}}} &amp;=&amp; \lim_{n \to +\infty} \frac{n!(n+1)}{(n+1)^{n}(n+1)} \cdot \frac{n^{n}}{n!}=\lim_{n \to +\infty} \biggl(\frac{n}{n+1}\biggl)^{n}=\lim_{n \to +\infty}\biggl( 1-\frac{1}{n+1}\biggl)^{n}\\
		&amp;=&amp; \lim_{n \to +\infty}\biggl( 1-\frac{1}{n+1}\biggl)^{n+1-1}=\frac{1}{e}&lt;1.
	\end{aligned}\]</div>
<p> Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-16">Exercise 16</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7064. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{(2n)!}{(n!)^{2}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. For the ratio test, compute </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{\frac{[2(n+1)]!}{[(n+1)!]^{2}}}{\frac{(2n)!}{(n!)^{2}}}&amp;=&amp; \lim_{n \to +\infty} \frac{(2n+2)!}{(2n)!} \cdot \frac{n! \cdot n!}{(n+1)! \cdot (n+1)!}\\
		&amp;=&amp; \lim_{n \to +\infty} \frac{(2n+2)(2n+1)(2n)!}{(2n)!} \cdot \frac{n! \cdot n!}{n!(n+1) n! (n+1)}\\
		&amp;=&amp; \lim_{n \to +\infty} \frac{(2n+2)(2n+1)}{(n+1)^{2}}=4&gt;1.
	\end{aligned}\]</div>
<p> Hence the series diverges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-17">Exercise 17</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7078. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^{\infty} \frac{2^{n} \cdot n!}{n^{n}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. For the ratio test, compute </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{\frac{2^{n+1}(n+1)!}{(n+1)^{n+1}}}{\frac{2^{n} \cdot n!}{n^{n}}}&amp;=&amp; \lim_{n \to +\infty}\frac{2^{n}2 \cdot n!(n+1)}{(n+1)^{n}(n+1)}\cdot \frac{n^{n}}{2^{n} n!}=2 \lim_{n \to +\infty} \biggl( \frac{n}{n+1} \biggl)^{n}\\
		&amp;=&amp; 2 \lim_{n \to +\infty}\frac{1}{\biggl(\frac{n+1}{n}\biggl)^{n}}=2 \lim_{n \to +\infty} \frac{1}{\biggl(1+\frac{1}{n}\biggl)^{n}}=\frac{2}{e}&lt;1.
	\end{aligned}\]</div>
<p> Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-18">Exercise 18</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7091. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n^{n}}{(2n)!}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. For the ratio test, compute </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{\frac{(n+1)^{n+1}}{(2n+2)!}}{\frac{n^{n}}{(2n)!}}&amp;=&amp; \lim_{n \to +\infty} \frac{(n+1)^{n} (n+1)}{(2n+2)(2n+1)(2n)!} \cdot \frac{(2n)!}{n^{n}}\\
		&amp;=&amp;\lim_{n \to \infty} \biggl( \frac{n+1}{n} \biggl)^{n} \biggl( \frac{n+1}{4n^{2}+6n+2}\biggl) \\
		&amp;=&amp; \lim_{n \to +\infty} \biggl( 1+\frac{1}{n}\biggl)^{n}\biggl( \frac{n+1}{4n^{2}+6n+2}\biggl)=e \cdot 0=0&lt;1.
	\end{aligned}\]</div>
<p> Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-19">Exercise 19</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7105. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \frac{2n}{n+2^{n}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. Estimate \(a_{n}\): </p>
<div class="exercise-equation">\[\frac{2n}{n+2^{n}} \leq \frac{2n}{2^{n}}.\]</div>
<p> Now consider the series \(\sum_{n=0}^\infty \frac{2n}{2^{n}}\). Its terms are positive, so apply the ratio test. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{2(n+1)}{2^{n+1}}\cdot \frac{2^{n}}{2n}= \lim_{n \to +\infty} \frac{n+1}{2n}=\frac{1}{2}&lt;1.\]</div>
<p> The series \(\sum_{n=0}^\infty \frac{2n}{2^{n}}\) converges. Comparison gives convergence of the original series.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-20">Exercise 20</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7117. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \biggl( \frac{n^{2}-5n+1}{n^{2}-4n+1}\biggl)^{n^{2}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. For the root test, compute </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \sqrt[n]{\biggl( \frac{n^{2}-5n+1}{n^{2}-4n+1}\biggl)^{n^{2}}}&amp;=&amp; \lim_{n \to +\infty} \biggl( \frac{n^{2}-5n+1}{n^{2}-4n+1}\biggl)^{n}= \lim_{n \to +\infty} \biggl(1+\frac{(-n)}{n^{2}-4n+1}\biggl)^{n}\\
		&amp;=&amp; \lim_{n \to +\infty} \biggl(1+\frac{1}{\frac{n^{2}-4n+1}{(-n)}}\biggl)^{\frac{n^{2}-4n+1}{(-n)} \cdot \frac{(-n) \cdot n}{n^{2}-4n+1}}\\
		&amp;=&amp; \lim_{n \to +\infty} \biggl(1+\frac{1}{\frac{n^{2}-4n+1}{(-n)}}\biggl)^{\frac{n^{2}-4n+1}{(-n)} \cdot \frac{(-n^{2})}{n^{2}-4n+1}}=e^{-1}&lt;1.
	\end{aligned}\]</div>
<p> Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-21">Exercise 21</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7131. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \biggl( \frac{n}{2} \log\bigl(\frac{n+1}{n}\bigl)\biggl)^{n}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. For the root test, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \sqrt[n]{\biggl( \frac{n}{2} \log\bigl(\frac{n+1}{n}\bigl)\biggl)^{n}}= \lim_{n \to +\infty} \log\biggl(1+\frac{1}{n}\biggl)^{n \cdot  \frac{1}{2}}=\sqrt{e}&lt;1.\]</div>
<p> Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-22">Exercise 22</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7141. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \biggl( \sqrt[3]{n+1}-\sqrt[3]{n}\biggl).\]</div>

<p><strong>Solution.</strong></p>
<p>To apply limit comparison to these positive terms, use the difference-of-cubes identity \(A^{3}-B^{3}=(A-B)(A^{2}+AB+B^{2}\)): </p>
<div class="exercise-equation">\[\begin{aligned}
		\sqrt[3]{n+1}-\sqrt[3]{n}&amp;=&amp; \frac{(\sqrt[3]{n+1}-\sqrt[3]{n})(\sqrt[3]{(n+1)^{2}}+\sqrt[3]{n(n+1)}+\sqrt[3]{n^{2}})}{(\sqrt[3]{(n+1)^{2}}+\sqrt[3]{n(n+1)}+\sqrt[3]{n^{2}})}\\
		&amp;=&amp; \frac{1}{(\sqrt[3]{(n+1)^{2}}+\sqrt[3]{n(n+1)}+\sqrt[3]{n^{2}})}.
	\end{aligned}\]</div>
<p> Now evaluate the limit. </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{\frac{1}{(\sqrt[3]{(n+1)^{2}}+\sqrt[3]{n(n+1)}+\sqrt[3]{n^{2}})}}{\frac{1}{n^{\frac{2}{3}}}}&amp;=&amp;  \lim_{n \to +\infty} \frac{\sqrt[3]{n^{2}}}{\sqrt[3]{(n+1)^{2}}+\sqrt[3]{n(n+1)}+\sqrt[3]{n^{2}}}\\
		&amp;=&amp; \lim_{n \to +\infty} \frac{\sqrt[3]{n^{2}}}{\sqrt[3]{n^{2}\biggl(1+\frac{1}{n^{2}}+\frac{2}{n}\biggl)}+\sqrt[3]{n^{2}\biggl(1+\frac{1}{n}}\biggl)+\sqrt[3]{n^{2}}}\\
		&amp;=&amp; \lim_{n \to +\infty}\frac{1}{\sqrt[3]{1+\frac{1}{n^{2}}+\frac{2}{n}}+\sqrt[3]{1+\frac{1}{n}}+1}=\frac{1}{3}&gt;0.
	\end{aligned}\]</div>
<p> The series has the same convergence behaviour as \(\sum_{n=1}^\infty \frac{1}{n^{\frac{2}{3}}}\), which diverges by comparison with the harmonic series.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-23">Exercise 23</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7160. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \sqrt{n} \log  \frac{2n^{2}+3}{2n^{2}+2}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. Note that </p>
<div class="exercise-equation">\[\log \frac{2n^{2}+3}{2n^{2}+2}= \log \biggl( 1+\frac{1}{2n^{2}+2} \biggl).\]</div>
<p> For limit comparison, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\sqrt{n} \log \biggl( 1+\frac{1}{2n^{2}+2} \biggl) }{\sqrt{n} \cdot \frac{1}{2n^{2}+2}}= \lim_{n \to +\infty} \frac{\log \biggl( 1+\frac{1}{2n^{2}+2} \biggl)}{\frac{1}{2n^{2}+2}}=1&gt;0.\]</div>
<p> Thus the given series has the same convergence behaviour as \(\sum_{n=1}^\infty \frac{\sqrt{n}}{2n^{2}+2}\) which in turn has the same behaviour as \(\sum_{n=1}^\infty \frac{1}{n^{\frac{3}{2}}}\), a convergent p-series.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-24">Exercise 24</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7172. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty (-1)^{n}(\sqrt[n]{3}-1).\]</div>

<p><strong>Solution.</strong></p>
<p>Let \(a_{n}=\sqrt[n]{3}-1\), is nonnegative. Check that it tends to zero. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty}\sqrt[n]{3}-1=\lim_{n \to +\infty} 3^{\frac{1}{n}}-1=0.\]</div>
<p> Check monotonicity. \(a_{n+1} \leq a_{n},\) Indeed, </p>
<div class="exercise-equation">\[\sqrt[n+1]{3}-1 \leq \sqrt[n]{3}-1.\]</div>

<div class="exercise-equation">\[3^{\frac{1}{n+1}} \leq 3^{\frac{1}{n}}.\]</div>
<p> This follows because \(\frac{1}{n} \geq \frac{1}{n+1}.\) Hence the alternating series test gives convergence.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-25">Exercise 25</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7187. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \biggl(\frac{1}{n}-\sin \frac{1}{n}\biggl).\]</div>

<p><strong>Solution.</strong></p>
<p>Note that \(|\sin x| &lt; |x|, \quad \forall x \in \mathbb{R}.\), so the terms are positive. For limit comparison, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty}\frac{\frac{1}{n}-\sin \frac{1}{n}}{\frac{1}{n^{3}}}.\]</div>
<p> Changing variables gives \(t=\frac{1}{n}.\) </p>
<div class="exercise-equation">\[\lim_{t \to 0^{+}}\frac{t-\sin t}{t}\overset{T}{=} \lim_{t \to 0^{+}}\frac{t-t+\frac{t^{3}}{6}+o(t^{3})}{t^{3}}=\lim_{t \to 0^{+}} \frac{\frac{t^{3}}{6}+o(t^{3})}{t^{3}}=\frac{1}{6}&gt;0.\]</div>
<p> Thus the series has the same convergence behaviour as \(\sum_{n=1}^\infty \frac{1}{n^{3}}\), a convergent p-series. <strong>Observation.</strong> This series converges even though the two series obtained by splitting \(a_{n}\) diverge separately. It is therefore essential to keep the two terms of \(a_{n}\) together.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-26">Exercise 26</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7203. -->
<p>Determine convergence as a function of \(x \in \mathbb{R}:\) </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \frac{e^{-3nx}}{2^{3n}}.\]</div>

<p><strong>Solution.</strong></p>
<p>Rewrite the series as follows. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \biggl(\frac{e^{-3x}}{8}\biggl)^{n}.\]</div>
<p> This is a geometric series with common ratio \(q=\frac{e^{-3x}}{8}\), so it converges if </p>
<div class="exercise-equation">\[\frac{e^{-3x}}{8}&lt;1,\]</div>

<div class="exercise-equation">\[x &gt; -\frac{\log 8}{3}=-\log 2.\]</div>
<p> Therefore The series converges if \(x &gt;-\log 2\), The series diverges if \(x\leq -\log 2\),</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-27">Exercise 27</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7220. -->
<p>Determine convergence as a function of \(x \in \mathbb{R}:\) </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty e^{\frac{x}{2}+nx^{3}},\]</div>
<p> and compute the sum.</p>
<p><strong>Solution.</strong></p>
<p>For the root test, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty}\sqrt[n]{e^{\frac{x}{2}+nx^{3}}}=\lim_{n \to +\infty} e^{\frac{\frac{x}{2}+nx^{3}}{n}}=e^{x^{3}}.\]</div>
<p> The series converges if \(e^{x^{3}}&lt;1.\) Thus The series converges if \(x&lt;0\), The series diverges if \(x \geq 0\). Compute the sum for the values of \(x\) for which convergence holds, namely \(x&lt;0\): </p>
<div class="exercise-equation">\[e^{\frac{x}{2}}\sum_{n=1}^\infty (e^{x^{3}})^{n}=e^{\frac{x}{2}}\biggl(\sum_{n=0}^\infty (e^{x^{3}})^{n}-1\biggl)= e^{\frac{x}{2}}\biggl(\frac{1}{1-e^{x^{3}}}-1\biggl)=e^{\frac{x}{2}} \frac{e^{x^{3}}}{1-e^{x^{3}}}=\frac{e^{x^{3}+\frac{x}{2}}}{1-e^{x^{3}}}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-28">Exercise 28</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7237. -->
<p>Determine convergence and find the sum. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{1}{n(n+2)}.\]</div>

<p><strong>Solution.</strong></p>
<p>The series has the same convergence behaviour as \(\sum_{n=1}^\infty \frac{1}{n^{2}}.\) Having established convergence, compute its sum. </p>
<div class="exercise-equation">\[\frac{1}{n(n+2)}=\frac{1}{2}\biggl(\frac{1}{n}-\frac{1}{n+2}\biggl).\]</div>
<p> Apply partial fractions as in Hermite’s method. Let \(A,B  \in \mathbb{R}\) </p>
<div class="exercise-equation">\[\frac{1}{n(n+2)}=\frac{A}{n}+\frac{B}{n+2}=\frac{(A+B)n+2A}{n(n+2)}\]</div>

<div class="exercise-equation">\[\begin{cases}
		A+B=0\\
		2A=1
	\end{cases}\]</div>
<p> Then \(A=\frac{1}{2}\), \(B=-\frac{1}{2}\). </p>
<div class="exercise-equation">\[s_{m}=\frac{1}{2}\biggl(\sum_{n=1}^m \frac{1}{n}-\sum_{n=1}^m \frac{1}{n+2}\biggl)=\frac{1}{2}\biggl(\sum_{n'=1}^m \frac{1}{n'}-\sum_{n'=3}^{m+2} \frac{1}{n'}\biggl)=\frac{1}{2}\biggl(1+\frac{1}{2}-\frac{1}{m+1}-\frac{1}{m+2}\biggl).\]</div>
<p> In the second series the index has been changed by setting \(n'=n+2\). Finally, </p>
<div class="exercise-equation">\[\lim_{m \to +\infty}\frac{1}{2}\biggl(1+\frac{1}{2}-\frac{1}{m+1}-\frac{1}{m+2}\biggl)=\frac{3}{4}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-29">Exercise 29</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7258. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \sin \biggl(n \pi +\frac{\pi}{n+1}\biggl).\]</div>

<p><strong>Solution.</strong></p>
<p>Rewrite using the sine addition formula. </p>
<div class="exercise-equation">\[\sin \biggl(n \pi +\frac{\pi}{n+1}\biggl)=\sin (n\pi) \cos \biggl( \frac{\pi}{n+1} \biggl)+ \cos( n\pi)\sin \biggl(\frac{\pi}{n+1}\biggl)=(-1)^{n} \sin \biggl(\frac{\pi}{n+1}\biggl).\]</div>
<p> It remains to study the series </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty (-1)^{n} \sin \biggl(\frac{\pi}{n+1}\biggl).\]</div>
<p> The unsigned terms are nonnegative: </p>
<div class="exercise-equation">\[\sin \biggl(\frac{\pi}{n+1}\biggl) \geq 0\]</div>

<div class="exercise-equation">\[0&lt; \frac{\pi}{n+1}\leq \frac{\pi}{2}.\]</div>
<p> Their limit is zero. To check monotonicity, let \(f(x):= \sin \biggl(\frac{\pi}{x+1}\biggl),\) </p>
<div class="exercise-equation">\[f'(x)= -\cos \biggl(\frac{\pi}{x+1}\biggl)\frac{\pi}{(x+1)^{2}} \leq 0,\]</div>
<p> Indeed, </p>
<div class="exercise-equation">\[\cos \biggl(\frac{\pi}{x+1}\biggl)\geq 0.\]</div>

<div class="exercise-equation">\[0&lt; \frac{\pi}{x+1} \leq \frac{\pi}{2}.\]</div>
<p> This last inequality holds throughout the required range, since we may start at \(n=1\) because the first term vanishes.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-30">Exercise 30</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7278. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n \arctan n}{\sqrt{1+2n^{7}}}.\]</div>

<p><strong>Solution.</strong></p>
<p>The terms are positive. Compare with \(\sum_{n=1}^\infty \frac{1}{n^{\frac{5}{2}}}.\) Compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{n \arctan n}{\sqrt{1+2n^{7}}} \cdot n^{\frac{5}{2}}=\lim_{n \to +\infty}\frac{n^{\frac{7}{2}} \arctan n}{n^{\frac{7}{2}}\sqrt{2+\frac{1}{n^{7}}}}= \lim_{n \to +\infty} \frac{\arctan n}{\sqrt{2+\frac{1}{n^{7}}}}=\frac{\pi}{2 \sqrt{2}}&gt;0.\]</div>
<p> Limit comparison with the convergent p-series gives convergence.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-31">Exercise 31</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7288. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n^{2}}{n!},\]</div>
<p> and compute the sum.</p>
<p><strong>Solution.</strong></p>
<p>By the ratio test the series converges: </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{(n+1)^{2}}{(n+1)!} \cdot \frac{n!}{n^{2}}= \lim_{n \to +\infty} \frac{(n+1)^{2}}{(n+1)n!} \cdot  \frac{n!}{n^{2}}= \lim_{n \to +\infty} \frac{n+1}{n^{2}}=0&lt;1.\]</div>
<p> To evaluate its sum, observe that </p>
<div class="exercise-equation">\[\frac{n^{2}}{n!}= \frac{1}{(n-1)!}+\frac{1}{(n-2)!} \qquad \forall n\geq 2.\]</div>
<p> Indeed, </p>
<div class="exercise-equation">\[\frac{1}{(n-1)!}+\frac{1}{(n-2)!}=\frac{1}{(n-1)(n-2)!}+\frac{1}{(n-2)!}=\frac{1+n-1}{(n-1)(n-2)!}=\frac{n}{(n-1)(n-2)!} \cdot \frac{n}{n}= \frac{n^{2}}{n!}.\]</div>
<p> Use the exponential series to compute the sum. \(\sum_{n=0}^\infty \frac{1}{n!}=e\). Split the sum into two parts. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n^{2}}{n!}=\sum_{n=2}^\infty \frac{n^{2}}{n!}+1.\]</div>

<div class="exercise-equation">\[\sum_{n=2}^\infty \frac{1}{(n-1)!}+\frac{1}{(n-2)!}=\sum_{n=2}^\infty \frac{1}{(n-1)!}+\sum_{n=2}^\infty \frac{1}{(n-2)!} =e-1+e.\]</div>
<p> Thus </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{n^{2}}{n!}=e-1+e+1=2e.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-32">Exercise 32</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7308. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \biggl(\frac{1}{n!}-\frac{1}{5^{n}} \biggl),\]</div>
<p> and compute the sum.</p>
<p><strong>Solution.</strong></p>
<p><strong>First method.</strong> Apply the comparison test. </p>
<div class="exercise-equation">\[\frac{1}{n!}-\frac{1}{5^{n}}&lt; \frac{1}{n!}.\]</div>
<p> The exponential series converges, giving convergence of the original series by comparison. <strong>Second method.</strong> Note that \(\frac{1}{n!}-\frac{1}{5^{n}}= \frac{5^{n}-n!}{n! 5^{n}}.\) Apply the ratio test. </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{n \to +\infty} \frac{5^{n+1}-(n+1)!}{(n+1)! 5^{n+1}} \cdot \frac{n! 5^{n}}{5^{n}-n!} &amp;=&amp; \lim_{n \to +\infty} \frac{1}{5(n+1)}\cdot \frac{(n+1)! \biggl(\frac{5^{n+1}}{(n+1)!}-1\biggl)}{n! \biggl( \frac{5^{n}}{n!}-1\biggl)}\\
		&amp;=&amp;  \lim_{n \to +\infty} \frac{1}{5(n+1)}\cdot \frac{(n+1)\cdot n!\biggl(\frac{5^{n+1}}{(n+1)!}-1\biggl)}{n! \biggl( \frac{5^{n}}{n!}-1\biggl)}\\
		&amp;=&amp; \frac{1}{5}&lt;1
	\end{aligned}\]</div>
<p> Compute the sum. </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \biggl(\frac{1}{n!}-\frac{1}{5^{n}} \biggl)= \sum_{n=2}^\infty \frac{1}{n!}-\sum_{n=2}^\infty \biggl( \frac{1}{5} \biggl)^{n}=e-2+1+\frac{1}{5}-\frac{1}{1-\frac{1}{5}}=e-2+1+\frac{1}{5}- \frac{5}{4}=e-\frac{41}{20}.\]</div>
<p>.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-33">Exercise 33</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7331. -->
<p>Determine convergence as a function of \(\alpha \in \mathbb{R}.\): </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \frac{1}{( \sin n +n)^ {3-2 \alpha}}.\]</div>

<p><strong>Solution.</strong></p>
<p>Check the necessary condition that the terms tend to zero. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{1}{( \sin n +n)^ {3-2 \alpha}}= \lim_{n \to +\infty} \frac{1}{\biggl( \frac{\sin n +n}{n}\biggl)^{3-2\alpha}\cdot n^{3-2 \alpha}}=
	\begin{cases}
		0 \quad se \quad 3-2\alpha &gt;0 \\
		1 \quad se  \quad 3-2\alpha=0\\
		+\infty \quad se \quad 3-2\alpha &lt;0
	\end{cases}\]</div>
<p> This holds because \(\lim_{n \to +\infty} \frac{\sin n+n}{n}=\lim_{n \to +\infty} \frac{\sin n}{n}+1=1.\) Thus convergence requires \(\alpha &lt; \frac{3}{2}.\) Using the preceding limit, apply limit comparison. </p>
<div class="exercise-equation">\[\lim_{n \to + \infty} \biggl( \frac{n}{\sin n+n} \biggl)^{3-2\alpha}=1.\]</div>
<p> The series has the same convergence behaviour as \(\sum_{n=1}^\infty \frac{1}{n^{3-2\alpha}}.\) Hence It converges if \(3-2\alpha&gt;1\), equivalently \(\alpha &lt;1\) It diverges if \(\alpha \geq 1.\) Hence the given series converges if \(\alpha &lt; 1.\)</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-34">Exercise 34</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7355. -->
<p>Determine convergence as a function of \(x \in \mathbb{R}\): </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty \log[1+(3x+2)^{2n}].\]</div>

<p><strong>Solution.</strong></p>
<p>Check the necessary condition that the terms tend to zero. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \log[1+(3x+2)^{2n}]=0\]</div>
<p> This happens if \(-1 &lt; 3x+2 &lt;1\) equivalently \(-1 \leq x &lt; -\frac{1}{3}.\) Restrict the analysis to these values of \(x\). Apply limit comparison. </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\log[1+(3x+2)^{2n}]}{(3x+2)^{2n}}\]</div>
<p> Set \(t=(3x+2)^{2n}\) Under the restrictions on \(x\) we have \(\lim_{n \to +\infty} (3x+2)^{2n}=0\). </p>
<div class="exercise-equation">\[\lim_{t \to 0} \frac{\log(1+t)}{t}=1&gt;0.\]</div>
<p> Thus the series has the same convergence behaviour as \(\sum_{n=1}^\infty (3x+2)^{2n}\), a geometric series with ratio \((3x+2)^{2}.\) The series converges if \((3x+2)^{2} &lt;1\), equivalently when \(x&lt;-\frac{1}{3}.\) In conclusion, the series converges if \(-1 \leq x &lt; -\frac{1}{3}.\)</p>
<p><strong>Lemma.</strong> The product of two positive decreasing functions is decreasing.</p>
<p><strong>Proof.</strong> If \(x_1&lt;x_2\), then \(f(x_1)&gt;f(x_2)\) and \(g(x_1)&gt;g(x_2)\). Multiplying these inequalities by the positive factors \(g(x_1)\) and \(f(x_2)\), respectively, gives</p>
<div>\[f(x_1)g(x_1)&gt;f(x_2)g(x_1)&gt;f(x_2)g(x_2).\]</div>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-35">Exercise 35</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7385. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty (-1)^{n} \frac{\frac{\pi}{2}-\arctan n^{2}}{1+\log n}.\]</div>

<p><strong>Solution.</strong></p>
<p>Apply the alternating series test. The term \(a_{n}&gt;0\) is a ratio of positive quantities. It tends to zero: </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\frac{\pi}{2}-\arctan n^{2}}{1+\log n}=\frac{0}{\infty}=0.\]</div>
<p> To check monotonicity, let \(f(x)=\frac{\pi}{2}-\arctan x^{2}\) and \(g(x)= \frac{1}{1+\log x}\). </p>
<div class="exercise-equation">\[f'(x)=-\frac{2x}{1+x^{4}}&lt;0\]</div>
<p> then \(f(x)\) is decreasing. </p>
<div class="exercise-equation">\[g'(x)=-\frac{1}{x(1+\log x)^{2}}&lt;0\]</div>
<p> then \(g(x)\) is decreasing. Both factors are positive and decreasing, so their product is decreasing. Hence the series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-36">Exercise 36</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7400. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty \sqrt{n}\biggl( e^{\arctan \frac{1}{n^{2}}}-1\biggl).\]</div>

<p><strong>Solution.</strong></p>
<p>Compare the series with \(\sum_{n=1}^\infty \frac{1}{n^{\frac{3}{2}}}\) and compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \sqrt{n} \frac{e^{\arctan \frac{1}{n^{2}}}-1}{\frac{1}{n^{\frac{3}{2}}}}= \lim_{n \to +\infty} n^{2} \biggl(e^{\arctan \frac{1}{n^{2}}}-1\biggl)=1&gt;0.\]</div>
<p> The last step follows because </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{x \to +\infty} x^{2} \biggl(e^{\arctan \frac{1}{x^{2}}}-1\biggl)&amp;\overset{T}{=}&amp;\lim_{x \to +\infty} x^{2}\biggl( e^{\frac{1}{x^{2}}+o\bigl(\frac{1}{x^{2}}\bigl)}-1\biggl) \overset{T}{=}\lim_{x \to +\infty} x^{2}\biggl( 1+\frac{1}{x^{2}}+o\biggl(\frac{1}{x^{2}}\biggl)-1\biggl)\\
		&amp;=&amp; \lim_{x \to +\infty} x^{2}\biggl( \frac{1}{x^{2}}+o\biggl(\frac{1}{x^{2}}\biggl)\biggl)=1.
	\end{aligned}\]</div>
<p> The comparison p-series converges, so the given series converges.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-37">Exercise 37</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7415. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty (-1)^{n} \biggl(1-n \sin \frac{1}{n}\biggl).\]</div>

<p><strong>Solution.</strong></p>
<p>To study absolute convergence, take absolute values. </p>
<div class="exercise-equation">\[\biggl| (-1)^{n} \biggl(1-n \sin \frac{1}{n}\biggl)  \biggl|= 1-n \sin \frac{1}{n}.\]</div>
<p> The absolute value can be removed because \(x \sin \frac{1}{x}&lt;1\) Indeed, the function \(x \sin \frac{1}{x}\) has a horizontal asymptote at \(y=1\) (as follows from the limit \(\lim_{x \to 0} \frac{\sin x}{x}=1\)). Consider the series </p>
<div class="exercise-equation">\[\sum_{n=1}^\infty 1-n \sin \frac{1}{n}.\]</div>
<p> For limit comparison, compute </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{1-n \sin \frac{1}{n}}{\frac{1}{n^{2}}}= \lim_{n \to +\infty} n^{2} \biggl( 1-n \sin \frac{1}{n} \biggl)= \frac{1}{6}&gt;0.\]</div>
<p> This follows from </p>
<div class="exercise-equation">\[\begin{aligned}
		\lim_{x \to +\infty}x^{2} \biggl( 1-x \sin \frac{1}{x} \biggl) &amp;\overset{T}{=}&amp; \lim_{x \to +\infty}x^{2} \biggl(1-x \bigl(\frac{1}{x}-\frac{1}{6x^{3}}+o\bigl(\frac{1}{x^{3}} \bigl) \bigl) \biggl)=\lim_{x \to +\infty}x^{2} \biggl( 1-1+\frac{1}{6x^{2}}+o\bigl(\frac{1}{x^{2}}\bigl)\biggl)\\
		&amp;=&amp;\lim_{x \to +\infty}x^{2} \biggl(\frac{1}{6x^{2}}+o(\bigl(\frac{1}{x^{2}}\bigl)\biggl)=\frac{1}{6}.
	\end{aligned}\]</div>
<p> The comparison p-series converges, so the given series converges absolutely.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-38">Exercise 38</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7433. -->
<p>Determine convergence as a function of \(x \in \mathbb{R}\): </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \biggl( \frac{x^{2}}{x^{2}-1} \biggl)^{n},\]</div>
<p> and compute the sum.</p>
<p><strong>Solution.</strong></p>
<p>This is a geometric series with common ratio \(q=\frac{x^{2}}{x^{2}-1}\), the series converges if \(-1&lt;\frac{x^{2}}{x^{2}-1} &lt;1\), equivalently </p>
<div class="exercise-equation">\[\begin{cases}
		\frac{x^{2}}{x^{2}-1} -1&lt;0\\
		\frac{x^{2}}{x^{2}-1} +1&gt;0
	\end{cases}\]</div>

<div class="exercise-equation">\[\begin{cases}
		\frac{1}{x^{2}-1}&lt;0\\
		\frac{2x^{2}-1}{x^{2}-1}&gt;0
	\end{cases}\]</div>

<div class="exercise-equation">\[\begin{cases}
		-1&lt;x&lt;1\\
		x&lt;-1, -\frac{\sqrt{2}}{2}&lt;x&lt;\frac{\sqrt{2}}{2}, x&gt;1
	\end{cases}\]</div>
<p> Thus the series converges if \(-\frac{\sqrt{2}}{2}&lt;x&lt;\frac{\sqrt{2}}{2}\). The series diverges to infinity if \(\frac{x^{2}}{x^{2}-1} \geq 1\), equivalently \(\frac{1}{x^{2}-1} \geq 0\). Thus it diverges to infinity if \(x&lt;-1 \qquad V \qquad x&gt;1\). The partial sums oscillate if \(\frac{x^{2}}{x^{2}-1} \leq -1\), equivalently \(\frac{2x^{2}-1}{x^{2}-1} \leq 0\), equivalently \(-1&lt;x \leq -\frac{\sqrt{2}}{2}\), \(\frac{\sqrt{2}}{2} \leq x &lt;1.\) Now compute the sum when \(-\frac{\sqrt{2}}{2}&lt;x&lt;\frac{\sqrt{2}}{2}\): </p>
<div class="exercise-equation">\[\sum_{n=2}^\infty \biggl( \frac{x^{2}}{x^{2}-1} \biggl)^{n}=\sum_{n=0}^\infty \biggl( \frac{x^{2}}{x^{2}-1} \biggl)^{n}-1-\frac{x^{2}}{x^{2}-1}=\frac{1}{1-\frac{x^{2}}{x^{2}-1}}-1-\frac{x^{2}}{x^{2}-1}=\]</div>

<div class="exercise-equation">\[=-1-\frac{x^{2}}{x^{2}-1}+1-x^{2}=-\frac{x^{4}}{x^{2}-1}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-39">Exercise 39</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 7461. -->
<p>Determine whether the series converges. </p>
<div class="exercise-equation">\[\sum_{n=0}^\infty (-1)^{n} \frac{\arctan e^{-n^{2}}}{\sqrt{n^{2}+1}}.\]</div>

<p><strong>Solution.</strong></p>
<p>This is an alternating sequence of terms. The quantity \(a_{n}\) is nonnegative. Check that the term \(a_{n}\) tends to zero: </p>
<div class="exercise-equation">\[\lim_{n \to +\infty} \frac{\arctan e^{-n^{2}}}{\sqrt{n^{2}+1}}=\frac{0}{\infty}=0.\]</div>
<p> To check monotonicity, let \(f(x)=\arctan e^{-x^{2}}\) and \(g(x)=\frac{1}{\sqrt{x^{2}+1}}\). Both functions \(f\) and \(g\) are positive and decreasing, since </p>
<div class="exercise-equation">\[f'(x)=-\frac{2xe^{-x^{2}}}{1+e^{-2x^{2}}}&lt;0\]</div>

<div class="exercise-equation">\[g'(x)=-\frac{x}{(x^{2}+1)^{\frac{3}{2}}}&lt;0.\]</div>
<p> By the preceding product rule for decreasing functions, the term \(a_{n}\) is decreasing. The alternating series test now gives convergence.</p>
</div>
{% endraw %}

<div class="content-box">

## Continue Exploring Calculus

- [Sequences and Series of Functions]({{ "/mathematics/calculus/series/" | relative_url }})
- [Notable Limits]({{ "/mathematics/calculus/limits/fundamental-limits-examples/" | relative_url }})
- [Back to Calculus]({{ "/mathematics/calculus/" | relative_url }})

</div>
