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