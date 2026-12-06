---
layout: default
last_modified_at: 2026-12-06
date: 2026-10-10
original_date: 2025-04-20
title: "Solved Exercises on Complex Numbers"
author: "Antonino De Martino and Luana Manfredini"
permalink: /mathematics/algebra/complex-numbers/
redirect_from:
  - /university/math/calculus-1/complex-numbers/
background_image: "/images/complessi.png"
description: "Solved exercises on complex numbers with theory, algebraic and exponential forms, De Moivre’s formula, roots, modulus, and conjugates."
featured: true
area: mathematics
topic: algebra
subtopic: complex-numbers
level: university
content_type: solved-exercises
---

<div class="content-box">

# Solved Exercises on Complex Numbers

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini, Eserciziario 2.1. The original exercises and source theory are presented here in English for Logic & Motion.*

This collection develops the main techniques used to work with **complex numbers**, from algebraic and exponential representations to modulus, conjugation, powers, roots, and equations in the complex plane.

The theoretical recalls below provide the formulas and concepts required for the solved exercises.

</div>

<div class="content-box">

## Theoretical Recalls

- **Complex numbers** are defined as ordered pairs of real numbers, with algebraic form

$$
z = a + ib, \quad i^2 = -1 .
$$

- **Conjugate and modulus**:

$$
\overline{z} = a - ib, \quad |z| = \sqrt{a^2+b^2} .
$$

- **Polar and exponential form**: for z ≠ 0, the argument θ is defined modulo 2π. Zero has modulus zero but no defined argument.

$$
z = r(\cos \theta + i\sin \theta) = re^{i\theta}, \quad r = |z|, \ \theta = \arg(z) .
$$

- **De Moivre’s formula**: n is an integer; for negative n, z must be nonzero.

$$
(re^{i\theta})^n = r^n e^{in\theta} .
$$

- **n-th roots of unity**:

$$
z_k = e^{\tfrac{2k\pi i}{n}}, \quad k=0,1,\dots,n-1 .
$$

- Useful relations:

$$
|zw| = |z|\,|w|, \quad \overline{zw} = \overline{z}\,\overline{w} .
$$

</div>

---

<div class="content-box">

## Theoretical Recalls

The idea of complex numbers began to emerge around the 16th century, when Italian algebraists attempted to solve algebraic equations.  
Rafael Bombelli’s *L’Algebra* (1572) gave systematic rules for calculating with square roots of negative numbers. The designation *imaginary* appears later in Descartes’ *La Géométrie* (1637). Their geometric interpretation was developed further in the late eighteenth and early nineteenth centuries.  
One of the most important theorems based on complex numbers is the **Fundamental Theorem of Algebra**.

Given z = x + iy ∈ ℂ, the most important formulas are:

- **Modulus**

$$
|z| = \sqrt{x^{2}+y^{2}} .
$$

- **Trigonometric form**

$$
z = |z|(\cos \theta + i\sin \theta) .
$$

- **Euler’s formula**

$$
e^{i\theta} = \cos\theta + i\sin\theta .
$$

- **Exponential form**

$$
z = |z|e^{i\theta} .
$$

- **De Moivre’s formula**

$$
z^{n} = \rho^{n}(\cos(n\theta)+i\sin(n\theta)) .
$$

- **n-th roots of a complex number**: let n be a positive integer, ρ = |z| > 0, and θ an argument of z. The n roots are distinct. If z = 0, the only root is 0.

$$
w_{k} = \sqrt[n]{\rho}\Bigl[\cos\!\Bigl(\tfrac{\theta+2k\pi}{n}\Bigr)
+ i\sin\!\Bigl(\tfrac{\theta+2k\pi}{n}\Bigr)\Bigr],
\quad k=0,1,\dots,n-1 .
$$

</div>

---

<div class="content-box">

## Exercises

### Exercise 1 — Sixth Roots of −1

**Solution.** Since |−1| = 1 and arg(−1) = π, by the n-th roots formula:

$$
w_k=\sqrt[6]{1}\Bigl[\cos\!\Bigl(\tfrac{\pi+2k\pi}{6}\Bigr)+i\sin\!\Bigl(\tfrac{\pi+2k\pi}{6}\Bigr)\Bigr],\quad k=0,\dots,5 .
$$

