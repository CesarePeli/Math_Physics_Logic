---
layout: default
area: mathematics
topic: calculus
level: university
content_type: solved-exercises
background_image: "/images/limiti.png"
permalink: /mathematics/calculus/mathematical-induction/
title: "Mathematical Induction: Proofs and Original Exercises"
description: "Induction, Peano\u2019s axiom, well-ordering, Bernoulli\u2019s inequality and a finite-sum identity."
date: 2026-10-10
last_modified_at: 2026-12-06
---


<div class="content-box">

# Mathematical Induction: Proofs and Original Exercises

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini, Eserciziario 2.1. The original exercises and source theory are presented here in English for Logic & Motion.*

</div>


<div class="content-box">

## The Principle of Induction

> “Theories come and go, but examples stay forever.” — I. M. Gelfand, as quoted in the exercise book.

Let n₀ be an integer and Pₙ a predicate defined for integers n≥n₀. If the base case holds and every valid case implies the next, then all cases hold:
$$
P_{n_0},\qquad \forall n\ge n_0:\ P_n\Rightarrow P_{n+1}
\quad\Longrightarrow\quad\forall n\ge n_0:\ P_n.
$$
When the starting index is zero, this is Peano's fifth axiom: a subset F of the natural numbers that contains zero and contains the successor of each of its elements contains every natural number. Alternatively, induction follows from well-ordering: every nonempty subset of the natural numbers has a least element. A least counterexample cannot be the base case, and its predecessor would imply it, giving a contradiction.

</div>

<div class="content-box">

### Exercise 1

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 102. -->

Prove:

$$
2^n\le(n+1)!\quad(n\ge0)
$$


**Solution.**

The base case is 1≤1. Assume 2ⁿ≤(n+1)!. Since n≥0 implies 2≤n+2,
$$
2^{n+1}=2\cdot2^n\le2(n+1)!\le(n+2)(n+1)!=(n+2)!.
$$
This proves the induction step.

**Final result**

$$
2^n\le(n+1)!\quad(n\ge0)
$$

</div>

<div class="content-box">

### Exercise 2

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 117. -->

Prove:

$$
(1+a)^n\ge1+na\quad(n\ge0,\ a\ge-1)
$$


**Solution.**

For n=0 both sides are 1. Since 1+a≥0, multiplication preserves the induction hypothesis:
$$
(1+a)^{n+1}\ge(1+na)(1+a)=1+(n+1)a+na^2\ge1+(n+1)a.
$$
The term na² is nonnegative. This also treats the endpoint a=−1 (the zeroth power is interpreted as 1).

**Final result**

$$
(1+a)^n\ge1+na\quad(n\ge0,\ a\ge-1)
$$

</div>

<div class="content-box">

### Exercise 3

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 147. -->

Prove:

$$
\sum_{k=0}^n k=\frac{n(n+1)}2\quad(n\ge0)
$$


**Solution.**

For n=0 both sides vanish. Assume the identity through n, and add the next summand:
$$
\sum_{k=0}^{n+1}k=\frac{n(n+1)}2+(n+1)=\frac{(n+1)(n+2)}2.
$$
The expression on the right is exactly the claimed formula with n replaced by n+1.

**Final result**

$$
\sum_{k=0}^n k=\frac{n(n+1)}2\quad(n\ge0)
$$

</div>


<div class="content-box">

### Exercise 4

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 132. -->

Solve the following exercise:

$$
\label{3}
		3^{n} \geq 2^{n+1} \qquad \forall n \geq 2.
$$


**Solution.**

For n=2, 9≥8. Assume 3ⁿ≥2ⁿ⁺¹. Multiplying by 3 and using 3≥2 proves the next case:
$$3^{n+1}\ge3\cdot2^{n+1}\ge2^{n+2}.$$
Both the base and induction step hold.

**Final result**

$$
3^n\ge2^{n+1}\quad\forall n\ge2
$$

</div>

<div class="content-box">

### Exercise 5

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 161. -->

Solve the following exercise:

$$
\label{5}
		\sum_{k=1}^{n}k^{2}=\frac{n(n+1)(2n+1)}{6} \qquad n \geq 1.
$$


**Solution.**

