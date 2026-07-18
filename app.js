function getUser() {
    let username = document.getElementById('username').value;
    let profile = document.getElementById('profile');
    fetch(`https://api.github.com/users/${username}`).then((response) => {
        return response.json();
    }).then((user) => {
        profile.innerHTML = user.message ? 'User Not found' : `
        <div>
        <img src="${user.avatar_url}" alt="Avatar">
        <p>Username: ${user.name || 'No name'}</p>
        <p>Bio: ${user.bio || 'No Bio'}</p>
        <p>Follower: ${user.followers || 'No Followers'}</p>
        <p>Following: ${user.following || 'No Following'}</p>
        </div>
        `
    })
}
