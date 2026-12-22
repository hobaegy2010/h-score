
window.HSCORE_PLAYER = {
  currentPlayer: null,

  play: function(url) {
    const container = document.getElementById("playerContainer");

    if (!container || !url) return;

    if (this.currentPlayer) {
      this.currentPlayer = null;
    }

    container.innerHTML = "";

    const video = document.createElement("video");
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;

    const source = document.createElement("source");
    source.src = url;

    video.appendChild(source);
    container.appendChild(video);

    this.currentPlayer = video;
  },

  stop: function() {
    if (this.currentPlayer) {
      this.currentPlayer.pause();
      this.currentPlayer.removeAttribute("src");
      this.currentPlayer.load();
      this.currentPlayer = null;
    }

    const container = document.getElementById("playerContainer");

    if (container) {
      container.innerHTML = "<p>اختر مباراة لعرض المشغل</p>";
    }
  }
};
