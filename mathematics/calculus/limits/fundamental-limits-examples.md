---
layout: default
last_modified_at: 2026-12-06
date: 2026-10-10
original_date: 2025-04-15
title: "Notable Limits in Calculus — 14 Solved Examples"
author: "Professor Antonino De Martino and Dr. Luana Manfredini"
permalink: /mathematics/calculus/limits/fundamental-limits-examples/
redirect_from:
  - /university/solved-exercises/fundamental-limits-examples/
  - /university/math/calculus-1/notable-limits/
background_image: "/images/exercises.png"
description: "Notable and remarkable limits: key formulas and 14 solved examples using rationalization, substitutions, logarithms and parameters."
featured: true
area: mathematics
topic: calculus
subtopic: limits
level: university
content_type: solved-exercises
---



<div class="content-box">

# Notable Limits in Calculus: 14 Solved Examples

*Exercise editors and source: Prof. Antonino De Martino and Dr. Luana Manfredini, Eserciziario 2.1. The original exercises and source theory are presented here in English for Logic & Motion.*

## Notable and Remarkable Limits in Calculus

### Fundamental Limit Formulas

The following formulas use natural logarithms and trigonometric arguments measured in radians:

$$
\lim_{x\to 0} \frac{\sin x}{x} = 1,
\quad
\lim_{x\to \infty} \frac{\sin x}{x} = 0,
\quad
\lim_{x\to 0} \frac{\log(1+x)}{x} = 1,
$$

$$
\lim_{x\to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2},
\quad
\lim_{x\to \pm\infty} \left(1 + \frac{1}{x}\right)^x = e,
\quad
\lim_{x\to 0} (1+x)^{1/x} = e,
$$

$$
\lim_{x\to 0} \frac{e^x - 1}{x} = 1,
\quad
\lim_{x\to 0} \frac{\tan x}{x} = 1,
\quad
\lim_{x\to 0} \frac{\arcsin x}{x} = 1,
\quad
\lim_{x\to 0} \frac{\arctan x}{x} = 1.
$$

</div>

<div class="content-box">

### Key Theorems

#### Theorem: Non-Existence via Sequences

Let c be an accumulation point of the domain. If two sequences aₙ → c and bₙ → c lie in that domain, satisfy aₙ ≠ c and bₙ ≠ c for every n, and have existing but distinct image limits:

$$
\lim_{n \to \infty} f(a_n) \ne \lim_{n \to \infty} f(b_n),
$$

then

$$
\lim_{x \to c} f(x)
$$

does not exist.

#### Theorem: Squeeze Theorem

If f(x) ≤ g(x) ≤ h(x) near x = c, and:

$$
\lim_{x \to c} f(x) = \lim_{x \to c} h(x) = L,
$$

then:

$$
\lim_{x \to c} g(x) = L.
$$

</div>

<div class="content-box">

## Step-by-Step Solutions

</div>

<div class="content-box">

### Exercise 1

$$
\lim_{x \to +\infty} \left( \sqrt{x^2 + x + 1} - \sqrt{x^2 - x + 1} \right)
$$

**Solution.**

We multiply and divide by the conjugate expression:

$$
\begin{aligned}
\lim_{x \to +\infty} 
&\left( \sqrt{x^2 + x + 1} - \sqrt{x^2 - x + 1} \right) \\
&= \lim_{x \to +\infty} 
\frac{(x^2 + x + 1) - (x^2 - x + 1)}
{\sqrt{x^2 + x + 1} + \sqrt{x^2 - x + 1}} \\
&= \lim_{x \to +\infty} 
\frac{2x}
{\sqrt{x^2 + x + 1} + \sqrt{x^2 - x + 1}} \\
&= \lim_{x \to +\infty} 
\frac{2x}
{x \left(
\sqrt{1 + \frac{1}{x} + \frac{1}{x^2}}
+
\sqrt{1 - \frac{1}{x} + \frac{1}{x^2}}
\right)} \\
&= \frac{2}{1+1}.
\end{aligned}
$$

**Final result**

$$
1
$$


</div>

<div class="content-box">

### Exercise 2

$$
\lim_{x \to \infty} x \cdot \log\left( \frac{x + 4}{x + 5} \right)
$$

**Solution.**

We rewrite the logarithmic expression:

$$
\lim_{x \to \infty}
x \cdot \log\left( 1 - \frac{1}{x + 5} \right).
$$

Let:

$$
t = -\frac{1}{x+5}.
$$

Then:

$$
x = \frac{-1-5t}{t}.
$$

Therefore:

$$
\lim_{t \to 0}
\frac{-1-5t}{t}\log(1+t).
$$

Using the fundamental limit:

$$
\lim_{t\to0}\frac{\log(1+t)}{t}=1,
$$

we obtain:

$$
\lim_{t \to 0}
(-1-5t)\frac{\log(1+t)}{t}
=
-1.
$$

**Final result**

$$
-1
$$


</div>

<div class="content-box">

### Exercise 3

$$
\lim_{x \to +\infty}
\left( \frac{2x + 9}{2x + 1} \right)^x
$$

**Solution.**

We write:

$$
\left( \frac{2x + 9}{2x + 1} \right)^x
=
\left( 1 + \frac{8}{2x + 1} \right)^x.
$$

Let:

$$
t = \frac{8}{2x+1}.
$$

Then:

$$
x = \frac{4}{t}-\frac{1}{2}.
$$

Therefore:

$$
(1+t)^{\frac{4}{t}-\frac{1}{2}}
=
\frac{(1+t)^{4/t}}{(1+t)^{1/2}}.
$$

Using:

$$
\lim_{t\to0}(1+t)^{1/t}=e,
$$

we obtain:

$$
\frac{e^4}{1}=e^4.
$$

**Final result**

$$
e^4
$$


</div>

<div class="content-box">

### Exercise 4

$$
\lim_{x \to +\infty}
x \cdot \log\left( \frac{x^2 + 1}{x^2 + x} \right)
$$

**Solution.**

We simplify the ratio:

$$
\frac{x^2 + 1}{x^2 + x}
=
\frac{1 + \frac{1}{x^2}}
{1 + \frac{1}{x}}.
$$

Let:

$$
t = \frac{1}{x}.
$$

Then:

$$
x = \frac{1}{t}.
$$

Therefore:

$$
\lim_{t \to 0}
\frac{1}{t}
\log\left(
\frac{1+t^2}{1+t}
\right).
$$

Using the logarithm of a quotient:

$$
\lim_{t \to 0}
\left(
\frac{\log(1+t^2)}{t}
-
\frac{\log(1+t)}{t}
\right).
$$

For the first term:

$$
\frac{\log(1+t^2)}{t}
=
t\frac{\log(1+t^2)}{t^2}
\to 0.
$$

For the second:

$$
\frac{\log(1+t)}{t}\to1.
$$

Hence:

$$
0-1=-1.
$$

**Final result**

$$
-1
$$


</div>

<div class="content-box">

### Exercise 5

$$
\lim_{x \to +\infty}
\frac{\log(x^3 + 1)}{x}
$$

**Solution.**

We use the identity:

$$
\log(x^3 + 1)
=
\log\left(
x^3
\left(
1 + \frac{1}{x^3}
\right)
\right).
$$

Therefore:

$$
\log(x^3+1)
=
3\log x
+
\log\left(
1+\frac{1}{x^3}
\right).
$$

Hence:

$$
\frac{\log(x^3+1)}{x}
=
\frac{3\log x}{x}
+
\frac{
\log\left(1+\frac{1}{x^3}\right)
}{x}.
$$

Both terms tend to zero:

$$
\frac{3\log x}{x}\to0,
$$

and

$$
\frac{
\log\left(1+\frac{1}{x^3}\right)
}{x}\to0.
$$

**Final result**

$$
0
$$


</div>

<div class="content-box">

### Exercise 6

$$
\lim_{x \to +\infty}
\frac{\sin x - x}
{\cos x + \sqrt{1 + x^2}}
$$

**Solution.**

We divide numerator and denominator by x:

$$
\frac{
\frac{\sin x}{x}-1
}{
\frac{\cos x}{x}
+
\sqrt{1+\frac{1}{x^2}}
}.
$$

As x → +∞:

$$
\frac{\sin x}{x}\to0,
\qquad
\frac{\cos x}{x}\to0,
$$

and:

$$
\sqrt{1+\frac{1}{x^2}}\to1.
$$

Therefore:

$$
\frac{0-1}{0+1}=-1.
$$

**Final result**

$$
-1
$$


</div>

<div class="content-box">

### Exercise 7

$$
\lim_{x \to +\infty}
\sin x
\left[
\log(\sqrt{x}+1)
-
\log(\sqrt{x+1})
\right]
$$

**Solution.**

We use the logarithm of a quotient:

$$
\log(\sqrt{x}+1)
-
\log(\sqrt{x+1})
=
\log\left(
\frac{\sqrt{x}+1}{\sqrt{x+1}}
\right).
$$

Now:

$$
\frac{\sqrt{x}+1}{\sqrt{x+1}}
=
\frac{
\sqrt{x}
\left(
1+\frac{1}{\sqrt{x}}
\right)
}{
\sqrt{x}
\sqrt{
1+\frac{1}{x}
}
}.
$$

Thus:

$$
\frac{\sqrt{x}+1}{\sqrt{x+1}}
=
\frac{
1+\frac{1}{\sqrt{x}}
}{
\sqrt{
1+\frac{1}{x}
}
}.
$$

As x → +∞, the ratio tends to 1, so:

$$
\log\left(
\frac{\sqrt{x}+1}{\sqrt{x+1}}
\right)
\to0.
$$

Since sin x is bounded, the product tends to zero.

**Final result**

$$
0
$$


</div>

<div class="content-box">

### Exercise 8

$$
\lim_{x \to +\infty}
\left(
\frac{x+3}{x-1}
\right)^{x+1}
$$

**Solution.**

We rewrite:

$$
\frac{x+3}{x-1}
=
1+\frac{4}{x-1}.
$$

Therefore:

$$
\left(
1+\frac{4}{x-1}
\right)^{x+1}.
$$

Let:

$$
y=\frac{4}{x-1}.
$$

Then:

$$
x=1+\frac{4}{y},
$$

and hence:

$$
x+1=2+\frac{4}{y}.
$$

Therefore:

$$
(1+y)^{2+\frac{4}{y}}
=
(1+y)^2
\left(
(1+y)^{1/y}
\right)^4.
$$