The base case n=1 gives 1=1. Add (n+1)² to the induction hypothesis:
$$\sum_{k=1}^{n+1}k^2=\frac{n(n+1)(2n+1)}6+(n+1)^2.$$
Factor (n+1) and combine the remaining terms:
$$\frac{(n+1)[2n^2+7n+6]}6=\frac{(n+1)(n+2)(2n+3)}6.$$
This is precisely the asserted formula at n+1.

**Final result**

$$
\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}6\quad(n\ge1)
$$

</div>

<div class="content-box">

### Exercise 6

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 178. -->

Solve the following exercise:

$$
\label{6}
		\sum_{k=1}^{n}k^{3}=\biggl(\sum_{k=1}^{n} k \biggl)^{2} \qquad n \geq 1
$$


**Solution.**

For n=1 both sides equal one. Using the finite-sum identity established earlier, assume the sum of cubes through n equals n²(n+1)²/4. Then
$$\sum_{k=1}^{n+1}k^3=\frac{n^2(n+1)^2}4+(n+1)^3=\frac{(n+1)^2(n^2+4n+4)}4=\frac{(n+1)^2(n+2)^2}4.$$
The final expression is the square of the sum of the first n+1 integers.

**Final result**

$$
\sum_{k=1}^n k^3=\left(\frac{n(n+1)}2\right)^2\quad(n\ge1)
$$

</div>

<div class="content-box">

### Exercise 7

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 225. -->

Prove that the following expression is divisible by 9 for every integer n≥1:

$$
\label{8}
		4^{n}+15n-1 \qquad \forall n\geq 1,
$$


**Solution.**

For n=1 the expression is 4+15−1=18, divisible by 9. Write Aₙ=4ⁿ+15n−1. The difference needed in the induction step is
$$A_{n+1}-4A_n=4^{n+1}+15n+14-4(4^n+15n-1)=18-45n=9(2-5n).$$
If 9 divides Aₙ, it divides 4Aₙ and this difference; therefore it divides Aₙ₊₁.

**Final result**

$$
9\mid(4^n+15n-1)\quad\forall n\ge1
$$

</div>

<div class="content-box">

### Exercise 8

<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 242. -->

Solve the following exercise:

$$
\label{9}
		\sum_{k=1}^{n}(2k-1)=n^{2} \qquad  \forall n\geq 1.
$$


**Solution.**

For n=1 the sum is 1=1². Assume the sum through n is n². The next odd summand is 2(n+1)−1=2n+1, hence
$$\sum_{k=1}^{n+1}(2k-1)=n^2+2n+1=(n+1)^2.$$
This completes the induction.

**Final result**

$$
\sum_{k=1}^n(2k-1)=n^2\quad\forall n\ge1
$$

