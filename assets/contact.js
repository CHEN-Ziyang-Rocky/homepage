const copyWeChat = document.querySelector('.copy-wechat');
const weChatId = document.querySelector('#wechat-id');
const weChatStatus = document.querySelector('#wechat-status');

copyWeChat.hidden = false;
copyWeChat.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(weChatId.textContent);
    copyWeChat.textContent = 'Copied';
    weChatStatus.textContent = 'WeChat ID copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(weChatId);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyWeChat.textContent = 'Selected';
    weChatStatus.textContent = 'WeChat ID selected. Use your device’s copy command.';
  }
});
