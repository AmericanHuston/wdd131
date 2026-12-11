const profileButton = document.querySelector('#profile-button');

profileButton.addEventListener('click', (event) => {
    event.preventDefault();
    const isProfileMe = getCookie('me');
    if (isProfileMe == null) {
        window.location.href = '/wdd131/profiles/create-profile/';
    }
    document.cookie(`name=${me}`);
    window.location.href = event.currentTarget.href;
});

const card = document.querySelector('.card');
const form = document.querySelector('form');

form.addEventListener('input', (event) => {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    card.innerHTML = `<img id="card-img" src="/wdd131/profiles/images/profile-images/airplane.png" alt="">
                <div id="name">
                    <h2>${data['name-f']}</h2>
                    <ul>
                        <li>${data['hobby-1-f']}</li>
                        <li>${data['hobby-2-f']}</li>
                        <li>${data['hobby-3-f']}</li>
                    </ul>
                </div>
                <div id="bio">
                    <h2>Bio</h2>
                    <p>${data['bio-f']}</p>
                </div>
                <a href="#" class="view-button">View Profile</a>`;
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    document.cookie = 'name=me';
    document.cookie = `info=${JSON.stringify(data)}`;
    window.location.href = '/wdd131/profiles/view-profile/';
})