"use strict";

const screenGroups = [
  { label: "购物引导", entries: [
    ["home", "商品首页", "商品价格、支持卡种与购物入口集中在同一屏。"],
    ["catalogstart", "商品页开始购物", "货架式首页用扫光动效引导顾客开始购物。"],
    ["start", "刷卡入口", "顾客可选择普通刷卡或 Interac 借记卡，也可先浏览商品与帮助。"],
    ["guide", "借记卡使用说明", "在开门前说明押金、关门后支付，以及待付订单的处理方式。"],
    ["pull", "请拉开柜门", "用开门动效提示拉门，文字提醒 6 秒内未操作将重新落锁。"],
    ["grab", "柜门已开", "「Grab items」把顾客的注意力引向柜内商品。"],
    ["locked", "关门落锁", "柜门已锁定，页面告知顾客订单正在处理。"],
    ["processing", "关门识别中", "购物袋动效、等待时间与留在柜前的提示集中呈现。"]
  ]},
  { label: "支付与押金", entries: [
    ["pay", "确认订单金额", "金额与再次刷卡的操作同时呈现。"],
    ["paid", "订单已支付", "确认付款成功，同时说明押金的预计到账时间。"],
    ["past", "历史订单已付", "以订单时间、商品与金额说明本次扣款对应的订单。"],
    ["options", "继续购物或退押金", "没有待付订单且仍有押金时，顾客可选择开门购物或退押金。"],
    ["refund", "退款处理中", "可扫码留下邮箱，以便接收押金退款的后续通知。"],
    ["taprefund", "刷卡退押金", "提示顾客再次刷卡，退回押金。"],
    ["debtsettled", "欠款已结清", "补付结束后，可继续购物或取消操作。"],
    ["refundok", "退款成功", "退款已处理，页面提醒顾客留意实际到账时间。"]
  ]},
  { label: "异常反馈", entries: [
    ["unlock", "解锁失败", "明确告知预授权将自动解除，并提供首页入口。"],
    ["timeout", "识别超时", "通过二维码收集邮箱，用于后续的订单详情与付款通知。"],
    ["notpaid", "支付失败", "提供扫码联系和下次刷卡时补付两种后续方式。"],
    ["unpaidbill", "存在待付订单", "此卡有未付订单，页面提示更换卡片。"],
    ["declined", "卡片被拒", "提示顾客联系运营方了解拒付原因。"],
    ["unsupported", "不支持的卡种", "提示顾客改用设备支持的卡片。"],
    ["outofservice", "设备暂停售货", "终端暂时无法使用，提示稍后重试。"],
    ["refunalt", "押金自动退款失败", "保留订单已支付的结果，另外提供刷卡退款入口。"]
  ]}
];
const screens = new Map(screenGroups.flatMap(group => group.entries.map(entry => [entry[0], entry])));
const flows = {
  first: { steps: [
    ["guide","开门规则","刷卡前，先看押金规则",["选择 Interac 后，屏幕先说明","开门押金","、订单付款和退还押金的顺序。"]],
    ["pull","提示拉门","解锁后，拉开柜门",["门扇动效提示拉门。","6 秒内","未拉开，柜门会重新上锁。"]],
    ["grab","柜内取货","打开柜门，挑选商品",["柜门打开后，屏幕显示「Grab items」，提示顾客直接","从货架取货","。"]],
    ["processing","关门识别","关好柜门，稍等片刻",["关门后，屏幕显示识别进度提示和","预计等待时间","，提醒顾客留在柜前。"]],
    ["pay","再次刷卡","核对金额，再次刷卡",["识别完成后，","订单总额","和刷卡按钮出现在同一屏，顾客核对后即可付款。"]],
    ["paid","支付结果","确认付款，查看押金去向",["付款成功页分别说明订单已付，以及","押金预计何时到账","。"]]
  ]},
  returning: { steps: [
    ["past","有历史欠款","核对刚补付的订单",["补付完成后，通过交易日期、商品和金额","核对历史订单","。"]],
    ["options","仅有押金","继续购物，或退回押金",["这张卡还有押金且没有欠款，顾客可以再次开门购物，也可以","申请退款","。"]],
    ["refund","退款处理中","退款处理中，留下邮箱",["页面提供二维码，顾客可","扫码留下邮箱","，接收退款进展。"]],
    ["refundok","退款成功","已办理退款，等待到账",["退款结果页说明款项预计在 ","3–5 个工作日","内到账。"]]
  ]}
};
const byId = id => document.getElementById(id);
const assetUrl = filename => "assets/" + filename;
const motionScreens = new Set([
  "start", "pull", "processing", "refunalt", "catalogstart", "locked",
  "taprefund", "debtsettled", "unpaidbill", "declined", "unsupported", "outofservice"
]);
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function setScreenImage(image, key) {
  image.dataset.screen = key;
  const animated = motionScreens.has(key) && !reducedMotion.matches;
  image.src = assetUrl(key + (animated ? "-live.webp" : ".webp"));
}
function refreshMotion() {
  document.querySelectorAll("img[data-screen]").forEach(image => setScreenImage(image, image.dataset.screen));
}
refreshMotion();
reducedMotion.addEventListener("change", refreshMotion);