Thus

$$
\frac{\sqrt{3}}{2}+\frac{i}{2},\quad i,\quad -\frac{\sqrt{3}}{2}+\frac{i}{2},\quad -\frac{\sqrt{3}}{2}-\frac{i}{2},\quad -i,\quad \frac{\sqrt{3}}{2}-\frac{i}{2}.
$$

**Final result**

$$
w=\Bigl\{\tfrac{\sqrt{3}}{2}\pm\tfrac{i}{2},\ \pm i,\ -\tfrac{\sqrt{3}}{2}\pm\tfrac{i}{2}\Bigr\}.
$$

---

### Exercise 2 — Solve |z|z̄ = 2i

**Solution.** Taking moduli:

$$
||z|\,\overline{z}|=|2i| \ \Rightarrow\ |z|^2=2 \ \Rightarrow\ |z|=\sqrt{2} .
$$

Back to the equation:

$$
\sqrt{2}\,\overline{z}=2i \ \Rightarrow\ \overline{z}=2i/\sqrt{2} \ \Rightarrow\ z=-\sqrt{2}\,i .
$$

**Final result**

$$
z=-\sqrt{2}\,i .
$$

---

### Exercise 3 — Solve the System

$$
\begin{cases}
z^{2}+w^{4}=0 \\[6pt]
z^{3}\,\overline{w}^{\,5}=1
\end{cases}
$$

**Solution.** Squaring the second equation gives a necessary condition. The resulting system may have extra solutions, so candidates must be checked in the original equations:

$$
\begin{cases}
z^{2}=-w^{4} \\[6pt]
z^{6}\,\overline{w}^{\,10}=1
\end{cases}
$$

From the first: z⁶ = −w¹². Substitute:

$$
w^{12}\,\overline{w}^{\,10}=-1 \ \Rightarrow\ w^{2}|w|^{20}=-1 .
$$

Taking moduli: |w|²² = 1 ⇒ |w| = 1. Then w² = −1 ⇒ w = ±i. From z² = −1 ⇒ z = ±i.  
Valid solutions: (i, −i) and (−i, i).

**Final result**

$$
(z,w)\in\{(i,-i),\ (-i,i)\} .
$$

---

### Exercise 4 — Solve z² + (i − 1)z − i = 0

**Solution.** Discriminant:

$$
\Delta=(i-1)^{2}+4i=1+2i+i^{2}=(1+i)^{2} .
$$

Thus z₁ = 1, z₂ = −i.  
Factorization check: (z − 1)(z + i) = 0.

**Final result**

$$
z\in\{1,\ -i\}.
$$

---

### Exercise 5 — Solve z⁴ = z̄³

**Solution.** Multiply by z³:

$$
z^{7}=|z|^{6} .
$$

Taking moduli: |z|⁴ = |z|³ ⇒ z = 0 or |z| = 1.  
If |z| = 1, then z⁷ = 1 ⇒ z are 7th roots of unity.

**Final result**

$$
z=0 \quad \text{or} \quad z=e^{2\pi i k/7},\ k=0,\dots,6 .
$$

---

### Exercise 6 — Solve z² + zz̄ = 1 + i

**Solution.** Let z = x + iy:

$$
(x+iy)^{2}+(x+iy)(x-iy)=1+i
$$

$$
2x^{2}+2ixy=1+i .
$$

So x² = ½, xy = ½ ⇒ x = ±√2/2, y = ±√2/2 with same sign.

**Final result**

$$
z\in\Bigl\{\tfrac{1+i}{\sqrt{2}},\ -\tfrac{1+i}{\sqrt{2}}\Bigr\}.
$$

---

### Exercise 7 — Solve Re(z²) = z + i

**Solution.** Re(z²) = x² − y². Equation:

$$
x^{2}-y^{2}=x+i(y+1) .
$$

So y = −1 and x² − (−1)² = x ⇒ x² − 1 = x ⇒ x = (1 ± √5)/2.

**Final result**

$$
z=\tfrac{1\pm\sqrt{5}}{2}-i .
$$

---