As y → 0:

$$
(1+y)^2\to1,
$$

while:

$$
(1+y)^{1/y}\to e.
$$

Hence:

$$
1\cdot e^4=e^4.
$$

**Final result**

$$
e^4
$$


</div>

<div class="content-box">

### Exercise 9

$$
\lim_{x \to 0^+}
x^{\frac{1}{\log(3x)}}
$$

**Solution.**

Let:

$$
y=\frac{1}{\log(3x)}.
$$

As x → 0⁺, we have:

$$
\log(3x)\to-\infty,
$$

so:

$$
y\to0^-.
$$

From the definition of y:

$$
\log(3x)=\frac{1}{y}.
$$

Therefore:

$$
3x=e^{1/y},
$$

and:

$$
x=\frac{e^{1/y}}{3}.
$$

The original expression becomes:

$$
x^y
=
\left(
\frac{e^{1/y}}{3}
\right)^y.
$$

Hence:

$$
x^y
=
\frac{
e^{(1/y)y}
}{
3^y
}.
$$

Therefore:

$$
x^y
=
\frac{e}{3^y}.
$$

As y → 0⁻:

$$
3^y\to1.
$$

Thus:

$$
\frac{e}{3^y}\to e.
$$

**Final result**

$$
e
$$


</div>

<div class="content-box">

### Exercise 10

$$
\lim_{x \to 0}
\frac{e^x-e^{-x}}{x}
$$

**Solution.**

We split the expression:

$$
\frac{e^x-e^{-x}}{x}
=
\frac{e^x-1}{x}
+
\frac{1-e^{-x}}{x}.
$$

The second term can be rewritten as:

$$
\frac{1-e^{-x}}{x}
=
\frac{e^{-x}-1}{-x}.
$$

Therefore:

$$
\frac{e^x-e^{-x}}{x}
=
\frac{e^x-1}{x}
+
\frac{e^{-x}-1}{-x}.
$$

Using the fundamental limits:

$$
\lim_{x \to 0}
\frac{e^x-1}{x}
=
1,
$$

and:

$$
\lim_{x \to 0}
\frac{e^{-x}-1}{-x}
=
1,
$$

we obtain:

$$
1+1=2.
$$

**Final result**

$$
2
$$


</div>


<div class="content-box">

## Further Notable Limits

These additional exercises and their solutions are translated from *Eserciziario 2.1* by Antonino De Martino and Luana Manfredini. No new exercise statements have been introduced.

</div>

<div class="content-box">

### Exercise 11 — Rationalization and a cosine limit

$$
\lim_{x\to0}\frac{\sqrt{1+x+x^2}-\sqrt{1+x}}{1-\cos(2x)}.
$$

**Solution.**

Multiply numerator and denominator by the conjugate:

$$
\frac{(\sqrt{1+x+x^2}-\sqrt{1+x})(\sqrt{1+x+x^2}+\sqrt{1+x})}
{(1-\cos(2x))(\sqrt{1+x+x^2}+\sqrt{1+x})}
$$

$$
=\frac{1+x+x^2-1-x}{(1-\cos(2x))(\sqrt{1+x+x^2}+\sqrt{1+x})}
=\frac{x^2}{(1-\cos(2x))(\sqrt{1+x+x^2}+\sqrt{1+x})}.
$$

Normalize the cosine term using its argument 2x:

$$
\frac{x^2/(4x^2)}{[(1-\cos(2x))/(4x^2)](\sqrt{1+x+x^2}+\sqrt{1+x})}
\longrightarrow\frac{1/4}{(1/2)\cdot2}.
$$

**Final Result**

$$
\frac14
$$

</div>

<div class="content-box">

### Exercise 12 — A logarithmic limit at x = 1

$$
\lim_{x\to1}\frac{\log x}{x^3-1}.
$$

**Solution.**

Set y = x³−1, so that x is the cube root of 1+y. The logarithm becomes:

$$
\log x=\frac13\log(1+y).
$$

The notable logarithmic limit gives:

$$
\lim_{y\to0}\frac{(1/3)\log(1+y)}y=\frac13.
$$

**Final Result**

$$
\frac13
$$

</div>

<div class="content-box">

### Exercise 13 — A power with a parameter

$$
\lim_{x\to0}\frac{(1+x)^\alpha-1}{x},\qquad\alpha>0.
$$

**Solution.**

Multiply and divide by log(1+x):

$$
\frac{(1+x)^\alpha-1}{x}
=\frac{(1+x)^\alpha-1}{\log(1+x)}\frac{\log(1+x)}x.
$$

Set y = (1+x)ᵅ−1. Then:

$$
(1+x)^\alpha=1+y,
\qquad\log(1+x)=\frac{\log(1+y)}\alpha.
$$

Therefore the limit is:

$$
\lim_{y\to0}\alpha\frac y{\log(1+y)}
\cdot\lim_{x\to0}\frac{\log(1+x)}x=\alpha.
$$

**Final Result**

$$
\alpha
$$

</div>

<div class="content-box">

### Exercise 14 — Two parameters and three cases

$$
\lim_{x\to0}\frac{\sin(|x|^\alpha)}{|x|^\beta},\qquad\alpha,\beta>0.
$$

**Solution.**

Multiply and divide by ∣x∣ᵅ:

