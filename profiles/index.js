const db = [
    {
        name: "Noah Sederstrom",
        hobbies: ["biking", "coding", "motorcycles"],
        bio: `Hello! I'm Noah Sederstrom. I've been working on this site
        for a while now, and I hope people enjoy it. I plan to release this
        on my actual website for speech and debate kids.`,
        pfp: "airplane"
    }
]

const cardArea = document.querySelector('.card-area');
const buttons = document.querySelectorAll('.view-button');

db.forEach(element => {
    cardArea.innerHTML += `<div class="card">
                <img id="card-img" src="/wdd131/profiles/images/profile-images/${element.pfp}.png" alt="">
                <div id="name">
                    <h2>${element.name}</h2>
                    <ul>
                        <li>${element.hobbies[0]}</li>
                        <li>${element.hobbies[1]}</li>
                        <li>${element.hobbies[2]}</li>
                    </ul>
                </div>
                <div id="bio">
                    <h2>Bio</h2>
                    <p>${element.bio}</p>
                </div>
                <a href="/wdd131/view-profile/" class="view-button">View Profile</a>
            </div>`
});

buttons.forEach(element => {
    element.addEventListener('click', (event) => {
        document.cookie = `name=${element.closest('h2').textContent};`;
    });
});