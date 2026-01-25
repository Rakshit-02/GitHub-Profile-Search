async function getProfile() {
    const username = document.getElementById("username").value.trim();
    const profileDiv = document.getElementById("profile");

    if (!username) {
        profileDiv.classList.remove("hidden");
        profileDiv.innerHTML = "<p>⚠️ Please enter a username</p>";
        return;
    }

    profileDiv.classList.remove("hidden");
    profileDiv.innerHTML = "<p>Loading...</p>";

    try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error("Not found");

        const data = await res.json();

        profileDiv.innerHTML = `
            <img src="${data.avatar_url}" />
            <h2>${data.name || data.login}</h2>
            <p>${data.bio || "No bio available"}</p>

            <div class="stats">
                <div>👥 ${data.followers}<br>Followers</div>
                <div>📦 ${data.public_repos}<br>Repos</div>
                <div>👤 ${data.following}<br>Following</div>
            </div>

            <a href="${data.html_url}" target="_blank">View Profile</a>
        `;
    } catch {
        profileDiv.innerHTML = "<p>❌ User not found</p>";
    }
}
