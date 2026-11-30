'use strict';

const inviteCode = 'Q3W4ER58';
const invitationURL = 'https://agent.zt357.com/login/Q5MA8';
let profileInvitation = '';

function accountArt(name, width, height, description) {
  const image = node('img', 'accountArtwork');
  image.src = 'media/ai3-account/' + name + '@3x.webp';
  image.width = width;
  image.height = height;
  image.alt = description;
  return image;
}

function accountScreen(title) {
  const screen = node('section', 'accountView');
  const heading = pageTitle(title, () => navigate(profileSource));
  screen.append(heading);
  pageView.append(screen);
  return {screen, heading};
}

function renderInvitation() {
  const {screen} = accountScreen('邀好友体验，赢大奖！');
  const card = node('section', 'invitationCard');
  const copyCode = btn('', () => copy(inviteCode, '邀请码已复制'), 'invitationCopyCode');
  copyCode.setAttribute('aria-label', '复制邀请码');
  const copyLink = btn('', () => copy(invitationURL, '邀请链接已复制'), 'invitationCopyLink');
  copyLink.setAttribute('aria-label', '复制链接');
  card.append(
    accountArt('invite-card', 375, 308, '我的邀请码 ' + inviteCode + '。我的专属邀约链接：' + invitationURL),
    copyCode,
    copyLink
  );
  screen.append(
    accountArt('invite-hero', 375, 214, '邀好友用恒智易，赚算力积分'),
    card,
    accountArt('invite-rules', 375, 744, '邀请记录：直接邀约 0 人。客户裂变明细：0 人。目前累计成功邀请约 0 人。活动规则：每成功邀请一人注册，你与好友各得 1000 算力积分。奖励根据后台统计，于活动结束后十个工作日内发放。好友需通过专属邀请链接或邀请码完成注册，有疑问可联系在线客服。')
  );
}

function renderAccountProfile() {
  const {screen, heading} = accountScreen('个人资料');
  const name = node('input');
  name.value = profileName === '恒智易用户' ? '158****1222' : profileName;
  name.setAttribute('aria-label', '昵称');
  const invitation = node('input');
  invitation.value = profileInvitation;
  invitation.placeholder = '请输入邀请码';
  invitation.setAttribute('aria-label', '绑定邀请码');
  const originalName = name.value;
  const complete = btn('完成', () => {
    if (complete.disabled) return;
    profileName = name.value.trim();
    profileInvitation = invitation.value.trim();
    navigate(profileSource);
  }, 'accountComplete');
  const clear = btn('×', () => {
    name.value = '';
    name.focus();
    refresh();
  }, 'accountClear');
  clear.setAttribute('aria-label', '清空昵称');
  function refresh() {
    complete.disabled = !name.value.trim() || (name.value.trim() === originalName && invitation.value.trim() === profileInvitation);
    clear.hidden = !name.value;
  }
  name.addEventListener('input', refresh);
  invitation.addEventListener('input', refresh);
  heading.append(complete);
  const fields = node('div', 'accountFields');
  function field(label, control, extra) {
    const block = node('label', 'accountField');
    const wrap = node('span', 'accountInput');
    wrap.append(control);
    block.append(node('span', 'accountLabel', label), wrap);
    if (extra) wrap.append(extra);
    fields.append(block);
  }
  field('昵称', name, clear);
  field('绑定邀请码', invitation);
  screen.append(accountArt('profile-avatar', 100, 100, '个人头像'), fields);
  refresh();
}