$$
\frac{\sin(|x|^\alpha)}{|x|^\beta}
=\frac{\sin(|x|^\alpha)}{|x|^\alpha}|x|^{\alpha-\beta}.
$$

The first factor tends to 1 by the sine notable limit. The second factor tends to zero for α > β, equals 1 for α = β, and tends to +∞ for α < β. These exhaust the three possible parameter comparisons.

**Final Result**

$$
\begin{cases}
0,&\alpha>\beta,\\
1,&\alpha=\beta,\\
+\infty,&\alpha<\beta.
\end{cases}
$$

</div>

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-15">Exercise 15</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2317. -->

<div class="exercise-equation">\[\lim_{x\to 1}\frac{\cos (\frac{\pi}{2}x)}{x-1}.\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(y=x-1\), so \(x=y+1\): </p>
<div class="exercise-equation">\[\lim_{y \to 0}\frac{\cos(\frac{\pi}{2}y+\frac{\pi}{2})}{y}=\lim_{y \to 0}-\frac{\sin (\frac{\pi}{2}y)}{y}=\lim_{y \to 0} -\biggl(\frac{\sin(\frac{\pi}{2} y)}{\frac{\pi}{2}y}\biggl)\cdot \frac{\pi}{2}=-\frac{\pi}{2}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-16">Exercise 16</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2337. -->

<div class="exercise-equation">\[\lim_{x\to 2}\frac{1-\cos (\pi x)}{\log (x^{2}+x-5)}.\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(x-2=y\), so \(x=y+2:\) </p>
<div class="exercise-equation">\[\lim_{y \to 0}\frac{1-\cos(\pi y)}{\log(y^{2}+5y+1)}=\lim_{y \to 0}\frac{1-\cos(\pi y)}{\log(y^{2}+5y+1)} \cdot \frac{\pi^{2} y^{2}}{\pi^{2} y^{2}}\cdot \frac{y^{2}+5y}{y^{2}+5y}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0 }\frac{1-\cos(\pi y)}{\pi^{2} y^{2}}\cdot \frac{y^{2}+5y}{\log(y^{2}+5y+1)}\cdot \frac{\pi ^{2}y^{2}}{y(y+5)}=\frac{1}{2}\cdot 1 \cdot 0=0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-17">Exercise 17</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2348. -->

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{\sqrt{x}-1-\sqrt{x-1}}{\sqrt{x^{2}-1}}\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{\sqrt{x}-1-\sqrt{x-1}}{\sqrt{x^{2}-1}}=\lim_{x\to 1^{+}}\frac{\sqrt{x}-1-\sqrt{x-1}}{\sqrt{x-1}\cdot \sqrt{x+1}}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 1^{+}}\frac{\sqrt{x-1}\biggl( \frac{\sqrt{x}-1}{\sqrt{x-1}}-1 \biggl)}{\sqrt{x-1}\sqrt{x+1}}=-\frac{1}{\sqrt{2}}=-\frac{\sqrt{2}}{2}.\]</div>
<p> To justify this step, compute </p>
<div class="exercise-equation">\[\lim_{x \to 1^{+}}\frac{\sqrt{x}-1}{\sqrt{x-1}}.\]</div>

<div class="exercise-equation">\[\lim_{x \to 1^{+}}\frac{\sqrt{x}-1}{\sqrt{x-1}}\cdot \frac{\sqrt{x}+1}{\sqrt{x}+1}=\lim_{x \to 1^{+}}\frac{x-1}{(\sqrt{x-1})(\sqrt{x}+1)}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 1^{+}}\frac{(\sqrt{x-1})^{2}}{(\sqrt{x-1})(\sqrt{x}+1)}=\lim_{x \to 1^{+}}\frac{\sqrt{x-1}}{\sqrt{x}+1}=0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-18">Exercise 18</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2362. -->

<div class="exercise-equation">\[\lim_{x\to +\infty}\biggl(\frac{x^{3}+x^{2}}{x^{3}+3}\biggl)^{x^{2}}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to +\infty}\biggl(\frac{x^{3}+x^{2}}{x^{3}+3}\biggl)^{x^{2}}=\lim_{x\to +\infty}\biggl(1+\frac{x^{2}-3}{x^{3}+3}\biggl)^{x^{2}}= \lim_{x \to +\infty}\biggl(1+\frac{x^{2}-3}{x^{3}+3}\biggl)^{\frac{x^{3}+3}{x^{2}-3}\cdot \frac{(x^{2}-3)}{x^{3}+3}\cdot x^{2}}.\]</div>
<p> Since </p>
<div class="exercise-equation">\[\lim_{x \to +\infty}\biggl(1+\frac{x^{2}-3}{x^{3}+3}\biggl)^{\frac{x^{3}+3}{x^{2}-3}}= e,\]</div>

<div class="exercise-equation">\[\lim_{x \to +\infty}\frac{(x^{2}-3)}{x^{3}+3} \cdot x^{2} = +\infty.\]</div>
<p> we obtain </p>
<div class="exercise-equation">\[\lim_{x\to +\infty}\biggl(\frac{x^{3}+x^{2}}{x^{3}+3}\biggl)^{x^{2}}=+\infty\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-19">Exercise 19</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2376. -->

<div class="exercise-equation">\[\lim_{x\to + \infty}x\log\biggl(\frac{x^{2}+1}{x^{2}+7}\biggl).\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to +\infty}x\log\biggl(\frac{x^{2}+1}{x^{2}+7}\biggl)=\lim_{ x \to +\infty }\log \biggl(1+\frac{(-6)}{x^{2}+7}\biggl)^{x}=\]</div>

