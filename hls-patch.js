(function () {
  if (!window.Hls || !window.Hls.isSupported()) return;
  var proto = HTMLMediaElement.prototype;
  var desc = Object.getOwnPropertyDescriptor(proto, 'src');
  if (!desc || !desc.set) return;
  Object.defineProperty(proto, 'src', {
    configurable: true,
    enumerable: desc.enumerable,
    get: desc.get,
    set: function (value) {
      if (typeof value === 'string' && value.indexOf('.m3u8') !== -1) {
        try {
          if (this._hlsInstance) { this._hlsInstance.destroy(); }
          var hls = new window.Hls({ enableWorker: true, lowLatencyMode: false });
          hls.loadSource(value);
          hls.attachMedia(this);
          hls.on(window.Hls.Events.MANIFEST_PARSED, function () { this.play && this.play(); }.bind(this));
          this._hlsInstance = hls;
          return;
        } catch (e) {}
      }
      return desc.set.call(this, value);
    }
  });
})();
