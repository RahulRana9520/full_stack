//write a javascript program to pretend to look like a hacker write an async function which simply display the following output
//initialiging hack program....
//hacking Ashish username...
//username found aashish14...
//connecting to facebook....

async function hacking() {
    const consoleElement = document.getElementById('console');

    const messages = [
        "initializing hack program....",
        "hacking Rahul username...",
        "username found rudra.singh.54321...",
        "connecting to server...."
    ];

    for (let i = 0; i < messages.length; i++) {
        await new Promise((resolve) => {
            setTimeout(() => {
                consoleElement.textContent += messages[i] + '\n';
                consoleElement.scrollTop = consoleElement.scrollHeight; // Scroll to the bottom
                resolve();
            }, i * 2000); // Stagger messages every 2 seconds
        });
    }

    let rahul = new Promise((resolve) => {
        setTimeout(() => {
            resolve('#rahul12345');
        }, 2000);
    });

    const rahulhack = await rahul;
    consoleElement.textContent += "checked rahul's instagram passward: " + rahulhack + '\n';
    consoleElement.scrollTop = consoleElement.scrollHeight; // Scroll to the bottom
}

document.getElementById('start-btn').addEventListener('click', () => {
    hacking();
});
