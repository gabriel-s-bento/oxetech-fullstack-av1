const form = document.querySelector("#search-form");
const input = document.querySelector("#username");
const statusCard = document.querySelector("#status-card");

const message = document.querySelector("#message");

const profileSection = document.querySelector("#profile-section");

const avatar = document.querySelector("#avatar");
const nameElement = document.querySelector("#name");
const loginElement = document.querySelector("#login");

const reposContainer = document.querySelector("#repos");

function showMessage(text) {
  message.textContent = text;
  statusCard.classList.remove("hidden");
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const username = input.value.trim();

  profileSection.classList.add("hidden");
  statusCard.classList.add("hidden");
  reposContainer.innerHTML = "";

  if (!username) {
    showMessage("Digite um nome de usuário.");
    return;
  }

  try {
    showMessage("Buscando perfil...");

    const userResponse = await fetch(
      `https://api.github.com/users/${username}`,
    );

    if (!userResponse.ok) {
      throw new Error("Usuário não encontrado");
    }

    const userData = await userResponse.json();

    avatar.src = userData.avatar_url;
    avatar.alt = `Avatar de ${userData.login}`;

    nameElement.textContent = userData.name || "Nome não informado";

    loginElement.textContent = `@${userData.login}`;

    const reposResponse = await fetch(
      `https://api.github.com/users/${username}/repos`,
    );

    const reposData = await reposResponse.json();

    reposContainer.innerHTML = "";

    reposData
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 10)
      .forEach((repo) => {
        const repoTag = document.createElement("div");

        repoTag.className =
          "px-4 py-2 rounded-md border border-gray-600 bg-black text-gray-300";

        repoTag.textContent = repo.name;

        reposContainer.appendChild(repoTag);
      });

    profileSection.classList.remove("hidden");
    statusCard.classList.add("hidden");
  } catch (error) {
    showMessage("Perfil não encontrado");
  }
});