<div class="exercise-equation">\[\lim_{x \to +\infty}\log \biggl(1+\frac{(-6)}{x^{2}+7}\biggl)^{\frac{x^{2}+7}{(-6)}\cdot \frac{(-6)}{x^{2}+7}\cdot x}=0\]</div>
<p> Since </p>
<div class="exercise-equation">\[\lim_{x \to +\infty}\log \biggl(1+\frac{(-6)}{x^{2}+7}\biggl)^{\frac{x^{2}+7}{(-6)}} \rightarrow e,\]</div>

<div class="exercise-equation">\[\lim_{x \to +\infty} \frac{-6x}{x^{2}+7} \rightarrow 0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-20">Exercise 20</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2401. -->

<div class="exercise-equation">\[\lim_{x\to -\infty} (\sqrt{4x^{2}-5x-2}+2x).\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to -\infty} \frac{(\sqrt{4x^{2}-5x-2}+2x)((\sqrt{4x^{2}-5x-2}-2x))}{(\sqrt{4x^{2}-5x-2}-2x)}=\lim_{x\to -\infty}\frac{4x^{2}-5x-2-4x^{2}}{-x\sqrt{4-\frac{5}{x}-\frac{2}{x^{2}}}-2x}=\]</div>

<div class="exercise-equation">\[\lim_{x \to -\infty}\frac{-x\biggl(5+\frac{2}{x}\biggl)}{-x\biggl(\sqrt{4-\frac{5}{x}-\frac{2}{x^{2}}}+2 \biggl)}=\frac{5}{4}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-21">Exercise 21</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2411. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sin x  \cdot \log(1+x)}{\sqrt{1+x}-\sqrt{1-x}}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sin x  \cdot \log(1+x)}{\sqrt{1+x}-\sqrt{1-x}}=\lim_{x\to 0}\frac{\sin x  \cdot \log(1+x)(\sqrt{1+x}+\sqrt{1-x})}{(\sqrt{1+x}-\sqrt{1-x}) \cdot (\sqrt{1+x}+\sqrt{1-x})}=\]</div>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sin x  \cdot \log(1+x)(\sqrt{1+x}+\sqrt{1-x})}{1+x-1+x}=\lim_{x \to 0}\frac{\sin x  \cdot \log(1+x)(\sqrt{1+x}+\sqrt{1-x})}{2x}=\]</div>

<div class="exercise-equation">\[\lim_{ x \to 0} \frac{\sin x}{2} \cdot \frac{\log(1+x)}{x}\cdot (\sqrt{1+x}+\sqrt{1-x})=0 \cdot 1 \cdot 2=0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-22">Exercise 22</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2434. -->
<p>Let \(\alpha &gt;0\): </p>
<div class="exercise-equation">\[\lim_{x\to \alpha}\frac{x \sin \alpha -\alpha \sin x}{x-\alpha}.\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(y = x-\alpha\), so \(x=y+\alpha\): </p>
<div class="exercise-equation">\[\lim_{y \to 0}=\frac{(y+\alpha) \sin \alpha -\alpha \sin(y+\alpha)}{y}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0}\frac{y \sin \alpha +\alpha \sin \alpha-\alpha(\sin y \cos \alpha+\cos y \sin \alpha)}{y}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0}\biggl[ \sin \alpha +\alpha \sin \alpha \cdot \frac{(1-\cos y)}{y^{2}} \cdot y-\alpha \cos \alpha \frac{\sin y }{y}  \biggl]=\sin \alpha -\alpha \cos \alpha.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-23">Exercise 23</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2463. -->

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{(x^{3}-6x^{2}+11x-6)(1+\log x)}{(x-1)(\sqrt{x}-\sqrt{x-1})}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\begin{aligned}
		\lim_{x \to 1^{+}}\frac{(x-1)(x-2)(x-3)(1+\log x)}{(x-1)(\sqrt{x}-\sqrt{x-1})}&amp;=&amp; \lim_{x \to 1^{+}}\frac{(x-2)(x-3)(1+\log x)(\sqrt{x}+\sqrt{x-1})}{(\sqrt{x}-\sqrt{x-1}) \cdot (\sqrt{x}+\sqrt{x-1})}\\
		&amp;=&amp;\lim_{x \to 1^{+}} \frac{(x-2)(x-3)(1+\log x)(\sqrt{x}+\sqrt{x-1})}{x-x+1}\\
		&amp;=&amp; \lim_{x \to 1^{+}} (x-2)(x-3)(1+\log x)(\sqrt{x}+\sqrt{x-1})=2.
	\end{aligned}\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-24">Exercise 24</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2477. -->

<div class="exercise-equation">\[\lim_{x\to 0^{+}}\frac{\log(\log (x+1))}{\log x}.\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(\log (x+1)=y\), so \(x=e^{y}-1:\) </p>
<div class="exercise-equation">\[\lim_{y \to 0^{+}} \frac{\log y}{\log(e^{y}-1)}=\lim_{y \to 0^{+}} \frac{\log y}{\log \biggl(\frac{e^{y}-1}{y}\cdot y \biggl)}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0^{+}}\frac{\log(y)}{\log y+\log\biggl( \frac{e^{y}-1}{y} \biggl)}=\lim_{y \to 0^{+}}\frac{\log y}{\log y \biggl( 1+ \biggl(\frac{\log(\frac{e^{y}-1}{y})}{\log y} \biggl)\biggl)}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0^{+}}\frac{1}{1+\frac{\log\biggl( \frac{e^{y}-1}{y} \biggl)}{\log y}}=1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-25">Exercise 25</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2489. -->

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{\sin (\sqrt{x^{2}-1})}{\log (x+3\sqrt{x^{2}-1})}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{\sin (\sqrt{x^{2}-1})}{\log (x+3x\sqrt{1-\frac{1}{x^{2}}})}=\lim_{x\to 1^{+}}\frac{\sin (\sqrt{x^{2}-1})}{\log [x(1+3\sqrt{1-\frac{1}{x^{2}}})]}=\]</div>

<div class="exercise-equation">\[\lim_{x\to 1^{+}}\frac{\sin (\sqrt{x^{2}-1})}{\log (x)+ \log (1+3\sqrt{1-\frac{1}{x^{2}}})}.\]</div>
<p> Set \(y=x-1\), so \(x=y+1\): </p>
<div class="exercise-equation">\[\lim_{y \to 0^{+}}\frac{\sin \sqrt{y^{2}+2y}}{\log (y+1)+\log(1+3 \sqrt{\frac{y^{2}+2y}{y^{2}+2y+1}})}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0^{+}}\frac{\frac{\sin \sqrt{y^{2}+2y}}{\sqrt{y^{2}+2y}}}{\frac{\log(1+y)}{\sqrt{y^{2}+2y}}+\frac{\log(1+3 \sqrt{\frac{y^{2}+2y}{y^{2}+2y+1}})}{\sqrt{y^{2}+2y}}}=\]</div>