</div>

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-9">Exercise 9</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 194. -->
<p>Find the natural numbers n for which the inequality holds. </p>
<div class="exercise-equation">\[2^{n} &gt; n^{2}.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated inequality. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[2^{n+1}=2^{n}2 &gt; (n+1)^{2}.\]</div>
<p> To justify the last inequality, observe that </p>
<div class="exercise-equation">\[2n^{2} &gt; n^{2}+1+2n,\]</div>

<div class="exercise-equation">\[n^{2}-2n-1 &gt; 0\]</div>
<p> The solution set is </p>
<div class="exercise-equation">\[n &lt; 1- \sqrt{2}  \quad  \vee \quad n &gt; 1+\sqrt{2}.\]</div>
<p> The first interval is excluded by the restriction on n. Under the same restriction, </p>
<div class="exercise-equation">\[n &gt; 1+\sqrt{2}.\]</div>
<p> Hence \(n \geq 3\). Direct substitution rules out 2, 3 and 4 and verifies 0 and 1. At n = 5, we have 32 &gt; 25, which starts the induction for all larger n. Thus the inequality holds for \(n=0,1\) and \(\forall n \geq 5.\)</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-10">Exercise 10</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 257. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\frac{1}{6}+\frac{1}{24}+\frac{1}{60}+...+\frac{1}{n(n+1)(n+2)}=\frac{n(n+3)}{4(n+1)(n+2)} \quad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. For n = 1, </p>
<div class="exercise-equation">\[\frac{1}{2 \cdot 3}=\frac{4}{4\cdot 2 \cdot 3}\]</div>
<p> Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Apply the induction hypothesis and simplify. </p>
<div class="exercise-equation">\[\begin{aligned}
	\sum_{k=1}^{n+1}\frac{1}{n(n+1)(n+2)}=&amp;\sum_{k=1}^{n}\frac{1}{n(n+1)(n+2)}+\frac{1}{(n+1)(n+2)(n+3)}\\
	=&amp;\frac{n(n+3)}{4(n+1)(n+2)}+\frac{1}{(n+1)(n+2)(n+3)}\\
	=&amp;\frac{n(n+3)^{2}+4}{4(n+1)(n+2)(n+3)}\\
	=&amp;\frac{n^{3}+6n^{2}+9n+4}{4(n+1)(n+2)(n+3)}\\
	=&amp;\frac{(n+1)(n+4)(n+1)}{4(n+1)(n+2)(n+3)}\\
	=&amp;\frac{(n+4)(n+1)}{4(n+2)(n+3)}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-11">Exercise 11</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 278. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[2^{n}+4^{n} \leq 5^{n} \qquad \forall n\geq 2.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the inequality. Base case. Substitution verifies p(2). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Use the induction hypothesis and the laws of exponents. </p>
<div class="exercise-equation">\[2^{n+1}+4^{n+1}\leq 2^{n+2}+4^{n+1}=4(2^{n}+4^{n}) \leq 4 \cdot 5^{n} \leq 5^{n} \cdot 5.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-12">Exercise 12</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 293. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\log(n) \leq n  \qquad  \forall n\geq 1\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the assertion. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\log(n+1)=\log\biggl[n\biggl(1+\frac{1}{n}\biggl)\biggl]=\log(n)+\log\biggl(1+\frac{1}{n}\biggl)\leq n + \log\biggl(1+\frac{1}{n}\biggl)\leq n+1.\]</div>
<p> The last inequality follows because \(1+\frac{1}{n} \leq 2 \leq e\) hence \(\log\biggl(1+\frac{1}{n}\biggl)\leq 1\).</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-13">Exercise 13</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 309. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[1-2^{2}+3^{2}+...+(-1)^{n-1}\cdot n^{2}=(-1)^{n-1}\frac{n(n+1)}{2}, \qquad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Apply the induction hypothesis and simplify. </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp;1-2^{2}+3^{2}+...+(-1)^{n-1}\cdot n^{2}+(-1)^{n}(n+1)^{2}=(-1)^{n-1}\cdot \frac{n(n+1)}{2}+(-1)^{n}(n+1)^{2}\\
	=&amp;(-1)^{n}(n+1)\biggl(-\frac{n}{2}+n+1\biggl)=(-1)^{n}(n+1)\biggl(\frac{2n+2-n}{2}\biggl)=(-1)^{n}\frac{(n+1)(n+2)}{2}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-14">Exercise 14</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 326. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[(2n)! \geq (n!)^{2}, \qquad \forall n \geq 0.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated inequality. Base case. Substitution verifies p(0). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Apply the induction hypothesis and the factorial recurrence. </p>
<div class="exercise-equation">\[\begin{aligned} [2(n+1)]!=&amp; (2n+2)!= (2n+2)(2n+1)(2n)! \geq (n!)^{2}(2n+1)(2n+2)\\
	\geq&amp; (n!)^{2}(n+2)(n+1) \geq (n!)^{2}(n+1)^{2}=[(n+1)!]^{2}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-15">Exercise 15</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 342. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[[(n+1)!]^{n} \leq \prod_{k=1}^{n}(2k)!, \qquad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated inequality. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\begin{aligned}
	[(n+2)!] ^{n+1}=&amp; (n+2)^{n+1}[(n+1)!]^{n+1}=(n+2)^{n+1}(n+1)![(n+1)!]^{n}\\
	\leq&amp; (n+2)^{n+1} (n+1)! \prod_{k=1}^{n}(2k)!\\
	=&amp;(n+2)^{n} (n+2)(n+1)! \prod_{k=1}^{n}(2k)!\\
	=&amp;(n+2)^{n}(n+2)!\prod_{k=1}^{n}(2k)!.
	\end{aligned}\]</div>
<p> It suffices to prove </p>
<div class="exercise-equation">\[(n+2)^{n}(n+2)! \leq (2n+2)!,\]</div>
<p> Dividing both sides by \((2n+2)!\) gives </p>
<div class="exercise-equation">\[\frac{n+2}{2n+2}\cdot\frac{n+2}{2n+1}\cdot...\cdot\frac{n+2}{n+3} \leq 1.\]</div>
<p> Each of the n factors on the left is less than one.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-16">Exercise 16</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 370. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\sum_{k=1}^{n} (2k)=n(n+1),\qquad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\sum_{k=1}^{n+1}(2k)=\sum_{k=1}^{n}(2k)+2(n+1)=n(n+1)+2(n+1)=(n+1)(n+2).\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-17">Exercise 17</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 385. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[14^{n}-13n+12 \qquad \forall n \geq 1,\]</div>
<p> is divisible by 13.</p>
<p><strong>Solution.</strong></p>
<p>Write p(n) for the divisibility assertion. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). </p>
<div class="exercise-equation">\[\begin{aligned}  14^{n+1}-13(n+1)+12=&amp; 14^{n}\cdot 14-13n -13+12\\
	=&amp; 14^{n}\cdot 14 -14^{n}+14^{n}-13n-13+12\\
	=&amp;14^{n}-13n+12+14^{n}\cdot 13-13.
	\end{aligned}\]</div>
<p> The claim follows from the induction hypothesis and the fact that \(14^{n}\cdot 13-13\) is divisible by 13.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-18">Exercise 18</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 404. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\cos(n \pi)=(-1)^{n}, \qquad \forall n \in \mathbb{N}.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Use the induction hypothesis. </p>
<div class="exercise-equation">\[\cos[(n+1)\pi]=\cos(n\pi+\pi)=-\cos(n \pi)=-(-1)^{n}=(-1)^{n+1}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-19">Exercise 19</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 420. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\sum_{k=0}^{n} 2^{k}=2^{n+1}-1 \qquad \forall n \in \mathbb{N}\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\sum_{k=0}^{n+1} 2^{k}=\sum_{k=0}^{n} 2^{k}+2^{n+1}=2^{n+1}-1+2^{n+1}=2\cdot 2^{n+1}-1=2^{n+2}-1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-20">Exercise 20</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 476. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[1^{2}+3^{2}+5^{2}+...+(2n-1)^{2}=\frac{n(4n^{2}-1)}{3} \qquad \forall n \geq 1\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Apply the induction hypothesis and simplify. </p>
<div class="exercise-equation">\[\begin{aligned} &amp; 1^{2}+3^{2}+5^{2}+...+(2n-1)^{2}+(2n+1)^{2}=\frac{n(4n^{2}-1)}{3}+(2n+1)^{2}\\
	=&amp; \frac{n(2n-1)(2n+1)}{3}+(2n+1)^2=\\
	&amp; (2n+1)\left[\frac{n(2n-1)}{3}+2n+1\right]\\
	=&amp;(2n+1)\,\frac{2n^2+5n+3}{3}=\\
	&amp;=(n+1)\,\frac{(2n+1)(2n+3)}{3}=\frac{(n+1)[4(n+1)^{2}-1]}{3}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-21">Exercise 21</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 495. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\sum_{k=1}^{n} k \cdot k!=(n+1)!-1, \qquad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\begin{aligned}
	\sum_{k=1}^{n+1}k \cdot k!=&amp; \sum_{k=1}^{n} k \cdot k!+(n+1)\cdot (n+1)!=(n+1)!-1+(n+1)\cdot (n+1)!\\
	=&amp; (n+1)!(1+n+1)-1=(n+1)!(n+2)-1=(n+2)!-1.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-22">Exercise 22</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 512. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[1\cdot 3 \cdot 5\cdot...\cdot(2n+1)=\frac{(2n+1)!}{2^{n}n!}, \qquad \forall n \geq 0.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(0). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Use the induction hypothesis and multiply by \((2n+2)\): </p>
<div class="exercise-equation">\[\begin{aligned}
	&amp; 1\cdot 3 \cdot 5\cdot...\cdot(2n+1)\cdot(2n+3)=\frac{(2n+1)!}{2^{n}n!}\cdot(2n+3)\\
	=&amp; \frac{(2n+1)!(2n+3)(2n+2)}{2^{n}\cdot n! (2n+2)}\\
	=&amp;\frac{(2n+3)!}{2^{n+1}\cdot n! \cdot (n+1)}\\
	=&amp;\frac{(2n+3)!}{2^{n+1} \cdot (n+1)!}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-23">Exercise 23</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 531. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\sum_{k=1}^{n}\frac{k}{2^{k}}=2-\frac{n+2}{2^{n}}, \qquad \forall n \geq 2.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(2). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\begin{aligned}
	\sum_{k=1}^{n+1}\frac{k}{2^{k}}=&amp; \sum_{k=1}^{n}\frac{k}{2^{k}}+\frac{n+1}{2^{n+1}}=2-\frac{n+2}{2^{n}}+\frac{n+1}{2^{n+1}}\\
	=&amp; 2+\frac{(-2n-4+n+1)}{2^{n+1}}=2-\frac{n+3}{2^{n+1}}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-24">Exercise 24</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 548. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[5^{n} \geq \frac{n^{n}}{n!}+4^{n}, \qquad \forall n \geq 1.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated inequality. Base case. Substitution verifies p(1). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[5^{n+1}=5^{n}\cdot 5 \geq \biggl(\frac{n^{n}}{n!}+4^{n}\biggl) \cdot 5=\frac{5 \cdot n^{n}}{n!}+5 \cdot 4^{n}\geq \frac{(n+1)^{n}}{n!}+4^{n+1}\cdot.\]</div>
<p> To verify the last bound, note that \(5n^{n} \geq (n+1)^{n}.\) </p>
<div class="exercise-equation">\[5\biggl(\frac{n}{n+1} \biggl)^{n} \geq 1\]</div>

<div class="exercise-equation">\[\frac{1}{5}\biggl(1+\frac{1}{n}\biggl)^{n} \leq 1.\]</div>
<p> the sequence \(\left \{ \left(1+\frac{1}{n}\right)^n \right \}_{n \in \mathbb{N}}\) increases and satisfies the bounds </p>
<div class="exercise-equation">\[2 \leq  \left(1+\frac{1}{n}\right)^n \leq e, \quad \forall n \geq 1.\]</div>
<p> Therefore </p>
<div class="exercise-equation">\[\frac{1}{5}\biggl(1+\frac{1}{n}\biggl)^{n} \leq  \frac{e}{5} \leq 1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-25">Exercise 25</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 574. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[\sum_{k=1}^{n}\frac{1}{k}\cdot \frac{1}{k+1}=\frac{n}{n+1}, \qquad \forall n \geq 2.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated identity. Base case. Substitution verifies p(2). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1) by the induction hypothesis. </p>
<div class="exercise-equation">\[\begin{aligned}
	\sum_{k=1}^{n+1}\frac{1}{k} \cdot \frac{1}{k+1}=&amp;\sum_{k=1}^{n}\frac{1}{k}\cdot \frac{1}{k+1}+\frac{1}{(n+1)(n+2)}=\frac{n}{n+1}+\frac{1}{(n+1)(n+2)}\\
	=&amp;\frac{n(n+2)+1}{(n+1)(n+2)}=\frac{n^{2}+2n+1}{(n+1)(n+2)}=\frac{(n+1)^{2}}{(n+1)(n+2)}=\frac{n+1}{n+2}.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-26">Exercise 26</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 591. -->
<p>Prove the following assertion. </p>
<div class="exercise-equation">\[n^{n} \geq 2^{n} \cdot n!, \qquad \forall n \geq 6.\]</div>

<p><strong>Solution.</strong></p>
<p>Write p(n) for the stated inequality. Base case. Substitution verifies p(6). Induction step. We show that p(n) \(\Longrightarrow\) p(n+1). Bernoulli’s inequality with increment 1/n gives (1+1/n)ⁿ ≥ 2. </p>
<div class="exercise-equation">\[(n+1)^{n+1}=(n+1)^{n}(n+1)=n^{n}\biggl(1+\frac{1}{n}\biggl)^{n}(n+1) \geq n^n \cdot 2 \cdot (n+1).\]</div>
<p> The induction hypothesis now gives </p>
<div class="exercise-equation">\[n^n \cdot 2 \cdot (n+1) \geq 2^n \cdot n! \cdot 2(n+1)=2^{n+1}(n+1)!\]</div>

</div>
{% endraw %}
<div class="content-box">

[**Back to Calculus →**]({{ "/mathematics/calculus/" | relative_url }})

</div>
