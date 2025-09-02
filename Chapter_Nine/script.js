/*
The selects leevel 1, 2 or 3. The second
Question is asked unit the specifid level is reached.
*/
function userLevel() {
    let level = parseInt(prompt("Choose a difficulty level."));

    while (level !== 1 && level !== 2 && level !== 3) {
        level = parseInt(prompt("EEE Choose a difficulty level."));
    }

    return level;
}

//The ransom matematical exsample whitin 10
function randomTask_1(max) {
    let score = 0;
    for (let i = 1; i <= 10; i++) {
        let x = Math.floor(Math.random() * max) + 1;
        let y = Math.floor(Math.random() * max) + 1;

        let correctAnswer = x + y;
        let attempts = 0;
        let sloved = false;

        while (attempts < 3 && !sloved) {
            let task = parseInt(prompt(`Sloved the problem ${x} +  ${y} = ?`));

            if (task === correctAnswer) {
                sloved = true;
                score++;
                console.log(`${x} + ${y} = ${task}`);
            } else if (attempts < 3) {
                console.log("EEE")
                attempts++;
            }
        }

        if (!sloved) {
            console.log("All three attempts are in vain")
        }
    }
    console.log(`Your score ${score}/10 `);
}

////The ransom matematical exsample whitin 20
function randomTask_2(max) {
    let score = 0;
    for (let i = 1; i <= 10; i++) {
        let x = Math.floor(Math.random() * max) + 1;
        let y = Math.floor(Math.random() * max) + 1;

        let correctAnswer = x + y;
        let attempts = 0;
        let sloved = false;

        while (attempts < 3 && !sloved) {
            let task = parseInt(prompt(`Sloved the problem ${x} +  ${y} = ?`));

            if (task === correctAnswer) {
                sloved = true;
                score++;
                console.log(`${x} + ${y} = ${task}`);
            } else if (attempts < 3) {
                console.log("EEE")
                attempts++;
            }
        }

        if (!sloved) {
            console.log("All three attempts are in vain")
        }
    }
    console.log(`Your score ${score}/10 `);
}

////The ransom matematical exsample whitin 30
function randomTask_3(max) {
    let score = 0;
    for (let i = 1; i <= 10; i++) {
        let x = Math.floor(Math.random() * max) + 1;
        let y = Math.floor(Math.random() * max) + 1;

        let correctAnswer = x + y;
        let attempts = 0;
        let sloved = false;

        while (attempts < 3 && !sloved) {
            let task = parseInt(prompt(`Sloved the problem ${x} +  ${y} = ?`));

            if (task === correctAnswer) {
                sloved = true;
                score++;
                console.log(`${x} + ${y} = ${task}`);
            } else if (attempts < 3) {
                console.log("EEE")
                attempts++;
            }
        }

        if (!sloved) {
            console.log("All three attempts are in vain")
        }
    }
    console.log(`Your score ${score}/10 `);
}

//All  four functions together
function littleProfesor() {
    let level = userLevel();

    switch (level) {
        case 1:
            randomTask_1(10);
            break
        case 2:
            randomTask_2(20);
            break
        case 3:
            randomTask_3(30);
            break

        default:
    }
}
littleProfesor();