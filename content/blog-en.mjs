// English blog posts. Address: /en/blog/<slug>/
// Each post is the English version of a Turkish post in content/blog-tr.mjs:
// - id: the Turkish post's slug (links the two versions for hreflang, the glossary and related posts)
// - slug: the English address part
// Other fields are the same as in blog-tr.mjs. Product links use /en/products/<id>/.
// Cosmetics rules: no medical claims ("treats", "heals", "cures"); use "helps", "supports the look of".

export const BLOG = {
  title: "Blog",
  eyebrow: "Skincare guide",
  h1: "Skincare blog",
  lead: "Clear, simple guides to retinal, PDRN and building a daily skincare routine.",
  seoTitle: "Skincare Blog: Retinal and PDRN Guides | The Liva",
  description: "What is retinal, what does PDRN do for skin, and how is retinal different from retinol? Learn about ingredients and how to use them in The Liva skincare guides.",
  readMore: "Read the article",
  published: "Published",
  minRead: "min read",
  related: "Products in this article",
  allPosts: "All articles",
  relatedPosts: "Related articles",
  morePosts: "More articles",
  disclaimer: "This article is for general information only and is not medical advice. If you have a skin condition, or are pregnant or breastfeeding, talk to your doctor before using a product."
};

export const POSTS = [
  {
    id: "retinal-nedir-nasil-kullanilir",
    slug: "what-is-retinal-how-to-use-it",
    title: "What is retinal and how do you use it?",
    seoTitle: "What Is Retinal and How to Use It: A Beginner's Guide | The Liva",
    description: "What is retinal (retinaldehyde), what does it do in skincare, and how often should you use a retinal cream? A step-by-step guide for beginners.",
    date: "2026-12-16",
    products: ["retinal-shot", "pdrn-400"],
    image: "/assets/img/products/retinal-shot/1.webp",
    body: `
<p>Retinal is a skincare ingredient from the vitamin A family, known as retinoids. In recent years it has become a common sight in night creams and serums. In this article we explain what retinal is, why it is used in skincare and how you can add it to your routine.</p>

<h2>What is retinal?</h2>
<p>Retinal is short for <strong>retinaldehyde</strong>. The retinoids used in skincare are converted in the skin, in a few steps, into a form called <em>retinoic acid</em>. In this chain, retinol sits one step further back, while retinal is just one step away from retinoic acid. That is why retinal is often described as the member of the retinol family that is "one step ahead".</p>
<p>On a product's ingredient list (INCI) it usually appears as <strong>Retinal</strong> or <strong>Retinaldehyde</strong>.</p>

<h2>What does retinal do for skin?</h2>
<p>With regular use, skincare products containing retinal are chosen to help:</p>
<ul>
  <li>Make the skin's surface look smoother</li>
  <li>Reduce the look of fine lines</li>
  <li>Support a firmer, more even-looking complexion</li>
  <li>Balance the look of an uneven skin tone</li>
</ul>
<p>Results vary from person to person depending on skin type, how often and how long the product is used. With retinoids, consistency matters more than frequency.</p>

<h2>How to use retinal</h2>
<ol>
  <li><strong>Use it in the evening.</strong> Retinoids are light-sensitive ingredients, so they belong in your night routine.</li>
  <li><strong>Apply to clean, dry skin.</strong> After washing and drying your face, a pea-sized amount is enough.</li>
  <li><strong>Start slowly.</strong> In the first weeks, use it 2–3 evenings a week. As your skin gets used to it, you can increase how often you use it.</li>
  <li><strong>Avoid sensitive areas.</strong> Do not apply around the eyes, the corners of the mouth or the sides of the nose.</li>
  <li><strong>Keep moisturizing.</strong> On evenings without retinal, choose a hydration-focused cream.</li>
  <li><strong>Wear sunscreen during the day.</strong> While you are using retinal, applying sunscreen every morning is an essential step.</li>
</ol>

<h2>What to expect in the first weeks</h2>
<p>Some people who are new to retinoids notice mild dryness, tightness or flaking in the first weeks. If this happens, use it less often and moisturize more. If you notice marked redness, burning or irritation, stop using it.</p>
<p>Before using a new product for the first time, it is a good idea to patch test it on a small area, such as the inside of your wrist. Retinal products are generally not recommended during pregnancy and breastfeeding; talk to your doctor during this time.</p>

<h2>Can you use retinal with other products?</h2>
<p>Hydrating ingredients such as hyaluronic acid, panthenol and PDRN work well alongside retinal in the same routine and help the skin feel more comfortable. Using it on the same evening as acids like AHA/BHA or another retinoid, on the other hand, can be too much for the skin; it is better to keep these for different evenings.</p>
<p>A sample evening order: cleanse, apply a hydrating serum or ampoule, then finish with your retinal cream. For the full order of steps, see our <a href="/en/routine/">skincare routine</a> page.</p>

<h2>The Liva Retinal Shot</h2>
<p><a href="/en/products/retinal-shot/">Retinal Shot</a> is a firming night cream with 0.1% retinal, a peptide complex, 1% panthenol (vitamin B5) and vitamin E. It is used in the evening routine to support smoother, firmer and more even-looking skin. On evenings without retinal, you can use our hydration-focused <a href="/en/products/pdrn-400/">PDRN 400</a> cream.</p>
`
  },
  {
    id: "pdrn-nedir",
    slug: "what-is-pdrn",
    title: "What is PDRN? What does PDRN do in skincare?",
    seoTitle: "What Is PDRN? What PDRN Does in Skincare | The Liva",
    description: "What is PDRN (polydeoxyribonucleotide), where does it come from and what does Sodium DNA mean? Learn how PDRN serums, creams and ampoules are used.",
    date: "2026-12-16",
    products: ["pdrn-ball-serum", "pdrn-400", "pdrn-glow-shot", "pdrn-glow-mist"],
    image: "/assets/img/products/pdrn-ball-serum/2.webp",
    body: `
<p>PDRN became popular with Korean skincare and now shows up in everything from serums and creams to face mists and ampoules. So what exactly is PDRN, and why is it so popular in skincare?</p>

<h2>What is PDRN?</h2>
<p>PDRN stands for <strong>polydeoxyribonucleotide</strong>. It is a molecule made up of DNA fragments. The PDRN used in cosmetics has traditionally been sourced from fish such as salmon; in recent years, plant-based alternatives have also come into use.</p>
<p>On ingredient lists (INCI), PDRN most often appears as <strong>Sodium DNA</strong>. Plant-derived versions may be marketed as "Phyto PDRN".</p>

<h2>What does PDRN do in skincare?</h2>
<p>Cosmetic products with PDRN are generally used to:</p>
<ul>
  <li>Support the skin's moisture balance</li>
  <li>Help skin look plumper, more supple and more radiant</li>
  <li>Support the skin barrier</li>
  <li>Bring a brighter look to skin that looks tired or dull</li>
</ul>
<p>PDRN is usually formulated together with hydrating ingredients such as hyaluronic acid and panthenol. This way, products offer care focused on both hydration and a "renewed look".</p>

<h2>Is cosmetic PDRN the same as clinical treatments?</h2>
<p>No. You may often hear about PDRN in clinical treatments too; however, cosmetic products such as serums, creams and mists are applied to the skin, and their purpose is to care for the skin and its appearance. It would not be right to expect the results of a clinical procedure from a cosmetic PDRN product.</p>

<h2>Who is PDRN suitable for?</h2>
<p>PDRN is known as a gentle, hydration-focused ingredient, so it fits easily into most skin types' routines. It is especially popular for dry, dehydrated or tired-looking skin. As with any new product, patch test it on a small area first. If you are sensitive to fish-derived ingredients, check the ingredient list.</p>

<h2>How to use PDRN</h2>
<p>PDRN products can be used in both your morning and evening routines. The general rule is to apply from the lightest texture to the richest:</p>
<ol>
  <li>Face mist or toner</li>
  <li>Serum or ampoule</li>
  <li>Cream</li>
  <li>Sunscreen in the morning</li>
</ol>
<p>PDRN can be used in the same routine as active ingredients like retinal. We cover this in detail in our article <a href="/en/blog/pdrn-and-retinal-together/">How to use PDRN and retinal together</a>.</p>

<h2>The Liva PDRN products</h2>
<ul>
  <li><a href="/en/products/pdrn-ball-serum/">PDRN Dual Bounce Ball Serum</a>: a dual-phase capsule serum with PDRN (Sodium DNA) and salmon egg extract.</li>
  <li><a href="/en/products/pdrn-400/">PDRN 400</a>: an intensive moisturizing cream with Phyto PDRN Panax 400,000 ppm, hyaluronic acid and panthenol.</li>
  <li><a href="/en/products/pdrn-glow-shot/">PDRN 99% Glow Shot</a>: an intensive care serum in hygienic single-use ampoules.</li>
  <li><a href="/en/products/pdrn-glow-mist/">PDRN Glow Face Mist</a>: a bi-phase face mist you can also use over makeup during the day.</li>
</ul>
`
  },
  {
    id: "retinal-ve-retinol-farki",
    slug: "retinal-vs-retinol",
    title: "Retinal vs retinol: what is the difference?",
    seoTitle: "Retinal vs Retinol: What's the Difference? | The Liva",
    description: "What is the difference between retinal and retinol, which one is stronger and which is right for you? How retinoids convert in the skin and how to choose.",
    date: "2026-12-16",
    products: ["retinal-shot"],
    image: "/assets/img/products/retinal-shot/en/7.webp",
    body: `
<p>Retinol and retinal sound very similar and are often confused. Both come from the vitamin A family (retinoids) and both are used in night care. The main difference between them is how many steps each needs to reach its active form in the skin.</p>

<h2>How retinoids convert in the skin</h2>
<p>The retinoids used in cosmetics work by converting into <em>retinoic acid</em> in the skin. This happens step by step:</p>
<p class="post-steps"><span>Retinyl esters</span><span>Retinol</span><span>Retinal</span><span>Retinoic acid</span></p>
<p>Retinol needs two conversion steps to reach retinoic acid: first into retinal, then into retinoic acid. Retinal is already one step further along this chain and converts in a single step.</p>

<h2>Retinal vs retinol at a glance</h2>
<div class="table-wrap">
<table>
  <thead><tr><th></th><th>Retinol</th><th>Retinal</th></tr></thead>
  <tbody>
    <tr><th scope="row">INCI name</th><td>Retinol</td><td>Retinal / Retinaldehyde</td></tr>
    <tr><th scope="row">Conversion to retinoic acid</th><td>Two steps</td><td>One step</td></tr>
    <tr><th scope="row">When to use</th><td>Evening</td><td>Evening</td></tr>
    <tr><th scope="row">Starting frequency</th><td>2–3 evenings a week</td><td>2–3 evenings a week</td></tr>
    <tr><th scope="row">Daytime sunscreen</th><td>Essential</td><td>Essential</td></tr>
  </tbody>
</table>
</div>

<h2>Is retinal stronger than retinol?</h2>
<p>Because retinal is one step further along the conversion chain, it is considered an ingredient that can be used at lower percentages than retinol. But "stronger" does not mean better for everyone. How a product suits your skin depends on the ingredient's percentage, the rest of the formula and your skin's tolerance.</p>

<h2>Which one should you choose?</h2>
<ul>
  <li><strong>If you are completely new to retinoids:</strong> whichever you choose, start with low frequency. Products formulated with supportive hydrating ingredients (panthenol, hyaluronic acid, peptides) can make getting used to them more comfortable.</li>
  <li><strong>If you have been using retinol for a while:</strong> retinal can be a natural next step. When switching, it is still a good idea to start with low frequency for a few weeks.</li>
  <li><strong>If you have sensitive skin:</strong> patch test the product on a small area first and adjust how often you use it based on how your skin responds.</li>
</ul>

<h2>Rules that apply to both</h2>
<ul>
  <li>Apply in the evening to clean, dry skin.</li>
  <li>Do not use more than one retinoid, or AHA/BHA acids, on the same evening.</li>
  <li>Always wear sunscreen during the day.</li>
  <li>Retinoids are generally not recommended during pregnancy and breastfeeding; talk to your doctor.</li>
</ul>
<p>For a step-by-step guide to using retinal, read our article <a href="/en/blog/what-is-retinal-how-to-use-it/">What is retinal and how do you use it?</a></p>

<h2>The Liva Retinal Shot</h2>
<p><a href="/en/products/retinal-shot/">Retinal Shot</a> is a firming night cream that combines 0.1% retinal with a peptide complex, 1% panthenol (vitamin B5) and vitamin E. Thanks to its supportive hydrating ingredients, it is designed for anyone who wants a comfortable start to a retinal routine.</p>
`
  },
  {
    id: "pdrn-ve-retinal-birlikte-kullanimi",
    slug: "pdrn-and-retinal-together",
    title: "How to use PDRN and retinal together",
    seoTitle: "Can You Use PDRN and Retinal Together? Routine Order | The Liva",
    description: "Can you use PDRN and retinal in the same routine, and in what order? A sample morning and evening skincare routine, plus what to keep in mind.",
    date: "2026-12-16",
    products: ["retinal-shot", "pdrn-glow-shot", "pdrn-ball-serum", "pdrn-glow-mist", "pdrn-400"],
    image: "/assets/img/products/pdrn-glow-shot/1.webp",
    body: `
<p>Retinal and PDRN are two of the most talked-about skincare ingredients right now. One is the renewing star of night care; the other focuses on hydration and a radiant look. But can you use them in the same routine?</p>

<h2>The short answer: yes</h2>
<p>PDRN is a gentle, hydration-focused ingredient, while retinal is an active ingredient from the retinoid family. The two complement each other and can be used in the same routine. The hydration support from PDRN products can help skin feel more comfortable while you use retinal.</p>
<p>For more on each ingredient, see our articles <a href="/en/blog/what-is-pdrn/">What is PDRN?</a> and <a href="/en/blog/what-is-retinal-how-to-use-it/">What is retinal and how do you use it?</a></p>

<h2>What order should you apply them in?</h2>
<p>The general rule is to go from the lightest, most watery texture to the richest. A retinal cream is applied as one of the last steps of your evening routine.</p>

<h3>Morning routine</h3>
<ol>
  <li>Wash your face with a gentle cleanser.</li>
  <li>Shake <a href="/en/products/pdrn-glow-mist/">PDRN Glow Face Mist</a> and spray it from 20–30 cm away.</li>
  <li>Massage a few drops of <a href="/en/products/pdrn-ball-serum/">PDRN Dual Bounce Ball Serum</a> into your skin.</li>
  <li>Apply a thin layer of <a href="/en/products/pdrn-400/">PDRN 400</a> cream.</li>
  <li>Finish with sunscreen. While you are using retinal, this step is a must.</li>
</ol>

<h3>Evening routine (retinal nights)</h3>
<ol>
  <li>Gently remove makeup and the day's grime.</li>
  <li>Prep your skin for the next step with Glow Face Mist.</li>
  <li>Apply the full contents of a <a href="/en/products/pdrn-glow-shot/">PDRN 99% Glow Shot</a> ampoule to your face and neck and let it absorb.</li>
  <li>Apply a pea-sized amount of <a href="/en/products/retinal-shot/">Retinal Shot</a>.</li>
</ol>

<h3>Evening routine (non-retinal nights)</h3>
<p>On evenings without retinal, use PDRN 400 cream as your last step instead of Retinal Shot. This way your skin gets hydration-focused care between retinal nights.</p>

<h2>A sample weekly plan</h2>
<p>If you are new to retinal, you can follow a plan like this:</p>
<ul>
  <li><strong>Weeks 1–2:</strong> Retinal Shot 2 evenings a week, PDRN 400 on the other evenings.</li>
  <li><strong>Weeks 3–4:</strong> If your skin feels comfortable, Retinal Shot 3 evenings a week.</li>
  <li><strong>After that:</strong> Every other evening or more often, depending on your skin's tolerance.</li>
</ul>
<p>If you feel dryness or tightness, use it less often; if you notice marked redness or irritation, stop using it.</p>

<h2>Things to keep in mind</h2>
<ul>
  <li>Do not use acids like AHA/BHA or another retinoid on your retinal evenings.</li>
  <li>Do not apply retinal around the eyes or the corners of the mouth.</li>
  <li>Patch test any new product on a small area first.</li>
  <li>If you are pregnant or breastfeeding, talk to your doctor before using retinal.</li>
</ul>
<p>To see every step with pictures, take a look at <a href="/en/routine/">The Liva skincare routine</a> page.</p>
`
  }
];
