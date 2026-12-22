// Remove ChatGPT referral tags without changing other URL parameters.
(()=>{const url=new URL(location.href);if(url.searchParams.get('utm_source')?.toLowerCase()==='chatgpt.com'){url.searchParams.delete('utm_source');history.replaceState(history.state,'',url.pathname+url.search+url.hash)}})();
document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!(event.target instanceof Element) || !event.target.closest("a[data-back]")) return;

  const navigation = window.navigation;
  const current = navigation?.currentEntry;
  let steps = history.length > 1 && document.referrer ? 1 : 0;

  if (current) {
    const entries = navigation.entries();
    const previousPage = entries.slice(0, current.index).findLast(entry => !entry.sameDocument);
    const hasEarlierPageOutsideTheseEntries = document.referrer && history.length > entries.length;

    if (previousPage) {
      steps = current.index - previousPage.index;
    } else if (hasEarlierPageOutsideTheseEntries) {
      steps = current.index + 1;
    } else {
      steps = 0;
    }
  }

  if (steps === 0) return;
  event.preventDefault();
  history.go(-steps);
});
