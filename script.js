const coinflipper = (coins) => {
    const first = "heads";
    const second = "tails";
    let arrayOne = [];
    let arrayTwo = [];

    const inputElement = document.getElementById('inputValue');
    const inputValue = inputElement?.value || '0';

    const placeHolder = document.getElementById('place')

    if (coins == 1) {
        for (let index = 1; index <= inputValue; index++) {
            let coolNumber = Math.floor(Math.random() *2) + 1 ;
    
            if (coolNumber === 1) {
                arrayOne.push(first)
            } else {
                arrayOne.push(second)
            }
        }
        console.log(arrayOne);
        placeHolder.innerHTML = arrayOne;

    } else if (coins == 2) {
        for (let index = 1; index <= inputValue; index++) {
                arrayTwo = [];
            for (let index = 0; index <= 2; index++) {
                let coolNumber = Math.floor(Math.random() *2) + 1 ;
                if (coolNumber === 1) {
                    if (index == 1) {
                        arrayTwo.push(`(${first}`)
                    } else if (index == 2) {
                        arrayTwo.push(`${first})`)
                    }
                } else {
                    if (index == 1) {
                        arrayTwo.push(`(${second}`)
                    } else if (index == 2) {
                        arrayTwo.push(`${second})`)
                    }
                }
                if (arrayTwo.length > 1) {
                    break;
                } 
            }
            arrayOne.push(arrayTwo);
        }
        console.log(arrayOne);
        placeHolder.innerHTML = arrayOne;
    };
};

//array to store logs
let logs = [];

// override console.log to log and capture logs
function captureLogs(includeDetails = false) {
    const originalLog = console.log;

    console.log = function (message) {
        
        if (logs.length === 0) {
            // add timestamp at the beginning of the logs array
            logs.push(
                `COIN FLIP RESULTS\n`
                );
                }
        // try to access the stackdetails for more info (optional)
        let logDetails = "";
        if (includeDetails) {
            try {
                throw new Error();
            } catch (e) {
                    const stackLines = e.stack.split("\n");

                    if (stackLines.length >= 3) {
                        const logLocation = stackLines[2].trim();
                        logDetails = logLocation;
                    }
            }
        }

          // add log message with optional file and line number details as new line
          //logs.push(`${message}\n   ${logDetails ? logDetails  : ""}`);
          // test formatting
        logs.push(
            `${message.toString().padEnd(60, ".")}${
                logDetails ? logDetails.padStart(60) : ""
            }`
        );

        originalLog.apply(console, arguments);
    };
}

// I stole this

function downloadLogs() {
     const logsString = logs.join("\n"); // join logs with newlines

     // create a blob
    const blob = new Blob([logsString], { type: "text/plain" });

     // create a link
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
     link.download = "COINFLIPRESULTS.txt"; // default filename
    document.body.appendChild(link);

    link.click();

     // clean up => remove the link after usage
    document.body.removeChild(link);
}

//USAGE EXAMPLE
// call captureLogs to start capturing console.log from here
//captureLogs(); // without details
captureLogs(true); // WITH details (filename/lines if accessible)

// button to trigger download - or call downloadLogs()
const downloadButton = document.createElement("button");
downloadButton.textContent = "Download Logs";
downloadButton.id = 'position2'
downloadButton.addEventListener("click", downloadLogs);
document.body.appendChild(downloadButton);