const mountingPlanes = {
  scene: [1007, .260917662, -.0161136343, 289.526222, .0318488003, .535551405, 195.066667, .0000536203253, -.0000607982301]
};
function fitScreen(mount) {
  const [base, a, b, c, d, e, f, g, h] = mountingPlanes[mount.dataset.plane];
  const scale = mount.clientWidth / base;
  if (!scale) return;
  const matrix = [a,d,0,g/scale, b,e,0,h/scale, 0,0,1,0, c*scale,f*scale,0,1];
  mount.querySelector(".mounted-screen").style.transform = "matrix3d(" + matrix.join(",") + ")";
  mount.classList.add("ready");
}
const mounts = [...document.querySelectorAll("[data-plane]")];
mounts.forEach(fitScreen);
if ("ResizeObserver" in window) {
  const observer = new ResizeObserver(entries => entries.forEach(({target}) => fitScreen(target)));
  mounts.forEach(mount => observer.observe(mount));
} else {
  window.addEventListener("resize", () => mounts.forEach(fitScreen));
}

function observeAutoplay(region, onChange) {
  let visible = !("IntersectionObserver" in window);
  function sync() {
    onChange(visible && !document.hidden && !reducedMotion.matches);
  }
  reducedMotion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(region);
  }
  sync();
}

const intervalMs = 4500;
const flowPanel = byId("flow-panel");
const flowImage = byId("flow-image");
let scene = "first";
let step = 0;
let flowRunning = false;
let flowTimer;
let previousImage;

