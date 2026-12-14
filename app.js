(function(){
  const $ = id => document.getElementById(id);
  const SAMPLE = `B.Tech Computer Science graduate

Skills: Python, SQL, Excel, Power BI, pandas, numpy, scikit-learn, data cleaning, data visualization, Git, GitHub, Streamlit.

Projects:
- Customer Churn Prediction: cleaned a dataset with pandas, trained a machine learning model, and evaluated its performance.
- Data Analytics Dashboard: used SQL and Power BI to explore business data and present key metrics.

Education: Bachelor of Technology in Computer Science Engineering. Strong communication and problem-solving skills.`;

  let last = null;

  function el(tag, cls, text){
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function chips(list, cls){
    const wrap = el("div", "chips");
    list.forEach(s => wrap.appendChild(el("span", "chip " + cls, s)));
    return wrap;
  }
  function group(title, list, cls){
    if (!list.length) return null;
    const g = el("div", "group");
    g.appendChild(el("h4", "", title));
    g.appendChild(chips(list, cls));
    return g;
  }

  function render(){
    const list = $("list");
    list.replaceChildren();
    if (!last){
      list.appendChild(el("p", "empty", "No resume yet. Paste your resume and select Find matches."));
      $("count").textContent = "Matches"; $("detected").replaceChildren(); return;
    }
    const rows = last.matches.slice();
    if ($("sort").value === "title") rows.sort((a, b) => a.job.title.localeCompare(b.job.title));
    $("count").textContent = rows.length + " jobs ranked";

    const det = $("detected");
    det.replaceChildren();
    if (last.skills.length){
      det.appendChild(el("div", "", "Skills found in your resume (" + last.skills.length + "):"));
      det.appendChild(chips(last.skills, "neutral"));
    } else {
      det.textContent = "No known skills found yet. Add a skills section with tools like Python, SQL or Excel.";
    }

    rows.forEach(r => {
      const card = el("article", "job");
      const left = el("div");
      left.appendChild(el("h3", "", r.job.title));
      left.appendChild(el("div", "meta", r.job.company + " · " + r.job.location + " · " + r.job.level));
      card.appendChild(left);
      const sc = el("div", "score");
      sc.appendChild(el("b", "", r.score + "%"));
      sc.appendChild(el("small", "", "match"));
      card.appendChild(sc);
      const track = el("div", "bar-track"), fill = el("div", "bar-fill");
      fill.style.width = r.score + "%";
      track.setAttribute("role", "img");
      track.setAttribute("aria-label", r.score + " percent match");
      track.appendChild(fill); card.appendChild(track);
      [group("You have", r.matched, "ok"), group("Missing, required", r.missingRequired, "gap"), group("Missing, preferred", r.missingPreferred, "neutral")]
        .forEach(g => g && card.appendChild(g));
      const d = el("details"); d.appendChild(el("summary", "", "Job description"));
      d.appendChild(el("p", "", r.job.description)); card.appendChild(d);
      list.appendChild(card);
    });
  }

  function analyze(){
    const text = $("resume").value.trim();
    if (text.length < 20){
      last = null; render();
      $("detected").textContent = "Add a bit more text. A few lines about your skills and projects is enough.";
      return;
    }
    last = Matcher.matchResume(text, window.JOBS);
    render();
  }

  $("analyze").addEventListener("click", analyze);
  $("sort").addEventListener("change", render);
  $("sample").addEventListener("click", () => { $("resume").value = SAMPLE; analyze(); });
  $("clear").addEventListener("click", () => { $("resume").value = ""; last = null; render(); });
  async function readPdf(file){
    if (!window.pdfjsLib) throw new Error("The PDF reader could not load. Check your internet connection or paste your resume text instead.");
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    let out = "";
    for (let i = 1; i <= pdf.numPages; i++){
      const content = await (await pdf.getPage(i)).getTextContent();
      out += content.items.map(it => it.str).join(" ") + "\n";
    }
    return out;
  }

  $("file").addEventListener("change", async e => {
    const f = e.target.files[0]; if (!f) return;
    const det = $("detected");
    try {
      let text;
      if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)){
        det.textContent = "Reading PDF…";
        text = await readPdf(f);
        if (text.trim().length < 20){
          det.textContent = "No text found in this PDF. It may be a scanned image. Paste your resume text instead.";
          return;
        }
      } else if (f.type === "text/plain" || /\.txt$/i.test(f.name)){
        text = await f.text();
      } else {
        throw new Error("Please upload a PDF or TXT file.");
      }
      $("resume").value = text;
      analyze();
    } catch (err){
      det.textContent = err.message || "Could not read this file. Paste your resume text instead.";
    }
    e.target.value = "";
  });
})();
