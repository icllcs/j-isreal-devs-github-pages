// Profile extras for a developer page: GitHub avatar and bio.
(function () {
  const avatar = document.getElementById("avatar");
  if (!avatar) return;
  const user = avatar.dataset.githubUser;

  // Use the GitHub profile photo; keep the initials if it fails to load.
  const img = new Image();
  img.alt = "";
  img.onload = () => { avatar.textContent = ""; avatar.appendChild(img); };
  img.src = `https://github.com/${user}.png?size=280`;

  // Replace the bio with the GitHub profile bio, if one is set.
  fetch(`https://api.github.com/users/${user}`)
    .then(r => r.ok ? r.json() : null)
    .then(u => { if (u && u.bio) document.getElementById("bio").textContent = u.bio; })
    .catch(() => {});
})();