<div class="exercise-equation">\[\lim_{y \to 0^{+}} \frac{\frac{\sin \sqrt{y^{2}+2y}}{\sqrt{y^{2}+2y}}}{\frac{\log (1+y)}{y \sqrt{1+\frac{2}{y}}}+\frac{\log(1+\frac{3 \sqrt{y^{2}+2y}}{y+1})}{\frac{3 \sqrt{y^{2}+2y}}{y+1} \cdot \frac{y+1}{3}} }=\frac{1}{0+\frac{1}{\frac{1}{3}}}=\frac{1}{3}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-26">Exercise 26</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2503. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sqrt{x^{3}+x^{2}+4}-2}{1-\cos (3x)}\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sqrt{x^{3}+x^{2}+4}-2}{1-\cos (3x)}\cdot \frac{\sqrt{x^{3}+x^{2}+4}+2}{\sqrt{x^{3}+x^{2}+4}+2}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{x^{3}+x^{2}+4-4}{(1-\cos(3x))(\sqrt{x^{3}+x^{2}+4}+2)}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0} \frac{x^{2}(1+x)}{(1-\cos(3x))(\sqrt{x^{3}+x^{2}+4}+2)}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\frac{x^{2}(1+x)}{9x^{2}}}{\frac{1-\cos 3x}{9x^{2}} \cdot (\sqrt{x^{3}+x^{2}+4}+2) }=\frac{\frac{1}{9}}{\frac{1}{2}\cdot 4}=\frac{1}{18}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-27">Exercise 27</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2515. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\cos x \cdot \sin(x^{2}+x^{3})}{\sqrt{1-x^{2}}-1}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\cos x \cdot \sin(x^{2}+x^{3})}{\sqrt{1-x^{2}}-1} \cdot \frac{\sqrt{1-x^{2}}+1}{\sqrt{1-x^{2}}+1}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{[\cos x \cdot \sin(x^{2}+x^{3})]\cdot (\sqrt{1-x^{2}}+1) }{1-x^{2}-1}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\cos x \sin(x^{2}+x^{3})+\cos x \cdot \sin(x^{2}+x^{3})\cdot (\sqrt{1-x^{2}})}{-x^{2}}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\cos x \frac{\sin(x^{2}+x^{3})}{x^{2}+x^{3}}+\cos x \frac{\sin(x^{2}+x^{3})}{x^{2}+x^{3}}\cdot (\sqrt{1-x^{2})}}{-\frac{x^{2}}{x^{2}(1+x)}}=\frac{1+1}{-1}=-2.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-28">Exercise 28</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2527. -->

<div class="exercise-equation">\[\lim_{x\to 0^{+}}\frac{\sin x -\log (\cos x)}{x^{2}}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0^{+}}\frac{\sin x -\log (\cos x)}{x^{2}}=\lim_{x\to 0^{+}}\frac{\sin x -\log (\sqrt{1-\sin ^{2} x})}{x^{2}}=\]</div>

<div class="exercise-equation">\[\lim_{x\to 0^{+}}\frac{\sin x -\frac{1}{2}\log \left(1-\sin ^{2} x)\right)}{x^{2}}= \lim_{x \to 0^{+}}\frac{\frac{\sin x}{-\sin^{2} x}-\frac{1}{2}\cdot \frac{\log\left( 1+(-\sin^{2} x)\right)}{- \sin^{2} x}}{-\frac{x^{2}}{\sin^{2}(x)}}=+\infty.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-29">Exercise 29</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2537. -->

