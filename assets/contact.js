const weChatTrigger = document.querySelector('#wechat-trigger');
const weChatDialog = document.querySelector('#wechat-dialog');

if (typeof weChatDialog.showModal === 'function') {
  weChatTrigger.setAttribute('aria-haspopup', 'dialog');
  weChatTrigger.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    weChatDialog.showModal();
  });
}

for (const contact of document.querySelectorAll('[data-wechat-contact]')) {
  const copyButton = contact.querySelector('.copy-wechat');
  const weChatId = contact.querySelector('.wechat-id');
  const status = contact.querySelector('[role="status"]');

  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(weChatId.textContent);
      copyButton.textContent = 'Copied';
      status.textContent = 'WeChat ID copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(weChatId);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copyButton.textContent = 'Selected';
      status.textContent = 'WeChat ID selected. Use your device’s copy command.';
    }
  });
}
