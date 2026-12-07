if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
            if (reg && reg.update) reg.update().catch(function () {});
        }).catch(function () {});
    });
}
