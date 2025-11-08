function openModal(reel) {
      const modal = document.getElementById("modal");
      const modalBody = document.getElementById("modal-body");

      const videos = {
        reel1: `<video src="reel1.mp4" controls autoplay></video>`,
        reel2: `<video src="reel2.mp4" controls autoplay></video>`,
        reel3: `<video src="reel3.mp4" controls autoplay></video>`
      };

      modalBody.innerHTML = videos[reel];
      modal.style.display = "flex";
    }

    function closeModal() {
      const modal = document.getElementById("modal");
      modal.style.display = "none";
      document.getElementById("modal-body").innerHTML = "";
    }

    window.onclick = function(event) {
      const modal = document.getElementById("modal");
      if (event.target === modal) {
        closeModal();
      }
    };

// Form submission (basic alert; integrate with backend for real use)
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Message sent! (This is a demo; integrate with a service like EmailJS.)');
});