// Start each full page load closed; preserve the user's toggle during navigation.
require(['gitbook'], function (gitbook) {
    gitbook.storage.set('sidebar', false);
    gitbook.events.bind('start', function () {
        gitbook.sidebar.toggle(false, false);
    });
});