### Exercise 8 — Solve i(z + 1)³ = i

**Solution.** Divide by i: (z + 1)³ = 1. Let ω = z + 1 ⇒ ω³ = 1 ⇒ ω ∈ {1, −½ ± i√3/2}.  
So z ∈ {0, −3/2 ± i√3/2}.

**Final result**

$$
z\in\Bigl\{0,\ -\tfrac{3}{2}\pm i\tfrac{\sqrt{3}}{2}\Bigr\}.
$$

---

### Exercise 9 — Solve (z⁵z̄² − 1)(z² + z + 2) = 0

**Solution.** Case 1: z⁵z̄² = 1. Taking moduli gives |z|⁷ = 1, hence |z| = 1. Thus z̄ = 1/z and z⁵z̄² = z³, so z³ = 1 and z ∈ {1, −½ ± i√3/2}.  
Case 2: z² + z + 2 = 0 ⇒ z = (−1 ± i√7)/2.

**Final result**

$$
z\in\Bigl\{1,\ -\tfrac{1}{2}\pm i\tfrac{\sqrt{3}}{2},\ \tfrac{-1\pm i\sqrt{7}}{2}\Bigr\}.
$$

---

### Exercise 10 — Solve (2z − 1)²(2z̄ + 1) = 4z(2z − 1)

**Solution.** Either 2z − 1 = 0 ⇒ z = ½, or:

$$
(2z-1)(2\overline{z}+1)=4z .
$$

Let z = x + iy:

$$
x^{2}+y^{2}-x=\tfrac{1}{4} .
$$

This is a circle centered at (½, 0), with radius √2/2. The solution z = ½ is an additional isolated point: it is the center of the circle and does not lie on its circumference.

**Final result**

$$
z=\tfrac{1}{2}\ \ \text{or}\ \ x^{2}+y^{2}-x=\tfrac{1}{4}.
$$

</div>

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-11">Exercise 11</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1175. -->
<p>Let \(z \in \mathbb{C}\) have the form \(z=1+ix\). Determine the values of \(x \in \mathbb{R}, x \neq 0\) for which </p>
<div class="exercise-equation">\[\biggl| \frac{z+\bar{z}^{2}}{2i}\biggl| &lt; \frac{(Imz)^{2}}{4}+1\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\begin{aligned}
	&amp; \biggl|\frac{1+ix+(1-ix)^{2}}{2i} \biggl| &lt; \frac{x^{2}}{4}+1\\
	&amp; \frac{|1+ix+1-x^{2}-2ix|}{2} &lt; \frac{x^{2}}{4}+1\\
	&amp; \frac{|-x^{2}-ix+2|}{2} &lt; \frac{x^{2}}{4}+1\\
	\end{aligned}\]</div>

<div class="exercise-equation">\[|-x^{2}-ix+2| &lt; \frac{x^{2}}{2}+2.\]</div>
<p> By the definition of complex modulus, </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; \sqrt{(-x^{2}+2)^{2}+(-x)^{2}} &lt;\frac{x^{2}+4}{2}\\
	&amp; \sqrt{x^{4}+4-4x^{2}+x^{2}} &lt; \frac{x^{2}+4}{2}\\
	&amp; \sqrt{x^{4}-3x^{2}+4}&lt; \frac{x^{2}+4}{2}\\
	&amp; x^{4}-3x^{2}+4&lt;\biggl( \frac{x^{2}+4}{2} \biggl)^{2}\\
	&amp; x^{4}-3x^{2}+4&lt; \frac{x^{4}+16+8x^{2}}{4}\\
	&amp; 4x^{4}-12x^{2}+16 &lt; x^{4}+16+8x^{2}\\
	&amp; 3x^{4}-20x^{2}&lt;0\\
	&amp; x^{2}(3x^{2}-20)&lt;0\\
	\end{aligned}\]</div>

<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		3x^{2}-20&lt;0\\
		x\neq 0\\
	\end{array}\]</div>

