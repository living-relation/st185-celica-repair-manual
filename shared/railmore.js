/* Narrow rail: keep Tools behind a clear control so they are not clipped. */
(function(){
  const TOOL_VIEWS = {torque:1, garage:1, pins:1, recent:1, add:1, locations:1, editions:1};
  const narrow = window.matchMedia("(max-width:720px)");

  function cue(rail){
    let note = rail.querySelector(".railcue");
    const open = rail.classList.contains("toolsopen");
    const overflows = narrow.matches && rail.scrollHeight > rail.clientHeight + 2;
    const atEnd = rail.scrollTop + rail.clientHeight >= rail.scrollHeight - 4;
    if(!overflows || atEnd){
      if(note) note.remove();
      return;
    }
    if(!note){
      note = document.createElement("div");
      note.className = "railcue";
      rail.appendChild(note);
    }
    note.textContent = open ? "Scroll for more tools" : "Scroll for more sections";
  }

  window.layoutRail = function(view){
    const rail = document.getElementById("rail");
    if(!rail) return;
    const tools = [...rail.querySelectorAll(".railsec")].find(s => /^tools$/i.test(s.textContent.trim()));
    if(!tools) return;
    let more = rail.querySelector(".railmore");
    if(!more){
      more = document.createElement("button");
      more.type = "button";
      more.className = "railmore";
      tools.before(more);
      more.addEventListener("click", () => {
        rail.classList.toggle("toolsopen");
        window.layoutRail(rail.dataset.toolview || "");
      });
      rail.addEventListener("scroll", () => cue(rail));
    }
    if(TOOL_VIEWS[view] && rail.dataset.toolview !== String(view)){
      rail.classList.add("toolsopen");
    }
    rail.dataset.toolview = view || "";
    const open = rail.classList.contains("toolsopen");
    const hide = narrow.matches && !open;
    more.hidden = !narrow.matches;
    more.setAttribute("aria-expanded", open ? "true" : "false");
    more.textContent = open ? "Hide tools" : "More tools";
    let node = more.nextElementSibling;
    while(node){
      if(!node.classList.contains("railcue")) node.classList.toggle("railfold", hide);
      node = node.nextElementSibling;
    }
    cue(rail);
  };

  narrow.addEventListener("change", () => {
    const rail = document.getElementById("rail");
    window.layoutRail(rail ? rail.dataset.toolview || "" : "");
  });
})();
