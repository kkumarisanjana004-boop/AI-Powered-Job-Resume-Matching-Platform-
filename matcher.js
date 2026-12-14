// Matching engine: skill extraction + TF-IDF cosine similarity. No dependencies.
(function(){
  const STOP = new Set("a an and are as at be by for from has have in is it its of on or that the this to was were will with you your we our i my me they their them can using use work working experience project projects skills skill".split(" "));
  const esc = s => s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");

  function tokenize(text){
    return (text.toLowerCase().match(/[a-z][a-z+#.\-]{1,}/g) || [])
      .map(t => t.replace(/[.\-]+$/,"")).filter(t => t.length > 1 && !STOP.has(t));
  }

  function extractSkills(text){
    const t = " " + text.toLowerCase() + " ";
    const found = new Set();
    for (const [skill, words] of Object.entries(window.SKILLS)){
      if (words.some(w => new RegExp("(^|[^a-z0-9])" + esc(w) + "($|[^a-z0-9])").test(t))) found.add(skill);
    }
    return found;
  }

  function buildIdf(docs){
    const df = {};
    docs.forEach(d => new Set(d).forEach(t => df[t] = (df[t]||0) + 1));
    const idf = {}, n = docs.length;
    for (const t in df) idf[t] = Math.log((n + 1) / (df[t] + 1)) + 1;
    return idf;
  }

  function vectorize(tokens, idf){
    const tf = {};
    tokens.forEach(t => tf[t] = (tf[t]||0) + 1);
    const v = {};
    for (const t in tf) if (idf[t]) v[t] = (tf[t] / tokens.length) * idf[t];
    return v;
  }

  function cosine(a, b){
    let dot = 0, na = 0, nb = 0;
    for (const k in a){ na += a[k]*a[k]; if (b[k]) dot += a[k]*b[k]; }
    for (const k in b) nb += b[k]*b[k];
    return na && nb ? dot / Math.sqrt(na*nb) : 0;
  }

  // Returns { skills: [...], matches: [...] sorted best first }
  function matchResume(resumeText, jobs){
    const resumeTokens = tokenize(resumeText);
    const jobTokens = jobs.map(j => tokenize(j.title + " " + j.description + " " + j.required.concat(j.preferred).join(" ")));
    const idf = buildIdf(jobTokens.concat([resumeTokens]));
    const rv = vectorize(resumeTokens, idf);
    const have = extractSkills(resumeText);

    const matches = jobs.map((job, i) => {
      const sim = cosine(rv, vectorize(jobTokens[i], idf));
      const reqHit = job.required.filter(s => have.has(s)), reqMiss = job.required.filter(s => !have.has(s));
      const prefHit = job.preferred.filter(s => have.has(s)), prefMiss = job.preferred.filter(s => !have.has(s));
      const max = job.required.length * 2 + job.preferred.length;
      const skillScore = max ? (reqHit.length * 2 + prefHit.length) / max : 0;
      const textScore = Math.min(1, sim * 3); // scale: raw cosine on short texts is small
      const score = Math.round(100 * (0.65 * skillScore + 0.35 * textScore));
      return { job, score, matched: reqHit.concat(prefHit), missingRequired: reqMiss, missingPreferred: prefMiss };
    }).sort((a, b) => b.score - a.score);

    return { skills: [...have], matches };
  }

  window.Matcher = { matchResume, extractSkills };
})();