function scheduleStep() {
  clearTimeout(flowTimer);
  if (flowRunning) flowTimer = setTimeout(() => selectStep(step + 1), intervalMs);
}
function changeFlowImage(key, animate) {
  if (flowImage.dataset.screen === key) return;
  previousImage?.remove();
  previousImage = null;
  const outgoing = animate ? flowImage.cloneNode() : null;
  if (outgoing) {
    outgoing.removeAttribute("id");
    outgoing.removeAttribute("data-screen");
    outgoing.alt = "";
    outgoing.setAttribute("aria-hidden", "true");
    outgoing.className = "previous-screen";
    flowImage.after(outgoing);
    previousImage = outgoing;
  }
  setScreenImage(flowImage, key);
  flowImage.alt = screens.get(key)[1] + "界面";
  if (!outgoing) return;
  const fade = () => {
    if (previousImage !== outgoing) return;
    const transition = outgoing.animate([{opacity:1},{opacity:0}], {duration:540,easing:"ease-in-out",fill:"forwards"});
    transition.onfinish = () => {
      outgoing.remove();
      if (previousImage === outgoing) previousImage = null;
    };
  };
  flowImage.decode().then(fade, fade);
}
function selectStep(index) {
  const list = flows[scene].steps;
  step = ((index % list.length) + list.length) % list.length;
  const [key, , title, detail] = list[step];
  const animate = Boolean(flowImage.dataset.screen && flowImage.dataset.screen !== key && !reducedMotion.matches);
  changeFlowImage(key, animate);
  byId("flow-title").textContent = title;
  const [before, focus, after] = detail;
  const emphasis = document.createElement("strong");
  emphasis.textContent = focus;
  byId("flow-detail").replaceChildren(before, emphasis, after);
  if (animate) {
    for (const id of ["flow-title", "flow-detail"]) {
      const el = byId(id);
      el.getAnimations().forEach(animation => animation.cancel());
      el.animate([{opacity:.25,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:420,easing:"cubic-bezier(.2,.75,.25,1)"});
    }
  }
  byId("steps").querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-pressed", String(i === step)));
  scheduleStep();
}
function selectPath(name) {
  scene = name;
  document.querySelectorAll("[data-path]").forEach(button => button.setAttribute("aria-pressed", String(name === button.dataset.path)));
  const buttons = flows[scene].steps.map(([key,label], index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.title = label;
    button.setAttribute("aria-label", label);
    const image = new Image();
    image.alt = "";
    setScreenImage(image, key);
    button.append(image);
    button.addEventListener("click", () => selectStep(index));
    return button;
  });
  byId("steps").replaceChildren(...buttons);
  selectStep(0);
}
document.querySelectorAll("[data-path]").forEach(button => button.addEventListener("click", () => selectPath(button.dataset.path)));
selectPath("first");
observeAutoplay(flowPanel, active => {
  flowRunning = active;
  byId("flow-title").setAttribute("aria-live", active ? "off" : "polite");
  scheduleStep();
});

const gallery = byId("gallery-grid");
let galleryRunning = false;
let frame = 0;
let lastTick = 0;
let offset = 0;
let lap = 0;
let holding = false;
let resumeAt = 0;
function measureGallery() {
  lap = gallery.firstElementChild?.getBoundingClientRect().width || 0;
  offset = lap ? gallery.scrollLeft % lap : 0;
}
function tick(now) {
  if (!galleryRunning) return;
  const elapsed = lastTick ? Math.min(now - lastTick, 60) : 0;
  lastTick = now;
  if (!holding && now >= resumeAt && lap) {
    offset = (offset + elapsed * .036) % lap;
    gallery.scrollLeft = offset;
  } else {
    offset = lap ? gallery.scrollLeft % lap : 0;
  }
  frame = requestAnimationFrame(tick);
}
function showGroup(index) {
  const group = screenGroups[index];
  byId("filters").querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-pressed", String(index === i)));
  const row = document.createElement("div");
  row.className = "gallery-run";
  for (const [key, title] of group.entries) {
    const card = document.createElement("figure");
    card.className = "gallery-card";
    const image = new Image();
    image.alt = title + "界面";
    image.draggable = false;
    setScreenImage(image, key);
    const caption = document.createElement("figcaption");
    caption.className = "gallery-caption";
    caption.textContent = title;
    card.append(image, caption);
    row.append(card);
  }
  const copy = row.cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  gallery.replaceChildren(row, copy);
  gallery.scrollLeft = 0;
  measureGallery();
}
screenGroups.forEach((group, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = group.label;
  button.addEventListener("click", () => showGroup(i));
  byId("filters").append(button);
});
gallery.addEventListener("pointerdown", () => { holding = true; });
function releaseGallery() {
  if (!holding) return;
  holding = false;
  resumeAt = performance.now() + 1200;
}
window.addEventListener("pointerup", releaseGallery);
window.addEventListener("pointercancel", releaseGallery);
window.addEventListener("blur", releaseGallery);
gallery.addEventListener("keydown", () => { resumeAt = performance.now() + 1200; });
gallery.addEventListener("wheel", () => { resumeAt = performance.now() + 1200; }, {passive:true});
showGroup(0);
if ("ResizeObserver" in window) new ResizeObserver(measureGallery).observe(gallery);
else window.addEventListener("resize", measureGallery);
observeAutoplay(gallery, active => {
  cancelAnimationFrame(frame);
  galleryRunning = active;
  lastTick = 0;
  offset = lap ? gallery.scrollLeft % lap : 0;
  if (active) frame = requestAnimationFrame(tick);
});
