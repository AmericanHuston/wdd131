const db = [
    {
        name: "Noah Sederstrom",
        hobbies: ["biking", "coding", "motorcycles"],
        bio: `Hello! I'm Noah Sederstrom. I've been working on this site
        for a while now, and I hope people enjoy it. I plan to release this
        on my actual website for speech and debate kids.`,
        pfp: "airplane"
    },
    {
        name: "Maya Patel",
        hobbies: ["public forum debate", "reading", "photography"],
        bio: `Hi, I'm Maya! I compete in Public Forum and love breaking down
        complex policy arguments. Outside of tournaments, I'm usually out with
        my camera or starting a new book.`,
        pfp: "flower"
    },
    {
        name: "Liam O'Connor",
        hobbies: ["extemporaneous speaking", "cycling", "chess"],
        bio: `Hey everyone, I'm Liam. I do US Extemp and keep up with current
        events way too closely. When I need a break from prep, you can find me
        on a long bike ride or playing blitz chess.`,
        pfp: "bike"
    },
    {
        name: "Sofia Alvarez",
        hobbies: ["lincoln-douglas debate", "drawing", "baking"],
        bio: `Hello! I'm Sofia, a Lincoln-Douglas debater who enjoys value
        philosophies and tight rebuttals. At home I unwind by sketching or
        testing out new sourdough and pastry recipes.`,
        pfp: "flower"
    },
    {
        name: "Devon Brooks",
        hobbies: ["congressional debate", "running", "podcasts"],
        bio: `What's up, I'm Devon. I spend most weekends drafting bills and
        giving speeches in Congress. During the week I train for half-marathons
        and listen to history and politics podcasts.`,
        pfp: "airplane"
    },
    {
        name: "Hannah Lindqvist",
        hobbies: ["original oratory", "hiking", "guitar"],
        bio: `Hi there! I'm Hannah, and I compete in Original Oratory. I love
        writing stories that connect with people, and on weekends I hit local
        trails or play acoustic guitar.`,
        pfp: "bike"
    }
]


const cardArea = document.querySelector('.card-area');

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

const buttons = document.querySelectorAll('.view-button');

buttons.forEach(element => {
    console.log(element);
});

buttons.forEach(element => {
    element.addEventListener('click', (event) => {
        event.preventDefault();
        console.log("logging cookie");
        const card = element.closest('.card');
        const name = card.closest('h2');
        document.cookie = `name=${name.textContent}; path=/`;
        window.location.replace('/wdd131/profiles/view-profile/');
    });
});