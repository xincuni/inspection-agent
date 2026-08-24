const runButton = document.querySelector("#run-demo");
const steps = [...document.querySelectorAll("#run-steps li")];
const result = document.querySelector("#demo-result");

const wait = (milliseconds) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

async function runDemo() {
  if (runButton.disabled) return;
  runButton.disabled = true;
  runButton.innerHTML = "<span>◌</span> 正在模拟巡检…";
  result.hidden = true;
  result.classList.remove("reveal");

  steps.forEach((step) => {
    step.className = "";
    step.querySelector("em").textContent = "等待";
  });

  for (const step of steps) {
    step.classList.add("active");
    step.querySelector("em").textContent = "执行中";
    await wait(620);
    step.classList.remove("active");
    step.classList.add("done");
    step.querySelector("em").textContent = "完成";
  }

  result.hidden = false;
  result.classList.add("reveal");
  runButton.disabled = false;
  runButton.innerHTML = "<span>↻</span> 重新运行演示";
  result.scrollIntoView({ behavior: "smooth", block: "center" });
}

runButton?.addEventListener("click", runDemo);

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.style.scrollBehavior = "auto";
}