<div class="exercise-equation">\[\lim_{x\to +\infty}\frac{\log(1+e^{x})}{\sqrt{1+x^{2}}}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to +\infty}\frac{\log(1+e^{x})}{\sqrt{1+x^{2}}}=\lim_{x \to +\infty}\frac{\log\biggl( e^{x}(1+\frac{1}{e^{x}}) \biggl)}{x \sqrt{1+	\frac{1}{x^{2}}}}=\]</div>

<div class="exercise-equation">\[\lim_{x\to +\infty} \frac{\log e^{x}+\log \biggl( 1+\frac{1}{e^{x}}\biggl)}{x \sqrt{1+	\frac{1}{x^{2}}}}=\lim_{x \to +\infty}\frac{x+\log \biggl( 1+\frac{1}{e^{x}}\biggl)}{x \sqrt{1+\frac{1}{x^{2}}}}=\]</div>

<div class="exercise-equation">\[\lim_{x \to +\infty} \frac{x}{x \sqrt{1+\frac{1}{x^{2}}}}+\frac{\log \biggl( 1+\frac{1}{e^{x}}\biggl)}{x \sqrt{1+\frac{1}{x^{2}}}}=\lim_{x \to +\infty} \frac{1}{\sqrt{1+\frac{1}{x^{2}}}}+\frac{\log \biggl( 1+\frac{1}{e^{x}}\biggl)}{x \sqrt{1+\frac{1}{x^{2}}}}=1+0=1\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-30">Exercise 30</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2548. -->

<div class="exercise-equation">\[\lim_{x\to 0}
	\frac{\log_{e^{2}}(1+\sin^{3}x)}{x^{3}}.\]</div>

<p><strong>Solution.</strong></p>
<p>Apply the change-of-base formula for logarithms. </p>
<div class="exercise-equation">\[\log_{e^{2}}(1+\sin^{3}x)=\frac{\log(1+\sin^{3}x)}{\log e^{2}}.\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\frac{1}{2}\cdot \log(1+\sin^{3}x)}{x^{3}}=\frac{\frac{1}{2}\frac{\log (1+\sin^{3}x)}{\sin ^{3}x}}{\frac{x^{3}}{\sin^{3}x}}=\frac{1}{2}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-31">Exercise 31</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2560. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sqrt{1-x^{2}}-\cos (2x)}{x \sin (3x)}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{\sqrt{1-x^{2}}-\cos (2x)}{x \sin (3x)}\cdot \frac{\sqrt{1-x^{2}}+\cos (2x)}{\sqrt{1-x^{2}}+\cos (2x)}=\]</div>

<div class="exercise-equation">\[\lim_{x\to 0} \frac{1-x^{2}-\cos^{2}2x}{x \sin (3x)(\sqrt{1-x^{2}}+\cos (2x))}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{1-x^{2}-1+\sin^{2}2x}{ x\sin (3x)(\sqrt{1-x^{2}}+\cos (2x))}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\sin^{2}2x-x^{2}}{ x\sin (3x)(\sqrt{1-x^{2}}+\cos (2x))}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 0}\frac{\frac{1}{3}\cdot \frac{\sin ^{2} 2x}{4x^{2}}-\frac{x^{2}}{12 x^{2}}}{\frac{x}{4x}\cdot \frac{\sin (3x)}{3x}\cdot(\sqrt{1-x^{2}}+\cos (2x))}=\frac{\frac{1}{3}-\frac{1}{12}}{\frac{1}{2}}=\frac{1}{2}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-32">Exercise 32</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2573. -->

<div class="exercise-equation">\[\lim_{x\to 1}\frac{\sqrt{3+x}-2}{\sqrt[3]{7+x}-2}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 1} \frac{\sqrt{3+x}-2}{\sqrt[3]{7+x}-\sqrt[3]{8}}=\lim_{x\to 1} \frac{\sqrt{3+x}-2}{\sqrt[3]{7+x}-\sqrt[3]{8}} \cdot \frac{\sqrt[3]{(7+x)^{2}}+\sqrt{8(7+x)}+\sqrt[3]{64}}{\sqrt[3]{(7+x)^{2}}+\sqrt{8(7+x)}+\sqrt[3]{64}}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 1}\frac{({\sqrt{3+x}-2)(\sqrt[3]{(7+x)^{2}}+\sqrt{8(7+x)}}+\sqrt[3]{64})}{7+x-8}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 1} \frac{\sqrt{3+x}-2}{x-1}\cdot (\sqrt[3]{(7+x)^{2}}+\sqrt{8(7+x)}+\sqrt[3]{64})=3.\]</div>
<p> To justify the last equality, compute </p>
<div class="exercise-equation">\[\lim_{x \to 1}\frac{\sqrt{3+x}-2}{x-1}.\]</div>

<div class="exercise-equation">\[\lim_{x \to 1}\frac{\sqrt{3+x}-2}{x-1} \cdot \frac{\sqrt{3+x}+2}{\sqrt{3+x}+2}= \lim_{x \to 1} \frac{x-1}{(x-1)(\sqrt{3+x}+2)}=\]</div>

