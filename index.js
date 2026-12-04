
//const butSym = [  "▷▷","❚❚❚❚"]; ▸▷&#xFE0E;

//Initial Declarations

const audioElements = document.getElementsByClassName("audioTrack");

    //Current Audio
    var currentAudioId = 1;
    var currentAudioElement = document.getElementById(currentAudioId);
    var currentTT = currentAudioElement.getAttribute("trackTitle");
    var audioDuration = "1:40";


    console.log(currentTT)
    console.log(currentAudioElement)

    //Current Title Display

    var currentTTDisplay = document.getElementById("currentTrackTitle");
    currentTTDisplay.innerHTML = currentTT;

    //Time Display Function

    var audioTimeDisplay = document.getElementById("audioTimeDisplay");
    audioTimeD();

function updateCAI(audioId) {
    
    console.log("currentAudioId" + " : " + currentAudioId);
    currentAudioElement = document.getElementById(currentAudioId);
    currentTT = currentAudioElement.getAttribute("trackTitle");
    currentTTDisplay.innerHTML = currentTT;

  
}




function rangeDisplay() {
    var rangeContainer = document.getElementById("myRangeContainer");
    var rangeElement = document.getElementById("myRange");

    var currentAudioElement = document.getElementById(currentAudioId);
    rangeElement.setAttribute("type", "range");
    rangeElement.setAttribute("min", "1");
    rangeElement.setAttribute("max", String(currentAudioElement.duration));
    rangeElement.value = currentAudioElement.currentTime;
    rangeElement.setAttribute("id","myRange");

}

rangeDisplay()


    timeInterval = setInterval(audioTimeD, 1000);
    rangeInterval = setInterval(rangeDisplay, 1000);

function playCA(audioId) {
    currentAudioId = audioId;  
    var currentAudioElement = document.getElementById(currentAudioId);
        if (playState == 2) {
        currentAudioElement.currentTime = 0;
    }
    Array.from(audioElements).forEach(updatePlay);
    audioTimeD()
    rangeDisplay()
    updateCAI(audioId)

    playState = 2;
    playButtonElement.innerHTML = "❚❚"; 
    returnAllIntervals()

}

function pauseCA() {
    var currentAudioElement = document.getElementById(currentAudioId);
    currentAudioElement.pause();
    stopAllIntervals()

    } 

function updatePlay(item) {
     if (currentAudioId == item.id) {
        item.play();
        concatElementId = "audioButtonId" + item.id;
        item2 = document.getElementById(concatElementId);
        item2.className = "playButton_on";

     } else {
        item.pause();
        concatElementId = "audioButtonId" + item.id;
        item2 = document.getElementById(concatElementId);
        item2.className = "playButton";
     }
}


function audioTimeD() {

    var currentAudioElement = document.getElementById(currentAudioId);

    var audioTime =  formatTime(currentAudioElement.currentTime);
    var audioDuration = formatTime(currentAudioElement.duration);
    var audioMeter = audioTime + "/" + audioDuration;
    audioTimeDisplay.textContent = audioMeter;
    if(currentAudioElement.ended == true) {
        if(currentAudioElement.id == 4) {
            stopA();
        } else {
        var x = currentAudioId;
        var y = x+1;
        currentAudioId = y;
        playCA(y);
        }
    } ;


}

function stopA() {
    currentAudioId = 1;
    currentAudioElement = document.getElementById(currentAudioId);
    currentAudioElement.currentTime = 0;
    pauseCA()
    currentTT = currentAudioElement.getAttribute("trackTitle");
    currentTTDisplay.innerHTML = currentTT;
    playToggle2()

}


function formatTime (item) {
    var totalSeconds = Math.round(item);
    var totalMinutes = Math.floor(totalSeconds / 60);
    var remainderSeconds = totalSeconds % 60;
    var finalSeconds = remainderSeconds
    if (remainderSeconds < 10) {
        finalSeconds = "0" + remainderSeconds.toString()
    }
    return totalMinutes + ":" + finalSeconds;

}


function stopAllIntervals() {
    clearInterval(timeInterval);
    clearInterval(rangeInterval);
}

function returnAllIntervals() {
    timeInterval = setInterval(audioTimeD, 1000);
    rangeInterval = setInterval(rangeDisplay, 1000);

}

var rangeElement = document.getElementById("myRange");



rangeElement.addEventListener("input", updateValue);


function updateValue(e) {

    clearInterval(rangeInterval);
    document.getElementById("myRange").value = this.value;
    var seekTime = e.target.value;
    console.log("updatevalueran");
    var rangeContainer = document.getElementById("myRangeContainer");
    console.log(rangeContainer);

    var newRange = document.createElement("input");

    var currentAudioElement = document.getElementById(currentAudioId);
    currentAudioElement.currentTime = seekTime;
    currentAudioElement.play()
    var rangeElement = document.getElementById("myRange");
    if (playState == 1) {
        console.log("working")
        playButtonElement.innerHTML = "❚❚"; 
        playState = 2;
        playCA(currentAudioId)

    } else {

    }
}



var playState = 1


var playButtonElement = document.getElementById("playButton");
var seekBackElement = document.getElementById("seekBack");
var seekForwardElement = document.getElementById("seekForward");
playButtonElement.addEventListener("click", playToggle);
seekBackElement.addEventListener("click", seekBack);
seekForwardElement.addEventListener("click", seekForward);


function seekBack() {
    var currentAudioElement = document.getElementById(currentAudioId);

    var audioTime = currentAudioElement.currentTime;
    var audioDuration = currentAudioElement.duration;
    var audioTimePercent = audioTime / audioDuration;

    if (audioTimePercent < 0.015) {
        if (currentAudioElement.id > 1) {
            var x = currentAudioId;
            var y = x-1
            currentAudioId = y;
            playCA(y);
        } else {
            currentAudioElement.currentTime = 0;
        }
    } else {
        currentAudioElement.currentTime = 0;
    }

}

function seekForward() {
    var audioTime = currentAudioElement.currentTime;
    var audioDuration = currentAudioElement.duration;
    var audioTimePercent = audioTime / audioDuration;

    if (currentAudioElement.id < 4) {
        var x = currentAudioId;
        var y = x+1;
        currentAudioId = y;
        playCA(y);
    }

}


function playToggle() {
    
    if (playState == 1) {
        console.log("working")
        playButtonElement.innerHTML = "❚❚"; 
        playCA(currentAudioId)

    } else if (playState == 2) {
        playState = 1;
        playButtonElement.innerHTML = "▷";
        pauseCA()
    }
    console.log(playState)


}

function playToggle2() {
    if (playState == 1) {
        playState = 2;
        playButtonElement.innerHTML = "❚❚"; 

    } else if (playState == 2) {
        playState = 1;
        playButtonElement.innerHTML = "▷";
    }


}


