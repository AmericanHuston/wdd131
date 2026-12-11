const profileButton = document.querySelector('#profile-button');

profileButton.addEventListener('click', (event) => {
    event.preventDefault();
    const isProfileMe = getCookie('me');
    if (isProfileMe == null) {
        document.location.replace('/wdd131/profiles/create-profile/');
    }
    document.cookie(`name=${me}`);
    document.location.replace(event.currentTarget.href);
});