<div class="exercise-equation">\[\lim_{x \to 1} \frac{1}{\sqrt{3+x}+2}=\frac{1}{4}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-33">Exercise 33</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2588. -->

<div class="exercise-equation">\[\lim_{x\to \pi} \frac{\sin x}{|x-\pi|}\]</div>

<p><strong>Solution.</strong></p>
<p>We know that \(\sin x=-\sin (x-\pi):\) </p>
<div class="exercise-equation">\[\lim_{x\to \pi} -\frac{\sin (x-\pi)}{|x-\pi|}.\]</div>
<p> Set \(x-\pi=y\), so \(x=y+\pi\): </p>
<div class="exercise-equation">\[\lim_{y \to 0}-\frac{\sin y}{|y|}.\]</div>
<p> Consider the one-sided limits separately. </p>
<div class="exercise-equation">\[\lim_{y \to 0^{+}}-\frac{\sin y}{y}=-1,\]</div>

<div class="exercise-equation">\[\lim_{y \to 0^{-}}\frac{\sin y}{y}=1.\]</div>
<p> The one-sided limits differ, so the two-sided limit does not exist.</p>
</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-34">Exercise 34</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2604. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{e^{\sin x}-1}{\tan x}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0} \cos x \cdot \frac{e^{\sin x}-1}{\sin x}.\]</div>
<p> Set \(x=\arcsin y\), which is valid when \(x\) is sufficiently close to zero. \(-\frac{\pi}{2}&lt;x&lt;\frac{\pi}{2}\): </p>
<div class="exercise-equation">\[\lim_{x \to 0} \cos x \lim_{y \to 0}\frac{e^{y}-1}{y}=1 \cdot 1=1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-35">Exercise 35</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2615. -->

<div class="exercise-equation">\[\lim_{x\to 0^{+}}(\cot x)^ \frac{1}{\log (\sin x)}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0^{+}}(\cot x)^ \frac{1}{\log (\sin x)}= e^{\lim_{x \to 0^{+}}\frac{\log(\cot x)}{\log (\sin x)}}.\]</div>
<p> Compute </p>
<div class="exercise-equation">\[\lim_{x \to 0^{+}}\frac{\log(\cot x)}{\log (\sin x)}=\lim_{x \to 0^{+}} \frac{\log(\cos x)-\log(\sin x)}{\log (\sin x)}\]</div>

<div class="exercise-equation">\[-1+\lim_{x \to 0^{+}}\frac{\log (\cos x)}{\log (\sin x)}=-1+0=-1.\]</div>
<p> Hence </p>
<div class="exercise-equation">\[\lim_{x\to 0^{+}}(\cot x)^ \frac{1}{\log (\sin x)}=\frac{1}{e}.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-36">Exercise 36</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2629. -->

<div class="exercise-equation">\[\lim_{x\to +\infty}x \sin (e^{-x}).\]</div>

<p><strong>Solution.</strong></p>
<p>Set \(-x=\log y\): </p>
<div class="exercise-equation">\[\lim_{x\to +\infty}x \sin (e^{-x})=-\lim_{y\to 0^{+}} \sin (y) \log(y)=-\lim_{y\to 0^{+}} \frac{\sin y}{y} \cdot y \log y=-1 \cdot 0.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-37">Exercise 37</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2639. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{e^{\arcsin x}-e^{\arctan x}}{\arcsin x  -\arctan x}.\]</div>

<p><strong>Solution.</strong></p>

<div class="exercise-equation">\[\lim_{x\to 0}\frac{e^{\arcsin x}-e^{\arctan x}}{\arcsin x  -\arctan x}=\lim_{x \to 0}\frac{-e^{\arctan x}(1-e^{\arcsin x- \arctan x})}{\arcsin x- \arctan x}.\]</div>
<p> Set \(y=\arcsin x- \arctan x\): </p>
<div class="exercise-equation">\[\lim_{x \to 0}-e^{\arctan x} \lim_{y \to 0}\frac{1-e^{y}}{y}=(-1)\cdot (-1)=1.\]</div>

</div>
{% endraw %}

{% raw %}
<div class="content-box" markdown="0">
<h3 id="exercise-38">Exercise 38</h3>
<!-- Source: Eserciziario 2.1.tex, Ex beginning at line 2661. -->

<div class="exercise-equation">\[\lim_{x\to 0}\frac{2+ \sin(\frac{\pi}{x})}{x}.\]</div>

<p><strong>Solution.</strong></p>
<p>The limit does not exist. Indeed, </p>
<div class="exercise-equation">\[\lim_{x\to 0^{+}}\frac{2+ \sin(\frac{\pi}{x})}{x}=+ \infty,\]</div>
<p> and </p>
<div class="exercise-equation">\[\lim_{x\to 0^{-}}\frac{2+ \sin(\frac{\pi}{x})}{x}=- \infty,\]</div>

</div>
{% endraw %}

<div class="content-box">

## Continue Exploring Limits

These examples show how algebraic transformations, fundamental limits, logarithms, exponentials, bounded functions, and substitutions can be combined to evaluate apparently different limiting forms.

[**Explore all Limits resources →**]({{ "/mathematics/calculus/limits/" | relative_url }})

[**← Back to Calculus**]({{ "/mathematics/calculus/" | relative_url }})

</div>