<div class="exercise-equation">\[-2\sqrt{\frac{5}{3}}&lt;x&lt;2\sqrt{\frac{5}{3}}, \,\, x\neq 0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-12">Exercise 12</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1296. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[z+\bar{z}=|z|^{2}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[x+iy+x-iy=x^{2}+y^{2},\]</div>

<div class="exercise-equation">\[2x=x^{2}+y^{2},\]</div>

<div class="exercise-equation">\[x^{2}+y^{2}-2x=0,\]</div>

<div class="exercise-equation">\[(x-1)^{2}+y^{2}=1.\]</div>
<p> The solution set is the circle with centre (1,0) and radius 1.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-13">Exercise 13</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1310. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[|z|^{2}-z^{2}-2iz=0\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[z\cdot \bar{z}-z^{2}-2iz=0\]</div>

<div class="exercise-equation">\[z(\bar{z}-z-2i)=0.\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[z=0\]</div>

<div class="exercise-equation">\[\bar{z}-z-2i=0.\]</div>
<p> Let \(z=x+iy\): </p>
<div class="exercise-equation">\[x-iy-x-iy=2i,\]</div>

<div class="exercise-equation">\[-2iy=2i,\]</div>

<div class="exercise-equation">\[y=-1.\]</div>
<p> Hence the solutions are </p>
<div class="exercise-equation">\[z=x-i \qquad \forall  x \in \mathbb{R} \qquad \text{and} \qquad z=0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-14">Exercise 14</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1336. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[z^{3}=i z \bar{z}.\]</div>

<p><strong>Solution.</strong></p>
<p>Taking absolute values gives </p>
<div class="exercise-equation">\[|z|^{3}=|i||z||\bar{z}|,\]</div>

<div class="exercise-equation">\[|z|^{3}=|z|^{2},\]</div>

<div class="exercise-equation">\[|z|^{2}(|z|-1)=0.\]</div>
<p> Setting each factor equal to zero gives \(z=0\), \(|z|=1\). Substituting into the original equation gives </p>
<div class="exercise-equation">\[z^{3}=i.\]</div>
<p> Apply the formula for complex roots. </p>
<div class="exercise-equation">\[z_{k}=\sqrt[3]{1}\left[\cos\biggl(\frac{\frac{\pi}{2}+2k\pi}{3}\biggl)+i\sin\biggl(\frac{\frac{\pi}{2}+2k\pi}{3}\biggl) \right], \qquad k=0,1,2.\]</div>
<p> The solutions are </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; z_{0}=\frac{\sqrt{3}}{2}+\frac{i}{2},\\
	&amp; z_{1}=- \frac{\sqrt{3}}{2}+ \frac{i}{2},\\
	&amp; z_{2}=-i,\\
	&amp; z_{3}=0.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-15">Exercise 15</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1364. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[|z|^{2}+\bar{z}=\bar{z}^{3},\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[z \cdot \bar{z}+\bar{z}-\bar{z}^{3}=0\]</div>

<div class="exercise-equation">\[\bar{z}(z+1-\bar{z}^{2}).\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[\bar{z}=0\]</div>

<div class="exercise-equation">\[z+1-\bar{z}^{2}=0.\]</div>
<p> It follows that \(z_{0}=0\) is a solution. For the other factor, set \(z=x+iy\): </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; \bar{z}^{2}-z-1=0,\\
	&amp; x^{2}-y^{2}-2ixy-x-iy=1,\\
	&amp; x^{2}-y^{2}-x -i(2xy+y)=0.\\
	\end{aligned}\]</div>
<p> Equating real and imaginary parts gives </p>
<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		x^{2}-y^{2}-x=1\\
		y(2x+1)=0\\
	\end{array}\]</div>
<p> This yields two systems. </p>
<div class="exercise-equation">\[\bigg \{
		\begin{array}{rl}
			x^{2}-y^{2}-x=1\\
			y=0
		\end{array}\]</div>

<div class="exercise-equation">\[\vee\]</div>

<div class="exercise-equation">\[\bigg \{
		\begin{array}{rl}
			x^{2}-y^{2}-x=1\\
			2x+1=0\\
		\end{array}\]</div>
<p> The first system has solutions </p>
<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		x=\frac{1+\sqrt{5}}{2}\\
		y=0
	\end{array}\]</div>

<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		x=\frac{1-\sqrt{5}}{2}\\
		y=0
	\end{array}\]</div>
<p> The second system has no solutions, since </p>
<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		y^{2}=-\frac{1}{4}\\
		x=-\frac{1}{2}
	\end{array}\]</div>
<p> Thus the solutions are </p>
<div class="exercise-equation">\[z_{1}=\frac{1+\sqrt{5}}{2},\]</div>

<div class="exercise-equation">\[z_{2}=\frac{1-\sqrt{5}}{2}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-16">Exercise 16</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1435. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[(2z+3)^{3}=-27i.\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(\omega =2z+3\). The original equation becomes </p>
<div class="exercise-equation">\[\omega^{3}=-27i\]</div>
<p> The formula for complex roots gives </p>
<div class="exercise-equation">\[\omega_{k}=\sqrt[3]{27}\biggl[\cos\biggl(\frac{\frac{3}{2}\pi+2k\pi}{3}\biggl)-i\sin\biggl(\frac{\frac{3}{2}\pi+2k\pi}{3}\biggl)\biggl] \qquad k=0,1,2.\]</div>
<p> The solutions of the transformed equation are </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; \omega_{0}=3i,\\
	&amp; \omega_{1}=-\frac{3 \sqrt{3}}{2}-\frac{3}{2}i,\\
	&amp; \omega_{2}=\frac{3 \sqrt{3}}{2}-\frac{3}{2}i.
	\end{aligned}\]</div>
<p> Reversing the initial substitution gives </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; z_{0}=\frac{3}{2}(-1+i),\\
	&amp; z_{1}=- \frac{3}{4}(\sqrt{3}+2+i),\\
	&amp; z_{2}= \frac{3}{4}(\sqrt{3}-2-i).
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-17">Exercise 17</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1466. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[z+|z|=2.\]</div>

<p><strong>Solution.</strong></p>
<p>Write z in polar form. \(z=\rho(\cos\theta +i\sin \theta)\). </p>
<div class="exercise-equation">\[\rho(\cos\theta +i\sin \theta)+\rho=\rho(\cos \theta +1)+\rho \sin \theta=2\]</div>
<p> Equating real and imaginary parts gives </p>
<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		\rho(\cos \theta +1)=2\\
		\rho \sin \theta=0
	\end{array}\]</div>
<p> The second equation of the system gives \(\rho=0\) and \(\theta= k \pi\), where \(k \in \mathbb{Z}.\) However, the candidate \(\rho =0\) is incompatible with the first equation. Substitution of the other candidate gives </p>
<div class="exercise-equation">\[\rho((cos(k \pi)+1)=2,\]</div>

<div class="exercise-equation">\[\rho((-1)^{k}+1)=2,\]</div>

<div class="exercise-equation">\[\rho(-1)^{k}+\rho=2.\]</div>
<p> Odd k is incompatible with the first equation. Hence \(k=2h\) where \(h \in \mathbb{Z}\) and \(\rho=1\). In conclusion, </p>
<div class="exercise-equation">\[z=1(\cos(2h \pi)+i\sin(2h \pi))=1(1+0)=1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-18">Exercise 18</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1494. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[z^{6}=-i\bar{z}^{3}.\]</div>

<p><strong>Solution.</strong></p>
<p>Take absolute values on both sides. </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; |z|^{6}=|-i||\bar{z}^{3}|,\\
	&amp; |z|^{6}=|z|^{3}.\\
	\end{aligned}\]</div>

<div class="exercise-equation">\[|z|^{3}(|z|^{3}-1)=0.\]</div>
<p> The solutions are \(z=0\) and \(|z|=1\). Multiplying both sides by \(z^{3}\) gives </p>
<div class="exercise-equation">\[z^{6}\cdot z^{3}=-i\bar{z}^{3}\cdot z^{3},\]</div>

<div class="exercise-equation">\[z^{9}=-i|z|^{6},\]</div>

<div class="exercise-equation">\[z^{9}=-i\]</div>
<p> The transformed equation has solutions </p>
<div class="exercise-equation">\[z_{k}=\sqrt[9]{1} \left[\cos\biggl(\frac{\frac{3}{2}\pi+2k\pi}{9}\biggl)-i\sin\biggl(\frac{\frac{3}{2}\pi+2k\pi}{9}\biggl) \right] \qquad k=0,1,2,3,4,5,6,7,8.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-19">Exercise 19</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1526. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[(z^{2}+|z|^{2})^{3}+2iz(z^{4}-|z|^{4})=0\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\begin{aligned}
	&amp; (z^{2}+|z|^{2})^{3}+2iz(z^{2}-|z|^{2})(z^{2}+|z|^{2})=0,\\
	&amp; (z^{2}+|z|^{2})[(z^{2}+|z|^{2})^{2}+2iz(z^{2}-|z|^{2})]=0.\\
	\end{aligned}\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[z^{2}+|z|^{2}=0,\]</div>

<div class="exercise-equation">\[(z^{2}+|z|^{2})^{2}+2iz(z^{2}-|z|^{2})=0.\]</div>
<p> The first factor gives </p>
<div class="exercise-equation">\[x^{2}-y^{2}+2ixy+x^{2}+y^{2}=0,\]</div>

<div class="exercise-equation">\[2x^{2}+2ixy=0.\]</div>
<p> Equating real and imaginary parts gives </p>
<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		2x^{2}=0\\
		2xy=0
	\end{array}\]</div>

<div class="exercise-equation">\[\bigg \{
	\begin{array}{rl}
		x=0\\
		0\cdot y=0
	\end{array}\]</div>
<p> Thus one solution is \(z_{0}=iy, y \in \mathbb{R}.\) The second factor gives </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; (x^{2}-y^{2}+2ixy+x^{2}+y^{2})+2i(x+iy)(x^{2}-y^{2}+2ixy-x^{2}-y^{2})=0\\
	&amp; (2x^{2}+2ixy)^{2}+2i(x+iy)(2ixy-2y^{2})=0\\
	&amp; 4x^{2}(x+iy)+4i(x+iy)(ixy-y^{2})=0\\
	&amp; (x+iy)(x^{2}-xy-iy^{2})=0\\
	\end{aligned}\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[x+iy=0,\]</div>

<div class="exercise-equation">\[y=x^{2}.\]</div>
<p> Hence the remaining solutions are </p>
<div class="exercise-equation">\[z_{1}=0,\]</div>

<div class="exercise-equation">\[z_{2}=x+ix^{2} \qquad x \in \mathbb{R}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-20">Exercise 20</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 1576. -->
<p>Solve the equation. </p>
<div class="exercise-equation">\[Re(z^{5}\bar{z}-z^{4})=0\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\begin{aligned}
	&amp; Re[z^{4}(z\bar{z}-1)]=0,\\
	&amp; Re[z^{4}(|z|^{2}-1)]=0,\\
	&amp; (|z|^{2}-1) Re(z^{4})=0.
	\end{aligned}\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[|z|=1\]</div>
<p> or </p>
<div class="exercise-equation">\[Re(z^{4})=0.\]</div>
<p> The first equation describes all points of the unit circle centred at the origin. For the other factor, solve </p>
<div class="exercise-equation">\[\rho^{4}\cos(4 \gamma)=0.\]</div>
<p> Setting each factor equal to zero gives </p>
<div class="exercise-equation">\[\rho=0,\]</div>

<div class="exercise-equation">\[\cos(4\gamma)=0.\]</div>
<p> The first condition gives \(z=0\). The second condition gives </p>
<div class="exercise-equation">\[4\gamma=\frac{\pi}{2}+k \pi, k \in \mathbb{Z}\]</div>

<div class="exercise-equation">\[\gamma=\frac{\pi}{8}+\frac{k \pi}{4}.\]</div>
<p> Hence the solution set is </p>
<div class="exercise-equation">\[z= \rho \left[ \cos\biggl(\frac{\pi}{8}+\frac{k \pi}{4} \biggl)+i \sin\biggl(\frac{\pi}{8}+\frac{k \pi}{4}\biggl) \right].\]</div>

</div>
{% endraw %}

---

<div class="content-box">

## Related Algebra Topics

Complex numbers connect algebraic equations with geometry, trigonometry, and exponential representations.

[**← Back to Algebra**]({{ "/mathematics/algebra/" | relative_url }})

</div>